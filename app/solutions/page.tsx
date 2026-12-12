import { placeholderSrc } from "@/lib/placeholder";
import { mediaUrl } from "@/lib/media";
import Link from "next/link";
import { categories, coreMetadata, corePage, solutions } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import {
  ClusterOrbit,
  type ClusterOrbitCluster,
} from "@/components/collection/ClusterOrbit";

export const metadata = coreMetadata("/solutions");

const relatedLinks = [
  {
    href: "/data-collection",
    title: "Data collection",
  },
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
    title: "Data types",
  },
] as const;

function categoryName(slug: string) {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}

// Generated orbit tiles in public/media, keyed by category cluster.
const clusterImages: Record<string, string> = {
  "visual-data": "/media/solutions-cluster-visual-data.jpg",
  "everyday-life": "/media/solutions-cluster-everyday-life.jpg",
  "speech-audio": "/media/solutions-cluster-speech-audio.jpg",
  robotics: "/media/solutions-cluster-robotics.jpg",
  household: "/media/solutions-cluster-household.jpg",
  office: "/media/solutions-cluster-office-docs.jpg",
  transport: "/media/solutions-cluster-transport.jpg",
  "hand-object": "/media/solutions-cluster-dexterous.jpg",
};

export default function SolutionsPage() {
  const page = corePage("/solutions");

  const byFirst = new Map<string, typeof solutions>();
  for (const s of solutions) {
    const group = s.relatedCategories[0] ?? "other";
    const list = byFirst.get(group) ?? [];
    list.push(s);
    byFirst.set(group, list);
  }

  const rankedGroups = [...byFirst.entries()].sort(
    (a, b) => b[1].length - a[1].length,
  );

  const orbitClusters: ClusterOrbitCluster[] = rankedGroups
    .slice(0, 8)
    .map(([key, list]) => ({
      id: key,
      label: categoryName(key),
      count: list.length,
      image: clusterImages[key] ? mediaUrl(clusterImages[key]) : undefined,
      solutions: list.slice(0, 4).map((s) => ({
        slug: s.slug,
        name: s.name,
        problem: s.problem,
      })),
    }));

  const directAnswer = `Each solution names the problem and the mix of data we collect for it. ${solutions.length} solutions across ${rankedGroups.length} category clusters — for AI labs, robotics, speech, vision and document teams.`;

  const stripItems = rankedGroups.slice(0, 6).map(([key], i) => ({
    src: placeholderSrc(640, 400, i % 2 === 0 ? "video" : "img"),
    kind: "img" as const,
    label: categoryName(key),
  }));

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/solutions" />

      <PageHero
        eyebrow="Solutions"
        h1={page.h1}
        lead="Pick the team you are on. Each solution names the problem and the mix of data we collect for it, for AI labs, robotics, speech, vision and document teams."
        tint="lilac"
        variant="collage"
        images={[
          {
            src: mediaUrl("/media/request-data-hero.jpg"),
            alt: "Robotics engineer recording a robot arm demonstration in a lab",
            annotations: { ratio: 1920 / 1440, tag: "Robotics · demo data" },
          },
        ]}
      />

      <section className="border-b border-line bg-sand py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xl leading-relaxed text-ink sm:text-2xl">
            {directAnswer}
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ClusterOrbit clusters={orbitClusters} />
        </div>
      </section>

      <section className="border-b border-line bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="butter" />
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
