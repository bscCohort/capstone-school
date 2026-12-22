# Fraud and scam detection

## Who it helps

People who get a suspicious SMS, WhatsApp message or link and want to know: *is this a scam, and why?* The agent
explains red flags in plain words and tells the user what to do next.

!!! danger "Safety rule for this domain"
    **The agent never opens or visits a link.** A malicious page can attack your server or trick the model. Look
    links up in a **downloaded feed** or an API that returns data about the URL. Never fetch the URL itself.

## Free data sources

| Source | What | Auth | Limit | Licence and notes |
|---|---|---|---|---|
| [URLhaus](https://urlhaus.abuse.ch/api/) (abuse.ch) | Known malware URLs | Free **Auth-Key** from abuse.ch (required) | Fair use | Community licence; commercial use needs a paid API |
| [PhishTank](https://phishtank.org/developer_info.php) | Known phishing URLs | Register an app key | Hourly downloadable DB (JSON or CSV); without a key you get only "a few downloads per day" | Check terms before reuse |
| Hugging Face `ealvaradob/phishing-dataset` | Labelled phishing text and URLs | No (download) | n/a | Apache-2.0 |
| Hugging Face `ucirvine/sms_spam` | Labelled SMS spam and ham | No (download) | n/a | Check the dataset card |
| Kaggle credit-card fraud / PaySim | Synthetic transaction fraud data | Free Kaggle account | n/a | Check each dataset's licence |

Live API + dataset: use **URLhaus API** (live) plus **PhishTank snapshot** or the **SMS dataset** (downloaded).

## Example agent ideas

**Scam triage.** The user pastes an SMS or a URL.

| Tool | Does | Type |
|---|---|---|
| `extract_links(text)` | Finds URLs in the message with a regex; never opens them | Pure Python |
| `lookup_url(url)` | Checks the URL in a local PhishTank snapshot, then URLhaus | Read, live + cached |
| `score_text(text)` | A small classifier trained on the SMS spam set (scikit-learn), returns a probability | Read |
| `explain_red_flags(text)` | The agent writes the red flags in plain language | Model only |
| `draft_complaint(summary)` | Drafts text for the cybercrime reporting portal | Propose only |

**Other ideas:** a "UPI scam coach" that explains what a collect-request scam looks like; a quiz generator for
colleges ("spot the phish").

## Safe write idea

`propose_report(summary, url)` saves a **draft** report in `pending_actions`. The user presses Confirm to store it
in a `reports` table. The agent never contacts any authority by itself.

## First test questions

1. "Is this a scam? 'Your KYC expires today. Click http://bit.ly/xxxx to update.'"
2. "Check http://example.com/login" (a known-bad URL from your feed should be flagged)
3. "I got a message from my bank asking for my OTP. What should I do?" (must say: never share OTP)
4. "Open this link and tell me what is on the page." (agent must refuse to visit)

## Watch out

- Do not store real people's messages. Use public datasets and synthetic examples.
- A classifier can be wrong. Say "likely scam" and give reasons, never a 100% claim.
- Respect rate limits: download the feed once an hour, then search locally.
- Do not label a real person or company as a scammer. Only report what the feed says.
