import Link from "next/link";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { LazyVideo } from "@/components/LazyVideo";

export type ModalityItem = {
  label: string;
  href?: string;
};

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

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

const gridCols: Record<number, string> = {
  1: "grid-cols-1 max-w-md",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

function SignalArt({ kind }: { kind: IconKind }) {
  const common = "h-full w-full text-sky-ink opacity-70";
  switch (kind) {
    case "hand": {
      const joints: [number, number][] = [
        [80, 96],
        [68, 78],
        [58, 58],
        [52, 40],
        [48, 26],
        [76, 72],
        [72, 48],
        [70, 28],
        [68, 14],
        [86, 70],
        [88, 44],
        [90, 24],
        [91, 10],
        [96, 72],
        [102, 48],
        [106, 30],
        [108, 16],
        [104, 78],
        [114, 58],
        [120, 42],
        [124, 30],
      ];
      const bones: [number, number][] = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [0, 5],
        [5, 6],
        [6, 7],
        [7, 8],
        [0, 9],
        [9, 10],
        [10, 11],
        [11, 12],
        [0, 13],
        [13, 14],
        [14, 15],
        [15, 16],
        [0, 17],
        [17, 18],
        [18, 19],
        [19, 20],
      ];
      return (
        <svg
          viewBox="0 0 160 112"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.3}
          strokeLinecap="round"
          className={common}
          aria-hidden="true"
        >
          {bones.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={joints[a]![0]}
              y1={joints[a]![1]}
              x2={joints[b]![0]}
              y2={joints[b]![1]}
            />
          ))}
          {joints.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2.2} fill="currentColor" stroke="none" />
          ))}
        </svg>
      );
    }
    case "audio": {
      const heights = [
        18, 28, 22, 40, 32, 48, 36, 52, 44, 30, 56, 38, 24, 46, 34, 50, 28, 42,
        20, 36, 48, 26, 34, 22,
      ];
      return (
        <svg
          viewBox="0 0 160 112"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          className={common}
          aria-hidden="true"
        >
          {heights.map((h, i) => {
            const x = 14 + i * 5.6;
            const mid = 56;
            return (
              <line key={i} x1={x} y1={mid - h / 2} x2={x} y2={mid + h / 2} />
            );
          })}
        </svg>
      );
    }
    case "depth":
      return (
        <svg
          viewBox="0 0 160 112"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.3}
          strokeLinejoin="round"
          className={common}
          aria-hidden="true"
        >
          <path d="M80 18 L40 40 L40 72 L80 94 L120 72 L120 40 Z" />
          <path d="M80 18 L80 50 L40 72 M80 50 L120 72 M40 40 L80 62 L120 40 M80 62 L80 94" />
        </svg>
      );
    case "sensor":
      return (
        <svg
          viewBox="0 0 160 112"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={common}
          aria-hidden="true"
        >
          <line x1={16} y1={88} x2={144} y2={88} opacity={0.4} />
          <line x1={16} y1={24} x2={16} y2={88} opacity={0.4} />
          <polyline points="20,70 36,62 48,74 64,40 80,56 96,34 112,48 128,28 144,44" />
        </svg>
      );
    case "image":
      return (
        <svg
          viewBox="0 0 160 112"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.4}
          className={common}
          aria-hidden="true"
        >
          {[0, 1, 2].map((col) =>
            [0, 1].map((row) => {
              const x = 22 + col * 42;
              const y = 22 + row * 38;
              return (
                <rect key={`${col}-${row}`} x={x} y={y} width={34} height={30} rx={2} />
              );
            }),
          )}
        </svg>
      );
    case "doc":
      return (
        <svg
          viewBox="0 0 160 112"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.4}
          strokeLinecap="round"
          className={common}
          aria-hidden="true"
        >
          <rect x={44} y={18} width={72} height={76} rx={3} />
          <line x1={58} y1={42} x2={108} y2={42} />
          <line x1={58} y1={52} x2={108} y2={52} />
          <line x1={58} y1={62} x2={98} y2={62} />
          <line x1={58} y1={72} x2={108} y2={72} />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 160 112"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.4}
          className={common}
          aria-hidden="true"
        >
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
  }
}

/**
 * Static modality cards (signal panel + name). Optional shared clip sits above
 * when present; cards adapt to 1–4 items via a literal class map.
 */
export function ModalityPanel({
  items,
  video,
  mediaTag,
}: {
  items: ModalityItem[];
  video?: { src: string; poster: string };
  mediaTag: string;
}) {
  if (items.length === 0) return null;

  const cols = gridCols[Math.min(Math.max(items.length, 1), 4)] ?? gridCols[4];

  return (
    <div>
      {video ? (
        <div className="mb-6 overflow-hidden rounded-3xl bg-ink ring-1 ring-line">
          <div className="relative aspect-[16/9]">
            <LazyVideo
              src={video.src}
              poster={video.poster}
              className="media-crop h-full w-full object-cover"
            />
            <MediaAnnotations ratio={16 / 9} tag={mediaTag} />
          </div>
        </div>
      ) : null}

      <ul className={`grid gap-3 ${cols}`}>
        {items.map((item) => {
          const kind = iconKind(item.label);
          const body = (
            <>
              <div className="relative h-28 bg-sky">
                <SignalArt kind={kind} />
              </div>
              <div className="flex min-h-[7.5rem] flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-ink">
                  {capitalise(item.label)}
                </h3>
                {item.href ? (
                  <span className="mt-auto pt-4 text-sm font-semibold text-accent-deep">
                    See the spec →
                  </span>
                ) : (
                  <span className="mt-auto pt-4 text-sm text-muted">Format</span>
                )}
              </div>
            </>
          );
          const cls =
            "flex h-full flex-col overflow-hidden rounded-3xl bg-surface ring-1 ring-line";

          return (
            <li key={item.label} className="h-full">
              {item.href ? (
                <Link
                  href={item.href}
                  className={`${cls} transition-[transform,box-shadow] hover:-translate-y-0.5 hover:ring-sky-strong/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                >
                  {body}
                </Link>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
