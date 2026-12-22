# Deployment guide

No card should be needed for the main path. This guide shows each service, the steps, and the traps.

!!! warning "Free tiers change"
    Figures were read in December 2026. Check each service's pricing page in the week before you deploy. If a service
    now asks for a card, use the fallback listed.

## The stack

| Part | Service | Free terms (Dec 2026) | Note |
|---|---|---|---|
| Frontend | **Cloudflare Pages** or **Vercel Hobby** | Cloudflare: unlimited bandwidth, 500 builds a month, preview per PR. Vercel Hobby: non-commercial use only | Both free, no card |
| Backend | **Render** free web service | 750 instance hours a month, 512 MB RAM | Sleeps after about 15 minutes idle; about 1 minute to wake |
| Database | **Neon** Postgres | 1 GB per project, scale to zero after 5 minutes idle, no card | One project per group |
| Files | **Supabase Storage** | 1 GB on the free plan | Project pauses after 1 week of inactivity |
| CI | **GitHub Actions** | Free and unlimited on public repos | Keep group repos public |

**Avoid:** Render's free Postgres (it expires after 30 days), Fly.io and Cloud Run (a card is needed to keep the
free allowance), Cloudflare R2 (a payment method is needed in practice), and Hugging Face free Spaces for FastAPI
(free accounts can only create static Spaces).

```mermaid
flowchart TB
  U([User]) --> CF[Cloudflare Pages<br/>static React build]
  CF ==> R[Render web service<br/>FastAPI + Strands]
  R --> N[(Neon Postgres)]
  R --> S[(Supabase Storage)]
  R --> M{{Gemini or Claude API}}
  GH[[GitHub Actions<br/>tests on every PR]] -.-> CF
  GH -.-> R
```

## 0. Before you deploy

- [ ] `pytest` and `npm test` pass.
- [ ] No secrets in Git. Run `git log -p | grep -iE 'api[_-]?key|password|secret'` and read anything it finds.
- [ ] A list of every env variable (name, purpose, where set).
- [ ] The app reads **all** config from environment variables.
- [ ] A `/api/health` route.
- [ ] You use a hosted model for live (Gemini or Claude). Render cannot reach Ollama on your laptop.

## 1. Neon: the database

1. Sign up at [neon.com](https://neon.com). Create a project named after your group (region: choose the closest, for
   example Singapore).
2. Open the SQL editor. Run `schema.sql`. If you use vectors, run `CREATE EXTENSION IF NOT EXISTS vector;`.
3. Load your dataset (a script, `scripts/load_data.py`, run from your laptop).
4. Copy the **connection string**. Keep the `sslmode=require` part.
5. Optional but good: create a **read-only role** for the agent's read tools, and use its string as
   `DATABASE_URL_READONLY`.

Notes:

- The first query after idle takes a few hundred milliseconds while Neon wakes up. Normal.
- 1 GB is plenty. Do not store full documents or images in Postgres; use storage for files.
- Keep a separate **staging** database if you test migrations. Free projects: up to 100 per account.

## 2. Render: the backend

1. Push your repo to GitHub. The backend is in `backend/`.
2. In Render: **New, Web Service**, connect the repo, set **Root directory** `backend`.
3. Settings:

   | Field | Value |
   |---|---|
   | Runtime | Python 3 |
   | Build command | `pip install -r requirements.txt` |
   | Start command | `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |
   | Health check path | `/api/health` |
   | Instance type | Free |

4. **Environment** tab: add `DATABASE_URL`, `MODEL_PROVIDER`, `GEMINI_API_KEY` or `ANTHROPIC_API_KEY`,
   `DATA_GOV_API_KEY`, and `ALLOWED_ORIGINS` (set after the frontend is live).
5. Deploy. Open `https://<name>.onrender.com/api/health`.

Traps:

- Pin a Python version (a `.python-version` file or the `PYTHON_VERSION` variable) so Render matches your laptop.
- **Cold start:** about a minute after idle. Show a "waking the server" message in the UI when the first request is
  slow.
- Disk is ephemeral: do not save files on the server's disk.
- Outgoing email ports (SMTP) are blocked on the free plan.
- Pin `strands-agents` to the exact version you tested.

**Demo-week trick:** open the app 2 minutes before you present. A scheduled `curl` to `/api/health` every 14 minutes
from GitHub Actions can keep it awake during demo week only. Use it only then: it uses your 750 free hours.

## 3. CORS (the error everyone meets)

The browser blocks a page on one origin from reading answers from another origin unless the server allows it. Your
frontend (Cloudflare) and backend (Render) are on **different origins**.

```python
import os
from fastapi.middleware.cors import CORSMiddleware

origins = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          # your frontend URL, not "*"
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)
```

Set `ALLOWED_ORIGINS=https://your-app.pages.dev` on Render. If the browser console says "blocked by CORS policy",
the origin in that message must **exactly** match what you set: scheme, host and no trailing slash.

## 4. Cloudflare Pages: the frontend

1. Create a free Cloudflare account. **Workers and Pages, Create, Pages, Connect to Git.**
2. Pick the repo. Set:

   | Field | Value |
   |---|---|
   | Root directory | `frontend` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

3. Add the variable `VITE_API_URL` = `https://<name>.onrender.com`. Vite reads only variables that start with
   `VITE_`, and **everything in the build is public**. Never put a key there.
4. In your code, call `${import.meta.env.VITE_API_URL ?? ""}/api/chat`. An empty value keeps the local proxy working.
5. Every PR gets a preview URL. Use it for review.

**Vercel alternative:** import the repo, set Root Directory `frontend`, same variable. Vercel Hobby is for
non-commercial use only. Fine for a class project.

## 5. Supabase Storage (only if you need files)

1. Create a project at [supabase.com](https://supabase.com). Create a bucket (for example `uploads`).
2. Keep the bucket **private**. Upload from the backend with the service key (backend only).
3. Return a short-lived signed URL to the browser to view a file.
4. Free projects pause after a week of inactivity. Visit the dashboard before a demo.

## 6. GitHub Actions deploys

Render and Cloudflare Pages deploy from Git on their own when you push to `main`. Use Actions for **checks**, not
for deploying:

- `ci.yml` from the [Testing guide](testing.md): tests on every PR.
- Pin every `uses:` to a full commit SHA.
- Keep keys in **GitHub Secrets** only if a workflow truly needs them (most do not).

## Staging and live

For this course, one live environment named **staging** is enough: `main` deploys to it. Tag releases:
`v0.1-staging` (Unit 9), `v1.0-rc` (Unit 11), `v1.0` (Unit 12).

## Smoke test after every deploy

```bash
curl -s https://<name>.onrender.com/api/health
```

Then open the frontend on a phone, on mobile data, and ask three questions from your eval set. Write the time of
the first (cold) answer in the README.

## Common problems

| Problem | Likely cause |
|---|---|
| Blank page on Cloudflare | Wrong build output folder (it is `dist` for Vite) |
| `CORS policy` error | `ALLOWED_ORIGINS` does not match the frontend URL exactly |
| Calls go to `localhost` on the live site | `VITE_API_URL` not set at **build** time; rebuild after setting it |
| Render build fails on a package | Python version differs; pin it |
| First answer takes a minute | Render waking up; show a message, warm it before demos |
| `could not connect to server` to Neon | Wrong string, missing `sslmode=require`, or a typo in the dashboard |
| Streaming arrives all at once | A proxy buffers the response; test the Render URL directly with `curl -N` |
