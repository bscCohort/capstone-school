#!/usr/bin/env python3
"""Build the calendar and the index of classes from data/<year>.toml.

Writes plain files under includes/ that the docs pull in with snippets:
  this-year.md        the small "This year" box
  totals-line.md      one sentence with the totals
  index-of-classes.md compact table for the PDF (no links)
  schedule-index.md   the same table with links, for the Schedule page
  holidays.md         holidays in the window, with sources
  units-table.md      one row per unit, with its sessions and dates
Fails if the number of sessions does not match the calendar.
"""
import datetime as dt
import sys
import tomllib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
year = sys.argv[1] if len(sys.argv) > 1 else "2027"
data = tomllib.loads((ROOT / "data" / f"{year}.toml").read_text())
c = data["cohort"]
OUT = ROOT / "includes"
OUT.mkdir(exist_ok=True)

holidays = {h["date"]: h for h in data["holiday"]}
skips = [(s["from"], s["to"]) for s in c.get("skip", [])]
closed_sat = set(c.get("closed_saturdays", []))


def fmt(d):
    return f"{d.day} {d.strftime('%b')}"


def day(d):
    return d.strftime("%a")


# Calendar slots: (date, hours). Monday to Saturday, no holidays, no closed Saturdays.
slots = []
d = c["start"]
while d <= c["end"]:
    skipped = any(a <= d <= b for a, b in skips)
    nth_sat = (d.day - 1) // 7 + 1 if d.weekday() == 5 else None
    if d.weekday() < 6 and d not in holidays and not skipped and nth_sat not in closed_sat:
        slots.append((d, c["hours"]))
    d += dt.timedelta(days=1)

sessions = data["session"]
if len(sessions) != len(slots):
    sys.exit(f"{len(sessions)} planned sessions but {len(slots)} calendar slots")

total = len(slots)
hours = sum(h for _, h in slots)
n_sat = sum(1 for dd, _ in slots if dd.weekday() == 5)
n_wk = total - n_sat
for i, (s, (dd, h)) in enumerate(zip(sessions, slots), 1):
    s["n"], s["date"], s["hours"] = i, dd, h

# Plain text that other generated files reuse.
(OUT / "totals-line.md").write_text(
    f"In total: **{total} sessions and {hours} contact hours**.\n"
)

first, last = slots[0][0], slots[-1][0]


def long(d):
    return f"{day(d)} {d.day} {d.strftime('%B')} {d.year}"


this_year = f"""| This year | |
|---|---|
| Cohort | {c['year']} |
| Dates | {long(first)} to {long(last)} |
| Timings | Monday to Saturday, {c['start_time']} to {c['end_time']} |
| Total | **{total} sessions, {hours} contact hours** |
| Project theme | {c['theme']} |
"""
(OUT / "this-year.md").write_text(this_year)


def table(link_prefix):
    rows = ["| # | Date | Day | Hours | Topics taught | Deliverable |", "|--:|---|---|--:|---|---|"]
    last = None
    for s in sessions:
        if "phase" in s and s["phase"] != last:
            last = s["phase"]
            rows.append(f"| | | | | **{last}** | |")
        topic = s["topic"]
        if link_prefix is not None:
            topic = f"[{topic}]({link_prefix}{s['link']})"
        rows.append(
            f"| {s['n']} | {fmt(s['date'])} | {day(s['date'])} | {s['hours']} | {topic} | {s.get('out', '')} |"
        )
    return "\n".join(rows) + "\n"


(OUT / "index-of-classes.md").write_text(table(None))
(OUT / "schedule-index.md").write_text(table(""))

# Holidays
src = data["sources"]
hrows = ["| Date | Day | Holiday | Status |", "|---|---|---|---|"]
for h in sorted(data["holiday"], key=lambda x: x["date"]):
    status = h["status"].capitalize()
    if h.get("note"):
        status += f". {h['note']}"
    hrows.append(f"| {fmt(h['date'])} | {day(h['date'])} | {h['name']} | {status} |")
hol = "Classes run Monday to Saturday. There is no class on Sundays, on the second Saturday of each month, or on these holidays.\n\n" + "\n".join(hrows) + f"""

Sources: [{src['official_title']}]({src['official']}) and [{src['news_title']}]({src['news']}). "Confirmed" means it is on the state list. "Expected" means the date depends on the moon and may move by a day.
"""
(OUT / "holidays.md").write_text(hol)

# Units
urows = ["| Unit | Level | Sessions | Dates | Page |", "|---|---|---|---|---|"]
for u in data["unit"]:
    ss = [s for s in sessions if s.get("unit") == u["n"]]
    a, b = ss[0], ss[-1]
    da, db = a["date"], b["date"]
    dates = f"{da.day} to {fmt(db)}" if da.month == db.month else f"{fmt(da)} to {fmt(db)}"
    urows.append(
        f"| {u['n']} | {u['level']} | {a['n']} to {b['n']} | {dates} | [{u['title']}]({u['page']}) |"
    )
(OUT / "units-table.md").write_text("\n".join(urows) + "\n")

site = tomllib.loads((ROOT / "data" / "site.toml").read_text())
(OUT / "site-title.md").write_text(f"# {site['name']}: {site['programme']}\n")
(OUT / "site-tagline.md").write_text(f"**{site['name']}.** {site['subtitle']}.\n")

print(f"{total} sessions ({n_wk} weekday, {n_sat} Saturday), {hours} hours")
