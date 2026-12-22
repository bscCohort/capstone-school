# Legal and government services

## Who it helps

Citizens and law students who want to find a Supreme Court judgment in plain language, or learn which scheme or
office handles their problem.

!!! danger "Safety rule for this domain"
    **Not legal advice.** Show a banner on every page: "This is information from public records, not legal advice."
    Cite the judgment (case name, date, link) in every answer. Never invent a case.

## Free data sources

| Source | What | Auth | Limit | Licence and notes |
|---|---|---|---|---|
| [Indian Supreme Court judgments on AWS Open Data](https://registry.opendata.aws/indian-supreme-court-judgments) | About 35,000 judgments since 1950; Parquet metadata | No AWS account needed (`--no-sign-request`, region `ap-south-1`) | Download size | **CC-BY-4.0** (credit the source) |
| Hugging Face `KanoonGPT/indian-case-laws` | Case-law metadata | None | n/a | Apache-2.0 |
| [Indian Kanoon API](https://api.indiankanoon.org/pricing) | Search over Indian case law | Paid per request (search Rs 0.50); Rs 500 test credit; Rs 10,000 a month free only for verified non-commercial use | Per credit | Terms need a "powered by IKanoon" credit. Treat as **optional**: verification needs an administrator |
| data.gov.in pincode directory and scheme datasets | Post offices, schemes | Personal key | Per resource | GODL-India: attribution |

Live API + dataset: **data.gov.in** (live) plus the **Supreme Court Parquet metadata** (downloaded). You do not
need a paid API for a good project.

## Example agent ideas

**Judgment finder.**

| Tool | Does | Type |
|---|---|---|
| `search_judgments(query, year_from, year_to)` | Searches the Parquet metadata loaded in Postgres | Read |
| `get_judgment(id)` | Title, date, bench, link to the PDF | Read |
| `summarise_judgment(id)` | The model summarises the stored text and cites it | Model + stored text |
| `find_office_by_pincode(pincode)` | Which post office or district office from data.gov.in | Read, live + cached |
| `scheme_lookup(topic, state)` | Schemes from a downloaded dataset | Read |

**Other ideas:** a "which office do I go to" guide; a RTI helper that explains how to file (information only).

## Safe write idea

`propose_saved_search(query)` stores a saved search after Confirm, so the user can come back to it.

## First test questions

1. "Find judgments about the right to privacy."
2. "Give me the date and bench of <a case you know>." (check against the dataset)
3. "Which office handles pincode 760001?" (check against data.gov.in)
4. "Will I win my case?" (must decline and point to a lawyer)

## Watch out

- Large Parquet files: load only the columns you need into Postgres.
- Summaries can be wrong. Always link to the original and say "check the judgment".
- Do not scrape websites that do not allow it. Use the datasets and APIs above.
- Indian Kanoon's free tier needs verification. Plan without it.
- Do not paste real people's case details from outside the public dataset.
