"use client";

import { useEffect, useRef } from "react";
import styles from "./UseCaseGlobe.module.css";

const SPACING = 92;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const K = 4;

/** Ether landing-page globe camera (from their bundle). */
const BASE_RADIUS_RATIO = 0.47;
const MAX_BASE_RADIUS = 720;
const FLATTEN = 0.78;
const DOME_TOP_RATIO = 0.25;
const DROP = 20;
const TILT = 0.22;

/** Width breakpoints → framing + mark size. Ether interpolates between these. */
const FRAMES = [
  { width: 375, visibleShare: 0.36, scale: 2.5, logoSize: 0.72 },
  { width: 425, visibleShare: 0.36, scale: 2.5, logoSize: 0.72 },
  { width: 768, visibleShare: 0.21, scale: 2.21, logoSize: 0.79 },
  { width: 1024, visibleShare: 0.15, scale: 2.21, logoSize: 0.68 },
  { width: 1050, visibleShare: 0.15, scale: 2.21, logoSize: 0.68 },
  { width: 1051, visibleShare: 0.2, scale: 1.5, logoSize: 0.96 },
  { width: 1440, visibleShare: 0.2, scale: 1.5, logoSize: 0.96 },
  { width: 2560, visibleShare: 0.2, scale: 2.5, logoSize: 1.3 },
] as const;

function frameForWidth(width: number): {
  visibleShare: number;
  scale: number;
  logoSize: number;
} {
  const last = FRAMES.length - 1;
  const hi = FRAMES.findIndex((f) => f.width > width);
  const a = FRAMES[hi === -1 ? last : Math.max(0, hi - 1)];
  const b = FRAMES[hi === -1 ? last : hi];
  if (a === b) {
    return {
      visibleShare: a.visibleShare,
      scale: a.scale,
      logoSize: a.logoSize,
    };
  }
  const t = (width - a.width) / (b.width - a.width);
  return {
    visibleShare: a.visibleShare + (b.visibleShare - a.visibleShare) * t,
    scale: a.scale + (b.scale - a.scale) * t,
    logoSize: a.logoSize + (b.logoSize - a.logoSize) * t,
  };
}

const ICONS = [
  "headcam",
  "tripod",
  "mic",
  "desk",
  "image",
  "robotarm",
  "checklist",
  "cooking",
  "sewing",
  "kirana",
  "soldering",
  "laundry",
] as const;

type IconName = (typeof ICONS)[number];

/** Ink and #ff9a1f most often; amber accents mixed in. */
const TINT = [
  "#0b0b0c",
  "#ff9a1f",
  "#e07800",
  "#0b0b0c",
  "#ff9a1f",
  "#f5b301",
  "#0b0b0c",
  "#ff9a1f",
  "#e07800",
  "#0b0b0c",
  "#ff9a1f",
  "#0b0b0c",
] as const;

function glyph(ctx: CanvasRenderingContext2D, type: IconName): void {
  ctx.beginPath();
  switch (type) {
    case "headcam":
      // Curved forehead band + camera housing with circular lens
      ctx.moveTo(-0.55, 0.08);
      ctx.quadraticCurveTo(0, -0.32, 0.55, 0.08);
      ctx.moveTo(-0.5, 0.22);
      ctx.quadraticCurveTo(0, -0.15, 0.5, 0.22);
      ctx.moveTo(-0.55, 0.08);
      ctx.lineTo(-0.5, 0.22);
      ctx.moveTo(0.55, 0.08);
      ctx.lineTo(0.5, 0.22);
      ctx.roundRect(-0.18, -0.48, 0.36, 0.34, 0.06);
      ctx.moveTo(0.1, -0.31);
      ctx.arc(0, -0.31, 0.1, 0, Math.PI * 2);
      break;
    case "tripod":
      // Camera body + lens on a three-leg tripod
      ctx.roundRect(-0.28, -0.55, 0.56, 0.3, 0.06);
      ctx.moveTo(0.1, -0.4);
      ctx.arc(0, -0.4, 0.1, 0, Math.PI * 2);
      ctx.moveTo(0, -0.25);
      ctx.lineTo(0, -0.02);
      ctx.moveTo(0, -0.02);
      ctx.lineTo(-0.42, 0.55);
      ctx.moveTo(0, -0.02);
      ctx.lineTo(0.42, 0.55);
      ctx.moveTo(0, -0.02);
      ctx.lineTo(0, 0.55);
      break;
    case "mic":
      ctx.roundRect(-0.22, -0.55, 0.44, 0.52, 0.22);
      ctx.moveTo(0, -0.03);
      ctx.lineTo(0, 0.35);
      ctx.moveTo(-0.28, 0.52);
      ctx.lineTo(0.28, 0.52);
      ctx.moveTo(0, 0.35);
      ctx.lineTo(0, 0.52);
      break;
    case "desk":
      // Monitor on stand + mouse-pointer arrow on screen
      ctx.roundRect(-0.48, -0.52, 0.96, 0.62, 0.06);
      ctx.moveTo(0, 0.1);
      ctx.lineTo(0, 0.32);
      ctx.moveTo(-0.22, 0.32);
      ctx.lineTo(0.22, 0.32);
      ctx.moveTo(-0.32, 0.52);
      ctx.lineTo(0.32, 0.52);
      ctx.moveTo(-0.22, 0.32);
      ctx.lineTo(-0.32, 0.52);
      ctx.moveTo(0.22, 0.32);
      ctx.lineTo(0.32, 0.52);
      ctx.moveTo(-0.18, -0.35);
      ctx.lineTo(-0.18, 0.05);
      ctx.lineTo(-0.02, -0.05);
      ctx.lineTo(0.12, 0.18);
      ctx.lineTo(0.22, 0.1);
      ctx.lineTo(0.05, -0.1);
      ctx.lineTo(0.22, -0.1);
      ctx.closePath();
      break;
    case "image":
      // Photo frame with mountain peaks + sun
      ctx.roundRect(-0.5, -0.42, 1.0, 0.84, 0.06);
      ctx.moveTo(0.28, -0.18);
      ctx.arc(0.22, -0.18, 0.1, 0, Math.PI * 2);
      ctx.moveTo(-0.42, 0.32);
      ctx.lineTo(-0.12, -0.12);
      ctx.lineTo(0.08, 0.14);
      ctx.lineTo(0.32, -0.2);
      ctx.lineTo(0.5, 0.32);
      break;
    case "robotarm":
      ctx.moveTo(-0.38, 0.55);
      ctx.lineTo(0.38, 0.55);
      ctx.moveTo(-0.22, 0.55);
      ctx.lineTo(-0.22, 0.32);
      ctx.lineTo(0.22, 0.32);
      ctx.lineTo(0.22, 0.55);
      ctx.moveTo(0, 0.32);
      ctx.lineTo(-0.28, -0.05);
      ctx.lineTo(0.18, -0.38);
      ctx.moveTo(0.18, -0.38);
      ctx.lineTo(0.05, -0.55);
      ctx.moveTo(0.18, -0.38);
      ctx.lineTo(0.35, -0.55);
      break;
    case "checklist":
      // Clipboard with clip + two tick lines
      ctx.roundRect(-0.4, -0.32, 0.8, 0.88, 0.06);
      ctx.roundRect(-0.18, -0.52, 0.36, 0.28, 0.06);
      ctx.moveTo(-0.28, -0.08);
      ctx.lineTo(-0.18, 0.02);
      ctx.lineTo(-0.02, -0.18);
      ctx.moveTo(0.08, -0.08);
      ctx.lineTo(0.32, -0.08);
      ctx.moveTo(-0.28, 0.22);
      ctx.lineTo(-0.18, 0.32);
      ctx.lineTo(-0.02, 0.12);
      ctx.moveTo(0.08, 0.22);
      ctx.lineTo(0.32, 0.22);
      break;
    case "cooking":
      // Shallow flat-bottom pan + straight handle + two steam waves
      ctx.moveTo(-0.5, 0.05);
      ctx.lineTo(-0.42, 0.32);
      ctx.quadraticCurveTo(-0.38, 0.5, -0.05, 0.5);
      ctx.lineTo(0.2, 0.5);
      ctx.quadraticCurveTo(0.4, 0.5, 0.35, 0.32);
      ctx.lineTo(0.42, 0.05);
      ctx.moveTo(0.42, 0.16);
      ctx.lineTo(0.62, 0.16);
      ctx.moveTo(-0.18, -0.08);
      ctx.quadraticCurveTo(-0.28, -0.22, -0.16, -0.35);
      ctx.quadraticCurveTo(-0.06, -0.48, -0.16, -0.55);
      ctx.moveTo(0.12, -0.05);
      ctx.quadraticCurveTo(0.02, -0.2, 0.12, -0.32);
      ctx.quadraticCurveTo(0.22, -0.45, 0.1, -0.55);
      break;
    case "sewing":
      // Needle diagonal + oval eye + S-curve thread through the eye
      ctx.moveTo(0.32, -0.55);
      ctx.lineTo(-0.3, 0.52);
      ctx.moveTo(0.35, -0.48);
      ctx.ellipse(0.28, -0.42, 0.055, 0.1, -0.7, 0, Math.PI * 2);
      ctx.moveTo(0.48, -0.55);
      ctx.quadraticCurveTo(0.12, -0.5, 0.4, -0.32);
      ctx.quadraticCurveTo(0.55, -0.08, 0.22, 0.12);
      ctx.quadraticCurveTo(-0.05, 0.32, 0.18, 0.52);
      break;
    case "kirana":
      // Open shelf frame (sides + top), middle shelf, two boxes on it
      ctx.moveTo(-0.52, 0.52);
      ctx.lineTo(-0.52, -0.52);
      ctx.lineTo(0.52, -0.52);
      ctx.lineTo(0.52, 0.52);
      ctx.moveTo(-0.52, 0.02);
      ctx.lineTo(0.52, 0.02);
      ctx.moveTo(-0.32, 0.02);
      ctx.lineTo(-0.32, -0.28);
      ctx.lineTo(-0.08, -0.28);
      ctx.lineTo(-0.08, 0.02);
      ctx.moveTo(0.08, 0.02);
      ctx.lineTo(0.08, -0.28);
      ctx.lineTo(0.32, -0.28);
      ctx.lineTo(0.32, 0.02);
      break;
    case "soldering":
      // Rotated handle polygon → thin tip down-left + 3-line spark
      ctx.moveTo(0.22, -0.55);
      ctx.lineTo(0.5, -0.35);
      ctx.lineTo(0.22, 0.02);
      ctx.lineTo(-0.06, -0.18);
      ctx.closePath();
      ctx.moveTo(0.08, -0.08);
      ctx.lineTo(-0.35, 0.35);
      ctx.moveTo(-0.28, 0.25);
      ctx.lineTo(-0.48, 0.5);
      ctx.lineTo(-0.18, 0.38);
      ctx.moveTo(-0.48, 0.5);
      ctx.lineTo(-0.62, 0.35);
      ctx.moveTo(-0.48, 0.5);
      ctx.lineTo(-0.65, 0.52);
      ctx.moveTo(-0.48, 0.5);
      ctx.lineTo(-0.55, 0.65);
      break;
    case "laundry":
      // Classic T-shirt: neck dip, short sleeves out to ±0.58, body to y=0.52
      ctx.moveTo(-0.58, -0.22);
      ctx.lineTo(-0.28, -0.45);
      ctx.lineTo(-0.12, -0.45);
      ctx.quadraticCurveTo(0, -0.18, 0.12, -0.45);
      ctx.lineTo(0.28, -0.45);
      ctx.lineTo(0.58, -0.22);
      ctx.lineTo(0.4, 0.02);
      ctx.lineTo(0.28, -0.05);
      ctx.lineTo(0.32, 0.52);
      ctx.lineTo(-0.32, 0.52);
      ctx.lineTo(-0.28, -0.05);
      ctx.lineTo(-0.4, 0.02);
      ctx.closePath();
      break;
  }
  ctx.stroke();
}

export function UseCaseGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    const bandEl = bandRef.current;
    if (!canvasEl || !bandEl) return;
    const canvas: HTMLCanvasElement = canvasEl;
    const band: HTMLDivElement = bandEl;

    const ctxMaybe = canvas.getContext("2d");
    if (!ctxMaybe) return;
    const ctx: CanvasRenderingContext2D = ctxMaybe;

    let N = 0;
    let P = new Float32Array(0);
    let kind = new Int8Array(0);
    let square = new Uint8Array(0);
    let edges: number[] = [];
    let X = new Float32Array(0);
    let Y = new Float32Array(0);
    let Z = new Float32Array(0);

    let w = 0;
    let h = 0;
    let R = 0;
    let Ry = 0;
    let cx = 0;
    let cy = 0;

    const cosT = Math.cos(TILT);
    const sinT = Math.sin(TILT);

    let rotY = 0;
    let raf = 0;
    let running = false;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    function build(ymin: number): void {
      const capArea = 2 * Math.PI * (1 - ymin);
      N = Math.min(4000, Math.max(200, Math.round((capArea * R * R) / (SPACING * SPACING))));
      P = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const y = 1 - ((i + 0.5) / N) * (1 - ymin);
        const r = Math.sqrt(1 - y * y);
        const t = GOLDEN * i;
        P[i * 3] = Math.cos(t) * r;
        P[i * 3 + 1] = y;
        P[i * 3 + 2] = Math.sin(t) * r;
      }

      const seen = new Set<number>();
      edges = [];
      const bd = new Float64Array(K);
      const bj = new Int32Array(K);
      for (let i = 0; i < N; i++) {
        bd.fill(Infinity);
        const xi = P[i * 3];
        const yi = P[i * 3 + 1];
        const zi = P[i * 3 + 2];
        for (let j = 0; j < N; j++) {
          if (j === i) continue;
          const dx = xi - P[j * 3];
          const dy = yi - P[j * 3 + 1];
          const dz = zi - P[j * 3 + 2];
          const d = dx * dx + dy * dy + dz * dz;
          if (d >= bd[K - 1]) continue;
          let k = K - 1;
          while (k > 0 && bd[k - 1] > d) {
            bd[k] = bd[k - 1];
            bj[k] = bj[k - 1];
            k--;
          }
          bd[k] = d;
          bj[k] = j;
        }
        for (let k = 0; k < K; k++) {
          const j = bj[k];
          const a = Math.min(i, j);
          const b = Math.max(i, j);
          const key = a * N + b;
          if (!seen.has(key)) {
            seen.add(key);
            edges.push(a, b);
          }
        }
      }

      kind = new Int8Array(N);
      square = new Uint8Array(N);
      let seed = 7;
      const rand = (): number => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      };
      for (let i = 0; i < N; i++) {
        kind[i] = rand() < 0.5 ? Math.floor(rand() * ICONS.length) : -1;
        square[i] = rand() < 0.3 ? 1 : 0;
      }
      X = new Float32Array(N);
      Y = new Float32Array(N);
      Z = new Float32Array(N);
    }

    function badge(
      x: number,
      y: number,
      s: number,
      type: number,
      isSquare: number,
      alpha: number,
    ): void {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.beginPath();
      if (isSquare) ctx.roundRect(-s, -s, s * 2, s * 2, s * 0.45);
      else ctx.arc(0, 0, s, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.shadowColor = "rgba(160, 80, 0, 0.08)";
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 1;
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "rgba(224, 120, 0, 0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();
      const g = s * 0.55;
      ctx.scale(g, g);
      ctx.strokeStyle = TINT[type];
      ctx.lineWidth = 1.5 / g;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      glyph(ctx, ICONS[type]);
      ctx.restore();
    }

    function resize(): void {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Ether Ne(): radius + centre from width breakpoints
      const { visibleShare, scale, logoSize } = frameForWidth(w);
      R = Math.min(w * BASE_RADIUS_RATIO, MAX_BASE_RADIUS) * scale;
      Ry = R * FLATTEN;
      cx = w / 2;
      const domeTop = h * DOME_TOP_RATIO;
      cy =
        Math.max(h + Ry * (1 - 2 * visibleShare), domeTop + Ry) + DROP;
      const d = cy - h;
      band.style.setProperty("--footer-mark-size", String(logoSize));
      build(Math.max(-1, d / Ry - sinT - 0.06));
    }

    function frame(): void {
      ctx.clearRect(0, 0, w, h);
      const cY = Math.cos(rotY);
      const sY = Math.sin(rotY);
      for (let i = 0; i < N; i++) {
        const x = P[i * 3];
        const y = P[i * 3 + 1];
        const z = P[i * 3 + 2];
        const x1 = x * cY + z * sY;
        const z1 = -x * sY + z * cY;
        const y2 = y * cosT - z1 * sinT;
        const z2 = y * sinT + z1 * cosT;
        X[i] = cx + x1 * R;
        Y[i] = cy - y2 * Ry;
        Z[i] = z2;
      }

      const vis = (i: number): boolean =>
        Z[i] > -0.02 && Y[i] > -30 && Y[i] < h + 30;
      const depth = (i: number): number =>
        Math.min(1, Math.max(0, Z[i] / 0.55));

      ctx.lineWidth = 1;
      for (let e = 0; e < edges.length; e += 2) {
        const a = edges[e];
        const b = edges[e + 1];
        if (!vis(a) || !vis(b)) continue;
        const dd = (depth(a) + depth(b)) / 2;
        ctx.strokeStyle = `rgba(224, 120, 0, ${0.09 + dd * 0.16})`;
        ctx.beginPath();
        ctx.moveTo(X[a], Y[a]);
        ctx.lineTo(X[b], Y[b]);
        ctx.stroke();
      }

      const list: number[] = [];
      for (let i = 0; i < N; i++) if (vis(i)) list.push(i);
      list.sort((a, b) => Z[a] - Z[b]);
      for (const i of list) {
        const dd = depth(i);
        if (kind[i] < 0) {
          ctx.fillStyle = `rgba(224, 120, 0, ${0.25 + dd * 0.4})`;
          ctx.beginPath();
          ctx.arc(X[i], Y[i], 1.6 + dd, 0, Math.PI * 2);
          ctx.fill();
        } else {
          badge(X[i], Y[i], 11 + dd * 5, kind[i], square[i], 0.6 + dd * 0.4);
        }
      }

      rotY += 0.0012;
      if (running && !reduce) raf = requestAnimationFrame(frame);
    }

    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) frame();
    });

    const ro = new ResizeObserver(() => {
      resize();
      frame();
    });

    ro.observe(canvas);
    resize();
    io.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <div className={styles.band} ref={bandRef}>
      <div className={styles.globe} aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
      <div className={styles.mark}>
        <div className={styles.wordmark} role="img" aria-label="Victaman">
          Victaman
        </div>
      </div>
    </div>
  );
}
