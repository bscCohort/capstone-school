# Unit 7: Design review and mid-term demo

**17 to 19 February · Phase: Build · Deliverable: a working agent on real data (mid-term demo Friday 19 Feb)**

## Goals

- [x] Pass a short **agent design review** with the instructor.
- [x] Have a working agent on real data, shown live for 8 minutes.
- [x] Decide what is in version 1 and what is cut.

## Concepts

### Agent design review

Each group gets 15 minutes. We go through this list together:

| Question | What a good answer looks like |
|---|---|
| What does the agent do that a plain search box cannot? | It combines two or more sources and explains |
| List every tool. Which are read-only? | Most are read-only; writes are listed one by one |
| What is the biggest thing the agent could do wrong? | Named clearly, with a defence (confirm step, limits) |
| Where could prompt injection come in? | Documents, web text, reviews, SMS: you know the doors |
| How does the user see where an answer came from? | Source names, dates, links in the UI |
| What happens when an API is down? | Cached rows or a clear message, not a crash |
| What is your first eval question that fails today? | Honest list |

### The tool budget

More tools is not better. Each tool description is sent on **every** model call and uses context. Past about 8 to
10 tools, small models start picking the wrong one. Merge or remove tools that overlap.

### Reading a transcript

When an answer is wrong, do not edit the prompt blindly. Look at the **tool trail**: Which tools were called? With
what arguments? What came back? 80% of bugs are in a tool argument or a tool result, not in the model.

```python
result = agent("your question")
print(result.metrics.tool_metrics.keys())   # which tools ran
```

## Daily plan

| Session | Class topic | Group work |
|---|---|---|
| Wed 17 Feb | Design review (group by group); stand-ups | Fix the review items |
| Thu 18 Feb | Demo skills: tell a story in 8 minutes; dry runs | Write the demo script, fix the worst bug |
| Fri 19 Feb | **Mid-term demos** | Present, then write down feedback |

## Mid-term demo format (8 minutes + 2 questions)

1. **30 sec:** user and problem.
2. **5 min:** live demo of 3 questions. At least one must use two tools.
3. **1 min:** one failure you know about and your plan.
4. **1 min:** architecture picture (one slide or one Mermaid diagram).
5. **Every member speaks.**

Backup: have a screen recording ready in case Wi-Fi fails.

## Deliverable

- Design review notes in the repo (`docs/design-review.md`).
- Live demo on Friday, and the feedback written in the tracker.

## Checklist

- [ ] All open PRs are merged or closed with a reason.
- [ ] Design review items have PRs or issues.
- [ ] Demo script written and rehearsed once with a timer.
- [ ] Cached data is ready so the demo works when an API is slow.
- [ ] Every member merged at least one PR by Friday.
