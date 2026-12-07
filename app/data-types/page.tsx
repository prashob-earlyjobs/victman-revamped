import Link from "next/link";
import { coreMetadata, corePage, dataTypes } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { AnnotatedMockup } from "@/components/collection/AnnotatedMockup";
import { ChildTiles } from "@/components/collection/ChildTiles";
import { CompareTable } from "@/components/collection/CompareTable";
import { TagMarquee } from "@/components/collection/TagMarquee";

export const metadata = coreMetadata("/data-types");

const modalities = dataTypes.filter((d) => d.group === "modality");
const specialists = dataTypes.filter((d) => d.group === "specialist");
const languages = dataTypes.filter((d) => d.group === "language");

const customTypes = dataTypes.filter((d) => d.capability === "Custom");
const plannedTypes = dataTypes.filter((d) => d.capability === "Planned");

const dataTypeTiles = dataTypes.slice(0, 8).map((d) => ({
  title: d.name,
  href: `/${d.slug}`,
}));

const specialistTags = specialists.map((d) => ({
  label: d.name,
  href: `/${d.slug}`,
}));

const indianLanguage = languages.find((d) => d.slug === "indian-language-speech");

const deliverySpecLines = [
  "{",
  '  "delivery_spec": {',
  '    "video": {',
  '      "resolution": "3840×2160",',
  '      "frame_rate": 60,',
  '      "codec": "H.265 MP4"',
  "    },",
  '    "sync": {',
  '      "status": "Planned",',
  '      "method": "shared clock across cameras and sensors with drift reports",',
  '      "delivery": "per-stream files plus sync manifest"',
  "    },",
  '    "segments": {',
  '      "labels": "step-level start/end timestamps and verb-noun labels",',
  '      "delivery": "video plus segment JSON"',
  "    },",
  '    "speech": {',
  '      "transcripts": "verbatim or clean transcripts, timestamps, speaker turns",',
  '      "delivery": "WAV plus JSON/TextGrid"',
  "    },",
  '    "robot_learning": {',
  '      "formats": ["RLDS", "LeRobot", "HDF5"],',
  '      "note": "episode structures compatible with common robot-learning pipelines"',
  "    }",
  "  }",
  "}",
];

const deliverySpecNotes = [
  {
    line: 4,
    title: "4K 60 fps video",
    body: "3840×2160 at 60 fps for fast hand motion and fine detail. Delivery: H.265 MP4.",
  },
  {
    line: 9,
    title: "Time-synchronised capture",
    body: "Shared clock across cameras and sensors with drift reports. Planned. Delivery: per-stream files plus sync manifest.",
  },
  {
    line: 14,
    title: "Action-segmented video",
    body: "Step-level start/end timestamps and verb-noun labels. Delivery: video plus segment JSON.",
  },
  {
    line: 18,
    title: "Transcribed speech",
    body: "Verbatim or clean transcripts, timestamps, speaker turns. Delivery: WAV plus JSON/TextGrid.",
  },
  {
    line: 22,
    title: "Robot learning formats",
    body: "Episode structures compatible with common robot-learning pipelines. Delivery: RLDS, LeRobot or HDF5.",
  },
];

const statusColumns = ["Custom", "Planned"];

const statusRows = [
  {
    label: "Count",
    cells: [String(customTypes.length), String(plannedTypes.length)],
  },
  {
    label: "Examples",
    cells: [
      customTypes
        .slice(0, 8)
        .map((d) => d.name)
        .join("; "),
      plannedTypes
        .slice(0, 8)
        .map((d) => d.name)
        .join("; "),
    ],
  },
];

const relatedLinks = [
  { href: "/data-collection", title: "Data collection" },
  { href: "/tasks", title: "Browse tasks" },
  { href: "/solutions", title: "Solutions" },
] as const;

export default function DataTypesPage() {
  const page = corePage("/data-types");

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/data-types" />

      <PageHero
        eyebrow="Data types"
        h1={page.h1}
        lead="From first-person video in a workshop to screen recordings at a desk. Each type lists the spec we capture to, the equipment and how it is delivered."
        tint="sky"
        variant="strip"
        items={[
          {
            src: "/clips/04-sewing-machine-pov-pose.mp4",
            poster: "/clips/04-sewing-machine-pov-pose.jpg",
            kind: "video",
            label: modalities[0]?.name ?? "Standard Video",
          },
          ...dataTypes.slice(1, 6).map((d, i) => ({
            src: `https://placehold.co/640x400?text=${i % 2 === 0 ? "video" : "img"}`,
            kind: "img" as const,
            label: d.name,
          })),
        ]}
      />

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ChildTiles
            eyebrow="Modalities"
            title="Data types"
            items={dataTypeTiles}
          />
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Specialist"
            title={`${specialists.length} specialist capture types`}
            sub="Stereo, multi-view, hand tracking, screen recording and more."
            tone="mint"
          />
          <div className="mt-10">
            <TagMarquee
              tags={specialistTags}
              rows={2}
              label="Specialist capture"
              duration={36}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Languages"
            title={`${languages.length} language speech types`}
            sub="Indian languages and code-mixed speech, each with its own transcript path."
            tone="peach"
          />
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="overflow-hidden rounded-3xl border border-line bg-ink">
              <div className="aspect-video">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://placehold.co/1280x720?text=video"
                  alt="Video placeholder"
                  className="media-vivid h-full w-full object-cover"
                />
              </div>
            </div>
            <div>
              <ul className="flex flex-wrap gap-2">
                {languages.slice(0, 8).map((d) => (
                  <li
                    key={d.slug}
                    className="rounded-full bg-mint px-3.5 py-1.5 text-sm font-medium text-ink"
                  >
                    {d.name}
                  </li>
                ))}
              </ul>
              {indianLanguage ? (
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Spec
                    </dt>
                    <dd className="mt-1.5 text-sm text-ink">{indianLanguage.spec}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Equipment
                    </dt>
                    <dd className="mt-1.5 text-sm text-ink">
                      {indianLanguage.equipment}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Delivery
                    </dt>
                    <dd className="mt-1.5 text-sm text-ink">
                      {indianLanguage.delivery}
                    </dd>
                  </div>
                </dl>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Formats"
            title="Formats and capture specs"
            sub="Resolution, sync, segmentation and packaging options."
            tone="lilac"
          />
          <div className="mt-10">
            <AnnotatedMockup lines={deliverySpecLines} notes={deliverySpecNotes} />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Status"
            title="Custom vs planned"
            sub={`${customTypes.length} custom and ${plannedTypes.length} planned across ${dataTypes.length} types.`}
            tone="butter"
          />
          <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-paper">
            <CompareTable columns={statusColumns} rows={statusRows} />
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
                <li key={l.href} className="py-4 first:pt-0 last:pb-0">
                  <Link
                    href={l.href}
                    className="flex items-center justify-between gap-3 text-ink outline-none transition-colors hover:text-accent-deep focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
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
