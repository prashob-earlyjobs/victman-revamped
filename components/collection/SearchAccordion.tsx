"use client";

import { useId, useMemo, useState } from "react";

export type SearchAccordionItem = {
  id: string;
  q: string;
  a: string;
  group: string;
};

export type SearchAccordionGroup = {
  key: string;
  label: string;
};

export function SearchAccordion({
  items,
  groups,
  searchLabel = "Search questions",
  allLabel = "All",
}: {
  items: SearchAccordionItem[];
  groups: SearchAccordionGroup[];
  searchLabel?: string;
  allLabel?: string;
}) {
  const baseId = useId();
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (group !== "all" && item.group !== group) return false;
      if (!q) return true;
      return (
        item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      );
    });
  }, [items, group, query]);

  function selectGroup(key: string) {
    setGroup(key);
    const next =
      key === "all" ? items : items.filter((item) => item.group === key);
    if (openId && !next.some((item) => item.id === openId)) {
      setOpenId(next[0]?.id ?? null);
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Question groups"
        >
          <button
            type="button"
            aria-pressed={group === "all"}
            onClick={() => selectGroup("all")}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition motion-reduce:transition-none ${
              group === "all"
                ? "bg-ink text-paper"
                : "border border-line bg-surface text-ink hover:bg-sand"
            }`}
          >
            {allLabel}
          </button>
          {groups.map((g) => {
            const active = group === g.key;
            return (
              <button
                key={g.key}
                type="button"
                aria-pressed={active}
                onClick={() => selectGroup(g.key)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition motion-reduce:transition-none ${
                  active
                    ? "bg-ink text-paper"
                    : "border border-line bg-surface text-ink hover:bg-sand"
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>

        <label className="relative block min-w-0 sm:w-72">
          <span className="sr-only">{searchLabel}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchLabel}
            autoComplete="off"
            className="w-full rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none placeholder:text-muted focus:border-ink"
          />
        </label>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {filtered.length} of {items.length}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-3xl border border-line bg-sand px-6 py-8 text-muted">
          No questions match that search.
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {filtered.map((item) => {
            const open = openId === item.id;
            const panelId = `${baseId}-panel-${item.id}`;
            const buttonId = `${baseId}-btn-${item.id}`;
            return (
              <li key={item.id}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-lg font-medium text-ink"
                  >
                    {item.q}
                    <span
                      aria-hidden="true"
                      className={`shrink-0 text-2xl leading-none text-muted transition-transform duration-200 motion-reduce:transition-none ${
                        open ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!open}
                  className="pb-5"
                >
                  {open ? (
                    <p className="leading-relaxed text-muted">{item.a}</p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
