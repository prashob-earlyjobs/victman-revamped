"""Build data/seo/release-schedule.json for the SEO drip release.

Usage (from repo root):
    npm run release:schedule
    python3 -I scripts/seo/build_release_schedule.py

Reads content/pages/live.json and the per-page JSON under content/pages/<kind>/
(matching each file's "path" field) to decide media-first ordering. Existing
dates are kept; dropped live paths are removed; new paths fill from
max(start, today IST) at perDay per calendar day.
"""

from __future__ import annotations

import json
import os
from datetime import date, datetime, timedelta, timezone
from typing import Any

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LIVE = os.path.join(ROOT, "content/pages/live.json")
PAGES = os.path.join(ROOT, "content/pages")
OUT = os.path.join(ROOT, "data/seo/release-schedule.json")

PER_DAY = 20
START = "2026-12-10"
TIMEZONE = "Asia/Kolkata"
IST = timezone(timedelta(hours=5, minutes=30))

# Round-robin kind order for new path assignment.
KIND_ORDER = (
    "category",
    "industry",
    "solution",
    "data-type",
    "task",
    "location",
)


def today_ist() -> date:
    return datetime.now(IST).date()


def parse_ymd(s: str) -> date:
    y, m, d = (int(x) for x in s.split("-"))
    return date(y, m, d)


def format_ymd(d: date) -> str:
    return d.isoformat()


def load_live() -> dict[str, dict[str, Any]]:
    with open(LIVE, encoding="utf-8") as f:
        data = json.load(f)
    if not isinstance(data, dict):
        raise SystemExit(f"expected object in {LIVE}")
    return data


def index_page_files_by_path(kind: str) -> dict[str, dict[str, Any]]:
    """Walk content/pages/<kind>/ and map JSON path field -> page object."""
    base = os.path.join(PAGES, kind)
    out: dict[str, dict[str, Any]] = {}
    if not os.path.isdir(base):
        return out
    for dirpath, _dirnames, filenames in os.walk(base):
        for name in filenames:
            if not name.endswith(".json"):
                continue
            fp = os.path.join(dirpath, name)
            try:
                with open(fp, encoding="utf-8") as f:
                    page = json.load(f)
            except (OSError, json.JSONDecodeError):
                continue
            if not isinstance(page, dict):
                continue
            path = page.get("path")
            if isinstance(path, str) and path:
                out[path] = page
    return out


def has_media(page: dict[str, Any] | None) -> bool:
    return bool(page) and "media" in page


def load_or_default_schedule() -> dict[str, Any]:
    if not os.path.isfile(OUT):
        return {
            "perDay": PER_DAY,
            "start": START,
            "timezone": TIMEZONE,
            "dates": {},
        }
    with open(OUT, encoding="utf-8") as f:
        data = json.load(f)
    if not isinstance(data, dict):
        raise SystemExit(f"expected object in {OUT}")
    data.setdefault("perDay", PER_DAY)
    data.setdefault("start", START)
    data.setdefault("timezone", TIMEZONE)
    dates = data.get("dates")
    if not isinstance(dates, dict):
        dates = {}
    data["dates"] = {str(k): str(v) for k, v in dates.items()}
    return data


def order_new_paths(
    live: dict[str, dict[str, Any]],
    pages_by_path: dict[str, dict[str, Any]],
    new_paths: list[str],
) -> list[str]:
    """Media first, then the rest; within each group, round-robin by kind."""
    new_set = set(new_paths)
    with_media: dict[str, list[str]] = {k: [] for k in KIND_ORDER}
    without: dict[str, list[str]] = {k: [] for k in KIND_ORDER}

    # Preserve live.json insertion order inside each kind.
    for path, meta in live.items():
        if path not in new_set:
            continue
        kind = meta.get("kind")
        if kind not in with_media:
            # Unknown kind: append after known kinds, media-first still.
            kind = "_other"
            with_media.setdefault(kind, [])
            without.setdefault(kind, [])
        page = pages_by_path.get(path)
        if has_media(page):
            with_media[kind].append(path)
        else:
            without[kind].append(path)

    kind_order = list(KIND_ORDER) + [
        k for k in with_media if k not in KIND_ORDER
    ]

    def rr(groups: dict[str, list[str]]) -> list[str]:
        queues = {k: list(groups.get(k, [])) for k in kind_order}
        ordered: list[str] = []
        while True:
            progressed = False
            for kind in kind_order:
                q = queues[kind]
                if q:
                    ordered.append(q.pop(0))
                    progressed = True
            if not progressed:
                break
        return ordered

    return rr(with_media) + rr(without)


def next_open_day(day_counts: dict[str, int], start: date, per_day: int) -> date:
    d = start
    while day_counts.get(format_ymd(d), 0) >= per_day:
        d += timedelta(days=1)
    return d


def main() -> None:
    live = load_live()
    schedule = load_or_default_schedule()
    per_day = int(schedule.get("perDay") or PER_DAY)
    start_s = str(schedule.get("start") or START)
    start = parse_ymd(start_s)
    today = today_ist()
    fill_from = max(start, today)

    # Index page JSON by path for each kind that appears in live.
    pages_by_path: dict[str, dict[str, Any]] = {}
    kinds_seen = {meta.get("kind") for meta in live.values()}
    for kind in kinds_seen:
        if not isinstance(kind, str):
            continue
        pages_by_path.update(index_page_files_by_path(kind))

    existing: dict[str, str] = dict(schedule.get("dates") or {})
    # Keep only paths still in live; leave their dates unchanged.
    kept = {path: day for path, day in existing.items() if path in live}

    new_paths = [path for path in live if path not in kept]
    ordered_new = order_new_paths(live, pages_by_path, new_paths)

    day_counts: dict[str, int] = {}
    for day in kept.values():
        day_counts[day] = day_counts.get(day, 0) + 1

    cursor = fill_from
    for path in ordered_new:
        cursor = next_open_day(day_counts, cursor, per_day)
        day_s = format_ymd(cursor)
        kept[path] = day_s
        day_counts[day_s] = day_counts.get(day_s, 0) + 1

    # Stable output: by date, then path.
    sorted_paths = sorted(kept.keys(), key=lambda p: (kept[p], p))
    dates_out = {path: kept[path] for path in sorted_paths}

    out = {
        "perDay": per_day,
        "start": start_s,
        "timezone": str(schedule.get("timezone") or TIMEZONE),
        "dates": dates_out,
    }

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        json.dump(out, f, indent=1, ensure_ascii=False)
        f.write("\n")

    all_dates = list(dates_out.values())
    today_s = format_ymd(today)
    on_today = sum(1 for d in all_dates if d == today_s)
    first = min(all_dates) if all_dates else "-"
    last = max(all_dates) if all_dates else "-"
    print(
        f"release-schedule: {len(dates_out)} paths, "
        f"first={first}, last={last}, today({today_s})={on_today}"
    )


if __name__ == "__main__":
    main()
