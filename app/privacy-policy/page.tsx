import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/core/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Victaman",
  description:
    "How Victaman Services Pvt. Ltd. collects, uses and protects personal data under India’s DPDP Act, 2023.",
};

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    body: [
      `${site.legalName} (“Victaman”, “we”, “us”) is an Indian company based in Bengaluru, India. We collect real-world AI training data — including video, speech, images and screen recordings — from consenting contributors and deliver datasets to AI teams.`,
      `This Privacy Policy explains how we handle personal data in connection with our website, enquiry forms and data-collection work. It is a general summary under India’s Digital Personal Data Protection Act, 2023 (DPDP Act) and is not legal advice.`,
    ],
  },
  {
    heading: "What we collect",
    body: [
      "Website visitors. When you browse our site we may collect technical information such as IP address, device and browser type, pages viewed and approximate location derived from IP. See Cookies and analytics below.",
      "Buyers and enquirers. If you fill in a form or email us, we collect the contact details and project information you provide — typically name, organisation, email, phone (if given) and the content of your enquiry.",
      "Collection partners and contributors. When you register or take part in a project we may collect identity and contact details, payment details needed for payouts, and the recordings and related metadata you contribute (for example video, audio, images, screen recordings and task notes).",
      "We only collect what is needed for the purpose at hand. We do not ask for more sensitive information than a project requires.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use personal data to operate and improve the website; respond to enquiries; register and communicate with partners; run consented data-collection projects; process payouts; deliver agreed datasets to buyers; meet legal and contractual obligations; and protect our rights and the security of our systems.",
      "Recordings contributed for a project are used to build the datasets described in that project’s brief and consent materials, and for related quality, redaction and delivery work.",
    ],
  },
  {
    heading: "Legal basis",
    body: [
      "Under the DPDP Act we process personal data with consent where required, and for other legitimate uses permitted by law — for example to provide a service you have requested, to meet a legal obligation, or for employment-related purposes where applicable.",
      "For collection partners and contributors, recording and use of contributed media is based on informed consent given before capture, as described in our Consent and data rights page.",
    ],
  },
  {
    heading: "Sharing",
    body: [
      "With buyers: personal data that forms part of an agreed dataset (including contributed recordings and related metadata) is shared only as set out in the project brief and consent materials.",
      "With service providers: we may use contracted providers for hosting, communications, payments and similar operations. They must process data only on our instructions and under appropriate safeguards.",
      "When required by law: we may disclose information if a competent authority or court requires it, or to establish, exercise or defend legal claims.",
      "We do not sell personal data.",
    ],
  },
  {
    heading: "Storage and security",
    body: [
      "We store personal data using measures appropriate to the sensitivity of the data and the risks involved. Access is limited to people who need it for their role.",
      "No method of transmission or storage is completely secure. We work to reduce risk and to respond if an incident occurs.",
    ],
  },
  {
    heading: "Retention",
    body: [
      "We keep personal data for as long as needed for the purpose and as required by law. When it is no longer needed we delete or anonymise it where reasonably practicable.",
      "Contributed recordings and related project records may be retained for delivery, quality review, audit and contractual reasons for as long as needed for those purposes and as required by law.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "Under the DPDP Act you may have rights to access information about your personal data, seek correction and erasure, withdraw consent where processing is based on consent, nominate another person in certain cases, and seek grievance redressal.",
      `To make a request, email ${site.email} with the subject “Data rights request”. We may need to verify your identity before responding. More detail is on our Consent and data rights page.`,
    ],
  },
  {
    heading: "Cookies and analytics",
    body: [
      "We use basic, minimal cookies and similar technologies that help the site work and give us a simple view of traffic (for example pages visited). We do not use these tools to build detailed advertising profiles.",
      "You can control cookies through your browser settings. Blocking some cookies may affect how the site works.",
    ],
  },
  {
    heading: "Children",
    body: [
      "We do not knowingly collect personal data from children without verifiable parental consent. If you believe a child has provided us data without such consent, contact us and we will take appropriate steps.",
    ],
  },
  {
    heading: "Changes",
    body: [
      "We may update this Privacy Policy from time to time. The “Last updated” date at the top of the page will change when we do. Continued use of the site after an update means you should review the revised text.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `For privacy questions or data-rights requests, write to ${site.email}. ${site.legalName}, Bengaluru, India.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      h1="Privacy Policy"
      lead="How we collect, use and protect personal data when you visit our site, enquire as a buyer, or contribute as a collection partner."
      updated="8 December 2026"
      sections={sections}
    />
  );
}
