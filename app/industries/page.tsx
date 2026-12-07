import Link from "next/link";
import { categories, coreMetadata, corePage, industries } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { ChildTiles } from "@/components/collection/ChildTiles";
import { ClusterMap } from "@/components/collection/ClusterMap";
import { SegmentCompare } from "@/components/collection/SegmentCompare";

export const metadata = coreMetadata("/industries");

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

  const industryTiles = industries.slice(0, 8).map((ind) => ({
    title: ind.name,
    href: `/${ind.slug}`,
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
      href: `/${ind.slug}`,
    })),
  }));

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/industries" />

      <PageHero
        eyebrow="Industries"
        h1={page.h1}
        lead="Factories, kitchens, farms, warehouses and back offices. What teams in each industry build, and why India is a good place to collect it."
        tint="peach"
        variant="band"
        media={{
          src: "https://placehold.co/1600x900?text=video",
          kind: "img",
        }}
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
