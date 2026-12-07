"use client";

import { useEffect, useRef, useState } from "react";

const toneFill = {
  peach: "bg-peach border-peach-strong text-peach-ink",
  mint: "bg-mint border-mint-strong text-mint-ink",
  sky: "bg-sky border-sky-strong text-sky-ink",
  lilac: "bg-lilac border-lilac-strong text-lilac-ink",
  butter: "bg-butter border-butter-strong text-butter-ink",
} as const;

const toneLine = {
  peach: "bg-peach-strong",
  mint: "bg-mint-strong",
  sky: "bg-sky-strong",
  lilac: "bg-lilac-strong",
  butter: "bg-butter-strong",
} as const;

type Tone = keyof typeof toneFill;

export type TimelineStep = {
  title: string;
  body: string;
};

export function VerticalTimeline({
  steps,
  tone = "sky",
}: {
  steps: TimelineStep[];
  tone?: Tone;
}) {
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeCount, setActiveCount] = useState(steps.length);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setActiveCount(steps.length);
      return;
    }

    // Start unfilled once we know JS + motion are available.
    setActiveCount(0);

    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((el, index) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setActiveCount((prev) => Math.max(prev, index + 1));
            observer.disconnect();
          }
        },
        { rootMargin: "0px 0px -15% 0px", threshold: 0.2 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [reducedMotion, steps.length]);

  const fillPercent =
    steps.length <= 1
      ? activeCount > 0
        ? 100
        : 0
      : (Math.max(0, activeCount - 1) / (steps.length - 1)) * 100;

  return (
    <ol className="relative ml-3 border-l-2 border-line pl-8 sm:ml-4 sm:pl-10">
      <span
        aria-hidden="true"
        className={`absolute left-[-2px] top-0 w-0.5 origin-top ${toneLine[tone]} ${
          reducedMotion ? "" : "transition-[height] duration-500 ease-out"
        }`}
        style={{ height: `${fillPercent}%` }}
      />
      {steps.map((step, i) => {
        const filled = i < activeCount;
        const num = String(i + 1).padStart(2, "0");
        return (
          <li
            key={step.title}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className="relative pb-10 last:pb-0"
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[2.65rem] top-0 flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold sm:-left-[3.15rem] ${
                reducedMotion ? "" : "transition-colors duration-300"
              } ${
                filled
                  ? toneFill[tone]
                  : "border-line bg-surface text-muted"
              }`}
            >
              {num}
            </span>
            <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
          </li>
        );
      })}
    </ol>
  );
}
