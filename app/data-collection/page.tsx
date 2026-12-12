import Link from "next/link";
import { categories, coreMetadata, corePage } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { CaptureTabs } from "@/components/collection/CaptureTabs";
import { ChildTiles } from "@/components/collection/ChildTiles";
import { CompareTable } from "@/components/collection/CompareTable";
import { FlowDiagram } from "@/components/collection/FlowDiagram";
import { mediaUrl } from "@/lib/media";

export const metadata = coreMetadata("/data-collection");

const collectionSteps = [
  {
    title: "Scope",
    body: "You share the spec: modality, setting, volume and format.",
  },
  {
    title: "Recruit and consent",
    body: "Partners are onboarded and every participant consents.",
  },
  {
    title: "Capture",
    body: "Recording in real places with the agreed rigs.",
  },
  {
    title: "QA and annotate",
    body: "Checks, cleaning and labels to your schema.",
  },
  {
    title: "Deliver",
    body: "Files and metadata in your format, on your schedule.",
  },
];

const browseLinks = [
  {
    href: "/tasks",
    title: "Browse tasks",
  },
  {
    href: "/industries",
    title: "Browse industries",
  },
  {
    href: "/data-types",
    title: "Browse data types",
  },
] as const;

const comparisonColumns = ["Physical world", "Desk and digital"] as const;

const comparisonRows = [
  {
    label: "What is recorded",
    cells: [
      "Hands, tools and objects in workshops, kitchens, farms and homes",
      "Screen workflows, paperwork, speech and visual data",
    ],
  },
  {
    label: "Typical rigs",
    cells: [
      "Head and chest mounts, tripods, sensors",
      "Screen capture, scanners, microphones",
    ],
  },
  {
    label: "Outputs",
    cells: [
      "Video, hand pose, audio, sensor logs",
      "Screen video, documents, transcripts, images",
    ],
  },
];

// Generated tiles in public/media; categories without one fall back to the placeholder.
const categoryTileImages: Record<string, string> = {
  automotive: "/media/data-collection-tile-automotive.jpg",
  manufacturing: "/media/data-collection-tile-manufacturing.jpg",
  electronics: "/media/data-collection-tile-electronics.jpg",
  logistics: "/media/data-collection-tile-logistics.jpg",
  construction: "/media/data-collection-tile-construction.jpg",
  kitchen: "/media/data-collection-tile-food-prep.jpg",
  "food-processing": "/media/data-collection-tile-food-processing.jpg",
  agriculture: "/media/data-collection-tile-agriculture.jpg",
};

export default function DataCollectionPage() {
  const page = corePage("/data-collection");
  const categoryTiles = categories.slice(0, 8).map((c) => ({
    title: c.name,
    href: `/data-collection/${c.slug}`,
    image: categoryTileImages[c.slug]
      ? mediaUrl(categoryTileImages[c.slug])
      : undefined,
  }));

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/data-collection" />

      <PageHero
        eyebrow="Data collection"
        h1={page.h1}
        lead="We collect custom, consented real-world data for AI: egocentric and exocentric video, physical AI demonstrations, and desk and screen work. You set the spec, we run the capture."
        tint="peach"
        variant="collage"
        images={[
          {
            src: mediaUrl("/hero/19.jpg"),
            alt: "Metal worker grinding a part in a small workshop",
            annotations: { ratio: 1920 / 1440, tag: "Egocentric video · grinding" },
          },
        ]}
      />

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Methods"
            title="Four ways we capture"
            sub="Pick a mode to see how the capture looks in the field or at a desk."
            tone="peach"
          />
          <div className="mt-10">
            <CaptureTabs />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ChildTiles
            eyebrow="Coverage"
            title="Categories we collect"
            items={categoryTiles}
          />
        </div>
      </section>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Process"
            title="How a collection runs"
            tone="sky"
          />
          <div className="mt-10">
            <FlowDiagram nodes={collectionSteps} label="How a collection runs" />
          </div>
        </div>
      </section>

      <section className="relative border-b border-line bg-paper py-20">
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mediaUrl("/hero/29.jpg")}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Compare"
            title="Physical world vs desk and digital"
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

      <section className="border-b border-line bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="butter" />
          <ul className="mt-8 flex flex-col divide-y divide-line sm:flex-row sm:divide-x sm:divide-y-0">
            {browseLinks.map((l) => (
              <li key={l.href} className="flex-1">
                <Link
                  href={l.href}
                  className="flex items-center justify-between gap-3 px-1 py-4 text-ink outline-none transition-colors hover:text-accent-deep focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:px-5 sm:first:pl-0 sm:last:pr-0"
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
