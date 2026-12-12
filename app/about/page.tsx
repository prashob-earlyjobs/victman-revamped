import type { ReactNode } from "react";
import { Space_Grotesk } from "next/font/google";
import { coreMetadata, corePage } from "@/lib/core";
import { site } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { JsonLd } from "@/components/JsonLd";
import { ScrollStrip } from "@/components/collection/ScrollStrip";
import { VerticalTimeline } from "@/components/collection/VerticalTimeline";
import { mediaUrl } from "@/lib/media";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-grotesk",
});

export const metadata = coreMetadata("/about");

const storyRows = [
  {
    label: "2014",
    kind: "year" as const,
    title: "It began with a decision.",
    body: "Saurav Kumar always wanted to build a company of his own, not work for someone else's. After finishing his master's at SRM University, he skipped the usual job hunt. In 2014 he started freelancing as a web developer, building websites for clients one project at a time and learning how businesses actually work.",
  },
  {
    label: "2016",
    kind: "year" as const,
    title: "Victaman is born.",
    body: "After two years of freelancing, the client list and the ambition had outgrown one person. Indian businesses were coming online fast, and web development and digital marketing were booming. Saurav founded Victaman in Bengaluru to help businesses build their websites and reach customers online.",
  },
  {
    label: "2018",
    kind: "year" as const,
    title: "Incorporated as Victaman Services Pvt. Ltd.",
    body: "The work had grown enough to become a private limited company.",
  },
  {
    label: "Messaging",
    kind: "phase" as const,
    title: "Then businesses needed to reach their customers.",
    body: "A website alone wasn't enough, so we moved into SMS, email and WhatsApp messaging. That helped businesses talk directly to thousands of customers at once.",
  },
  {
    label: "Mobile",
    kind: "phase" as const,
    title: "Then everything moved to phones.",
    body: "As India went mobile-first, we built apps. As our clients grew, they wanted advice as well as code, so we started consulting on how to grow and operate.",
  },
  {
    label: "Skills & jobs",
    kind: "phase" as const,
    title: "Then we saw the real gap: people.",
    body: (
      <>
        Every business we worked with had the same problem: they couldn&apos;t
        find people with the skills they needed. We started English Wizard, an
        edtech program that taught young Indians to communicate confidently at
        work. Training led naturally to placement. Over five years, we trained
        more than 3,000 candidates under India&apos;s national skilling
        programmes (PMKK, PMKVY and DDU-GKY), working jointly with
        implementation partners, and built hiring partnerships with more than 23
        employers. Many of these candidates came from small towns and were
        first-generation graduates. That experience led Saurav to found{" "}
        <a
          href="https://earlyjobs.in/?utm_source=victaman&utm_medium=referral&utm_campaign=about_page"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink font-medium underline underline-offset-2 hover:text-accent-deep"
        >
          EarlyJobs
        </a>
        , a separate company he now leads.
      </>
    ),
  },
  {
    label: "Lessons",
    kind: "phase" as const,
    title: "Every pivot taught us something.",
    body: "Web and marketing taught us technology. Messaging taught us how to work at scale. Consulting taught us what businesses actually need. Training and placement taught us the hardest thing of all: how to organise, train and manage large teams of people on the ground, across India.",
  },
  {
    label: "The shift",
    kind: "phase" as const,
    title: "Now AI needs the real world.",
    body: "AI models are learning to see, speak and act. To do that, they need data that isn't on the internet: hands cooking in a kitchen, a shopkeeper counting stock, a farmer at work, someone speaking in Bhojpuri or Kannada. That data has to be collected, carefully and with consent, by real people in real places. We've spent years building exactly what that job needs.",
  },
  {
    label: "2026",
    kind: "year" as const,
    title: "A new team takes it forward.",
    body: "With Victaman's direction set, Saurav stepped back from day-to-day operations and handed the company to its operations team. He remains a director on the board. The team now runs Victaman on the network, partnerships and practices he built.",
  },
  {
    label: "Now",
    kind: "pill" as const,
    title: "Victaman collects real-world AI training data.",
    body: "Our collection partners capture egocentric video, Indian-language speech, images and robotics demonstrations. Every contributor gives recorded consent, and every dataset is checked before it reaches the AI and robotics teams building what comes next.",
  },
] as const;

function StoryRow({
  label,
  kind,
  title,
  body,
}: {
  label: string;
  kind: "year" | "phase" | "pill";
  title: string;
  body: ReactNode;
}) {
  return (
    <li className="grid gap-3 border-b border-line py-8 last:border-b-0 sm:grid-cols-[140px_1fr] sm:gap-8">
      <div className="sm:pt-1">
        {kind === "pill" ? (
          <span className="inline-flex rounded-full bg-butter px-3 py-1 text-sm font-semibold text-butter-ink">
            {label}
          </span>
        ) : kind === "year" ? (
          <span className="font-[family-name:var(--font-grotesk)] text-xl font-bold tracking-tight text-accent-deep">
            {label}
          </span>
        ) : (
          <span className="text-sm font-semibold text-muted">{label}</span>
        )}
      </div>
      <div>
        <h3 className="font-[family-name:var(--font-grotesk)] text-xl font-bold tracking-tight text-ink">
          {title}
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{body}</p>
      </div>
    </li>
  );
}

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

export default function AboutPage() {
  const page = corePage("/about");

  return (
    <div className={grotesk.variable}>
      <BreadcrumbJsonLd name={page.h1} path="/about" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${site.url}/about`,
          name: page.h1,
          about: {
            "@type": "Organization",
            name: "Victaman",
            legalName: site.legalName,
            foundingDate: "2016",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Bengaluru",
              addressRegion: site.region,
              addressCountry: site.country,
            },
            founder: {
              "@type": "Person",
              name: "Saurav Kumar",
              alumniOf: "SRM University",
            },
            sameAs: Object.values(site.social),
          },
        }}
      />

      <section className="border-b border-line bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-deep">
            About Victaman
          </p>
          <h1 className="mt-4 max-w-4xl font-[family-name:var(--font-grotesk)] text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Real-world data for AI, collected across India.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
            Victaman is a Bengaluru-based company that collects real-world AI
            training data across India. We capture egocentric video,
            Indian-language speech, images and robotics demonstrations through a
            nationwide network of trained collection partners. Every contributor
            gives recorded consent, and every dataset is quality-checked and
            ready for model training.
          </p>
          <div className="mt-16">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
              <h2 className="max-w-[640px] font-[family-name:var(--font-grotesk)] text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[40px]">
                A decade of putting people to work, on the ground.
              </h2>
              <p className="max-w-[360px] text-base leading-[1.5] text-[#55534E]">
                The same network that trained and placed thousands now collects
                the real-world data AI learns from.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-1 overflow-hidden border border-[#E2E0D9] bg-[#FBFAF7] sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-[14px] border-[#E2E0D9] px-5 pb-8 pt-7 sm:px-7 sm:pb-10 sm:pt-9 max-sm:border-b sm:max-lg:border-b sm:max-lg:[&:nth-child(odd)]:border-r lg:[&:not(:last-child)]:border-r">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#8A4B14]">
                  2016 → 2026
                </p>
                <p className="flex items-baseline gap-[10px] font-[family-name:var(--font-grotesk)] text-[44px] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[60px]">
                  10
                  <span className="text-[20px] tracking-[-0.01em] sm:text-[26px]">
                    years
                  </span>
                </p>
                <p className="text-[17px] leading-[1.45] text-[#45433E]">
                  Building and running teams across India
                </p>
              </div>
              <div className="flex flex-col gap-[14px] border-[#E2E0D9] px-5 pb-8 pt-7 sm:px-7 sm:pb-10 sm:pt-9 max-sm:border-b sm:max-lg:border-b lg:[&:not(:last-child)]:border-r">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#8A4B14]">
                  PMKK · PMKVY · DDU-GKY
                </p>
                <p className="font-[family-name:var(--font-grotesk)] text-[44px] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[60px]">
                  3,000+
                </p>
                <p className="text-[17px] leading-[1.45] text-[#45433E]">
                  Young Indians trained and placed, many first-generation
                  graduates
                </p>
              </div>
              <div className="flex flex-col gap-[14px] border-[#E2E0D9] px-5 pb-8 pt-7 sm:px-7 sm:pb-10 sm:pt-9 max-sm:border-b sm:max-lg:[&:nth-child(odd)]:border-r lg:[&:not(:last-child)]:border-r">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#8A4B14]">
                  India · abroad
                </p>
                <p className="font-[family-name:var(--font-grotesk)] text-[44px] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[60px]">
                  700+
                </p>
                <p className="text-[17px] leading-[1.45] text-[#45433E]">
                  Businesses served since 2016, in India and abroad
                </p>
              </div>
              <div className="flex flex-col gap-[14px] border-[#E2E0D9] px-5 pb-8 pt-7 sm:px-7 sm:pb-10 sm:pt-9">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#8A4B14]">
                  Web → AI data
                </p>
                <p className="flex items-baseline gap-[10px] font-[family-name:var(--font-grotesk)] text-[44px] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[60px]">
                  6
                  <span className="text-[20px] tracking-[-0.01em] sm:text-[26px]">
                    industries
                  </span>
                </p>
                <p className="text-[17px] leading-[1.45] text-[#45433E]">
                  Pivots since 2016. One constant: people on the ground.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8">
          <article className="rounded bg-peach p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-deep">
              Our mission
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-grotesk)] text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
              To give AI an accurate picture of the real world, collected
              ethically and at scale, from India.
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              AI models learn from what they see. Today most of that is internet
              data, which leaves out how billions of people actually live, work
              and speak. We exist to close that gap with data that is real,
              diverse and collected with consent, while creating fair earning
              opportunities for the people who capture it.
            </p>
          </article>
          <article className="rounded border border-line bg-surface p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-deep">
              Our vision
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-grotesk)] text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
              To become the world&apos;s most trusted source of real-world human
              data, with India as its foundation.
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              We see a future where every robot, assistant and AI model
              understands Indian kitchens, shops, farms, streets and languages as
              well as it understands anything else. We want India to be more than
              a market for AI. We want it to be where AI learns about the real
              world, and we want the people who make that possible to be paid
              fairly, respected and credited for the work.
            </p>
          </article>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[300px_1fr] lg:gap-14">
          <div>
            <div className="overflow-hidden rounded border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mediaUrl("/about/saurav-kumar-founder.jpg")}
                alt="Saurav Kumar, Founder and Director of Victaman"
                width={283}
                height={283}
                className="aspect-square w-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="mt-4 font-semibold text-ink">Saurav Kumar</p>
            <p className="mt-1 text-sm text-muted">Founder and Director</p>
          </div>
          <blockquote>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-deep">
              A note from our founder
            </p>
            <p className="mt-4 font-[family-name:var(--font-grotesk)] text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl lg:text-4xl">
              “I never wanted a job. I wanted to build something.”
            </p>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted">
              <p>
                When I finished my master&apos;s, I started freelancing as a web
                developer instead of looking for a job. That became Victaman.
                Over the years we built websites, ran messaging services for
                businesses, built apps, advised companies, taught English, and
                trained and placed thousands of young people in jobs.
              </p>
              <p>
                People sometimes asked why we changed direction so many times. My
                answer was simple: we went where India needed us. Every change
                taught us something, and the most valuable lesson was how to
                organise and train people on the ground across this country, and
                earn their trust.
              </p>
              <p>
                That&apos;s exactly what AI needs now. Models need to learn from
                the real world, and the real world is where these people are. A
                woman in a small town recording a cooking task, or a young
                graduate recording speech in his own language, is no longer doing
                a side gig. They are teaching the next generation of machines.
              </p>
              <p>
                I have stepped back from running Victaman day to day and remain a
                director on the board. The team now leads this work on the
                network we built together, and I&apos;m proud that they&apos;re
                doing it the right way: with consent on record, fair pay, and
                quality they stand behind.
              </p>
            </div>
            <p className="mt-8 font-semibold text-ink">
              — Saurav Kumar, Founder and Director
            </p>
          </blockquote>
        </div>
      </section>

      <section className="border-b border-line bg-sand py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-deep">
            Our story
          </p>
          <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-grotesk)] text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            From one freelancer to India&apos;s real-world data network.
          </h2>

          <figure className="mt-10">
            <div className="aspect-[4/5] overflow-hidden rounded border border-line sm:aspect-video">
              <picture>
                <source
                  media="(max-width: 639px)"
                  srcSet={mediaUrl("/about/first-office-bileshivale-portrait.jpg")}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaUrl("/about/first-office-bileshivale.jpg")}
                  width={1600}
                  height={900}
                  alt="Victaman's first office in Bileshivale, Bengaluru, with the original Victa Man banner"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </picture>
            </div>
            <figcaption className="mt-3 text-sm text-muted">
              Where it started: our first office in Bileshivale, Bengaluru, from
              the proprietorship days (2016–2018). Back then the banner read
              &quot;Victa Man, Specialist Virtual Professionals.&quot;
            </figcaption>
          </figure>

          <ol className="mt-12">
            {storyRows.map((row) => (
              <StoryRow key={row.label} {...row} />
            ))}
          </ol>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_auto]">
            <p className="max-w-3xl font-[family-name:var(--font-grotesk)] text-2xl font-bold leading-snug tracking-tight text-ink">
              A freelance developer in 2014. A company in 2016. A new team in 2026.
              Since then we&apos;ve moved with every wave: web, messaging, mobile,
              skills and jobs. This is the next one, and India is where it happens.
            </p>
            <aside className="lg:justify-self-end">
              <p className="text-xs uppercase tracking-[0.2em] text-accent-deep">
                Every wave
              </p>
              <ol className="mt-4 list-none border-l border-muted/25">
                <li className="relative py-2.5 pl-6 font-[family-name:var(--font-grotesk)] text-lg font-semibold text-muted">
                  <span
                    aria-hidden
                    className="absolute top-1/2 -left-[5px] size-2.5 -translate-y-1/2 rounded-full bg-muted/35"
                  />
                  Web
                </li>
                <li className="relative py-2.5 pl-6 font-[family-name:var(--font-grotesk)] text-lg font-semibold text-muted">
                  <span
                    aria-hidden
                    className="absolute top-1/2 -left-[5px] size-2.5 -translate-y-1/2 rounded-full bg-muted/35"
                  />
                  Messaging
                </li>
                <li className="relative py-2.5 pl-6 font-[family-name:var(--font-grotesk)] text-lg font-semibold text-muted">
                  <span
                    aria-hidden
                    className="absolute top-1/2 -left-[5px] size-2.5 -translate-y-1/2 rounded-full bg-muted/35"
                  />
                  Mobile
                </li>
                <li className="relative py-2.5 pl-6 font-[family-name:var(--font-grotesk)] text-lg font-semibold text-muted">
                  <span
                    aria-hidden
                    className="absolute top-1/2 -left-[5px] size-2.5 -translate-y-1/2 rounded-full bg-muted/35"
                  />
                  Skills &amp; jobs
                </li>
                <li className="relative py-2.5 pl-6 font-[family-name:var(--font-grotesk)] text-lg font-semibold text-ink">
                  <span
                    aria-hidden
                    className="absolute top-1/2 -left-[6px] size-3 -translate-y-1/2 rounded-full bg-accent"
                  />
                  AI data
                  <span className="ml-2 rounded-full bg-butter px-2.5 py-0.5 text-xs font-semibold text-butter-ink">
                    now
                  </span>
                </li>
              </ol>
            </aside>
          </div>
        </div>
      </section>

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

      <CtaPair />
    </div>
  );
}
