import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { placeholder } from "@/components/seo/media";
import { mediaUrl } from "@/lib/media";

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

const gridByCount: Record<number, string> = {
  1: "grid-cols-1 max-w-sm",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

/**
 * Media stage for objects in frame, plus a calm name-only pill grid that
 * adapts to count. No fake detection boxes or counts.
 */
export function ObjectsFrame({
  objects,
  tag,
  src,
}: {
  objects: string[];
  tag: string;
  src?: string;
}) {
  if (objects.length === 0) return null;

  const cols =
    gridByCount[Math.min(Math.max(objects.length, 1), 4)] ??
    "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";

  return (
    <div>
      <div className="overflow-hidden rounded-3xl bg-ink ring-1 ring-line">
        <div className="relative aspect-[4/3] md:aspect-[16/9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src ? mediaUrl(src) : placeholder(1280, 720, "img")}
            alt=""
            className={
              src
                ? "media-crop h-full w-full object-cover"
                : "h-full w-full object-cover"
            }
            loading="lazy"
          />
          <MediaAnnotations ratio={4 / 3} tag={tag} compact />
        </div>
      </div>

      <ul className={`mt-6 grid gap-2 ${cols}`} aria-label="Objects in frame">
        {objects.map((obj) => (
          <li
            key={obj}
            className="rounded-2xl bg-surface px-4 py-3 text-sm font-semibold text-ink ring-1 ring-line"
          >
            <span className="line-clamp-2">{capitalise(obj)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
