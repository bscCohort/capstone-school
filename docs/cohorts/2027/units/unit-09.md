# Unit 9: Deployment

**25 Feb to 1 March · Phase: Deployment · Deliverable: a live staging link**

Step-by-step service guides are in the [Deployment guide](../deployment.md).

## Goals

- [x] Explain environments (local, staging) and where each secret lives.
- [x] Have your database on **Neon**, backend on **Render**, frontend on **Cloudflare Pages** (or Vercel).
- [x] Fix CORS properly for the deployed frontend.
- [x] Store uploaded files in **Supabase Storage** if your project needs files.
- [x] Share one live link that works from a phone.

## Concepts

### What changes between local and live

```mermaid
flowchart TB
  U([Browser]) --> CF[Cloudflare Pages<br/>React build]
  CF ==> R[Render<br/>FastAPI + Strands]
  R --> N[(Neon<br/>Postgres)]
  R --> S[(Supabase Storage<br/>files)]
  R --> M{{Model provider}}
```

| Topic | Local | Live |
|---|---|---|
| API address | Vite proxy to `localhost:8000` | A full URL set at build time (`VITE_API_URL`) |
| CORS | Not needed (proxy) | Backend must allow the frontend origin |
| Secrets | `.env` file | Dashboard environment variables |
| Model | Ollama on your laptop | A hosted model (Gemini or Claude). **Render cannot reach your laptop's Ollama** |
| Database | Neon | Neon (same, or a separate project for staging) |

!!! warning "Render free sleeps"
    A free Render service sleeps after about 15 minutes idle and takes about a minute to wake. Tell your demo
    audience, or open the app 2 minutes before you present. This is a known limit, not a bug in your code.

### Secrets

- Never in Git. Set them in each service's dashboard.
- The frontend build can see only variables that start with `VITE_`, and **everything in the build is public**. Never
  put a key in a `VITE_` variable.

## Daily plan

| Session | Topic | Group work |
|---|---|---|
| Thu 25 Feb | Environments and secrets; Neon staging DB, migrations | List every variable; run `schema.sql` on staging |
| Fri 26 Feb | Render backend: build, start, health | Backend live, `/api/health` works |
| Sat 27 Feb | Cloudflare Pages frontend, CORS | Frontend live, talks to the backend |
| Mon 1 Mar | Smoke test and fix list | Test from a phone, fix, tag `v0.1-staging` |

## Lab steps

1. Make a table of every environment variable: name, local value, live value, where it is set.
2. Create the staging Neon project. Run `schema.sql`. Load the dataset.
3. Deploy the backend on Render. Set variables in the dashboard. Use `MODEL_PROVIDER=gemini` or `anthropic`.
4. Add a health route and check it in the browser.
5. Deploy the frontend on Cloudflare Pages with `VITE_API_URL` set to the Render URL.
6. Add the frontend URL to the backend's allowed CORS origins.
7. Test the main 3 questions from a phone on mobile data.
8. Put the live link at the top of your README.

## Deliverable

- Live staging link in the README and the tracker.
- A deployment section in the README: services, variables (names only) and how to redeploy.

## Checklist

- [ ] No secret in any file in Git, checked with `git log -p | grep -i key` and a quick read.
- [ ] Backend `/api/health` returns OK on the Render URL.
- [ ] Frontend loads and answers a real question on the live URL.
- [ ] CORS allows only my frontend origin, not `*` with credentials.
- [ ] The model provider on Render is a hosted one, not Ollama.
- [ ] I tested from a phone.
