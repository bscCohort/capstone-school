# 06. How the backend evolved

*Level 0 · Module B: How the stack evolved · 1 hour*

The backend is the program that answers HTTP requests and talks to the database. It moved from "one script per request" to typed APIs with automatic docs. Dates are first public releases, to the year.

**Needs:** [05](05-frontend-timeline.md). **Not covered:** microservices, message queues, Go, Rust.

```mermaid
timeline
  title Backend, 1993 to 2018
  1993 : CGI scripts
  1995 : PHP : Java language
  1997 : Java Servlets
  2002 : ASP.NET
  2004 : Ruby on Rails
  2005 : Django
  2009 : Node.js
  2010 : Express : Flask
  2014 : Spring Boot
  2018 : FastAPI
```

## Why each step happened

- **CGI (1993):** the server starts a new program for every request. It works, and it is slow.
- **PHP (1995):** code lives inside the HTML page, and cheap hosting was everywhere. It powered a large part of the early web.
- **Java and .NET (late 1990s to 2002):** big companies wanted typed, long-running application servers, threads and tooling. Many banks and IT services firms in India still run on Java (Spring) and .NET.
- **Rails and Django (2004 to 2005):** "batteries included". Database mapping (ORM), admin pages and conventions let a small team ship in weeks.
- **Node.js (2009):** one language, JavaScript, on both sides. An event loop handles many connections. Express kept it small.
- **Flask (2010) and Spring Boot (2014):** small starting point, less setup. Spring Boot removed most Java configuration.
- **FastAPI (2018):** Python **type hints** become input checks and **automatic docs** (OpenAPI at `/docs`). Python also holds the AI libraries, so it is the natural home for agents.

!!! note "A good default today"
    **FastAPI + Python:** same language as the AI tools, tiny code, and the docs page writes itself. See [how the course evolved](../cohorts/index.md) for what each cohort used.

## Try it

1. `pip install fastapi uvicorn`. Save this as `main.py`, run `uvicorn main:app --reload`, open `http://localhost:8000/docs`:
   ```python
   from fastapi import FastAPI
   app = FastAPI()

   @app.get("/hello/{name}")
   def hello(name: str, times: int = 1):
       return {"message": ("Hello " + name + ". ") * times}
   ```
2. Call `/hello/Asha?times=abc`. Read the `422` error. Who wrote that validation?
3. Open `/openapi.json`. Say what a frontend developer could generate from it.

!!! abstract "Where this leads"
    **roadmap.sh:** [Backend (beginner path)](https://roadmap.sh/backend?r=backend-beginner). Nodes to look for: *Pick a language*, *Learn about APIs*, *Authentication*.

## Further reading

- MDN: [Server-side first steps](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction), [Client-server overview](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview), [Server-side frameworks](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks)
- [FastAPI: first steps](https://fastapi.tiangolo.com/tutorial/first-steps/), [roadmap.sh: Backend](https://roadmap.sh/backend)
- Dates: Wikipedia on [CGI](https://en.wikipedia.org/wiki/Common_Gateway_Interface), [PHP](https://en.wikipedia.org/wiki/PHP), [ASP.NET](https://en.wikipedia.org/wiki/ASP.NET), [Rails](https://en.wikipedia.org/wiki/Ruby_on_Rails), [Django](https://en.wikipedia.org/wiki/Django_(web_framework)), [Node.js](https://en.wikipedia.org/wiki/Node.js), [Spring Boot](https://en.wikipedia.org/wiki/Spring_Boot), [FastAPI](https://en.wikipedia.org/wiki/FastAPI)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** the request path: browser, server, framework, handler, database. Mark where each era lived.
- **Lab (40):** Try it 1 to 3. Pairs add one more route, for example `/square/{n}`, and test it in `/docs`.
