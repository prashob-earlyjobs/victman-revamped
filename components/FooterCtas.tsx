"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const HIDDEN_PATHS = new Set(["/request-data", "/collection-partners"]);

export function FooterCtas() {
  const pathname = usePathname();
  if (HIDDEN_PATHS.has(pathname)) return null;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-3xl bg-accent-tint p-8 ring-1 ring-line">
        <p className="text-xs font-bold tracking-wider text-peach-ink">FOR AI TEAMS</p>
        <h3 className="mt-3 text-2xl font-bold text-ink">Need real-world training data?</h3>
        <p className="mt-2 text-muted">We scope, pilot and deliver from India.</p>
        <Link
          href={site.ctas.buyer.href}
          className="mt-6 inline-flex rounded-full bg-accent px-5 py-2.5 font-semibold text-ink hover:bg-accent-deep"
        >
          Request Data Collection →
        </Link>
      </div>
      <div className="rounded-3xl bg-white p-8 ring-1 ring-line">
        <p className="text-xs font-bold tracking-wider text-peach-ink">FOR PARTNERS IN INDIA</p>
        <h3 className="mt-3 text-2xl font-bold text-ink">Collect data with us in India</h3>
        <p className="mt-2 text-muted">Paid work from home, shop or workplace.</p>
        <Link
          href={site.ctas.partner.href}
          className="mt-6 inline-flex rounded-full bg-ink px-5 py-2.5 font-semibold text-paper"
        >
          Become a Collection Partner →
        </Link>
      </div>
    </div>
  );
}
