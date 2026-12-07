import { modalities } from "@/lib/modalities";

// Unused alternate hero visual: a live-looking collection feed of captures,
// so a visitor sees in one glance what kind of data Victaman delivers.
const tiles = [
  { kind: "Egocentric video", tag: "REC", spec: "ego · kitchen · Pune · 1080p60", tone: "from-accent-tint to-paper", visual: "ego" },
  { kind: "Speech", tag: "தமிழ்", spec: "speech · Tamil · 16 kHz · 2 spk", tone: "from-paper to-accent-tint", visual: "wave" },
  { kind: "Robotics demo", tag: "EP 42", spec: "demo · fold towel · 3 cams", tone: "from-accent-tint to-surface", visual: "robot" },
  { kind: "Image datasets", tag: "IMG", spec: "image · kirana shelf · low light", tone: "from-surface to-accent-tint", visual: "image" },
];

export function HeroFeed() {
  return (
    <div className="relative">
      <div className="grid grid-cols-2 gap-3">
        {tiles.map((t, i) => (
          <figure
            key={t.kind}
            className={`relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br ${t.tone} p-3 shadow-sm ${i % 2 ? "translate-y-6" : ""}`}
          >
            <div className="flex items-center justify-between text-[11px] font-medium text-ink">
              <span>{t.kind}</span>
              <span className="flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 font-mono text-muted">
                {t.tag === "REC" && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />}
                {t.tag}
              </span>
            </div>
            <div className="mt-3 flex aspect-[4/3] items-center justify-center rounded-xl bg-surface">
              {t.visual === "wave" ? <Wave /> : t.visual === "robot" ? <Robot /> : t.visual === "image" ? <Shelf /> : <Frame />}
            </div>
            <figcaption className="mt-2 truncate font-mono text-[10px] text-muted">{t.spec}</figcaption>
          </figure>
        ))}
      </div>
      <div className="absolute -bottom-24 left-1/2 w-[85%] -translate-x-1/2 rounded-xl border border-line bg-surface px-4 py-3 font-mono text-[11px] text-muted shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-peach-ink">● batch_017 delivered</span>
          <span>consent ✓ · QA ✓</span>
        </div>
        <div className="mt-1 truncate text-muted">
          {modalities.slice(0, 4).map((m) => m.slug.split("-")[0]).join(" / ")} · manifest.jsonl
        </div>
      </div>
    </div>
  );
}

function Wave() {
  const bars = [6, 14, 22, 12, 30, 18, 26, 10, 20, 34, 16, 24, 8, 28, 14, 20, 10, 18];
  return (
    <div className="flex h-12 items-center gap-[3px]" aria-hidden="true">
      {bars.map((h, i) => (
        <span key={i} className="w-1 rounded-full bg-muted" style={{ height: h }} />
      ))}
    </div>
  );
}

function Frame() {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full p-3 text-muted" aria-hidden="true">
      <rect x="14" y="22" width="40" height="38" rx="3" fill="none" stroke="currentColor" strokeDasharray="4 3" />
      <text x="14" y="17" fontSize="7" fill="currentColor" fontFamily="monospace">hand 0.97</text>
      <rect x="68" y="40" width="36" height="30" rx="3" fill="none" stroke="var(--color-accent)" />
      <text x="68" y="35" fontSize="7" fill="var(--color-accent)" fontFamily="monospace">pan 0.93</text>
    </svg>
  );
}

function Robot() {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full p-3 text-muted" aria-hidden="true">
      <path d="M14 70 C 34 20, 70 80, 104 24" fill="none" stroke="currentColor" strokeDasharray="3 4" />
      {[[14, 70], [42, 46], [70, 54], [104, 24]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill="var(--color-accent)" />
      ))}
      <text x="14" y="84" fontSize="7" fill="currentColor" fontFamily="monospace">grasp → fold → place</text>
    </svg>
  );
}

function Shelf() {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full p-3 text-muted" aria-hidden="true">
      {[18, 44, 70].map((y) => (
        <g key={y}>
          <line x1="10" x2="110" y1={y + 18} y2={y + 18} stroke="currentColor" />
          {[14, 32, 50, 68, 86].map((x, i) => (
            <rect key={x} x={x} y={y} width="14" height="16" rx="2" fill="none" stroke={i === 2 && y === 44 ? "var(--color-accent)" : "currentColor"} />
          ))}
        </g>
      ))}
    </svg>
  );
}
