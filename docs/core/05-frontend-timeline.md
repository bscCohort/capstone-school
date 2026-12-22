# 05. How the frontend evolved

*Level 0 · Module B: How the stack evolved · 1 hour*

You know HTML, CSS and vanilla JS. Every tool after that exists because the step before it hurt. Dates are the first public release, to the year.

**Needs:** [03](03-apis-rest-json.md). **Not covered:** CSS frameworks, accessibility, mobile web, React internals.

```mermaid
timeline
  title Frontend, 1991 to 2023
  1991 : First website at CERN
  1995 : JavaScript at Netscape
  1996 : CSS
  2005 : Ajax named
  2006 : jQuery
  2010 : AngularJS
  2012 : TypeScript : Webpack
  2013 : React
  2014 : Vue
  2016 : Angular 2+ rewrite : Next.js
  2020 : Vite
  2023 : Server components in Next.js App Router
```

## Why each step happened

- **Static HTML, CSS, JS (1991 to 1996):** pages were documents. JS added small effects.
- **Ajax and jQuery (2005 to 2006):** pages could fetch data without reloading. Browsers disagreed on the DOM, so jQuery gave one friendly API.
- **SPA frameworks (2010 to 2016):** touching the DOM by hand gets messy at scale. AngularJS, React and Vue let you describe the UI **from state** and break it into components.
- **Build tools (2012, 2020):** `npm` packages, JSX and modules need bundling. Webpack did it but got slow on big apps. Vite starts fast by using the browser's native modules in dev. React's own team now points new apps to frameworks, and Vite is a common tool for plain SPAs.
- **TypeScript (2012):** JS bugs showed up at runtime. Types catch many of them while you type.
- **Meta-frameworks (2016 on):** a pure SPA shows a blank page until JS loads and is slower on cheap phones. Next.js adds routing, server rendering and data loading. **Server components** run some component code on the server so less JS reaches the browser.

!!! note "What each cohort chose"
    A plain SPA (React + Vite) is the simplest thing that works. Next.js is the natural next step. See [how the course evolved](../cohorts/index.md).

## Try it

1. Make a counter (button and number) in vanilla JS with `getElementById`. Count the lines and which DOM nodes you touch.
2. Run `npm create vite@latest hello -- --template react`, then `npm install` and `npm run dev`. Build the same counter with `useState`. Compare.
3. Right-click, **View page source** on your Vite page and on a plain HTML page. What is inside `<div id="root">`? Why does that matter for search engines?

## Practice here

<div class="lab" data-kind="web" data-src="data/web-05.json"></div>

!!! abstract "Where this leads"
    **roadmap.sh:** [Frontend (beginner path)](https://roadmap.sh/frontend?r=frontend-beginner). Nodes to look for: *HTML*, *CSS*, *JavaScript*.

## Further reading

- MDN: [Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development), [Frameworks and libraries](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries)
- [Why Vite](https://vite.dev/guide/why.html), [React: Sunsetting Create React App (Feb 2025)](https://react.dev/blog/2025/02/14/sunsetting-create-react-app), [Next.js docs](https://nextjs.org/docs), [TypeScript docs](https://www.typescriptlang.org/docs/)
- Dates: Wikipedia on [JavaScript](https://en.wikipedia.org/wiki/History_of_JavaScript), [Ajax](https://en.wikipedia.org/wiki/Ajax_(programming)), [jQuery](https://en.wikipedia.org/wiki/JQuery), [AngularJS](https://en.wikipedia.org/wiki/AngularJS), [React](https://en.wikipedia.org/wiki/React_(software)), [Vue](https://en.wikipedia.org/wiki/Vue.js), [Webpack](https://en.wikipedia.org/wiki/Webpack), [TypeScript](https://en.wikipedia.org/wiki/TypeScript), [Vite](https://en.wikipedia.org/wiki/Vite_(software)), [Next.js](https://en.wikipedia.org/wiki/Next.js)
- [roadmap.sh: Frontend](https://roadmap.sh/frontend)

## In class (one topic: 20 min talk, 40 min lab)

- **Talk (20):** walk the timeline left to right. At each stop ask: "what pain did the last step leave?"
- **Lab (40):** Try it 1 to 3. Each pair writes one sentence: "I would use X for a ___ site because ___".
