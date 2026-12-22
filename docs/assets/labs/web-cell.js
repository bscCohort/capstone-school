/* Web lab: live HTML/CSS/JS editor with a sandboxed preview. Panes can show vanilla JS next to React. */
(function () {
  var seq = 0;
  function frame(code, test, id) {
    var extra = "";
    if (test) {
      extra = "<script>window.addEventListener('load',function(){setTimeout(function(){function assert(c,m){if(!c)throw new Error(m||'check failed')}" +
        "try{" + test + "\nparent.postMessage({lab:'" + id + "',ok:true},'*')}catch(e){parent.postMessage({lab:'" + id + "',ok:false,msg:String(e.message||e)},'*')}},300)});<\/script>";
    }
    return code + extra;
  }

  window.Labs.register("web", function (el, cfg) {
    var L = window.Labs, h = L.h;
    L.startCard(el, cfg, "Runs in a sandboxed frame. Nothing is sent anywhere.", function (body) {
      var split = h("div", { class: (cfg.panes || []).length > 1 ? "lab-split" : "" });
      (cfg.panes || []).forEach(function (p) {
        var col = h("div");
        var ta = L.editor(p.code, p.rows || 9);
        var fr = h("iframe", { class: "lab-preview", sandbox: "allow-scripts", title: p.title || "Preview" });
        function render() { fr.srcdoc = ta.value; }
        var t;
        ta.addEventListener("input", function () { clearTimeout(t); t = setTimeout(render, 400); });
        col.appendChild(h("div", { class: "lab-note", text: p.title || "" }));
        col.appendChild(ta);
        col.appendChild(fr);
        split.appendChild(col);
        render();
      });
      body.appendChild(split);
      (cfg.exercises || []).forEach(function (ex, i) {
        var id = "web" + (++seq);
        var fr = h("iframe", { class: "lab-preview", sandbox: "allow-scripts", title: "Exercise preview", style: "height:7rem;display:none" });
        var pending = null;
        function onMsg(e) {
          if (e.data && e.data.lab === id && pending) { var p = pending; pending = null; p(e.data); }
        }
        window.addEventListener("message", onMsg);
        var box = L.exercise(ex, i, {
          input: "code",
          check: function (ex2, code) {
            return new Promise(function (res, rej) {
              var timer = setTimeout(function () { pending = null; rej(new Error("no result, check the code for errors")); }, 5000);
              pending = function (d) { clearTimeout(timer); res({ ok: d.ok, msg: d.ok ? "" : d.msg }); };
              fr.style.display = "";
              fr.srcdoc = frame(code, ex2.test, id);
            });
          }
        });
        box.appendChild(fr);
        body.appendChild(box);
      });
    });
  });
})();
