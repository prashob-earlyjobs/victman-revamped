import Link from "next/link";
import { categories, coreMetadata, corePage, tasks } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { ChildTiles } from "@/components/collection/ChildTiles";
import { ClusterMap } from "@/components/collection/ClusterMap";
import { SegmentCompare } from "@/components/collection/SegmentCompare";

export const metadata = coreMetadata("/tasks");

const deskSlugs = new Set([
  "office",
  "printing",
  "education",
  "speech-audio",
  "visual-data",
]);

const relatedLinks = [
  { href: "/data-collection", title: "Data collection" },
  { href: "/industries", title: "Browse industries" },
  { href: "/data-types", title: "Browse data types" },
  { href: "/solutions", title: "Solutions" },
] as const;

function categoryName(slug: string) {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}

export default function TasksPage() {
  const page = corePage("/tasks");

  const byCategory = new Map<string, typeof tasks>();
  for (const t of tasks) {
    const list = byCategory.get(t.category) ?? [];
    list.push(t);
    byCategory.set(t.category, list);
  }

  const rankedGroups = [...byCategory.entries()].sort(
    (a, b) => b[1].length - a[1].length,
  );

  const taskTiles = tasks.slice(0, 8).map((t) => ({
    title: t.task,
    href: `/${t.key}`,
  }));

  const deskTasks = tasks.filter((t) => deskSlugs.has(t.category));
  const physicalTasks = tasks.filter((t) => !deskSlugs.has(t.category));

  const physicalNames = rankedGroups
    .filter(([key]) => !deskSlugs.has(key))
    .slice(0, 8)
    .map(([key]) => categoryName(key));
  const deskNames = rankedGroups
    .filter(([key]) => deskSlugs.has(key))
    .slice(0, 8)
    .map(([key]) => categoryName(key));

  const segmentOptions = [
    {
      label: "Physical world",
      rows: [
        {
          label: "Count",
          body: `${physicalTasks.length} tasks`,
        },
        {
          label: "Focus",
          body: "Workshops, kitchens, farms, warehouses, construction and field sites.",
        },
        {
          label: "Categories",
          body: physicalNames.join(", "),
        },
      ],
    },
    {
      label: "Desk and digital",
      rows: [
        {
          label: "Count",
          body: `${deskTasks.length} tasks`,
        },
        {
          label: "Focus",
          body: "Documents, classrooms, speech, print shops and visual capture.",
        },
        {
          label: "Categories",
          body: deskNames.join(", "),
        },
      ],
    },
  ];

  // Largest categories, with short task-name chips (6–8 example tasks across them).
  const clusterMap = rankedGroups.slice(0, 6).map(([key, list], groupIndex) => {
    const chipsPerGroup = groupIndex < 2 ? 2 : 1;
    return {
      id: key,
      label: categoryName(key),
      count: list.length,
      chips: list.slice(0, chipsPerGroup).map((t) => ({
        label: t.task,
        href: `/${t.key}`,
      })),
    };
  });

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/tasks" />

      <PageHero
        eyebrow="Tasks"
        h1={page.h1}
        lead="Specific jobs we can scope for capture, from brake servicing and order picking to momo making, handloom weaving and desk workflows."
        tint="butter"
        variant="compact"
        meta={
          <>
            <a href="#browse" className="hover:text-ink">
              Browse
            </a>
            <a href="#compare" className="hover:text-ink">
              Compare
            </a>
            <a href="#focus" className="hover:text-ink">
              Categories
            </a>
            <a href="#explore" className="hover:text-ink">
              Related
            </a>
          </>
        }
      />

      <section
        id="browse"
        className="scroll-mt-16 border-b border-line bg-surface py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 overflow-hidden rounded-3xl border border-line bg-ink">
            <div className="aspect-[21/9] sm:aspect-[3/1]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero/32.jpg"
                alt="Field capture"
                className="media-vivid h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <ChildTiles eyebrow="Browse" title="Tasks" items={taskTiles} />
        </div>
      </section>

      <section
        id="compare"
        className="scroll-mt-16 border-b border-line bg-paper py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Compare"
            title="Physical world vs desk and digital"
            sub={`${physicalTasks.length} physical-world tasks and ${deskTasks.length} desk and digital.`}
            tone="sky"
          />
          <div className="mt-10">
            <SegmentCompare options={segmentOptions} />
          </div>
        </div>
      </section>

      <section
        id="focus"
        className="scroll-mt-16 border-b border-line bg-surface py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Focus"
            title="Largest task categories"
            sub="Example tasks from the densest categories."
            tone="lilac"
          />
          <div className="mt-10">
            <ClusterMap
              clusters={clusterMap}
              label="Largest task categories"
              unit="tasks"
            />
          </div>
        </div>
      </section>

      <section
        id="explore"
        className="scroll-mt-16 border-b border-line bg-paper py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="butter" />
          <ul className="mt-8 divide-y divide-line">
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
      </section>

      <CtaPair />
    </>
  );
}
