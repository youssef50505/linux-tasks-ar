/* ===== لينكس بالمصري — التطبيق ===== */
(function () {
  "use strict";

  var CHAPTERS = window.SITE_CHAPTERS || [];
  var GLOSSARY = window.SITE_GLOSSARY || [];
  var LS = {
    done: "lx-done-v1",
    open: "lx-open-v1",
    theme: "lx-theme-v1"
  };

  var state = {
    done: readJSON(LS.done, {}),
    open: readJSON(LS.open, {}),
    query: "",
    glossQuery: "",
    glossCat: "الكل"
  };

  function readJSON(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v && typeof v === "object" ? v : fallback; }
    catch (e) { return fallback; }
  }
  function saveJSON(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  /* inline `code` + **bold** */
  function rich(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  /* ---------- build nav + chapters ---------- */
  var navEl = document.getElementById("nav");
  var chaptersEl = document.getElementById("chapters");

  var labChapters = CHAPTERS.filter(function (c) { return c.kind !== "ref"; });
  var refChapters = CHAPTERS.filter(function (c) { return c.kind === "ref"; });

  function navLink(c) {
    var count = c.tasks ? c.tasks.length : 0;
    return '<a href="#' + c.id + '" data-target="' + c.id + '">' +
      '<span class="n">' + esc(c.num) + "</span>" +
      '<span class="t">' + esc(c.title) + "</span>" +
      (count ? '<span class="c">' + count + "</span>" : "") +
      "</a>";
  }

  navEl.innerHTML =
    '<div class="nav-group-label">الشيتات الخمسة</div>' +
    labChapters.map(navLink).join("") +
    (refChapters.length ? '<div class="nav-group-label">المرجع الفني</div>' + refChapters.map(navLink).join("") : "") +
    '<div class="nav-group-label">آخر حاجة</div>' +
    '<a href="#glossary" data-target="glossary"><span class="n">§</span><span class="t">قاموس الأوامر</span><span class="c">' + GLOSSARY.length + "</span></a>";

  function renderStep(step, i) {
    var h = '<li class="step">';
    if (step.label) h += '<p class="step-label">' + rich(step.label) + "</p>";
    if (step.text) h += '<p class="step-text">' + rich(step.text) + "</p>";
    if (step.cmd) {
      h += '<div class="cmd"><div class="cmd-bar"><span class="dot"></span><span class="lang">bash</span>' +
        '<button class="copy" type="button" data-copy="' + esc(step.cmd) + '">نسخ</button></div>' +
        "<pre><code>" + esc(step.cmd) + "</code></pre></div>";
    }
    if (step.why) h += '<div class="why"><span>' + rich(step.why) + "</span></div>";
    h += "</li>";
    return h;
  }

  function renderTable(t) {
    var h = '<p class="tbl-title">' + rich(t.title) + "</p><div class=\"table-wrap\"><table><thead><tr>";
    h += t.head.map(function (x) { return "<th>" + rich(x) + "</th>"; }).join("");
    h += "</tr></thead><tbody>";
    h += t.rows.map(function (r) {
      return "<tr>" + r.map(function (cell) { return "<td>" + rich(cell) + "</td>"; }).join("") + "</tr>";
    }).join("");
    return h + "</tbody></table></div>";
  }

  function renderTask(c, t) {
    var isRef = c.kind === "ref";
    var isOpen = state.open[t.id];
    if (isOpen === undefined) isOpen = !!isRef;
    var isDone = !!state.done[t.id];
    var h = '<article class="task' + (isOpen ? " open" : "") + (isDone ? " done" : "") + '" id="' + t.id + '" data-task="' + t.id + '">';
    h += '<div class="task-head">';
    h += '<button class="task-check" type="button" data-check="' + t.id + '" aria-label="علّم كخلصان" aria-pressed="' + isDone + '">تم</button>';
    h += '<div class="task-headtext">';
    h += '<div class="task-kicker">' + (isRef ? "موضوع" : "تمرين") + " " + esc(t.n || "") + "</div>";
    h += '<h3 class="task-title">' + rich(t.title) + "</h3>";
    if (t.goal) h += '<p class="task-goal"><b>' + (isRef ? "الفكرة" : "المطلوب") + ':</b> ' + rich(t.goal) + "</p>";
    h += "</div>";
    h += '<button class="task-toggle" type="button" data-toggle="' + t.id + '">' + (isOpen ? "اقفل" : "اعرض الحل") + "</button>";
    h += "</div>";
    h += '<div class="task-body">';
    if (t.intro) h += '<p class="step-text" style="margin-top:14px">' + rich(t.intro) + "</p>";
    h += '<ol class="steps">';
    (t.steps || []).forEach(function (s, i) {
      if (s.type === "table") h += '<li class="step">' + renderTable(s) + "</li>";
      else h += renderStep(s, i);
    });
    h += "</ol>";
    if (t.note) h += '<div class="note"><span>' + rich(t.note) + "</span></div>";
    if (t.warn) h += '<div class="warn"><span>' + rich(t.warn) + "</span></div>";
    if (t.oldnew) h += '<div class="oldnew"><span>' + rich(t.oldnew) + "</span></div>";
    h += "</div></article>";
    return h;
  }

  function renderChapter(c) {
    var h = '<section class="chapter" id="' + c.id + '">';
    h += '<div class="chapter-head"><span class="chapter-num">' + esc(c.num) + "</span><div>";
    h += "<h2>" + esc(c.title) + "</h2>";
    if (c.sub) h += '<p class="chapter-sub">' + rich(c.sub) + "</p>";
    if (c.intro) h += '<p class="chapter-intro">' + rich(c.intro) + "</p>";
    if (c.source) h += '<span class="source-tag">' + esc(c.source) + "</span>";
    h += "</div></div>";
    h += (c.tasks || []).map(function (t, i) { t.n = t.n || (i + 1); return renderTask(c, t); }).join("");
    return h + "</section>";
  }

  chaptersEl.innerHTML = CHAPTERS.map(renderChapter).join("");

  /* ---------- stats ---------- */
  var totalTasks = CHAPTERS.reduce(function (a, c) { return a + (c.tasks ? c.tasks.length : 0); }, 0);
  var totalSteps = CHAPTERS.reduce(function (a, c) {
    return a + (c.tasks || []).reduce(function (b, t) {
      return b + (t.steps || []).filter(function (s) { return s.cmd; }).length;
    }, 0);
  }, 0);
  document.getElementById("hero-stats").innerHTML =
    '<div class="stat"><b>' + CHAPTERS.length + "</b><span>فصل ومرجع</span></div>" +
    '<div class="stat"><b>' + totalTasks + "</b><span>تمرين وموضوع</span></div>" +
    '<div class="stat"><b>' + totalSteps + "</b><span>أمر جاهز للنسخ</span></div>" +
    '<div class="stat"><b>' + GLOSSARY.length + "</b><span>أمر في القاموس</span></div>";

  /* ---------- progress ---------- */
  function updateProgress() {
    var done = Object.keys(state.done).filter(function (k) { return state.done[k]; }).length;
    document.getElementById("progress-text").textContent = done + "/" + totalTasks;
    var pct = totalTasks ? Math.round((done / totalTasks) * 100) : 0;
    document.getElementById("progress-fill").style.width = pct + "%";
  }
  updateProgress();

  /* ---------- interactions ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-toggle]");
    if (t) {
      var id = t.getAttribute("data-toggle");
      var card = document.getElementById(id);
      var open = card.classList.toggle("open");
      state.open[id] = open;
      saveJSON(LS.open, state.open);
      t.textContent = open ? "اقفل" : "اعرض الحل";
      return;
    }
    var c = e.target.closest("[data-check]");
    if (c) {
      var tid = c.getAttribute("data-check");
      var done = !state.done[tid];
      state.done[tid] = done;
      saveJSON(LS.done, state.done);
      document.getElementById(tid).classList.toggle("done", done);
      c.setAttribute("aria-pressed", String(done));
      updateProgress();
      return;
    }
    var cp = e.target.closest("[data-copy]");
    if (cp) {
      var text = cp.getAttribute("data-copy");
      var ok = function () {
        cp.textContent = "اتنسخ"; cp.classList.add("ok");
        setTimeout(function () { cp.textContent = "نسخ"; cp.classList.remove("ok"); }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(ok).catch(fallbackCopy);
      } else fallbackCopy();
      function fallbackCopy() {
        var ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); ok(); } catch (err) {}
        document.body.removeChild(ta);
      }
      return;
    }
  });

  /* ---------- search ---------- */
  var searchEl = document.getElementById("search");
  var statusEl = document.getElementById("search-status");

  function taskHaystack(t) {
    var parts = [t.title, t.goal, t.note, t.warn, t.intro];
    (t.steps || []).forEach(function (s) {
      parts.push(s.label, s.text, s.cmd, s.why);
      if (s.type === "table") {
        parts.push(s.title);
        s.rows.forEach(function (r) { parts.push(r.join(" ")); });
      }
    });
    return parts.filter(Boolean).join(" ").toLowerCase();
  }

  function runSearch(q) {
    state.query = q.trim().toLowerCase();
    var cards = document.querySelectorAll(".task");
    var shown = 0, chaptersWith = {};
    cards.forEach(function (card) {
      var task = findTask(card.getAttribute("data-task"));
      if (!task) return;
      var match = !state.query || taskHaystack(task).indexOf(state.query) !== -1;
      card.classList.toggle("hidden", !match);
      if (match) {
        shown++;
        chaptersWith[task.__ch] = true;
        if (state.query && !card.classList.contains("open")) {
          card.classList.add("open");
          var btn = card.querySelector("[data-toggle]");
          if (btn) btn.textContent = "اقفل";
        }
      }
    });
    document.querySelectorAll(".chapter").forEach(function (sec) {
      if (sec.id === "glossary") return;
      var any = sec.querySelectorAll(".task:not(.hidden)").length > 0;
      sec.classList.toggle("hidden", !any && !!state.query);
    });
    if (state.query) {
      statusEl.hidden = false;
      statusEl.innerHTML = "نتايج البحث عن <b>" + esc(q) + "</b>: <b>" + shown + "</b> تمرين/موضوع. امسح البحث ترجع للكل.";
    } else {
      statusEl.hidden = true;
      document.querySelectorAll(".task").forEach(function (card) {
        var id = card.getAttribute("data-task");
        var isRef = card.closest(".chapter").classList.contains("ref");
        if (state.open[id] === undefined) {
          card.classList.remove("open");
          var b = card.querySelector("[data-toggle]"); if (b) b.textContent = "اعرض الحل";
        }
      });
    }
  }

  var TASK_INDEX = {};
  CHAPTERS.forEach(function (c) {
    (c.tasks || []).forEach(function (t) { t.__ch = c.id; TASK_INDEX[t.id] = t; });
  });
  function findTask(id) { return TASK_INDEX[id]; }

  var searchTimer;
  searchEl.addEventListener("input", function () {
    clearTimeout(searchTimer);
    var v = searchEl.value;
    searchTimer = setTimeout(function () { runSearch(v); }, 140);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== searchEl &&
        !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) {
      e.preventDefault(); searchEl.focus();
    }
    if (e.key === "Escape" && document.activeElement === searchEl) {
      searchEl.value = ""; runSearch(""); searchEl.blur();
    }
  });

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById("theme-toggle");
  var themeIcon = document.getElementById("theme-icon");
  function applyTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    themeIcon.textContent = mode === "light" ? "ليلي" : "نهاري";
    try { localStorage.setItem(LS.theme, mode); } catch (e) {}
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem(LS.theme); } catch (e) {}
  if (!savedTheme) savedTheme = "dark";
  applyTheme(savedTheme);
  themeBtn.addEventListener("click", function () {
    applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
  });

  /* ---------- mobile drawer ---------- */
  var burger = document.getElementById("burger");
  var sidebar = document.getElementById("sidebar");
  var overlay = document.getElementById("overlay");
  function closeDrawer() {
    sidebar.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    overlay.hidden = true;
  }
  burger.addEventListener("click", function () {
    var open = sidebar.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    overlay.hidden = !open;
  });
  overlay.addEventListener("click", closeDrawer);
  sidebar.addEventListener("click", function (e) { if (e.target.closest("a")) closeDrawer(); });

  /* ---------- scroll spy ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = links.map(function (a) { return document.getElementById(a.getAttribute("data-target")); }).filter(Boolean);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("data-target") === en.target.id);
        });
      });
    }, { rootMargin: "-20% 0px -70% 0px", threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------- glossary ---------- */
  var glossBody = document.getElementById("gloss-body");
  var glossSearch = document.getElementById("gloss-search");
  var glossCount = document.getElementById("gloss-count");
  var chipsEl = document.getElementById("gloss-chips");

  var cats = ["الكل"].concat(GLOSSARY.map(function (g) { return g.cat; })
    .filter(function (v, i, a) { return v && a.indexOf(v) === i; }));

  chipsEl.innerHTML = cats.map(function (c) {
    return '<button class="chip' + (c === "الكل" ? " on" : "") + '" type="button" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
  }).join("");

  function renderGloss() {
    var q = state.glossQuery.trim().toLowerCase();
    var rows = GLOSSARY.filter(function (g) {
      var catOk = state.glossCat === "الكل" || g.cat === state.glossCat;
      var hay = (g.cmd + " " + g.cat + " " + g.ar + " " + (g.ex || "")).toLowerCase();
      return catOk && (!q || hay.indexOf(q) !== -1);
    });
    glossCount.textContent = rows.length + " أمر" + (q || state.glossCat !== "الكل" ? " (مفلتر من " + GLOSSARY.length + ")" : " في القاموس");
    if (!rows.length) {
      glossBody.innerHTML = '<tr><td colspan="4" class="gloss-empty">مفيش أمر بالاسم ده. جرب كلمة تانية أو اختار «الكل».</td></tr>';
      return;
    }
    glossBody.innerHTML = rows.map(function (g) {
      return "<tr><td>" + esc(g.cmd) + "</td><td>" + esc(g.cat) + "</td><td>" + rich(g.ar) + "</td><td>" + esc(g.ex || "") + "</td></tr>";
    }).join("");
  }

  glossSearch.addEventListener("input", function () {
    state.glossQuery = glossSearch.value;
    renderGloss();
  });
  chipsEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]");
    if (!b) return;
    state.glossCat = b.getAttribute("data-cat");
    Array.prototype.forEach.call(chipsEl.children, function (c) { c.classList.toggle("on", c === b); });
    renderGloss();
  });
  renderGloss();

  /* ---------- deep link: #task-id يفتح الحل ---------- */
  function openFromHash() {
    var h = (location.hash || "").replace("#", "");
    if (!h) return;
    var card = document.getElementById(h);
    if (card && card.classList.contains("task")) {
      if (!card.classList.contains("open")) {
        card.classList.add("open");
        state.open[h] = true;
        saveJSON(LS.open, state.open);
        var b = card.querySelector("[data-toggle]");
        if (b) b.textContent = "اقفل";
      }
      setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 120);
    }
  }
  openFromHash();
  window.addEventListener("hashchange", openFromHash);

  /* ---------- repo link ---------- */
  var repo = "https://github.com/youssef50505/linux-tasks-ar";
  var rl = document.getElementById("repo-link");
  if (rl) rl.href = repo;
})();
