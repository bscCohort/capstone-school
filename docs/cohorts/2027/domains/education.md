# Education

## Who it helps

College students who need a study plan, better notes or a quick way to find open research papers on a topic.

## Free data sources

| Source | What | Auth | Limit | Licence and notes |
|---|---|---|---|---|
| [OpenAlex](https://help.openalex.org/access/pricing/) | Research papers, authors, topics | Free key | About $1 of usage per day (roughly 1,000 searches or 10,000 filter calls), no card. Without a key you share a tiny $0.10 per day pool per network, so a campus IP will be used up | Open data (CC0) |
| [arXiv API](https://info.arxiv.org/help/api/tou.html) | Preprints | None | **One request every 3 seconds** | Per-paper licences; link to the paper |
| data.gov.in AISHE and education tables | Colleges, enrolment | Personal key | Per resource | GODL-India: attribution |
| Your own syllabus PDFs and notes | Documents for retrieval | n/a | n/a | Your own (check permissions) |

Live API + dataset: **OpenAlex** (live) plus the **group's own syllabus notes** or an AISHE table (downloaded).

## Example agent ideas

**Study planner and paper finder.**

| Tool | Does | Type |
|---|---|---|
| `search_notes(question)` | Retrieval over the BSc syllabus and notes (the Module 4 pattern) | Read, pgvector |
| `find_papers(topic, n)` | 3 open papers with abstracts from OpenAlex | Read, live + cached |
| `weekly_plan(topics, hours_per_week, exam_date)` | Builds a plan with simple rules | Pure Python |
| `explain_term(term)` | Short explanation grounded in your notes first | Model + notes |
| `quiz(topic, n)` | Makes practice questions from your notes | Model |

**Other ideas:** an exam-countdown planner; a "how to read a paper" coach; a viva question generator.

## Safe write idea

`propose_study_plan(plan)` stores the proposed plan in `pending_actions`. After Confirm, it is saved to
`study_plans` and shown on a weekly page.

## First test questions

1. "Explain normalisation in DBMS using my notes." (must cite the note)
2. "Find three open papers on transformers for time series."
3. "Plan 6 hours a week for 4 weeks before my OS exam."
4. "Who won the cricket match yesterday?" (not in scope; must say so)

## Watch out

- Respect the **arXiv 3 second** rule: add a delay and cache.
- A campus network may exhaust the keyless OpenAlex pool. Everyone uses a key.
- Do not paste copyrighted textbook chapters into the repo. Use your own notes or openly licensed material.
- Show author, year and link for every paper. Do not invent citations: if the tool returns nothing, say so.
