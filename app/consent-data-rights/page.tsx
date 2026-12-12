import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/core/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Consent and data rights | Victaman",
  description:
    "How Victaman obtains consent for AI training data collection and how you can exercise rights under India’s DPDP Act, 2023.",
};

const sections: LegalSection[] = [
  {
    heading: "How contributors give consent",
    body: [
      "Before any recording, we seek informed, specific consent from contributors. Consent is explained in a language the contributor understands, covering what will be captured, why, and how it may be used.",
      "We do not rely on vague or bundled consent for capture. Contributors should have a clear chance to ask questions and to decline before recording starts.",
      "Consent may be recorded in writing, digitally or by another auditable method suited to the project. A record is kept for as long as needed for the purpose and as required by law.",
    ],
  },
  {
    heading: "What consent covers",
    body: [
      "Consent typically covers the purpose of the project (for example building AI training datasets); the types of data involved (such as video, speech, images, screen recordings and related metadata); and sharing with buyers as part of agreed datasets.",
      "Project briefs and consent materials describe the scope for that engagement. If the purpose or sharing changes in a material way, we seek fresh consent where required.",
    ],
  },
  {
    heading: "Bystanders and property owners",
    body: [
      "Where a capture may include other people or private property, we take steps appropriate to the setting — for example seeking permissions, choosing locations and framing carefully, or redacting and blurring faces, identifiers and sensitive details where needed.",
      "Contributors are briefed on when to pause, avoid or flag content that should not be included. Buyers receive datasets prepared according to the agreed protocol.",
    ],
  },
  {
    heading: "Withdrawing consent",
    body: [
      "Withdrawing consent should be as easy as giving it. Contact us using the details below and tell us which project or contribution you mean.",
      "Withdrawal stops future use based on that consent, subject to law and to processing that is no longer based on consent (for example where we must retain records). It may not undo datasets already delivered to buyers under a prior valid consent, but we will explain what we can do in your case.",
    ],
  },
  {
    heading: "Rights under the DPDP Act",
    body: [
      "Under India’s Digital Personal Data Protection Act, 2023, individuals may have rights including: access to information about their personal data; correction and erasure; grievance redressal; and nominating another person to exercise rights in certain circumstances.",
      "These rights may be subject to conditions and exceptions in the Act and related rules. We will respond as required by law.",
    ],
  },
  {
    heading: "How to make a request",
    body: [
      `Email ${site.email} with the subject “Data rights request”. Include enough detail for us to identify you and the request (for example the project name, dates or contact details used at registration).`,
      "We may ask for further information to verify your identity and to locate the relevant records. We aim to handle requests promptly and within any timelines set by law.",
    ],
  },
  {
    heading: "Grievance redressal",
    body: [
      `If you have a concern about how we handle your personal data, write to ${site.email} and describe the issue. We will review and respond.`,
      "If you are not satisfied with our response, you may have the right to approach the Data Protection Board of India as provided under the DPDP Act and applicable rules.",
    ],
  },
  {
    heading: "How we handle data in projects",
    body: [
      "For a practical overview of consent, redaction, access controls and delivery practices on collection projects, see our Data security and privacy page at /data-security-privacy.",
      "That page complements this summary; project-specific consent and contracts control each engagement.",
    ],
  },
];

export default function ConsentDataRightsPage() {
  return (
    <LegalPage
      eyebrow="DPDP Act"
      h1="Consent and data rights"
      lead="How contributors consent to capture, what that consent covers, and how to exercise rights under India’s DPDP Act."
      updated="8 December 2026"
      sections={sections}
    />
  );
}
