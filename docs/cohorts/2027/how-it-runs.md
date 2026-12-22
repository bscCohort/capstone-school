# How the course runs (2027)

Monday to Saturday, **1:30 to 3:30 PM**, except Sundays, second Saturdays and holidays (see the [Schedule](schedule.md)). The shape is the same every day, so you always know what is next.

Every class has the same four blocks.

| Minutes | Level 0 (Units 1 to 2) | Level 1 (Units 3 to 5) | Level 2 (Units 5 to 12) |
|---|---|---|---|
| 15 | Recap and questions | Recap and questions | Stand-up |
| 45 | Two short talks and demos | Live coding | Short topic (25), start work (20) |
| 50 | Lab for both topics | **Lab:** repeat the step | **Group work:** instructor rotates |
| 10 | Commit and exit note | Commit, PR, exit note | Commit, PR, update tracker |

Exit note, one line in your PR or the tracker: `Today I got X working. I am stuck on Y. Next I will do Z.` Honest notes are graded as effort.

## Grading (suggested split)

| Part | Weight | What counts |
|---|---|---|
| Levels 0 and 1 (Units 1 to 5) | 20% | [Milestone 0](../../core/16-milestone-first-api.md), module PRs merged, exit notes |
| Group proposal and mid-term demo | 15% | Proposal (Unit 5), working agent on real data (Unit 7) |
| Tests, CI and eval results | 20% | CI green on PRs, `pytest` and `Vitest`, an eval set with a recorded score |
| Deployment and docs | 15% | Live staging link, README, architecture diagram, group page |
| Final demo and live link | 30% | 15 minute demo, live link works, tracker complete |

The project, its report and the viva are also your university final-semester submission. The college may use another scheme. Everyone must have **merged PRs** in the group repo, and **every member speaks** in the final demo.

## Rules

- **Never push to `main`.** One branch per task, a small PR (under about 300 lines), reviewed by someone else before merge.
- **Commit message:** one line, under 50 characters: `feat: add price tool`.
- **No keys in Git, ever.** Keys live in `.env` (ignored), with an empty `.env.example`. Call keyed APIs from the backend only. If you commit a key, tell the instructor at once and revoke it. Telling quickly is never punished.
- **AI assistants are allowed.** You must explain every line you commit. Say in the PR when an assistant wrote a large part. Never paste keys or other people's personal data into one.
- **The tracker** (a sheet or `TRACKER.md`) has one row a day. It never holds phone numbers, marks or certificates. Keep personal data out of public repos.
- Attendance is taken in the first 15 minutes. The college's rules apply.
