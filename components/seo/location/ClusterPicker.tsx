import { placeholder } from "@/components/seo/media";
import { mediaUrl } from "@/lib/media";

function capitalise(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function ClusterPicker({
  clusters,
  locationName,
  image,
}: {
  clusters: string[];
  locationName: string;
  image?: string;
}) {
  if (!clusters.length) {
    return (
      <div className="rounded-3xl bg-sand px-6 py-8 ring-1 ring-line sm:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Clusters
        </p>
        <p className="mt-3 text-ink">
          No industry clusters listed for {locationName} yet.
        </p>
      </div>
    );
  }

  const real = Boolean(image);
  const many = clusters.length > 8;

  const media = (
    <div className="overflow-hidden rounded-3xl bg-ink ring-1 ring-line">
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image ? mediaUrl(image) : placeholder(1600, 900, "img")}
          alt=""
          className={
            real
              ? "media-crop h-full w-full object-cover"
              : "h-full w-full object-cover"
          }
          loading="lazy"
        />
      </div>
    </div>
  );

  const list = many ? (
    <ul className="grid gap-3 md:grid-cols-2" aria-label="Industry clusters">
      {clusters.map((cluster) => (
        <li
          key={cluster}
          className="rounded-3xl bg-surface px-5 py-4 ring-1 ring-line"
        >
          <p className="text-base font-semibold text-ink">
            {capitalise(cluster)}
          </p>
        </li>
      ))}
    </ul>
  ) : (
    <ul
      className="divide-y divide-line overflow-hidden rounded-3xl bg-surface ring-1 ring-line"
      aria-label="Industry clusters"
    >
      {clusters.map((cluster) => (
        <li key={cluster} className="px-5 py-4">
          <p className="text-base font-semibold text-ink">
            {capitalise(cluster)}
          </p>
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
