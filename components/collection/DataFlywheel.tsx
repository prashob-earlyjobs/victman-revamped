"use client";

import { useEffect, useRef, useState } from "react";

export type FlywheelStep = { title: string; body: string };

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function splitLastWord(title: string): [string, string] {
  const trimmed = title.trim();
  const i = trimmed.lastIndexOf(" ");
  if (i === -1) return ["", trimmed];
  return [trimmed.slice(0, i + 1), trimmed.slice(i + 1)];
}

const DOTS = 96;
const RING_R = 38;

function polar(deg: number): { x: number; y: number } {
  const a = (deg * Math.PI) / 180;
  return {
    // Rounded so server and client render identical attributes (avoids hydration mismatch).
    x: Math.round((50 + RING_R * Math.sin(a)) * 1000) / 1000,
    y: Math.round((50 - RING_R * Math.cos(a)) * 1000) / 1000,
  };
}

export function DataFlywheel({
  steps,
  centerTitle,
  centerSub,
}: {
  steps: FlywheelStep[];
  centerTitle: string;
  centerSub?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(true);
  const n = steps.length;
  const [titleLead, titleTail] = splitLastWord(centerTitle);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      return;
    }

    const el = wrapperRef.current;
    if (!el) return;

    let raf = 0;

    const measure = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      const next = range > 0 ? clamp(-rect.top / range, 0, 1) : 1;
      setProgress(next);
    };

    const onScrollOrResize = () => {
      if (raf) return;
      raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [reducedMotion]);

  const p = reducedMotion ? 1 : progress;
  const glowOpacity = 0.35 + 0.65 * p;
  const glowScale = 0.9 + 0.1 * p;
  const centerT = clamp(p / 0.08, 0, 1);
  const centerOpacity = centerT;
  const centerScale = 0.94 + 0.06 * centerT;

  const drawEnd = 0.9;
  const angle = clamp(p / drawEnd, 0, 1) * 360;
  const head = polar(angle);
  const showHead = angle > 0 && !(angle >= 360 && p >= drawEnd);

  const trackDots = Array.from({ length: DOTS }, (_, k) => {
    const a = (k / DOTS) * 360;
    return { a, ...polar(a) };
  });

  return (
    <>
      {/* Desktop: sticky scroll-driven ring */}
      <div ref={wrapperRef} className="relative hidden h-[220vh] lg:block">
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center justify-center">
          <div className="relative aspect-square w-[min(44rem,80vh)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, var(--color-butter) 0%, var(--color-accent-tint) 35%, transparent 68%)",
                opacity: glowOpacity,
                transform: `scale(${glowScale})`,
                transition: reducedMotion ? undefined : "opacity 80ms linear",
              }}
            />

            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full"
            >
              {/* Faint full track */}
              <g opacity={0.12}>
                {trackDots.map(({ a, x, y }) => (
                  <circle
                    key={`track-${a}`}
                    cx={x}
                    cy={y}
                    r={0.45}
                    fill="var(--color-accent-deep)"
                  />
                ))}
              </g>

              {/* Revealed dotted ring */}
              <g>
                {trackDots
                  .filter(({ a }) => a <= angle)
                  .map(({ a, x, y }) => (
                    <circle
                      key={`reveal-${a}`}
                      cx={x}
                      cy={y}
                      r={0.45}
                      fill="var(--color-accent-deep)"
                    />
                  ))}
              </g>

              {/* Travelling head dot */}
              {showHead ? (
                <>
                  <circle
                    cx={head.x}
                    cy={head.y}
                    r={2.4}
                    fill="var(--color-accent)"
                    opacity={0.2}
                  />
                  <circle
                    cx={head.x}
                    cy={head.y}
                    r={1.1}
                    fill="var(--color-accent)"
                  />
                </>
              ) : null}
            </svg>

            <div
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
              style={{
                opacity: centerOpacity,
                transform: `scale(${centerScale})`,
              }}
            >
              <h3 className="max-w-[18rem] text-balance text-center text-4xl font-bold tracking-tight text-ink xl:text-5xl">
                {titleLead}
                <span className="text-accent-deep">{titleTail}</span>
              </h3>
              {centerSub ? (
                <p className="mt-3 max-w-[16rem] text-center text-sm text-muted">
                  {centerSub}
                </p>
              ) : null}
            </div>

            <ol className="absolute inset-0 list-none">
              {steps.map((step, i) => {
                const stepAngle = n > 0 ? (i / n) * 360 : 0;
                const angleRad = (stepAngle * Math.PI) / 180;
                const left = 50 + 46 * Math.sin(angleRad);
                const top = 50 - 46 * Math.cos(angleRad);
                const visible = p > 0 && angle >= stepAngle;
                const num = String(i + 1).padStart(2, "0");

                return (
                  <li
                    key={`${step.title}-${i}`}
                    className="absolute w-[13rem] -translate-x-1/2 -translate-y-1/2 text-center"
                    style={{ left: `${left}%`, top: `${top}%` }}
                  >
                    <div
                      className={`rounded-2xl bg-paper/80 px-3 py-2 backdrop-blur-[2px] transition-[opacity,transform] ease-out ${
                        reducedMotion ? "duration-0" : "duration-500"
                      } ${
                        visible
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0"
                      }`}
                    >
                      <span className="font-mono text-[11px] text-accent-deep">
                        {num}
                      </span>
                      <p className="text-lg font-bold leading-snug text-ink">
                        {step.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {step.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>

      {/* Mobile / tablet: stacked list */}
      <div className="lg:hidden">
        <div className="mb-8">
          <h3 className="max-w-[18rem] text-balance text-4xl font-bold tracking-tight text-ink">
            {titleLead}
            <span className="text-accent-deep">{titleTail}</span>
          </h3>
          {centerSub ? (
            <p className="mt-3 max-w-[16rem] text-sm text-muted">{centerSub}</p>
          ) : null}
        </div>

        <ol className="relative ml-3 border-l-2 border-dotted border-accent/50 pl-6">
          {steps.map((step, i) => {
            const num = String(i + 1).padStart(2, "0");
            return (
              <li key={`${step.title}-${i}`} className="relative pb-8 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.9rem] top-1.5 size-2.5 rounded-full bg-accent"
                />
                <span className="font-mono text-[11px] text-accent-deep">
                  {num}
                </span>
                <p className="text-lg font-bold leading-snug text-ink">
                  {step.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 text-sm text-muted">↻ and the cycle repeats</p>
      </div>
    </>
  );
}
