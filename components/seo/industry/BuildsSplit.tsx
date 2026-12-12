import Link from "next/link";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { placeholder } from "@/components/seo/media";
import { mediaUrl } from "@/lib/media";
import { seoHref, type IndustryPage } from "@/lib/seo-pages";

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/**
 * Split: media stage + buyersBuild / indiaContext + related category pills.
 * Uses page.media.image when present (hero is reserved for PageHero).
 */
export function BuildsSplit({ page }: { page: IndustryPage }) {
  const { data } = page;
  const modality = data.modalities[0] ?? page.modalities[0] ?? "Video";
  const scene = data.tasks[0]?.name ?? data.name;
  const tag = `${capitalise(modality)} · ${scene}`;
  const imageSrc = page.media?.image;
  const isReal = Boolean(imageSrc);

  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      <div className="overflow-hidden rounded-3xl bg-ink ring-1 ring-line">
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              imageSrc ? mediaUrl(imageSrc) : placeholder(960, 720, "img")
            }
            alt=""
            className={
              isReal
                ? "media-crop h-full w-full object-cover"
                : "h-full w-full object-cover"
            }
            loading="lazy"
          />
          <MediaAnnotations ratio={4 / 3} tag={tag} />
        </div>
      </div>

      <div className="min-h-[12rem]">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          Teams build
        </span>
        <p className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
          {capitalise(data.buyersBuild)}
        </p>

        {data.indiaContext ? (
          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
            {capitalise(data.indiaContext)}
          </p>
        ) : null}

        {data.relatedCategories.length > 0 ? (
          <div className="mt-8">
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              Related categories
            </span>
            <ul className="mt-3 flex flex-wrap gap-2">
              {data.relatedCategories.map((cat) => {
                const href = seoHref(`/data-collection/${cat.slug}`);
                const cls =
                  "inline-flex max-w-full items-center rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line";
                return (
                  <li key={cat.slug} className="max-w-full">
                    {href ? (
                      <Link
                        href={href}
                        className={`${cls} transition-colors hover:bg-sky hover:ring-sky-strong/50 motion-reduce:transition-none`}
                      >
                        {cat.name}
                      </Link>
                    ) : (
                      <span className={cls}>{cat.name}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
