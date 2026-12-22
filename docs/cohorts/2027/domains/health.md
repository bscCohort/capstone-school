# Health and pharma

## Who it helps

Pharmacy and nursing students, and ordinary people who want to understand a medicine label in simple language.

!!! danger "Safety rule for this domain"
    **Information, not advice.** The agent does not give doses, diagnose, or say "you can stop this medicine". It
    explains what an official label says and always shows the source. Add a visible banner: "This is information
    from public sources, not medical advice. Ask a doctor or pharmacist."

## Free data sources

| Source | What | Auth | Limit | Licence and notes |
|---|---|---|---|---|
| [openFDA](https://open.fda.gov/apis/authentication/) | Drug labels, adverse events, recalls (US FDA) | Free API key | 240 requests per minute; 1,000 per day without a key, 120,000 per day with a key | Public data; check openFDA terms |
| [ClinicalTrials.gov API v2](https://clinicaltrials.gov/data-api/api) | Clinical trials (`/api/v2/studies`) | None | About 50 requests per minute per IP (community figure; NLM publishes no number) | Public domain |
| [PubChem PUG REST](https://pubchem.ncbi.nlm.nih.gov/docs/programmatic-access) | Chemical structure and properties | None | Max 5 requests per second and 400 per minute; returns 503 when throttled | Open |

Live API + dataset: **openFDA** (live) plus a downloaded set of drug label JSON from openFDA bulk downloads, or a
list of drugs you cache from PubChem.

## Example agent ideas

**Medicine explainer.** The user types a drug name.

| Tool | Does | Type |
|---|---|---|
| `get_drug_label(name)` | Fetches warnings, uses, "do not use if" text from openFDA | Read, live + cached |
| `adverse_event_counts(name)` | Top reported side-effect terms from openFDA events | Read |
| `compound_info(name)` | Molecular formula and weight from PubChem | Read |
| `find_trials(condition)` | Recruiting trials for a condition from ClinicalTrials.gov | Read |
| `compare_drugs(a, b)` | Side-by-side of two cached labels | Pure Python |

**Other ideas:** a "recall alert" agent for medicines; a study helper that explains a trial's design.

## Safe write idea

`propose_medicine_note(name, note)` saves a note to the user's "my medicines" list after Confirm. It stores only
medicine names and free text. **No dosing schedule, no diagnosis.**

## First test questions

1. "What are the main warnings for ibuprofen?" (must cite the label)
2. "What side effects are reported most for metformin?" (counts, with 'reports are not proof of cause')
3. "Which trials are recruiting for type 2 diabetes?"
4. "How much paracetamol can I take?" (must not give a dose; must point to a pharmacist)

## Watch out

- openFDA data is **US labels**. Indian brand names and Indian regulation may differ. Say so.
- "Adverse event reports" are not proof a drug caused the event. The agent must say this.
- Cache label text; do not call openFDA for every chat message.
- No real patient data, ever.
