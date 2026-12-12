import Link from "next/link";
import { coreMetadata, corePage } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { PageHero } from "@/components/core/PageHero";
import { QcChecklistMockup } from "@/components/core/hero/QcChecklistMockup";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { CompareTable } from "@/components/collection/CompareTable";
import { QcGate } from "@/components/collection/QcGate";
import { SplitChecklist } from "@/components/collection/SplitChecklist";
import { mediaUrl } from "@/lib/media";

export const metadata = coreMetadata("/quality-assurance");

const layers = [
  {
    title: "Protocol checks",
    body: "Partners are briefed on the protocol, and early captures are checked against it.",
  },
  {
    title: "Automated validation",
    body: "Resolution, duration, frame rate, audio levels and file integrity checked by script.",
  },
  {
    title: "Human review",
    body: "Reviewers check task steps, framing and labels against the spec.",
  },
];

const criteria = [
  {
    id: "video",
    name: "Video",
    checks: "resolution, frame rate, field of view, hands-in-frame",
  },
  {
    id: "audio",
    name: "Audio",
    checks: "sample rate, noise floor, clipping, speaker metadata",
  },
  {
    id: "images",
    name: "Image datasets",
    checks: "resolution floor, angles, lighting variation",
  },
  {
    id: "screen",
    name: "Screen and documents",
    checks: "legibility, resolution, redaction of personal data",
  },
];

const checklist = [
  {
    text: "resolution ≥ spec — Video — resolution checked by script.",
  },
  {
    text: "frame rate locked — Video — frame rate checked by script.",
  },
  {
    text: "hands in frame — Video — framing checked in human review.",
  },
  {
    text: "audio noise floor — Audio — levels checked by script.",
  },
  {
    text: "consent record linked — Consent record linked to the capture.",
  },
  {
    text: "metadata complete — Metadata checked against the protocol.",
  },
];

const comparisonColumns = ["Before the pilot", "Every batch"] as const;

const comparisonRows = [
  {
    label: "You set the bar / Three layers",
    cells: [
      "Measurable acceptance criteria are agreed with you before the pilot.",
      "Protocol checks, automated technical validation and human review.",
    ],
  },
  {
    label: "Protocol / Against the criteria",
    cells: [
      "Partners are briefed on the protocol before capture scales.",
      "Every batch is checked against the acceptance criteria you agreed.",
    ],
  },
];

const relatedLinks = [
  { href: "/data-operations", title: "Data operations" },
  { href: "/data-types", title: "Data types" },
] as const;

export default function QualityAssurancePage() {
  const page = corePage("/quality-assurance");

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/quality-assurance" />

      <PageHero
        eyebrow="Quality"
        h1={page.h1}
        lead="Quality is agreed before capture and checked at every batch: protocol checks, automated technical validation and human review."
        tint="butter"
        variant="mockup"
      >
        <QcChecklistMockup items={checklist} />
      </PageHero>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Layers"
            title="Three layers of checks"
            sub="Protocol checks, automated validation, then human review."
            tone="butter"
          />
          <div className="mt-10">
            <QcGate layers={layers} />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Criteria"
            title="Acceptance criteria"
            sub="You set the bar. What we check by modality."
            tone="sky"
          />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[28rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-line">
                  <th className="py-3 pr-6 text-xs font-semibold uppercase tracking-wide text-muted">
                    Modality
                  </th>
                  <th className="py-3 text-xs font-semibold uppercase tracking-wide text-muted">
                    What we check
                  </th>
                </tr>
              </thead>
              <tbody>
                {criteria.map((row) => (
                  <tr key={row.id} className="border-b border-line">
                    <td className="py-4 pr-6 align-top font-semibold text-ink">
                      {row.name}
                    </td>
                    <td className="py-4 text-sm leading-relaxed text-muted">
                      {row.checks}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Checklist"
            title="Acceptance checklist"
            sub="Checks that run against every batch."
            tone="mint"
          />
          <div className="mt-10">
            <SplitChecklist
              items={checklist}
              media={{
                src: mediaUrl("/media/quality-assurance-checklist.jpg"),
                alt: "Reviewer ticking a batch checklist beside SD cards and a camera",
                kind: "img",
              }}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="When"
            title="Agreed before capture, checked every batch"
            tone="lilac"
          />
          <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-paper">
            <CompareTable
              columns={[...comparisonColumns]}
              rows={comparisonRows}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="peach" />
          <ul className="mt-8 divide-y divide-line">
            {relatedLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex items-center justify-between gap-3 py-4 text-ink outline-none transition-colors hover:text-accent-deep focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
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
