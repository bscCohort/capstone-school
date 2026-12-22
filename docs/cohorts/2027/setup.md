# Setup guide (2027)

Do this **before Monday 4 January**. It takes about 1 hour plus download time. If a step fails, write down the exact
error message and bring it to the first class. Do not give up and do not guess.

## Checklist

- [ ] Python 3.11 or newer
- [ ] Node.js 20 or newer (22 is better) and npm
- [ ] Git, and a GitHub account with a working login
- [ ] Ollama installed, with one model downloaded
- [ ] A code editor (VS Code is fine)
- [ ] `make` available
- [ ] Template repo cloned and `make setup` finishes without errors

Quick check, in a terminal:

```bash
python3 --version && node --version && git --version && ollama list
```

The **template repo** (FastAPI + Strands + React/Vite + Neon + CI) is shared in the class group. Click "Use this template", clone your copy, then run `make setup`.

??? info "Step by step (open if a check fails)"

    ### 1. Python

    Strands needs Python 3.10 or newer. We use 3.11 or newer to be safe.

    ```bash
    python3 --version
    ```

    If it shows 3.9 or older, install a newer Python from [python.org](https://www.python.org/downloads/) (Windows,
    macOS) or with your package manager (Linux).

    Always use a **virtual environment** so project packages stay inside the project:

    ```bash
    python3 -m venv .venv
    source .venv/bin/activate        # Windows PowerShell: .venv\Scripts\Activate.ps1
    python --version
    ```

    ### 2. Node.js

    ```bash
    node --version
    npm --version
    ```

    You need Node 20 or newer for current Vite. Install from [nodejs.org](https://nodejs.org/) if it is missing.

    ### 3. Git and GitHub

    ```bash
    git --version
    git config --global user.name  "Your Name"
    git config --global user.email "you@example.com"
    ```

    Use the **same email** that is added to your GitHub account. Then check you can log in. The simplest way is the
    GitHub CLI (`gh auth login`) or an SSH key. The instructor helps in class if you are stuck.

    ### 4. Ollama and a model

    Ollama runs language models on your own computer. It is free and works offline.

    1. Install from [ollama.com](https://ollama.com/download).
    2. Start it (on macOS and Windows the app does this; on Linux run `ollama serve`).
    3. Download a model that supports **tool calling**:

    ```bash
    ollama pull qwen3:8b       # about 5 GB, needs about 8 GB of free RAM
    ollama run qwen3:8b "Say hello in one line"
    ```

    !!! warning "Check your RAM first"
        Open Task Manager (Windows) or Activity Monitor (macOS). If you have **less than 8 GB free**, a big model will
        be slow or crash. Tell the instructor. You will use a free **Gemini key** instead (see
        [Models and costs](models-and-costs.md)). A smaller model such as a 1B to 3B size runs, but tool calling is
        unreliable.

    Confirm the model supports tools:

    ```bash
    ollama show qwen3:8b
    ```

    Look for `tools` under "Capabilities". Models without it cannot call your tools. For example `gemma3` and
    `deepseek-r1` distills have no tool support (checked in December 2026; recheck with `ollama show`).

    !!! tip "Raise the context window"
        Ollama can default to a small context (4k tokens) on machines with little memory. An agent needs 32k or more
        because tool descriptions and results take space. We set this in code in Level 1, Module 2 with `options={"num_ctx": 32768}`.

    ### 5. Get the template and run `make setup`

    ```bash
    git clone <your-copy-of-the-template> my-agent-app
    cd my-agent-app
    make setup
    ```

    `make setup` does this for you:

    | Step | What it runs |
    |---|---|
    | 1 | Creates `.venv` and installs the backend packages |
    | 2 | Runs `npm install` in `frontend/` |
    | 3 | Copies `.env.example` to `.env` (you fill the values) |
    | 4 | Prints a check: Python, Node, Ollama reachable, model present |

    Then start both servers (two terminals) with:

    ```bash
    make backend    # FastAPI on http://localhost:8000
    make frontend   # Vite on http://localhost:5173
    ```

    If you see the chat page at `http://localhost:5173`, you are ready.


## Accounts you will need later

| Service | Needed from | Why | Card? |
|---|---|---|---|
| GitHub | Unit 1 (Level 0 Git lab) | Code, PRs, CI | No |
| Neon | Unit 1 (Level 0, page 07) | Free Postgres | No |
| Google AI Studio (Gemini key) | If Ollama is too heavy | Free hosted model | No |
| data.gov.in | Unit 3 (request), Unit 4 (Module 3 uses it) | Personal API key for Indian open data | No |
| Render, Cloudflare Pages | Unit 9 | Deploy | No (Render: check at signup) |

Create the Neon account in Unit 1 and ask for the data.gov.in key in Unit 3. Do not rush them now.


??? info ".env file and common problems"

    ### 7. A `.env` file, the right way

    ```bash
    # .env  (never commit this file)
    MODEL_PROVIDER=ollama
    OLLAMA_HOST=http://localhost:11434
    OLLAMA_MODEL=qwen3:8b
    DATABASE_URL=
    GEMINI_API_KEY=
    ANTHROPIC_API_KEY=
    ```

    `.env` is in `.gitignore`. Check it:

    ```bash
    git check-ignore .env && echo "good: .env is ignored"
    ```

    ### Common problems

    | Problem | Fix |
    |---|---|
    | `python3: command not found` on Windows | Use `py` or install from python.org and tick "Add to PATH" |
    | `ollama: connection refused` | Ollama is not running. Open the app or run `ollama serve` |
    | Model is very slow | Not enough RAM. Use a smaller model or the Gemini key |
    | `make: command not found` on Windows | Use Git Bash or WSL, or run the commands in the Makefile by hand |
    | `npm install` hangs | Slow network. Try again in the lab or use a mobile hotspot |
    | `Permission denied (publickey)` | Your SSH key is not added to GitHub. Ask for help |

