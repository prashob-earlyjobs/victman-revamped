import Link from "next/link";
import { coreMetadata, corePage } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { PageHero } from "@/components/core/PageHero";
import { PipelineDemo } from "@/components/core/PipelineDemo";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { ProcessPipeline } from "@/components/collection/ProcessPipeline";
import { CheckpointTabs, type CheckpointLike } from "@/components/collection/CheckpointTabs";
import { CompareTable } from "@/components/collection/CompareTable";
import { mediaUrl } from "@/lib/media";

export const metadata = coreMetadata("/data-operations");

const processSteps = [
  {
    label: "Protocol",
    body: "We turn your request into a written protocol: task, setting, people, devices, format.",
    icon: "protocol",
  },
  {
    label: "Partners",
    body: "We pick partners by location, language, skill and equipment.",
    icon: "people",
  },
  {
    label: "Pilot",
    body: "A small first batch you review before anything scales.",
    icon: "pilot",
  },
  {
    label: "Capture",
    body: "Partners collect to the protocol, in batches.",
    icon: "capture",
  },
  {
    label: "QA",
    body: "Automated checks and human review against the acceptance criteria.",
    icon: "qa",
  },
  {
    label: "Delivery",
    body: "Data, metadata and consent records delivered to your storage or ours.",
    icon: "delivery",
  },
] as const;

const checkpoints: readonly CheckpointLike[] = [
  {
    id: "protocol",
    label: "A written protocol",
    body: "Signed off before capture starts.",
  },
  {
    id: "pilot",
    label: "A pilot to review",
    body: "Real files from the real setting, not a sample reel.",
  },
  {
    id: "batch",
    label: "Batch delivery",
    body: "Files, manifest and consent records together.",
  },
];

const comparisonColumns = ["Before scale", "At delivery"] as const;

const comparisonRows = [
  {
    label: "Protocol / Capture",
    cells: [
      "A written protocol signed off before capture starts",
      "Partners collect to the protocol, in batches",
    ],
  },
  {
    label: "Pilot / Validation",
    cells: [
      "A small first batch you review — real files from the real setting",
      "Automated checks and human review against acceptance criteria",
    ],
  },
  {
    label: "Decision / Handoff",
    cells: [
      "You check the data before anything scales",
      "Files, manifest and consent records delivered together",
    ],
  },
];

const relatedLinks = [
  { href: "/quality-assurance", title: "Quality assurance" },
  { href: "/data-security-privacy", title: "Consent and privacy" },
  { href: "/request-data", title: "Start a project" },
] as const;

export default function DataOperationsPage() {
  const page = corePage("/data-operations");

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/data-operations" />

      <PageHero
        eyebrow="Operations"
        h1={page.h1}
        lead="Every project runs the same six steps, so you know what happens next and when you get to check the data."
        tint="sky"
        variant="mockup"
      >
        <PipelineDemo />
      </PageHero>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Process"
            title={`The ${processSteps.length} steps`}
            sub="From written protocol to secure delivery."
            tone="sky"
          />
          <ProcessPipeline steps={processSteps} />
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Checkpoints"
            title="What you get at each checkpoint"
            sub="Protocol, pilot and batch handoff."
            tone="peach"
          />
          <CheckpointTabs checkpoints={checkpoints} />
        </div>
      </section>

      <section className="relative border-b border-line bg-surface py-20">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-20"
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mediaUrl("/media/data-operations-compare-bg.jpg")}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Compare"
            title="Before scale vs at delivery"
            tone="lilac"
          />
          <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-paper/90 backdrop-blur-sm">
            <CompareTable
              columns={[...comparisonColumns]}
              rows={comparisonRows}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="butter" />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="overflow-hidden rounded-3xl border border-line bg-ink">
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaUrl("/media/data-operations-related.jpg")}
                  alt="QA lead inspecting a camera rig in Jaipur"
                  className="media-vivid h-full w-full object-cover"
                  loading="lazy"
                />
                <MediaAnnotations ratio={4 / 3} tag="Kit check · camera rig" />
              </div>
            </div>
            <ul className="divide-y divide-line">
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
        </div>
      </section>

      <CtaPair />
    </>
  );
}
