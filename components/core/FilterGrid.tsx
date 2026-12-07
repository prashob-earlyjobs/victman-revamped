"use client";

import { useState } from "react";
import { TileGrid, type TileItem } from "@/components/core/TileGrid";

export type FilterItem = TileItem & { group: string };

export function FilterGrid({
  items,
  groups,
  columns = 3,
  maxGroups = 8,
  initialLimit,
}: {
  items: FilterItem[];
  groups: { key: string; label: string }[];
  columns?: 2 | 3 | 4;
  maxGroups?: number;
  initialLimit?: number;
}) {
  const [active, setActive] = useState("all");
  const [expanded, setExpanded] = useState(false);

  const visibleGroups = groups.slice(0, maxGroups);
  const filtered =
    active === "all" ? items : items.filter((item) => item.group === active);

  const limited =
    active === "all" && initialLimit && !expanded
      ? filtered.slice(0, initialLimit)
      : filtered;

  const showAllButton =
    active === "all" &&
    !!initialLimit &&
    !expanded &&
    filtered.length > initialLimit;

  function select(key: string) {
    setActive(key);
    setExpanded(false);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => select("all")}
          className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
            active === "all" ? "bg-ink text-paper" : "bg-surface text-ink hover:bg-sand"
          }`}
        >
          All
        </button>
        {visibleGroups.map((g) => (
          <button
            key={g.key}
            type="button"
            onClick={() => select(g.key)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
              active === g.key ? "bg-ink text-paper" : "bg-surface text-ink hover:bg-sand"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div className="mt-8">
        <TileGrid items={limited} columns={columns} />
        {showAllButton ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:opacity-90"
            >
              Show all {filtered.length}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
