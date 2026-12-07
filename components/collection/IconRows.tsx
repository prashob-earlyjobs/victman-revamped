import type { ReactNode } from "react";

export type IconRowItem = {
  title: string;
  body: string;
  icon?: ReactNode | string;
};

export function IconRows({ items }: { items: IconRowItem[] }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((item, i) => {
        const badge =
          item.icon !== undefined && item.icon !== null
            ? item.icon
            : String(i + 1).padStart(2, "0");

        return (
          <li key={`${item.title}-${i}`} className="flex gap-4 py-5 first:pt-0 last:pb-0">
            <span
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface font-mono text-sm font-semibold text-peach-ink"
              aria-hidden="true"
            >
              {badge}
            </span>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
