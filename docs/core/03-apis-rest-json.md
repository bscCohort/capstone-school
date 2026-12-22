# 03. Client, server, APIs, REST and JSON

*Level 0 · Module A: Internet · 1 hour*

An API is a menu one program offers to other programs. Most web APIs speak HTTP and send JSON. The agent you build later is an API too.

**Needs:** [02](02-http-and-tls.md). **Not covered:** GraphQL, gRPC, WebSockets (chat apps often stream replies).

## Key ideas

- **API:** a contract: URL, method, inputs, and the shape of the output. Your frontend calls your backend API. Your backend calls other APIs (weather, prices).
- **REST style:** URLs are **nouns** (`/farmers/12`), HTTP methods are **verbs**, status codes say what happened. The idea comes from Roy Fielding's 2000 thesis.
- **JSON:** text for objects and lists. In JS it becomes an object with `JSON.parse`, in Python a `dict` with `json.loads`.
- **Inputs:** path (`/farmers/12`), query (`?crop=onion`), body (JSON in a `POST`).
- **API keys** identify you. Keep them on the backend, never in browser code. Free APIs return `429` when you call too often.
- **CORS:** a browser rule. JS on site A cannot read a reply from site B unless B allows it. You will meet this error in your first full-stack project.

| You want to | SQL you know | HTTP call | Usual status |
|---|---|---|---|
| List farmers | `SELECT *` | `GET /farmers` | 200 |
| Get one | `SELECT ... WHERE id=12` | `GET /farmers/12` | 200 or 404 |
| Create | `INSERT` | `POST /farmers` | 201 |
| Update | `UPDATE` | `PATCH /farmers/12` | 200 |
| Delete | `DELETE` | `DELETE /farmers/12` | 204 |

## Try it

1. In the browser console, run:
   `fetch("https://api.open-meteo.com/v1/forecast?latitude=19.31&longitude=84.79&current=temperature_2m").then(r => r.json()).then(console.log)`
2. Run the same URL with `curl`, pipe it to `python3 -m json.tool`. Find the temperature field and its unit.
3. Write a 10 line HTML page with a button. On click, `fetch` that URL and show the temperature in a `<p>`. Plain JS, no libraries.

## Practice here

`curl` needs a real terminal: see [Terminal and tools](04-terminal-and-tools.md). Here the browser sends the request for you.

<div class="lab" data-kind="http" data-src="data/http-03.json"></div>

!!! abstract "Where this leads"
    **roadmap.sh:** [API Design](https://roadmap.sh/api-design). Nodes to look for: *Building JSON and RESTful APIs*, *Different API styles*, *Idempotency*.

## Further reading

- MDN: [Fetching data (network requests)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests), [Working with JSON](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON), [Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch), [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- [Open-Meteo docs](https://open-meteo.com/en/docs) (free, no key)
- [Fielding's REST chapter](https://www.ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm) (optional, academic)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** map CRUD to HTTP using the table. Show one real JSON reply and read it aloud.
- **Lab (40):** Try it 1 to 3. Pairs swap pages and break each other's URL to see the error.
