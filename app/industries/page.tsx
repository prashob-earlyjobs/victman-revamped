import Link from "next/link";
import { seoHref } from "@/lib/seo-pages";
import { categories, coreMetadata, corePage, industries } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { ChildTiles } from "@/components/collection/ChildTiles";
import { ClusterMap } from "@/components/collection/ClusterMap";
import { SegmentCompare } from "@/components/collection/SegmentCompare";
import { mediaUrl } from "@/lib/media";

export const metadata = coreMetadata("/industries");

// Generated tiles in public/media, in industry-list order.
const industryTileImages = [
  "/media/industries-tile-automotive-oems.jpg",
  "/media/industries-tile-aftermarket.jpg",
  "/media/industries-tile-two-wheeler.jpg",
  "/media/industries-tile-ev.jpg",
  "/media/industries-tile-auto-components.jpg",
  "/media/industries-tile-heavy-equipment.jpg",
  "/media/industries-tile-discrete-manufacturing.jpg",
  "/media/industries-tile-process-manufacturing.jpg",
];

const deskSlugs = new Set([
  "office",
  "printing",
  "education",
  "speech-audio",
  "visual-data",
]);

const relatedLinks = [
  { href: "/data-collection", title: "Data collection" },
  { href: "/tasks", title: "Browse tasks" },
  { href: "/locations", title: "Browse locations" },
  { href: "/solutions", title: "Solutions" },
] as const;

function categoryName(slug: string) {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}

export default function IndustriesPage() {
  const page = corePage("/industries");

  const byFirst = new Map<string, typeof industries>();
  for (const ind of industries) {
    const group = ind.relatedCategories[0] ?? "other";
    const list = byFirst.get(group) ?? [];
    list.push(ind);
    byFirst.set(group, list);
  }

  const rankedGroups = [...byFirst.entries()].sort(
    (a, b) => b[1].length - a[1].length,
  );

  const industryTiles = industries.slice(0, 8).map((ind, i) => ({
    title: ind.name,
    href: `/industries/${ind.slug}`,
    image: mediaUrl(industryTileImages[i]),
  }));

  const deskIndustries = industries.filter((ind) =>
    ind.relatedCategories.some((c) => deskSlugs.has(c)),
  );
  const physicalIndustries = industries.filter(
    (ind) => !ind.relatedCategories.some((c) => deskSlugs.has(c)),
  );

  const physicalNames = rankedGroups
    .filter(([key]) => !deskSlugs.has(key))
    .slice(0, 8)
    .map(([key]) => categoryName(key));
  const deskNames = deskIndustries.slice(0, 8).map((ind) => ind.name);

  const segmentOptions = [
    {
      label: "Physical world",
      rows: [
        {
          label: "Count",
          body: `${physicalIndustries.length} industries`,
        },
        {
          label: "Focus",
          body: "Factories, kitchens, farms, warehouses and field sites.",
        },
        {
          label: "Examples",
          body: physicalNames.join(", "),
        },
      ],
    },
    {
      label: "Desk and digital",
      rows: [
        {
          label: "Count",
          body: `${deskIndustries.length} industries`,
        },
        {
          label: "Focus",
          body: "Back offices, classrooms, documents and visual review.",
        },
        {
          label: "Examples",
          body: deskNames.join(", "),
        },
      ],
    },
  ];

  const clusterMap = rankedGroups.slice(0, 6).map(([key, list]) => ({
    id: key,
    label: categoryName(key),
    count: list.length,
    chips: list.slice(0, 6).map((ind) => ({
      label: ind.name,
      href: seoHref(`/industries/${ind.slug}`) ?? "",
    })),
  }));

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/industries" />

      <PageHero
        eyebrow="Industries"
        h1={page.h1}
        lead="Real-world AI training data from factories, kitchens, farms, warehouses and back offices: what teams in each industry build, and why India is a good place to collect it."
        tint="peach"
        variant="collage"
        images={[
          {
            src: mediaUrl("/media/industries-focus.jpg"),
            alt: "Garment factory floor with rows of sewing operators",
            annotations: { ratio: 1920 / 1440, tag: "Line-side video · garment sewing" },
          },
        ]}
      />

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ChildTiles
            eyebrow="Browse"
            title="Industries"
            items={industryTiles}
          />
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Compare"
            title="Physical world vs desk and digital"
            sub={`${physicalIndustries.length} physical-world industries and ${deskIndustries.length} desk and digital.`}
            tone="sky"
          />
          <div className="mt-10">
            <SegmentCompare options={segmentOptions} />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Focus"
            title="Largest industry clusters"
            sub="Cluster size from the industry list, with linked examples."
            tone="lilac"
          />
          <div className="mt-10">
            <ClusterMap
              clusters={clusterMap}
              label="Largest industry clusters"
              unit="industries"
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
                  src={mediaUrl("/media/industries-related.jpg")}
                  alt="Engineer checking a pressure gauge in Vadodara"
                  className="media-vivid h-full w-full object-cover"
                  loading="lazy"
                />
                <MediaAnnotations ratio={4 / 3} tag="Video · shop-floor tasks" />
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
