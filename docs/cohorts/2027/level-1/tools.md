# Module 3: Tools

**Mon 25 to Thu 28 January (3 sessions) · Level 1 · Deliverable: the Kisan helper gets 4 tools**

!!! tip "Compressed plan: 3 sessions"
    | Session | Do | If short on time |
    |---|---|---|
    | Mon 25 Jan | Steps 1 to 3: toy tool, weather tool | Do these two first. They need no key |
    | Wed 27 Jan | Steps 4 and 5: mandi price tool, database tool | Use sample rows if your data.gov.in key is not ready |
    | Thu 28 Jan | Steps 6 to 8: compare tool, put tools on the agent, tool trail | Step 9 (structured output) and Step 10 are stretch |

## Goals

By Thursday 28 January you can:

- [x] Write a Strands tool with the `@tool` decorator and explain why the docstring matters.
- [x] Make a tool that calls a **live external API** (mandi prices and weather).
- [x] Make a tool that **reads your own Postgres database** safely.
- [x] Return a **structured answer** (a Pydantic object) instead of free text.
- [x] See which tools the agent called for a question.

We build the [Kisan helper reference demo](../reference-demo.md) in Modules 3 and 4. Read its page first for the big
picture.

## Concepts

### A tool is a function the model may ask you to run

The model never runs code. It can only **ask**. Your program runs the function and sends the result back.

```mermaid
sequenceDiagram
  autonumber
  participant U as User
  participant A as Agent loop
  participant M as Model
  participant T as Your tool
  U->>A: Should I sell onions this week?
  A->>M: question + list of tools
  M-->>A: call get_mandi_prices("Onion", "Odisha")
  A->>T: run function
  T-->>A: rows of prices
  A->>M: here are the prices
  M-->>A: final answer in plain words
  A-->>U: answer
```

### Why the docstring matters

Strands builds the tool description from your **function name, type hints and docstring**. The model reads this
text to decide **when** to call the tool and **what to pass**. A vague docstring means wrong calls.

```python
@tool
def get_mandi_prices(commodity: str, state: str) -> str:
    """Get today's mandi (market) prices for a crop in one state.

    Args:
        commodity: Crop name in English, for example "Onion" or "Tomato".
        state: Indian state name, for example "Odisha".
    """
```

### Good tool design (the rules we use all term)

| Rule | Why |
|---|---|
| One clear job per tool | The model picks the right tool more often |
| Small, typed inputs | Fewer chances for a wrong argument |
| Return **short** results (top 5 to 10 rows) | Every character of a tool result costs tokens and fills the context |
| Return a clear message on failure, do not crash | The agent can tell the user or try something else |
| **Read-only by default** | A tool that can only read cannot do damage |
| Never trust inputs blindly | The model can be tricked. We cover this in [Module 4](knowledge-and-safe-writes.md) |

## Live-coding outline (45 min)

1. A toy tool (`letter_counter`), run it, show that the docstring changes behaviour.
2. `get_weather_forecast` with Open-Meteo (no key). Show how the agent combines it with text.
3. `get_mandi_prices` with data.gov.in (key in `.env`).
4. A database tool: `list_my_stock` with a read-only connection and a parameterised query.
5. Print which tools were used. Show a structured-output answer.

## Lab steps

### Step 1. Add packages

```text
# backend/requirements.txt  (add)
httpx
psycopg[binary]
```

```bash
pip install -r requirements.txt
```

### Step 2. Toy tool, to see the loop

`app/tools/__init__.py` (empty file) and `app/tools/toy.py`:

```python
from strands import tool


@tool
def letter_counter(word: str, letter: str) -> int:
    """Count how many times one letter appears in a word.

    Args:
        word: The word to search in.
        letter: A single letter to count.
    """
    if len(letter) != 1:
        raise ValueError("letter must be a single character")
    return word.lower().count(letter.lower())
```

```python
from strands import Agent
from app.model import make_model
from app.tools.toy import letter_counter

agent = Agent(model=make_model(), tools=[letter_counter])
agent('How many letter R are in "strawberry"?')
```

This is the exact pattern from the Strands quickstart. Now change the docstring to something wrong and watch the
agent misuse the tool.

### Step 3. Weather tool (Open-Meteo, no key)

`app/tools/weather.py`:

```python
import httpx
from strands import tool

GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search"
FORECAST_URL = "https://api.open-meteo.com/v1/forecast"


@tool
def get_weather_forecast(place: str, days: int = 5) -> str:
    """Get the daily weather forecast for a place in India.

    Args:
        place: Town or city name, for example "Berhampur".
        days: Number of days to forecast, from 1 to 7.
    """
    days = max(1, min(days, 7))
    try:
        geo = httpx.get(GEOCODE_URL, params={"name": place, "count": 1, "country_code": "IN"}, timeout=15)
        geo.raise_for_status()
        results = geo.json().get("results") or []
        if not results:
            return f"Could not find a place called {place}."
        loc = results[0]

        fc = httpx.get(
            FORECAST_URL,
            params={
                "latitude": loc["latitude"],
                "longitude": loc["longitude"],
                "daily": "temperature_2m_max,temperature_2m_min,precipitation_sum",
                "timezone": "Asia/Kolkata",
                "forecast_days": days,
            },
            timeout=15,
        )
        fc.raise_for_status()
        d = fc.json()["daily"]
        lines = [
            f"{d['time'][i]}: {d['temperature_2m_min'][i]} to {d['temperature_2m_max'][i]} C, "
            f"rain {d['precipitation_sum'][i]} mm"
            for i in range(len(d["time"]))
        ]
        return f"Forecast for {loc['name']}, {loc.get('admin1', '')}:\n" + "\n".join(lines)
    except httpx.HTTPError as exc:
        return f"Weather service is not reachable right now ({exc.__class__.__name__}). Try again later."
```

Open-Meteo needs no key, but it is **free for non-commercial use** and asks for attribution. See
[Agriculture domain](../domains/agriculture.md) for limits.

### Step 4. Mandi price tool (data.gov.in, key needed)

First get a key: log in at [data.gov.in](https://data.gov.in), open "My Account", and generate an API key.
Put it in `.env` as `DATA_GOV_API_KEY`. The shared sample key returns only 10 records, so use your own.

`app/tools/mandi.py`:

```python
import os

import httpx
from strands import tool

RESOURCE_ID = "9ef84268-d588-465a-a308-a864a43d0070"  # Agmarknet daily prices
URL = f"https://api.data.gov.in/resource/{RESOURCE_ID}"


@tool
def get_mandi_prices(commodity: str, state: str, limit: int = 8) -> str:
    """Get recent mandi (wholesale market) prices for one crop in one state.
    Prices are in rupees per quintal (100 kg).

    Args:
        commodity: Crop name in English, for example "Onion".
        state: Indian state name, for example "Odisha".
        limit: How many market rows to return, 1 to 15.
    """
    limit = max(1, min(limit, 15))
    key = os.getenv("DATA_GOV_API_KEY")
    if not key:
        return "No DATA_GOV_API_KEY is set on the server."
    try:
        resp = httpx.get(
            URL,
            params={
                "api-key": key,
                "format": "json",
                "limit": 100,
                "filters[state.keyword]": state,
                "filters[commodity]": commodity,
            },
            timeout=30,
        )
        resp.raise_for_status()
        records = resp.json().get("records", [])
    except httpx.HTTPError as exc:
        return f"Price service is not reachable right now ({exc.__class__.__name__})."

    if not records:
        return f"No price rows found for {commodity} in {state}."

    rows = []
    for r in records[:limit]:
        rows.append(
            f"{r.get('arrival_date')} | {r.get('market')}, {r.get('district')} | "
            f"min {r.get('min_price')} / modal {r.get('modal_price')} / max {r.get('max_price')}"
        )
    return f"Mandi prices for {commodity} in {state} (Rs per quintal):\n" + "\n".join(rows)
```

!!! warning "Check the filter and field names"
    The resource id comes from the data.gov.in API page for Agmarknet. The filter names
    (`filters[state.keyword]`, `filters[commodity]`) and the record fields (`market`, `district`, `modal_price`,
    `arrival_date`) can differ from the live API. Open the API page for the
    resource id, call it once with `curl`, read the real JSON, and fix the names before the lab. Each key is
    capped at 1,000 rows per call.

### Step 5. Database tool (read-only)

Create a free project at [neon.com](https://neon.com), copy the connection string, and put it in `.env` as
`DATABASE_URL`. Create the table and some rows in the Neon SQL editor:

```sql
CREATE TABLE IF NOT EXISTS farmer_stock (
  id          SERIAL PRIMARY KEY,
  farmer_name TEXT NOT NULL,
  crop        TEXT NOT NULL,
  quantity_kg INTEGER NOT NULL,
  location    TEXT NOT NULL,
  harvested_on DATE NOT NULL
);

INSERT INTO farmer_stock (farmer_name, crop, quantity_kg, location, harvested_on) VALUES
  ('Ramesh', 'Onion',  1200, 'Berhampur', '2027-01-05'),
  ('Ramesh', 'Potato',  800, 'Berhampur', '2027-01-02'),
  ('Sita',   'Onion',   500, 'Aska',      '2027-01-10');
```

`app/tools/stock.py`:

```python
import os

import psycopg
from psycopg.rows import dict_row
from strands import tool


def _connect():
    conn = psycopg.connect(os.environ["DATABASE_URL"], row_factory=dict_row)
    conn.read_only = True  # the database refuses any write on this connection
    return conn


@tool
def list_my_stock(farmer_name: str) -> str:
    """List the crops a farmer has in stock, with quantity and location.

    Args:
        farmer_name: First name of the farmer, for example "Ramesh".
    """
    try:
        with _connect() as conn:
            rows = conn.execute(
                "SELECT crop, quantity_kg, location, harvested_on "
                "FROM farmer_stock WHERE farmer_name ILIKE %s ORDER BY harvested_on DESC LIMIT 20",
                (farmer_name,),   # parameters, never string formatting
            ).fetchall()
    except psycopg.Error as exc:
        return f"Database error: {exc.__class__.__name__}"

    if not rows:
        return f"No stock records for {farmer_name}."
    return "\n".join(
        f"{r['crop']}: {r['quantity_kg']} kg at {r['location']}, harvested {r['harvested_on']}" for r in rows
    )
```

!!! danger "Never build SQL with f-strings"
    `f"... WHERE name = '{farmer_name}'"` lets the model (or a user who tricks it) inject SQL. Always pass values
    as parameters (`%s` with a tuple). Read about this in your DBMS notes: it is SQL injection. In Neon you can
    also create a **read-only role** and use its connection string for the agent.

### Step 6. A fourth tool: compare markets (pure Python)

`app/tools/compare.py`:

```python
from strands import tool


@tool
def price_spread(prices_modal: list[float]) -> str:
    """Summarise a list of modal prices: lowest, highest, average and the gap.

    Args:
        prices_modal: Modal prices in rupees per quintal from different markets.
    """
    if not prices_modal:
        return "No prices given."
    lo, hi = min(prices_modal), max(prices_modal)
    avg = sum(prices_modal) / len(prices_modal)
    return f"lowest {lo:.0f}, highest {hi:.0f}, average {avg:.0f}, gap {hi - lo:.0f} Rs per quintal"
```

### Step 7. Put the tools on the agent

`app/agent.py`:

```python
from strands import Agent

from app.model import make_model
from app.tools.compare import price_spread
from app.tools.mandi import get_mandi_prices
from app.tools.stock import list_my_stock
from app.tools.weather import get_weather_forecast

SYSTEM_PROMPT = """You are the Kisan helper, an assistant for Indian farmers.
Use tools to get real prices, weather and the farmer's own stock. Never invent prices.
Say which market and date a price comes from. If a tool fails, say so plainly.
Give information, not a guarantee. Keep answers short and in simple English."""

TOOLS = [get_mandi_prices, get_weather_forecast, list_my_stock, price_spread]


def make_agent() -> Agent:
    return Agent(
        model=make_model(),
        system_prompt=SYSTEM_PROMPT,
        tools=TOOLS,
        callback_handler=None,
    )
```

Ask: "Ramesh has onions. Should he sell this week? Use prices for Odisha and the forecast for Berhampur."

### Step 8. See which tools were used

```python
result = agent("What is the onion price in Odisha?")
print(result)
print("tools used:", list(result.metrics.tool_metrics.keys()))
```

`result.metrics.tool_metrics` is a dictionary keyed by tool name; the docs read `.success_count` from it. Show this
trail to the user in the chat page. It builds trust ("the answer came from these tools").

!!! note "Live tool-call events"
    Streaming emits tool-call events (to show "calling get_mandi_prices..." as it happens), with an
    event of `type == "tool_use_stream"` in the docs example. Try `print(event)` inside the `stream_async` loop in the lab and read what you get.

### Step 9. Structured output

Sometimes your **code** needs the answer, not a human. Ask for an object:

```python
from typing import Literal

from pydantic import BaseModel, Field


class SellAdvice(BaseModel):
    """A short sell-or-wait recommendation."""

    action: Literal["sell_now", "wait", "unsure"] = Field(description="What the farmer should do")
    reason: str = Field(description="One sentence reason")
    best_market: str | None = Field(default=None, description="Market with the best modal price")


result = agent(
    "Ramesh has 1200 kg of onions in Berhampur. Sell or wait?",
    structured_output_model=SellAdvice,
)
advice: SellAdvice = result.structured_output
print(advice.action, "-", advice.reason)
```

This form (`structured_output_model=` and `result.structured_output`) is from the Strands structured output docs.
If the model cannot fill the schema, Strands raises `StructuredOutputException`; catch it and fall back to text.

### Step 10. Add a "tool trail" to the chat API (optional, start now)

Return `tools_used` at the end of the stream so the React page can show small tags under the answer. Keep it
simple: send one last SSE line `data: {"tools": ["get_mandi_prices"]}` after the text.

## Deliverable

- The Kisan helper agent has **4 tools**: `get_mandi_prices`, `get_weather_forecast`, `list_my_stock`,
  `price_spread`.
- Each tool has a clear docstring, a short result, and a friendly error.
- A merged PR per tool is ideal (4 small PRs beat 1 large one).

## Checklist

- [ ] My `.env` has `DATA_GOV_API_KEY` and `DATABASE_URL`, and neither is in Git.
- [ ] I can explain why the docstring changes the agent's behaviour.
- [ ] My database tool uses a parameterised query on a read-only connection.
- [ ] I can print `tool_metrics` and name the tools the agent used.
- [ ] I got one `SellAdvice` object back with `structured_output_model`.
- [ ] I wrote my exit notes and my PRs are merged.

## Common problems

| Problem | Likely cause |
|---|---|
| Agent never calls the tool | Weak docstring, or the local model does not support tools (`ollama show`) |
| Agent calls the tool with a wrong argument | Rename the parameter, add an example in the docstring |
| Tool works alone, fails in the agent | Check types: the model may pass a string where you expect a number |
| `psycopg.OperationalError` | Wrong `DATABASE_URL`, or Neon was asleep. Retry once |
| Answer ignores tool result | Result too long or messy. Return fewer, cleaner rows |
