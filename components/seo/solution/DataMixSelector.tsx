import Link from "next/link";
import { LazyVideo } from "@/components/LazyVideo";
import { placeholder } from "@/components/seo/media";

export type DataMixItem = {
  label: string;
  href?: string;
};

type Clip = { src: string; poster: string };

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/**
 * Data-mix stage: shared media panel + static list of mix entries.
 * One shared video (or placeholder) — never a selection carousel.
 */
export function DataMixSelector({
  items,
  buyer,
  video,
}: {
  items: DataMixItem[];
  buyer: string;
  video?: Clip;
}) {
  if (items.length === 0) return null;

  const many = items.length > 8;

  const media = (
    <div className="overflow-hidden rounded-3xl bg-ink ring-1 ring-line">
      <div className="relative aspect-[4/3] overflow-hidden">
        {video ? (
          <LazyVideo
            eager
            src={video.src}
            poster={video.poster}
            className="media-crop h-full w-full object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={placeholder(1280, 960, "video")}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        )}
      </div>
    </div>
  );

  const list = (
    <ul
      aria-label={`Data mix for ${buyer}`}
      className={
        many
          ? "grid gap-3 md:grid-cols-2"
          : "divide-y divide-line overflow-hidden rounded-3xl bg-surface ring-1 ring-line"
      }
    >
      {items.map((item) => {
        const name = capitalise(item.label);
        const rowClass = many
          ? "rounded-2xl bg-surface px-5 py-4 ring-1 ring-line"
          : "px-5 py-4";

        return (
          <li key={item.label} className={rowClass}>
            {item.href ? (
              <Link
                href={item.href}
                className="text-base font-semibold text-ink transition-colors hover:text-accent-deep motion-reduce:transition-none"
              >
                {name} →
              </Link>
            ) : (
              <span className="text-base font-semibold text-ink">{name}</span>
            )}
          </li>
        );
      })}
    </ul>
  );

  if (many) {
    return (
      <div className="space-y-8">
        {media}
        {list}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
      {media}
      {list}
    </div>
  );
}
