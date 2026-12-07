"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type ProcessIcon = "protocol" | "people" | "pilot" | "capture" | "qa" | "delivery";

type ProcessStep = {
  label: string;
  body: string;
  icon: ProcessIcon;
};

export function ProcessPipeline({ steps }: { steps: readonly ProcessStep[] }) {
  // Trigger once at 20% visibility, animate line + node sequence, default to first step selected.
  // Reduced motion shows the full state immediately (no line draw and no packet loop).
  const sectionRef = useRef<HTMLElement | null>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState(0);
  const [started, setStarted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const litAll = reducedMotion || started;
  const litCount = litAll ? steps.length : 0;
  const packetVisible = !reducedMotion && started;
  const packetDelayMs = 1600 + Math.max(0, steps.length - 1) * 400;

  function onButtonKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % steps.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + steps.length) % steps.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = steps.length - 1;
    if (next === index) return;

    e.preventDefault();
    setSelected(next);
    buttonRefs.current[next]?.focus();
  }

  return (
    <section ref={sectionRef} aria-label="Process pipeline">
      <div className="relative mt-10 md:px-2">
        <div
          aria-hidden
          className="absolute bottom-7 left-1/2 top-7 -translate-x-1/2 md:bottom-auto md:left-[8.333%] md:right-[8.333%] md:top-7 md:h-0.5 md:translate-x-0"
        >
          <div className="relative h-full w-full rounded-full bg-line">
            <span
              className={`absolute inset-0 rounded-full bg-accent transition-transform duration-[1600ms] ease-out motion-reduce:transition-none ${
                reducedMotion
                  ? "scale-100"
                  : "origin-top scale-y-0 md:origin-left md:scale-x-0 md:scale-y-100"
              } ${started ? "scale-100 md:scale-x-100" : ""}`}
            />
            {packetVisible ? (
              <span
                className="absolute left-0 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_4px_var(--color-accent-tint)] md:animate-[process-packet-x_4s_linear_infinite] animate-[process-packet-y_4s_linear_infinite]"
                style={{ animationDelay: `${packetDelayMs}ms` }}
              />
            ) : null}
          </div>
        </div>

        <ol className="relative grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-2">
          {steps.map((step, index) => {
            const lit = index < litCount;
            const isSelected = index === selected;
            const delayStyle: CSSProperties =
              reducedMotion || !started ? {} : { transitionDelay: `${index * 400}ms` };

            return (
              <li key={`${step.label}-${index}`} className="md:flex md:justify-center">
                <button
                  ref={(el) => {
                    buttonRefs.current[index] = el;
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  onKeyDown={(e) => onButtonKeyDown(e, index)}
                  onMouseEnter={() => setSelected(index)}
                  onFocus={() => setSelected(index)}
                  onClick={() => setSelected(index)}
                  className="group mx-auto flex w-full max-w-56 items-center gap-3 rounded-2xl px-2 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper md:w-auto md:max-w-none md:flex-col md:gap-2 md:text-center"
                >
                  <span
                    style={delayStyle}
                    className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border transition-all duration-500 motion-reduce:transition-none ${
                      lit
                        ? "border-accent bg-accent-tint text-accent-deep"
                        : "border-line bg-surface text-muted"
                    } ${isSelected ? "ring-2 ring-accent/35" : ""}`}
                  >
                    <StepIcon icon={step.icon} />
                  </span>
                  <span className={`text-sm font-semibold ${isSelected ? "text-ink" : "text-muted"}`}>
                    {step.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wide text-muted">
          {String(selected + 1).padStart(2, "0")} {steps[selected]?.label}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink">{steps[selected]?.body}</p>
      </div>
    </section>
  );
}

function StepIcon({ icon }: { icon: ProcessIcon }) {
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

  if (icon === "protocol") {
    return (
      <svg {...common}>
        <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v5h5" />
        <path d="M9 12h6" />
        <path d="M9 16h6" />
      </svg>
    );
  }

  if (icon === "people") {
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 18a5.5 5.5 0 0 1 11 0" />
        <path d="M17.5 13.5c1.7 0 3.5-1.4 3.5-3.5s-1.6-3.5-3.5-3.5S14 7.9 14 10c0 2.7 3.5 6.5 3.5 6.5s3.5-3.8 3.5-6.5" />
        <circle cx="17.5" cy="10" r="1.1" />
      </svg>
    );
  }

  if (icon === "pilot") {
    return (
      <svg {...common}>
        <path d="M10 2v5.2L4.3 17.1A2 2 0 0 0 6 20h12a2 2 0 0 0 1.7-2.9L14 7.2V2" />
        <path d="M8 12h8" />
        <path d="M7 16h10" />
      </svg>
    );
  }

  if (icon === "capture") {
    return (
      <svg {...common}>
        <rect x="3" y="7" width="18" height="12" rx="2" />
        <path d="M9 7 10.5 4h3L15 7" />
        <circle cx="12" cy="13" r="3" />
      </svg>
    );
  }

  if (icon === "qa") {
    return (
      <svg {...common}>
        <path d="M12 3 5 6v5c0 5 3.4 8 7 10 3.6-2 7-5 7-10V6Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M7 18.5h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.8-1.4A4 4 0 0 0 7 18.5Z" />
      <rect x="10" y="12" width="4" height="4.5" rx="0.8" />
      <path d="M11 12v-1a1 1 0 0 1 2 0v1" />
    </svg>
  );
}
