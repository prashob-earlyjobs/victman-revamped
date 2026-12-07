import Link from "next/link";
import {
  categories,
  coreMetadata,
  corePage,
  dataTypes,
  tasks,
} from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { RequestForms } from "@/components/RequestForms";
import { CompareTable } from "@/components/collection/CompareTable";
import { FlowDiagram } from "@/components/collection/FlowDiagram";
import { SplitChecklist } from "@/components/collection/SplitChecklist";

export const metadata = coreMetadata("/request-data");

const checklistItems = [
  {
    text: "The task or activity. What people do in the real setting you want to train on.",
  },
  {
    text: "Data type and format. Video, speech, images, robotics demonstrations or custom.",
  },
  {
    text: "Volume and timeline. How much you need and when you need a first batch.",
  },
  {
    text: "Languages, locations or environments. Where capture should happen and which languages matter.",
  },
  {
    text: "How you will check quality. The acceptance criteria you will use on the pilot.",
  },
];

const nextSteps = [
  { title: "Reply", body: "We reply with questions and a scoped plan." },
  {
    title: "Pilot",
    body: "A bounded pilot batch you check against your criteria.",
  },
  {
    title: "Scale",
    body: "Nothing larger runs until you approve the pilot.",
  },
];

const comparisonColumns = ["Listed on the site", "Not in the catalogue"];

const comparisonRows = [
  {
    label: "Categories / Still request",
    cells: [
      `${categories.length} collection categories across physical and desk work`,
      "Describe the task, data type, volume and timeline and get a scoped response.",
    ],
  },
  {
    label: "Data types / On the form",
    cells: [
      `${dataTypes.length} modalities with specs and delivery formats`,
      "Custom / not listed is a data type option.",
    ],
  },
  {
    label: "Tasks / Next step",
    cells: [
      `${tasks.length} specific activities that can be scoped`,
      "We reply with questions and a scoped plan.",
    ],
  },
];

const relatedLinks = [
  { href: "/data-collection", title: "What we collect" },
  { href: "/data-types", title: "Data types" },
  { href: "/data-operations", title: "How operations work" },
  { href: "/faq", title: "FAQ" },
] as const;

export default function RequestDataPage() {
  const page = corePage("/request-data");

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/request-data" />

      <PageHero
        eyebrow="For AI teams"
        h1={page.h1}
        lead="Describe the task, data type, volume and timeline, even if it is not in our catalogue, and get a scoped response."
        tint="peach"
        variant="compact"
        meta={
          <>
            <a href="#form" className="hover:text-ink">
              Form
            </a>
            <a href="#brief" className="hover:text-ink">
              Brief
            </a>
            <a href="#process" className="hover:text-ink">
              Next steps
            </a>
            <a href="#compare" className="hover:text-ink">
              Catalogue
            </a>
          </>
        }
      />

      <RequestForms
        only="data"
        id="form"
        image="https://placehold.co/1024x512?text=img"
      />

      <section
        id="brief"
        className="scroll-mt-16 border-b border-line bg-surface py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Brief"
            title="A good request covers"
            sub="Cover these points, then fill the form with as much as you know."
            tone="mint"
          />
          <div className="mt-10">
            <SplitChecklist
              items={checklistItems}
              media={{
                src: "https://placehold.co/1024x768?text=img",
                alt: "Image placeholder",
                kind: "img",
              }}
            />
          </div>
        </div>
      </section>

      <section
        id="process"
        className="scroll-mt-16 border-b border-line bg-paper py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Process" title="What happens next" tone="peach" />
          <div className="mt-10">
            <FlowDiagram nodes={nextSteps} label="What happens next" />
          </div>
        </div>
      </section>

      <section
        id="compare"
        className="scroll-mt-16 border-b border-line bg-surface py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Compare"
            title="Catalogue or custom"
            sub="Request from what is listed, or describe something new."
            tone="sky"
          />
          <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-paper">
            <CompareTable columns={comparisonColumns} rows={comparisonRows} />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="butter" />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="overflow-hidden rounded-3xl border border-line bg-ink">
              <div className="aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://placehold.co/1024x768?text=img"
                  alt="Image placeholder"
                  className="media-vivid h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <ul className="divide-y divide-line">
              {relatedLinks.map((l) => (
                <li key={l.href} className="first:pt-0 last:pb-0">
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
