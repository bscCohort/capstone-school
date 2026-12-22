# Unit 5: Reference demo and group kickoff

**29 Jan to 5 Feb · Level 1 ends, Level 2 starts · Deliverable: reference demo (Mon 1 Feb), one-page proposal (Fri 5 Feb) and real rows from your data source**

!!! info "Two parts"
    Fri 29 Jan to Mon 1 Feb finish [Level 1, Module 4](../level-1/knowledge-and-safe-writes.md) (reference demo on Monday).
    The kickoff below runs **Tue 2 to Fri 5 Feb** in class, plus evening work. Groups are formed on Monday. Read the
    [domains](../domains/index.md) page and start your API key requests **before Tuesday**: keys can take a day.

## Goals

- [x] Pick one [domain](../domains/index.md) and one clear user ("who is this for?").
- [x] Get your own data keys and see **real rows** from at least one live API and one downloaded dataset.
- [x] Design the first version of the database schema.
- [x] Write 5 user stories and 10 sample questions the agent must answer.
- [x] Create the group repo from the template and protect `main`.

## Concepts

### A good project is small and real

You do not need a big idea. You need a **narrow question** with real data behind it.

| Weak | Strong |
|---|---|
| "A health app with AI" | "Tell a pharmacy student if two medicines interact and show the openFDA warning text" |
| "A smart farming system" | "Compare today's mandi prices for one crop across 5 districts and show the weather" |

### The pattern every group follows

```mermaid
flowchart TB
  Q([User question]) --> A[Agent]
  A --> L[[Live API tool]]
  A --> D[[Dataset tool<br/>your own Postgres tables]]
  A --> K[[Notes or documents tool]]
  A --> W[/Safe write<br/>with confirmation/]
  L --> X[(External source)]
  D --> DB[(Neon Postgres)]
  W --> DB
```

### Group rules recap

- At least **one live API** and **one downloaded dataset**.
- Each group member gets their own keys. No keys in Git.
- Keyed APIs are called from the **backend only**.
- Cache API responses in Postgres so a demo does not depend on someone else's server.
- Add a "source" line to every answer (the licence often requires it).
- Health, finance and legal agents say "information, not advice" and cite the source row.

## Live-coding and talks (daily short topic)

- **Before the kickoff (evenings):** request your data keys. Read your top two domains. Keys can take a day to arrive.
- **Tue and Wed:** how to read an API page (auth, limits, licence, an example call), schema design for agent apps, repo from
  template, branch protection, group tracker.
- **Thu and Fri:** user stories and the 10-question list (this becomes your eval set in [Unit 8](unit-08.md)). Proposals due.

## Lab steps

1. **Pick the domain.** Read your top two domain pages. Choose one. Write the one-line user and the one-line
   problem.
2. **Get keys.** Make accounts for the sources on your domain page. Put keys in `.env`, never in Git.
3. **Prove the data.** Write a 20 line script, `scripts/check_sources.py`, that calls the live API and prints 5
   rows, and loads the dataset and prints 5 rows. This is the real Friday test.
4. **Schema.** Draw 3 to 5 tables on paper first. Then write `schema.sql`.
5. **Questions.** Write 10 questions a real user would ask. For each, write the answer you expect, even roughly.
6. **Repo.** Create the group repo from the template. Turn on branch protection for `main` (needs a PR and at least
   one review). Add everyone. Add the `TRACKER.md`.
7. **Proposal.** Fill the one-pager below and open it as a PR in `docs/proposal.md`.

### One-page proposal template

```markdown
# <Project name>

**Group:** names and roles
**Domain:** one of the ten, or a close variant

## User and problem
Who is it for? What question do they ask today and what do they do now?

## Data
| Source | Type (live API or dataset) | Key needed? | Limit | Licence |
|---|---|---|---|---|

Proof: "I ran scripts/check_sources.py and got 5 rows from each source" (paste the output).

## Agent
Tools (name, what it reads or writes):
1.
2.
3.
Safe write: what the agent may propose and how the user confirms.

## 10 test questions
| # | Question | Expected answer (rough) |
|---|---|---|

## Risks and safety
What can go wrong? What does the agent refuse to do?

## Plan
Units 6, 7, 8 to 11 in one line each.
```

## Deliverable

- **Proposal merged by Friday 5 February.**
- `check_sources.py` output showing real rows.
- Group repo with protected `main`, tracker and `.env.example`.

## Checklist

- [ ] My group has one domain, one user and one clear question.
- [ ] Each member has their own keys and none are in Git.
- [ ] A script prints real rows from a live API and from a dataset.
- [ ] `schema.sql` is in the repo.
- [ ] We have 10 test questions with rough expected answers.
- [ ] Proposal PR is merged and every member has at least one PR already.

## Common problems

| Problem | Fix |
|---|---|
| API key not arriving by email | Check spam. Some keys need a day. Start Monday |
| Data source has a CSV but no API | Fine: that is your "downloaded dataset". Find a live API elsewhere |
| Group cannot agree | Pick the domain whose data source works today |
| Too many ideas | Cut to one user and 3 tools. You can add later |
