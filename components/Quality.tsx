// TODO(victaman): confirm the QC process shown here matches how batches are actually reviewed.

const tracks = [
  {
    label: "Video",
    segments: [
      { w: "42%", tone: "bg-accent" },
      { w: "28%", tone: "bg-accent-tint" },
      { w: "18%", tone: "bg-line" },
    ],
  },
  {
    label: "Audio",
    segments: [
      { w: "22%", tone: "bg-accent-tint" },
      { w: "38%", tone: "bg-accent" },
      { w: "20%", tone: "bg-mint-strong/70" },
    ],
  },
  {
    label: "Annotations",
    segments: [
      { w: "18%", tone: "bg-line" },
      { w: "34%", tone: "bg-accent" },
      { w: "26%", tone: "bg-mint-strong/70" },
    ],
  },
  {
    label: "QC",
    segments: [
      { w: "28%", tone: "bg-accent-tint" },
      { w: "48%", tone: "bg-mint-strong/70" },
    ],
  },
];

const tags = ["Blur check ✓", "Face policy ✓", "Task complete ✓", "Reviewed by QA"];

const features = [
  {
    title: "Multi-stage review",
    body: "Batches move through more than one check before they leave us.",
    wrap: "bg-peach",
    iconClass: "text-peach-strong",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    title: "Human annotation",
    body: "People label and verify what automated checks cannot.",
    wrap: "bg-mint",
    iconClass: "text-mint-strong",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    title: "Fixed before delivery",
    body: "Issues are corrected in review, not left for your team to find.",
    wrap: "bg-sky",
    iconClass: "text-sky-strong",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
      </svg>
    ),
  },
];

function QcTimeline() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-3xl border border-line bg-surface shadow-sm"
    >
      <div className="border-b border-line px-5 py-4">
        <p className="font-mono text-[11px] text-muted sm:text-xs">
          Clip 0142 · Jaipur tailoring workshop · 02:10
        </p>
      </div>
      <div className="space-y-3 px-5 py-5">
        {tracks.map((track) => (
          <div key={track.label} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 sm:grid-cols-[6.5rem_1fr]">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted sm:text-[11px]">
              {track.label}
            </span>
            <div className="flex h-3 overflow-hidden rounded-full bg-paper">
              {track.segments.map((seg, i) => (
                <span
                  key={`${track.label}-${i}`}
                  className={`h-full ${seg.tone}`}
                  style={{ width: seg.w }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line px-5 py-4">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[10px] text-ink sm:text-[11px]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Quality() {
  return (
    <section className="border-b border-line bg-sand py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-bold text-mint-ink">Quality</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Checked by people before it reaches you.
        </h2>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <QcTimeline />
          <ul className="flex flex-col gap-8 lg:pt-2">
            {features.map((f) => (
              <li key={f.title} className="flex gap-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface ${f.iconClass} ring-4 ${f.wrap}`}>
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
