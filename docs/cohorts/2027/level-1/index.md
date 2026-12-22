# Level 1: Build an agent (guided)

**Units 3 to 5 · Mon 18 Jan to Mon 1 Feb · 4 modules, 12 sessions**

You build one complete reference app together, the **Kisan helper**: a chat page, an agent with four tools, your own documents, and a safe write. Every step builds on the last.

## Before you start

- **Prerequisites:** [Level 0](../../../core/index.md) done, especially pages 03 (APIs), 13 (Git and PRs) and 15 (Python). Python, Node, Git and Ollama work on your machine ([setup guide](../setup.md)).
- **What to expect:** 45 minutes of live coding, then a lab where you repeat the step. One PR per module.
- **What is not covered:** training or fine-tuning models, GPUs, prompt-engineering tricks, mobile apps, UI design.

## Modules

| Module | Dates | Sessions | You build | Ends with |
|---|---|---|---|---|
| [1. What an LLM is, call one from Python](llm-basics.md) | Mon 18 to Tue 19 Jan | 2 | CLI chatbot with history and token counts | First merged PR |
| [2. Chat app and first Strands agent](chat-and-agent.md) | Wed 20 to Sat 23 Jan | 4 | FastAPI streaming route and React chat page | Chat app with an agent |
| [3. Tools](tools.md) | Mon 25 to Thu 28 Jan | 3 | Four tools: prices, weather, stock, compare | Agent that uses tools |
| [4. Knowledge, safe writes, prompt injection](knowledge-and-safe-writes.md) | Fri 29 Jan to Mon 1 Feb | 3 | Document search, confirm-before-write | **Reference demo, Mon 1 Feb** |

Level 1 is fast: each module page marks what to do first and what to do if time allows. See also the [reference demo](../reference-demo.md) and [models and costs](../models-and-costs.md).

!!! abstract "Where this leads"
    **roadmap.sh:** [AI Agents](https://roadmap.sh/ai-agents), [AI Engineer](https://roadmap.sh/ai-engineer), [Prompt Engineering](https://roadmap.sh/prompt-engineering). Nodes to look for: *Agentic loop*, *Function calling*, *Guardrails*, *Evals datasets*. Project idea: [OpenAI API in Python](https://roadmap.sh/projects/openai-api-python).

!!! warning "Strands changes"
    Strands is a young library. The code was written for the Python SDK v1.70.0. If code fails, check `pip show strands-agents` and read the current docs.

## Further reading

- [Strands Agents docs](https://strandsagents.com), [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/), [React: Learn](https://react.dev/learn)
- [Ollama](https://ollama.com), [pgvector](https://github.com/pgvector/pgvector)

!!! info "Next"
    [Level 2: Team project](../level-2/index.md) starts Tuesday 2 February.
