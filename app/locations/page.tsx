import Link from "next/link";
import { coreMetadata, corePage, locations } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { ChildTiles } from "@/components/collection/ChildTiles";
import { CompareTable } from "@/components/collection/CompareTable";
import { IconRows } from "@/components/collection/IconRows";
import { TagMarquee } from "@/components/collection/TagMarquee";
import { mediaUrl } from "@/lib/media";

export const metadata = coreMetadata("/locations");

const featuredSlugs = [
  "maharashtra",
  "karnataka",
  "tamil-nadu",
  "gujarat",
  "delhi-ncr",
] as const;

const relatedLinks = [
  { href: "/data-collection", title: "Data collection" },
  { href: "/industries", title: "Browse industries" },
  { href: "/ai-data-collection-india", title: "Why collect in India" },
  { href: "/collection-partners", title: "Become a partner" },
] as const;

// Generated tiles in public/media; places without one fall back to the placeholder.
const locationTileImages: Record<string, string> = {
  maharashtra: "/media/locations-tile-maharashtra.jpg",
  karnataka: "/media/locations-tile-karnataka.jpg",
  "tamil-nadu": "/media/locations-tile-tamil-nadu.jpg",
  gujarat: "/media/locations-tile-gujarat.jpg",
  telangana: "/media/locations-tile-telangana.jpg",
  "andhra-pradesh": "/media/locations-tile-andhra-pradesh.jpg",
  kerala: "/media/locations-tile-kerala.jpg",
  "west-bengal": "/media/locations-tile-west-bengal.jpg",
};

export default function LocationsPage() {
  const page = corePage("/locations");

  const languages = [
    ...new Set(
      locations
        .flatMap((l) => l.languages)
        .filter((lang) => !/and more$/i.test(lang.trim())),
    ),
  ];

  const states = locations.filter((l) =>
    ["state", "region", "union territory"].includes(l.type),
  );
  const cities = locations.filter((l) => l.type === "city");

  const placeItems = [...states, ...cities];
  const bySlug = new Map(locations.map((l) => [l.slug, l]));

  const locationTiles = locations
    .filter((l) => l.type !== "country" && l.slug !== "india")
    .slice(0, 8)
    .map((l) => ({
      title: l.name,
      href: `/locations/${l.slug}`,
      image: locationTileImages[l.slug]
        ? mediaUrl(locationTileImages[l.slug])
        : undefined,
    }));

  const languageTags = languages.slice(0, 8).map((lang) => {
    const places = placeItems.filter((l) => l.languages.includes(lang));
    return places.length > 0
      ? `${lang} · ${places.length}`
      : lang;
  });

  const featuredRows = featuredSlugs
    .map((slug) => bySlug.get(slug))
    .filter((l): l is (typeof locations)[number] => Boolean(l))
    .map((l) => ({
      title: l.name,
      body: `${l.clusters}. Languages: ${l.languages.join(", ")}.`,
    }));

  const coverageColumns = ["States and regions", "Cities"];

  const coverageRows = [
    {
      label: "Count",
      cells: [String(states.length), String(cities.length)],
    },
    {
      label: "Focus",
      cells: [
        "States, regions and union territories matched to industry clusters and languages.",
        "Cities where we recruit for workshops, factories, desks and field sites.",
      ],
    },
    {
      label: "Examples",
      cells: [
        states
          .slice(0, 8)
          .map((l) => l.name)
          .join("; "),
        cities
          .slice(0, 8)
          .map((l) => l.name)
          .join("; "),
      ],
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/locations" />

      <PageHero
        eyebrow="Locations"
        h1={page.h1}
        lead="We recruit contributors by state, city and language to capture AI training data where the work actually happens."
        tint="mint"
        variant="collage"
        images={[
          {
            src: mediaUrl("/media/locations-tile-india.jpg"),
            alt: "Commuters walking along a busy Indian railway platform",
            annotations: { ratio: 1920 / 1440, tag: "Exocentric video · crowd flow" },
          },
        ]}
      />

      <section
        id="browse"
        className="scroll-mt-16 border-b border-line bg-surface py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ChildTiles
            eyebrow="Browse"
            title="Locations"
            items={locationTiles}
          />
        </div>
      </section>

      <section
        id="coverage"
        className="scroll-mt-16 border-b border-line bg-paper py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Coverage"
            title="States and regions vs cities"
            sub={`${states.length} states and regions, ${cities.length} cities in the location plan.`}
            tone="sky"
          />
          <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-paper">
            <CompareTable columns={coverageColumns} rows={coverageRows} />
          </div>
        </div>
      </section>

      <section
        id="languages"
        className="scroll-mt-16 border-b border-line bg-surface py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Languages"
            title={`${languages.length} languages in the location plan`}
            sub="Scroll languages and see which places list them."
            tone="peach"
          />
          <div className="mt-10">
            <TagMarquee
              tags={languageTags}
              rows={2}
              label="Languages"
              duration={44}
            />
          </div>
        </div>
      </section>

      <section
        id="focus"
        className="scroll-mt-16 border-b border-line bg-paper py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Focus"
            title="Cluster coverage"
            sub="Industry clusters and languages in featured places."
            tone="lilac"
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div className="overflow-hidden rounded-3xl border border-line bg-ink">
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaUrl("/media/locations-focus.jpg")}
                  alt="Field coordinator handing a camera rig to a weaver in Coimbatore"
                  className="media-vivid h-full w-full object-cover"
                  loading="lazy"
                />
                <MediaAnnotations ratio={4 / 3} tag="Kit handover · handloom capture" />
              </div>
            </div>
            <IconRows items={featuredRows} />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="butter" />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="overflow-hidden rounded-3xl border border-line bg-ink">
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaUrl("/media/locations-related.jpg")}
                  alt="Collector walking through a Siliguri tea garden"
                  className="media-vivid h-full w-full object-cover"
                  loading="lazy"
                />
                <MediaAnnotations ratio={4 / 3} tag="Egocentric video · tea plucking" />
              </div>
            </div>
            <ul className="divide-y divide-line">
              {relatedLinks.map((l) => (
                <li key={l.href} className="py-4 first:pt-0 last:pb-0">
                  <Link
                    href={l.href}
                    className="flex items-center justify-between gap-3 text-ink outline-none transition-colors hover:text-accent-deep focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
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
