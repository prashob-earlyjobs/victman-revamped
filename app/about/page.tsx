import Link from "next/link";
import { coreMetadata, corePage } from "@/lib/core";
import { site } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { JsonLd } from "@/components/JsonLd";
import { ScrollStrip } from "@/components/collection/ScrollStrip";
import { VerticalTimeline } from "@/components/collection/VerticalTimeline";

export const metadata = coreMetadata("/about");

const whatWeDo = [
  {
    id: "physical",
    title: "Physical-world capture",
    body: "People doing real tasks in homes, shops, workshops and farms, recorded first-person, from fixed cameras, or both at once.",
    tone: "peach" as const,
  },
  {
    id: "desk",
    title: "Desk and screen work",
    body: "Computer workflows, documents and handwriting, captured with consent from people who do this work every day.",
    tone: "sky" as const,
  },
  {
    id: "speech",
    title: "Speech and language",
    body: "Read and conversational speech from native speakers of Indian languages.",
    tone: "mint" as const,
  },
  {
    id: "partners",
    title: "A partner network",
    body: "Individuals, field teams, businesses and institutions across India who collect to a written protocol.",
    tone: "lilac" as const,
  },
];

const howWeWork = [
  {
    title: "Consent first",
    body: "Every participant agrees in a language they understand before any capture.",
  },
  {
    title: "Checked before delivery",
    body: "Each batch is reviewed against the spec agreed with the buyer.",
  },
  {
    title: "Clear provenance",
    body: "Who, where, when and under what consent travels with the data.",
  },
];

const relatedLinks = [
  {
    href: "/data-operations",
    title: "How our operations work",
  },
  {
    href: "/quality-assurance",
    title: "Quality assurance",
  },
  {
    href: "/data-security-privacy",
    title: "Consent and privacy",
  },
] as const;

const socialLinks = [
  { href: site.social.linkedin, label: "LinkedIn" },
  { href: site.social.instagram, label: "Instagram" },
  { href: site.social.facebook, label: "Facebook" },
  { href: site.social.youtube, label: "YouTube" },
] as const;

export default function AboutPage() {
  const page = corePage("/about");

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/about" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${site.url}/about`,
          name: page.h1,
          about: { "@id": `${site.url}/#organization` },
        }}
      />

      <PageHero
        eyebrow="About"
        h1={page.h1}
        lead="Victaman is a Bengaluru-based company building India's network for collecting real-world AI training data, with consent, quality checks and clear provenance."
        tint="peach"
        variant="collage"
        images={[
          { src: "/hero/28.jpg", alt: "About Victaman briefing" },
          { src: "https://placehold.co/640x480?text=img", alt: "" },
          { src: "https://placehold.co/640x520?text=img", alt: "" },
          { src: "https://placehold.co/640x400?text=img", alt: "" },
        ]}
      />

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="About"
            title="What we do"
            sub="Four kinds of capture across physical work, desks, speech and a partner network."
            tone="peach"
          />
          <div className="mt-10">
            <ScrollStrip items={whatWeDo} label="What we do" />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="About"
            title="How we work"
            sub="Consent, checks and provenance on every batch."
            tone="mint"
          />
          <div className="mt-10">
            <VerticalTimeline steps={howWeWork} tone="mint" />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="About" title="Company" tone="sky" />
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="overflow-hidden rounded-3xl border border-line bg-ink">
              <div className="aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/about-company.jpg"
                  alt="Victaman team reviewing capture footage around a table"
                  className="media-vivid h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="grid gap-4">
              <div className="rounded-3xl bg-sky p-6 sm:p-8">
                <h3 className="text-xl font-bold tracking-tight text-ink">
                  <span className="text-sky-ink">Company</span>
                </h3>
                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Legal name
                    </dt>
                    <dd className="mt-1.5 font-semibold text-ink">{site.legalName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Based in
                    </dt>
                    <dd className="mt-1.5 font-semibold text-ink">{site.locality}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Email
                    </dt>
                    <dd className="mt-1.5 font-semibold text-ink">
                      <a href={`mailto:${site.email}`} className="hover:underline">
                        {site.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="rounded-3xl bg-peach p-6 sm:p-8">
                <h3 className="text-xl font-bold tracking-tight text-ink">
                  <span className="text-peach-ink">Connect</span>
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {socialLinks.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium text-ink hover:bg-sand"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="butter" />
          <ul className="mt-8 flex flex-col divide-y divide-line sm:flex-row sm:divide-x sm:divide-y-0">
            {relatedLinks.map((l) => (
              <li key={l.href} className="flex-1">
                <Link
                  href={l.href}
                  className="flex items-center justify-between gap-3 px-1 py-4 text-ink outline-none transition-colors hover:text-accent-deep focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:px-5 sm:first:pl-0 sm:last:pr-0"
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
