# Models and costs

All numbers were read in **December 2026**. Free tiers change often. Re-check the five numbers that matter the
week before the course starts: Ollama model size, the Gemini free limits, Claude Haiku price, Render free limits and Neon
free limits.

## The plan in one table

| Use | Option | Cost to students |
|---|---|---|
| Daily development | **Ollama** on the lab machine or laptop (`qwen3:8b` class, context raised to 32k) | Free |
| Hosted, no card | **Gemini** free key per student | Free (daily limits) |
| Demos and final | **Claude Haiku 5.5** through one shared key with a hard monthly cap, or the group pays | About $0.0006 per agent turn |

The template has one setting: `MODEL_PROVIDER=ollama|gemini|anthropic`. If a free quota runs out, change one
line and carry on.

```text
Units 3 to 6    Ollama local (qwen3:8b class)        free, offline, same code
Eval and demo   Shared Claude Haiku 5.5 key           instructor-held, with a spending cap
Backup A        Gemini free key per student           no card
Backup B        AWS Free plan (only if verified)      no card, 6 months
```

## Ollama (local)

- Free and offline. Needs RAM: about **8 GB free** for an 8B model (`qwen3:8b` is about 5.2 GB to download).
- Pick a model that supports **tool calling**. Check with `ollama show <model>`.
- Raise the context to 32k to 64k. Ollama defaults to 4k on machines with less than 24 GB of video memory, which
  is too small for an agent.
- Small models (1B to 3B) run on weak machines but call tools unreliably.
- Models that do not support tools (checked December 2026): `gemma3` and the `deepseek-r1` distills.
- Community rankings (not official): `qwen3:8b` for 8 GB machines, `gpt-oss:20b` (about 14 GB) for 16 GB machines.

!!! warning "Lab RAM is unknown"
    The college lab RAM must be measured before term. Below 8 GB free, Ollama is not practical and the Gemini free
    key becomes the default.

## Gemini free tier

- Strands class: `GeminiModel` from `strands.models.gemini`. Install with `pip install 'strands-agents[gemini]'`.
- Free tokens on Gemini Flash and Flash-Lite models through Google AI Studio. Google no longer prints per-model
  numbers; the limits show in the AI Studio dashboard of your project.
- **No billing account needed.** Limits apply per project and reset daily (midnight Pacific time).
- Free-tier prompts may be used to improve Google products. **Do not send private or personal data** on the free
  tier.
- Throttling raises `ModelThrottledException` in Strands. Catch it and show "please wait".

## Claude (Anthropic API)

- **No free tier and no trial credits.** The minimum purchase is **$5**, by card. Most students do not have an
  international card, so the instructor holds **one shared key**.
- Prices per million tokens, input and output: **Haiku 5.5: $0.10 and $0.50**. Sonnet 5.5: $2 and $10. Batch calls are 50% off.
- Model id for Haiku 5.5 on Anthropic's API: `claude-haiku-5-5`.
- Estimate (not from the price page): one agent turn of 3,000 input and 500 output tokens costs about **$0.0006 on
  Haiku** and about $0.011 on Sonnet. A $5 balance is roughly 9,000 Haiku turns for the whole class.
- **Rules for the shared key:** the instructor sets a spending limit in the console; the key lives only in the
  deployed backend's environment; students never get the key in Git, chat or screenshots.

```python
# Strands with Claude
from strands import Agent
from strands.models.anthropic import AnthropicModel

model = AnthropicModel(model_id="claude-haiku-5-5", max_tokens=2048)  # reads ANTHROPIC_API_KEY
agent = Agent(model=model)
```

!!! info "Programmes"
    Claude for Education and Claude Builder Clubs were checked in December 2026. No student API credit route was
    open for this batch. A club for the next batch could apply in the next round.

## Other options (for later)

| Option | Strands support | Catch |
|---|---|---|
| **Groq free plan** | No native class. Possibly via `OpenAIModel` with Groq's OpenAI-compatible `base_url`, or LiteLLM (test it first) | Very low limits: about 10 requests per minute and 100 per day after a December 2026 cut |
| **OpenRouter `:free` models** | Listed integration | 20 requests per minute, 50 per day if you bought under $10 of credit; free model list changes weekly |
| **AWS Free plan (new accounts)** | Native `BedrockModel` | Claude on Bedrock may not work on a card-less Free-plan account. Test with one new account first |
| **AWS Educate** | n/a | Learning labs, not an inference budget |

## Counting cost in your own app

Every call returns token counts. Log them (without personal data) and show a small "tokens used" line in your
dashboard.

```python
result = agent("question")
print(result.metrics)      # includes token usage; print it once and read the fields
```

!!! note "Field names"
    Field names inside `result.metrics` can differ by version. Print the object once and read it.

Cost for one turn = (input tokens / 1,000,000) x input price + (output tokens / 1,000,000) x output price.

| Example turn | Input | Output | Haiku 5.5 | Sonnet 5.5 |
|---|---|---|---|---|
| Short chat | 1,000 | 200 | about $0.0002 | about $0.004 |
| Agent with 3 tools | 3,000 | 500 | about $0.0006 | about $0.011 |
| Long chat with notes | 12,000 | 800 | about $0.0016 | about $0.032 |

## Keeping costs safe

1. Default to Ollama or Gemini while building.
2. Set `max_tokens`, a turn limit and a daily token counter ([Unit 10](units/unit-10.md)).
3. Keep chat history short; old messages cost tokens on every call.
4. Use **Haiku** for demos and evals; use bigger models only to compare.
5. Never put a hosted key in the frontend.
6. In tests and CI, use a **fake agent**. See the [Testing guide](testing.md).
