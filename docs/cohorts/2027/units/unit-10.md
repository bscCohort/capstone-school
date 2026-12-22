# Unit 10: Hardening

**2 to 4 March · Phase: Hardening · Deliverable: eval score recorded, caps in place**

## Goals

- [x] Add **rate limits** so one user (or a loop) cannot burn your quota.
- [x] Add **spending and token caps** for hosted models.
- [x] Add useful **logging** and show errors to users in plain words.
- [x] Re-run your **eval** and record the score.
- [x] Stretch: add **MCP** or a **second agent** (dropped first if you are behind).

## Concepts

### What can go wrong in a live agent app

| Risk | Example | Defence |
|---|---|---|
| Runaway loop | Agent keeps calling a tool | Limit the number of steps per request |
| Abuse | Someone sends 1,000 questions | Rate limit per IP and per session |
| Big bill | Long chat history on a paid model | Max tokens per call; hard cap in the provider's dashboard |
| Leaking a key | Key printed in a log or error | Never log headers or env values; scrub errors |
| Bad answer shown raw | Stack trace on screen | Friendly error message, details only in logs |
| Injection | Document tells agent to do something | Confirm step, least privilege, tests that try to break it |

### Limits in code

Strands lets you pass limits on a run. The docs example uses `limits={"turns": 6}` with `stream_async`. Use
something like it to stop runaway loops.

```python
async for event in agent.stream_async(message, limits={"turns": 6}):
    ...
```

!!! note "Check the signature"
    The `limits` argument is from the Strands docs example (SDK v1.70.0). Check the current signature in the API reference, and test that the run really stops.

A simple per-IP rate limit in FastAPI without extra libraries:

```python
import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request

HITS: dict[str, deque] = defaultdict(deque)
LIMIT, WINDOW = 20, 60  # 20 requests per 60 seconds


def check_rate(request: Request):
    ip = request.client.host if request.client else "unknown"
    now = time.time()
    q = HITS[ip]
    while q and now - q[0] > WINDOW:
        q.popleft()
    if len(q) >= LIMIT:
        raise HTTPException(429, "Too many requests. Please wait a minute.")
    q.append(now)
```

Use it as a dependency: `@app.post("/api/chat", dependencies=[Depends(check_rate)])`. This resets when the server
restarts and works for one server only. That is fine for a class project.

### Spending caps

- For a shared Claude key: the instructor sets a hard monthly limit in the console. You still count tokens.
- For your own Gemini key: watch the daily limit; fall back to cached answers or Ollama locally.
- In code: set `max_tokens`, keep a `daily_tokens` counter in Postgres, and refuse politely over the limit.

### Logging that helps

Log one line per request: time, session id (not names), tool names used, token counts, duration, error type.
Never log keys, full database URLs or other people's personal data.

```python
import logging

log = logging.getLogger("agent")
log.info("chat session=%s tools=%s ms=%d", session_id, tools_used, elapsed_ms)
```

## Daily plan

| Session | Topic | Group work |
|---|---|---|
| Tue 2 Mar | Failure modes: what breaks live; rate limits and turn limits | Write a list of 5 risks; add limits, test with a loop |
| Wed 3 Mar | Caps and token counters; logging and error messages | Daily token counter; friendly errors in the UI |
| Thu 4 Mar | Re-run eval, record, discuss | Update `evals/results/` |

## Stretch (only if you are on track)

- **MCP:** connect an existing MCP server as a tool source. The Strands docs show a Python `MCPClient` passed into
  `tools=[...]`. Start from the [MCP tools page](https://strandsagents.com/docs/user-guide/sdk/tools/mcp-tools/).
- **Second agent:** a second agent used as a tool by the first, for example a "fact checker" agent. See the
  multi-agent patterns page ("agents as tools").

## Deliverable

- Rate limit, turn limit and token cap in the code, each with a test.
- Updated eval score in the repo.
- Friendly errors: no stack traces reach the browser.

## Checklist

- [ ] A burst of 30 requests gets a 429 on the 21st.
- [ ] The agent stops after the turn limit in a deliberate loop test.
- [ ] No key or full URL appears in logs (grep to check).
- [ ] Unplugging the API shows a clear message on screen.
- [ ] Eval score is recorded with the date and model.
- [ ] Stretch goal is done or consciously dropped (write the reason).
