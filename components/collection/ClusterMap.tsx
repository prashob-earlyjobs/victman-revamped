"use client";

import Link from "next/link";
import { useState } from "react";

export type ClusterMapChip = {
  label: string;
  href: string;
};

export type ClusterMapCluster = {
  id: string;
  label: string;
  count: number;
  chips: ClusterMapChip[];
};

export function ClusterMap({
  clusters,
  label = "Cluster map",
  unit = "items",
  unitSingular,
}: {
  clusters: ClusterMapCluster[];
  label?: string;
  /** Plural noun for the computed count (e.g. "industries", "tasks"). */
  unit?: string;
  unitSingular?: string;
}) {
  const singular =
    unitSingular ??
    (unit.endsWith("ies") ? `${unit.slice(0, -3)}y` : unit.replace(/s$/, ""));
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <ul
      aria-label={label}
      className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
    >
      {clusters.map((cluster) => {
        const highlighted = activeId === cluster.id;
        const dimmed = activeId !== null && !highlighted;

        return (
          <li
            key={cluster.id}
            className={`transition-opacity duration-200 ${
              dimmed ? "opacity-35" : "opacity-100"
            }`}
            onMouseEnter={() => setActiveId(cluster.id)}
            onMouseLeave={() => setActiveId(null)}
            onFocusCapture={() => setActiveId(cluster.id)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setActiveId(null);
              }
            }}
          >
            <button
              type="button"
              className={`w-full rounded-xl px-1 py-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                highlighted ? "text-accent-deep" : "text-ink"
              }`}
            >
              <span className="block text-base font-semibold">{cluster.label}</span>
              <span className="mt-1 block font-mono text-xs tabular-nums text-muted">
                {cluster.count} {cluster.count === 1 ? singular : unit}
              </span>
            </button>

            <ul
              className={`mt-4 flex flex-wrap gap-2 transition-opacity duration-200 ${
                highlighted ? "opacity-100" : dimmed ? "opacity-60" : "opacity-100"
              }`}
            >
              {cluster.chips.map((chip) => (
                <li key={chip.label}>
                  {chip.href ? (
                  <Link
                    href={chip.href}
                    className={`inline-flex max-w-full rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      highlighted
                        ? "border-accent/40 bg-accent-tint text-accent-deep"
                        : "border-line bg-surface text-ink hover:border-accent/40 hover:text-accent-deep"
                    }`}
                  >
                    <span className="truncate">{chip.label}</span>
                  </Link>
                  ) : (
                    <span className="inline-flex max-w-full rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
                      <span className="truncate">{chip.label}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
