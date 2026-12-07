import type { Metadata } from "next";
import Link from "next/link";
import { home } from "@/lib/pages";
import { modalities } from "@/lib/modalities";
import { site } from "@/lib/site";
import { HeroCapture } from "@/components/HeroCapture";
import { PlaceMarquee } from "@/components/PlaceMarquee";
import { Quality } from "@/components/Quality";
import { WhatYouReceive } from "@/components/WhatYouReceive";
import { Coverage } from "@/components/Coverage";
import { HowItWorks } from "@/components/HowItWorks";
import { InsideCapture } from "@/components/InsideCapture";
import { Faq } from "@/components/Faq";
import { StartHere } from "@/components/StartHere";
import { RequestForms } from "@/components/RequestForms";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/JsonLd";
import { LazyVideo } from "@/components/LazyVideo";
import { ModalityAnnotations } from "@/components/ModalityAnnotations";
import { DeskCapture } from "@/components/core/DeskCapture";
import { LayeredCapture } from "@/components/LayeredCapture";
import { organizationSchema, websiteSchema, serviceSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: home.seoTitle,
  description: home.metaDescription,
  keywords: [home.primaryKeyword, ...home.secondaryKeywords],
  alternates: { canonical: "/" },
  robots: home.indexing,
  openGraph: { title: home.seoTitle, description: home.metaDescription, url: "/" },
};

// TODO(victaman): confirm every claim in this section before launch.
const trust = [
  {
    title: "Informed consent on record",
    body: "Every capture is backed by informed consent kept on record.",
    tint: "bg-peach",
    icon: "text-peach-strong",
  },
  {
    title: "NDAs and data processing agreements",
    body: "NDAs and data processing agreements cover how data is handled.",
    tint: "bg-mint",
    icon: "text-mint-strong",
  },
  {
    title: "Secure delivery to your bucket or ours",
    body: "Batches are delivered securely to your bucket or ours.",
    tint: "bg-sky",
    icon: "text-sky-strong",
  },
  {
    title: "Built for India's DPDP Act",
    body: "Practices are shaped around India's DPDP Act requirements.",
    tint: "bg-lilac",
    icon: "text-lilac-strong",
  },
];

const capabilities = [
  {
    title: "Real environments",
    body: "Homes, shops, workshops and offices",
    iconClass: "text-peach-strong bg-peach",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V20h14V9.5" />
        <path d="M10 20v-6h4v6" />
      </svg>
    ),
  },
  {
    title: "Indian languages",
    body: "Speakers recruited by language",
    iconClass: "text-mint-strong bg-mint",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" x2="12" y1="19" y2="22" />
      </svg>
    ),
  },
  {
    title: "Consent on every clip",
    body: "Signed before capture",
    iconClass: "text-sky-strong bg-sky",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Pilot first",
    body: "Approve a pilot batch before scale",
    iconClass: "text-lilac-strong bg-lilac",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
];

const audiences = [
  {
    title: "Robotics and embodied AI",
    body: "First-person video of real household and workshop tasks, with hand and object context.",
    tint: "bg-peach",
    iconClass: "text-peach-strong",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v4" />
        <circle cx="8" cy="16" r="1" />
        <circle cx="16" cy="16" r="1" />
      </svg>
    ),
  },
  {
    title: "Speech and voice AI",
    body: "Read and spontaneous speech across Indian languages, accents and noisy real places.",
    tint: "bg-mint",
    iconClass: "text-mint-strong",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" x2="12" y1="19" y2="22" />
      </svg>
    ),
  },
  {
    title: "Computer vision teams",
    body: "Images of Indian products, shelves, streets and documents, shot on real phones.",
    tint: "bg-sky",
    iconClass: "text-sky-strong",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: "Agents and document AI",
    body: "Screen workflows, forms, documents and handwriting from people who do desk work every day.",
    tint: "bg-lilac",
    iconClass: "text-lilac-strong",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    ),
  },
];

const modalityTints = [
  "bg-peach",
  "bg-mint",
  "bg-sky",
  "bg-lilac",
  "bg-butter",
] as const;

const trustIcons = [
  <svg key="consent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>,
  <svg key="nda" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
    <path d="M14 2v6h6" />
    <path d="M9 15h6" />
    <path d="M9 11h6" />
  </svg>,
  <svg key="delivery" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
    <path d="M15 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 13.52 8H10" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </svg>,
  <svg key="dpdp" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
  </svg>,
];

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <JsonLd data={serviceSchema()} />
      <JsonLd data={faqSchema(home)} />

      {/* Hero: warm gradient — copy row, then footage + labelled data */}
      <section className="border-b border-line bg-gradient-to-b from-accent-tint to-paper">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 lg:pb-16 lg:pt-24">
          <div className="grid min-w-0 items-start gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-xs font-bold text-peach-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> AI training data · collected in India
              </p>
              <h1 className="mt-6 text-balance text-5xl font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl">
                <span className="text-accent">Real-world</span> data collection for the next generation of{" "}
                <span className="text-accent">AI</span>
              </h1>
            </div>
            <div className="min-w-0 lg:pt-14">
              <p className="text-lg leading-relaxed text-muted">
                Egocentric or exocentric, hands-on or at a desk, in any Indian language. If it can train AI and be captured with consent, we collect it.
              </p>
              <div className="mt-6 flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={site.ctas.buyer.href}
                  className="whitespace-nowrap rounded-full bg-accent px-6 py-3 text-center font-semibold text-ink hover:bg-accent-deep"
                >
                  {site.ctas.buyer.label}
                </a>
                <a
                  href="/#collect"
                  className="whitespace-nowrap rounded-full bg-ink px-6 py-3 text-center font-semibold text-paper hover:bg-ink/90"
                >
                  See what we collect
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 min-w-0 lg:mt-14">
            <HeroCapture />
          </div>
        </div>
      </section>

      {/* One-line explainer: how collection works */}
      <section className="border-b border-line bg-accent py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 sm:px-6">
          <p className="max-w-3xl text-center text-xl font-semibold leading-relaxed text-ink">
            We recruit the right people, capture the data your model needs in real places across India, check every file, and deliver it ready to train.
          </p>
          <ol className="mt-8 grid w-full max-w-sm grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            {[
              {
                label: "Recruit",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
              },
              {
                label: "Capture",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                    <circle cx="12" cy="13" r="3" />
                  </svg>
                ),
              },
              {
                label: "Check",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                ),
              },
              {
                label: "Deliver",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                    <path d="M15 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 13.52 8H10" />
                    <circle cx="17" cy="18" r="2" />
                    <circle cx="7" cy="18" r="2" />
                  </svg>
                ),
              },
            ].map((step, i, arr) => (
              <li key={step.label} className="flex items-center justify-center gap-2 sm:gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-sm font-semibold text-ink">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent-tint text-ink">
                    {step.icon}
                  </span>
                  {step.label}
                </span>
                {i < arr.length - 1 && (
                  <svg viewBox="0 0 16 16" className="hidden h-3.5 w-3.5 text-ink/60 sm:block" aria-hidden="true">
                    <path d="M3 8h9M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl grid-cols-2 overflow-hidden md:grid-cols-4">
          {capabilities.map((c) => (
            <div
              key={c.title}
              className="border-line p-6 [&:not(:last-child)]:border-r max-md:[&:nth-child(2)]:border-r-0 max-md:[&:nth-child(-n+2)]:border-b"
            >
              <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${c.iconClass}`}>
                {c.icon}
              </span>
              <p className="mt-3 font-semibold text-ink">{c.title}</p>
              <p className="mt-1 text-sm text-muted">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct answer, for people and answer engines */}
      <section className="border-b border-line bg-sand py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xl leading-relaxed text-ink sm:text-2xl">{home.intro}</p>
        </div>
      </section>

      {/* Who we work with */}
      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-bold text-peach-ink">Who we work with</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Data for teams building AI that works in India.
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <article key={a.title} className={`rounded-3xl ${a.tint} p-6`}>
                <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-surface ${a.iconClass}`}>
                  {a.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <LayeredCapture src="/hero/31.jpg" kind="image" />
        </div>
      </section>

      {/* What we collect */}
      <section id="collect" className="scroll-mt-16 border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-bold text-mint-ink">Modalities</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">What we collect</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Any data a model can learn from, captured to your protocol. These six are what teams ask for most.
          </p>
          <div className="mt-14">
            {modalities.map((m, i) => {
              const tint = modalityTints[i % modalityTints.length];
              const mediaLeft = i % 2 === 1;
              const num = String(i + 1).padStart(2, "0");
              return (
                <article
                  key={m.slug}
                  className="border-b border-line py-12 last:border-b-0 last:pb-0 first:pt-0"
                >
                  <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
                    <div className={mediaLeft ? "min-w-0 lg:order-2" : "min-w-0"}>
                      <p className="font-mono text-xs font-semibold text-peach-ink">{num}</p>
                      <h3 className="mt-2 break-words text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                        {m.name}
                      </h3>
                      <p className="mt-3 max-w-lg text-muted leading-relaxed">{m.short}</p>
                      <ul className="mt-5 space-y-2.5">
                        {m.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm text-ink">
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${tint}`}
                              aria-hidden="true"
                            >
                              <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3 text-ink" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                              </svg>
                            </span>
                            {b}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-muted">Delivered as</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.formats.map((f) => (
                          <span
                            key={f}
                            className="rounded-md border border-line bg-paper px-2 py-1 font-mono text-[11px] text-ink"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                      <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-muted">Used for</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.useCases.map((u) => (
                          <span
                            key={u}
                            className={`rounded-full ${tint} px-3 py-1 text-xs font-medium text-ink`}
                          >
                            {u}
                          </span>
                        ))}
                      </div>
                      <Link
                        href="/data-types"
                        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-accent-deep"
                      >
                        Specs and formats <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                    <div className={mediaLeft ? "lg:order-1" : undefined}>
                      <div className={`rounded-3xl ${tint} p-3`}>
                        <div className="relative aspect-video overflow-hidden rounded-3xl lg:aspect-[4/3]">
                          {m.media.kind === "desk" ? (
                            <div className="h-full overflow-hidden bg-paper p-4">
                              <DeskCapture scene="invoice" />
                            </div>
                          ) : m.media.kind === "video" ? (
                            <LazyVideo
                              src={m.media.src}
                              poster={m.media.poster}
                              className="media-vivid h-full w-full object-cover"
                            />
                          ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={m.media.src} alt="" className="media-vivid h-full w-full object-cover" loading="lazy" />
                          )}
                          {m.media.kind !== "desk" && <ModalityAnnotations slug={m.slug} />}
                          <div
                            className={`absolute bottom-3 z-10 max-w-[70%] rounded-xl bg-white/90 px-3 py-2 font-mono text-[10px] shadow-sm backdrop-blur sm:text-[11px] ${
                              mediaLeft ? "left-3" : "right-3"
                            }`}
                          >
                            <p className="uppercase tracking-widest text-muted">sample record</p>
                            <dl className="mt-1.5 space-y-0.5">
                              {m.sample.map((pair) => (
                                <div key={pair.k} className="flex gap-2">
                                  <dt className="shrink-0 text-muted">{pair.k}</dt>
                                  <dd className="text-ink">{pair.v}</dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <HowItWorks />
      <InsideCapture />

      {/* Where we collect */}
      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-bold text-sky-ink">Where we collect</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Name a place. We&apos;ll capture it.
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Homes and kirana stores, farms and factory floors. We recruit contributors by location, language and task, and capture in the real environment, not a studio.
          </p>
        </div>
        <PlaceMarquee />
      </section>

      <Quality />
      <WhatYouReceive />
      <Coverage />

      {/* Consent & quality */}
      <section id="trust" className="scroll-mt-16 border-b border-line bg-sand py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-bold text-lilac-ink">Collected the right way</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Ready for enterprise data programs.
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((t, i) => (
              <div key={t.title} className={`rounded-3xl ${t.tint} p-6`}>
                <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-surface ${t.icon}`}>
                  {trustIcons[i]}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StartHere />
      <Faq items={home.faqs} />
      <RelatedLinks links={home.related} />
      <RequestForms />
    </>
  );
}
