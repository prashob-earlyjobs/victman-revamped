"use client";

import { useEffect, useRef, useState, type JSX } from "react";
import type { CSSProperties } from "react";

export type AnnoBox = {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}; // percentages 0-100 of the source image

export type AnnoPoint = { x: number; y: number }; // percentages of the source image

export type Annotations = {
  ratio: number; // source width / height, e.g. 1920/1440
  focus?: { x: number; y: number }; // object-position in % (default 50,50)
  boxes?: AnnoBox[];
  points?: AnnoPoint[]; // keypoints, drawn as small dots joined in order by a thin line
  tag?: string; // data-type chip, bottom-left
  hud?: string; // if set, top-left REC HUD with this text after the timecode
};

type CoverLayout = {
  W: number;
  H: number;
  renderedW: number;
  renderedH: number;
  offsetX: number;
  offsetY: number;
};

function coverLayout(
  W: number,
  H: number,
  ratio: number,
  focusX: number,
  focusY: number,
): CoverLayout {
  const fx = focusX / 100;
  const fy = focusY / 100;
  if (W / H < ratio) {
    const renderedH = H;
    const renderedW = H * ratio;
    return {
      W,
      H,
      renderedW,
      renderedH,
      offsetX: (W - renderedW) * fx,
      offsetY: 0,
    };
  }
  const renderedW = W;
  const renderedH = W / ratio;
  return {
    W,
    H,
    renderedW,
    renderedH,
    offsetX: 0,
    offsetY: (H - renderedH) * fy,
  };
}

function pctToPx(pct: number, offset: number, renderedSize: number): number {
  return offset + (pct / 100) * renderedSize;
}

type MappedBox = {
  left: number;
  top: number;
  width: number;
  height: number;
  label: string;
  labelInside: boolean;
};

function mapBox(box: AnnoBox, layout: CoverLayout): MappedBox | null {
  const { W, H, renderedW, renderedH, offsetX, offsetY } = layout;
  const x0 = pctToPx(box.x, offsetX, renderedW);
  const y0 = pctToPx(box.y, offsetY, renderedH);
  const x1 = pctToPx(box.x + box.w, offsetX, renderedW);
  const y1 = pctToPx(box.y + box.h, offsetY, renderedH);

  const fullW = Math.max(0, x1 - x0);
  const fullH = Math.max(0, y1 - y0);
  const fullArea = fullW * fullH;
  if (fullArea <= 0) return null;

  const left = Math.max(0, Math.min(W, x0));
  const top = Math.max(0, Math.min(H, y0));
  const right = Math.max(0, Math.min(W, x1));
  const bottom = Math.max(0, Math.min(H, y1));
  const width = right - left;
  const height = bottom - top;
  if (width <= 0 || height <= 0) return null;

  if (width * height / fullArea < 0.45) return null;

  return {
    left,
    top,
    width,
    height,
    label: box.label,
    labelInside: top <= 1,
  };
}

type MappedPoint = { x: number; y: number; index: number };

function mapPoint(
  p: AnnoPoint,
  index: number,
  layout: CoverLayout,
): MappedPoint | null {
  const x = pctToPx(p.x, layout.offsetX, layout.renderedW);
  const y = pctToPx(p.y, layout.offsetY, layout.renderedH);
  if (x < 0 || y < 0 || x > layout.W || y > layout.H) return null;
  return { x, y, index };
}

function formatTimecode(frames: number): string {
  const totalFrames = Math.max(0, frames);
  const ff = totalFrames % 25;
  const totalSeconds = Math.floor(totalFrames / 25);
  const ss = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const mm = totalMinutes % 60;
  const hh = Math.floor(totalMinutes / 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

function entranceStyle(
  entered: boolean,
  reduceMotion: boolean,
  index: number,
): CSSProperties {
  if (reduceMotion) {
    return { opacity: 1, transform: "scale(1)" };
  }
  return {
    opacity: entered ? 1 : 0,
    transform: entered ? "scale(1)" : "scale(0.96)",
    transitionProperty: "opacity, transform",
    transitionDuration: "400ms",
    transitionTimingFunction: "ease-out",
    transitionDelay: `${index * 120}ms`,
  };
}

export function focusStyle(a?: Pick<Annotations, "focus">): CSSProperties {
  const x = a?.focus?.x ?? 50;
  const y = a?.focus?.y ?? 50;
  return { objectPosition: `${x}% ${y}%` };
}

export function MediaAnnotations(
  props: Annotations & { compact?: boolean; toggle?: boolean },
): JSX.Element {
  const {
    ratio,
    focus,
    boxes,
    points,
    tag,
    hud,
    compact = false,
    toggle = false,
  } = props;

  const rootRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ W: number; H: number } | null>(null);
  const [entered, setEntered] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [frame, setFrame] = useState(0);
  const [mode, setMode] = useState<"annotated" | "raw">("annotated");
  const showDrawn = mode === "annotated";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ W: rect.width, H: rect.height });
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!size) return;
    if (reduceMotion) {
      setEntered(true);
      return;
    }
    const id = window.setTimeout(() => setEntered(true), 30);
    return () => window.clearTimeout(id);
  }, [size, reduceMotion]);

  useEffect(() => {
    if (!hud) return;
    if (reduceMotion) {
      setFrame(12 * 25 + 8); // 00:00:12:08
      return;
    }
    setFrame(0);
    const id = window.setInterval(() => {
      setFrame((f) => f + 1);
    }, 40);
    return () => window.clearInterval(id);
  }, [hud, reduceMotion]);

  const fx = focus?.x ?? 50;
  const fy = focus?.y ?? 50;
  const layout =
    size && size.W > 0 && size.H > 0
      ? coverLayout(size.W, size.H, ratio, fx, fy)
      : null;

  const mappedBoxes =
    layout && boxes
      ? boxes
          .map((b) => mapBox(b, layout))
          .filter((b): b is MappedBox => b !== null)
      : [];

  const rawMappedPoints: (MappedPoint | null)[] =
    layout && points
      ? points.map((p, i) => mapPoint(p, i, layout))
      : [];

  const visiblePoints = rawMappedPoints.filter(
    (p): p is MappedPoint => p !== null,
  );

  const linePath = (() => {
    const segments: string[] = [];
    for (let i = 0; i < rawMappedPoints.length - 1; i++) {
      const a = rawMappedPoints[i];
      const b = rawMappedPoints[i + 1];
      if (a && b) segments.push(`M ${a.x} ${a.y} L ${b.x} ${b.y}`);
    }
    return segments.join(" ");
  })();

  const pointAnimBase = mappedBoxes.length;

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {toggle ? (
        <div className="pointer-events-auto absolute right-2.5 top-2.5 z-20 flex rounded-full bg-ink/60 p-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
          <button
            type="button"
            aria-pressed={mode === "annotated"}
            className={
              mode === "annotated"
                ? "rounded-full bg-white px-2 py-0.5 text-ink"
                : "px-2 py-0.5 text-white/80"
            }
            onClick={() => setMode("annotated")}
          >
            Annotated
          </button>
          <button
            type="button"
            aria-pressed={mode === "raw"}
            className={
              mode === "raw"
                ? "rounded-full bg-white px-2 py-0.5 text-ink"
                : "px-2 py-0.5 text-white/80"
            }
            onClick={() => setMode("raw")}
          >
            Raw
          </button>
        </div>
      ) : null}

      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          opacity: showDrawn ? 1 : 0,
          transition: "opacity 200ms ease",
          pointerEvents: "none",
        }}
      >
        {hud ? (
          <div className="absolute left-2.5 top-2.5 z-10 flex items-center gap-1.5 rounded-full bg-ink/60 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
            <span>REC</span>
            <span>{formatTimecode(frame)}</span>
            {!compact && (size?.W ?? 0) >= 380 ? (
              <>
                <span>·</span>
                <span>{hud}</span>
              </>
            ) : null}
          </div>
        ) : null}

        {tag ? (
          <div className={`absolute left-2.5 ${compact ? "top-2.5" : "bottom-2.5"} z-10 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] text-ink backdrop-blur-sm`}>
            <span
              className="inline-block h-1.5 w-1.5 shrink-0"
              style={{ backgroundColor: "var(--color-accent)" }}
            />
            <span>{tag}</span>
          </div>
        ) : null}

        {layout
          ? mappedBoxes.map((box, i) => {
              const showLabel = !compact || box.width >= 48;
              const labelClass = compact
                ? "bg-accent text-ink font-mono text-[9px] leading-none px-1.5 py-1 rounded-[3px] whitespace-nowrap"
                : "bg-accent text-ink font-mono text-[10px] leading-none px-1.5 py-1 rounded-[3px] whitespace-nowrap";

              return (
                <div
                  key={`box-${i}-${box.label}`}
                  className="absolute rounded-[3px]"
                  style={{
                    left: box.left,
                    top: box.top,
                    width: box.width,
                    height: box.height,
                    border: "1.5px solid var(--color-accent)",
                    ...entranceStyle(entered, reduceMotion, i),
                  }}
                >
                  <span
                    className="pointer-events-none absolute left-0 top-0"
                    style={{
                      width: 8,
                      height: 8,
                      borderLeft: "1.5px solid var(--color-accent)",
                      borderTop: "1.5px solid var(--color-accent)",
                    }}
                  />
                  <span
                    className="pointer-events-none absolute right-0 top-0"
                    style={{
                      width: 8,
                      height: 8,
                      borderRight: "1.5px solid var(--color-accent)",
                      borderTop: "1.5px solid var(--color-accent)",
                    }}
                  />
                  <span
                    className="pointer-events-none absolute bottom-0 left-0"
                    style={{
                      width: 8,
                      height: 8,
                      borderLeft: "1.5px solid var(--color-accent)",
                      borderBottom: "1.5px solid var(--color-accent)",
                    }}
                  />
                  <span
                    className="pointer-events-none absolute bottom-0 right-0"
                    style={{
                      width: 8,
                      height: 8,
                      borderRight: "1.5px solid var(--color-accent)",
                      borderBottom: "1.5px solid var(--color-accent)",
                    }}
                  />

                  {showLabel ? (
                    <span
                      className={labelClass}
                      style={{
                        position: "absolute",
                        left: 0,
                        ...(box.labelInside
                          ? { top: 2 }
                          : { bottom: "100%", marginBottom: 2 }),
                      }}
                    >
                      {box.label}
                    </span>
                  ) : null}
                </div>
              );
            })
          : null}

        {layout && visiblePoints.length > 0 ? (
          <>
            <svg
              className="absolute inset-0"
              width={layout.W}
              height={layout.H}
              viewBox={`0 0 ${layout.W} ${layout.H}`}
              fill="none"
              aria-hidden
              style={entranceStyle(entered, reduceMotion, pointAnimBase)}
            >
              {linePath ? (
                <path
                  d={linePath}
                  stroke="rgba(255,255,255,0.8)"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : null}
            </svg>
            {visiblePoints.map((p) => (
              <span
                key={`pt-${p.index}`}
                className="absolute block rounded-full bg-white"
                style={{
                  left: p.x,
                  top: p.y,
                  width: 5,
                  height: 5,
                  marginLeft: -2.5,
                  marginTop: -2.5,
                  boxShadow: "0 0 0 1.5px var(--color-accent)",
                  ...entranceStyle(
                    entered,
                    reduceMotion,
                    pointAnimBase + p.index,
                  ),
                }}
              />
            ))}
          </>
        ) : null}
      </div>
    </div>
  );
}
