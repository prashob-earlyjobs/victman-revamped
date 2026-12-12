import Link from "next/link";
import { seoHref } from "@/lib/seo-pages";

function languageSpeechPath(language: string) {
  const base = language
    .replace(/\s+and more$/i, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
  return `/data-types/${base}-speech-data`;
}

const pillCls =
  "inline-flex max-w-full items-center rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line";

export function SpeechLanguages({
  languages,
  locationName,
}: {
  languages: string[];
  locationName: string;
}) {
  if (languages.length === 0) {
    return (
      <div className="rounded-3xl bg-sky p-6 ring-1 ring-line sm:p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          Speech
        </p>
        <p className="mt-3 text-ink">
          No languages listed for speech projects in {locationName} yet.
        </p>
      </div>
    );
  }

  if (languages.length === 1) {
    const language = languages[0]!;
    const href = seoHref(languageSpeechPath(language));
    return (
      <div className="rounded-3xl bg-sky p-6 ring-1 ring-line sm:p-8 md:flex md:items-center md:justify-between md:gap-8">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Speech in {locationName}
          </p>
          <h3 className="mt-3 font-display text-2xl font-bold text-ink">
            {language}
          </h3>
        </div>
        <div className="mt-5 shrink-0 md:mt-0">
          {href ? (
            <Link
              href={href}
              className="inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-ink/90 motion-reduce:transition-none"
            >
              {language} speech data →
            </Link>
          ) : (
            <span className={pillCls}>{language}</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-sky p-6 ring-1 ring-line sm:p-8">
      <p className="font-mono text-xs uppercase tracking-widest text-muted">
        Speech in {locationName}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {languages.map((language) => {
          const href = seoHref(languageSpeechPath(language));
          return (
            <li key={language} className="max-w-full">
              {href ? (
                <Link
                  href={href}
                  className={`${pillCls} transition-colors hover:bg-sky hover:ring-sky-strong/50 motion-reduce:transition-none`}
                >
                  {language}
                </Link>
              ) : (
                <span className={pillCls}>{language}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
