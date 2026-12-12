"use client";

import { useRef } from "react";
import Link from "next/link";

export type TaskStripItem = {
  id: string;
  title: string;
  href?: string;
  tone?: "peach" | "mint" | "sky" | "lilac" | "butter";
};

const tones = {
  peach: "bg-peach",
  mint: "bg-mint",
  sky: "bg-sky",
  lilac: "bg-lilac",
  butter: "bg-butter",
} as const;

const gridClassByCount = {
  1: "grid gap-4 max-w-md",
  2: "grid gap-4 sm:grid-cols-2",
  3: "grid gap-4 sm:grid-cols-3",
  4: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
} as const;

/**
 * Example tasks: grid when few, horizontal scroller when many.
 * Name-only cards — no step numbers or decorative counts.
 */
export function TaskStrip({
  items,
  label = "Example tasks",
}: {
  items: TaskStripItem[];
  label?: string;
}) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const useGrid = items.length > 0 && items.length <= 4;

  function scrollByCard(dir: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("li");
    const delta = (card?.offsetWidth ?? 280) + 16;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollBy({
      left: dir * delta,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  if (items.length === 0) return null;

  const cards = items.map((item) => {
    const tone = tones[item.tone ?? "peach"];
    const inner = (
      <>
        <div className={`min-h-[7.5rem] rounded-2xl p-5 ${tone}`}>
          <h3 className="line-clamp-3 min-h-[4.5rem] font-display text-lg font-bold leading-snug tracking-tight text-ink">
            {item.title}
          </h3>
        </div>
        {item.href ? (
          <p className="mt-3 px-1 text-sm font-semibold text-accent-deep">
            Open task →
          </p>
        ) : (
          <p className="mt-3 px-1 text-sm font-medium text-muted">
            Task page coming soon
          </p>
        )}
      </>
    );

    return (
      <li
        key={item.id}
        className={
          useGrid
            ? "h-full"
            : "w-[min(85vw,18rem)] shrink-0 snap-start"
        }
      >
        {item.href ? (
          <Link
            href={item.href}
            className="block h-full rounded-3xl bg-surface p-3 ring-1 ring-line transition hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {inner}
          </Link>
        ) : (
          <div className="h-full rounded-3xl bg-surface p-3 ring-1 ring-line">
            {inner}
          </div>
        )}
      </li>
    );
  });

  return (
    <div>
      {!useGrid ? (
        <div className="mb-4 flex items-center justify-end gap-2">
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
      ) : null}
      <ul
        ref={useGrid ? undefined : scrollerRef}
        aria-label={label}
        className={
          useGrid
            ? (gridClassByCount[items.length as 1 | 2 | 3 | 4] ??
              gridClassByCount[4])
            : "flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        }
      >
        {cards}
      </ul>
    </div>
  );
}
