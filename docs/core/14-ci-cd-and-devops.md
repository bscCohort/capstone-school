# 14. CI/CD, DevOps, environments and monitoring

*Level 0 · Module D: How software is built · 1 hour*

After a PR is approved, machines should test and ship it, and people should see if it breaks. That is CI/CD plus monitoring, the heart of DevOps.

**Needs:** [13](13-git-and-pull-requests.md). **Not covered:** Docker, Kubernetes, Terraform, cloud accounts (see School of SRE and One2N).

```mermaid
flowchart LR
  C[Code and PR] --> CI[CI: lint, test, build]
  CI --> S[Staging: auto deploy]
  S --> A{Approve}
  A --> P[Production]
  P --> M[Monitor: logs, metrics, alerts]
  M -->|incident or idea| C
```

## Key ideas

- **CI (continuous integration):** every push runs checks on a clean machine, so "works on my laptop" ends. On GitHub this is **Actions**, a YAML file in `.github/workflows/`.
- **CD:** **delivery** means every green build could be released. **Deployment** means it is released automatically.
- **DevOps:** developers and operations share one flow, with automation, fast feedback and shared ownership of running the software.
- **Environments:** **dev** (your laptop), **staging** (a copy of production for tests) and **production** (real users). Same code, different settings, kept in environment variables.
- **Monitoring:** **logs** say what happened, **metrics** count it, **alerts** wake a person. The four golden signals are latency, traffic, errors and saturation (Google SRE book).
- **Rollback:** the fastest fix is often to go back to the last good version.
- **Good practice:** pin every action in your workflows to a full commit SHA, not a tag, so a changed action cannot slip in.

## Try it

1. In your practice repo add `.github/workflows/ci.yml` with one job that runs `python3 -c "print(2+2)"` on `ubuntu-latest`. Push and open the **Actions** tab. (No `uses:` lines are needed for this.)
2. Change the command to `python3 -c "assert 2+2==5"`. Watch the run go red in your PR. Fix it and watch it go green.
3. List what differs between dev, staging and production for a chat app with a database and a model provider (database URL, provider, debug flag, keys).

!!! abstract "Where this leads"
    **roadmap.sh:** [DevOps](https://roadmap.sh/devops), [beginner path](https://roadmap.sh/devops?r=devops-beginner). Nodes to look for: *GitHub Actions*, *Containers*, *GitOps*.

## Further reading

- [Atlassian: Continuous delivery](https://www.atlassian.com/continuous-delivery), [GitHub Actions docs](https://docs.github.com/en/actions)
- [Google SRE book: Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/), [GitHub Status](https://www.githubstatus.com/) (a public status page)
- [School of SRE: CI/CD](https://linkedin.github.io/school-of-sre/level102/continuous_integration_and_continuous_delivery/introduction/)
- On this site: [17 Testing basics](17-testing-basics.md) and [18 Deployment basics](18-deployment-basics.md)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** follow one commit through the diagram. Show a green and a red Actions run on a real repo.
- **Lab (40):** Try it 1 to 3. Pairs write down what they would alert on for a chat app.
