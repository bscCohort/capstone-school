# Module 2: A chat app and your first Strands agent

**Wed 20 to Sat 23 January (4 sessions) · Level 1 · Deliverable: a chat app with a Strands agent behind it**

!!! tip "Compressed plan: 4 sessions"
    | Session | Do |
    |---|---|
    | Wed 20 Jan | Steps 1 to 3: backend project, model setting, your first `Agent` |
    | Thu 21 Jan | Step 4: FastAPI route that streams (use `curl -N` to test) |
    | Fri 22 Jan | Step 5: React page, first half (page, input, fetch) |
    | Sat 23 Jan | Step 5 second half (streaming display), Steps 6 and 7 |

## Goals

By Saturday 23 January you can:

- [x] Run a FastAPI backend and a React + Vite frontend together.
- [x] Show an answer **streaming** into the browser word by word.
- [x] Create a Strands `Agent` and call it from an API route.
- [x] Switch between Ollama, Gemini and Claude by changing one setting.

## Concepts

### Why an agent, not just a model call?

In [Module 1](llm-basics.md) you called a model. An **agent** is a loop around the model:

```mermaid
flowchart TB
  P([User prompt]) --> L[Agent loop]
  L --> M{{Ask the model}}
  M --> D{Does it want<br/>a tool?}
  D -->|yes| T[[Run the tool]]
  T --> L
  D -->|no| R([Final answer])
```

Today the agent has **no tools**, so the loop runs once. From [Module 3](tools.md) the model can ask for tools, and the loop runs
until it has enough to answer. **Strands** is the Python library that runs this loop for you. You still own the
parts that matter: the model, the tools and the prompt.

### The pieces of today's app

```mermaid
flowchart TB
  B([Browser]) --> R[React chat page<br/>Vite on port 5173]
  R ==> F[FastAPI<br/>port 8000]
  F --> A[Strands Agent]
  A --> M{{Ollama, Gemini or Claude}}
```

### Streaming

A full answer can take 20 seconds. Streaming sends pieces as they are produced, so the user sees text appear
at once. We use **Server-Sent Events (SSE)**: the server keeps the HTTP response open and writes lines that start
with `data:`. The browser reads them as they arrive.

### Dev proxy, so CORS stays out of your way

In development the page is on port 5173 and the API on 8000. Browsers treat that as two origins. Vite can forward
`/api/...` calls to the backend, so the browser thinks it is one origin. In production we handle CORS properly in
[Unit 9](../units/unit-09.md).

## Live-coding outline (45 min)

1. Create the backend folder, install packages, write `model.py` (the one-setting provider switch).
2. Write `agent.py` and call the agent from a Python shell.
3. Add a FastAPI route that streams the agent output with SSE.
4. `npm create vite`, add the proxy, write the chat component with `fetch` and a stream reader.
5. Change `MODEL_PROVIDER` and watch the same code talk to another model.

## Lab steps

### Step 1. Backend project

```text
backend/
  app/
    __init__.py
    main.py
    model.py
    agent.py
  requirements.txt
  .env.example
```

`requirements.txt`:

```text
fastapi
uvicorn[standard]
python-dotenv
strands-agents[ollama,gemini,anthropic]
```

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

!!! tip "Pin versions before Module 3"
    Strands changes quickly. After everything works, run `pip freeze | grep -i strands` and pin
    `strands-agents==<version>` so all teammates run the same version.

### Step 2. One setting to choose the model

`app/model.py`:

```python
import os

from dotenv import load_dotenv

load_dotenv()


def make_model():
    """Return a Strands model object chosen by MODEL_PROVIDER in .env."""
    provider = os.getenv("MODEL_PROVIDER", "ollama").lower()

    if provider == "ollama":
        from strands.models.ollama import OllamaModel

        return OllamaModel(
            host=os.getenv("OLLAMA_HOST", "http://localhost:11434"),
            model_id=os.getenv("OLLAMA_MODEL", "qwen3:8b"),
            # Raise the context window. Agents need 32k or more.
            options={"num_ctx": 32768},
        )

    if provider == "gemini":
        from strands.models.gemini import GeminiModel

        return GeminiModel(
            client_args={"api_key": os.environ["GEMINI_API_KEY"]},
            model_id=os.getenv("GEMINI_MODEL", "gemini-2.5-flash"),
        )

    if provider == "anthropic":
        from strands.models.anthropic import AnthropicModel

        return AnthropicModel(
            client_args={"api_key": os.environ["ANTHROPIC_API_KEY"]},
            model_id=os.getenv("ANTHROPIC_MODEL", "claude-haiku-5-5"),
            max_tokens=2048,
        )

    raise ValueError(f"Unknown MODEL_PROVIDER: {provider}")
```

!!! note "What was checked"
    The import paths `strands.models.ollama.OllamaModel`, `strands.models.gemini.GeminiModel` and
    `strands.models.anthropic.AnthropicModel`, and the `Agent(model=...)` pattern, match the current docs. Note the
    module is `gemini`, not `google`. Check that `options={"num_ctx": ...}` takes effect on your Ollama
    version by sending a long prompt. `claude-haiku-5-5` is the model id listed on Anthropic's models page in December 2026.

`.env.example` (copy to `.env` and fill in; never commit `.env`):

```bash
MODEL_PROVIDER=ollama
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=qwen3:8b
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
ANTHROPIC_API_KEY=
ANTHROPIC_MODEL=claude-haiku-5-5
```

### Step 3. The agent

`app/agent.py`:

```python
from strands import Agent

from app.model import make_model

SYSTEM_PROMPT = """You are a helpful assistant for students.
Answer in simple English. Keep answers under 5 sentences unless asked for more.
If you do not know something, say so."""


def make_agent() -> Agent:
    return Agent(
        model=make_model(),
        system_prompt=SYSTEM_PROMPT,
        callback_handler=None,  # do not print to the server terminal
    )
```

Try it first without a server:

```python
# python -i
from app.agent import make_agent
agent = make_agent()
result = agent("Explain an API in one line.")
print(result)
```

### Step 4. FastAPI route that streams

`app/main.py`:

```python
import json

from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from app.agent import make_agent

app = FastAPI(title="Agent app")

# One agent per chat session, so each person keeps their own history.
agents: dict[str, object] = {}


class ChatRequest(BaseModel):
    session_id: str
    message: str


@app.get("/api/health")
def health():
    return {"ok": True}


@app.post("/api/chat")
async def chat(req: ChatRequest):
    agent = agents.setdefault(req.session_id, make_agent())

    async def event_stream():
        try:
            async for event in agent.stream_async(req.message):
                text = event.get("data")
                if text:
                    yield f"data: {json.dumps({'text': text})}\n\n"
        except Exception as exc:  # show a friendly error, not a crash
            yield f"data: {json.dumps({'error': str(exc)})}\n\n"
        yield "data: [DONE]\n\n"

    return StreamingResponse(event_stream(), media_type="text/event-stream")
```

Run it:

```bash
uvicorn app.main:app --reload --port 8000
```

Open `http://localhost:8000/docs`. This is the automatic API page FastAPI builds. Call `/api/health` from there.

!!! note "About `stream_async`"
    `agent.stream_async(prompt)` is an async iterator of event dictionaries. Text pieces arrive under the key
    `"data"`; the final event has a `"result"` key. This matches the Strands docs example for Ollama
    (December 2026). Other event keys exist (tool events); we use them in Module 3.

### Step 5. React frontend

```bash
cd ..    # back to the project root
npm create vite@latest frontend -- --template react
cd frontend
npm install
```

`vite.config.js`:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:8000",
    },
  },
});
```

`src/Chat.jsx`:

```jsx
import { useRef, useState } from "react";

const sessionId = crypto.randomUUID();

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setBusy(true);
    setMessages((m) => [...m, { role: "user", text }, { role: "bot", text: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionId, message: text }),
      });
      if (!res.ok || !res.body) throw new Error(`Server said ${res.status}`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const parts = buffer.split("\n\n");
        buffer = parts.pop(); // keep the unfinished piece
        for (const part of parts) {
          if (!part.startsWith("data: ")) continue;
          const payload = part.slice(6);
          if (payload === "[DONE]") continue;
          const obj = JSON.parse(payload);
          const add = obj.text ?? (obj.error ? `\n[error: ${obj.error}]` : "");
          setMessages((m) => {
            const copy = [...m];
            const last = copy[copy.length - 1];
            copy[copy.length - 1] = { ...last, text: last.text + add };
            return copy;
          });
        }
      }
    } catch (err) {
      setMessages((m) => [...m, { role: "bot", text: `Something went wrong: ${err.message}` }]);
    } finally {
      setBusy(false);
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div style={{ maxWidth: 640, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>Agent chat</h1>
      <div>
        {messages.map((m, i) => (
          <p key={i} style={{ background: m.role === "user" ? "#e8eaf6" : "#f5f5f5", padding: 8 }}>
            <b>{m.role === "user" ? "You" : "Agent"}:</b> {m.text}
          </p>
        ))}
        <div ref={endRef} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something"
          style={{ width: "75%" }}
        />
        <button disabled={busy}>{busy ? "Thinking..." : "Send"}</button>
      </form>
    </div>
  );
}
```

Use it in `src/App.jsx`:

```jsx
import Chat from "./Chat";

export default function App() {
  return <Chat />;
}
```

```bash
npm run dev
```

Open `http://localhost:5173` and chat. You should see the answer appear piece by piece.

### Step 6. Switch the model

Stop the backend, change `MODEL_PROVIDER` in `.env`, start it again, and ask the same question.

| Provider | In `.env` | Cost |
|---|---|---|
| Ollama (local) | `MODEL_PROVIDER=ollama` | Free |
| Gemini | `MODEL_PROVIDER=gemini` + `GEMINI_API_KEY` | Free tier, daily limits |
| Claude Haiku | `MODEL_PROVIDER=anthropic` + `ANTHROPIC_API_KEY` | Paid, shared key from the instructor |

Write down in your exit note: which model was fastest, and which gave the best answer?

### Step 7. Commit and PR

```bash
git checkout -b feat/chat-app
git add backend frontend
git status          # check that .env is NOT listed
git commit -m "feat: streaming chat with strands agent"
```

!!! danger "Check before every push"
    Run `git status` and read the list. If `.env` appears, stop and fix `.gitignore` first.

## Deliverable

- Chat app: React page streams answers from a FastAPI route backed by a Strands `Agent`.
- `MODEL_PROVIDER` switches the model without code changes.
- A merged PR with a one-line exit note.

## Checklist

- [ ] `http://localhost:8000/docs` opens and `/api/health` returns `{"ok": true}`.
- [ ] The chat page streams text, not all at once.
- [ ] I changed `MODEL_PROVIDER` and the same code still worked.
- [ ] Each browser tab keeps its own history (session id).
- [ ] No `.env` or key in my commit.
- [ ] My PR is merged and I wrote my exit notes.

## Common problems

| Problem | Likely cause |
|---|---|
| `ModuleNotFoundError: strands.models.ollama` | Installed without the extra. Run `pip install 'strands-agents[ollama]'` |
| Page shows the whole answer at the end | A proxy or `--reload` buffer; test with `curl -N` against port 8000 |
| `Connection refused` to Ollama | Ollama is not running |
| `CORS` error in the console | You called port 8000 directly. Use `/api/...` through the Vite proxy |
| Answer is cut mid-sentence | `max_tokens` too small, or context window too small |
