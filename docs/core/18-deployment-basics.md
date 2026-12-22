# 18. Deployment basics

*Level 0 · Module F: Engineering basics · 1 hour*

Deploying means putting your app where other people can reach it on a public URL. The same code runs on your laptop and on a server, with different settings.

**Needs:** [14](14-ci-cd-and-devops.md). **Not covered:** Docker, Kubernetes, domains and DNS records in depth, cloud networking.

| Part | Where it usually goes | Free options (check current limits) |
|---|---|---|
| Static frontend (HTML, JS, CSS) | A CDN or static host | Cloudflare Pages, Netlify, GitHub Pages, Vercel |
| Backend (API) | A server or container platform | Render, Railway, Fly.io (free tiers change often) |
| Database | A managed database | Neon, Supabase (free Postgres) |
| Secrets | The host's settings page | Never in Git |

## Key ideas

- **Build then run:** a frontend is built into static files. A backend is started with a command such as `uvicorn main:app --host 0.0.0.0`.
- **Config by environment:** the same code reads `DATABASE_URL`, API keys and the allowed origin from environment variables. Dev, staging and production differ only in these.
- **CORS and URLs:** the frontend must know the backend URL, and the backend must allow the frontend's origin ([03](03-apis-rest-json.md)).
- **Health check:** a tiny route such as `/health` returning `{"ok": true}`, so the platform and you can see the app is alive.
- **Free tiers sleep.** The first request after a pause can take 30 seconds or more. Plan demos around that.
- **Logs first:** when a deploy fails, read the platform's build log and runtime log before changing code.
- **Rollback:** keep the last good version so you can go back in one click.

## Try it

1. Add a `/health` route to your milestone API. Call it with `curl`.
2. Move the CORS origin and a fake `API_KEY` into environment variables, with an `.env.example` listing the names (no values).
3. Deploy the static page from [16](16-milestone-first-api.md) to a free static host. Open the public URL on your phone.

!!! abstract "Where this leads"
    **roadmap.sh:** [Cloud Computing](https://roadmap.sh/cloud-computing), [Docker](https://roadmap.sh/docker). Nodes to look for: *Deployment strategies*, *Cloud deployment models*, *Dockerfiles*. Project idea: [Static Site Server](https://roadmap.sh/projects/static-site-server).

## Further reading

- [The Twelve-Factor App: config](https://12factor.net/config), [MDN: Deployment](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_tools/Deployment)
- [Render docs](https://render.com/docs), [Cloudflare Pages docs](https://developers.cloudflare.com/pages/)
- [School of SRE](https://linkedin.github.io/school-of-sre/) (systems design and CI/CD modules)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** follow one request from phone to CDN to API to database. Mark where each setting lives.
- **Lab (40):** Try it 1 to 3. Pairs open each other's public URL and report what breaks.
