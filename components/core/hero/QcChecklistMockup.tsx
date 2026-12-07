"use client";

import { useEffect, useRef, useState } from "react";

export function QcChecklistMockup({
  items,
}: {
  items: readonly { text: string }[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [ticked, setTicked] = useState(items.length);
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
    if (reduceMotion || items.length === 0) {
      setTicked(items.length);
      return;
    }
    if (!inView) {
      setTicked(items.length);
      return;
    }
    setTicked(0);
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setTicked(Math.min(n, items.length));
      if (n >= items.length) window.clearInterval(id);
    }, 500);
    return () => window.clearInterval(id);
  }, [inView, reduceMotion, items.length]);

  const shortLabel = (text: string) => {
    const before = text.split(" — ")[0]?.trim();
    return before || text;
  };

  return (
    <div
      ref={rootRef}
      className="overflow-hidden rounded-3xl border border-line bg-surface p-5 sm:p-6"
      aria-label="Acceptance checklist"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">
        Acceptance checklist
      </p>
      <ul className="mt-4 space-y-2.5">
        {items.map((item, i) => {
          const done = i < ticked;
          return (
            <li
              key={item.text}
              className="flex items-start gap-3 rounded-2xl border border-line bg-paper px-4 py-3"
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${
                  done
                    ? "border-mint-strong bg-mint text-mint-ink"
                    : "border-line bg-surface text-transparent"
                }`}
                aria-hidden="true"
              >
                ✓
              </span>
              <span
                className={`text-sm leading-snug ${done ? "text-ink" : "text-muted"}`}
              >
                {shortLabel(item.text)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
