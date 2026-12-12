import { mediaUrl } from "@/lib/media";

// Mock UIs for the four-step process. Decorative only (aria-hidden).

const pilotThumbs = [
  "/hero/22.jpg",
  "/hero/23.jpg",
  "/hero/24.jpg",
  "/hero/25.jpg",
  "/hero/26.jpg",
  "/hero/27.jpg",
] as const;

function SpecMock() {
  const fields = [
    { label: "Modality", value: "Egocentric video" },
    { label: "Hours", value: "500" },
    { label: "Languages", value: "Hindi, Tamil" },
    { label: "Format", value: "MP4 + JSONL" },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-1.5 p-3 font-mono text-[11px] leading-tight sm:gap-2 sm:p-4 sm:text-xs">
      <p className="mb-0.5 text-[9px] uppercase tracking-widest text-muted">New collection</p>
      {fields.map((f) => (
        <div key={f.label} className="rounded-lg border border-line bg-surface px-2 py-1">
          <span className="text-muted">{f.label}</span>
          <p className="mt-0.5 font-sans text-[11px] font-medium text-ink sm:text-xs">{f.value}</p>
        </div>
      ))}
    </div>
  );
}

function PilotMock() {
  return (
    <div className="grid h-full grid-cols-3 grid-rows-2 gap-1.5 p-3 sm:gap-2 sm:p-4">
      {pilotThumbs.map((src, i) => (
        <div key={src} className="relative overflow-hidden rounded-md bg-accent-tint">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mediaUrl(src)}
            alt=""
            className="media-vivid h-full w-full object-cover"
            loading="lazy"
          />
          {i === 0 ? (
            <span className="absolute bottom-1 left-1 rounded-full bg-accent px-1.5 py-0.5 text-[8px] font-semibold leading-none text-ink sm:text-[9px]">
              Approved ✓
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function CollectMock() {
  return (
    <div className="flex h-full flex-col justify-center p-3 sm:p-4">
      <p className="font-mono text-[11px] text-muted sm:text-xs">Collecting</p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
        <div className="h-full w-2/3 rounded-full bg-accent" />
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {["Pune", "Jaipur", "Chennai"].map((city) => (
          <span
            key={city}
            className="rounded-full border border-line bg-surface px-2 py-0.5 text-[10px] text-ink"
          >
            {city}
          </span>
        ))}
      </div>
    </div>
  );
}

function DeliverMock() {
  const files = ["clips/", "manifest.jsonl", "consent_records.csv", "datasheet.pdf"];
  return (
    <div className="flex h-full flex-col justify-center gap-1.5 p-3 sm:gap-2 sm:p-4">
      <div className="mb-0.5 flex items-center justify-between gap-2">
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted">Batch transfer</span>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700 sm:text-[10px]">
          Delivered
        </span>
      </div>
      <ul className="space-y-1">
        {files.map((f) => (
          <li
            key={f}
            className="flex items-center gap-2 rounded-lg border border-line bg-surface px-2 py-1 font-mono text-[11px] text-ink sm:text-xs"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

const steps = [
  {
    n: "01",
    // TODO(victaman): confirm timing label "Day 1"
    timing: "Day 1",
    title: "Spec",
    body: "You share what you need: modality, volume, demographics, languages, environments and format.",
    mock: <SpecMock />,
  },
  {
    n: "02",
    // TODO(victaman): confirm timing label "Week 1"
    timing: "Week 1",
    title: "Pilot",
    body: "We run a small paid pilot so you can check real clips against your spec before committing.",
    mock: <PilotMock />,
  },
  {
    n: "03",
    // TODO(victaman): confirm timing label "Ongoing"
    timing: "Ongoing",
    title: "Collect",
    body: "Trained field teams and vetted contributors capture data across India, with QA on every batch.",
    mock: <CollectMock />,
  },
  {
    n: "04",
    // TODO(victaman): confirm timing label "Each batch"
    timing: "Each batch",
    title: "Deliver",
    body: "Data, metadata and consent records arrive in your format, on your schedule, through secure transfer.",
    mock: <DeliverMock />,
  },
];

export function HowItWorks() {
  return (
    <section id="process" className="scroll-mt-16 border-b border-line bg-sand py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-bold text-lilac-ink">How it works</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          From spec to delivered data in four steps.
        </h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="flex flex-col">
              <div
                aria-hidden="true"
                className="aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-paper lg:aspect-auto lg:min-h-[280px]"
              >
                {s.mock}
              </div>
              <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[11px] text-ink">
                <span className="text-peach-ink">{s.n}</span>
                <span className="text-muted">{s.timing}</span>
              </span>
              <h3 className="mt-3 text-xl font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
