const docs = ["datasheet", "collection protocol", "consent records", "QC report"];

const cardTints = ["bg-peach", "bg-mint", "bg-sky"] as const;
const iconTones = ["text-peach-strong", "text-mint-strong", "text-sky-strong"] as const;

function DataCard() {
  const tree = ["clips/", "audio/", "images/"];
  return (
    <article className={`flex flex-col rounded-3xl ${cardTints[0]} p-6`}>
      <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-surface ${iconTones[0]}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink">Data</h3>
      <p className="mt-1 text-sm text-muted">Organised folders ready to load.</p>
      <ul className="mt-5 space-y-2 font-mono text-xs text-ink" aria-hidden="true">
        {tree.map((name) => (
          <li key={name} className="flex items-center gap-2">
            <span className="text-muted">└</span>
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function ManifestCard() {
  const line =
    '{"id":"0142","task":"tailoring","city":"Jaipur","lang":"hi","duration_s":130,"consent":true}';
  return (
    <article className={`flex flex-col rounded-3xl ${cardTints[1]} p-6`}>
      <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-surface ${iconTones[1]}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
          <path d="M14 2v6h6" />
          <path d="M9 13h6" />
          <path d="M9 17h6" />
        </svg>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink">Manifest</h3>
      <p className="mt-1 text-sm text-muted">One JSONL row per clip.</p>
      <pre className="mt-5 whitespace-pre-wrap break-all rounded-xl bg-surface p-3 font-mono text-xs leading-relaxed text-ink">
        <code>{line}</code>
      </pre>
    </article>
  );
}

function DocumentationCard() {
  return (
    <article className={`flex flex-col rounded-3xl ${cardTints[2]} p-6`}>
      <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-surface ${iconTones[2]}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink">Documentation</h3>
      <p className="mt-1 text-sm text-muted">Everything you need to use the batch.</p>
      <ul className="mt-5 space-y-2">
        {docs.map((d) => (
          <li key={d} className="flex gap-2 text-sm text-ink">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function WhatYouReceive() {
  return (
    <section className="border-b border-line bg-paper py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-bold text-peach-ink">What you receive</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Ready to train the day a batch lands.
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <DataCard />
          <ManifestCard />
          <DocumentationCard />
        </div>
      </div>
    </section>
  );
}
