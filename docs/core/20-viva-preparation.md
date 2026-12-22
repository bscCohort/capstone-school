# 20. Viva preparation

*Core · After the project · 1 hour*

A viva is a spoken test. It is the third part of your **final-semester (6th semester) project** marks, with the report and the project itself. The examiner wants to know that you built the project and understand it. Practise out loud, not in your head.

**Needs:** [19 Project documentation](19-project-documentation.md). **Not covered:** subject-wise theory revision.

## Key ideas

- **Explain the project in 2 minutes:** the problem, who uses it, how it works (draw the architecture), one thing that was hard, what you would add next.
- **Know every line you can point to.** If you did not write a part, say who did and what it does.
- **Say what you do not know.** "I am not sure. I would check the docs for X" beats a wrong answer.
- **Short answers first.** Give one sentence, then wait. Add detail if asked.
- **Practise:** record yourself, then do mock vivas in pairs. Ask your partner to interrupt.

## 20 common questions

| # | Question | A good answer covers |
|---|---|---|
| 1 | What problem does your project solve? | User, pain, how your app helps |
| 2 | Draw the architecture. | Browser, server, database, how they talk |
| 3 | What was your own part? | Specific features, files, decisions |
| 4 | What was the hardest bug? | Symptom, how you found it, the fix |
| 5 | What are the limits? What next? | Honest gaps and one realistic improvement |
| 6 | What happens when a user opens your URL? | DNS, HTTP request, server, response, render |
| 7 | What is REST? Which methods did you use? | Resources, GET, POST, PUT or PATCH, DELETE |
| 8 | What is CORS and why did you see it? | Browser rule between origins; how you allowed it |
| 9 | What are props and state in React? | Input to a component vs data it owns |
| 10 | How do you keep secrets and protect routes? | `.env`, never in Git, auth checks on the server |
| 11 | Why this database? | Relational vs document, your data shape |
| 12 | Show your schema. | Tables, primary and foreign keys |
| 13 | What is a JOIN? Inner vs left? | Combine rows by key; which rows are kept |
| 14 | What is normalisation? | Remove repeated data; first three normal forms |
| 15 | What is SQL injection? How do you stop it? | Untrusted input in a query; parameterised queries |
| 16 | What is Git? Branch? Pull request? | History, parallel work, review before merge |
| 17 | How did you test it? | Test cases, tools, one bug a test caught |
| 18 | How is it deployed? What are environment variables? | Host, build and start commands, settings per environment |
| 19 | Explain your folder structure. | Routes, controllers or handlers, models, components |
| 20 | Explain this function line by line. | Calm, in order: input, steps, output |

## Try it

1. Give your 2-minute explanation to a partner. They time it and write down every word they did not understand.
2. Answer questions 6, 11 and 15 out loud, once each, in under 30 seconds.
3. Pick one function from your code and explain it without reading the screen.

!!! abstract "Where this leads"
    **roadmap.sh:** [Computer Science](https://roadmap.sh/computer-science). Nodes to look for: *Big O*, *Data structures*, *ACID model*.

## Further reading

- [MDN: How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- [Core 03: APIs and REST](03-apis-rest-json.md), [Core 07: Databases](07-database-timeline.md), [Core 13: Git and PRs](13-git-and-pull-requests.md)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** a live mock viva on one volunteer's project. The class notes what was strong and what was vague.
- **Lab (40):** mock vivas in threes: speaker, examiner, observer. Rotate every 10 minutes.
