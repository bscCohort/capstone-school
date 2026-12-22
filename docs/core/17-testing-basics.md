# 17. Testing basics

*Level 0 · Module F: Engineering basics · 1 hour*

A test is code that checks your code, so you find bugs before users do. Write a few good ones and run them on every push.

**Needs:** [13](13-git-and-pull-requests.md), [14](14-ci-cd-and-devops.md). **Not covered:** load testing, mutation testing, test-driven development in depth.

```mermaid
flowchart TB
  E[Few end-to-end tests<br/>whole app, slow]
  I[Some integration tests<br/>API plus database]
  U[Many unit tests<br/>one function, fast]
  E --- I --- U
```

## Key ideas

- **Unit test:** one function, no network, runs in milliseconds. **Integration test:** several parts together, for example a route and a database. **End-to-end test:** a real browser clicking through the app.
- **Shape:** many unit tests, some integration, few end-to-end. Slow tests get skipped, so keep most of them fast.
- **Arrange, act, assert:** set up inputs, call the code, check the result.
- **What to test first:** the money path (the feature users came for), edge cases (empty input, zero, very long text), and every bug you fix, so it cannot return.
- **Fakes:** replace slow or paid things (network, a model API) with a stub so tests are fast and free.
- **CI runs them** on every pull request, so a red test blocks the merge.
- Tools: Python `pytest`, JavaScript `Vitest` or `Jest`, browser `Playwright`.

## Try it

1. Write `def add_gst(price, rate): return price * (1 + rate / 100)`. Add three `pytest` tests: normal, zero price, rate 0.
2. Make one test fail on purpose. Read the failure message, then fix the code.
3. Test your milestone API from [16](16-milestone-first-api.md) with FastAPI's `TestClient`: one test for `200`, one for `404`.

## Practice here

<div class="lab" data-kind="python" data-src="data/py-17.json"></div>

!!! abstract "Where this leads"
    **roadmap.sh:** [Backend (beginner path)](https://roadmap.sh/backend?r=backend-beginner), [QA](https://roadmap.sh/qa). Nodes to look for: *Unit testing*, *Integration testing*, *Functional testing*.

## Further reading

- [pytest docs](https://docs.pytest.org/en/stable/getting-started.html), [Vitest guide](https://vitest.dev/guide/), [FastAPI testing](https://fastapi.tiangolo.com/tutorial/testing/)
- [Google Testing Blog](https://testing.googleblog.com/), [Playwright](https://playwright.dev/)
- [School of SRE](https://linkedin.github.io/school-of-sre/) (Python and the web module)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** draw the pyramid. Show one flaky end-to-end test and one stable unit test.
- **Lab (40):** Try it 1 to 3. Pairs trade code and write one test for each other's function.
