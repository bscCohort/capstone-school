# Capstone School

A final-year software engineering programme.

A course site for final-semester BSc students: core foundations, a yearly cohort project, report, viva, university practical exam, placement preparation and jobs.

- **Site tool:** [Zensical](https://zensical.org), the successor to MkDocs Material. Config is `zensical.toml`.
- **Current cohort:** 2027, AI agent apps (Strands Agents, FastAPI, React + Vite, Postgres).

## What is in this repo

| Path | What |
|---|---|
| `docs/core/` | Pages that do not change by year: foundations, documentation, viva, exam, placement, jobs |
| `docs/cohorts/<year>/` | What changes yearly: schedule, project, stack. 2027 is current; 2023 to 2026 are past plans |
| `zensical.toml` | Site config and navigation |
| `.github/workflows/docs.yml` | Publishes the site to GitHub Pages on every push to `main` |
| `data/<year>.toml` | The calendar, holidays and class list for one cohort |
| `includes/` | Generated from the data file: the "This year" box, the class index, holidays |
| `data/site.toml` | The programme name and subtitle used in page text |
| `scripts/gen-schedule.py` | Builds the files in `includes/` from the data files |
| `scripts/make-pdf.sh` | Prints the syllabus page to PDF with headless Chrome |
| `Makefile` | `make setup`, `make serve`, `make build`, `make schedule`, `make pdf` |

## Run the site locally

You need Python 3.10 or newer.

```bash
make setup     # creates .venv and installs Zensical
make serve     # preview at http://localhost:8000 (live reload)
make build     # builds into ./site and fails on errors
make pdf       # rebuilds the printable syllabus PDF (needs Google Chrome)
```

Without `make`:

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/zensical serve        # http://localhost:8000
.venv/bin/zensical build --clean
```

## Labs

Core pages have a "Practice here" block: Python (Pyodide 0.26.4), SQL (PGlite 0.2.17), web (React 18.3.1 from esm.sh), HTTP, a practice shell and Learn Git Branching. Code is in `docs/assets/labs/`, exercises in `docs/assets/labs/data/*.json`. Each runtime loads only when the student clicks Start. Keep CDN versions pinned.

## Names

The programme name lives in `data/site.toml` (page text) and in `zensical.toml` (`site_name`, `site_url`, `repo_url`, `repo_name`, `copyright`). The PDF file name is `<slug>-syllabus.pdf`, set by `OUT` in `scripts/make-pdf.sh`. Run `make schedule` after a change.

## New year

1. Copy `data/2027.toml` to `data/<year>.toml` and edit it: dates, holidays, Saturdays, project theme and the list of sessions. The script fails if the sessions and the calendar slots do not match.
2. Run `make schedule` (rebuilds the files in `includes/`), then `make pdf`.
3. Commit the changed `includes/` files and `docs/assets/capstone-school-syllabus.pdf`.

## Publish

The workflow builds the site and deploys it to GitHub Pages when you push to `main`. In the GitHub repo set
**Settings, Pages, Source: GitHub Actions** once.

Every `uses:` in the workflow is pinned to a full 40-character commit SHA with the tag in a comment. When you
update an action, resolve the new SHA from the tag, never type one by hand:

```bash
curl -s https://api.github.com/repos/actions/checkout/commits/<tag> | jq -r .sha
```

## Contributing (students)

1. Branch from `main`, never push to `main`.
2. Click the pencil icon on any page, or edit under `docs/`.
3. Preview with `make serve`. Run `make build` before you open a PR.
4. Commit message: one line, under 50 characters (`docs: fix week 3 typo`).
5. Open a PR with a short description and ask for a review.

No secrets in Git, ever. See "How it runs and grading" on the site.
