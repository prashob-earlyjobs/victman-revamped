"use client";

import { useActionState, useEffect, useId, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  submitPartnerRequest,
  submitPilotRequest,
  type FormFields,
  type FormState,
} from "@/app/actions/forms";
import {
  partnerCaptureOptions,
  partnerDevices,
  pilotDataTypes,
  pilotTimelines,
  pilotVolumes,
} from "@/lib/forms";
import { mediaPlaceholderStripeStyle } from "@/components/MediaPlaceholder";
import { mediaUrl } from "@/lib/media";

type Tab = "data" | "partner";

const initialState: FormState = { success: false };

const inputClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3 text-ink shadow-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/40 disabled:opacity-60";
const inputH = "h-12";
const labelClass = "block text-sm font-medium text-ink";
const errorClass = "mt-1.5 text-sm text-[#9f1239]";

function fieldValue(fields: FormFields | undefined, key: string): string {
  const value = fields?.[key];
  return typeof value === "string" ? value : "";
}

function fieldList(fields: FormFields | undefined, key: string): string[] {
  const value = fields?.[key];
  return Array.isArray(value) ? value : [];
}

function Honeypot({ id }: { id: string }) {
  return (
    <div className="sr-only" aria-hidden="true">
      <label htmlFor={id}>Website</label>
      <input
        id={id}
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className={errorClass} role="alert">
      {message}
    </p>
  );
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-accent px-6 font-semibold text-ink hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
    >
      {pending ? "Sending..." : label}
    </button>
  );
}

function WhatHappensNext({
  steps,
}: {
  steps: { title: string; body: string }[];
}) {
  return (
    <div className="lg:pt-2">
      <h3 className="text-lg font-semibold text-ink">What happens next</h3>
      <ol className="mt-5 space-y-5">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-4">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-tint text-sm font-bold text-ink"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <div>
              <p className="font-semibold text-ink">{step.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function SuccessPanel({ message }: { message: string }) {
  return (
    <div role="status" aria-live="polite">
      <p className="text-xl font-semibold text-ink">{message}</p>
      {/* TODO(victaman): confirm response times */}
      <p className="mt-3 text-muted">We&apos;ll follow up from info@victaman.com.</p>
    </div>
  );
}

function PilotForm() {
  const [state, action] = useActionState(submitPilotRequest, initialState);
  const baseId = useId();
  const fields = state.fields;
  const errors = state.errors;

  if (state.success) {
    return (
      <SuccessPanel message="Thanks, we'll get back within 2 working days" />
    );
  }

  return (
    <form
      key={state.stamp ?? "pilot-new"}
      action={action}
      noValidate
      className="relative"
    >
      <Honeypot id={`${baseId}-website`} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor={`${baseId}-fullName`} className={labelClass}>
            Full name <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-fullName`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            defaultValue={fieldValue(fields, "fullName")}
            aria-invalid={errors?.fullName ? true : undefined}
            aria-describedby={errors?.fullName ? `${baseId}-fullName-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-fullName-error`} message={errors?.fullName} />
        </div>

        <div>
          <label htmlFor={`${baseId}-email`} className={labelClass}>
            Work email <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={fieldValue(fields, "email")}
            aria-invalid={errors?.email ? true : undefined}
            aria-describedby={errors?.email ? `${baseId}-email-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-email-error`} message={errors?.email} />
        </div>

        <div>
          <label htmlFor={`${baseId}-phone`} className={labelClass}>
            Phone / WhatsApp
          </label>
          <input
            id={`${baseId}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            defaultValue={fieldValue(fields, "phone")}
            aria-invalid={errors?.phone ? true : undefined}
            aria-describedby={errors?.phone ? `${baseId}-phone-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-phone-error`} message={errors?.phone} />
        </div>

        <div>
          <label htmlFor={`${baseId}-company`} className={labelClass}>
            Company <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-company`}
            name="company"
            type="text"
            required
            autoComplete="organization"
            defaultValue={fieldValue(fields, "company")}
            aria-invalid={errors?.company ? true : undefined}
            aria-describedby={errors?.company ? `${baseId}-company-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-company-error`} message={errors?.company} />
        </div>

        <div>
          <label htmlFor={`${baseId}-role`} className={labelClass}>
            Role
          </label>
          <input
            id={`${baseId}-role`}
            name="role"
            type="text"
            autoComplete="organization-title"
            defaultValue={fieldValue(fields, "role")}
            className={`${inputClass} ${inputH}`}
          />
        </div>

        <div>
          <label htmlFor={`${baseId}-dataType`} className={labelClass}>
            Data type <span className="text-[#9f1239]">*</span>
          </label>
          <select
            id={`${baseId}-dataType`}
            name="dataType"
            required
            defaultValue={fieldValue(fields, "dataType")}
            aria-invalid={errors?.dataType ? true : undefined}
            aria-describedby={errors?.dataType ? `${baseId}-dataType-error` : undefined}
            className={`${inputClass} ${inputH}`}
          >
            <option value="">Select…</option>
            {pilotDataTypes.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <FieldError id={`${baseId}-dataType-error`} message={errors?.dataType} />
        </div>

        <div>
          <label htmlFor={`${baseId}-languages`} className={labelClass}>
            Languages or regions
          </label>
          <input
            id={`${baseId}-languages`}
            name="languages"
            type="text"
            defaultValue={fieldValue(fields, "languages")}
            className={`${inputClass} ${inputH}`}
          />
        </div>

        <div>
          <label htmlFor={`${baseId}-volume`} className={labelClass}>
            Volume
          </label>
          <select
            id={`${baseId}-volume`}
            name="volume"
            defaultValue={fieldValue(fields, "volume")}
            aria-invalid={errors?.volume ? true : undefined}
            aria-describedby={errors?.volume ? `${baseId}-volume-error` : undefined}
            className={`${inputClass} ${inputH}`}
          >
            <option value="">Select…</option>
            {pilotVolumes.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <FieldError id={`${baseId}-volume-error`} message={errors?.volume} />
        </div>

        <div>
          <label htmlFor={`${baseId}-timeline`} className={labelClass}>
            Timeline
          </label>
          <select
            id={`${baseId}-timeline`}
            name="timeline"
            defaultValue={fieldValue(fields, "timeline")}
            aria-invalid={errors?.timeline ? true : undefined}
            aria-describedby={errors?.timeline ? `${baseId}-timeline-error` : undefined}
            className={`${inputClass} ${inputH}`}
          >
            <option value="">Select…</option>
            {pilotTimelines.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <FieldError id={`${baseId}-timeline-error`} message={errors?.timeline} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${baseId}-about`} className={labelClass}>
            Tell us about the data <span className="text-[#9f1239]">*</span>
          </label>
          <textarea
            id={`${baseId}-about`}
            name="about"
            required
            minLength={20}
            rows={4}
            defaultValue={fieldValue(fields, "about")}
            aria-invalid={errors?.about ? true : undefined}
            aria-describedby={errors?.about ? `${baseId}-about-error` : undefined}
            className={`${inputClass} min-h-[7.5rem] py-3`}
          />
          <FieldError id={`${baseId}-about-error`} message={errors?.about} />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-ink">
            <input
              type="checkbox"
              name="contactConsent"
              required
              defaultChecked={fieldValue(fields, "contactConsent") === "on"}
              aria-invalid={errors?.contactConsent ? true : undefined}
              aria-describedby={
                errors?.contactConsent ? `${baseId}-contactConsent-error` : undefined
              }
              className="mt-1 h-4 w-4 rounded border-line text-accent focus:ring-accent"
            />
            <span>
              Victaman may contact me about this request{" "}
              <span className="text-[#9f1239]">*</span>
            </span>
          </label>
          <FieldError
            id={`${baseId}-contactConsent-error`}
            message={errors?.contactConsent}
          />
        </div>
      </div>

      {state.formError ? (
        <p className={`mt-4 ${errorClass}`} role="alert">
          {state.formError}
        </p>
      ) : null}

      <div className="mt-6">
        <SubmitButton label="Request Data Collection" />
      </div>
    </form>
  );
}

function PartnerForm() {
  const [state, action] = useActionState(submitPartnerRequest, initialState);
  const baseId = useId();
  const fields = state.fields;
  const errors = state.errors;
  const selectedCapture = fieldList(fields, "capture");

  if (state.success) {
    return <SuccessPanel message="Thanks, we'll reach out on WhatsApp" />;
  }

  return (
    <form
      key={state.stamp ?? "partner-new"}
      action={action}
      noValidate
      className="relative"
    >
      <Honeypot id={`${baseId}-website`} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${baseId}-fullName`} className={labelClass}>
            Full name <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-fullName`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            defaultValue={fieldValue(fields, "fullName")}
            aria-invalid={errors?.fullName ? true : undefined}
            aria-describedby={errors?.fullName ? `${baseId}-fullName-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-fullName-error`} message={errors?.fullName} />
        </div>

        <div>
          <label htmlFor={`${baseId}-phone`} className={labelClass}>
            Phone / WhatsApp <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-phone`}
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            defaultValue={fieldValue(fields, "phone")}
            aria-invalid={errors?.phone ? true : undefined}
            aria-describedby={errors?.phone ? `${baseId}-phone-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-phone-error`} message={errors?.phone} />
        </div>

        <div>
          <label htmlFor={`${baseId}-email`} className={labelClass}>
            Email
          </label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={fieldValue(fields, "email")}
            aria-invalid={errors?.email ? true : undefined}
            aria-describedby={errors?.email ? `${baseId}-email-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-email-error`} message={errors?.email} />
        </div>

        <div>
          <label htmlFor={`${baseId}-city`} className={labelClass}>
            City <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-city`}
            name="city"
            type="text"
            required
            autoComplete="address-level2"
            defaultValue={fieldValue(fields, "city")}
            aria-invalid={errors?.city ? true : undefined}
            aria-describedby={errors?.city ? `${baseId}-city-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-city-error`} message={errors?.city} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${baseId}-languages`} className={labelClass}>
            Languages you speak <span className="text-[#9f1239]">*</span>
          </label>
          <input
            id={`${baseId}-languages`}
            name="languages"
            type="text"
            required
            defaultValue={fieldValue(fields, "languages")}
            aria-invalid={errors?.languages ? true : undefined}
            aria-describedby={errors?.languages ? `${baseId}-languages-error` : undefined}
            className={`${inputClass} ${inputH}`}
          />
          <FieldError id={`${baseId}-languages-error`} message={errors?.languages} />
        </div>

        <fieldset
          className="sm:col-span-2"
          aria-invalid={errors?.capture ? true : undefined}
          aria-describedby={errors?.capture ? `${baseId}-capture-error` : undefined}
        >
          <legend className={labelClass}>What can you capture</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {partnerCaptureOptions.map((opt) => (
              <label key={opt} className="flex items-center gap-3 text-sm text-ink">
                <input
                  type="checkbox"
                  name="capture"
                  value={opt}
                  defaultChecked={selectedCapture.includes(opt)}
                  className="h-4 w-4 rounded border-line text-accent focus:ring-accent"
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
          <FieldError id={`${baseId}-capture-error`} message={errors?.capture} />
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor={`${baseId}-device`} className={labelClass}>
            Device
          </label>
          <select
            id={`${baseId}-device`}
            name="device"
            defaultValue={fieldValue(fields, "device")}
            aria-invalid={errors?.device ? true : undefined}
            aria-describedby={errors?.device ? `${baseId}-device-error` : undefined}
            className={`${inputClass} ${inputH}`}
          >
            <option value="">Select…</option>
            {partnerDevices.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <FieldError id={`${baseId}-device-error`} message={errors?.device} />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-ink">
            <input
              type="checkbox"
              name="contactConsent"
              required
              defaultChecked={fieldValue(fields, "contactConsent") === "on"}
              aria-invalid={errors?.contactConsent ? true : undefined}
              aria-describedby={
                errors?.contactConsent ? `${baseId}-contactConsent-error` : undefined
              }
              className="mt-1 h-4 w-4 rounded border-line text-accent focus:ring-accent"
            />
            <span>
              I agree to be contacted about collection work{" "}
              <span className="text-[#9f1239]">*</span>
            </span>
          </label>
          <FieldError
            id={`${baseId}-contactConsent-error`}
            message={errors?.contactConsent}
          />
        </div>
      </div>

      {state.formError ? (
        <p className={`mt-4 ${errorClass}`} role="alert">
          {state.formError}
        </p>
      ) : null}

      <div className="mt-6">
        <SubmitButton label="Become a Collection Partner" />
      </div>
    </form>
  );
}

function tabFromHash(hash: string): Tab {
  return hash === "#partner" ? "partner" : "data";
}

const headings = {
  data: "Tell us what you need",
  partner: "Register as a partner",
  both: "What do you need to train on?",
} as const;

export function RequestForms({
  only,
  image = "/hero/07.jpg",
  id = "request",
}: {
  only?: Tab;
  /** Pass `null` for a sand stripe backdrop with no photo. */
  image?: string | null;
  id?: string;
} = {}) {
  const [tab, setTab] = useState<Tab>("data");
  const locked = only !== undefined;
  const active = only ?? tab;

  useEffect(() => {
    if (locked) return;
    const sync = () => setTab(tabFromHash(window.location.hash));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [locked]);

  function selectTab(next: Tab) {
    if (locked) return;
    setTab(next);
    const hash = next === "partner" ? "#partner" : "#request";
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
  }

  const dataSteps = [
    { title: "We reply with questions", body: "A short note clarifying scope, languages and delivery." },
    { title: "We run a small pilot", body: "A bounded batch so you can check quality before scale." },
    { title: "You approve before scale", body: "Nothing larger ships until you say the pilot is right." },
  ];

  const partnerSteps = [
    { title: "We call you", body: "A quick WhatsApp or phone chat about where and what you can capture." },
    { title: "Short training", body: "Clear task briefs, consent steps and quality checks." },
    { title: "Start capturing and get paid", body: "Complete approved tasks and get paid for accepted work." },
  ];

  const heading = only ? headings[only] : headings.both;

  return (
    <section id={id} className="scroll-mt-24 border-t border-line text-ink">
      {/* Mobile: short photo banner above the card */}
      <div className="relative h-48 overflow-hidden lg:hidden">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mediaUrl(image)}
            alt=""
            className="media-vivid h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-sand" style={mediaPlaceholderStripeStyle} />
        )}
      </div>

      <div className="relative lg:py-24">
        {/* Desktop: full-bleed place photo behind the floating card */}
        <div className="absolute inset-0 hidden overflow-hidden lg:block" aria-hidden="true">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={mediaUrl(image)}
              alt=""
              className="media-vivid h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-sand" style={mediaPlaceholderStripeStyle} />
          )}
        </div>

        <div className="relative mx-auto max-w-6xl bg-paper px-4 py-10 sm:px-6 lg:bg-transparent lg:px-6 lg:py-0">
          <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8 lg:p-10">
            <h2 className="text-balance text-center text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              {heading}
            </h2>

            {!locked ? (
              <div
                role="tablist"
                aria-label="Request type"
                className="mx-auto mt-8 flex w-full max-w-xl flex-col gap-1 rounded-3xl bg-sand p-1 sm:max-w-2xl sm:flex-row"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-data"
                  aria-selected={active === "data"}
                  aria-controls="panel-data"
                  onClick={() => selectTab("data")}
                  className={`flex w-full flex-col items-center justify-center rounded-2xl px-3 py-2.5 text-center transition-colors motion-reduce:transition-none sm:flex-1 sm:px-4 ${
                    active === "data" ? "bg-accent text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`text-sm font-semibold uppercase tracking-wider ${
                      active === "data" ? "text-ink" : "text-peach-ink"
                    }`}
                  >
                    Buyers
                  </span>
                  <span className="text-base font-bold leading-snug sm:text-lg">
                    Request Data Collection
                  </span>
                </button>
                <button
                  type="button"
                  role="tab"
                  id="partner"
                  aria-selected={active === "partner"}
                  aria-controls="panel-partner"
                  onClick={() => selectTab("partner")}
                  className={`flex w-full scroll-mt-24 flex-col items-center justify-center rounded-2xl px-3 py-2.5 text-center transition-colors motion-reduce:transition-none sm:flex-1 sm:px-4 ${
                    active === "partner" ? "bg-accent text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`text-sm font-semibold uppercase tracking-wider ${
                      active === "partner" ? "text-ink" : "text-peach-ink"
                    }`}
                  >
                    Supply
                  </span>
                  <span className="text-base font-bold leading-snug sm:text-lg">
                    Become a Collection Partner
                  </span>
                </button>
              </div>
            ) : null}

            <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:items-start lg:gap-12">
              <div className="order-2 lg:order-1">
                {active === "data" ? (
                  locked ? (
                    <PilotForm />
                  ) : (
                    <div id="panel-data" role="tabpanel" aria-labelledby="tab-data">
                      <PilotForm />
                    </div>
                  )
                ) : locked ? (
                  <PartnerForm />
                ) : (
                  <div id="panel-partner" role="tabpanel" aria-labelledby="partner">
                    <PartnerForm />
                  </div>
                )}
              </div>

              <div className="order-1 lg:order-2">
                {active === "data" ? (
                  <WhatHappensNext steps={dataSteps} />
                ) : (
                  <WhatHappensNext steps={partnerSteps} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
