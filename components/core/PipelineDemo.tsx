"use client";

import { useEffect, useState } from "react";
import { mediaUrl } from "@/lib/media";

const CYCLE_MS = 2600;

const STATES = [
  { label: "Captured" },
  { label: "Annotated" },
  { label: "QA checked" },
  { label: "Delivered" },
] as const;

const BOXES = [
  { left: 1, top: 48, width: 38, height: 50, label: "e_rickshaw", blur: false },
  { left: 69, top: 52, width: 12, height: 46, label: "person", blur: true },
  { left: 88, top: 50, width: 11, height: 48, label: "person", blur: true },
] as const;

const FILES = [
  "clip_0142.jpg",
  "labels.json · 3 objects",
  "consent.pdf · signed",
] as const;

export function PipelineDemo() {
  const [state, setState] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [barFill, setBarFill] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const reduce = mq.matches;
      setReducedMotion(reduce);
      if (reduce) setState(3);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (reducedMotion || hidden) return;
    const id = window.setInterval(() => {
      setState((prev) => (prev + 1) % STATES.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, hidden, cycleKey]);

  // Restart the CSS progress bar whenever the active step or cycle resets.
  useEffect(() => {
    if (reducedMotion) {
      setBarFill(false);
      return;
    }
    if (hidden) return;
    setBarFill(false);
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setBarFill(true));
    });
    return () => cancelAnimationFrame(raf);
  }, [state, cycleKey, reducedMotion, hidden]);

  function goTo(index: number) {
    setState(index);
    setCycleKey((k) => k + 1);
  }

  const showBoxes = state >= 1;
  const showQa = state >= 2;
  const showDelivered = state === 3;
  const desaturate = state === 0;

  return (
    <div className="rounded-3xl bg-surface p-3 shadow-2xl ring-1 ring-line sm:p-4">
      <p className="sr-only" aria-live="polite">
        {STATES[state].label}
      </p>

      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
        <div
          className={`absolute inset-0 transition-transform duration-500 ${
            showDelivered ? "scale-[0.86]" : "scale-100"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mediaUrl("/media/ai-data-collection-india-collage-5.jpg")}
            alt="E-rickshaw stand at a Patna station"
            className={`absolute inset-0 h-full w-full object-cover transition-[filter] duration-500 ${
              desaturate ? "saturate-[0.6]" : "saturate-100"
            }`}
          />

          {/* REC pill — Captured */}
          <div
            className={`absolute left-3 top-3 z-10 transition-opacity duration-500 ${
              state === 0 ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={state !== 0}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/60 px-2.5 py-1 font-mono text-[10px] text-white">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-red-500" />
              </span>
              REC · raw capture
            </span>
          </div>

          {/* Annotation boxes — Annotated+ */}
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${
              showBoxes ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={!showBoxes}
          >
            {BOXES.map((box) => (
              <div
                key={`${box.label}-${box.left}`}
                className="absolute rounded-[3px] border-[1.5px] border-accent"
                style={{
                  left: `${box.left}%`,
                  top: `${box.top}%`,
                  width: `${box.width}%`,
                  height: `${box.height}%`,
                }}
              >
                <span className="absolute bottom-full left-0 mb-0.5 whitespace-nowrap rounded-[3px] bg-accent px-1.5 py-0.5 font-mono text-[10px] text-ink">
                  {box.label}
                </span>
                {box.blur ? (
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      showQa ? "opacity-100 backdrop-blur-sm" : "opacity-0"
                    }`}
                  />
                ) : null}
              </div>
            ))}
          </div>

          {/* QA badge — QA checked+ */}
          <div
            className={`absolute right-3 top-3 z-10 transition-opacity duration-500 ${
              showQa ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={!showQa}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-mono text-[10px] text-ink">
              <span className="text-mint-strong" aria-hidden="true">
                ✓
              </span>
              QA passed · faces blurred
            </span>
          </div>
        </div>

        {/* Dataset file card — Delivered */}
        <div
          className={`absolute inset-x-4 bottom-4 z-10 rounded-xl bg-white/95 p-3 font-mono text-[11px] text-ink shadow-lg transition-all duration-500 ${
            showDelivered
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
          aria-hidden={!showDelivered}
        >
          <ul className="space-y-1.5">
            {FILES.map((line) => (
              <li key={line} className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 shrink-0 bg-accent"
                  aria-hidden="true"
                />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2">
        {STATES.map((s, i) => {
          const active = i === state;
          const index = String(i + 1).padStart(2, "0");
          return (
            <button
              key={s.label}
              type="button"
              aria-pressed={active}
              onClick={() => goTo(i)}
              className={`relative rounded-xl px-2 py-2 text-left transition-colors ${
                active
                  ? "bg-accent-tint text-ink"
                  : "text-muted hover:bg-sand"
              }`}
            >
              <span className="block font-mono text-[10px] text-muted">
                {index}
              </span>
              <span className="block text-xs font-semibold">{s.label}</span>
              {active && !reducedMotion ? (
                <span
                  key={`${state}-${cycleKey}`}
                  className="absolute inset-x-2 bottom-1 h-0.5 overflow-hidden rounded-full bg-line/60"
                  aria-hidden="true"
                >
                  <span
                    className={`block h-full bg-accent transition-[width] duration-[2600ms] ease-linear ${
                      barFill ? "w-full" : "w-0"
                    }`}
                  />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
