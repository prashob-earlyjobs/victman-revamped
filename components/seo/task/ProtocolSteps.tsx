function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

export function ProtocolSteps({ steps }: { steps: string[] }) {
  if (steps.length === 0) return null;

  return (
    <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
      {steps.map((s, i) => (
        <li key={`${i}-${s}`} className="flex items-center gap-2">
          <span className="rounded-full bg-lilac px-4 py-2 text-sm font-semibold text-lilac-ink">
            {capitalise(s)}
          </span>
          {i < steps.length - 1 ? (
            <span className="text-sm text-muted" aria-hidden="true">
              ›
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
