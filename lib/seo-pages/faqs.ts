import type { SeoFaq, SeoPage } from "./index";

/** "a, b and c" — empty input yields "". */
function humanList(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0]!;
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function sentence(text: string): string {
  const t = text.trim();
  if (!t) return "";
  return /[.!?]$/.test(t) ? t : `${t}.`;
}

function push(out: SeoFaq[], q: string, a: string) {
  const answer = a.trim();
  if (!answer) return;
  out.push({ q, a: answer });
}

function fallbacks(nameLc: string): SeoFaq[] {
  return [
    {
      q: `How do I request ${nameLc} data?`,
      a: "Use the Request Data Collection form to share the modality, volume, languages or environments and delivery format. We reply with a scoped plan and a pilot.",
    },
    {
      q: "Can I join as a collection partner?",
      a: "Yes. Field teams, colleges, NGOs and individuals across India can join paid collection projects through the Collection Partner form.",
    },
    {
      q: "Do you sell ready-made datasets?",
      a: "No. Victaman collects new data to your specification rather than selling ready-made datasets.",
    },
  ];
}

function candidates(page: SeoPage): SeoFaq[] {
  const nameLc = page.data.name.toLowerCase();
  const out: SeoFaq[] = [];

  switch (page.kind) {
    case "category": {
      const d = page.data;
      if (d.tasks.length) {
        const names = d.tasks.map((t) => t.name);
        const shown = names.slice(0, 6);
        const list = humanList(shown) + (names.length > 6 ? " and more" : "");
        push(out, `Which tasks are included in ${nameLc}?`, sentence(`This category covers ${list}`));
      }
      if (d.environments.length) {
        push(out, `Where is ${nameLc} recorded?`, sentence(`Recording happens in ${humanList(d.environments)}`));
      }
      if (d.equipment.length) {
        push(out, `What equipment is used for ${nameLc}?`, sentence(`Typical equipment includes ${humanList(d.equipment)}`));
      }
      if (d.modalities.length) {
        push(out, `Which data formats does ${nameLc} use?`, sentence(`Projects use ${humanList(d.modalities)}`));
      }
      if (d.consent.trim()) {
        push(out, `What consent is needed for ${nameLc}?`, sentence(d.consent));
      }
      if (d.where.length) {
        push(
          out,
          `Where in India is ${nameLc} collected?`,
          sentence(`Collection is concentrated in ${humanList(d.where.map((w) => w.name))}`),
        );
      } else if (page.geo.trim()) {
        push(out, `Where in India is ${nameLc} collected?`, sentence(page.geo));
      }
      break;
    }
    case "industry": {
      const d = page.data;
      if (d.buyersBuild.trim()) {
        push(out, `What do ${nameLc} teams build with this data?`, sentence(`Teams build ${d.buyersBuild}`));
      }
      if (d.tasks.length) {
        const names = d.tasks.map((t) => t.name);
        const shown = names.slice(0, 6);
        const list = humanList(shown) + (names.length > 6 ? " and more" : "");
        push(out, `Which tasks can be scoped for ${nameLc}?`, sentence(`Scoped tasks include ${list}`));
      }
      if (d.modalities.length) {
        push(out, `Which data modalities suit ${nameLc}?`, sentence(`Relevant modalities include ${humanList(d.modalities)}`));
      }
      if (d.consent.trim()) {
        push(out, `What permissions apply for ${nameLc} projects?`, sentence(d.consent));
      }
      if (d.indiaContext.trim()) {
        push(out, `What is the India context for ${nameLc}?`, sentence(`In India, ${d.indiaContext}`));
      }
      if (d.relatedCategories.length) {
        push(
          out,
          `Which related categories connect to ${nameLc}?`,
          sentence(`Related categories include ${humanList(d.relatedCategories.map((c) => c.name.toLowerCase()))}`),
        );
      }
      break;
    }
    case "task": {
      const d = page.data;
      if (d.objects.length) {
        push(out, `What is in frame for ${nameLc}?`, sentence(`In frame you typically see ${humanList(d.objects)}`));
      }
      if (d.steps.length) {
        push(out, `What steps are recorded in ${nameLc}?`, sentence(`Recorded steps are ${humanList(d.steps)}`));
      }
      if (d.equipment.length) {
        push(out, `What equipment is used for ${nameLc}?`, sentence(`Typical equipment includes ${humanList(d.equipment)}`));
      }
      if (d.businessType.trim() && d.environment.trim()) {
        push(
          out,
          `Where is ${nameLc} recorded?`,
          sentence(`It is recorded in ${d.environment} for ${d.businessType.toLowerCase()} work`),
        );
      }
      if (d.consent.trim()) {
        push(out, `What consent is needed for ${nameLc}?`, sentence(d.consent));
      }
      if (d.category.name.trim()) {
        push(
          out,
          `Which category does ${nameLc} belong to?`,
          sentence(`It belongs to ${d.category.name.toLowerCase()}`),
        );
      }
      break;
    }
    case "data-type": {
      const d = page.data;
      const spec =
        d.spec.length > 0 ? humanList(d.spec) : d.specText.trim();
      if (spec) {
        push(out, `What is the specification for ${nameLc}?`, sentence(spec));
      }
      if (d.delivery.trim()) {
        push(out, `How is ${nameLc} delivered?`, sentence(d.delivery));
      }
      if (d.equipment.length) {
        push(
          out,
          `What recording equipment is used for ${nameLc}?`,
          sentence(`Recording usually uses ${humanList(d.equipment)}`),
        );
      }
      if (d.usedBy.length) {
        push(
          out,
          `Which categories use ${nameLc}?`,
          sentence(`Commonly used by ${humanList(d.usedBy.map((u) => u.name.toLowerCase()))}`),
        );
      }
      if (d.language?.trim()) {
        push(out, `What language coverage does ${nameLc} include?`, sentence(`Language coverage includes ${d.language}`));
      }
      if (d.recruitedIn.length) {
        push(
          out,
          `Where are speakers recruited for ${nameLc}?`,
          sentence(`Speakers are recruited in ${humanList(d.recruitedIn.map((r) => r.name))}`),
        );
      }
      break;
    }
    case "location": {
      const d = page.data;
      const place = d.name;
      if (d.clusters.length) {
        push(out, `What can be collected in ${place}?`, sentence(`Collection can cover ${humanList(d.clusters)}`));
      }
      if (d.languages.length) {
        push(
          out,
          `Which speech languages are available in ${place}?`,
          sentence(`Speech projects can cover ${humanList(d.languages)}`),
        );
      }
      if (d.children.length) {
        push(
          out,
          `Which places within ${place} can be scoped?`,
          sentence(`Places within this location include ${humanList(d.children.map((c) => c.name))}`),
        );
      }
      if (d.parent?.name.trim()) {
        push(out, `What is the parent region for ${place}?`, sentence(`It sits under ${d.parent.name}`));
      }
      break;
    }
    case "solution": {
      const d = page.data;
      if (d.buyer.trim()) {
        push(out, `Who is ${nameLc} for?`, sentence(`It is for ${d.buyer}`));
      }
      if (d.problem.trim()) {
        push(out, `What problem does ${nameLc} solve?`, sentence(`${d.buyer.trim() || "Buyers"} ${d.problem}`));
      }
      if (d.dataMix.length) {
        push(out, `What data mix does ${nameLc} recommend?`, sentence(`The recommended mix is ${humanList(d.dataMix)}`));
      }
      if (d.relatedCategories.length) {
        push(
          out,
          `Which related categories support ${nameLc}?`,
          sentence(`Related categories include ${humanList(d.relatedCategories.map((c) => c.name.toLowerCase()))}`),
        );
      }
      break;
    }
  }

  for (const f of fallbacks(page.kind === "location" ? page.data.name : nameLc)) push(out, f.q, f.a);
  return out;
}

/** Sheet FAQs first; append generated ones until there are at least 6. */
export function topUpFaqs(page: SeoPage): SeoFaq[] {
  if (page.faqs.length >= 6) return page.faqs;

  const faqs = page.faqs.slice();
  const seen = new Set(faqs.map((f) => f.q.toLowerCase()));

  for (const cand of candidates(page)) {
    if (faqs.length >= 6) break;
    if (!cand.a.trim()) continue;
    const key = cand.q.toLowerCase();
    if (seen.has(key)) continue;
    faqs.push(cand);
    seen.add(key);
  }

  return faqs;
}
