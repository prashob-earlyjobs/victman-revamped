import type { ReactNode } from "react";
import Link from "next/link";
import { LazyVideo } from "@/components/LazyVideo";
import { site } from "@/lib/site";

const tintFrom = {
  peach: "from-peach",
  mint: "from-mint",
  sky: "from-sky",
  lilac: "from-lilac",
  butter: "from-butter",
} as const;

type Tint = keyof typeof tintFrom;

export type PageHeroVariant =
  | "split"
  | "band"
  | "strip"
  | "mockup"
  | "compact"
  | "collage";

export type BandMedia = {
  src: string;
  poster?: string;
  kind: "video" | "img";
};

export type StripItem = {
  src: string;
  kind: "video" | "img";
  label?: string;
  poster?: string;
};

export type CollageImage = {
  src: string;
  alt: string;
  kind?: "img" | "video";
  poster?: string;
};

function Breadcrumb({ h1 }: { h1: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <Link href="/" className="hover:text-ink">
        Home
      </Link>
      <span aria-hidden="true"> / </span>
      <span className="text-ink">{h1}</span>
    </nav>
  );
}

function CtaButtons({
  className = "mt-8 flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap",
}: {
  className?: string;
}) {
  return (
    <div className={className}>
      <a
        href={site.ctas.buyer.href}
        className="whitespace-nowrap rounded-full bg-accent px-6 py-3 text-center font-semibold text-ink hover:bg-accent-deep"
      >
        {site.ctas.buyer.label}
      </a>
      <a
        href={site.ctas.partner.href}
        className="whitespace-nowrap rounded-full bg-ink px-6 py-3 text-center font-semibold text-paper hover:bg-ink/90"
      >
        {site.ctas.partner.label}
      </a>
    </div>
  );
}

function CopyBlock({
  eyebrow,
  h1,
  lead,
  compact = false,
  align = "left",
}: {
  eyebrow: string;
  h1: string;
  lead: string;
  compact?: boolean;
  align?: "left" | "center";
}) {
  const alignCls = align === "center" ? "text-center" : "";
  return (
    <div className={`min-w-0 ${alignCls}`}>
      <p className="text-sm font-bold text-peach-ink">{eyebrow}</p>
      <h1
        className={`mt-3 text-balance font-bold tracking-tight text-ink ${
          compact ? "text-4xl sm:text-5xl" : "text-5xl sm:text-6xl"
        }`}
      >
        {h1}
      </h1>
      <p
        className={`mt-5 leading-relaxed text-muted ${compact ? "text-base" : "text-lg"}`}
      >
        {lead}
      </p>
    </div>
  );
}

function BandMediaFill({ media }: { media: BandMedia }) {
  if (media.kind === "video") {
    return (
      <LazyVideo
        src={media.src}
        poster={media.poster}
        className="media-vivid absolute inset-0 h-full w-full object-cover"
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={media.src}
      alt=""
      className="media-vivid absolute inset-0 h-full w-full object-cover"
    />
  );
}

function StripTile({ item }: { item: StripItem }) {
  return (
    <li className="relative h-40 w-56 shrink-0 overflow-hidden rounded-2xl border border-line bg-ink sm:h-48 sm:w-72">
      {item.kind === "video" ? (
        <LazyVideo
          src={item.src}
          poster={item.poster}
          className="media-vivid h-full w-full object-cover"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.src}
          alt=""
          className="media-vivid h-full w-full object-cover"
        />
      )}
      {item.label ? (
        <span className="absolute bottom-3 left-3 max-w-[85%] truncate rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink backdrop-blur-sm sm:text-sm">
          {item.label}
        </span>
      ) : null}
    </li>
  );
}

function StripList({
  items,
  keyPrefix,
  hidden,
}: {
  items: StripItem[];
  keyPrefix: string;
  hidden?: boolean;
}) {
  return (
    <ul className="flex gap-4" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <StripTile key={`${keyPrefix}-${i}-${item.label ?? item.src}`} item={item} />
      ))}
    </ul>
  );
}

function MediaStrip({ items }: { items: StripItem[] }) {
  return (
    <div className="hero-strip mt-10" aria-label="Media examples">
      <div className="hero-strip-animated overflow-hidden">
        <div className="hero-strip-track flex w-max gap-4 pr-4">
          <StripList items={items} keyPrefix="a" />
          <StripList items={items} keyPrefix="b" hidden />
        </div>
      </div>
      <ul className="hero-strip-static hidden flex-wrap gap-4">
        {items.map((item, i) => (
          <StripTile key={`static-${i}-${item.label ?? item.src}`} item={item} />
        ))}
      </ul>
    </div>
  );
}

function CollageGrid({ images }: { images: CollageImage[] }) {
  const [tall, ...rest] = images;
  if (!tall) return null;

  return (
    <div className="relative mx-auto grid max-w-lg grid-cols-2 gap-3 sm:max-w-none sm:grid-cols-[1.15fr_0.85fr] sm:gap-4 lg:gap-5">
      <div className="relative col-span-1 row-span-2 min-h-[14rem] overflow-hidden rounded-3xl border border-line bg-ink sm:min-h-[22rem] sm:rotate-[-1.5deg]">
        {tall.kind === "video" ? (
          <LazyVideo
            src={tall.src}
            poster={tall.poster}
            className="media-vivid absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={tall.src}
            alt={tall.alt}
            className="media-vivid h-full w-full object-cover"
          />
        )}
      </div>
      <div className="flex flex-col gap-3 sm:gap-4">
        {rest.slice(0, 4).map((img, i) => (
          <div
            key={`${img.src}-${i}`}
            className={`relative overflow-hidden rounded-2xl border border-line bg-ink ${
              i === 0
                ? "aspect-[4/3] sm:rotate-[2deg]"
                : i === 1
                  ? "aspect-[5/4] sm:-rotate-[1deg] sm:-translate-x-2"
                  : i === 2
                    ? "aspect-[4/3] sm:rotate-[1.5deg]"
                    : "aspect-[5/3] sm:-rotate-[2deg]"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.alt}
              className="media-vivid h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PageHero({
  eyebrow,
  h1,
  lead,
  tint,
  variant = "split",
  children,
  media,
  items,
  images,
  meta,
}: {
  eyebrow: string;
  h1: string;
  lead: string;
  tint?: Tint;
  variant?: PageHeroVariant;
  children?: ReactNode;
  media?: BandMedia;
  items?: StripItem[];
  images?: CollageImage[];
  meta?: ReactNode;
}) {
  const from = tint ? tintFrom[tint] : "from-accent-tint";

  if (variant === "band" && media) {
    return (
      <section className={`border-b border-line bg-gradient-to-b ${from} to-paper`}>
        <div className="relative overflow-hidden">
          {/* Media weighted to the right; text sits on a solid light surface on the left. */}
          <div className="absolute inset-0 lg:left-auto lg:w-[58%]" aria-hidden="true">
            <BandMediaFill media={media} />
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-t from-paper via-paper/95 to-paper/40 lg:bg-[linear-gradient(to_right,var(--color-paper)_0%,var(--color-paper)_45%,color-mix(in_srgb,var(--color-paper)_70%,transparent)_55%,transparent_75%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto flex min-h-[480px] max-w-6xl items-end px-4 pb-10 pt-40 sm:px-6 lg:max-h-[70vh] lg:items-center lg:py-16">
            <div className="max-w-xl">
              <Breadcrumb h1={h1} />
              <div className="mt-6">
                <CopyBlock eyebrow={eyebrow} h1={h1} lead={lead} />
                <CtaButtons />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "strip") {
    return (
      <section className={`border-b border-line bg-gradient-to-b ${from} to-paper`}>
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 lg:pb-14 lg:pt-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center">
              <Breadcrumb h1={h1} />
            </div>
            <div className="mt-8">
              <CopyBlock eyebrow={eyebrow} h1={h1} lead={lead} align="center" />
            </div>
            <CtaButtons className="mt-8 flex min-w-0 flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap" />
          </div>
          {items && items.length > 0 ? <MediaStrip items={items} /> : null}
        </div>
      </section>
    );
  }

  if (variant === "compact") {
    return (
      <section className={`border-b border-line bg-gradient-to-b ${from} to-paper`}>
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 lg:pb-12 lg:pt-12">
          <Breadcrumb h1={h1} />
          <div className="mt-6 max-w-3xl">
            <CopyBlock eyebrow={eyebrow} h1={h1} lead={lead} compact />
            <CtaButtons className="mt-6 flex min-w-0 flex-wrap items-center gap-3" />
            {meta ? (
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
                {meta}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  // split | mockup | collage — shared two-column shell
  const showRight =
    variant === "collage"
      ? Boolean(images && images.length > 0)
      : Boolean(children);

  return (
    <section className={`border-b border-line bg-gradient-to-b ${from} to-paper`}>
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 lg:pb-16 lg:pt-16">
        <Breadcrumb h1={h1} />

        <div
          className={`mt-8 grid min-w-0 items-start gap-10 ${showRight ? "lg:grid-cols-2 lg:gap-12" : ""}`}
        >
          <div className="min-w-0">
            <CopyBlock eyebrow={eyebrow} h1={h1} lead={lead} />
            <CtaButtons />
          </div>
          {variant === "collage" && images && images.length > 0 ? (
            <div className="min-w-0">
              <CollageGrid images={images} />
            </div>
          ) : children ? (
            <div className="min-w-0">{children}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
