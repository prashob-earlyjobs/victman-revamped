"use client";

import { useMemo, useState } from "react";

export type ListExplorerItem = {
  id: string;
  name: string;
  /** Filter group key; items match when the active filter equals this or is "all". */
  group: string;
  summary: string;
  tags: string[];
  /** Optional status chip in the detail panel (e.g. Planned). */
  badge?: string;
  /** Optional labeled rows under the summary. */
  fields?: { label: string; value: string }[];
};

export type ListExplorerFilter = {
  key: string;
  label: string;
};

function matchesQuery(item: ListExplorerItem, q: string) {
  if (!q) return true;
  const hay = [item.name, item.summary, ...item.tags, ...(item.fields?.map((f) => f.value) ?? [])]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

export function ListExplorer({
  items,
  filters,
  tagsLabel = "Tags",
  summaryLabel,
  listLabel = "Items",
  searchLabel = "Search",
  variant = "pills",
  limit = 8,
}: {
  items: ListExplorerItem[];
  filters: ListExplorerFilter[];
  tagsLabel?: string;
  summaryLabel?: string;
  listLabel?: string;
  /** Label/placeholder for the search field (always shown). */
  searchLabel?: string;
  /** pills = wrap chips (default); list = short rows for curated highlights. */
  variant?: "pills" | "list";
  /** Max items shown for highlights or search results. */
  limit?: number;
}) {
  const [filter, setFilter] = useState(filters[0]?.key ?? "all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== "all" && item.group !== filter) return false;
      return matchesQuery(item, q);
    });
  }, [filter, items, query]);

  const visible = useMemo(() => filtered.slice(0, limit), [filtered, limit]);

  const selected =
    visible.find((item) => item.id === selectedId) ?? visible[0] ?? null;

  const hasQuery = query.trim().length > 0;
  const shown = visible.length;

  function syncSelection(next: ListExplorerItem[]) {
    const nextVisible = next.slice(0, limit);
    if (nextVisible.length && !nextVisible.some((item) => item.id === selectedId)) {
      setSelectedId(nextVisible[0].id);
    }
  }

  function selectFilter(key: string) {
    setFilter(key);
    const q = query.trim().toLowerCase();
    const next = items.filter((item) => {
      if (key !== "all" && item.group !== key) return false;
      return matchesQuery(item, q);
    });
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

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-10">
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label={listLabel}>
            {filters.map((f) => {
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
                const next = items.filter((item) => {
                  if (filter !== "all" && item.group !== filter) return false;
                  return matchesQuery(item, q);
                });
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
            No items match that filter.
          </p>
        ) : variant === "list" ? (
          <ul
            className="mt-4 space-y-1 rounded-3xl border border-line bg-paper p-2"
            role="listbox"
            aria-label={listLabel}
          >
            {visible.map((item) => {
              const active = item.id === selected?.id;
              return (
                <li key={item.id} role="option" aria-selected={active}>
                  <button
                    type="button"
                    aria-current={active ? "true" : undefined}
                    onClick={() => setSelectedId(item.id)}
                    className={`flex w-full flex-col gap-0.5 rounded-2xl px-4 py-3 text-left transition motion-reduce:transition-none ${
                      active
                        ? "bg-mint font-semibold text-mint-ink"
                        : "text-ink hover:bg-sand"
                    }`}
                  >
                    <span className="text-sm">{item.name}</span>
                    {item.summary ? (
                      <span
                        className={`text-xs font-normal ${
                          active ? "text-mint-ink/80" : "text-muted"
                        }`}
                      >
                        {item.summary}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="mt-4 flex flex-wrap gap-2">
            {visible.map((item) => {
              const active = item.id === selected?.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={active ? "true" : undefined}
                    onClick={() => setSelectedId(item.id)}
                    className={`rounded-full px-3 py-1.5 text-left text-sm transition motion-reduce:transition-none ${
                      active
                        ? "bg-mint font-semibold text-mint-ink"
                        : "border border-line bg-surface text-ink hover:bg-sand"
                    }`}
                  >
                    {item.name}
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
            <h3 className="text-2xl font-bold tracking-tight text-ink">
              {selected.name}
            </h3>
            {selected.badge ? (
              <span className="rounded-full bg-butter px-3 py-1 text-xs font-semibold uppercase tracking-wide text-butter-ink">
                {selected.badge}
              </span>
            ) : null}
          </div>

          {summaryLabel ? (
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">
              {summaryLabel}
            </p>
          ) : null}
          <p
            className={`leading-relaxed text-muted ${summaryLabel ? "mt-2" : "mt-4"}`}
          >
            {selected.summary}
          </p>

          {selected.fields?.length ? (
            <dl className="mt-6 space-y-4">
              {selected.fields.map((field) => (
                <div key={field.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    {field.label}
                  </dt>
                  <dd className="mt-1.5 text-sm text-ink">{field.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {selected.tags.length ? (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                {tagsLabel}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-sky px-3 py-1 text-sm text-sky-ink"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      ) : null}
    </div>
  );
}
