import { logoSrc } from "@/lib/assets";

// Uses public/brand/logo.(svg|png) when present, otherwise a placeholder mark.
export function Logo({ className = "" }: { className?: string }) {
  const src = logoSrc();
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="h-8 w-auto" />
      ) : (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="var(--color-accent)" />
          <path d="M8 9l8 15 8-15" fill="none" stroke="#0b0b0c" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      <span className="text-lg">Victaman</span>
    </span>
  );
}
