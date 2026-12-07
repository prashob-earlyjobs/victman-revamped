import Link from "next/link";
import { coreMetadata, corePage } from "@/lib/core";
import { buyerFaqs, partnerFaqs } from "@/lib/faqs";
import { faqSchemaFrom } from "@/lib/schema";
import { site } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { JsonLd } from "@/components/JsonLd";
import { SearchAccordion } from "@/components/collection/SearchAccordion";
import { SegmentCompare } from "@/components/collection/SegmentCompare";

export const metadata = coreMetadata("/faq");

const audienceOptions = [
  {
    label: "Buyers",
    rows: [
      {
        label: "What we collect",
        body: "Custom, consented real-world data built to your specification — not a shelf of ready-made datasets.",
      },
      {
        label: "How projects start",
        body: "A short call and a written spec, then a small pilot before scaled collection.",
      },
      {
        label: "Delivery",
        body: "Common pipeline formats: video with metadata, audio with transcripts, images, screen recordings, robot learning formats.",
      },
    ],
  },
  {
    label: "Partners",
    rows: [
      {
        label: "Equipment",
        body: "No equipment needed to register. Many projects only need a smartphone; special rigs are named in the brief.",
      },
      {
        label: "Work matching",
        body: "Registering adds you to the network. We invite partners that match location, language, skills and equipment.",
      },
      {
        label: "Desk work",
        body: "Some projects record computer workflows, documents or handwriting with test accounts and redaction.",
      },
    ],
  },
];

const relatedLinks = [
  { href: "/request-data", title: "Request data collection" },
  { href: "/collection-partners", title: "Become a collection partner" },
  { href: "/data-collection", title: "Data collection services" },
  { href: "/data-security-privacy", title: "Consent and privacy" },
  { href: "/data-operations", title: "How operations work" },
] as const;

function slugify(q: string) {
  return q
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function FaqPage() {
  const page = corePage("/faq");

  const allFaqs = [...buyerFaqs, ...partnerFaqs];
  const byQuestion = new Map(allFaqs.map((f) => [f.q, f]));
  const topicSet = new Set(page.faqTopics);
  const orderedFaqs = [
    ...page.faqTopics
      .map((q) => byQuestion.get(q))
      .filter((f): f is (typeof allFaqs)[number] => Boolean(f)),
    ...allFaqs.filter((f) => !topicSet.has(f.q)),
  ];

  const accordionItems = orderedFaqs.map((f) => ({
    id: slugify(f.q),
    q: f.q,
    a: f.a,
    group: buyerFaqs.some((b) => b.q === f.q) ? "buyers" : "partners",
  }));

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/faq" />
      <JsonLd data={faqSchemaFrom(orderedFaqs)} />

      <PageHero
        eyebrow="FAQ"
        h1={page.h1}
        lead="Answers about collecting AI training data in India with Victaman: pilots, consent, formats and partners."
        tint="butter"
        variant="compact"
        meta={
          <>
            <a href="#overview" className="hover:text-ink">
              Overview
            </a>
            <a href="#faq" className="hover:text-ink">
              Questions
            </a>
            <a href="#related" className="hover:text-ink">
              Related
            </a>
          </>
        }
      />

      <section
        id="overview"
        className="scroll-mt-16 border-b border-line bg-surface py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Overview"
            title="Two audiences, clear answers"
            sub="Skim by audience, then search the full list below."
            tone="peach"
          />
          <div className="mt-10">
            <SegmentCompare options={audienceOptions} />
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-16 border-b border-line bg-paper py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="FAQs"
            title={`${orderedFaqs.length} questions answered`}
            sub="Search or filter by audience."
            tone="butter"
          />
          <p className="mt-3 max-w-2xl text-muted">
            Can&apos;t find it? Write to{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              {site.email}
            </a>
            .
          </p>
          <div className="mt-10">
            <SearchAccordion
              items={accordionItems}
              groups={[
                { key: "buyers", label: "For AI teams" },
                { key: "partners", label: "For partners" },
              ]}
              searchLabel="Search questions"
            />
          </div>
        </div>
      </section>

      <section
        id="related"
        className="scroll-mt-16 border-b border-line bg-surface py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="sky" />
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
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
        </div>
      </section>

      <CtaPair />
    </>
  );
}
