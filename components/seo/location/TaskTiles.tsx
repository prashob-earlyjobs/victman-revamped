import Link from "next/link";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { placeholder } from "@/components/seo/media";
import { mediaUrl } from "@/lib/media";
import { seoHref, type SeoLink } from "@/lib/seo-pages";

const gridByCount: Record<number, string> = {
  1: "grid-cols-1 max-w-lg",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  6: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
};

export function TaskTiles({
  links,
  locationName,
  images,
}: {
  links: SeoLink[];
  locationName: string;
  /** Optional real photo srcs by tile index; extras keep placeholder(). */
  images?: string[];
}) {
  if (links.length === 0) {
    return (
      <div className="rounded-3xl bg-sand px-6 py-8 ring-1 ring-line sm:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Tasks
        </p>
        <p className="mt-3 text-ink">
          No task or category links listed for {locationName} yet.
        </p>
      </div>
    );
  }

  const count = Math.min(Math.max(links.length, 1), 6);
  const grid = gridByCount[count] ?? gridByCount[6];

  return (
    <ul className={`grid gap-4 ${grid}`}>
      {links.map((link, i) => {
        const href = seoHref(link.href);
        const real = Boolean(images?.[i]);
        const src = images?.[i]
          ? mediaUrl(images[i])
          : placeholder(640, 480, "img");
        const body = (
          <>
            <div className="relative aspect-[4/3] overflow-hidden bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                className={
                  real
                    ? "media-crop h-full w-full object-cover"
                    : "h-full w-full object-cover"
                }
                loading="lazy"
              />
              <MediaAnnotations
                ratio={4 / 3}
                tag={`${locationName} · ${link.label}`}
                compact
              />
            </div>
            <div className="flex min-h-[4rem] items-start p-4">
              <p className="line-clamp-2 text-sm font-semibold leading-snug text-ink sm:text-base">
                {link.label}
              </p>
            </div>
          </>
        );

        return (
          <li key={link.href} className="h-full">
            {href ? (
              <Link
                href={href}
                className="flex h-full flex-col overflow-hidden rounded-3xl bg-paper ring-1 ring-line transition hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {body}
              </Link>
            ) : (
              <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-paper ring-1 ring-line">
                {body}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
