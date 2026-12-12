import Link from "next/link";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { nav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/80 text-ink backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Victaman home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {/* Same order as the form and hero buttons: Request Data Collection, then Collection Partner. */}
          <Link
            href={site.ctas.buyer.href}
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink hover:bg-accent-deep"
          >
            <span className="hidden sm:inline">{site.ctas.buyer.label}</span>
            <span className="sm:hidden">Request data</span>
          </Link>
          <Link
            href={site.ctas.partner.href}
            className="hidden rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-surface sm:inline-flex"
          >
            Collection Partner
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
