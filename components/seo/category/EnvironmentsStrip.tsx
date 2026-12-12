"use client";

import { useRef } from "react";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { placeholder } from "@/components/seo/media";
import { mediaUrl } from "@/lib/media";

const tones = {
  peach: "bg-peach",
  mint: "bg-mint",
  sky: "bg-sky",
  lilac: "bg-lilac",
  butter: "bg-butter",
} as const;

const toneKeys = Object.keys(tones) as (keyof typeof tones)[];

const gridClassByCount = {
  2: "grid gap-4 sm:grid-cols-2",
  3: "grid gap-4 sm:grid-cols-3",
  4: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
} as const;

function capitalise(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function EnvironmentsStrip({
  environments,
  tagPrefix,
  label = "Environments",
  images,
}: {
  environments: string[];
  /** Chip prefix, e.g. first modality. */
  tagPrefix: string;
  label?: string;
  /** Optional real photo srcs; extras beyond this list keep placeholder(). */
  images?: string[];
}) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const useGrid = environments.length <= 4;

  function scrollByCard(dir: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("li");
    const delta = (card?.offsetWidth ?? 280) + 16;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * delta, behavior: reduceMotion ? "auto" : "smooth" });
  }

  const cards = environments.map((env, i) => {
    const tone = toneKeys[i % toneKeys.length];
    return (
      <li
        key={env}
        className={
          useGrid
            ? "overflow-hidden rounded-3xl ring-1 ring-line bg-surface"
            : "w-[min(85vw,18rem)] shrink-0 snap-start overflow-hidden rounded-3xl ring-1 ring-line bg-surface"
        }
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              images?.[i]
                ? mediaUrl(images[i])
                : placeholder(640, 480, "img")
            }
            alt=""
            className={
              images?.[i]
                ? "media-crop h-full w-full object-cover"
                : "h-full w-full object-cover"
            }
            loading="lazy"
          />
          <MediaAnnotations
            ratio={4 / 3}
            tag={`${tagPrefix} · ${env}`}
            compact
          />
        </div>
        <div className={`p-5 ${tones[tone]}`}>
          <h3 className="min-h-[3.5rem] font-display text-lg font-bold leading-snug line-clamp-2 tracking-tight text-ink">
            {capitalise(env)}
          </h3>
        </div>
      </li>
    );
  });

  return (
    <div>
      {!useGrid ? (
        <div className="mb-4 flex items-center justify-between gap-2">
          <span />
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Scroll previous"
              onClick={() => scrollByCard(-1)}
              className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink hover:bg-sand"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Scroll next"
              onClick={() => scrollByCard(1)}
              className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink hover:bg-sand"
            >
              →
            </button>
          </div>
        </div>
      ) : null}
      <ul
        ref={useGrid ? undefined : scrollerRef}
        aria-label={label}
        className={
          useGrid
            ? (gridClassByCount[environments.length as 2 | 3] ?? "grid gap-4")
            : "flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        }
      >
        {cards}
      </ul>
    </div>
  );
}
