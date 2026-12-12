import Link from "next/link";

type Level = "low" | "medium" | "high";

function normalise(value: string): Level | null {
  const v = value.trim().toLowerCase();
  if (v === "low" || v === "medium" || v === "high") return v;
  return null;
}

const SAFEGUARDS: Record<Level, string> = {
  low: "None needed beyond permission and consent.",
  medium:
    "Rules on faces, screens, documents and branding are agreed before capture.",
  high: "Redaction and restricted access are agreed in writing before any capture.",
};

export function SensitivityMeter({
  sensitivity,
  consent,
  environments,
}: {
  sensitivity: string;
  consent: string;
  environments?: string[];
}) {
  const level = normalise(sensitivity);
  const siteOwnerText = environments?.[0]
    ? `Permission to record in ${environments[0]}.`
    : "Permission to record on the premises.";

  return (
    <div>
      <div className="rounded-3xl bg-surface ring-1 ring-line md:flex md:items-stretch">
        <div className="p-6 md:flex-1">
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
            Site owner
          </span>
          <p className="mt-1.5 text-sm text-ink">{siteOwnerText}</p>
        </div>

        <div className="border-t border-line p-6 md:flex-1 md:border-l md:border-t-0">
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
            People in frame
          </span>
          <p className="mt-1.5 text-sm text-ink">
            Informed consent before capture.
          </p>
        </div>

        <div className="border-t border-line p-6 md:flex-1 md:border-l md:border-t-0">
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
            Extra safeguards
          </span>
          <p className="mt-1.5 text-sm text-ink">
            {level ? SAFEGUARDS[level] : consent}
          </p>
        </div>
      </div>

      <div className="mt-4 md:text-right">
        <Link
          href="/consent-data-rights"
          className="inline-block text-sm font-semibold text-accent-deep hover:underline"
        >
          How we handle consent →
        </Link>
      </div>
    </div>
  );
}
