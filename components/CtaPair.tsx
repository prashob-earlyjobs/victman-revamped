import { site } from "@/lib/site";

// Two audiences, two doors: AI buyers and people/organisations who collect.
// Links to the forms on /request-data and /collection-partners.
export function CtaPair() {
  return (
    <section data-page-cta className="border-t border-line bg-accent-tint py-20 text-ink">
      {/* This page has its own CTA section, so hide the footer's CTA cards (components/Footer.tsx). */}
      <style>{"[data-footer-ctas]{display:none}"}</style>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-balance text-center text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          What do you need to train on?
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="flex flex-col items-start rounded-3xl bg-peach p-8 sm:p-10">
            <p className="text-sm font-bold text-peach-ink">For AI teams</p>
            <h3 className="mt-3 text-3xl font-bold tracking-tight text-ink">Tell us the data you need.</h3>
            <p className="mb-8 mt-3 max-w-md text-muted">
              Share the modality, volume, languages or environments and delivery format. We reply with a scoped plan and a pilot.
            </p>
            <a
              href={site.ctas.buyer.href}
              className="mt-auto inline-block rounded-full bg-accent px-6 py-3 font-semibold text-ink hover:bg-accent-deep"
            >
              {site.ctas.buyer.label}
            </a>
          </div>
          <div className="flex flex-col items-start rounded-3xl bg-mint p-8 sm:p-10">
            <p className="text-sm font-bold text-mint-ink">For collectors</p>
            <h3 className="mt-3 text-3xl font-bold tracking-tight text-ink">Collect with us, get paid.</h3>
            <p className="mb-8 mt-3 max-w-md text-muted">
              Field teams, colleges, NGOs and individuals across India can join paid collection projects. Clear tasks, fair pay, informed consent.
            </p>
            <a
              href={site.ctas.partner.href}
              className="mt-auto inline-block rounded-full bg-ink px-6 py-3 font-semibold text-paper hover:bg-ink/90"
            >
              {site.ctas.partner.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
