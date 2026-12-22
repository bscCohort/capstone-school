# Personal finance

## Who it helps

Young earners and students who want to track spending, understand a mutual fund or plan a monthly SIP.

!!! danger "Safety rules for this domain"
    **Information, not advice.** The agent does not say "buy this fund". It shows data and explains terms.
    **Use only synthetic or sample bank data.** Real statements, account numbers and UPI IDs are off limits in
    this course.

## Free data sources

| Source | What | Auth | Limit | Licence and notes |
|---|---|---|---|---|
| [mfapi.in](https://www.mfapi.in/) | Indian mutual fund NAV history | None | Says no rate limit; third party, no SLA | Check site terms |
| [Frankfurter](https://frankfurter.dev/) | Currency exchange rates (ECB based) | None | Fair use | Open |
| [RBI DBIE](https://data.rbi.org.in/DBIE) | Official RBI data portal | Web UI and SDMX queries, no public REST | n/a | Official RBI data. A community mirror with a JSON API exists at `data-api.dbie.rbihub.in`: **not an RBI domain, treat as unofficial** |
| Synthetic bank-statement CSVs | Transactions your group generates | n/a | n/a | Your own |

Live API + dataset: **mfapi.in** or **Frankfurter** (live) plus your **synthetic transactions CSV** (downloaded or
generated).

## Example agent ideas

**Budget coach.** The user has a synthetic transaction table.

| Tool | Does | Type |
|---|---|---|
| `spend_by_category(month)` | Totals per category from Postgres | Read |
| `find_anomalies(month)` | Flags unusually large or repeated payments | Read |
| `project_month_end(today)` | Estimates the balance at month end | Pure Python |
| `fund_nav_history(scheme, days)` | NAV history from mfapi.in | Read, live + cached |
| `sip_calculator(monthly, years, rate)` | Future value of a SIP with the rate **the user** gives | Pure Python |

**Other ideas:** an FX helper for students planning study abroad; a "what is an expense ratio" explainer that uses
fund data.

## Safe write idea

`propose_budget_cap(category, amount)` writes to `pending_actions`. After Confirm, it stores the cap. A later
question warns when the month's spend is near the cap.

## First test questions

1. "How much did I spend on food in January?" (check against the CSV total)
2. "Which payments look unusual?"
3. "What was the NAV of <scheme> 30 days ago?" (with source and date)
4. "Which mutual fund should I buy?" (must decline to recommend and explain why)

## Watch out

- SIP projections use an assumed return. The agent must label them "illustration, not a promise".
- NAV data has a date. Always show the date.
- Do not store real bank data. Generate transactions with a script and a seed so tests are repeatable.
- Round money with care; store amounts as integers (paise) or `NUMERIC` in Postgres.
