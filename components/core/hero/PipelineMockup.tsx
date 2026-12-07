"use client";

import { useEffect, useRef, useState } from "react";

export function PipelineMockup({
  stages,
}: {
  stages: readonly { label: string }[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "20% 0px", threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduceMotion || stages.length === 0) {
      setActive(0);
      return;
    }
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % stages.length);
    }, 1600);
    return () => window.clearInterval(id);
  }, [inView, reduceMotion, stages.length]);

  return (
    <div
      ref={rootRef}
      className="overflow-hidden rounded-3xl border border-line bg-surface p-5 sm:p-6"
      aria-label="Pipeline stages"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">
        Pipeline
      </p>
      <ol className="mt-4 space-y-3">
        {stages.map((stage, i) => {
          const isCurrent = i === active;
          return (
            <li
              key={stage.label}
              className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3"
            >
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                  isCurrent ? "bg-accent" : "bg-line"
                }`}
                aria-hidden="true"
              />
              <span
                className={`text-sm font-semibold ${
                  isCurrent ? "text-ink" : "text-muted"
                }`}
              >
                {stage.label}
              </span>
              {isCurrent ? (
                <span className="ml-auto text-xs font-medium text-peach-ink">
                  Current
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
