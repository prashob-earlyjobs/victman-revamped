"use client";

import { useEffect, useRef } from "react";

const GLYPHS = " .:-=+*#%";

function paintFrame(pre: HTMLPreElement, cols: number, rows: number, t: number) {
  let out = "";
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const wave =
        Math.sin(x * 0.28 + t * 0.9) +
        Math.cos(y * 0.38 + t * 0.55) +
        Math.sin((x + y) * 0.12 + t * 0.35);
      const n = (wave + 3) / 6;
      const idx = Math.min(GLYPHS.length - 1, Math.max(0, Math.floor(n * GLYPHS.length)));
      out += GLYPHS[idx];
    }
    if (y < rows - 1) out += "\n";
  }
  pre.textContent = out;
}

export function AsciiField({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const pre = preRef.current;
    if (!wrap || !pre) return;

    const cols = 36;
    const rows = 14;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    paintFrame(pre, cols, rows, 0);
    if (reduceMotion) return;

    let raf = 0;
    let last = 0;
    let visible = false;
    const frameMs = 1000 / 15;

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "8% 0px", threshold: 0.05 },
    );
    io.observe(wrap);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      if (now - last < frameMs) return;
      last = now;
      paintFrame(pre, cols, rows, now / 1000);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`pointer-events-none max-w-full overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <pre
        ref={preRef}
        className="m-0 max-w-full overflow-hidden whitespace-pre font-mono text-[9px] leading-[1.15] text-accent sm:text-[10px]"
      />
    </div>
  );
}
