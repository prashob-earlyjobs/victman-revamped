"use client";

import Link from "next/link";
import { useState } from "react";

type PreviewLocation = {
  name: string;
  languages: string[];
};

type HowStep = {
  title: string;
  body: string;
};

/**
 * Language ↔ location highlight
 * - Trigger: click a language chip in the Where panel.
 * - Change: location names that list that language get a mint highlight; others fade.
 * - Default: no language selected; every location name renders at normal weight/contrast.
 * - Clear: click the same chip again (or choose another to switch).
 */
export function IndiaDirectAnswer({
  answer,
  modalities,
  locationCount,
  languageCount,
  previewLocations,
  languageChips,
  howSteps,
}: {
  answer: string;
  modalities: string[];
  locationCount: number;
  languageCount: number;
  previewLocations: PreviewLocation[];
  languageChips: string[];
  howSteps: HowStep[];
}) {
  const [activeLanguage, setActiveLanguage] = useState<string | null>(null);

  function toggleLanguage(lang: string) {
    setActiveLanguage((prev) => (prev === lang ? null : lang));
  }

  return (
    <section className="border-b border-line bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-bold text-mint-ink">Direct answer</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Why India, and how Victaman runs it
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
          {answer}
        </p>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {/* What */}
          <div className="flex flex-col rounded-3xl border border-line bg-peach p-6 sm:p-7">
            <p className="text-sm font-bold uppercase tracking-wide text-peach-ink">
              What
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Modalities collected for AI training.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {modalities.map((name) => (
                <li
                  key={name}
                  className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>

          {/* Where */}
          <div className="flex flex-col rounded-3xl border border-line bg-mint p-6 sm:p-7">
            <p className="text-sm font-bold uppercase tracking-wide text-mint-ink">
              Where
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              <span className="font-semibold text-ink">{locationCount}</span>{" "}
              collection locations ·{" "}
              <span className="font-semibold text-ink">{languageCount}</span>{" "}
              languages in the plan
            </p>

            <ul
              className="mt-4 flex flex-wrap gap-1.5"
              aria-label="Filter locations by language"
            >
              {languageChips.map((lang) => {
                const selected = activeLanguage === lang;
                return (
                  <li key={lang}>
                    <button
                      type="button"
                      onClick={() => toggleLanguage(lang)}
                      aria-pressed={selected}
                      className={
                        selected
                          ? "rounded-full border border-mint-ink bg-ink px-2.5 py-1 text-xs font-medium text-paper"
                          : "rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink transition hover:border-mint-ink"
                      }
                    >
                      {lang}
                    </button>
                  </li>
                );
              })}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-2">
              {previewLocations.map((loc) => {
                const match =
                  activeLanguage !== null &&
                  loc.languages.includes(activeLanguage);
                const dimmed = activeLanguage !== null && !match;
                return (
                  <li
                    key={loc.name}
                    className={
                      match
                        ? "rounded-full bg-ink px-3 py-1.5 text-sm font-semibold text-paper"
                        : dimmed
                          ? "rounded-full border border-transparent px-3 py-1.5 text-sm text-muted/50"
                          : "rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink"
                    }
                  >
                    {loc.name}
                  </li>
                );
              })}
            </ul>

            <Link
              href="/locations"
              className="mt-5 inline-flex text-sm font-semibold text-mint-ink underline-offset-4 hover:underline"
            >
              See all locations →
            </Link>
          </div>

          {/* How */}
          <div className="flex flex-col rounded-3xl border border-line bg-sky p-6 sm:p-7">
            <p className="text-sm font-bold uppercase tracking-wide text-sky-ink">
              How
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Consent-first collection in four steps.
            </p>
            <ol className="mt-5 space-y-4">
              {howSteps.map((step, i) => (
                <li key={step.title} className="flex gap-3">
                  <span className="font-mono text-sm font-semibold text-sky-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{step.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
