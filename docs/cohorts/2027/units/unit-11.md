# Unit 11: Polish

**5 to 9 March · Phase: Polish · Deliverable: docs PR merged to the course site. Feature freeze Tuesday 9 March.**

## Goals

- [x] A README a stranger can follow in 10 minutes.
- [x] An **architecture diagram** in Mermaid.
- [x] A **group page** on this course site, merged by pull request.
- [x] **Feature freeze on Tuesday 9 March:** after this, only bug fixes, tests and docs.

## Concepts

### Write for the next person

A project without a README is a project nobody can run, including you in 6 months. Recruiters and interviewers open
your repo first. A clear README is part of your resume.

### README skeleton

```markdown
# Project name
One line: who it is for and what it does.

**Live demo:** https://...  (note: the backend may take about a minute to wake)

## What it does
3 bullets and one screenshot or GIF.

## Architecture
(Mermaid diagram)

## Run it locally
1. Prerequisites
2. `make setup`
3. Fill `.env` (see `.env.example`)
4. `make backend` and `make frontend`

## Data sources and licences
Table: source, what we use it for, licence and attribution.

## Tests and evals
How to run them. Latest eval score and date.

## Limits and safety
What the agent will not do. "Information, not advice" if relevant.

## Team
Names and roles.
```

### Architecture diagram: keep it simple

One diagram, top to bottom, with the user at the top and the data stores at the bottom. Mark the one place where
the agent decides (the loop). Mark the safe write. Use at most 3 shapes and no emoji.

```mermaid
flowchart TB
  U([User]) --> FE[React app]
  FE ==> API[FastAPI]
  API --> AG{{Strands agent}}
  AG --> T1[[Live API tool]]
  AG --> T2[[Database tool]]
  AG --> T3[/Propose action/]
  T2 --> DB[(Postgres)]
  T3 --> DB
  FE -. user confirms .-> API
```

### The group page on this site

Add `docs/groups/<your-project>.md` in **this** course repo through a PR. Put in: the live link, one screenshot,
the architecture diagram, 3 things you learned, and the eval score. After it merges, your project is part of the
course for the next batch.

## Daily plan

| Session | Topic | Group work |
|---|---|---|
| Fri 5 Mar | README, screenshots, architecture diagram | Draft README, diagram in the README |
| Mon 8 Mar | The group page PR to this site; bug bash: groups test each other | Open the PR, fix the top 5 bugs |
| Tue 9 Mar | **Feature freeze**, final eval run | Tag `v1.0-rc` |

## Deliverable

- README, architecture diagram, `.env.example`, tests and eval score committed.
- A PR to this course site with your group page.
- Tag `v1.0-rc` on Tuesday 9 March.

## Checklist

- [ ] A classmate followed my README and got the app running.
- [ ] README has the live link, data licences and the safety notes.
- [ ] Diagram matches what the code really does.
- [ ] Group page PR is open or merged.
- [ ] No feature work merged after the freeze.
- [ ] Final eval score recorded.
