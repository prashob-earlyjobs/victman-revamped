import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { mediaUrl } from "@/lib/media";

const features = [
  {
    title: "Scripted tasks",
    body: "Contributors follow your task protocol, step by step.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 12h6" />
        <path d="M9 16h4" />
      </svg>
    ),
  },
  {
    title: "Real environments",
    body: "Homes, shops and workshops, never a studio.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V20h14V9.5" />
        <path d="M10 20v-6h4v6" />
      </svg>
    ),
  },
  {
    title: "Metadata on every clip",
    body: "Location, language, device, task and timestamps in the manifest.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M8 6h13" />
        <path d="M8 12h13" />
        <path d="M8 18h13" />
        <path d="M3 6h.01" />
        <path d="M3 12h.01" />
        <path d="M3 18h.01" />
      </svg>
    ),
  },
  {
    title: "Consent on record",
    body: "Every contributor signs informed consent before capture.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const meta = [
  { label: "Task", value: "Stir-fry sabzi in a kadai" },
  { label: "Location", value: "Pune · home kitchen" },
  { label: "Language", value: "Marathi" },
  { label: "Device", value: "Head-mounted, 1080p" },
  { label: "Consent", value: "On record ✓", tone: "ok" as const },
  { label: "QC", value: "QC passed", tone: "ok" as const },
];

function CaptureCard() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-3xl border border-line bg-surface shadow-sm"
    >
      <div className="relative aspect-video overflow-hidden bg-accent-tint">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mediaUrl("/hero/12.jpg")}
          alt=""
          className="media-vivid h-full w-full object-cover"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[11px] text-paper">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
          REC 00:42
        </span>
        <MediaAnnotations ratio={16 / 9} tag="Video · egocentric" />
      </div>
      <dl className="grid grid-cols-2 gap-px border-t border-line bg-line">
        {meta.map((m) => (
          <div key={m.label} className="bg-surface px-4 py-3">
            <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">{m.label}</dt>
            <dd
              className={`mt-1 text-sm font-medium ${
                m.tone === "ok" ? "text-emerald-700" : "text-ink"
              }`}
            >
              {m.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const featureTones = [
  { wrap: "bg-peach", icon: "text-peach-strong" },
  { wrap: "bg-mint", icon: "text-mint-strong" },
  { wrap: "bg-sky", icon: "text-sky-strong" },
  { wrap: "bg-lilac", icon: "text-lilac-strong" },
] as const;

export function InsideCapture() {
  return (
    <section className="border-b border-line bg-paper py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="min-w-0 max-w-2xl">
          <p className="text-sm font-bold text-butter-ink">Inside a capture</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Every clip comes with its context.
          </h2>
        </div>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <CaptureCard />
          <ul className="flex flex-col gap-8 lg:pt-2">
            {features.map((f, i) => (
              <li key={f.title} className="flex gap-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface ${featureTones[i].icon} ring-4 ${featureTones[i].wrap}`}>
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{f.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
