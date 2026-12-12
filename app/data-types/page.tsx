import Link from "next/link";
import { seoHref } from "@/lib/seo-pages";
import { coreMetadata, corePage, dataTypes } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { AnnotatedMockup } from "@/components/collection/AnnotatedMockup";
import { ChildTiles } from "@/components/collection/ChildTiles";
import { CompareTable } from "@/components/collection/CompareTable";
import { TagMarquee } from "@/components/collection/TagMarquee";
import { mediaUrl } from "@/lib/media";

export const metadata = coreMetadata("/data-types");

const modalities = dataTypes.filter((d) => d.group === "modality");
const specialists = dataTypes.filter((d) => d.group === "specialist");
const languages = dataTypes.filter((d) => d.group === "language");

const customTypes = dataTypes.filter((d) => d.capability === "Custom");
const plannedTypes = dataTypes.filter((d) => d.capability === "Planned");

// Generated tiles in public/media, in data-type order.
const dataTypeTileImages = [
  "/media/data-types-tile-standard-video.jpg",
  "/media/data-types-tile-egocentric-video.jpg",
  "/media/data-types-tile-image-data.jpg",
  "/media/data-types-tile-audio.jpg",
  "/media/data-types-tile-speech.jpg",
  "/media/data-types-tile-indian-language-speech.jpg",
  "/media/data-types-tile-text.jpg",
  "/media/data-types-tile-handwriting.jpg",
];

const dataTypeTiles = dataTypes.slice(0, 8).map((d, i) => ({
  title: d.name,
  href: `/data-types/${d.slug}`,
  image: mediaUrl(dataTypeTileImages[i]),
}));

const specialistTags = specialists.map((d) => ({
  label: d.name,
  href: seoHref(`/data-types/${d.slug}`),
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
        variant="collage"
        images={[
          {
            src: mediaUrl("/clips/04-sewing-machine-pov-pose.mp4"),
            poster: mediaUrl("/clips/04-sewing-machine-pov-pose.jpg"),
            kind: "video",
            alt: "First-person video of sewing at a machine",
            annotations: { ratio: 16 / 9, tag: "Video · egocentric + hand pose" },
          },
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
              <div className="relative aspect-video overflow-hidden">
                <video
                  src={mediaUrl("/media/data-types-languages.mp4")}
                  poster={mediaUrl("/media/data-types-languages.jpg")}
                  className="media-vivid h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Elderly man on a Varanasi ghat speaking into a field recorder"
                />
                <MediaAnnotations
                  ratio={16 / 9}
                  tag="Speech · field recording"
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
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaUrl("/media/data-types-related.jpg")}
                  alt="Photographing handwritten notebook pages in Guwahati"
                  className="media-vivid h-full w-full object-cover"
                  loading="lazy"
                />
                <MediaAnnotations ratio={4 / 3} tag="Handwriting · form scans" />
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
