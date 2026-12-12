import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { FooterCtas } from "./FooterCtas";
import { UseCaseGlobe } from "./UseCaseGlobe";
import { site } from "@/lib/site";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <circle cx="12" cy="12" r="12" />
      <path
        fill="#ffffff"
        transform="translate(5.6 5.2) scale(0.54)"
        d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z"
      />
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

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <circle cx="12" cy="12" r="12" />
      <path fill="#ffffff" d="M9.6 7.6v8.8l7-4.4z" />
    </svg>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-lg bg-white ring-1 ring-line hover:text-ink"
    >
      {children}
    </a>
  );
}

const dataTypeLinks = [
  { label: "Egocentric video", href: "/data-types/egocentric-video" },
  { label: "Speech in Indian languages", href: "/data-types/indian-language-speech" },
  { label: "Image data", href: "/data-types/image-data" },
  { label: "OCR and document data", href: "/data-types/ocr-document-data" },
  { label: "Robotics demonstrations", href: "/data-types/robot-demonstration-data" },
] as const;

const solutionLinks = [
  { label: "Robotics data collection", href: "/solutions/robotics-data-collection" },
  { label: "Humanoid robot training data", href: "/solutions/humanoid-robot-training-data" },
  { label: "Physical AI data", href: "/solutions/physical-ai-data-collection" },
  { label: "Foundation model developers", href: "/solutions/foundation-model-developers" },
  { label: "AI research labs", href: "/solutions/ai-research-labs" },
  { label: "Custom dataset collection", href: "/solutions/machine-learning-teams" },
] as const;

const exploreLinks = [
  { label: "Data collection categories", href: "/data-collection" },
  { label: "Tasks", href: "/tasks" },
  { label: "Industries", href: "/industries" },
  { label: "Locations", href: "/locations" },
  { label: "Why India", href: "/ai-data-collection-india" },
  { label: "FAQ", href: "/faq" },
] as const;

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "How it works", href: "/data-operations" },
  { label: "Quality assurance", href: "/quality-assurance" },
  { label: "Consent & privacy", href: "/data-security-privacy" },
  { label: "Become a partner", href: "/collection-partners" },
  { label: "Contact", href: "/request-data" },
] as const;

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Consent & Data Rights (DPDP)", href: "/consent-data-rights" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper text-muted">
      <div data-footer-ctas className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <FooterCtas />
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr_1fr]">
        <div>
          <Logo className="text-ink" />
          <p className="mt-4 text-sm leading-relaxed">
            Victaman collects real-world training data in India for AI and robotics teams: egocentric
            video, Indian-language speech and robot demos, captured with recorded consent and ready
            to train on.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-block text-sm hover:text-ink"
          >
            {site.email}
          </a>
          <div className="mt-4 flex items-center gap-2">
            <SocialLink href={site.social.linkedin} label="Victaman on LinkedIn">
              <LinkedInIcon />
            </SocialLink>
            <SocialLink href={site.social.facebook} label="Victaman on Facebook">
              <FacebookIcon />
            </SocialLink>
            <SocialLink href={site.social.instagram} label="Victaman on Instagram">
              <InstagramIcon />
            </SocialLink>
            <SocialLink href={site.social.youtube} label="Victaman on YouTube">
              <YouTubeIcon />
            </SocialLink>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">Data types</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {dataTypeLinks.map((l) => (
              <li key={l.href}>
                <Link className="hover:text-ink" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="font-semibold text-peach-ink hover:text-ink" href="/data-types">
                All data types →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">Solutions</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {solutionLinks.map((l) => (
              <li key={l.label}>
                <Link className="hover:text-ink" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="font-semibold text-peach-ink hover:text-ink" href="/solutions">
                All solutions →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {exploreLinks.map((l) => (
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
          <ul className="mt-4 space-y-2.5 text-sm">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link className="hover:text-ink" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs sm:px-6 md:flex-row md:items-center md:justify-between">
          <span>
            © {site.copyrightYear} {site.legalName}
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">CIN: {site.cin}</span>
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <Link key={l.href} className="hover:text-ink" href={l.href}>
                {l.label}
              </Link>
            ))}
            <a className="hover:text-ink" href="/sitemap.xml">
              Sitemap
            </a>
          </div>
        </div>
        <UseCaseGlobe />
      </div>
    </footer>
  );
}
