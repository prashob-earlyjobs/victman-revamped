const toneInk = {
  peach: "text-peach-ink",
  mint: "text-mint-ink",
  sky: "text-sky-ink",
  lilac: "text-lilac-ink",
  butter: "text-butter-ink",
} as const;

type Tone = keyof typeof toneInk;

export function SectionHead({
  eyebrow,
  title,
  sub,
  tone = "peach",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  tone?: Tone;
}) {
  return (
    <div>
      <p className={`text-sm font-bold ${toneInk[tone]}`}>{eyebrow}</p>
      <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        {title}
      </h2>
      {sub ? <p className="mt-3 max-w-2xl text-muted">{sub}</p> : null}
    </div>
  );
}
