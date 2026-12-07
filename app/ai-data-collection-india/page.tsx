import Link from "next/link";
import { coreMetadata, corePage, locations } from "@/lib/core";
import { modalities } from "@/lib/modalities";
import { home } from "@/lib/pages";
import { faqSchemaFrom } from "@/lib/schema";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { IndiaDirectAnswer } from "@/components/core/IndiaDirectAnswer";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";

export const metadata = coreMetadata("/ai-data-collection-india");

const answer =
  "India puts many languages, industries and ways of working within reach of one collection team. Victaman runs that collection with consent built in — consent-first capture across workshops, kitchens, farms, warehouses and desks.";

const howSteps = [
  {
    title: "Scope",
    body: "You share the spec: modality, setting, volume and format.",
  },
  {
    title: "Consent",
    body: "Partners are onboarded and every participant consents.",
  },
  {
    title: "Capture",
    body: "Recording in real places with the agreed rigs.",
  },
  {
    title: "QA and delivery",
    body: "Checks and labels to your schema, then files and metadata in your format.",
  },
];

const relatedLinks = [
  {
    href: "/locations",
    title: "Collection locations",
  },
  {
    href: "/data-collection",
    title: "Data collection",
  },
  {
    href: "/industries",
    title: "Browse industries",
  },
] as const;

function uniqueLanguages(langs: string[]) {
  return [
    ...new Set(langs.filter((lang) => !/and more$/i.test(lang.trim()))),
  ].sort((a, b) => a.localeCompare(b));
}

export default function AiDataCollectionIndiaPage() {
  const page = corePage("/ai-data-collection-india");
  const faqItems = home.faqs.filter((f) => page.faqTopics.includes(f.q));

  const locationCount = locations.length;
  const languageCount = uniqueLanguages(
    locations.flatMap((l) => l.languages),
  ).length;

  const previewLocations = locations
    .filter((l) => l.type !== "country")
    .slice(0, 8)
    .map((l) => ({ name: l.name, languages: l.languages }));

  const languageChips = uniqueLanguages(
    previewLocations.flatMap((l) => l.languages),
  );

  const modalityNames = modalities.map((m) => m.name);

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/ai-data-collection-india" />
      <JsonLd data={faqSchemaFrom(faqItems)} />

      <PageHero
        eyebrow="Why India"
        h1={page.h1}
        lead="India puts many languages, industries and ways of working within reach of one collection team. Victaman runs that collection with consent built in."
        tint="mint"
        variant="collage"
        images={[
          {
            src: "/media/ai-data-collection-india-hero.mp4",
            poster: "/media/ai-data-collection-india-hero.jpg",
            kind: "video",
            alt: "",
          },
          { src: "https://placehold.co/640x480?text=img", alt: "" },
          { src: "https://placehold.co/640x520?text=img", alt: "" },
          { src: "https://placehold.co/640x400?text=img", alt: "" },
          { src: "https://placehold.co/640x360?text=img", alt: "" },
        ]}
      />

      <IndiaDirectAnswer
        answer={answer}
        modalities={modalityNames}
        locationCount={locationCount}
        languageCount={languageCount}
        previewLocations={previewLocations}
        languageChips={languageChips}
        howSteps={howSteps}
      />

      <Faq items={faqItems} />

      <section className="border-b border-line bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="butter" />
          <ul className="mt-8 flex flex-col divide-y divide-line sm:flex-row sm:divide-x sm:divide-y-0">
            {relatedLinks.map((l) => (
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
