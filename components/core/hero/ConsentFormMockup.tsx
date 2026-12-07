"use client";

import { useEffect, useRef, useState } from "react";

const fields = [
  {
    label: "Participant consent",
    value: "Informed consent in a language the person understands",
  },
  {
    label: "Purpose",
    value: "Real-world AI training data collection under project terms",
  },
  {
    label: "Redaction",
    value: "Faces, screens and documents when the spec requires it",
  },
  {
    label: "Withdrawal",
    value: "Deletion on the schedule agreed, or on a valid request",
  },
] as const;

export function ConsentFormMockup() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [recorded, setRecorded] = useState(false);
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
    if (reduceMotion) {
      setRecorded(true);
      return;
    }
    if (!inView) {
      setRecorded(false);
      return;
    }
    const id = window.setTimeout(() => setRecorded(true), 700);
    return () => window.clearTimeout(id);
  }, [inView, reduceMotion]);

  return (
    <div
      ref={rootRef}
      className="overflow-hidden rounded-3xl border border-line bg-surface p-5 sm:p-6"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Consent form · mockup
        </p>
        {recorded ? (
          <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-mint-ink">
            Consent recorded
          </span>
        ) : null}
      </div>
      <div className="mt-4 space-y-3">
        {fields.map((field) => (
          <label key={field.label} className="block">
            <span className="text-xs font-semibold text-muted">{field.label}</span>
            <input
              type="text"
              tabIndex={-1}
              readOnly
              value={field.value}
              className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-2 text-sm text-ink outline-none"
            />
          </label>
        ))}
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3">
          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs font-bold ${
              recorded
                ? "border-mint-strong bg-mint text-mint-ink"
                : "border-line bg-surface text-transparent"
            }`}
          >
            ✓
          </span>
          <span className="text-sm text-ink">
            I understand and consent to capture for this project
          </span>
        </div>
      </div>
    </div>
  );
}
