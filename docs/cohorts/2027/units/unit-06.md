# Unit 6: Build the first version

**Sat 6 Feb to Tue 16 Feb · Phase: Build · Deliverable: ingest script, three tools, a chat page and merged PRs**

Three sessions. You work in your group, in class, with the instructor moving between groups.

## Goals

By the end of the third session your group has:

- [x] **Data ingest:** your dataset is in Postgres, and a script can refresh it.
- [x] **Three tools:** at least two read tools and one external-API tool, each with a clear docstring.
- [x] **A chat page:** a React page that talks to your agent and streams the answer.
- [x] **A short stand-up** at the start of every session.
- [x] **PRs merged** from every member, with reviews.

## How the sessions run

```mermaid
flowchart TB
  S1([Session 1:<br/>split the work, ingest, first two tools]) --> S2[Session 2:<br/>third tool, chat page]
  S2 --> S3([Session 3: merge PRs,<br/>prepare for the design review])
```

## Stand-up

Each group answers three lines at the start of a session, and writes them in the group thread:

```text
Done last time: ...
Doing today: ...
Blocked: ... (name the file or error)
PR links: ...
```

## Suggested split (3 to 4 people)

| Role | Tasks |
|---|---|
| Data | `schema.sql`, ingest script, cache table, check row counts |
| Agent | system prompt, 3 tools, tool docstrings, structured output where useful |
| Frontend | chat page, loading and error states, source display |
| Tests and docs | the 10 questions as a file, README setup steps, tracker |

Everyone writes at least one PR in each of the three areas of the repo over the term. Rotate if you can.

## Rules

- No push to `main`. Every change is a PR with one reviewer from the group.
- Keep PRs small. A PR over about 300 lines is hard to review and will be returned.
- If you are blocked for more than 30 minutes, **ask** with the error text. Do not wait for the next session.
- If a free API limit stops you, use your cached rows and say so in the PR.

## Deliverable

- At least **5 merged PRs** across the group, from at least 3 different members.
- A 2 minute screen recording or 4 screenshots of the agent answering a real question using your data, linked in the tracker.

## Checklist

- [ ] Ingest script runs on a fresh machine from the README.
- [ ] Three tools work and each returns short, clear results.
- [ ] The chat page streams answers and shows errors in plain words.
- [ ] Stand-up done every session.
- [ ] Every member has a merged PR.
- [ ] Recording or screenshots are linked in the tracker.
