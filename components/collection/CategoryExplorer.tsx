"use client";

import { useMemo, useState } from "react";

export type ExplorerCategory = {
  slug: string;
  name: string;
  recorded: string;
  environments: string[];
  modalities: string[];
  equipment: string[];
  capability: string;
};

type FilterKey = "all" | "physical" | "desk";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "physical", label: "Physical world" },
  { key: "desk", label: "Desk and language" },
];

const DEFAULT_LIMIT = 8;

function matchesQuery(c: ExplorerCategory, q: string) {
  if (!q) return true;
  const hay = [
    c.name,
    c.recorded,
    ...c.environments,
    ...c.modalities,
    ...c.equipment,
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

function applyFilter(
  categories: ExplorerCategory[],
  deskSet: Set<string>,
  filter: FilterKey,
) {
  if (filter === "all") return categories;
  if (filter === "desk") return categories.filter((c) => deskSet.has(c.slug));
  return categories.filter((c) => !deskSet.has(c.slug));
}

export function CategoryExplorer({
  categories,
  deskSlugs,
  searchLabel = "Search",
  limit = DEFAULT_LIMIT,
}: {
  categories: ExplorerCategory[];
  deskSlugs: string[];
  searchLabel?: string;
  limit?: number;
}) {
  const deskSet = useMemo(() => new Set(deskSlugs), [deskSlugs]);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState(categories[0]?.slug ?? "");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return applyFilter(categories, deskSet, filter).filter((c) =>
      matchesQuery(c, q),
    );
  }, [categories, deskSet, filter, query]);

  const visible = useMemo(() => filtered.slice(0, limit), [filtered, limit]);

  const selected =
    visible.find((c) => c.slug === selectedSlug) ?? visible[0] ?? null;

  const hasQuery = query.trim().length > 0;
  const shown = visible.length;

  function syncSelection(next: ExplorerCategory[]) {
    const nextVisible = next.slice(0, limit);
    if (nextVisible.length && !nextVisible.some((c) => c.slug === selectedSlug)) {
      setSelectedSlug(nextVisible[0].slug);
    }
  }

  function selectFilter(key: FilterKey) {
    setFilter(key);
    const q = query.trim().toLowerCase();
    const next = applyFilter(categories, deskSet, key).filter((c) =>
      matchesQuery(c, q),
    );
    syncSelection(next);
  }

  let countLine: string;
  if (hasQuery) {
    countLine =
      filtered.length > limit
        ? `${filtered.length} matches · showing first ${limit}`
        : `${filtered.length} ${filtered.length === 1 ? "match" : "matches"}`;
  } else {
    countLine = `Showing ${shown} of ${filtered.length}. Search to find the rest.`;
  }

  if (!selected && filtered.length === 0 && !hasQuery) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-10">
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Category filters">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectFilter(f.key)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition motion-reduce:transition-none ${
                    active
                      ? "bg-ink text-paper"
                      : "border border-line bg-surface text-ink hover:bg-sand"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <label className="relative block min-w-0 sm:w-64">
            <span className="sr-only">{searchLabel}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => {
                const nextQuery = e.target.value;
                setQuery(nextQuery);
                const q = nextQuery.trim().toLowerCase();
                const next = applyFilter(categories, deskSet, filter).filter((c) =>
                  matchesQuery(c, q),
                );
                syncSelection(next);
              }}
              placeholder={searchLabel}
              autoComplete="off"
              className="w-full rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none placeholder:text-muted focus:border-ink"
            />
          </label>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-8 rounded-3xl border border-line bg-sand px-6 py-8 text-muted">
            No categories match that filter.
          </p>
        ) : (
          <ul className="mt-4 flex flex-wrap gap-2">
            {visible.map((c) => {
              const active = c.slug === selected?.slug;
              return (
                <li key={c.slug}>
                  <button
                    type="button"
                    aria-current={active ? "true" : undefined}
                    onClick={() => setSelectedSlug(c.slug)}
                    className={`rounded-full px-3 py-1.5 text-left text-sm transition motion-reduce:transition-none ${
                      active
                        ? "bg-peach font-semibold text-peach-ink"
                        : "border border-line bg-surface text-ink hover:bg-sand"
                    }`}
                  >
                    {c.name}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <p className="mt-4 text-sm text-muted" aria-live="polite">
          {countLine}
        </p>
      </div>

      {selected ? (
        <aside
          className="rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:sticky lg:top-24"
          aria-live="polite"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h3 className="text-2xl font-bold tracking-tight text-ink">{selected.name}</h3>
            {selected.capability === "Planned" ? (
              <span className="rounded-full bg-butter px-3 py-1 text-xs font-semibold uppercase tracking-wide text-butter-ink">
                Planned
              </span>
            ) : null}
          </div>

          <p className="mt-4 leading-relaxed text-muted">
            We record {selected.recorded}.
          </p>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Environments
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {selected.environments.map((env) => (
                <li
                  key={env}
                  className="rounded-full bg-peach px-3 py-1 text-sm text-peach-ink"
                >
                  {env}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Modalities
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {selected.modalities.map((m) => (
                <li
                  key={m}
                  className="rounded-full bg-sky px-3 py-1 text-sm text-sky-ink"
                >
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Equipment
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-ink">
              {selected.equipment.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-muted">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
