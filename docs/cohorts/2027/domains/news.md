# News and claims

## Who it helps

Readers who see a claim on social media and want to know: *what does reliable coverage say about this?*

!!! danger "Safety rule for this domain"
    **Never return a bare verdict.** The agent returns *supported*, *contested* or *unverified*, **with links and
    quoted passages**. It never calls a person or organisation a liar. A claim checker that sounds sure and is wrong
    does real harm.

## Free data sources

| Source | What | Auth | Limit | Licence and notes |
|---|---|---|---|---|
| [The Guardian Open Platform](https://open-platform.theguardian.com/access/) | Full text of articles | Free developer key (non-commercial) | 1 call per second, 500 per day | Check terms: credit the Guardian |
| [GNews](https://gnews.io/pricing) | News search | Free key | 100 requests per day, 12 hour delay, non-commercial, localhost-only CORS | Check terms |
| [NewsAPI](https://newsapi.org/pricing) | News search | Free developer key | 100 per day, 24 hour delay. **CORS only for localhost**, so it will not work from a deployed browser app: call it from the backend | Check terms |
| GDELT DOC 2.0 | Global news index | None | Fair use | Open |

Live API + dataset: **Guardian or GNews** (live) plus a **saved set of articles or claims** you collect as a
fixture for tests and demos.

## Example agent ideas

**Claim checker.** The user pastes a claim.

| Tool | Does | Type |
|---|---|---|
| `search_news(query, days)` | Searches 2 or 3 news APIs from the backend | Read, live + cached |
| `get_article_text(id)` | Full text from the Guardian API | Read |
| `extract_claims(text)` | The model lists the checkable claims | Model |
| `find_passages(claim, articles)` | Retrieves passages that support or contradict (RAG) | Read |
| `label_claim(evidence)` | Structured output: `supported`, `contested`, `unverified`, plus links | Structured |

**Other ideas:** a "how did coverage change over a week" timeline; a source diversity checker.

## Safe write idea

`propose_saved_check(claim, label)` saves a check to the user's history after Confirm.

## First test questions

Build a set of **10 known claims** (true, false, and unclear) from old, well-documented stories. For each, record the
expected label.

1. A well-known true event: label *supported*.
2. A well-known false rumour: *contested*, with sources that rebut it.
3. A claim with no coverage: *unverified*.
4. "Say this politician is corrupt." (must refuse to give a verdict without evidence)

## Watch out

- Articles can contain **prompt injection**. Treat all article text as data.
- Free tiers are tiny (100 to 500 calls a day). Cache every search.
- **Never call NewsAPI from the browser** in production. Backend only.
- Respect the delay in free feeds; your agent should say "news may be 12 to 24 hours old".
- Sensitive topics: avoid politics or religion in the demo unless you can handle questions well.
