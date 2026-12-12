import Link from "next/link";
import { seoHref, type ModalityInfo } from "@/lib/seo-pages";

type IconKind = "video" | "hand" | "audio" | "depth" | "sensor" | "image" | "doc";

function iconKind(name: string): IconKind {
  const n = name.toLowerCase();
  if (/hand|pose|mocap/.test(n)) return "hand";
  if (/audio|speech|transcript/.test(n)) return "audio";
  if (/depth|lidar|3d|scan/.test(n)) return "depth";
  if (/imu|force|tactile|gps|geo|teleop|proprio|log/.test(n)) return "sensor";
  if (/screen|document/.test(n)) return "doc";
  if (/image|photo|imagery|orthomosaic/.test(n)) return "image";
  return "video";
}

const paths: Record<IconKind, string> = {
  video: "M3 6.5A1.5 1.5 0 0 1 4.5 5h10A1.5 1.5 0 0 1 16 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 3 17.5zM16 10l5-3v10l-5-3",
  hand: "M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-6.5v-1a1.5 1.5 0 0 1 3 0V12m0-6a1.5 1.5 0 0 1 3 0v6m0-3.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.9-2.5L4.5 14a1.5 1.5 0 0 1 2.4-1.8L8 13.5",
  audio: "M12 3v18M8 7v10M4 10v4M16 6v12M20 10v4",
  depth: "M12 3 3 7.5v9L12 21l9-4.5v-9zM3 7.5 12 12l9-4.5M12 12v9",
  sensor: "M3 12h4l2-6 4 12 2-6h6",
  image: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm0 11 5-5 4 4 3-3 4 4M15.5 9.5h.01",
  doc: "M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm7 0v5h5M9 13h6M9 17h6",
};

function ModalityIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d={paths[iconKind(name)]} />
    </svg>
  );
}

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

const gridCols: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5",
  6: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

function SignalArt({ kind }: { kind: IconKind }) {
  const common = "h-full w-full text-sky-ink opacity-70";
  switch (kind) {
    case "video":
      return (
        <svg viewBox="0 0 160 112" fill="none" stroke="currentColor" strokeWidth={1.4} className={common} aria-hidden="true">
          {[0, 1, 2, 3].map((i) => {
            const x = 14 + i * 36;
            return (
              <g key={i}>
                <rect x={x} y={28} width={28} height={56} rx={2} />
                <line x1={x + 4} y1={28} x2={x + 4} y2={84} />
                <line x1={x + 24} y1={28} x2={x + 24} y2={84} />
                <line x1={x} y1={40} x2={x + 28} y2={40} />
                <line x1={x} y1={72} x2={x + 28} y2={72} />
              </g>
            );
          })}
        </svg>
      );
    case "hand": {
      const joints: [number, number][] = [
        [80, 96], // wrist
        [68, 78], [58, 58], [52, 40], [48, 26], // thumb
        [76, 72], [72, 48], [70, 28], [68, 14], // index
        [86, 70], [88, 44], [90, 24], [91, 10], // middle
        [96, 72], [102, 48], [106, 30], [108, 16], // ring
        [104, 78], [114, 58], [120, 42], [124, 30], // pinky
      ];
      const bones: [number, number][] = [
        [0, 1], [1, 2], [2, 3], [3, 4],
        [0, 5], [5, 6], [6, 7], [7, 8],
        [0, 9], [9, 10], [10, 11], [11, 12],
        [0, 13], [13, 14], [14, 15], [15, 16],
        [0, 17], [17, 18], [18, 19], [19, 20],
      ];
      return (
        <svg viewBox="0 0 160 112" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" className={common} aria-hidden="true">
          {bones.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={joints[a][0]} y1={joints[a][1]} x2={joints[b][0]} y2={joints[b][1]} />
          ))}
          {joints.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2.2} fill="currentColor" stroke="none" />
          ))}
        </svg>
      );
    }
    case "audio": {
      const heights = [18, 28, 22, 40, 32, 48, 36, 52, 44, 30, 56, 38, 24, 46, 34, 50, 28, 42, 20, 36, 48, 26, 34, 22];
      return (
        <svg viewBox="0 0 160 112" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={common} aria-hidden="true">
          {heights.map((h, i) => {
            const x = 14 + i * 5.6;
            const mid = 56;
            return <line key={i} x1={x} y1={mid - h / 2} x2={x} y2={mid + h / 2} />;
          })}
        </svg>
      );
    }
    case "depth":
      return (
        <svg viewBox="0 0 160 112" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" className={common} aria-hidden="true">
          {/* isometric cube grid: 2x2x2 wireframe */}
          <path d="M80 18 L40 40 L40 72 L80 94 L120 72 L120 40 Z" />
          <path d="M80 18 L80 50 L40 72 M80 50 L120 72 M40 40 L80 62 L120 40 M80 62 L80 94" />
          <path d="M60 29 L60 53 L80 64 M100 29 L100 53 L80 64 M60 53 L40 64 M100 53 L120 64" opacity={0.55} />
        </svg>
      );
    case "sensor":
      return (
        <svg viewBox="0 0 160 112" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={common} aria-hidden="true">
          <line x1={16} y1={88} x2={144} y2={88} opacity={0.4} />
          <line x1={16} y1={24} x2={16} y2={88} opacity={0.4} />
          <polyline points="20,70 36,62 48,74 64,40 80,56 96,34 112,48 128,28 144,44" />
        </svg>
      );
    case "image":
      return (
        <svg viewBox="0 0 160 112" fill="none" stroke="currentColor" strokeWidth={1.4} className={common} aria-hidden="true">
          {[0, 1, 2].map((col) =>
            [0, 1].map((row) => {
              const x = 22 + col * 42;
              const y = 22 + row * 38;
              return <rect key={`${col}-${row}`} x={x} y={y} width={34} height={30} rx={2} />;
            }),
          )}
        </svg>
      );
    case "doc":
      return (
        <svg viewBox="0 0 160 112" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" className={common} aria-hidden="true">
          <rect x={44} y={18} width={72} height={76} rx={3} />
          <rect x={50} y={24} width={72} height={76} rx={3} opacity={0.55} />
          <line x1={58} y1={42} x2={108} y2={42} />
          <line x1={58} y1={52} x2={108} y2={52} />
          <line x1={58} y1={62} x2={98} y2={62} />
          <line x1={58} y1={72} x2={108} y2={72} />
          <line x1={58} y1={82} x2={90} y2={82} />
        </svg>
      );
  }
}

/**
 * One card per modality: icon, name, the spec line from the sheet's Data Types tab, and a link.
 * Every card links: to its data type page when that page is live, otherwise to the data types hub.
 */
export function ModalityCards({ items, max = 8 }: { items: ModalityInfo[]; max?: number }) {
  const shown = items.slice(0, max);
  const count = Math.max(shown.length, 1);
  const cols =
    count >= 6
      ? gridCols[6]
      : (gridCols[count] ?? gridCols[5]);

  return (
    <ul className={`grid gap-3 ${cols}`}>
      {shown.map((m) => {
        const page = m.dataType ? seoHref(`/data-types/${m.dataType}`) : undefined;
        const kind = iconKind(m.name);
        return (
          <li key={m.name} className="h-full">
            <Link
              href={page ?? "/data-types"}
              className="group flex h-full flex-col overflow-hidden rounded-3xl bg-surface ring-1 ring-line transition-[transform,box-shadow] hover:-translate-y-0.5 hover:ring-sky-strong/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="relative h-28 bg-sky">
                <SignalArt kind={kind} />
                <span className="absolute -bottom-5 left-5 flex h-10 w-10 items-center justify-center rounded-full bg-surface text-sky-ink ring-1 ring-line">
                  <ModalityIcon name={m.name} />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 pt-7">
                <h3 className="mt-1 font-display text-lg font-bold text-ink">{capitalise(m.name)}</h3>
                {m.spec ? <p className="mt-1.5 text-sm leading-snug text-muted">{capitalise(m.spec)}</p> : null}
                <span className="mt-auto pt-4 text-sm font-semibold text-accent-deep">
                  {page ? "See the spec →" : "All data types →"}
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
