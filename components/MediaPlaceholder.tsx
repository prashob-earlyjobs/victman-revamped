type MediaPlaceholderProps = {
  label: string;
  kind?: "video" | "photo";
  className?: string;
  /** Small tiles: hide icon + tag, show label only at text-[10px]. */
  compact?: boolean;
};

const stripeStyle = {
  backgroundImage:
    "repeating-linear-gradient(-45deg, transparent 0 8px, var(--color-line) 8px 9px)",
} as const;

function CameraIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

function FilmIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M7 4v16" />
      <path d="M17 4v16" />
      <path d="M2 12h20" />
      <path d="M2 8h5" />
      <path d="M2 16h5" />
      <path d="M17 8h5" />
      <path d="M17 16h5" />
    </svg>
  );
}

export function MediaPlaceholder({
  label,
  kind = "photo",
  className = "",
  compact = false,
}: MediaPlaceholderProps) {
  const tag = kind === "video" ? "Placeholder · Video" : "Placeholder · Photo";
  const Icon = kind === "video" ? FilmIcon : CameraIcon;

  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`relative flex h-full w-full flex-col items-center justify-center bg-sand p-3 text-center ${className}`}
      style={stripeStyle}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-dashed border-line"
      />
      {compact ? (
        <p className="relative z-[1] line-clamp-2 max-w-[90%] text-[10px] font-medium leading-snug text-ink">
          {label}
        </p>
      ) : (
        <div className="relative z-[1] flex max-w-[90%] flex-col items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-muted shadow-sm">
            <Icon className="h-4 w-4" />
          </span>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">{tag}</p>
          <p className="line-clamp-2 text-xs font-medium text-ink sm:text-sm">{label}</p>
        </div>
      )}
    </div>
  );
}

/** Shared sand + diagonal stripe backdrop (e.g. RequestForms with no photo). */
export const mediaPlaceholderStripeStyle = stripeStyle;
