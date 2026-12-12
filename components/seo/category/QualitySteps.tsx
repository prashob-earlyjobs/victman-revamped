const GRID_COLS = {
  1: "grid gap-4",
  2: "grid gap-4 md:grid-cols-2",
  3: "grid gap-4 md:grid-cols-3",
} as const;

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function QualitySteps({
  layers,
}: {
  layers: { title: string; body: string }[];
}) {
  const cols =
    layers.length <= 1
      ? GRID_COLS[1]
      : layers.length === 2
        ? GRID_COLS[2]
        : GRID_COLS[3];

  return (
    <ol className={cols}>
      {layers.map((layer) => (
        <li
          key={layer.title}
          className="rounded-3xl bg-surface p-5 ring-1 ring-line"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-mint-ink">
            <CheckIcon />
          </span>
          <h3 className="mt-3 font-display text-lg font-bold">{layer.title}</h3>
          <p className="mt-1.5 text-sm text-muted">{layer.body}</p>
        </li>
      ))}
    </ol>
  );
}
