"use server";

import {
  partnerCaptureOptions,
  partnerDevices,
  pilotDataTypes,
  pilotTimelines,
  pilotVolumes,
} from "@/lib/forms";

export type FormFieldErrors = Record<string, string>;

export type FormFields = Record<string, string | string[]>;

export type FormState = {
  success: boolean;
  formError?: string;
  errors?: FormFieldErrors;
  fields?: FormFields;
  /** Changes on each failed response so the client can remount with returned field values. */
  stamp?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIAN_MOBILE_RE = /^(?:\+91)?[6-9]\d{9}$/;

function str(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function fieldsFromFormData(formData: FormData, keys: string[], multiKeys: string[] = []): FormFields {
  const fields: FormFields = {};
  for (const key of keys) {
    fields[key] = str(formData, key);
  }
  for (const key of multiKeys) {
    fields[key] = formData
      .getAll(key)
      .filter((v): v is string => typeof v === "string")
      .map((v) => v.trim())
      .filter(Boolean);
  }
  for (const [key, value] of formData.entries()) {
    if (value === "on" && !(key in fields)) {
      fields[key] = "on";
    }
  }
  return fields;
}

function isHoneypotFilled(formData: FormData): boolean {
  const website = formData.get("website");
  return typeof website === "string" && website.trim().length > 0;
}

async function deliver(form: "pilot" | "partner", fields: FormFields): Promise<boolean> {
  const submittedAt = new Date().toISOString();
  const payload = { form, fields, submittedAt };
  const webhook = process.env.FORM_WEBHOOK_URL;

  if (!webhook) {
    console.info("[victaman form]", payload);
    return true;
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function normalizeIndianMobile(raw: string): string {
  return raw.replace(/\s+/g, "");
}

export async function submitPilotRequest(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const fieldKeys = [
    "fullName",
    "email",
    "company",
    "role",
    "dataType",
    "languages",
    "volume",
    "timeline",
    "about",
    "contactConsent",
  ];
  const fields = fieldsFromFormData(formData, fieldKeys);

  if (isHoneypotFilled(formData)) {
    return { success: true };
  }

  const errors: FormFieldErrors = {};
  const fullName = str(formData, "fullName");
  const email = str(formData, "email");
  const company = str(formData, "company");
  const role = str(formData, "role");
  const dataType = str(formData, "dataType");
  const languages = str(formData, "languages");
  const volume = str(formData, "volume");
  const timeline = str(formData, "timeline");
  const about = str(formData, "about");
  const contactConsent = formData.get("contactConsent");

  if (!fullName) errors.fullName = "Enter your full name.";
  if (!email) errors.email = "Enter your work email.";
  else if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (!company) errors.company = "Enter your company.";
  if (!dataType) errors.dataType = "Select a data type.";
  else if (!(pilotDataTypes as readonly string[]).includes(dataType)) {
    errors.dataType = "Select a valid data type.";
  }
  if (volume && !(pilotVolumes as readonly string[]).includes(volume)) {
    errors.volume = "Select a valid volume.";
  }
  if (timeline && !(pilotTimelines as readonly string[]).includes(timeline)) {
    errors.timeline = "Select a valid timeline.";
  }
  if (!about) errors.about = "Tell us about the data you need.";
  else if (about.length < 20) errors.about = "Please write at least 20 characters.";
  if (contactConsent !== "on") {
    errors.contactConsent = "Please confirm we may contact you about this request.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors, fields, stamp: new Date().toISOString() };
  }

  const delivered = await deliver("pilot", {
    fullName,
    email,
    company,
    role,
    dataType,
    languages,
    volume,
    timeline,
    about,
    contactConsent: "yes",
  });

  if (!delivered) {
    return {
      success: false,
      formError: "Something went wrong, please email info@victaman.com",
      fields,
      stamp: new Date().toISOString(),
    };
  }

  return { success: true };
}

export async function submitPartnerRequest(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const fieldKeys = ["fullName", "phone", "email", "city", "languages", "device", "contactConsent"];
  const fields = fieldsFromFormData(formData, fieldKeys, ["capture"]);

  if (isHoneypotFilled(formData)) {
    return { success: true };
  }

  const errors: FormFieldErrors = {};
  const fullName = str(formData, "fullName");
  const phoneRaw = str(formData, "phone");
  const phone = normalizeIndianMobile(phoneRaw);
  const email = str(formData, "email");
  const city = str(formData, "city");
  const languages = str(formData, "languages");
  const device = str(formData, "device");
  const capture = formData
    .getAll("capture")
    .filter((v): v is string => typeof v === "string")
    .map((v) => v.trim())
    .filter(Boolean);
  const contactConsent = formData.get("contactConsent");

  if (!fullName) errors.fullName = "Enter your full name.";
  if (!phoneRaw) errors.phone = "Enter your phone or WhatsApp number.";
  else if (!INDIAN_MOBILE_RE.test(phone)) {
    errors.phone = "Enter a valid Indian mobile number (10 digits starting 6–9).";
  }
  if (email && !EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (!city) errors.city = "Enter your city.";
  if (!languages) errors.languages = "Tell us which languages you speak.";
  if (device && !(partnerDevices as readonly string[]).includes(device)) {
    errors.device = "Select a valid device.";
  }
  for (const item of capture) {
    if (!(partnerCaptureOptions as readonly string[]).includes(item)) {
      errors.capture = "Select valid capture options.";
      break;
    }
  }
  if (contactConsent !== "on") {
    errors.contactConsent = "Please agree to be contacted about collection work.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors, fields, stamp: new Date().toISOString() };
  }

  const delivered = await deliver("partner", {
    fullName,
    phone,
    email,
    city,
    languages,
    capture,
    device,
    contactConsent: "yes",
  });

  if (!delivered) {
    return {
      success: false,
      formError: "Something went wrong, please email info@victaman.com",
      fields,
      stamp: new Date().toISOString(),
    };
  }

  return { success: true };
}
