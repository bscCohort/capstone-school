# 04. Terminal and everyday tools

*Level 0 · Module A: Internet · 1 hour*

Engineers work in a terminal. Learn ten commands now and every later lab gets easier.

**Needs:** your cohort's setup guide. **Not covered:** shell scripting, Linux administration, vim.

## Key ideas

- **Shell commands:** `pwd`, `ls`, `cd`, `mkdir`, `cat`, `grep`, `curl`, `Ctrl+C` to stop a program. Paths: `.` here, `..` up one.
- **Package managers:** `pip` for Python, `npm` for JavaScript. They download libraries into your project.
- **Virtual environment:** a private folder of Python packages per project (`python3 -m venv .venv`).
- **Environment variables:** settings and secrets outside code (`export NAME=value`). A `.env` file holds them locally and is **never committed**.
- **Ports:** `localhost:8000` is "this machine, port 8000". Two programs cannot share one port.
- Windows: use Git Bash or WSL, as in your setup guide.

| Tool | What it is for | First used |
|---|---|---|
| Terminal | Run commands | Today |
| Git and GitHub | History, branches, pull requests | [13](13-git-and-pull-requests.md) |
| Python, pip, venv | Backend and agent code | [15](15-python-for-js-people.md) |
| Node and npm | React and Vite | Frontend projects |
| `curl` | Call an API from the shell | [02](02-http-and-tls.md) |
| Browser DevTools | See network calls and errors | [01](01-how-the-web-works.md) |
| VS Code | Editor | Always |

## Try it

1. Make a folder `playground`. Inside, create `notes.txt` with `echo "hello onion" > notes.txt`. Show it with `cat`, search it with `grep onion notes.txt`.
2. Run `python3 -m venv .venv`, activate it, run `pip install httpx`, then `pip list`. Delete the folder and recreate it to see it is disposable.
3. Run `export CROP=onion` and `echo $CROP` (Windows PowerShell: `$env:CROP="onion"`). Add `.env` to a `.gitignore` file. Explain why secrets live there.

## Practice here

This is a practice shell for the first commands. For `curl`, `dig` and real files, use a terminal on your laptop.

<div class="lab" data-kind="terminal" data-src="data/term-04.json"></div>

!!! abstract "Where this leads"
    **roadmap.sh:** [Linux](https://roadmap.sh/linux), [Shell / Bash](https://roadmap.sh/shell-bash). Nodes to look for: *Navigation basics*, *Basic commands*, *File permissions*.

## Further reading

- MDN: [Command line crash course](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line)
- [School of SRE: Linux basics](https://linkedin.github.io/school-of-sre/level101/linux_basics/intro/)
- [The Twelve-Factor App: config](https://12factor.net/config)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** live demo of Try it 1 to 3. Show a leaked `.env` on a public repo as the reason for `.gitignore`.
- **Lab (40):** Try it 1 to 3. Fix every machine that cannot run `python3 --version` or `node --version` now.
