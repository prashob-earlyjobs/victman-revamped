import Link from "next/link";
import { coreMetadata, corePage } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { PageHero } from "@/components/core/PageHero";
import { ConsentFormMockup } from "@/components/core/hero/ConsentFormMockup";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { AnnotatedMockup } from "@/components/collection/AnnotatedMockup";
import { LifecycleTrack } from "@/components/collection/LifecycleTrack";
import { RedactionSlider } from "@/components/collection/RedactionSlider";
import { SegmentCompare } from "@/components/collection/SegmentCompare";
import { SplitChecklist } from "@/components/collection/SplitChecklist";
import { mediaUrl } from "@/lib/media";

export const metadata = coreMetadata("/data-security-privacy");

const lifecycleStages = [
  {
    id: "consent",
    label: "Consent",
    description:
      "Informed consent in a language the person understands, recorded before capture.",
  },
  {
    id: "permission",
    label: "Permission",
    description:
      "Owner permission for homes, shops and workplaces where we record.",
  },
  { id: "capture", label: "Capture" },
  {
    id: "redact",
    label: "Redact",
    description:
      "Faces, screens and documents are blurred or redacted when the spec requires it.",
  },
  {
    id: "transfer",
    label: "Transfer",
    description: "Encrypted delivery to your storage or ours.",
  },
  {
    id: "retain",
    label: "Retain",
    description: "Kept only as long as the project terms allow.",
  },
  {
    id: "delete",
    label: "Delete",
    description:
      "Data is deleted on the schedule agreed with the buyer, or on a contributor's valid request where applicable.",
  },
] as const;

const provenanceLines = [
  "{",
  '  "participant_id": "<participant-id>",',
  '  "consent_record_id": "<consent-record-id>",',
  '  "capture_location_permission": "<site-permission-id>",',
  '  "redaction_status": "<per-spec>",',
  '  "retention_until": "<per-project-terms>",',
  '  "transfer": "encrypted"',
  "}",
];

const provenanceNotes = [
  {
    line: 3,
    title: "consent_record_id",
    body: "Informed consent recorded before capture, linked to the file.",
  },
  {
    line: 4,
    title: "capture_location_permission",
    body: "Owner permission for the home, shop or workplace where we record.",
  },
  {
    line: 5,
    title: "redaction_status",
    body: "Faces, screens and documents blurred or redacted when the spec requires it.",
  },
  {
    line: 6,
    title: "retention_until",
    body: "Kept only as long as the project terms allow.",
  },
];

const deskCareItems = [
  {
    text: "Screen and document capture can show personal or customer data.",
  },
  {
    text: "We use test accounts, synthetic documents or redaction, agreed in the protocol.",
  },
  {
    text: "Encrypted delivery to your storage or ours.",
  },
];

const compareOptions = [
  {
    label: "Field and places",
    rows: [
      {
        label: "Consent",
        body: "Informed consent in a language the person understands, before capture",
      },
      {
        label: "Places",
        body: "Owner permission for homes, shops and workplaces where we record",
      },
      {
        label: "Personal data",
        body: "Faces blurred or redacted when the spec requires it",
      },
    ],
  },
  {
    label: "Desk and digital",
    rows: [
      {
        label: "Risk",
        body: "Screen and document capture can show personal or customer data",
      },
      {
        label: "Controls",
        body: "Test accounts, synthetic documents or redaction, agreed in the protocol",
      },
      {
        label: "Transfer",
        body: "Encrypted delivery to your storage or ours",
      },
    ],
  },
];

const relatedLinks = [
  { href: "/faq", title: "FAQ" },
  { href: "/about", title: "About" },
] as const;

export default function DataSecurityPrivacyPage() {
  const page = corePage("/data-security-privacy");

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/data-security-privacy" />

      <PageHero
        eyebrow="Consent and privacy"
        h1={page.h1}
        lead="How we handle contributor consent, property permissions, personal data, retention, deletion and secure transfer, shaped around India's DPDP Act."
        tint="lilac"
        variant="mockup"
      >
        <ConsentFormMockup />
      </PageHero>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Privacy"
            title="What we cover"
            sub="Consent, permissions, personal data, retention, deletion and transfer."
            tone="lilac"
          />
          <LifecycleTrack stages={lifecycleStages} />
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Privacy"
            title="Redaction"
            sub="Faces, screens and documents blurred or redacted when the spec requires it."
            tone="sky"
          />
          <RedactionSlider />
        </div>
      </section>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Provenance"
            title="Travels with every file"
            sub="Metadata fields linked to each capture."
            tone="mint"
          />
          <div className="mt-10">
            <AnnotatedMockup lines={provenanceLines} notes={provenanceNotes} />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Desk work"
            title="Desk work needs extra care"
            tone="sky"
          />
          <div className="mt-10">
            <SplitChecklist
              items={deskCareItems}
              media={{
                src: mediaUrl("/hero/33.jpg"),
                alt: "Laptop screen showing a form with redacted fields",
                kind: "img",
              }}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Compare"
            title="Field places vs desk and digital"
            tone="peach"
          />
          <div className="mt-10">
            <SegmentCompare options={compareOptions} />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="butter" />
          <ul className="mt-8 divide-y divide-line">
            {relatedLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex items-center justify-between gap-3 py-4 text-ink outline-none transition-colors hover:text-accent-deep focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  <span className="font-semibold">{l.title}</span>
                  <span aria-hidden="true" className="text-muted">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaPair />
    </>
  );
}
