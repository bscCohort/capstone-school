/* Terminal lab: a small practice shell with an in-memory file system. It is a simulation, not Linux. */
(function () {
  function dir() { return { t: "d", c: {} }; }
  function file(s) { return { t: "f", s: s }; }

  function newFs() {
    var root = dir();
    var home = dir();
    root.c.home = dir();
    root.c.home.c.student = home;
    home.c["notes.txt"] = file("buy milk\nlearn linux\nship the project\n");
    home.c[".secret"] = file("hidden file\n");
    var data = dir();
    data.c["students.csv"] = file("name,city,marks\nAsha,Berhampur,78\nRavi,Bhubaneswar,64\nMeena,Berhampur,91\nKiran,Cuttack,55\n");
    home.c.data = data;
    var logs = dir();
    logs.c["app.log"] = file("INFO start\nINFO ready\nERROR db timeout\nINFO request ok\nERROR bad token\nWARN slow request\nINFO request ok\nERROR disk full\nINFO stop\n");
    home.c.logs = logs;
    return root;
  }

  function Shell() {
    this.root = newFs();
    this.cwd = "/home/student";
    this.history = [];
    this.last = { cmd: "", out: "" };
  }
  Shell.prototype.resolve = function (p) {
    if (p === "~" || p.indexOf("~/") === 0) p = "/home/student" + p.slice(1);
    var parts = (p.charAt(0) === "/" ? p : this.cwd + "/" + p).split("/");
    var stack = [];
    parts.forEach(function (x) {
      if (!x || x === ".") return;
      if (x === "..") stack.pop(); else stack.push(x);
    });
    return "/" + stack.join("/");
  };
  Shell.prototype.get = function (abs) {
    var n = this.root;
    var parts = abs.split("/").filter(Boolean);
    for (var i = 0; i < parts.length; i++) {
      if (!n || n.t !== "d" || !(parts[i] in n.c)) return null;
      n = n.c[parts[i]];
    }
    return n;
  };
  Shell.prototype.parent = function (abs) {
    var parts = abs.split("/").filter(Boolean);
    var name = parts.pop();
    return { dir: this.get("/" + parts.join("/")), name: name };
  };
  Shell.prototype.read = function (p) {
    var n = this.get(this.resolve(p));
    return n && n.t === "f" ? n.s : null;
  };
  Shell.prototype.exists = function (p) { return !!this.get(this.resolve(p)); };
  Shell.prototype.isDir = function (p) { var n = this.get(this.resolve(p)); return !!n && n.t === "d"; };

  function tokenize(line) {
    var toks = [], cur = "", q = null, has = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line[i];
      if (q) { if (ch === q) q = null; else cur += ch; }
      else if (ch === "'" || ch === '"') { q = ch; has = true; }
      else if (ch === " " || ch === "\t") { if (cur || has) { toks.push(cur); cur = ""; has = false; } }
      else if (ch === "|") { if (cur || has) { toks.push(cur); cur = ""; has = false; } toks.push("|"); }
      else if (ch === ">") {
        if (cur || has) { toks.push(cur); cur = ""; has = false; }
        if (line[i + 1] === ">") { toks.push(">>"); i++; } else toks.push(">");
      }
      else { cur += ch; }
    }
    if (cur || has) toks.push(cur);
    return toks;
  }

  function flags(args) {
    var f = {}, rest = [];
    args.forEach(function (a) {
      if (/^-[a-zA-Z]+$/.test(a) && rest.length === 0 || /^-[a-zA-Z]+$/.test(a)) a.slice(1).split("").forEach(function (c) { f[c] = true; });
      else rest.push(a);
    });
    return { f: f, rest: rest };
  }

  var CMDS = {
    pwd: function (sh) { return { out: sh.cwd + "\n" }; },
    help: function () { return { out: "Commands: pwd ls cd mkdir touch cat echo grep wc head tail sort uniq rm cp mv clear history\nPipes (|) and redirects (> >>) work.\n" }; },
    history: function (sh) { return { out: sh.history.map(function (c, i) { return (i + 1) + "  " + c; }).join("\n") + "\n" }; },
    clear: function () { return { clear: true, out: "" }; },
    echo: function (sh, a) { return { out: a.join(" ") + "\n" }; },
    ls: function (sh, a) {
      var p = flags(a), path = p.rest[0] || ".", abs = sh.resolve(path), n = sh.get(abs);
      if (!n) return { err: "ls: cannot access '" + path + "': No such file or directory\n" };
      if (n.t === "f") return { out: path + "\n" };
      var names = Object.keys(n.c).sort();
      if (!p.f.a) names = names.filter(function (x) { return x[0] !== "."; });
      else names = [".", ".."].concat(names);
      if (p.f.l) return { out: names.map(function (x) { var c = n.c[x]; return (c && c.t === "d" ? "drwxr-xr-x" : "-rw-r--r--") + " student " + (c && c.t === "f" ? c.s.length : 4096) + " " + x; }).join("\n") + "\n" };
      return { out: names.join("  ") + "\n" };
    },
    cd: function (sh, a) {
      var path = a[0] || "/home/student", abs = sh.resolve(path), n = sh.get(abs);
      if (!n) return { err: "cd: " + path + ": No such file or directory\n" };
      if (n.t !== "d") return { err: "cd: " + path + ": Not a directory\n" };
      sh.cwd = abs === "/" ? "/" : abs; return { out: "" };
    },
    mkdir: function (sh, a) {
      var p = flags(a), err = "";
      p.rest.forEach(function (x) {
        var abs = sh.resolve(x);
        if (p.f.p) {
          var n = sh.root; abs.split("/").filter(Boolean).forEach(function (part) { if (!(part in n.c)) n.c[part] = dir(); n = n.c[part]; });
          return;
        }
        var pr = sh.parent(abs);
        if (!pr.dir || pr.dir.t !== "d") err += "mkdir: cannot create directory '" + x + "': No such file or directory\n";
        else if (pr.name in pr.dir.c) err += "mkdir: cannot create directory '" + x + "': File exists\n";
        else pr.dir.c[pr.name] = dir();
      });
      return err ? { err: err } : { out: "" };
    },
    touch: function (sh, a) {
      a.forEach(function (x) { var pr = sh.parent(sh.resolve(x)); if (pr.dir && !(pr.name in pr.dir.c)) pr.dir.c[pr.name] = file(""); });
      return { out: "" };
    },
    cat: function (sh, a, inp) {
      if (!a.length) return { out: inp || "" };
      var out = "";
      for (var i = 0; i < a.length; i++) { var s = sh.read(a[i]); if (s === null) return { err: "cat: " + a[i] + ": No such file or directory\n", out: out }; out += s; }
      return { out: out };
    },
    grep: function (sh, a, inp) {
      var p = flags(a), pat = p.rest[0], files = p.rest.slice(1), text = inp || "";
      if (pat === undefined) return { err: "grep: missing pattern\n" };
      if (files.length) { text = ""; for (var i = 0; i < files.length; i++) { var s = sh.read(files[i]); if (s === null) return { err: "grep: " + files[i] + ": No such file or directory\n" }; text += s; } }
      var re = new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), p.f.i ? "i" : "");
      var lines = text.split("\n"); if (lines[lines.length - 1] === "") lines.pop();
      var hit = [];
      lines.forEach(function (l, i) { var m = re.test(l); if (p.f.v ? !m : m) hit.push((p.f.n ? (i + 1) + ":" : "") + l); });
      return { out: p.f.c ? hit.length + "\n" : hit.length ? hit.join("\n") + "\n" : "" };
    },
    wc: function (sh, a, inp) {
      var p = flags(a), text = inp || "";
      if (p.rest.length) { text = sh.read(p.rest[0]); if (text === null) return { err: "wc: " + p.rest[0] + ": No such file or directory\n" }; }
      var l = (text.match(/\n/g) || []).length, w = (text.trim() ? text.trim().split(/\s+/).length : 0);
      if (p.f.l) return { out: l + "\n" }; if (p.f.w) return { out: w + "\n" };
      return { out: l + " " + w + " " + text.length + "\n" };
    },
    head: function (sh, a, inp) { return slice(sh, a, inp, true); },
    tail: function (sh, a, inp) { return slice(sh, a, inp, false); },
    sort: function (sh, a, inp) {
      var p = flags(a), text = inp || "";
      if (p.rest.length) { text = sh.read(p.rest[0]); if (text === null) return { err: "sort: " + p.rest[0] + ": No such file or directory\n" }; }
      var lines = text.split("\n"); if (lines[lines.length - 1] === "") lines.pop();
      lines.sort(); if (p.f.r) lines.reverse();
      return { out: lines.length ? lines.join("\n") + "\n" : "" };
    },
    uniq: function (sh, a, inp) {
      var lines = (inp || "").split("\n"); if (lines[lines.length - 1] === "") lines.pop();
      return { out: lines.filter(function (l, i) { return i === 0 || l !== lines[i - 1]; }).join("\n") + (lines.length ? "\n" : "") };
    },
    rm: function (sh, a) {
      var p = flags(a), err = "";
      p.rest.forEach(function (x) {
        var abs = sh.resolve(x), n = sh.get(abs);
        if (!n) { err += "rm: cannot remove '" + x + "': No such file or directory\n"; return; }
        if (n.t === "d" && !p.f.r) { err += "rm: cannot remove '" + x + "': Is a directory\n"; return; }
        var pr = sh.parent(abs); delete pr.dir.c[pr.name];
      });
      return err ? { err: err } : { out: "" };
    },
    cp: function (sh, a) {
      var s = sh.read(a[0]); if (s === null) return { err: "cp: cannot stat '" + a[0] + "'\n" };
      var d = sh.resolve(a[1]); if (sh.isDir(d)) d = d + "/" + a[0].split("/").pop();
      var pr = sh.parent(d); pr.dir.c[pr.name] = file(s); return { out: "" };
    },
    mv: function (sh, a) {
      var src = sh.resolve(a[0]), n = sh.get(src); if (!n) return { err: "mv: cannot stat '" + a[0] + "'\n" };
      var d = sh.resolve(a[1]); if (sh.isDir(d)) d = d + "/" + a[0].split("/").pop();
      var pr = sh.parent(d); pr.dir.c[pr.name] = n; var sp = sh.parent(src); delete sp.dir.c[sp.name]; return { out: "" };
    }
  };
  function slice(sh, a, inp, head) {
    var n = 10, rest = [];
    for (var i = 0; i < a.length; i++) { if (a[i] === "-n") { n = parseInt(a[++i], 10); } else if (/^-\d+$/.test(a[i])) n = -parseInt(a[i], 10); else rest.push(a[i]); }
    var text = inp || ""; if (rest.length) { text = sh.read(rest[0]); if (text === null) return { err: "No such file: " + rest[0] + "\n" }; }
    var lines = text.split("\n"); if (lines[lines.length - 1] === "") lines.pop();
    var pick = head ? lines.slice(0, n) : lines.slice(-n);
    return { out: pick.length ? pick.join("\n") + "\n" : "" };
  }

  Shell.prototype.run = function (line) {
    var self = this, toks = tokenize(line.trim());
    if (!toks.length) return { out: "" };
    this.history.push(line.trim());
    var stages = [[]];
    toks.forEach(function (t) { if (t === "|") stages.push([]); else stages[stages.length - 1].push(t); });
    var inp = "", out = "", err = "", clear = false;
    for (var s = 0; s < stages.length; s++) {
      var st = stages[s], redirect = null, append = false, args = [];
      for (var i = 0; i < st.length; i++) {
        if (st[i] === ">" || st[i] === ">>") { append = st[i] === ">>"; redirect = st[++i]; }
        else args.push(st[i]);
      }
      var cmd = args.shift();
      if (!cmd) continue;
      if (!CMDS[cmd]) { err += cmd + ": command not found\n"; out = ""; break; }
      var r = CMDS[cmd](self, args, inp);
      if (r.err) err += r.err;
      if (r.clear) clear = true;
      out = r.out || "";
      if (redirect) {
        var pr = self.parent(self.resolve(redirect));
        if (!pr.dir) { err += "cannot write to " + redirect + "\n"; }
        else { var old = pr.dir.c[pr.name]; pr.dir.c[pr.name] = file((append && old && old.t === "f" ? old.s : "") + out); }
        out = "";
      }
      inp = out;
    }
    this.last = { cmd: line.trim(), out: out + err };
    return { out: out, err: err, clear: clear };
  };

  window.Labs.register("terminal", function (el, cfg) {
    var L = window.Labs, h = L.h;
    L.startCard(el, cfg, "A practice shell inside the page. It is a simulation, not a full Linux machine.", function (body) {
      var sh = new Shell();
      var term = h("div", { class: "lab-term", "data-role": "terminal" });
      var input = h("input", { type: "text", autocomplete: "off", spellcheck: "false", autocapitalize: "off", "aria-label": "Command" });
      var prompt = h("span", { class: "prompt" });
      var row = h("div", { class: "line" }, [prompt, input]);
      function show() { prompt.textContent = "student@practice:" + sh.cwd.replace("/home/student", "~") + "$ "; }
      function print(txt, cls) { var d = h("div", { class: "line", text: txt }); if (cls) d.className += " " + cls; term.insertBefore(d, row); }
      term.appendChild(row);
      show();
      input.addEventListener("keydown", function (e) {
        if (e.key !== "Enter") return;
        var line = input.value; input.value = "";
        print(prompt.textContent + line);
        var r = sh.run(line);
        if (r.clear) { [].slice.call(term.querySelectorAll(".line")).forEach(function (n) { if (n !== row) term.removeChild(n); }); }
        if (r.out) print(r.out.replace(/\n$/, ""));
        if (r.err) print(r.err.replace(/\n$/, ""));
        show(); term.scrollTop = term.scrollHeight;
      });
      term.addEventListener("click", function () { input.focus(); });
      body.appendChild(h("p", { class: "lab-note", text: "Type a command and press Enter. Try: help" }));
      body.appendChild(term);
      (cfg.exercises || []).forEach(function (ex, i) {
        body.appendChild(L.exercise(ex, i, {
          input: null,
          check: function (ex2) {
            var f = new Function("s", "return (" + ex2.check + ")");
            return Promise.resolve({ ok: !!f(sh) });
          }
        }));
      });
      if (cfg.linkout) body.appendChild(h("p", { class: "lab-note" }, ["Need a full Linux machine in the browser? Try ", h("a", { href: cfg.linkout, target: "_blank", rel: "noopener", text: "WebVM" }), " (opens another site, takes a minute to start)."]));
    });
  });
})();
