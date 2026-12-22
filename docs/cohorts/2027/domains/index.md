# Domains

Each group picks **one** domain. Every domain has free data. All limits below were read in December 2026; check
them again before you rely on them.

## The ten domains

| # | Domain | Free data to build on | Example agent |
|---|---|---|---|
| 1 | [Fraud and scam detection](fraud.md) | URLhaus, PhishTank, public SMS-spam datasets | "Is this link or message a scam, and why?" |
| 2 | [Health and pharma](health.md) | openFDA, ClinicalTrials.gov, PubChem | Drug interaction and recall explainer |
| 3 | [Agriculture](agriculture.md) | Agmarknet, Open-Meteo, NASA POWER | Crop and market advisor |
| 4 | [Personal finance](finance.md) | mfapi.in mutual-fund NAV, Frankfurter FX, RBI data | Budget and SIP coach |
| 5 | [Education](education.md) | OpenAlex, arXiv, your own syllabus PDFs | Study planner and paper finder |
| 6 | [Legal and government](legal.md) | Supreme Court judgments (AWS Open Data), data.gov.in schemes | Scheme eligibility and case finder |
| 7 | [E-commerce](ecommerce.md) | Open Food Facts, Amazon reviews (Hugging Face), mock catalogues | Product compare and review summariser |
| 8 | [Climate and air](climate.md) | Open-Meteo, CPCB AQI, OpenAQ | Air quality and outing planner |
| 9 | [Transport](transport.md) | Delhi Open Transit (GTFS), OpenStreetMap | Route and timetable assistant |
| 10 | [News and claims](news.md) | The Guardian Open Platform, GNews, GDELT | Claim checker with sources |

!!! tip "Safest picks for a first agent app"
    **Agriculture, climate, health, legal and finance** each have a stable keyless or free-key source plus a data
    file you can download as a fallback. **Fraud and news** need the most care on safety and rate limits.

## Rules for every group

1. Use **at least one live API** and **one downloaded dataset**.
2. Each group member gets their **own keys**. No keys in Git.
3. Call keyed APIs from the **backend only**.
4. **Cache** API responses in Postgres so a demo does not depend on someone else's server.
5. Show the **source** in the answer. Many licences require attribution.
6. Never let an agent visit a link from a user (see the fraud page).
7. Health, finance and legal agents say **"information, not advice"** and cite the source row.
8. Do not use real personal data. Use synthetic data or public data.

## How to choose

```mermaid
flowchart TB
  S([Start]) --> Q1{Can we call the<br/>live API today and<br/>see real rows?}
  Q1 -->|no| X[Pick another domain<br/>or another source]
  Q1 -->|yes| Q2{Is there a dataset<br/>we can download?}
  Q2 -->|no| X
  Q2 -->|yes| Q3{Can we write 10 real<br/>questions a user would ask?}
  Q3 -->|no| X
  Q3 -->|yes| OK([Good domain])
```

## Page layout

Each domain page has the same parts so you can compare quickly:

1. **Who it helps** and the safety stance.
2. **Free data sources** with auth, limits and licence.
3. **Example agent ideas**, including tools.
4. **Safe write idea** (a write that needs confirmation).
5. **First test questions** for your eval set.
6. **Watch out** for traps in this domain.

## India-specific traps

- The **sample key** on data.gov.in is shared and returns only 10 rows. Every group needs a personal key made from
  a login.
- Some data.gov.in resources have a **CSV file but no API**. The API page says so.
- IMD's API needs registration, and IMD asks organisations to contact the nodal officer. Treat it as optional.
- Indian Kanoon's API is paid per request; the free non-commercial credit needs verification by an administrator.
- Licences differ. data.gov.in uses **GODL-India** (attribution required). Open-Meteo data is **CC BY 4.0** and the
  free tier is **non-commercial**.
