/* Shared helpers for the in-page labs. Each lab kind registers itself with Labs.register. */
(function () {
  if (window.Labs) return;
  var base = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
  var kinds = {};
  var loaded = {};

  function h(tag, attrs, children) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") e.className = attrs[k];
      else if (k === "text") e.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    [].concat(children || []).forEach(function (c) {
      if (c == null) return;
      e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return e;
  }

  function loadScript(url) {
    if (!loaded[url]) {
      loaded[url] = new Promise(function (res, rej) {
        var s = document.createElement("script");
        s.src = url;
        s.onload = res;
        s.onerror = function () { rej(new Error("Could not load " + url)); };
        document.head.appendChild(s);
      });
    }
    return loaded[url];
  }

  function editor(value, rows) {
    var t = h("textarea", { class: "lab-code", rows: String(rows || 6), spellcheck: "false", autocapitalize: "off", autocomplete: "off" });
    t.value = value || "";
    t.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        var s = t.selectionStart;
        t.value = t.value.slice(0, s) + "  " + t.value.slice(t.selectionEnd);
        t.selectionStart = t.selectionEnd = s + 2;
      }
    });
    return t;
  }

  function status(node, ok, msg) {
    node.className = "lab-status " + (ok === true ? "ok" : ok === false ? "bad" : "info");
    node.textContent = msg || "";
  }

  /* One self-checking exercise. check(input) returns {ok, msg}. */
  function exercise(ex, index, opts) {
    var out = h("div", { class: "lab-status" });
    var box = h("div", { class: "lab-ex", "data-ex": String(index + 1) });
    box.appendChild(h("p", { class: "lab-ex-prompt" }, [h("b", { text: "Exercise " + (index + 1) + ". " }), ex.prompt]));
    var input = null;
    if (opts.input === "code") {
      input = editor(ex.starter || "", ex.rows || 4);
      box.appendChild(input);
    } else if (opts.input === "text") {
      input = h("input", { type: "text", class: "lab-answer", placeholder: ex.placeholder || "Your answer" });
      box.appendChild(input);
    }
    var row = h("div", { class: "lab-row" });
    var btn = h("button", { class: "md-button lab-btn", type: "button", text: opts.button || "Check" });
    btn.addEventListener("click", function () {
      status(out, null, "Checking...");
      btn.disabled = true;
      Promise.resolve()
        .then(function () { return opts.check(ex, input ? input.value : null); })
        .then(function (r) {
          status(out, r.ok, r.ok ? "Correct. " + (r.msg || "") : "Not yet. " + (ex.hint || "") + (r.msg ? " (" + r.msg + ")" : ""));
        })
        .catch(function (e) { status(out, false, "Not yet. " + (ex.hint || "") + " (" + (e.message || e) + ")"); })
        .then(function () { btn.disabled = false; });
    });
    row.appendChild(btn);
    (opts.extra || []).forEach(function (b) { row.appendChild(b); });
    box.appendChild(row);
    box.appendChild(out);
    return box;
  }

  function startCard(el, cfg, label, onStart) {
    el.innerHTML = "";
    el.classList.add("lab-card");
    var body = h("div", { class: "lab-body" });
    var btn = h("button", { class: "md-button md-button--primary lab-start", type: "button", text: "Start" });
    el.appendChild(h("div", { class: "lab-head" }, [h("strong", { text: cfg.title || label }), h("span", { class: "lab-note", text: " " + (cfg.note || "") })]));
    el.appendChild(h("div", { class: "lab-row" }, [btn, h("span", { class: "lab-note", text: label })]));
    el.appendChild(body);
    btn.addEventListener("click", function () {
      btn.disabled = true;
      btn.textContent = "Loading...";
      Promise.resolve()
        .then(function () { return onStart(body); })
        .then(function () { btn.parentNode.style.display = "none"; })
        .catch(function (e) {
          btn.disabled = false;
          btn.textContent = "Start";
          body.appendChild(h("div", { class: "lab-status bad", text: "Could not start: " + (e.message || e) }));
        });
    });
  }

  function init(el) {
    if (el.getAttribute("data-ready")) return;
    var kind = el.getAttribute("data-kind");
    if (!kinds[kind]) return;
    el.setAttribute("data-ready", "1");
    var src = el.getAttribute("data-src");
    var p = src ? fetch(base + src).then(function (r) { return r.json(); }) : Promise.resolve({});
    p.then(function (cfg) { kinds[kind](el, cfg); }).catch(function (e) {
      el.textContent = "Lab data could not be loaded: " + e.message;
    });
  }

  function scan() {
    [].forEach.call(document.querySelectorAll(".lab[data-kind]"), init);
  }

  window.Labs = {
    base: base, h: h, loadScript: loadScript, editor: editor, status: status, exercise: exercise, startCard: startCard,
    register: function (kind, fn) { kinds[kind] = fn; scan(); },
    scan: scan
  };
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", scan);
})();
