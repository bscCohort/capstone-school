# Module 1: What an LLM is, and calling one from Python

**Mon 18 and Tue 19 January (2 sessions) · Level 1 · Deliverable: a CLI chatbot and your first merged PR**

!!! tip "Compressed plan: 2 sessions"
    | Session | Do | Skip or move to homework |
    |---|---|---|
    | Mon 18 Jan | Concepts, live coding, Steps 1 to 3 (setup, curl, Python call) | Step 5 experiments |
    | Tue 19 Jan | Step 4 (conversation), Step 6 (Git and PR, quick: you did it in [Level 0](../../../core/13-git-and-pull-requests.md)) | Extra experiments |

## Goals

By Tuesday you can:

- [x] Explain in your own words: token, context window, prompt, temperature, cost per call.
- [x] Call a local model from Python using plain HTTP (no framework yet, so nothing is hidden).
- [x] Keep a conversation by sending the message history each time.
- [x] Print how many tokens each call used.
- [x] Open a pull request on a real repo and get it merged.

## Concepts

### What is an LLM?

A **large language model** is a program that takes text in and predicts the next piece of text, again and again,
until it stops. It does not "look things up". It does not "know" today's date or your database. It only continues
text in a way that looks right, based on what it saw in training.

!!! example "Why this matters for agents"
    If the model does not know today's onion price in Berhampur, it will happily make one up. Agents fix this by
    letting the model **call a tool** (a function) that fetches the real number. That is the whole course.

### Tokens

The model does not read letters or words. It reads **tokens**: pieces of text, often part of a word. In English one
token is about 4 characters. Hindi and Odia text uses **more tokens per word**, so the same sentence costs more.

| Text | Roughly |
|---|---|
| "Hello" | 1 token |
| "Berhampur" | 3 tokens |
| 1 page of English | about 500 tokens |

### Context window

The **context window** is how much text the model can see at once: your question, the earlier chat, the tool
descriptions and the tool results, all together. If the total is bigger than the window, old text is dropped or the
call fails. Local models often start with a small window, so we raise it in [Module 2](chat-and-agent.md).

### Prompts: system, user, assistant

```mermaid
flowchart TB
  S[system message<br/>rules and role] --> M{{Model}}
  U[user message<br/>the question] --> M
  H[earlier messages<br/>the history] --> M
  M --> A[assistant message<br/>the reply]
  A -.-> H
```

The model has **no memory** between calls. To "remember" the chat, your code sends the whole history every time.
The dotted arrow is your code adding the reply to the history.

### Temperature

Temperature controls randomness. Low (0 to 0.3) gives steady answers, good for tools and data. High (0.8 and up)
gives creative answers. For agents, start low.

### Cost

Hosted models charge **per million tokens**, for input and output separately. Local models cost nothing but time
and electricity. We always count tokens so the habit is there before the bills are. See
[Models and costs](../models-and-costs.md).

## Live-coding outline (45 min)

1. Open a terminal, run `ollama run qwen3:8b`, chat for two minutes. Notice it forgets nothing *inside* the session
   and everything when you exit.
2. Call the same model with `curl`, then with Python `httpx`.
3. Read the token counts in the response.
4. Add a `while True` loop and a `messages` list: now it remembers.
5. Add a system message and see the style change.
6. Make a branch, commit, push, open a PR.

## Lab steps

### Step 1. Project folder and virtual environment

```bash
mkdir week1-chat && cd week1-chat
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\Activate.ps1
pip install httpx
git init
```

Create a `.gitignore` with these lines before your first commit:

```text
.venv/
.env
__pycache__/
```

### Step 2. One call with curl

```bash
curl http://localhost:11434/api/chat -d '{
  "model": "qwen3:8b",
  "messages": [{"role": "user", "content": "What is a token? Answer in one line."}],
  "stream": false
}'
```

Read the JSON that comes back. Find `message.content`, `prompt_eval_count` (input tokens) and `eval_count`
(output tokens).

### Step 3. One call with Python

Create `chat.py`:

```python
import httpx

OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL = "qwen3:8b"


def ask(messages: list[dict]) -> dict:
    response = httpx.post(
        OLLAMA_URL,
        json={"model": MODEL, "messages": messages, "stream": False},
        timeout=120,
    )
    response.raise_for_status()
    return response.json()


if __name__ == "__main__":
    data = ask([{"role": "user", "content": "What is a token? Answer in one line."}])
    print(data["message"]["content"])
    print("input tokens:", data.get("prompt_eval_count"))
    print("output tokens:", data.get("eval_count"))
```

```bash
python chat.py
```

### Step 4. Make it a conversation

Replace the `__main__` block with a loop that keeps history:

```python
if __name__ == "__main__":
    messages = [
        {"role": "system", "content": "You are a patient tutor. Answer in at most 3 short lines."},
    ]
    total_in = total_out = 0

    while True:
        user_text = input("you> ").strip()
        if user_text in {"exit", "quit"}:
            break
        messages.append({"role": "user", "content": user_text})

        data = ask(messages)
        reply = data["message"]["content"]
        messages.append({"role": "assistant", "content": reply})

        total_in += data.get("prompt_eval_count", 0)
        total_out += data.get("eval_count", 0)
        print(f"bot> {reply}")
        print(f"     (tokens this chat: in={total_in}, out={total_out})")
```

Try this:

1. Say "My name is Priya." Then ask "What is my name?" It answers, because `messages` holds the history.
2. Delete the `messages.append` of the assistant reply. Ask again. What breaks? Why?
3. Watch `in=` grow each turn. **Why does the input token count grow even if your question is short?**

### Step 5. Experiments (write one line each in your exit note)

- Change the system message to "Reply only in pirate English". What changes?
- Add `"options": {"temperature": 0}` inside the JSON. Ask the same question 3 times. What do you notice?
- Ask it for today's date. What does it say? Is it right?

### Step 6. Git and PR flow (refresher)

You will do this all term, so learn it now. Work on a **branch**, never on `main`.

```bash
git checkout -b feat/cli-chatbot
git add chat.py .gitignore
git commit -m "feat: add cli chatbot"
git push -u origin feat/cli-chatbot
```

Then on GitHub: **Compare and pull request**. Write the description in 3 lines: what it does, how to run it, one
thing the reviewer should check. Ask a classmate to review. Merge when approved.

!!! info "First PR"
    For your very first PR, the instructor gives each student a tiny repo. If you prefer, make the PR on this
    course site: fix a typo using the pencil icon. See [Grading and rules](../how-it-runs.md) for PR rules.

## Deliverable

- A CLI chatbot (`chat.py`) that keeps history and prints token counts.
- **One merged PR** in your own repo or the class repo.
- An exit note each day (one line).

## Checklist

- [ ] `ollama list` shows my model and `python chat.py` works.
- [ ] I can say what a token is and why the input count grows in a long chat.
- [ ] My chatbot remembers my name across turns.
- [ ] `.env` and `.venv` are in `.gitignore`.
- [ ] My commit message is one line, under 50 characters.
- [ ] My PR is merged and I have written my exit notes.
