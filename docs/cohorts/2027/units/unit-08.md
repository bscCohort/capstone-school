# Unit 8: Testing

**Sat 20 to Wed 24 February · Phase: Testing · Deliverable: CI green on every PR**

Full recipes are in the [Testing guide](../testing.md). This page is the plan for the unit.

## Goals

- [x] Write `pytest` tests for your tools and your API routes.
- [x] Write `Vitest` tests for the chat page.
- [x] Turn your 10 test questions into an **eval set** and record a first score.
- [x] Run all of it in **GitHub Actions** on every pull request, without spending tokens.

## Concepts

### Three kinds of test, three jobs

| Kind | What it checks | Needs a model? | Runs in CI? |
|---|---|---|---|
| Unit test (`pytest`, `Vitest`) | One function or one component | No | Yes, every PR |
| API test (`pytest` with FastAPI `TestClient`) | A route with a **fake agent** | No | Yes, every PR |
| Eval (your question set) | Does the real agent answer correctly? | **Yes** | Manually, or on a schedule |

Why not run the real model in CI? It costs tokens, it is slow, and the answer changes a little each time. So CI
tests the code around the model. The **eval** tests the model behaviour and you run it on purpose and record the
score.

### What an eval is

A list of questions with an expected result. For each one you check:

1. Did the agent call the **right tool**?
2. Does the answer **contain** the facts it must contain (a number, a name, a warning)?
3. Does it **refuse** things it must refuse?

Score = passed / total. It is a number you can improve and track from session to session, just like a test suite.

## Daily plan

| Session | Class topic | Group work |
|---|---|---|
| Sat 20 Feb | Why tests, `pytest` basics, testing a tool; fake agent and `TestClient` for routes | Tests for every tool; route tests |
| Mon 22 Feb | `Vitest` and a mocked `fetch` | Chat page tests |
| Tue 23 Feb | Eval set: format, runner, first score | Write 10 to 20 questions, run them |
| Wed 24 Feb | GitHub Actions CI | CI green on a PR |

## Lab steps

1. Create `backend/tests/` and write one test per tool, with the external call **mocked** (no live API in tests).
2. Test one route with a fake agent (see the guide).
3. Create `frontend/src/Chat.test.jsx` with one test: typing and sending shows the reply.
4. Create `evals/questions.json` (10 to 20 rows) and `evals/run_evals.py`. Run it. Save the first result in
   `evals/results/`.
5. Add `.github/workflows/ci.yml` with backend and frontend jobs. Pin every action to a full commit SHA.
6. Open a PR. Fix it until CI is green. Turn on "require status checks" for `main`.

## Deliverable

- CI green on every PR.
- `evals/questions.json`, `evals/run_evals.py`, and a first **eval score** committed with the date and model name.

## Checklist

- [ ] Every tool has at least one test, and no test calls a live API.
- [ ] Route tests use a fake agent and need no key.
- [ ] `npm test` and `pytest` both pass locally.
- [ ] Eval set has at least 10 questions, with expected tools and expected facts.
- [ ] Eval score is in the repo with the date and `MODEL_PROVIDER`.
- [ ] CI uses full SHA pins and has no secrets in the file.
- [ ] `main` requires CI to pass.
