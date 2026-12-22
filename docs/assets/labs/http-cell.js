/* HTTP lab: a small fetch playground against CORS-enabled public APIs. */
(function () {
  window.Labs.register("http", function (el, cfg) {
    var L = window.Labs, h = L.h;
    L.startCard(el, cfg, "Sends real requests from your browser to public test APIs.", function (body) {
      var last = null;
      var url = h("input", { type: "text", class: "lab-answer", style: "max-width:100%", "data-role": "url", value: cfg.url || "" });
      var statusLine = h("div", { class: "lab-out", "data-role": "status", style: "min-height:1.2rem" });
      var heads = h("div", { class: "lab-out", "data-role": "headers", style: "max-height:7rem" });
      var json = h("div", { class: "lab-out", "data-role": "body", style: "max-height:12rem" });
      function send() {
        statusLine.textContent = "Sending...";
        var t0 = performance.now();
        return fetch(url.value).then(function (r) {
          var hs = [];
          r.headers.forEach(function (v, k) { hs.push(k + ": " + v); });
          return r.text().then(function (txt) {
            var parsed = null;
            try { parsed = JSON.parse(txt); } catch (e) { /* not JSON */ }
            last = { status: r.status, url: r.url, headers: hs, json: parsed, text: txt };
            statusLine.textContent = "GET " + url.value + "\nStatus: " + r.status + " " + (r.statusText || "") + "  (" + Math.round(performance.now() - t0) + " ms)";
            heads.textContent = hs.join("\n") || "(no readable headers)";
            json.textContent = parsed ? JSON.stringify(parsed, null, 2) : txt.slice(0, 2000);
          });
        }).catch(function (e) {
          last = null;
          statusLine.textContent = "Request failed: " + e.message + " (the server may block browser requests)";
        });
      }
      var go = h("button", { class: "md-button md-button--primary lab-btn", type: "button", text: "Send", onclick: send });
      body.appendChild(h("p", { class: "lab-note", text: "Edit the URL, press Send. Browsers show only some headers (the server must allow it)." }));
      body.appendChild(h("div", { class: "lab-row" }, [url, go]));
      body.appendChild(statusLine);
      body.appendChild(h("div", { class: "lab-note", text: "Headers" }));
      body.appendChild(heads);
      body.appendChild(h("div", { class: "lab-note", text: "Body" }));
      body.appendChild(json);
      (cfg.exercises || []).forEach(function (ex, i) {
        var load = h("button", { class: "md-button lab-btn", type: "button", text: ex.url ? "Load URL" : "Use playground", onclick: function () { if (ex.url) { url.value = ex.url; } send(); } });
        body.appendChild(L.exercise(ex, i, {
          input: ex.type === "answer" ? "text" : null,
          extra: [load],
          check: function (ex2, val) {
            if (ex2.type === "answer") {
              var ok = (ex2.expect || []).map(String).indexOf(String(val).trim().toLowerCase()) >= 0;
              return Promise.resolve({ ok: ok });
            }
            if (!last) return Promise.resolve({ ok: false, msg: "send a request first" });
            var f = new Function("r", "return (" + ex2.check + ")");
            return Promise.resolve({ ok: !!f(last) });
          }
        }));
      });
    });
  });
})();
