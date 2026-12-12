"use client";

import { useMemo, useState } from "react";
import { mediaUrl } from "@/lib/media";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function RedactionSlider() {
  const [strength, setStrength] = useState(40); // 0..100

  const { blurPx, pixelSizePx, overlayOpacity } = useMemo(() => {
    const t = clamp(strength, 0, 100) / 100; // 0..1
    const blur = 1 + t * 10; // 1..11px
    const pixel = 14 - t * 9; // 14..5px
    const opacity = 0.08 + t * 0.42; // 0.08..0.50
    return { blurPx: blur, pixelSizePx: Math.max(3, Math.round(pixel)), overlayOpacity: opacity };
  }, [strength]);

  return (
    <div className="mt-10">
      <div className="overflow-hidden rounded-3xl border border-line bg-surface p-4 sm:p-6">
        <div className="aspect-video overflow-hidden rounded-3xl border border-line bg-paper/60 relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mediaUrl("/media/data-security-privacy-redaction-frame.jpg")}
            alt="Head-cam frame at a service counter with a face, screen and form in view"
            className="h-full w-full object-cover"
            loading="lazy"
          />

          <div className="absolute inset-0">
            <RedactedRegion
              label="Face"
              className="absolute left-6 top-6 w-[38%] h-[30%]"
              blurPx={blurPx}
              pixelSizePx={pixelSizePx}
              overlayOpacity={overlayOpacity}
            />
            <RedactedRegion
              label="Screen"
              className="absolute left-1/2 top-10 w-[48%] h-[34%] -translate-x-1/2"
              blurPx={blurPx}
              pixelSizePx={pixelSizePx}
              overlayOpacity={overlayOpacity}
            />
            <RedactedRegion
              label="Document"
              className="absolute right-6 bottom-6 w-[44%] h-[32%]"
              blurPx={blurPx}
              pixelSizePx={pixelSizePx}
              overlayOpacity={overlayOpacity}
            />
          </div>
        </div>

        <div className="mt-6">
          <label className="flex items-baseline justify-between gap-4">
            <span className="text-sm font-semibold text-ink">Redaction strength</span>
          </label>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={strength}
            onChange={(e) => setStrength(Number(e.target.value))}
            aria-label="Redaction strength"
            className="mt-3 w-full"
            style={{ accentColor: "var(--color-accent)" }}
          />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink/80">
          Adjust how strongly faces, screens and documents are blurred or redacted.
        </p>
      </div>
    </div>
  );
}

function RedactedRegion({
  label,
  className,
  blurPx,
  pixelSizePx,
  overlayOpacity,
}: {
  label: string;
  className: string;
  blurPx: number;
  pixelSizePx: number;
  overlayOpacity: number;
}) {
  const pixelGrid = useMemo(() => {
    const a = 1;
    return [
      `repeating-linear-gradient(0deg, rgba(0,0,0,${a}) 0px, rgba(0,0,0,${a}) 1px, transparent 1px, transparent ${pixelSizePx}px)`,
      `repeating-linear-gradient(90deg, rgba(0,0,0,${a}) 0px, rgba(0,0,0,${a}) 1px, transparent 1px, transparent ${pixelSizePx}px)`,
    ].join(",");
  }, [pixelSizePx]);

  return (
    <div
      aria-label={`${label} redaction area`}
      className={`overflow-hidden rounded-2xl border border-line/70 bg-paper/10 ${className}`}
      style={{ backdropFilter: `blur(${blurPx}px)` }}
    >
      <div
        aria-hidden
        className="absolute inset-0 rounded-2xl"
        style={{
          backgroundImage: pixelGrid,
          opacity: overlayOpacity,
          transform: "translateZ(0)",
        }}
      />
      <div className="relative z-10 p-2">
        <span className="inline-flex items-center rounded-full bg-white/85 px-2 py-0.5 text-[12px] font-semibold text-ink backdrop-blur-sm">
          {label}
        </span>
      </div>
    </div>
  );
}

