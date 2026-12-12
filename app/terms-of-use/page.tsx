import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/core/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use | Victaman",
  description:
    "Terms governing use of the Victaman website and general information about our AI data-collection services.",
};

const sections: LegalSection[] = [
  {
    heading: "Acceptance",
    body: [
      `These Terms of Use govern your access to and use of the website operated by ${site.legalName} (“Victaman”, “we”, “us”), based in Bengaluru, India. By using the site you agree to these terms. If you do not agree, do not use the site.`,
      "This page is a general summary and is not legal advice. Project work with buyers or collection partners is governed by separate written agreements and consent materials.",
    ],
  },
  {
    heading: "Use of the site",
    body: [
      "You may use the site for lawful, non-commercial browsing and to submit enquiries or partner registration forms as offered on the site.",
      "You must not misuse the site — for example by attempting unauthorised access, disrupting service, scraping at scale without permission, or uploading harmful or unlawful content.",
    ],
  },
  {
    heading: "Information on the site",
    body: [
      "Content on this site is general information about our services. It is not an offer, quotation or commitment to supply data or engage partners on any particular terms.",
      "Descriptions of capabilities, locations, formats and processes may change. We aim to keep information accurate but do not warrant that every detail is complete or current.",
    ],
  },
  {
    heading: "Forms and enquiries",
    body: [
      "When you submit a form or email us, you confirm that the information you provide is accurate and that you are authorised to share it.",
      "Submitting an enquiry does not create a contract. We may or may not respond, depending on fit, capacity and our policies.",
    ],
  },
  {
    heading: "Partner registration",
    body: [
      "Registering as a collection partner adds you to our network for consideration. It does not guarantee work, invitation to any project, or payment.",
      "Project invitations, briefs, consent and payout terms are set separately for each engagement.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "The site’s design, text, branding, graphics and other materials are owned by Victaman or our licensors. You may not copy, modify or redistribute them except as allowed by law or with our prior written consent.",
      "Trademarks and names on the site remain the property of their owners.",
    ],
  },
  {
    heading: "Acceptable use",
    body: [
      "You agree not to use the site to break the law; infringe others’ rights; harass or harm anyone; transmit malware or spam; or misrepresent your identity or affiliation.",
      "We may suspend or block access if we reasonably believe these terms have been breached.",
    ],
  },
  {
    heading: "Third-party links",
    body: [
      "The site may link to third-party websites. We are not responsible for their content, privacy practices or availability. Following a link is at your own risk.",
    ],
  },
  {
    heading: "Disclaimers",
    body: [
      "The site is provided on an “as is” and “as available” basis. To the fullest extent permitted by law, we disclaim warranties of merchantability, fitness for a particular purpose and non-infringement.",
      "We do not guarantee uninterrupted or error-free access, or that defects will be corrected.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      "To the extent permitted by law, Victaman and its directors, employees and agents are not liable for any indirect, incidental, special, consequential or punitive damages, or for loss of profits, data, goodwill or business opportunities, arising from your use of the site or reliance on its content.",
      "Nothing in these terms excludes or limits liability that cannot be excluded or limited under applicable Indian law.",
    ],
  },
  {
    heading: "Governing law",
    body: [
      "These terms are governed by the laws of India. Courts at Bengaluru, India have exclusive jurisdiction over disputes arising from these terms or use of the site, subject to any mandatory rights you may have under applicable law.",
    ],
  },
  {
    heading: "Changes",
    body: [
      "We may update these Terms of Use from time to time. The “Last updated” date will change when we do. Continued use of the site after an update constitutes acceptance of the revised terms.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `Questions about these terms: write to ${site.email}. ${site.legalName}, Bengaluru, India.`,
    ],
  },
];

export default function TermsOfUsePage() {
  return (
    <LegalPage
      eyebrow="Legal"
      h1="Terms of Use"
      lead="Rules for using the Victaman website. Project work with buyers and partners is covered by separate agreements."
      updated="8 December 2026"
      sections={sections}
    />
  );
}
