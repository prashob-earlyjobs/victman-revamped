"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export type FlowNode = {
  title: string;
  body: string;
  caption?: string;
  icon?: ReactNode;
};

const ADVANCE_MS = 3000;
const PAUSE_MS = 8000;
const CROSSFADE_MS = 180;

export function FlowDiagram({
  nodes,
  label = "Process flow",
}: {
  nodes: FlowNode[];
  label?: string;
}) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pauseUntilRef = useRef(0);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(0);
  const [fading, setFading] = useState(false);
  const [inView, setInView] = useState(false);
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
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      // Early rootMargin so the diagram starts advancing before it is fully centred.
      { rootMargin: "12% 0px 28% 0px", threshold: 0.1 },
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView || nodes.length < 2) return;

    const id = window.setInterval(() => {
      if (Date.now() < pauseUntilRef.current) return;
      setActive((prev) => (prev + 1) % nodes.length);
    }, ADVANCE_MS);

    return () => window.clearInterval(id);
  }, [inView, nodes.length, reducedMotion]);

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
      window.requestAnimationFrame(() => setFading(false));
    }, CROSSFADE_MS);

    return () => window.clearTimeout(out);
  }, [active, visible, reducedMotion]);

  function selectNode(index: number, pause: boolean) {
    setActive(index);
    if (pause && !reducedMotion) {
      pauseUntilRef.current = Date.now() + PAUSE_MS;
    }
  }

  function onButtonKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % nodes.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (index - 1 + nodes.length) % nodes.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = nodes.length - 1;
    if (next === index) return;
    e.preventDefault();
    selectNode(next, true);
    buttonRefs.current[next]?.focus();
  }

  // Centre of first/last equal-width columns: 50/n %
  const insetPct = nodes.length > 0 ? 50 / nodes.length : 10;
  const trackStyle = {
    ["--flow-inset" as string]: `${insetPct}%`,
  } as CSSProperties;

  const fillPercent =
    nodes.length <= 1
      ? active > 0
        ? 100
        : 0
      : (active / (nodes.length - 1)) * 100;

  const detail = nodes[visible] ?? nodes[0];

  return (
    <div ref={sectionRef} aria-label={label}>
      <div className="relative">
        {/* Continuous connector track (vertical mobile, horizontal md+) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-7 top-7 w-px bg-line md:bottom-auto md:left-[var(--flow-inset)] md:right-[var(--flow-inset)] md:top-7 md:h-px md:w-auto"
          style={trackStyle}
        >
          <span
            className={`absolute left-0 top-0 bg-accent md:hidden ${
              reducedMotion ? "" : "transition-[height] duration-500 ease-out"
            }`}
            style={{ height: `${fillPercent}%`, width: "100%" }}
          />
          <span
            className={`absolute left-0 top-0 hidden bg-accent md:block ${
              reducedMotion ? "" : "transition-[width] duration-500 ease-out"
            }`}
            style={{ width: `${fillPercent}%`, height: "100%" }}
          />
        </div>

        <ol className="relative flex flex-col gap-10 md:flex-row md:items-start md:justify-between md:gap-2">
          {nodes.map((node, index) => {
            const pressed = index === active;
            const reached = index <= active;
            const last = index === nodes.length - 1;
            const num = String(index + 1).padStart(2, "0");

            return (
              <li
                key={node.title}
                className="relative flex flex-1 flex-col md:items-center"
              >
                <button
                  ref={(el) => {
                    buttonRefs.current[index] = el;
                  }}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => selectNode(index, true)}
                  onFocus={() => selectNode(index, true)}
                  onMouseEnter={() => {
                    if (!reducedMotion) selectNode(index, true);
                  }}
                  onKeyDown={(e) => onButtonKeyDown(e, index)}
                  className="group flex w-full items-center gap-4 rounded-2xl px-1 py-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper md:w-auto md:flex-col md:gap-3 md:text-center"
                >
                  <span
                    className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 font-mono text-sm font-semibold transition-colors ${
                      pressed
                        ? "border-accent bg-accent-tint text-accent-deep"
                        : reached
                          ? "border-accent/60 bg-surface text-accent-deep"
                          : "border-line bg-surface text-muted group-hover:border-accent/50"
                    }`}
                  >
                    {node.icon ?? num}
                  </span>
                  <span className="min-w-0 md:max-w-[9.5rem]">
                    <span
                      className={`block text-sm font-semibold ${
                        pressed ? "text-ink" : "text-muted"
                      }`}
                    >
                      {node.title}
                    </span>
                    {node.caption ? (
                      <span className="mt-1 block text-xs text-muted">{node.caption}</span>
                    ) : null}
                  </span>
                </button>

                {!last ? (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-7 top-[4.25rem] h-0 w-0 -translate-x-1/2 border-x-[5px] border-t-[6px] border-x-transparent md:left-auto md:right-0 md:top-7 md:translate-x-1/2 md:border-x-0 md:border-y-[5px] md:border-l-[6px] md:border-t-0 md:border-y-transparent ${
                      index < active ? "border-t-accent md:border-l-accent" : "border-t-line md:border-l-line"
                    }`}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div
          className={
            reducedMotion
              ? undefined
              : `transition-opacity duration-200 ${fading ? "opacity-0" : "opacity-100"}`
          }
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wide text-muted">
            {String(visible + 1).padStart(2, "0")} {detail?.title}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink">{detail?.body}</p>
        </div>
      </div>
    </div>
  );
}
