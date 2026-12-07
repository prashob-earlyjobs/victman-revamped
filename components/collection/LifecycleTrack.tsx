"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type LifecycleStage = {
  id: string;
  label: string;
  description?: string;
};

/**
 * LifecycleTrack
 *
 * Spec:
 * - Horizontal track with connector line on md+, vertical on mobile.
 * - Trigger: IntersectionObserver threshold 0.2, once.
 * - Icons fade/scale in left-to-right with ~250ms stagger.
 * - One caption area below shows the active stage's line.
 * - Default active: Consent.
 * - Auto-advance every 3.5s after entrance finishes, looping.
 * - Hover, focus or tap selects a stage and stops auto-advance permanently.
 * - Pause when off-screen.
 * - prefers-reduced-motion: no entrance animation, no auto-advance.
 * - Stages are buttons with aria-pressed; arrow keys move.
 */
export function LifecycleTrack({ stages }: { stages: readonly LifecycleStage[] }) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedIndexRef = useRef(0);
  selectedIndexRef.current = selectedIndex;

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [hasEnteredOnce, setHasEnteredOnce] = useState(false);
  const hasEnteredOnceRef = useRef(false);
  const [isInView, setIsInView] = useState(false);
  const [autoStopped, setAutoStopped] = useState(false);
  const [entranceComplete, setEntranceComplete] = useState(false);

  const entranceDelayMs = (Math.max(0, stages.length - 1) * 250 + 300) | 0;
  const autoAdvanceMs = 3500;

  function setStage(index: number) {
    setSelectedIndex(index);
    if (!autoStopped) setAutoStopped(true); // stop permanently on any user selection
  }

  function onButtonKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const len = stages.length;
    if (!len) return;

    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % len;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + len) % len;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = len - 1;
    if (next === index) return;

    e.preventDefault();
    setStage(next);
    buttonRefs.current[next]?.focus();
  }

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const el = sectionRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const visible = Boolean(entry?.isIntersecting);
        setIsInView(visible);

        if (visible && !hasEnteredOnceRef.current) {
          hasEnteredOnceRef.current = true;
          setHasEnteredOnce(true);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    if (!hasEnteredOnce) return;

    const t = window.setTimeout(() => setEntranceComplete(true), entranceDelayMs);
    return () => window.clearTimeout(t);
  }, [entranceDelayMs, hasEnteredOnce, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    if (!hasEnteredOnce || !entranceComplete || !isInView) return;
    if (autoStopped) return;

    const id = window.setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % stages.length);
    }, autoAdvanceMs);

    return () => window.clearInterval(id);
  }, [autoStopped, entranceComplete, hasEnteredOnce, isInView, reducedMotion, stages.length]);

  const animateReady = reducedMotion ? true : hasEnteredOnce;
  const activeStage = stages[selectedIndex] ?? stages[0];

  return (
    <div ref={sectionRef} aria-label="Lifecycle track">
      <div className="relative mt-10 md:px-2">
        {/* Connector line: vertical on mobile, horizontal on md+. */}
        <div
          aria-hidden
          className="absolute bottom-7 left-1/2 top-7 -translate-x-1/2 md:bottom-auto md:left-[7.142%] md:right-[7.142%] md:top-7 md:h-0.5 md:translate-x-0"
        >
          <div className="relative h-full w-full rounded-full bg-line" />
        </div>

        <ol className="relative grid grid-cols-1 gap-4 md:grid-cols-7 md:gap-2">
          {stages.map((stage, index) => {
            const isSelected = index === selectedIndex;
            const delayMs = reducedMotion || !animateReady ? 0 : index * 250;
            const iconVisible = reducedMotion || animateReady;

            return (
              <li key={stage.id} className="md:flex md:justify-center">
                <button
                  ref={(el) => {
                    buttonRefs.current[index] = el;
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  onKeyDown={(e) => onButtonKeyDown(e, index)}
                  onMouseEnter={() => {
                    if (selectedIndexRef.current !== index) setSelectedIndex(index);
                    setStage(index);
                  }}
                  onFocus={() => {
                    if (selectedIndexRef.current !== index) setSelectedIndex(index);
                    setStage(index);
                  }}
                  onClick={() => {
                    setSelectedIndex(index);
                    setStage(index);
                  }}
                  className="group mx-auto flex w-full max-w-56 items-center gap-3 rounded-2xl px-2 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper md:w-auto md:max-w-none md:flex-col md:gap-2 md:text-center"
                >
                  <span
                    style={{ transitionDelay: `${delayMs}ms` }}
                    className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-out motion-reduce:transition-none ${
                      iconVisible
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-[0.96]"
                    } ${
                      isSelected
                        ? "border-accent bg-accent-tint text-accent-deep ring-2 ring-accent/35"
                        : "border-line bg-surface text-muted"
                    }`}
                  >
                    <StageIcon stageId={stage.id} />
                  </span>

                  <span
                    className={`text-sm font-semibold ${
                      isSelected ? "text-ink" : "text-muted"
                    }`}
                  >
                    {stage.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-ink/90">
          {activeStage?.description ?? activeStage?.label ?? ""}
        </p>
      </div>
    </div>
  );
}

function StageIcon({ stageId }: { stageId: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-6 w-6",
    "aria-hidden": true as const,
  };

  if (stageId === "consent") {
    return (
      <svg {...common}>
        <path d="M7 4h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
        <path d="M8 10h8" />
        <path d="m8.5 14.5 2 2 5-6" />
      </svg>
    );
  }

  if (stageId === "permission") {
    return (
      <svg {...common}>
        <path d="M7 10V7a5 5 0 0 1 10 0v3" />
        <rect x="5" y="10" width="14" height="12" rx="2" />
        <path d="M12 14v4" />
      </svg>
    );
  }

  if (stageId === "capture") {
    return (
      <svg {...common}>
        <rect x="4" y="7" width="16" height="12" rx="2" />
        <path d="M9 7l1-2h4l1 2" />
        <circle cx="12" cy="13" r="3" />
      </svg>
    );
  }

  if (stageId === "redact") {
    return (
      <svg {...common}>
        <path d="M4 20h16" />
        <path d="M7 17c-2-2-2-6 0-8l3-3a5 5 0 0 1 7 7l-3 3" />
        <path d="M13 11l-6 6" />
        <path d="M10 14l-2-2" />
      </svg>
    );
  }

  if (stageId === "transfer") {
    return (
      <svg {...common}>
        <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
        <path d="M16 6 12 2 8 6" />
        <path d="M12 2v14" />
      </svg>
    );
  }

  if (stageId === "retain") {
    return (
      <svg {...common}>
        <path d="M12 8v4l3 2" />
        <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    );
  }

  if (stageId === "delete") {
    return (
      <svg {...common}>
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" />
    </svg>
  );
}

