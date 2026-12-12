import Link from "next/link";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { placeholder } from "@/components/seo/media";
import { mediaUrl } from "@/lib/media";

export type OriginTile = {
  name: string;
  href?: string;
};

const gridByCount: Record<number, string> = {
  1: "grid-cols-1 max-w-lg",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

/**
 * Source categories as photo tiles. Grid adapts to 1–4 items; geo sits in a calm strip.
 */
export function OriginTiles({
  tiles,
  geo,
  images,
}: {
  tiles: OriginTile[];
  geo: string;
  /** Optional real photo srcs by tile index; extras keep placeholder(). */
  images?: string[];
}) {
  if (tiles.length === 0 && !geo) return null;

  const count = Math.min(Math.max(tiles.length, 1), 4);
  const grid = gridByCount[count] ?? gridByCount[4];

  return (
    <div>
      {geo ? (
        <div className="mb-6 rounded-3xl bg-sky px-6 py-5 ring-1 ring-line sm:px-8">
          <span className="font-mono text-[11px] uppercase tracking-widest text-sky-ink">
            Collection geography
          </span>
          <p className="mt-2 text-base text-ink sm:text-lg">{geo}</p>
        </div>
      ) : null}

      {tiles.length > 0 ? (
        <ul className={`grid gap-4 ${grid}`}>
          {tiles.map((tile, i) => {
            const src = images?.[i];
            const body = (
              <>
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src ? mediaUrl(src) : placeholder(640, 480, "img")}
                    alt=""
                    className={
                      src
                        ? "media-crop h-full w-full object-cover"
                        : "h-full w-full object-cover"
                    }
                    loading="lazy"
                  />
                  <MediaAnnotations ratio={4 / 3} tag={tile.name} compact />
                </div>
                <div className="flex min-h-[4.5rem] flex-col p-5">
                  <h3 className="line-clamp-2 font-display text-lg font-bold leading-snug text-ink">
                    {tile.name}
                  </h3>
                  {tile.href ? (
                    <span className="mt-auto pt-3 text-sm font-semibold text-accent-deep">
                      Open category →
                    </span>
                  ) : (
                    <span className="mt-auto pt-3 text-sm font-medium text-muted">
                      Category page coming soon
                    </span>
                  )}
                </div>
              </>
            );

            return (
              <li key={tile.name} className="h-full">
                {tile.href ? (
                  <Link
                    href={tile.href}
                    className="flex h-full flex-col overflow-hidden rounded-3xl bg-surface ring-1 ring-line transition hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    {body}
                  </Link>
                ) : (
                  <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
