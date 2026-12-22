# 13. Git, pull requests and code review

*Level 0 · Module D: How software is built · 1 hour*

Git records history. GitHub adds sharing and review. Every change reaches `main` through a **pull request** that someone else reads.

**Needs:** [12](12-sdlc-and-agile.md). **Not covered:** rebasing, submodules, Git internals, monorepos.

```mermaid
flowchart LR
  A[Branch from main] --> B[Commit small changes] --> C[Push] --> D[Open pull request]
  D --> E{Review and CI checks}
  E -->|changes asked| B
  E -->|approved and green| F[Merge to main]
```

## Key ideas

- **Git** is local: `clone`, `switch -c`, `add`, `commit`, `push`, `pull`. **GitHub** is the shared copy and the review tool.
- **Branch per task**, named like `feat/price-tool` or `fix/cors-error`. Never push straight to `main`.
- **Commit message:** one line, present tense, under 50 characters, for example `feat: add price route`.
- **Pull request (PR):** a proposal to merge a branch. A good one is small (under about 300 changed lines), has a short description, and links the task.
- **Code review:** a teammate reads for correctness, tests, clarity and security. Give feedback that is kind and specific. Ask questions before demanding changes.
- **Merge conflict:** two people changed the same lines. Git asks you to choose. It is normal.
- **Never commit** `.env`, keys or passwords. Run `git status` before every push.

## Try it

1. Clone a practice repo (your teacher shares one, or fork any small public repo). Make branch `fix/typo-<yourname>`, fix one typo, push, open a PR.
2. Review a classmate's PR with exactly three comments: one thing done well, one question, one suggestion.
3. With a partner, change the same line in two branches. Merge one, then resolve the conflict in the other.

## Practice here

Pull requests live on GitHub, so you practise them there. This game teaches the branch ideas behind them.

<div class="lab" data-kind="git" data-src="data/git-13.json"></div>

!!! abstract "Where this leads"
    **roadmap.sh:** [Git and GitHub](https://roadmap.sh/git-github), [beginner path](https://roadmap.sh/git-github?r=git-github-beginner). Nodes to look for: *Branching basics*, *Commit messages*, *Code reviews*.

## Further reading

- [Pro Git book](https://git-scm.com/book/en/v2), [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)
- [Google: how to do a code review](https://google.github.io/eng-practices/review/)
- MDN: [Version control](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Version_control), [School of SRE: Git](https://linkedin.github.io/school-of-sre/level101/git/git-basics/)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** live: branch, commit, push, PR, review comment, merge. Show a bad PR (2000 lines) next to a good one.
- **Lab (40):** Try it 1 to 3. Everyone ends with one merged PR.
