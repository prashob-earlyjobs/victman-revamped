// Decorative overlays on modality card media. Pure markup — server-safe.
// Percentage positions scale with the 16:9 frame; keep labels inside overflow-hidden.

import type { CSSProperties, ReactNode } from "react";

type Box = {
  label: string;
  left: string;
  top: string;
  width: string;
  height: string;
  /** Place the pill inside the box (near bottom) instead of above it. */
  labelInside?: boolean;
};

function AnnotationBox({ label, left, top, width, height, labelInside }: Box) {
  return (
    <div
      className="absolute rounded border-2 border-accent"
      style={{ left, top, width, height }}
    >
      <span
        className={
          labelInside
            ? "absolute bottom-1 left-1 whitespace-nowrap rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-semibold leading-none text-ink"
            : "absolute left-0 top-0 -translate-y-[calc(100%+3px)] whitespace-nowrap rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-semibold leading-none text-ink"
        }
      >
        {label}
      </span>
    </div>
  );
}

function AnnotationPill({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`absolute whitespace-nowrap rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-semibold leading-none text-ink ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

function Waveform() {
  // Static decorative waveform for the speech card bar.
  const bars = [4, 10, 7, 14, 9, 16, 6, 12, 8, 15, 5, 11, 9, 13, 7, 16, 8, 12, 6, 14, 10, 7, 15, 5];
  return (
    <svg viewBox="0 0 120 20" className="h-4 w-28 shrink-0 text-accent" aria-hidden="true">
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * 5}
          y={(20 - h) / 2}
          width="2.5"
          height={h}
          rx="1"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

function GraspTrajectory() {
  return (
    <svg
      className="absolute inset-0 h-full w-full overflow-visible"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M 18 72 C 32 58, 48 42, 62 36 S 82 28, 78 48"
        fill="none"
        stroke="#ff9a1f"
        strokeWidth="1.5"
        strokeDasharray="3 2.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <circle
        cx="78"
        cy="48"
        r="2.2"
        fill="#ff9a1f"
        stroke="#ff9a1f"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function EgocentricAnnotations() {
  return (
    <>
      <AnnotationBox label="Hand pose" left="28%" top="42%" width="38%" height="40%" />
      <AnnotationPill style={{ left: "4%", top: "8%" }}>Action · kneading</AnnotationPill>
    </>
  );
}

function SpeechAnnotations() {
  return (
    <>
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-surface/85 px-2.5 py-2 backdrop-blur">
        <Waveform />
        <span className="truncate rounded-md bg-paper px-2 py-0.5 text-[10px] font-medium leading-snug text-ink">
          आज मैं आटा गूंथ रही हूँ
        </span>
      </div>
      <AnnotationPill style={{ left: "4%", top: "8%" }}>Hindi · spontaneous</AnnotationPill>
    </>
  );
}

function ImageAnnotations() {
  // Positions tuned to /clips/05-kirana-shelf-pov.jpg (shelf rows, one pack, edge tag).
  return (
    <>
      <AnnotationBox label="Shelf" left="6%" top="28%" width="88%" height="42%" labelInside />
      <AnnotationBox label="Product" left="16%" top="30%" width="22%" height="38%" />
      <AnnotationBox label="Price tag" left="72%" top="58%" width="14%" height="14%" />
    </>
  );
}

function RoboticsAnnotations() {
  return (
    <>
      <GraspTrajectory />
      <span
        className="absolute whitespace-nowrap rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-semibold leading-none text-ink"
        style={{ left: "62%", top: "52%" }}
      >
        Grasp point
      </span>
      <AnnotationPill style={{ left: "4%", top: "8%" }}>Teleop demo</AnnotationPill>
    </>
  );
}

function CustomAnnotations() {
  return <AnnotationBox label="Your task" left="22%" top="24%" width="56%" height="52%" />;
}

const bySlug: Record<string, () => ReactNode> = {
  "egocentric-video-data-collection": EgocentricAnnotations,
  "indian-language-speech-data": SpeechAnnotations,
  "image-data-collection": ImageAnnotations,
  "robotics-demonstration-data": RoboticsAnnotations,
  "custom-data-collection": CustomAnnotations,
};

export function ModalityAnnotations({ slug }: { slug: string }) {
  const render = bySlug[slug];
  if (!render) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {render()}
    </div>
  );
}
