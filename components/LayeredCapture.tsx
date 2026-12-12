"use client";

import { useEffect, useRef, useState } from "react";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { mediaUrl } from "@/lib/media";

type LayerId = "raw" | "labels" | "steps" | "delivered";

type LayeredCaptureProps = {
  src: string;
  kind: "image" | "video";
  poster?: string;
};

const TABS: { id: LayerId; label: string }[] = [
  { id: "raw", label: "RAW" },
  { id: "labels", label: "LABELS" },
  { id: "steps", label: "STEPS" },
  { id: "delivered", label: "DELIVERED" },
];

const CAPTIONS: Record<LayerId, string> = {
  raw: "The footage as captured: first-person, steady, both hands in frame.",
  labels: "Hands, tools and parts boxed and named with the classes you define.",
  steps:
    "Every step segmented with start and end times, so models learn the order of the work.",
  delivered:
    "Delivered as files your pipeline reads: video, labels and a manifest with consent and QC status.",
};

const LABEL_BOXES = [
  { name: "left_hand", left: 18, top: 62, width: 32, height: 36 },
  { name: "right_hand", left: 54, top: 64, width: 32, height: 34 },
  { name: "housing", left: 44, top: 65, width: 14, height: 15 },
  { name: "parts_tray", left: 0, top: 55, width: 29, height: 29 },
  { name: "part_bin", left: 47, top: 40, width: 13, height: 17 },
] as const;

const SEGMENTS = [
  { label: "pick part", range: "00:00–00:03", color: "bg-sky-strong", active: false },
  { label: "align", range: "00:03–00:06", color: "bg-mint-strong", active: false },
  { label: "press fit", range: "00:06–00:09", color: "bg-accent", active: true },
  { label: "inspect", range: "00:09–00:12", color: "bg-lilac-strong", active: false },
] as const;

const MANIFEST = [
  { key: "clip_id", value: '"clip_2318"' },
  { key: "view", value: '"egocentric"' },
  { key: "task", value: '"electronics assembly"' },
  { key: "duration_s", value: "12" },
  { key: "labels", value: "5" },
  { key: "segments", value: "4" },
  { key: "consent", value: '"on_record"' },
  { key: "qc", value: '"passed"' },
] as const;

function isStringValue(value: string) {
  return value.startsWith('"');
}

export function LayeredCapture({ src, kind, poster }: LayeredCaptureProps) {
  const [active, setActive] = useState<LayerId>("raw");
  const [paused, setPaused] = useState(false);
  const reduceMotionRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reduceMotionRef.current = mq.matches;
      if (mq.matches) setPaused(true);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reduceMotionRef.current) return;
    const id = window.setInterval(() => {
      setActive((prev) => {
        const i = TABS.findIndex((t) => t.id === prev);
        return TABS[(i + 1) % TABS.length].id;
      });
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused]);

  const selectTab = (id: LayerId) => {
    setActive(id);
    setPaused(true);
  };

  const fade =
    "absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none";

  return (
    <div>
      <p className="font-mono text-sm text-muted">[ ONE CAPTURE ]</p>
      <h2 className="mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        One capture. Every layer your model trains on.
      </h2>
      <p className="mt-3 max-w-2xl font-mono text-sm text-muted">
        Raw footage is only the start. Each clip ships with the layers your team asked for.
      </p>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div role="tablist" aria-label="Capture data layers" className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const selected = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`layer-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls="layer-tabpanel"
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(tab.id)}
                className={`rounded-md border px-4 py-2 font-mono text-xs uppercase tracking-widest ${
                  selected
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-transparent text-ink hover:bg-sand"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <p className="hidden shrink-0 font-mono text-xs text-muted sm:block">
          clip_2318 · assembly bench · head-mounted
        </p>
      </div>

      <div
        role="tabpanel"
        id="layer-tabpanel"
        aria-labelledby={`layer-tab-${active}`}
        className="relative mt-5 aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-ink"
      >
        {kind === "video" ? (
          <video
            src={mediaUrl(src)}
            poster={poster ? mediaUrl(poster) : undefined}
            autoPlay
            muted
            loop
            playsInline
            className="media-vivid absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mediaUrl(src)}
            alt="First-person view of gloved hands assembling an electronic housing"
            className="media-vivid absolute inset-0 h-full w-full object-cover"
          />
        )}

        <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-ink sm:left-4 sm:top-4">
          ● REC · POV · 1080p
        </span>

        {/* LABELS */}
        <div
          className={`${fade} z-10 ${active === "labels" ? "opacity-100" : "pointer-events-none opacity-0"}`}
          aria-hidden={active !== "labels"}
        >
          {LABEL_BOXES.map((box) => (
            <div
              key={box.name}
              className="absolute border-2 border-accent"
              style={{
                left: `${box.left}%`,
                top: `${box.top}%`,
                width: `${box.width}%`,
                height: `${box.height}%`,
              }}
            >
              <span className="absolute left-0 top-0 -translate-y-full bg-accent px-1.5 py-0.5 font-mono text-[10px] leading-none text-ink sm:text-[11px]">
                {box.name}
              </span>
            </div>
          ))}
        </div>

        {/* STEPS */}
        <div
          className={`${fade} z-10 ${active === "steps" ? "opacity-100" : "pointer-events-none opacity-0"}`}
          aria-hidden={active !== "steps"}
        >
          <div className="absolute inset-x-0 bottom-0 flex h-[28%] flex-col justify-end bg-ink/80 px-4 pb-3 pt-3 text-paper backdrop-blur sm:px-5 sm:pb-4">
            <p className="font-mono text-[10px] uppercase tracking-widest text-paper/70 sm:text-[11px]">
              action segments
            </p>
            <div className="relative mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-paper/15 sm:h-3">
              {SEGMENTS.map((seg) => (
                <div
                  key={seg.label}
                  className={`relative h-full flex-1 ${seg.color} ${seg.active ? "ring-2 ring-inset ring-paper/80" : ""}`}
                >
                  {seg.active && (
                    <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper bg-accent shadow-sm sm:h-3 sm:w-3" />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1">
              {SEGMENTS.map((seg) => (
                <div
                  key={seg.label}
                  className={`min-w-0 font-mono text-[9px] leading-tight sm:text-[10px] ${
                    seg.active ? "text-accent" : "text-paper/75"
                  }`}
                >
                  <span className="block truncate">{seg.label}</span>
                  <span className="block tabular-nums opacity-80">{seg.range}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* DELIVERED */}
        <div
          className={`${fade} z-10 ${active === "delivered" ? "opacity-100" : "pointer-events-none opacity-0"}`}
          aria-hidden={active !== "delivered"}
        >
          <pre className="absolute right-4 top-6 max-w-[min(100%-2rem,24rem)] overflow-x-auto rounded-xl bg-ink/90 p-4 font-mono text-[10px] leading-relaxed text-paper sm:right-6 sm:max-w-sm sm:text-[11px]">
            {"{\n"}
            {MANIFEST.map((row, i) => (
              <span key={row.key}>
                {"  "}
                <span className="text-accent-soft">&quot;{row.key}&quot;</span>
                {": "}
                <span className={isStringValue(row.value) ? "text-mint" : "text-paper"}>
                  {row.value}
                </span>
                {i < MANIFEST.length - 1 ? "," : ""}
                {"\n"}
              </span>
            ))}
            {"}"}
          </pre>
        </div>

        <MediaAnnotations ratio={16 / 9} tag="Video · egocentric" />
      </div>

      <p className="mt-4 max-w-2xl text-lg text-muted">{CAPTIONS[active]}</p>
    </div>
  );
}
