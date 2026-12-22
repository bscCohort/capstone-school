# 15. Python for people who know JavaScript

*Level 0 · Module E: Bridge to your project · 1 hour*

Many AI and backend projects use Python. If you know JS you already know the ideas. This page maps the syntax.

**Needs:** [04](04-terminal-and-tools.md). **Not covered:** classes, decorators in depth, async (learn them when a project needs them).

| Idea | JavaScript | Python |
|---|---|---|
| Variable | `const price = 1450;` | `price = 1450` |
| Function | `const add = (a, b) => a + b;` | `def add(a: int, b: int) -> int:`<br>`    return a + b` |
| List | `[1, 2, 3].map(x => x * 2)` | `[x * 2 for x in [1, 2, 3]]` |
| Object | `{ crop: "onion" }` | `{"crop": "onion"}` (a `dict`) |
| Loop | `for (const c of crops) { ... }` | `for c in crops:` then an indented block |
| String format | `` `Price: ${price}` `` | `f"Price: {price}"` |
| Nothing | `null`, `undefined` | `None` |
| Import | `import fs from "fs"` | `import json` or `from pathlib import Path` |
| Print | `console.log(x)` | `print(x)` |
| JSON | `JSON.parse(text)` | `json.loads(text)` |

## Key ideas

- **Indentation is the syntax.** Four spaces replace `{ }`.
- **Type hints** (`name: str`) do not run checks by themselves, but FastAPI and Strands read them to validate input and describe tools.
- **Docstrings** (`"""text"""` under a function) are read by humans, and by tools such as FastAPI and AI agents that describe your functions.
- **Virtual environment:** every project gets its own `.venv` ([page 04](04-terminal-and-tools.md)).
- **No semicolons, no `===`.** Use `==`, `and`, `or`, `not`.

## Try it

1. Convert this to Python: `function total(prices) { return prices.reduce((a, b) => a + b, 0); }` (hint: `sum`).
2. With `pip install httpx`, fetch the Open-Meteo URL from [page 03](03-apis-rest-json.md) with `httpx.get(url).json()` and print the temperature.
3. Write `def best_price(prices: dict[str, int]) -> str:` with a docstring that returns the market with the highest price. Test it with two calls.

## Practice here

<div class="lab" data-kind="python" data-src="data/py-15.json"></div>

!!! abstract "Where this leads"
    **roadmap.sh:** [Python](https://roadmap.sh/python). Nodes to look for: *Learn the basics*, *FastAPI*, *Pydantic*.

## Further reading

- [The Python tutorial](https://docs.python.org/3/tutorial/), [Learn X in Y minutes: Python](https://learnxinyminutes.com/python/)
- [School of SRE: Python and the web](https://linkedin.github.io/school-of-sre/level101/python_web/intro/)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** live-translate one 10 line JS function line by line. Point out each difference in the table.
- **Lab (40):** Try it 1 to 3. Remaining time: fix any machine that cannot run Python or Node.
