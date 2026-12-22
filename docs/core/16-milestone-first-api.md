# 16. Milestone: your first API

*Level 0 · Module E: Bridge to your project · 2 sessions*

You build a tiny web app end to end: an HTML page that calls your own API. Every earlier page shows up here once.

**Needs:** pages [01](01-how-the-web-works.md) to [15](15-python-for-js-people.md). **Not covered:** databases in the milestone (optional extension), auth, deployment.

## The milestone

| | |
|---|---|
| **You will learn** | Request and response, JSON, CORS, a route with a path parameter, a PR with review |
| **Problem** | Type a crop name, see its sample price. Unknown crops show "Not found" |
| **Done when** | The page works, `/docs` lists your route, your PR is merged, and a classmate has reviewed it |

```mermaid
flowchart LR
  H[index.html<br/>port 5500] -- fetch --> A[FastAPI<br/>port 8000]
  A --> D[(dict now,<br/>a database later)]
```

## Steps

1. **API.** Save as `main.py`, then `pip install fastapi uvicorn` and `uvicorn main:app --reload`.
   ```python
   from fastapi import FastAPI, HTTPException
   from fastapi.middleware.cors import CORSMiddleware

   app = FastAPI()
   app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5500"], allow_methods=["GET"])

   PRICES = {"onion": 1450, "potato": 1100, "tomato": 1800}  # sample numbers

   @app.get("/price/{crop}")
   def price(crop: str):
       """Sample price in Rs per quintal."""
       if crop not in PRICES:
           raise HTTPException(status_code=404, detail="Not found")
       return {"crop": crop, "rs_per_quintal": PRICES[crop]}
   ```
2. **Page.** Save as `index.html`, then run `python3 -m http.server 5500` in that folder.
   ```html
   <input id="crop" value="onion"><button id="go">Price</button><p id="out"></p>
   <script>
   document.getElementById("go").onclick = async () => {
     const crop = document.getElementById("crop").value;
     const r = await fetch(`http://localhost:8000/price/${crop}`);
     document.getElementById("out").textContent = r.ok ? JSON.stringify(await r.json()) : "Not found";
   };
   </script>
   ```
3. **Break it.** Remove the CORS line. Read the console error. Put it back.
4. **Ship it.** Branch, commit (one line), PR, a classmate reviews ([page 13](13-git-and-pull-requests.md)).
5. **Optional.** Put the prices in a Neon table and read them with `psycopg`. Do this in your project.

## Foundations check (15 minutes)

Answer out loud or on paper. Each is a one-line answer.

- What happens between typing a URL and seeing a page? (name 5 steps)
- What do `GET`, `POST`, `404` and `500` mean?
- Why does HTTPS need a certificate?
- Name two differences between Oracle or MySQL and PostgreSQL, and one reason Postgres won.
- What is a pull request for? What is CI?
- Name two domains and two company types you want to look at more.

!!! abstract "Where this leads"
    **roadmap.sh:** [API Design](https://roadmap.sh/api-design). Nodes to look for: *Building JSON and RESTful APIs*, *CRUD operations*, *API testing*. Project idea: [Todo List API](https://roadmap.sh/projects/todo-list-api).

## Further reading

- [One2N SRE Bootcamp](https://one2n.io/sre-bootcamp): the milestone style we copy (problem, expectations, resources)
- [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/first-steps/), MDN [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

## In class (one topic: 20 min talk, 40 min lab)

- **Session 1:** talk (20) walks the diagram and Steps 1 and 2. Lab (40) builds Steps 1 to 3. Second hour continues to Step 4.
- **Session 2:** finish PRs and reviews (30), Foundations check (15), 2 minute demos (15).
