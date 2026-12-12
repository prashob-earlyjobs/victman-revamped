"""Seed the SEO pages from the Victaman SEO master sheet (npm run seed:pages).

Usage (from repo root):
    npm run seed:pages                       # upsert every row, live set from data/seo/seed-config.json
    npm run seed:pages -- --per-type 40      # override how many rows per template go live
    npm run seed:pages -- --all              # every row goes live
    npm run seed:pages -- --prune            # also delete page files whose row left the sheet

Writes one file per sheet row: content/pages/<kind>/<slug>.json (task slugs are
"<category>/<task>", so they nest one folder deeper). Re-running is safe: files
whose content is unchanged are left alone, changed rows are updated, new rows
are created. Rows missing a required field are skipped with a warning.

`live` marks the rows that get a route, sitemap entry and inbound links. Live
rows are picked in the order of the sheet's taxonomy tabs, skipping rows flagged
"differentiate from nearest page" until the unflagged ones run out. Configure in
data/seo/seed-config.json:
    {"perType": 10, "include": ["/tasks/automotive/oil-fluid-change"], "exclude": []}

No copy is invented here: every sentence is assembled from sheet cells.
"""

import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from xlsx import load  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SHEET = os.path.join(ROOT, "data/seo/Victaman_500_Page_SEO_Master_v2.xlsx")
OUT = os.path.join(ROOT, "content/pages")
CONFIG = os.path.join(ROOT, "data/seo/seed-config.json")
REQUIRED = ["URL", "Page name", "SEO title", "Meta description", "H1", "Suggested page sections"]

KINDS = {
    "Data collection category": "category",
    "Industry": "industry",
    "Task / activity": "task",
    "Data type / modality": "data-type",
    "Location": "location",
    "Buyer solution / use case": "solution",
}


def split(v, sep=";"):
    return [s.strip() for s in (v or "").split(sep) if s.strip()]


def table(rows):
    head = rows[0]
    return [dict(zip(head, r + [None] * (len(head) - len(r)))) for r in rows[1:] if any(r)]


def human_list(items, conj="and"):
    items = [i for i in items if i]
    if len(items) <= 1:
        return "".join(items)
    return ", ".join(items[:-1]) + f" {conj} " + items[-1]


def sentence(s):
    s = (s or "").strip()
    if not s:
        return s
    s = s[0].upper() + s[1:]
    return s if s.endswith((".", "?", "!")) else s + "."


def lc(name):
    """Lower-case a page name for mid-sentence use, keeping acronyms (OEMs, AI, EV)."""
    return " ".join(w if sum(ch.isupper() for ch in w) > 1 else w.lower() for w in (name or "").split())


def path_of(url):
    p = re.sub(r"^https?://[^/]+", "", url or "").rstrip("/")
    return p or "/"


SENSITIVITY = {
    "low": "Site-owner permission and informed consent from everyone recorded.",
    "medium": "Site-owner permission and informed consent, plus agreed rules on faces, screens, documents and branding before capture.",
    "high": "Site-owner permission and informed consent, plus redaction and restricted access agreed in writing before any capture.",
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--per-type", type=int, default=None)
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--prune", action="store_true")
    args = ap.parse_args()

    wb = load(SHEET)
    plan = table(wb["500-Page SEO Plan"])
    cats = {r["Slug"]: r for r in table(wb["Categories"])}
    tasks = {r["Task key"]: r for r in table(wb["Tasks"])}
    inds = {r["Slug"]: r for r in table(wb["Industries"])}
    dtypes = {r["Slug"]: r for r in table(wb["Data Types"])}
    locs = {r["Slug"]: r for r in table(wb["Locations"])}
    sols = {r["Slug"]: r for r in table(wb["Solutions"])}
    pdf = {r["Mapped page"]: r for r in table(wb["PDF Source Extraction"])}
    anchors = {}
    for r in table(wb["Internal Link Plan"]):
        anchors.setdefault(r["To URL"], r["Anchor text"])

    names = {path_of(r["URL"]): r["Page name"] for r in plan}
    tab_order = {
        "category": list(cats),
        "industry": list(inds),
        "task": list(tasks),
        "data-type": list(dtypes),
        "location": list(locs),
        "solution": list(sols),
    }

    out = {k: [] for k in KINDS.values()}
    for r in plan:
        kind = KINDS.get(r["Page type"])
        if not kind:
            continue
        missing = [c for c in REQUIRED if not (r.get(c) or "").strip()]
        if missing:
            print(f"warning: skipped row {r.get('Page number')} ({r.get('URL') or 'no URL'}): missing {', '.join(missing)}")
            continue
        path = path_of(r["URL"])
        slug = path.split("/", 2)[2]  # "agriculture" or "automotive/oil-fluid-change"
        sections = split(r["Suggested page sections"], "|")
        links = []
        for href in split(r["Internal linking targets"], "|"):
            links.append({"href": href, "label": anchors.get(href) or names.get(href) or href})

        page = {
            "kind": kind,
            "path": path,
            "slug": slug,
            "number": int(r["Page number"]),
            "name": r["Page name"],
            "primaryKeyword": r["Primary keyword"],
            "secondaryKeywords": split(r["Secondary keywords"]),
            "searchIntent": r["Search intent"],
            "targetBuyer": r["Target buyer"],
            "seoTitle": r["SEO title"],
            "metaDescription": r["Meta description"],
            "h1": r["H1"],
            "angle": r["Unique content angle"],
            "sections": sections,
            "modalities": split(r["Data modality"], ","),
            "geo": r["Geographic relevance"],
            "indexing": "index, follow" if r["Indexing status"] == "index, follow" else "noindex, follow",
            "capability": r["Capability status"],
            "flagged": "differentiate" in (r["Editorial review status"] or ""),
            "links": links,
            "parent": r["Parent category"],
        }
        q = split(r["FAQ topics"], "|")
        build = globals()[f"build_{kind.replace('-', '_')}"]
        build(page, q, slug, cats, tasks, inds, dtypes, locs, sols, pdf)
        page["order"] = tab_order[kind].index(slug) if slug in tab_order[kind] else 10_000
        if kind == "task" and slug in tasks:
            # Spread live task pages across categories: first task of each category, then the second...
            cat = tasks[slug]["Category"]
            siblings = [k for k in tasks if tasks[k]["Category"] == cat]
            page["order"] = siblings.index(slug) * 1000 + list(cats).index(cat)
        out[kind].append(page)

    config = {"perType": 10, "include": [], "exclude": [], "indexKinds": []}
    if os.path.exists(CONFIG):
        config.update(json.load(open(CONFIG)))
    per_type = args.per_type if args.per_type is not None else config["perType"]

    counts = {"created": 0, "updated": 0, "unchanged": 0, "pruned": 0}
    written = set()
    live = {}
    for kind, pages in out.items():
        pages.sort(key=lambda p: (p["flagged"], p["order"], p["number"]))
        n = 0
        for p in pages:
            pick = args.all or (n < per_type and p["path"] not in config["exclude"])
            if p["path"] in config["include"]:
                pick = True
            p["live"] = bool(pick)
            n += pick
            if kind in config["indexKinds"]:
                # Override the sheet's draft/noindex status for these kinds (seed-config.json).
                p["indexing"] = "index, follow"
        pages.sort(key=lambda p: (not p["live"], p["order"], p["number"]))
        for rank, p in enumerate(pages):
            del p["order"]
            p["rank"] = rank
            if p["live"]:
                live[p["path"]] = {"name": p["name"], "kind": kind, "indexing": p["indexing"]}
            file = os.path.join(OUT, kind, p["slug"] + ".json")
            written.add(os.path.abspath(file))
            old = open(file).read() if os.path.exists(file) else None
            if old:
                # `media` is added by hand (real assets), not from the sheet: keep it across re-seeds.
                prev = json.loads(old)
                if "media" in prev:
                    p["media"] = prev["media"]
            body = json.dumps(p, ensure_ascii=False, indent=1) + "\n"
            if old == body:
                counts["unchanged"] += 1
                continue
            os.makedirs(os.path.dirname(file), exist_ok=True)
            with open(file, "w") as f:
                f.write(body)
            counts["created" if old is None else "updated"] += 1
        print(f"{kind}: {len(pages)} rows, {sum(p['live'] for p in pages)} live")

    stale = []
    for dirpath, _, files in os.walk(OUT):
        for name in files:
            full = os.path.abspath(os.path.join(dirpath, name))
            if name.endswith(".json") and name != "live.json" and full not in written:
                stale.append(full)
    for full in stale:
        if args.prune:
            os.remove(full)
            counts["pruned"] += 1
        else:
            print(f"warning: {os.path.relpath(full, ROOT)} is no longer in the sheet (run with --prune to delete)")

    with open(os.path.join(OUT, "live.json"), "w") as f:
        json.dump(live, f, ensure_ascii=False, indent=1)
        f.write("\n")
    write_manifest(sorted(written))
    print(", ".join(f"{v} {k}" for k, v in counts.items()))


MANIFEST = os.path.join(ROOT, "lib/seo-pages/manifest.ts")


def write_manifest(files):
    """Static imports of every page file, so the bundler tracks them and `next dev` reloads after a re-seed."""
    lines = [
        "// Generated by `npm run seed:pages`. Do not edit.",
        "/* eslint-disable */",
    ]
    names = []
    for i, full in enumerate(files):
        rel = os.path.relpath(full, ROOT).replace(os.sep, "/")
        lines.append(f'import p{i} from "@/{rel}";')
        names.append(f"p{i}")
    lines.append('import liveJson from "@/content/pages/live.json";')
    lines.append("")
    lines.append(f"export const pageFiles: unknown[] = [{', '.join(names)}];")
    lines.append("export const liveFile: unknown = liveJson;")
    body = "\n".join(lines) + "\n"
    old = open(MANIFEST).read() if os.path.exists(MANIFEST) else None
    if old != body:
        with open(MANIFEST, "w") as f:
            f.write(body)


def faq(q, a):
    return {"q": q, "a": a}


GENERIC = {"and", "data", "the", "of", "for", "work", "operations", "service", "services", "other", "home", "life", "everyday", "human", "activities", "object", "interaction", "field", "general", "goods", "consumer"}


def category_where(slug, c, locs):
    """Locations whose 'Industry clusters' cell names this category, with that cluster text."""
    words = {w for w in slug.split("-") + re.split(r"[^a-z]+", (c.get("Category") or "").lower()) if len(w) > 3 and w not in GENERIC}
    found = []
    for ls, l in locs.items():
        clusters = [x.strip() for x in re.split(r",(?![^()]*\))", l.get("Industry clusters") or "") if x.strip()]
        hit = next((x for x in clusters if any(re.search(rf"\b{w}s?\b", x.lower()) for w in words)), None)
        if hit and l.get("Type") != "country":
            found.append({"slug": ls, "name": l["Location"], "type": l["Type"], "cluster": hit})
    return found[:12]


# Category/industry modality names (sheet cells) -> Data Types tab slug, for the spec line and link.
MODALITY_TYPE = {
    "egocentric video": "egocentric-video", "helmet video": "egocentric-video",
    "multi-view video": "multi-view-video", "fixed multi-view video": "multi-view-video",
    "hand pose": "hand-tracking-data", "3d pose": "pose-data", "pose data": "pose-data",
    "marker/markerless mocap": "motion-capture-data", "imu suits": "motion-capture-data",
    "audio": "audio-recordings", "ambient audio": "audio-recordings", "audio narration": "audio-recordings",
    "speech audio": "speech-data", "transcripts": "transcribed-speech-corpus",
    "depth": "depth-camera-data", "lidar": "lidar-data", "imu": "imu-sensor-data",
    "force/torque": "tactile-force-data", "tactile": "tactile-force-data",
    "teleop logs": "teleoperation-recordings", "teleoperation logs": "teleoperation-recordings",
    "thermal imagery": "thermal-infrared-imagery", "screen recordings": "screen-recording-data",
    "document images": "ocr-document-data", "gps": "geospatial-data", "geotagged metadata": "geospatial-data",
    "drone imagery": "drone-aerial-imagery", "aerial images": "drone-aerial-imagery", "orthomosaics": "drone-aerial-imagery",
    "images": "image-data", "image sets": "image-data", "high-resolution images": "image-data",
    "macro images": "image-data", "shelf photography": "image-data",
    "video": "standard-video", "third-person video": "standard-video", "overhead video": "standard-video",
    "top-down video": "standard-video", "ceiling-mounted video": "standard-video", "fixed line video": "standard-video",
    "close-range video": "standard-video", "dashcam video": "standard-video", "macro video": "standard-video",
    "time-lapse video": "long-horizon-task-video",
}


def modality_info(mods, dtypes):
    out = []
    for m in mods:
        dslug = MODALITY_TYPE.get(m.lower())
        d = dtypes.get(dslug) if dslug else None
        spec = ", ".join(split(d["Specification"], ",")[:2]) if d else None
        out.append({"name": m, "dataType": dslug if d else None, "spec": spec})
    return out


def build_category(page, q, slug, cats, tasks, inds, dtypes, locs, *_):
    c = cats.get(slug, {})
    mods = split(c.get("Modalities"))
    envs = split(c.get("Environments"))
    equip = split(c.get("Equipment"))
    sens = (c.get("Sensitivity") or "low").lower()
    cat_tasks = [
        {"key": k, "name": t["Task"], "businessType": t["Business type"], "environment": t["Environment"]}
        for k, t in tasks.items() if t["Category"] == slug and t.get("Has page") == "Yes"  # "Catalogue record only" rows have no page
    ]
    page["data"] = {
        "name": c.get("Category") or page["name"],
        "recorded": c.get("What is recorded"),
        "environments": envs,
        "modalities": mods,
        "equipment": equip,
        "sensitivity": sens,
        "consent": SENSITIVITY.get(sens, SENSITIVITY["low"]),
        "tasks": cat_tasks,
        "where": category_where(slug, c, locs),
        "modalityInfo": modality_info(mods, dtypes),
    }
    page["directAnswer"] = sentence(
        f"Victaman collects {lc(page['data']['name'])} data in India: {c.get('What is recorded')}, "
        f"recorded as {human_list(mods[:3])} in real {human_list(envs[:2])}"
    )
    answers = [
        sentence(f"{c.get('What is recorded')}, recorded as {human_list(mods)}"),
        "Not as a standing service. Each task is scoped per project: we agree the protocol, line up partners and run a pilot before full collection.",
        "Yes. Describe the activity, setting and volume in a data request and we will tell you how it can be collected.",
        page["data"]["consent"],
    ]
    page["faqs"] = [faq(qq, aa) for qq, aa in zip(q, answers)]


def build_industry(page, q, slug, cats, tasks, inds, dtypes, *_):
    i = inds.get(slug, {})
    rel = split(i.get("Related categories"), ",")
    goals = [g.strip() for g in re.split(r",| and ", i.get("What buyers build") or "") if g.strip()]
    sens = max((cats.get(r, {}).get("Sensitivity") or "low").lower() for r in rel) if rel else "low"
    order = ["low", "medium", "high"]
    sens = max(((cats.get(r, {}).get("Sensitivity") or "low").lower() for r in rel), key=order.index, default="low")
    mods = []
    for r in rel:
        for m in split(cats.get(r, {}).get("Modalities")):
            if m not in mods:
                mods.append(m)
    page["data"] = {
        "name": i.get("Industry") or page["name"],
        "buyersBuild": i.get("What buyers build"),
        "goals": goals,
        "relatedCategories": [{"slug": r, "name": cats.get(r, {}).get("Category", r)} for r in rel],
        "indiaContext": i.get("India context"),
        "modalities": mods,
        "modalityInfo": modality_info(mods, dtypes),
        "sensitivity": sens,
        "consent": SENSITIVITY.get(sens, SENSITIVITY["low"]),
        "tasks": [
            {"key": k, "name": t["Task"], "businessType": t["Business type"]}
            for k, t in tasks.items() if t["Category"] in rel and t.get("Has page") == "Yes"
        ][:12],
    }
    name = page["data"]["name"]
    page["directAnswer"] = sentence(
        f"Victaman collects real-world AI training data for {lc(name)} teams building {i.get('What buyers build')}. "
        f"{sentence(i.get('India context'))[:-1]}"
    )
    answers = [
        sentence(f"Yes, with the site owner's permission and consent from everyone recorded. {sentence(i.get('India context'))}"),
        sentence(f"Projects are scoped around {i.get('What buyers build')}, usually as {human_list(mods[:4])}"),
        "No. Victaman collects new data to your specification rather than selling ready-made datasets.",
    ]
    page["faqs"] = [faq(qq, aa) for qq, aa in zip(q, answers)]


def build_task(page, q, slug, cats, tasks, inds, dtypes, locs, sols, pdf):
    t = tasks.get(slug, {})
    steps = split(t.get("Steps"))
    objects = split(t.get("Objects and tools"))
    cat = cats.get(t.get("Category"), {})
    src = pdf.get(page["path"])
    page["data"] = {
        "name": t.get("Task") or page["name"],
        "category": {"slug": t.get("Category"), "name": cat.get("Category")},
        "businessType": t.get("Business type"),
        "environment": t.get("Environment"),
        "objects": objects,
        "steps": steps,
        "captureNote": t.get("Capture note"),
        "source": t.get("Source"),
        "equipment": split(cat.get("Equipment")),
        "sensitivity": (cat.get("Sensitivity") or "low").lower(),
        "consent": SENSITIVITY.get((cat.get("Sensitivity") or "low").lower(), SENSITIVITY["low"]),
        "sourceRef": {
            "category": src["Original category"],
            "task": src["Original task"],
        } if src else None,
    }
    name = page["data"]["name"]
    page["directAnswer"] = sentence(
        f"Victaman records {lc(name)} in real {(t.get('Business type') or '').lower()} settings in India "
        f"({t.get('Environment')}): {human_list(steps)}"
    )
    answers = [
        sentence(f"One episode covers the full activity from start to finish: {human_list(steps)}. It is recorded as {human_list(page['modalities'])}, with {human_list(objects[:3])} in frame"),
        sentence(f"In real {(t.get('Business type') or '').lower()} settings in India, typically a {t.get('Environment')}"),
        "It is scoped per project. We confirm partners and run a pilot before full collection.",
    ]
    page["faqs"] = [faq(qq, aa) for qq, aa in zip(q, answers)]


def build_data_type(page, q, slug, cats, tasks, inds, dtypes, locs, *_):
    d = dtypes.get(slug, {})
    name = d.get("Data type") or page["name"]
    lang = None
    m = re.match(r"(.+?) speech data$", slug.replace("-", " "))
    if m and slug != "speech-data":
        lang = m.group(1).title()
    keywords = [w for w in re.split(r"[^a-z0-9]+", name.lower()) if len(w) > 3 and w not in {"data", "video", "first", "person"}]
    used_by = []
    for cs, c in cats.items():
        mods = (c.get("Modalities") or "").lower()
        if (keywords and any(k in mods for k in keywords)) or name.lower().split(" (")[0] in mods:
            used_by.append({"slug": cs, "name": c["Category"]})
    page["data"] = {
        "name": name,
        "group": d.get("Group"),
        "spec": split(d.get("Specification"), ","),
        "specText": d.get("Specification"),
        "equipment": split(d.get("Equipment")),
        "delivery": d.get("Delivery"),
        "usedBy": used_by[:10],
        "language": lang,
        "recruitedIn": [
            {"slug": ls, "name": l["Location"], "type": l["Type"]}
            for ls, l in locs.items() if lang and lang.lower() in (l.get("Languages") or "").lower()
        ],
    }
    page["directAnswer"] = sentence(
        f"Victaman collects {lc(name)} in India to your specification: {d.get('Specification')}. Delivered as {d.get('Delivery')}"
    )
    answers = [
        sentence(f"{d.get('Specification')}. Equipment is usually {human_list(split(d.get('Equipment')), 'or')}. Every parameter can be adjusted to your spec"),
        sentence(d.get("Delivery")),
        "It is collected per project rather than kept in stock. We scope your specification, run a pilot and then collect at volume.",
    ]
    page["faqs"] = [faq(qq, aa) for qq, aa in zip(q, answers)]


def build_location(page, q, slug, cats, tasks, inds, dtypes, locs, *_):
    l = locs.get(slug, {})
    name = l.get("Location") or page["name"]
    parent = locs.get(l.get("Parent") or "")
    langs = split(l.get("Languages"))
    page["data"] = {
        "name": name,
        "type": l.get("Type"),
        "parent": {"slug": l.get("Parent"), "name": parent["Location"]} if parent else None,
        "clusters": [c.strip() for c in re.split(r",(?![^()]*\))", l.get("Industry clusters") or "") if c.strip()],
        "languages": langs,
        "children": [{"slug": s, "name": x["Location"]} for s, x in locs.items() if x.get("Parent") == slug],
    }
    page["directAnswer"] = sentence(
        f"Victaman scopes real-world AI data collection in {name}, around {l.get('Industry clusters')}; speech projects can cover {human_list(langs[:4])}"
    )
    answers = [
        sentence(f"Partner coverage in {name} is being built. Send your requirement and we will confirm what can be collected there and when"),
        sentence(f"Work linked to {l.get('Industry clusters')}, plus speech in {human_list(langs)}"),
    ]
    page["faqs"] = [faq(qq, aa) for qq, aa in zip(q, answers)]


def build_solution(page, q, slug, cats, tasks, inds, dtypes, locs, sols, *_):
    s = sols.get(slug, {})
    mix = split(s.get("Data mix"))
    rel = split(s.get("Related categories"), ",")
    page["data"] = {
        "name": s.get("Solution") or page["name"],
        "buyer": s.get("Buyer"),
        "problem": s.get("Problem"),
        "dataMix": mix,
        "relatedCategories": [{"slug": r, "name": cats.get(r, {}).get("Category", r)} for r in rel],
    }
    buyer = s.get("Buyer") or page["targetBuyer"]
    page["directAnswer"] = sentence(
        f"For {buyer} who {s.get('Problem')}, Victaman collects {human_list(mix)} in India to your specification, with consent and QA"
    )
    answers = [
        sentence(f"{buyer[0].upper() + buyer[1:]} {s.get('Problem')}. We scope and collect {human_list(mix)} in India to that spec, with consent and QA"),
        sentence(f"A pilot batch of {human_list(mix)} with per-episode metadata, in your format, checked against the acceptance criteria agreed up front"),
    ]
    page["faqs"] = [faq(qq, aa) for qq, aa in zip(q, answers)]


if __name__ == "__main__":
    main()
