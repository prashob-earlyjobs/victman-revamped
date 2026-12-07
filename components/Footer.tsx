import Link from "next/link";
import { Logo } from "./Logo";
import { UseCaseGlobe } from "./UseCaseGlobe";
import { modalities } from "@/lib/modalities";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";

const collectLinks = [
  { label: "Data collection", href: "/data-collection" },
  { label: "Data types", href: "/data-types" },
  { label: "Tasks", href: "/tasks" },
  { label: "Industries", href: "/industries" },
  { label: "Locations", href: "/locations" },
  { label: "Solutions", href: "/solutions" },
] as const;

const companyLinks = [
  { label: "About Victaman", href: "/about" },
  { label: "Operations", href: "/data-operations" },
  { label: "Quality", href: "/quality-assurance" },
  { label: "Consent & privacy", href: "/data-security-privacy" },
  { label: "FAQ", href: "/faq" },
  { label: "Become a partner", href: "/collection-partners" },
  { label: "Request data", href: "/request-data" },
] as const;

const modalityPagePaths = new Set(pages.map((p) => p.path));

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.12.14 4.79 1.84 4.93 4.93.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.14 3.08-1.8 4.79-4.93 4.93-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.14-.14-4.79-1.86-4.93-4.93-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.36 4.07 4.02 2.37 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <h3 className="text-sm font-semibold text-ink">Collect</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {collectLinks.map((l) => (
              <li key={l.href}>
                <Link className="hover:text-ink" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">Company</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link className="hover:text-ink" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">What we collect</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {modalities.map((m) => {
              const href = `/${m.slug}`;
              return (
                <li key={m.slug}>
                  {modalityPagePaths.has(href) ? (
                    <Link className="hover:text-ink" href={href}>
                      {m.name}
                    </Link>
                  ) : (
                    <span>{m.name}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="md:text-right">
          <Logo className="text-ink" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed md:ml-auto">
            Any real-world data that trains AI, collected in India with consent.
          </p>
          <div className="mt-4 flex items-center gap-3 md:justify-end">
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Victaman on LinkedIn"
              className="text-muted transition-colors hover:text-ink"
            >
              <LinkedInIcon />
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Victaman on Instagram"
              className="text-muted transition-colors hover:text-ink"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs sm:flex-row sm:justify-between sm:px-6 md:py-5">
          <span>© {site.copyrightYear} {site.legalName}</span>
          <span>Bengaluru, India</span>
        </div>
        <UseCaseGlobe />
      </div>
    </footer>
  );
}
