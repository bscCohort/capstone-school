/* Python lab: Pyodide in the browser. Loaded only when the student clicks Start. */
(function () {
  var PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  var pyPromise = null;
  function getPy() {
    if (!pyPromise) {
      pyPromise = window.Labs.loadScript(PYODIDE + "pyodide.js").then(function () {
        return window.loadPyodide({ indexURL: PYODIDE });
      });
    }
    return pyPromise;
  }

  /* Runs code in fresh globals. Returns {out, err, globals}. */
  function run(py, code, extra) {
    var out = [];
    py.setStdout({ batched: function (s) { out.push(s); } });
    py.setStderr({ batched: function (s) { out.push(s); } });
    var g = py.globals.get("dict")();
    var p = py.runPythonAsync(code, { globals: g });
    return p.then(function () { return { out: out.join("\n"), err: null, globals: g }; },
      function (e) {
        var lines = String(e.message || e).trim().split("\n");
        return { out: out.join("\n"), err: lines[lines.length - 1], globals: g };
      });
  }

  window.Labs.register("python", function (el, cfg) {
    var L = window.Labs, h = L.h;
    L.startCard(el, cfg, "Runs Python in your browser (about 10 MB, loaded once).", function (body) {
      return getPy().then(function (py) {
        var code = L.editor(cfg.code || "print('Hello')", cfg.rows || 6);
        var out = h("div", { class: "lab-out", "data-role": "output" });
        var run1 = h("button", { class: "md-button md-button--primary lab-btn", type: "button", text: "Run", onclick: function () {
          out.textContent = "Running...";
          run(py, code.value).then(function (r) { out.textContent = (r.out + (r.err ? "\n" + r.err : "")).trim() || "(no output)"; });
        } });
        body.appendChild(h("p", { class: "lab-note", text: "Try it: edit the code, then press Run." }));
        body.appendChild(code);
        body.appendChild(h("div", { class: "lab-row" }, [run1]));
        body.appendChild(out);
        (cfg.exercises || []).forEach(function (ex, i) {
          body.appendChild(L.exercise(ex, i, {
            input: "code",
            check: function (ex2, src) {
              return run(py, src).then(function (r) {
                if (r.err) return { ok: false, msg: r.err };
                return py.runPythonAsync(ex2.tests, { globals: r.globals }).then(function () { return { ok: true }; },
                  function (e) {
                    var lines = String(e.message || e).trim().split("\n");
                    return { ok: false, msg: lines[lines.length - 1] };
                  });
              });
            }
          }));
        });
      });
    });
  });
})();
