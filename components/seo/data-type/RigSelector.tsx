import { LazyVideo } from "@/components/LazyVideo";
import { placeholder } from "@/components/seo/media";

type Clip = { src: string; poster: string };

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/**
 * Recording methodology: shared media panel + static equipment list.
 * One clip for every rig — never a selection carousel.
 */
export function RigSelector({
  equipment,
  name,
  mediaKind = "img",
  video,
}: {
  equipment: string[];
  name: string;
  mediaKind?: "img" | "video";
  video?: Clip;
}) {
  const items = equipment.length > 0 ? equipment : [name];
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
            src={placeholder(1600, 900, mediaKind)}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        )}
      </div>
    </div>
  );

  const list = many ? (
    <ul className="grid gap-3 md:grid-cols-2" aria-label="Recording equipment">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-3xl bg-surface px-5 py-4 ring-1 ring-line"
        >
          <p className="text-base font-semibold text-ink">{capitalise(item)}</p>
        </li>
      ))}
    </ul>
  ) : (
    <ul
      className="divide-y divide-line overflow-hidden rounded-3xl bg-surface ring-1 ring-line"
      aria-label="Recording equipment"
    >
      {items.map((item) => (
        <li key={item} className="px-5 py-4">
          <p className="text-base font-semibold text-ink">{capitalise(item)}</p>
        </li>
      ))}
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
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
      {media}
      {list}
    </div>
  );
}
