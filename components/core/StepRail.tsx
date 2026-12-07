export function StepRail({
  steps,
}: {
  steps: { title: string; body: string }[];
}) {
  return (
    <ol className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-6">
      {steps.map((step, i) => {
        const num = String(i + 1).padStart(2, "0");
        const last = i === steps.length - 1;
        return (
          <li key={step.title} className="relative flex min-w-0 flex-1 flex-col">
            <div className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6">
              <p className="font-mono text-2xl font-semibold text-peach-ink">{num}</p>
              <h3 className="mt-3 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </div>
            {!last ? (
              <span
                aria-hidden="true"
                className="absolute right-0 top-10 hidden h-px w-6 translate-x-full bg-line lg:block"
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
