/* Git lab: Learn Git Branching, embedded on demand, with three named levels. */
(function () {
  window.Labs.register("git", function (el, cfg) {
    var L = window.Labs, h = L.h;
    L.startCard(el, cfg, "Opens the free Learn Git Branching game inside this page.", function (body) {
      var base = "https://learngitbranching.js.org/";
      var frame = h("iframe", { title: "Learn Git Branching", loading: "lazy", "data-role": "git-frame", src: base + "?NODEMO&level=" + (cfg.levels[0].id) });
      var row = h("div", { class: "lab-row" });
      cfg.levels.forEach(function (lv, i) {
        row.appendChild(h("button", { class: "md-button lab-btn", type: "button", text: (i + 1) + ". " + lv.name, onclick: function () { frame.src = base + "?NODEMO&level=" + lv.id; } }));
      });
      body.appendChild(h("p", { class: "lab-note", text: "Do these three levels in order. The game tells you when a level is complete." }));
      body.appendChild(row);
      body.appendChild(h("div", { class: "lab-git" }, [frame]));
      body.appendChild(h("p", { class: "lab-note" }, ["Frame not loading? ", h("a", { href: base, target: "_blank", rel: "noopener", text: "Open Learn Git Branching in a new tab" }), "."]));
    });
  });
})();
