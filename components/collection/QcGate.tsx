"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type QcGateLayer = {
  title: string;
  body: string;
};

type Sample = 1 | 2;

type Phase =
  | { kind: "ready" }
  | { kind: "checking"; sample: Sample; gate: number }
  | { kind: "passed"; sample: Sample; gate: number }
  | { kind: "sent_back"; gate: number }
  | { kind: "pause" };

const CHECK_MS = 1200;
const PASS_HOLD_MS = 450;
const PAUSE_MS = 1400;

function findFlagGateIndex(layers: QcGateLayer[]) {
  const rejectLike = layers.findIndex((layer) =>
    /reject|flag|sent back|fail/i.test(layer.body),
  );
  if (rejectLike >= 0) return rejectLike;

  // Prefer the latest gate that checks captures against a bar / spec.
  for (let i = layers.length - 1; i >= 0; i -= 1) {
    if (/against/i.test(layers[i]?.body ?? "")) return i;
  }

  return Math.max(0, layers.length - 1);
}

function announce(phase: Phase, layers: QcGateLayer[]) {
  if (phase.kind === "ready") {
    return "All three gates ready. First sample shown as passed.";
  }
  if (phase.kind === "checking") {
    return `Sample ${phase.sample} checking at ${layers[phase.gate]?.title ?? "gate"}.`;
  }
  if (phase.kind === "passed") {
    return `Sample ${phase.sample} passed ${layers[phase.gate]?.title ?? "gate"}.`;
  }
  if (phase.kind === "sent_back") {
    const layer = layers[phase.gate];
    return `Sample 2 sent back at ${layer?.title ?? "gate"}. ${layer?.body ?? ""}`.trim();
  }
  return "Pausing before the next pass.";
}

export function QcGate({ layers }: { layers: QcGateLayer[] }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const generationRef = useRef(0);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [phase, setPhase] = useState<Phase>({ kind: "ready" });
  const [clearedThrough, setClearedThrough] = useState(-1);
  const [runKey, setRunKey] = useState(0);

  const flagIndex = useMemo(() => findFlagGateIndex(layers), [layers]);
  const flagReason = layers[flagIndex]?.body ?? "";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: "10% 0px 20% 0px", threshold: 0.15 },
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    if (reducedMotion || layers.length === 0) {
      setPhase({ kind: "ready" });
      setClearedThrough(layers.length - 1);
      return;
    }

    if (!inView) return;

    const generation = ++generationRef.current;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(resolve, ms);
        timersRef.current.push(id);
      });

    const alive = () => generationRef.current === generation;

    async function run() {
      while (alive()) {
        // Sample 1 — pass every gate.
        setClearedThrough(-1);
        for (let gate = 0; gate < layers.length; gate += 1) {
          if (!alive()) return;
          setPhase({ kind: "checking", sample: 1, gate });
          await wait(CHECK_MS);
          if (!alive()) return;
          setPhase({ kind: "passed", sample: 1, gate });
          setClearedThrough(gate);
          await wait(PASS_HOLD_MS);
        }

        if (!alive()) return;
        setPhase({ kind: "pause" });
        await wait(PAUSE_MS);

        // Sample 2 — pass until the flag gate, then send back.
        setClearedThrough(-1);
        for (let gate = 0; gate < flagIndex; gate += 1) {
          if (!alive()) return;
          setPhase({ kind: "checking", sample: 2, gate });
          await wait(CHECK_MS);
          if (!alive()) return;
          setPhase({ kind: "passed", sample: 2, gate });
          setClearedThrough(gate);
          await wait(PASS_HOLD_MS);
        }

        if (!alive()) return;
        setPhase({ kind: "checking", sample: 2, gate: flagIndex });
        await wait(CHECK_MS);
        if (!alive()) return;
        setPhase({ kind: "sent_back", gate: flagIndex });
        await wait(PAUSE_MS + 400);

        if (!alive()) return;
        setPhase({ kind: "pause" });
        setClearedThrough(-1);
        await wait(PAUSE_MS);
      }
    }

    void run();

    return () => {
      generationRef.current += 1;
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [flagIndex, inView, layers, reducedMotion, runKey]);

  function replay() {
    generationRef.current += 1;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPhase({ kind: "ready" });
    setClearedThrough(-1);
    setRunKey((k) => k + 1);
  }

  const liveText = reducedMotion
    ? "All three gates shown. First sample passed."
    : announce(phase, layers);

  return (
    <div ref={rootRef} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs font-semibold uppercase tracking-wide text-muted">
          Sample clip path
        </p>
        {!reducedMotion ? (
          <button
            type="button"
            onClick={replay}
            className="rounded-full border border-line bg-paper px-4 py-1.5 text-sm font-semibold text-ink outline-none transition-colors hover:border-accent/40 hover:text-accent-deep focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Replay
          </button>
        ) : null}
      </div>

      <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
        {layers.map((layer, index) => {
          const checking =
            !reducedMotion &&
            phase.kind === "checking" &&
            phase.gate === index;
          const sentBack =
            !reducedMotion &&
            phase.kind === "sent_back" &&
            phase.gate === index;
          const passedHere =
            reducedMotion ||
            clearedThrough >= index ||
            (phase.kind === "passed" && phase.gate === index);
          const tokenHere =
            reducedMotion
              ? index === 0
              : (phase.kind === "checking" ||
                  phase.kind === "passed" ||
                  phase.kind === "sent_back") &&
                phase.gate === index;
          const sampleLabel =
            phase.kind === "checking" || phase.kind === "passed"
              ? phase.sample
              : phase.kind === "sent_back"
                ? 2
                : 1;

          return (
            <li
              key={layer.title}
              className={`relative rounded-2xl border p-5 transition-colors duration-300 ${
                sentBack
                  ? "border-peach-strong bg-peach"
                  : checking
                    ? "border-accent bg-accent-tint"
                    : passedHere
                      ? "border-mint-strong/40 bg-mint/35"
                      : "border-line bg-surface"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wide text-muted">
                    Gate {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-ink">{layer.title}</h3>
                </div>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                    sentBack
                      ? "border-peach-strong bg-paper text-peach-ink"
                      : passedHere && !checking
                        ? "border-mint-strong bg-mint text-mint-ink"
                        : checking
                          ? "border-accent bg-paper text-accent-deep"
                          : "border-line bg-paper text-muted"
                  }`}
                >
                  {sentBack ? "!" : passedHere && !checking ? "✓" : String(index + 1)}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted">{layer.body}</p>

              {tokenHere ? (
                <div
                  className={`mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                    sentBack
                      ? "border-peach-strong bg-paper text-peach-ink"
                      : checking
                        ? "border-accent bg-paper text-accent-deep"
                        : "border-mint-strong bg-paper text-mint-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      sentBack
                        ? "bg-peach-strong"
                        : checking
                          ? "bg-accent"
                          : "bg-mint-strong"
                    }`}
                  />
                  {sentBack
                    ? "Sent back"
                    : reducedMotion || (phase.kind === "passed" && phase.gate === index)
                      ? `Sample ${sampleLabel} · Passed`
                      : `Sample ${sampleLabel} · Checking`}
                </div>
              ) : null}

              {sentBack ? (
                <p className="mt-3 text-sm font-medium text-peach-ink">
                  Sent back — {flagReason}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>

      <p className="sr-only" aria-live="polite">
        {liveText}
      </p>
    </div>
  );
}
