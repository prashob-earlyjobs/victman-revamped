function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

const tones = {
  lilac: "bg-lilac",
  mint: "bg-mint",
  sky: "bg-sky",
  butter: "bg-butter",
  peach: "bg-peach",
} as const;

const toneKeys = Object.keys(tones) as (keyof typeof tones)[];

const gridByCount: Record<number, string> = {
  1: "grid-cols-1 max-w-lg",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

/** Calm tinted cards for recording-type / spec lines; grid adapts to 1–4+ items. */
export function RecordingTypes({
  items,
  context,
}: {
  items: string[];
  /** Short context line under each title (usually the data-type name). */
  context: string;
}) {
  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-sand p-6 ring-1 ring-line sm:p-8">
        <h3 className="font-display text-lg font-bold text-ink">{context}</h3>
        <p className="mt-2 text-sm text-muted">Recording types are scoped per project.</p>
      </div>
    );
  }

  const count = Math.min(Math.max(items.length, 1), 4);
  const grid = gridByCount[count] ?? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <ul className={`grid gap-4 ${grid}`}>
      {items.map((item, i) => {
        const tone = toneKeys[i % toneKeys.length];
        return (
          <li
            key={item}
            className={`flex min-h-[9rem] flex-col rounded-3xl p-6 ring-1 ring-line ${tones[tone]}`}
          >
            <h3 className="line-clamp-3 font-display text-lg font-bold leading-snug text-ink">
              {capitalise(item)}
            </h3>
            <p className="mt-auto line-clamp-2 pt-4 text-sm text-muted">{context}</p>
          </li>
        );
      })}
    </ul>
  );
}
