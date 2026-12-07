"use client";

import { useEffect, useState } from "react";

export type SegmentRow = {
  label: string;
  body: string;
};

export type SegmentOption = {
  label: string;
  rows: SegmentRow[];
};

export function SegmentCompare({ options }: { options: SegmentOption[] }) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(0);
  const [fading, setFading] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (active === visible) return;

    if (reducedMotion) {
      setVisible(active);
      setFading(false);
      return;
    }

    setFading(true);
    const out = window.setTimeout(() => {
      setVisible(active);
      // Next frame: fade bodies back in under the fixed labels.
      window.requestAnimationFrame(() => setFading(false));
    }, 150);

    return () => window.clearTimeout(out);
  }, [active, visible, reducedMotion]);

  const option = options[visible] ?? options[0];
  if (!option) return null;

  // Prefer shared labels from the first option when every option has the
  // same label at that index; otherwise show the visible option's label.
  const labelsPinned = options.every(
    (opt) =>
      opt.rows.length === options[0]!.rows.length &&
      opt.rows.every((row, i) => row.label === options[0]!.rows[i]?.label),
  );

  return (
    <div>
      <div
        className="inline-flex flex-wrap gap-2 rounded-full border border-line bg-surface p-1"
        role="group"
        aria-label="Compare options"
      >
        {options.map((opt, index) => {
          const pressed = index === active;
          return (
            <button
              key={opt.label}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(index)}
              className={`rounded-full px-4 py-2 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${
                pressed ? "bg-ink text-paper" : "text-muted hover:text-ink"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <dl className="mt-8 divide-y divide-line">
        {option.rows.map((row, i) => {
          const label = labelsPinned ? options[0]!.rows[i]!.label : row.label;

          return (
            <div
              key={`${options[0]?.rows[i]?.label ?? row.label}-${i}`}
              className="grid gap-1 py-5 first:pt-0 last:pb-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6"
            >
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                {label}
              </dt>
              <dd
                className={`leading-relaxed text-ink ${
                  reducedMotion
                    ? ""
                    : `transition-opacity duration-150 ease-out ${
                        fading ? "opacity-0" : "opacity-100"
                      }`
                }`}
              >
                {row.body}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
