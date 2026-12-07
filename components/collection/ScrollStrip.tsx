"use client";

import { useRef } from "react";

export type ScrollStripItem = {
  id: string;
  title: string;
  body: string;
  tone?: "peach" | "mint" | "sky" | "lilac" | "butter";
};

const tones = {
  peach: "bg-peach",
  mint: "bg-mint",
  sky: "bg-sky",
  lilac: "bg-lilac",
  butter: "bg-butter",
} as const;

export function ScrollStrip({
  items,
  label = "Items",
}: {
  items: ScrollStripItem[];
  label?: string;
}) {
  const scrollerRef = useRef<HTMLUListElement>(null);

  function scrollByCard(dir: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("li");
    const delta = (card?.offsetWidth ?? 280) + 16;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * delta, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <div>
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
      <ul
        ref={scrollerRef}
        aria-label={label}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li
            key={item.id}
            className={`w-[min(85vw,20rem)] shrink-0 snap-start rounded-3xl p-6 sm:p-8 ${tones[item.tone ?? "peach"]}`}
          >
            <h3 className="text-xl font-bold tracking-tight text-ink">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
