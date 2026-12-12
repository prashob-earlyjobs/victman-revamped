export function GoalStack({ text }: { text?: string | null }) {
  if (!text?.trim()) return null;

  const sentence = text.endsWith(".") ? text : `${text}.`;

  return (
    <div className="rounded-3xl bg-peach ring-1 ring-line px-6 py-8 sm:px-10 sm:py-10">
      <p className="font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl max-w-4xl">
        Train models for {sentence}
      </p>
    </div>
  );
}
