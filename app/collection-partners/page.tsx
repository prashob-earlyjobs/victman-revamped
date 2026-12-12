import Link from "next/link";
import { coreMetadata, corePage } from "@/lib/core";
import { BreadcrumbJsonLd } from "@/components/core/BreadcrumbJsonLd";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { RequestForms } from "@/components/RequestForms";
import { SegmentCompare } from "@/components/collection/SegmentCompare";
import { SplitChecklist } from "@/components/collection/SplitChecklist";
import { DataFlywheel } from "@/components/collection/DataFlywheel";
import { mediaUrl } from "@/lib/media";

export const metadata = coreMetadata("/collection-partners");

const partnerTypes = [
  {
    id: "individuals",
    name: "Individuals and freelancers",
    summary: "Capture tasks from your home, shop or workplace.",
  },
  {
    id: "desk",
    name: "Desk workers",
    summary: "People who do computer, paperwork or language tasks.",
  },
  {
    id: "speakers",
    name: "Native speakers",
    summary: "Speakers of Indian languages for speech projects.",
  },
  {
    id: "businesses",
    name: "Businesses",
    summary: "Workshops, kitchens, shops and offices that can host capture.",
  },
  {
    id: "institutions",
    name: "Institutions and NGOs",
    summary: "Colleges and community groups that coordinate contributors.",
  },
  {
    id: "field",
    name: "Field teams",
    summary: "Teams who can travel to locations and run capture days.",
  },
];

const steps = [
  {
    title: "Register",
    body: "Tell us where you are, what you can capture and the languages you speak.",
  },
  {
    title: "Get matched",
    body: "We invite you to projects that fit.",
  },
  {
    title: "Learn the brief",
    body: "Short training on the task, consent steps and quality checks.",
  },
  {
    title: "Capture and get paid",
    body: "Paid for accepted work.",
  },
];

const flywheelSteps = [
  ...steps,
  {
    title: "Your clips train AI",
    body: "Accepted, consented clips go to teams building real-world and speech models.",
  },
  {
    title: "More projects open",
    body: "Better models bring buyers back with new briefs, and the cycle starts again.",
  },
];

const compareOptions = [
  {
    label: "Field and host sites",
    rows: [
      {
        label: "Who",
        body: "Individuals, freelancers, businesses and field teams",
      },
      {
        label: "Where",
        body: "Homes, shops, workshops, kitchens, offices and on-location days",
      },
      {
        label: "Gear",
        body: "Often a smartphone; the brief names any special camera or rig before you accept",
      },
    ],
  },
  {
    label: "Desk, speech and language",
    rows: [
      {
        label: "Who",
        body: "Desk workers and native speakers of Indian languages",
      },
      {
        label: "What",
        body: "Computer workflows, documents, handwriting and speech",
      },
      {
        label: "Care",
        body: "Test accounts, sample documents or redaction so no real customer data is captured",
      },
    ],
  },
];

const expectations = [
  {
    text: "No equipment is needed to register. Many projects only need a smartphone. When a project needs a specific camera or rig, the brief says so before you accept it.",
  },
  {
    text: "Registering adds you to our partner network. We invite partners to projects that match their location, language, skills and equipment. It does not guarantee work.",
  },
  {
    text: "Short training on the task, consent steps and quality checks before you record.",
  },
];

const relatedLinks = [
  { href: "/data-collection", title: "What we collect" },
  { href: "/locations", title: "Collection locations" },
  { href: "/faq", title: "Partner FAQ" },
] as const;

export default function CollectionPartnersPage() {
  const page = corePage("/collection-partners");

  return (
    <>
      <BreadcrumbJsonLd name={page.h1} path="/collection-partners" />

      <PageHero
        eyebrow="For collection partners"
        h1={page.h1}
        lead="Individuals, freelancers, businesses, institutions and field teams in India can register to collect data for Victaman projects. No equipment required to register."
        tint="mint"
        variant="collage"
        images={[
          {
            src: mediaUrl("/clips/27-about-briefing.mp4"),
            poster: mediaUrl("/media/collection-partners-hero.jpg"),
            kind: "video",
            alt: "Coordinator fitting a head-mounted camera on a new contributor",
            annotations: {
              ratio: 1280 / 720,
              tag: "Video · device setup",
            },
          },
        ]}
      />

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Partners"
            title={`Who can join · ${partnerTypes.length} paths`}
            sub="People, organisations and field teams who can collect for Victaman projects."
            tone="mint"
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {partnerTypes.map((item) => (
              <li
                key={item.id}
                className="rounded-3xl border border-line bg-surface p-5 sm:p-6"
              >
                <h3 className="font-semibold text-ink">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Process" title="How it works" tone="peach" />
          <div className="mt-10">
            <DataFlywheel
              steps={flywheelSteps}
              centerTitle="Better data, better AI"
              centerSub="and steady, paid work for partners across India"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Compare"
            title="Field sites vs desk and speech"
            tone="sky"
          />
          <div className="mt-10">
            <SegmentCompare options={compareOptions} />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead
            eyebrow="Expectations"
            title="What registering means"
            sub="Equipment, matching and briefs before you capture."
            tone="lilac"
          />
          <div className="mt-10">
            <SplitChecklist
              items={expectations}
              media={{
                src: mediaUrl("/media/collection-partners-expectations.jpg"),
                alt: "Coordinator fitting a head-mounted camera on a contributor",
                kind: "img",
              }}
            />
          </div>
        </div>
      </section>

      <RequestForms only="partner" id="form" image={null} />

      <section className="border-b border-line bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHead eyebrow="Explore" title="Related links" tone="butter" />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="overflow-hidden rounded-3xl border border-line bg-ink">
              <div className="aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaUrl("/media/collection-partners-related.jpg")}
                  alt="Field lead checking a checklist while contributors charge camera rigs"
                  className="media-vivid h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <ul className="divide-y divide-line">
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
        </div>
      </section>

      <CtaPair />
    </>
  );
}
