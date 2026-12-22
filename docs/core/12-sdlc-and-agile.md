# 12. SDLC, Agile and Scrum

*Level 0 · Module D: How software is built · 1 hour*

Software is built in a loop: plan, build, test, release, learn, repeat. Agile teams make the loop short, a week or two, so mistakes are cheap.

**Needs:** [11](11-getting-hired.md). **Not covered:** estimation theory, SAFe, waterfall document templates.

```mermaid
flowchart LR
  P[Plan] --> D[Design] --> B[Build] --> T[Test] --> R[Release] --> O[Operate and monitor]
  O -->|feedback| P
```

## Key ideas

- **SDLC** is that loop. **Waterfall** runs each phase once, in order, for the whole product. **Agile** runs all phases in small slices.
- **Agile Manifesto (2001):** working software, customer collaboration, responding to change, over heavy process.
- **Scrum** is the most common agile method. A **sprint** is a fixed period of one month or less (teams often pick 1 or 2 weeks).
- **Roles:** Product Owner (what and why), Scrum Master (helps the team work well), Developers (build it).
- **Events:** sprint planning, daily scrum (15 minutes), sprint review (show the work), retrospective (improve how we work).
- **Backlog:** the ordered list of work. **User story:** "As a farmer, I want today's onion price, so that I can decide when to sell."
- **Kanban board:** To do, Doing, Done. Tools: Jira, GitHub Projects.
- **In a class project:** a week can be a sprint, the tracker is the board, the Friday demo is the review, and an exit note is a mini retro.

## Try it

1. Write 3 user stories for a bus-ticket app. Add two acceptance checks to each ("given, when, then").
2. Create a GitHub Projects board with To do, Doing and Done. Add 5 issues for a small project and move one to Done.
3. Run a 10 minute retro on this week: **keep**, **stop**, **try**. One sticky note each.

!!! abstract "Where this leads"
    **roadmap.sh:** [Engineering Manager](https://roadmap.sh/engineering-manager). Nodes to look for: *Agile methodologies*, *Development and release workflow*.

## Further reading

- [Agile Manifesto](https://agilemanifesto.org/), [Scrum Guide](https://scrumguides.org/scrum-guide.html), [Atlassian Agile Coach](https://www.atlassian.com/agile)
- [The Twelve-Factor App](https://12factor.net/) (how modern services are built)
- [One2N SRE Bootcamp](https://one2n.io/sre-bootcamp) (small milestones that each build on the last)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** draw the loop. Show a real Jira or GitHub board. Name each Scrum event with one example.
- **Lab (40):** Try it 1 to 3. Groups of four act as one Scrum team for a mini sprint of 15 minutes.
