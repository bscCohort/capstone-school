/* SQL lab: PGlite (Postgres compiled to WebAssembly) with a small seeded database. */
(function () {
  var PGLITE = "https://cdn.jsdelivr.net/npm/@electric-sql/pglite@0.2.17/dist/index.js";
  function table(res) {
    var h = window.Labs.h;
    if (!res || !res.fields || !res.fields.length) return h("div", { class: "lab-note", text: "OK (no rows returned)" });
    var t = h("table", { class: "lab-table" });
    t.appendChild(h("tr", {}, res.fields.map(function (f) { return h("th", { text: f.name }); })));
    res.rows.slice(0, 50).forEach(function (r) {
      t.appendChild(h("tr", {}, res.fields.map(function (f) { return h("td", { text: r[f.name] === null ? "NULL" : String(r[f.name]) }); })));
    });
    var wrap = h("div", {}, [t]);
    if (res.rows.length > 50) wrap.appendChild(h("div", { class: "lab-note", text: "Showing 50 of " + res.rows.length + " rows." }));
    else wrap.appendChild(h("div", { class: "lab-note", text: res.rows.length + " row(s)" }));
    return wrap;
  }
  function last(results) { return Array.isArray(results) ? results[results.length - 1] : results; }
  function norm(res, ordered) {
    var rows = res.rows.map(function (r) { return JSON.stringify(res.fields.map(function (f) { return r[f.name]; })); });
    return ordered ? rows : rows.slice().sort();
  }

  window.Labs.register("sql", function (el, cfg) {
    var L = window.Labs, h = L.h;
    L.startCard(el, cfg, "Real PostgreSQL running in your browser (about 8 MB, loaded once).", function (body) {
      return import(PGLITE).then(function (m) {
        var db = new m.PGlite();
        return db.exec(cfg.seed).then(function () {
          var q = L.editor(cfg.query || "SELECT * FROM students;", cfg.rows || 4);
          var out = h("div", { class: "lab-out", "data-role": "output" });
          function exec(sql) { return db.exec(sql).then(last); }
          var runBtn = h("button", { class: "md-button md-button--primary lab-btn", type: "button", text: "Run query", onclick: function () {
            out.textContent = "Running...";
            exec(q.value).then(function (r) { out.innerHTML = ""; out.appendChild(table(r)); },
              function (e) { out.textContent = "Error: " + (e.message || e); });
          } });
          body.appendChild(h("p", { class: "lab-note", text: cfg.schemaNote || "" }));
          body.appendChild(q);
          body.appendChild(h("div", { class: "lab-row" }, [runBtn]));
          body.appendChild(out);
          (cfg.exercises || []).forEach(function (ex, i) {
            body.appendChild(L.exercise(ex, i, {
              input: "code",
              check: function (ex2, sql) {
                return Promise.all([exec(sql), exec(ex2.solution)]).then(function (rs) {
                  var a = norm(rs[0], ex2.ordered), b = norm(rs[1], ex2.ordered);
                  if (JSON.stringify(a) === JSON.stringify(b)) return { ok: true };
                  return { ok: false, msg: "your query returned " + a.length + " row(s), expected " + b.length };
                });
              }
            }));
          });
        });
      });
    });
  });
})();
