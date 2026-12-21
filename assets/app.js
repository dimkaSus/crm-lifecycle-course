/* CRM & Lifecycle course — router, views, quizzes, progress */
(function () {
  "use strict";

  var MODULES = window.COURSE_MODULES || [];
  var GLOSSARY = window.COURSE_GLOSSARY || [];
  var EXAM = window.COURSE_EXAM || [];
  var TEMPLATES = window.COURSE_TEMPLATES || [];
  var APP_VERSION = "2.0";
  var APP_DATE = "декабрь 2026";
  var VERSION_FOOTER = "Версия " + APP_VERSION + " · " + APP_DATE;
  var VERSION_SIDE = "v" + APP_VERSION + " · " + APP_DATE;
  // Ключ схемы хранения прогресса в localStorage. Не является версией курса.
  var STORE = "crm_lifecycle_course_v3";
  var byId = {};
  // Мини-кейсы хранятся отдельным полем и встраиваются в контент модуля перед
  // чек-листом: так они попадают в оглавление, поиск и рендер без правок основного текста.
  MODULES.forEach(function (m) {
    if (!m.caseHtml) return;
    var mk = '<h2 id="checklist">';
    var idx = m.content.indexOf(mk);
    if (idx >= 0) {
      m.content = m.content.slice(0, idx) + m.caseHtml + "\n\n" + m.content.slice(idx);
    } else {
      m.content += "\n" + m.caseHtml;
    }
  });

  var TRACKS = [
    {
      id: "foundation",
      roman: "I",
      title: "Экономика и система",
      subtitle: "Метрики, цели, данные, аналитика, база и каналы — фундамент решений.",
      ids: ["metrics", "goals", "stack", "analytics", "segments", "channels"]
    },
    {
      id: "conversion",
      roman: "II",
      title: "Поведение и конверсия",
      subtitle: "Поведение, креатив, CRO, дизайн, офферы и монетизация — слой контакта.",
      ids: ["behavioral", "creative", "design", "offers", "monetization"]
    },
    {
      id: "leadership",
      roman: "III",
      title: "Масштаб и лидерство",
      subtitle: "ML, будущее, operating model и capstone — масштаб и защита стратегии.",
      ids: ["ml", "future", "leadership"]
    }
  ];
  var MODULE_ORDER = [];
  TRACKS.forEach(function (t) { t.ids.forEach(function (id) { MODULE_ORDER.push(id); }); });
  MODULES.sort(function (a, b) {
    var ia = MODULE_ORDER.indexOf(a.id);
    var ib = MODULE_ORDER.indexOf(b.id);
    if (ia < 0) ia = 999;
    if (ib < 0) ib = 999;
    return ia - ib;
  });
  MODULES.forEach(function (m, i) {
    m.num = ("0" + (i + 1)).slice(-2);
    m.track = TRACKS.filter(function (t) { return t.ids.indexOf(m.id) >= 0; })[0] || TRACKS[0];
    byId[m.id] = m;
  });
  var TOTAL_MINUTES = MODULES.reduce(function (n, m) { return n + (m.duration || 0); }, 0);
  var TOTAL_HOURS = Math.round(TOTAL_MINUTES / 60);
  var LAB_COUNT = MODULES.reduce(function (n, m) {
    return n + ((m.content.match(/data-lab=/g) || []).length);
  }, 0);

  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function seededShuffle(arr, seed) {
    var a = arr.slice(), s = seed >>> 0;
    function rnd() {
      s |= 0; s = s + 0x6D2B79F5 | 0;
      var t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function shuffleInPlace(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function randomPaperQuestion(q) {
    var order = shuffleInPlace(q.options.map(function (_, i) { return i; }));
    return Object.assign({}, q, {
      options: order.map(function (i) { return q.options[i]; }),
      answer: order.indexOf(q.answer),
      orders: order
    });
  }
  var QUIZ_SIZE = 5;
  var EXAM_SIZE = 28;
  var EXAM_BY_ID = {};
  MODULES.forEach(function (m) {
    byId[m.id] = m;
    m.quiz.forEach(function (q, i) { q.qid = m.id + "-" + (i + 1); q.module = m.id; });
  });
  EXAM.forEach(function (q, i) {
    if (!q.id) q.id = "ex-" + ("0" + (i + 1)).slice(-2);
    q.qid = q.id;
    EXAM_BY_ID[q.id] = q;
  });
  // EN content layer: questions get the same qids as the Russian original by index.
  var CONTENT_EN = (window.COURSE_CONTENT_EN && window.COURSE_CONTENT_EN.modules) || {};
  Object.keys(CONTENT_EN).forEach(function (id) {
    var en = CONTENT_EN[id], base = byId[id];
    if (!en || !base) return;
    if (Array.isArray(en.quiz)) {
      en.quiz.forEach(function (q, i) {
        q.qid = base.quiz[i] ? base.quiz[i].qid : id + "-" + (i + 1);
        q.module = id;
      });
    }
  });
  function moduleView(m) {
    if (state.lang !== "en" || !CONTENT_EN[m.id] || !CONTENT_EN[m.id].content) {
      return { m: m, translated: false };
    }
    var en = CONTENT_EN[m.id];
    var loc = Object.assign({}, m, {
      num: m.num,
      track: m.track,
      translatedEn: true
    });
    ["short", "title", "lead", "level", "duration", "tags", "takeaways", "quiz"].forEach(function (k) {
      if (en[k] !== undefined) loc[k] = en[k];
    });
    var content = en.content;
    var caseHtml = en.caseHtml !== undefined ? en.caseHtml : m.caseHtml;
    if (caseHtml) {
      var idx = content.indexOf('<h2 id="checklist">');
      if (idx >= 0) content = content.slice(0, idx) + caseHtml + "\n\n" + content.slice(idx);
      else content += "\n" + caseHtml;
    }
    loc.content = content;
    return { m: loc, translated: true };
  }
  function enNote(text) {
    return '<div class="i18n-note" role="note"><b>EN</b><span>' + esc(text) + '</span></div>';
  }
  var EN_GLOSSARY = (window.COURSE_CONTENT_EN && window.COURSE_CONTENT_EN.glossary) || [];
  var EN_EXAM = (window.COURSE_CONTENT_EN && window.COURSE_CONTENT_EN.exam) || {};
  function localizedGlossary() {
    if (state.lang === "en" && EN_GLOSSARY.length === GLOSSARY.length) {
      return GLOSSARY.map(function (g, i) {
        var e = EN_GLOSSARY[i] || {};
        return { term: e.term || g.term, cat: e.cat || g.cat, def: e.def || g.def };
      });
    }
    return GLOSSARY;
  }
  function localizedExamQ(q) {
    if (state.lang === "en" && q && EN_EXAM[q.id]) {
      var e = EN_EXAM[q.id];
      return {
        id: q.id, qid: q.qid, module: q.module, anchor: q.anchor, answer: q.answer,
        q: e.q || q.q, options: e.options || q.options, explanation: e.explanation || q.explanation
      };
    }
    return q;
  }
  var EN_TEMPLATES = (window.COURSE_CONTENT_EN && window.COURSE_CONTENT_EN.templates) || [];
  function localizedTemplates() {
    if (state.lang === "en" && EN_TEMPLATES.length === TEMPLATES.length) return EN_TEMPLATES;
    return TEMPLATES;
  }
  var EN_PRACTICE = (window.COURSE_CONTENT_EN && window.COURSE_CONTENT_EN.practice) || null;
  function localizedPractice() {
    if (state.lang === "en" && EN_PRACTICE && EN_PRACTICE.models && EN_PRACTICE.goals && EN_PRACTICE.constraints && EN_PRACTICE.rubric) return EN_PRACTICE;
    return { models: PRACTICE.models, goals: PRACTICE.goals, constraints: PRACTICE.constraints, rubric: PRACTICE_RUBRIC };
  }

  var state = load();
  var exam = { active: false, index: 0, answers: {}, submitted: false, score: 0, paper: [] };
  Object.keys(byId).forEach(function (id) { syncCompletion(id); });
  var glossaryPreset = "";
  var tocSpy = null;
  var SEARCH = [];
  var HEADING_CACHE = {};
  var reviewFlow = null;

  function load() {
    var base = { completed: {}, quiz: {}, examBest: 0, practice: {}, rubric: {}, manual: {}, quizWrong: {}, quizLast: {}, examWrong: [], certName: "", review: { cards: {} }, lang: "ru" };
    try {
      var raw = localStorage.getItem(STORE);
      if (!raw) return base;
      var parsed = JSON.parse(raw) || {};
      var st = Object.assign(base, parsed);
      if (!st.practice || typeof st.practice !== "object") st.practice = {};
      if (!st.rubric || typeof st.rubric !== "object") st.rubric = {};
      if (!st.manual || typeof st.manual !== "object") st.manual = {};
      if (!st.quizWrong || typeof st.quizWrong !== "object") st.quizWrong = {};
      if (!st.quizLast || typeof st.quizLast !== "object") st.quizLast = {};
      if (!Array.isArray(st.examWrong)) st.examWrong = [];
      if (typeof st.certName !== "string") st.certName = "";
      if (!st.review || typeof st.review !== "object" || !st.review.cards || typeof st.review.cards !== "object" || Array.isArray(st.review.cards)) st.review = { cards: {} };
      if (st.lang !== "en" && st.lang !== "ru") st.lang = "ru";
      // Записи квизов старого формата (без ids/orders) не восстановить: убираем их,
      // а отметку модуля сохраняем как ручную.
      Object.keys(st.quiz).forEach(function (id) {
        var rec = st.quiz[id];
        if (!rec || !Array.isArray(rec.ids) || !Array.isArray(rec.orders) || rec.ids.length !== rec.orders.length || rec.ids.length !== (rec.answers || []).length) {
          delete st.quiz[id];
          if (st.completed[id]) st.manual[id] = true;
        }
      });
      return st;
    } catch (e) { return base; }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* file:// / private mode */ }
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function tr(msg) {
    if (state && state.lang === "en" && window.translateRaw) return window.translateRaw("en", msg);
    return msg;
  }
  function localize(root) {
    if (window.applyI18n) window.applyI18n(state.lang, root || document.body);
  }
  function toast(msg) {
    var t = qs("#toast");
    if (!t) return;
    t.textContent = tr(msg);
    t.classList.add("on");
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove("on"); }, 2200);
  }
  function completeCount() {
    return MODULES.filter(function (m) { return !!state.completed[m.id]; }).length;
  }
  function pct() {
    return Math.round((completeCount() / MODULES.length) * 100);
  }
  function nextModule() {
    return MODULES.filter(function (m) { return !state.completed[m.id]; })[0] || MODULES[0];
  }
  function isQuizPassed(id) {
    var rec = state.quiz[id];
    if (!rec || !rec.checked || !Array.isArray(rec.ids)) return false;
    var total = rec.ids.length;
    return total > 0 && rec.score >= Math.ceil(total * 0.7);
  }
  function syncCompletion(id) {
    if (isQuizPassed(id) || state.manual[id]) state.completed[id] = true;
    else delete state.completed[id];
  }
  function moduleStatusText(id) {
    if (isQuizPassed(id)) return "Засчитано квизом ✓";
    if (state.manual[id]) return "Отмечено вручную";
    return "В процессе";
  }
  function moduleManualLabel(id) {
    return state.manual[id] ? "Снять ручную отметку" : "Отметить пройденным без проверки";
  }
  function refreshModuleStatus(m) {
    var quizOk = isQuizPassed(m.id);
    var chip = qs("#modStatusChip");
    if (chip) {
      chip.textContent = moduleStatusText(m.id);
      chip.classList.toggle("em", isQuizPassed(m.id) || !!state.manual[m.id]);
    }
    var btn = qs('[data-complete="' + m.id + '"]');
    if (btn) {
      btn.textContent = moduleManualLabel(m.id);
      btn.disabled = quizOk;
      if (quizOk) btn.title = "Модуль уже засчитан квизом — ручная отметка не нужна";
      else btn.removeAttribute("title");
    }
  }
  function pluralRu(n, one, few, many) {
    var n10 = n % 10, n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return one;
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
    return many;
  }

  /* ---------------- Chrome / navigation ---------------- */
  function updateChrome(route) {
    document.documentElement.lang = state.lang === "en" ? "en" : "ru";
    var p = pct();
    var navCount = qs("#navModuleCount");
    if (navCount) navCount.textContent = MODULES.length + " модулей";
    var examCount = qs("#examNavCount");
    if (examCount) examCount.textContent = "· " + EXAM_SIZE;
    var langBtn = qs("#langBtn");
    if (langBtn) {
      var isEn = state.lang === "en";
      langBtn.textContent = isEn ? "RU" : "EN";
      langBtn.setAttribute("aria-label", isEn ? "Switch to Russian" : "Switch to English");
      langBtn.setAttribute("title", isEn ? "Switch to Russian" : "Switch to English");
    }
    var certBadge = qs("#certNavBadge");
    if (certBadge) certBadge.textContent = certEligibility().eligible ? "· готов" : "";
    var revCount = qs("#reviewNavCount");
    if (revCount) {
      var dueN = reviewDueList(reviewDeck()).queue.length;
      revCount.textContent = dueN ? "· " + dueN : "";
    }
    qs("#sidePct").textContent = p + "%";
    qs("#sideBar").style.width = p + "%";
    qs("#sideProgressNote").textContent = completeCount() + " из " + MODULES.length + " модулей · " + (p === 100 ? "курс пройден" : "продолжайте");
    qs("#topBar").style.width = p + "%";
    qs("#topProgressText").textContent = completeCount() + "/" + MODULES.length;

    var crumb = "Курс <b>/ Обзор</b>";
    if (route.name === "module") {
      var m = byId[route.id];
      crumb = "Курс <b>/ " + m.num + " · " + m.short + "</b>";
      document.title = m.num + " " + m.title + " — CRM & Lifecycle";
    } else if (route.name === "practice") {
      crumb = "Практика <b>/ Практикум</b>"; document.title = "Практикум — CRM & Lifecycle";
    } else if (route.name === "exam") {
      crumb = "Практика <b>/ Экзамен</b>"; document.title = "Экзамен — CRM & Lifecycle";
    } else if (route.name === "glossary") {
      crumb = "Ресурсы <b>/ Глоссарий</b>"; document.title = "Глоссарий — CRM & Lifecycle";
    } else if (route.name === "templates") {
      crumb = "Ресурсы <b>/ Шаблоны</b>"; document.title = "Шаблоны — CRM & Lifecycle";
    } else if (route.name === "certificate") {
      crumb = "Практика <b>/ Сертификат</b>"; document.title = "Сертификат — CRM & Lifecycle";
    } else if (route.name === "review") {
      crumb = "Практика <b>/ Повторение</b>"; document.title = "Карточки повторения — CRM & Lifecycle";
    } else {
      document.title = "CRM & Lifecycle Marketing — продвинутый курс";
    }
    qs("#crumb").innerHTML = crumb;

    var brandLink = qs(".brand");
    if (brandLink) {
      if (route.name === "overview") brandLink.setAttribute("aria-current", "page"); else brandLink.removeAttribute("aria-current");
    }

    qsa("#moduleNav .nav-link").forEach(function (a) {
      var id = a.getAttribute("data-id");
      var active = route.name === "module" && route.id === id;
      a.classList.toggle("active", active);
      a.classList.toggle("done", !!state.completed[id]);
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    qsa(".nav-link[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      var active = (href === "#/practice" && route.name === "practice") ||
        (href === "#/exam" && route.name === "exam") ||
        (href === "#/glossary" && route.name === "glossary") ||
        (href === "#/templates" && route.name === "templates") ||
        (href === "#/certificate" && route.name === "certificate") ||
        (href === "#/review" && route.name === "review") ||
        (href === "#/overview" && route.name === "overview");
      if (!a.closest("#moduleNav")) {
        a.classList.toggle("active", active);
        if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      }
    });
  }

  function buildNav() {
    var nav = qs("#moduleNav");
    nav.innerHTML = TRACKS.map(function (t) {
      var items = t.ids.map(function (id) {
        var m = byId[id];
        if (!m) return "";
        return '<a class="nav-link" href="#/module/' + m.id + '" data-link data-id="' + m.id + '" data-track="' + t.id + '">' +
          '<span class="n">' + m.num + '</span><span class="t">' + esc(m.short) + '</span><span class="dot"></span>' +
        '</a>';
      }).join("");
      return '<div class="nav-track" data-track="' + t.id + '">' +
        '<div class="nav-track-label"><span>' + t.roman + '</span>' + esc(t.title) + '<b>' + t.ids.length + '</b></div>' +
        items + '</div>';
    }).join("");
  }

  function updateProgressUI() {
    var p = pct();
    qs("#sidePct").textContent = p + "%";
    qs("#sideBar").style.width = p + "%";
    qs("#sideProgressNote").textContent = completeCount() + " из " + MODULES.length + " модулей · " + (p === 100 ? "курс пройден" : "продолжайте");
    qs("#topBar").style.width = p + "%";
    qs("#topProgressText").textContent = completeCount() + "/" + MODULES.length;
    qsa("#moduleNav .nav-link").forEach(function (a) {
      a.classList.toggle("done", !!state.completed[a.getAttribute("data-id")]);
    });
  }

  /* ---------------- Router ---------------- */
  function parseRoute() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    if (parts[0] === "module" && parts[1] && byId[parts[1]]) return { name: "module", id: parts[1], anchor: parts[2] ? decodeURIComponent(parts[2]) : "" };
    if (parts[0] === "practice") return { name: "practice" };
    if (parts[0] === "exam") return { name: "exam" };
    if (parts[0] === "glossary") return { name: "glossary" };
    if (parts[0] === "templates") return { name: "templates" };
    if (parts[0] === "certificate") return { name: "certificate" };
    if (parts[0] === "review") return { name: "review" };
    return { name: "overview" };
  }

  function render() {
    var route = parseRoute();
    if (route.name !== "review") reviewSession = null;
    document.body.classList.remove("cert-mode");
    var certStyleEl = document.getElementById("certPageStyle");
    if (certStyleEl) certStyleEl.remove();
    var view = qs("#view");
    view.innerHTML = "";
    if (route.name === "module") renderModule(view, byId[route.id]);
    else if (route.name === "practice") renderPractice(view);
    else if (route.name === "exam") renderExam(view);
    else if (route.name === "glossary") renderGlossary(view);
    else if (route.name === "templates") renderTemplates(view);
    else if (route.name === "certificate") renderCertificate(view);
    else if (route.name === "review") renderReview(view);
    else renderOverview(view);
    updateChrome(route);
    qsa("[data-lab]", view).forEach(function (host) {
      if (!host.dataset.mounted) {
        host.dataset.mounted = "1";
        window.Labs.mount(host);
      }
    });
    if (route.name === "module" && route.anchor) {
      scrollToTop();
      scrollToAnchor(route.anchor, false);
      setTimeout(function () { scrollToAnchor(route.anchor, false); }, 120);
    } else {
      scrollToTop();
    }
    stopTocSpy();
    if (route.name === "module") startTocSpy();
    document.getElementById("app").classList.remove("nav-open");
    qs("#menuBtn").setAttribute("aria-expanded", "false");
    if (window.applyI18n) window.applyI18n(state.lang, document.body);
    if (SEARCH_LANG !== state.lang) buildSearchIndex();
  }

  /* ---------------- Overview ---------------- */
  function renderOverview(view) {
    var done = completeCount();
    var p = pct();
    var next = nextModule();
    var started = done > 0;
    view.innerHTML =
      '<section class="hero">' +
        '<div class="hero-top"><span>Advanced · 2026</span><span><b>' + MODULES.length + ' модулей</b> · ' + LAB_COUNT + ' лабораторий · 3 трека</span></div>' +
        '<h1>CRM &amp; Lifecycle:<br>система, а не <em>рассылки</em></h1>' +
        '<p class="hero-dek">Курс для тех, кто управляет экономикой базы: <b>метрики, данные, эксперименты, поведение, креатив, монетизация, ML и лидерство</b>. Без базовых определений — сразу к контрактам, ограничениям и решениям.</p>' +
        '<div class="hero-actions">' +
          '<a class="btn btn-primary" href="#/module/' + next.id + '" data-link>' + (started ? "Продолжить: " + esc(next.short) : "Начать курс") + ' →</a>' +
          '<a class="btn btn-ghost" href="#/practice" data-link>Собрать программу</a>' +
          '<a class="btn btn-ghost" href="#/exam" data-link>Проверить себя</a>' +
        '</div>' +
        '<div class="hero-stats">' +
          '<div class="hero-stat"><div class="l">Прогресс</div><div class="v">' + p + '%</div><div class="m">' + done + ' из ' + MODULES.length + ' модулей</div></div>' +
          '<div class="hero-stat"><div class="l">Лаборатории</div><div class="v">' + LAB_COUNT + '</div><div class="m">калькуляторы и симуляторы</div></div>' +
          '<div class="hero-stat"><div class="l">Экзамен</div><div class="v">' + EXAM_SIZE + '</div><div class="m">вопросов с разбором из банка ' + EXAM.length + '</div></div>' +
          '<div class="hero-stat"><div class="l">Время</div><div class="v">~' + TOTAL_HOURS + ' ч</div><div class="m">включая практику</div></div>' +
        '</div>' +
      '</section>' +

      '<div class="section-head"><div><div class="eyebrow">Маршрут</div><h2>Три трека, один контур</h2></div><p>Последовательно — от экономики к поведению, затем к масштабу и защите стратегии. Можно открыть любой модуль.</p></div>' +
      '<div class="tracks">' + TRACKS.map(function (t) {
        var tdone = t.ids.filter(function (id) { return state.completed[id]; }).length;
        var first = byId[t.ids[0]], last = byId[t.ids[t.ids.length - 1]];
        return '<section class="track">' +
          '<div class="track-head">' +
            '<div class="track-roman">' + t.roman + '</div>' +
            '<div class="track-title"><div class="k">Track ' + t.roman + '</div><h3>' + esc(t.title) + '</h3><p>' + esc(t.subtitle) + '</p></div>' +
            '<div class="track-meta"><b>' + tdone + '/' + t.ids.length + '</b><span>' + first.num + '–' + last.num + '</span></div>' +
          '</div>' +
          '<div class="track-mods">' + t.ids.map(function (id) {
            var m = byId[id];
            if (!m) return "";
            var cls = state.completed[m.id] ? " done" : (next.id === m.id ? " active" : "");
            return '<a class="track-mod' + cls + '" href="#/module/' + m.id + '" data-link>' +
              '<span class="tm-num">' + m.num + '</span>' +
              '<span class="tm-body"><b>' + esc(m.short) + '</b><em>' + esc(m.title) + '</em></span>' +
              '<span class="tm-dot"></span>' +
            '</a>';
          }).join("") + '</div>' +
        '</section>';
      }).join("") + '</div>' +

      '<div class="bento" style="margin-top:28px">' +
        '<div class="b b span-4"><div class="k">Трек I</div><h3>Экономика и система</h3><p>Метрики, цели, данные, аналитика, база и каналы. Здесь вы учитесь считать и проверять, а не верить дашборду.</p><ul><li><b>6 модулей</b> · 55–70 мин каждый</li><li>Контракты метрик, holdout, identity, RFM</li><li>Каналы как системы ограничений</li></ul></div>' +
        '<div class="b b span-4"><div class="k">Трек II</div><h3>Поведение и конверсия</h3><p>Behavioral science, creative, CRO, дизайн, офферы и монетизация. Слой, где стратегия встречается с клиентом.</p><ul><li><b>5 модулей</b> · 50–60 мин каждый</li><li>Friction, bias, message hierarchy</li><li>Pricing, trial, annual, NRR</li></ul></div>' +
        '<div class="b b span-4"><div class="k">Трек III</div><h3>Масштаб и лидерство</h3><p>ML/NBA-NBO, будущее, operating model и capstone. Как масштабировать решения без катастроф и защитить план.</p><ul><li><b>3 модуля</b> · 65–75 мин каждый</li><li>Uplift, decisioning, model ops</li><li>P&amp;L, команда, governance, capstone</li></ul></div>' +
        '<div class="b b span-12 dark">' +
          '<div class="k">Проверка уровня</div>' +
          '<h3>Это не курс для новичка</h3>' +
          '<p>Мы предполагаем, что вы знаете, что такое CRM, сегмент и email-кампания. Вместо основ — знаменатели, причинность, ограничения и цена ошибки.</p>' +
          '<ul style="display:grid;grid-template-columns:1fr 1fr;gap:0 22px">' +
            '<li><b>Формат</b> — текст + интерактив + квиз</li>' +
            '<li><b>Уровень</b> — senior / lead</li>' +
            '<li><b>Язык</b> — русский, термины — международные</li>' +
            '<li><b>Данные</b> — синтетические примеры, не кейсы компаний</li>' +
          '</ul>' +
        '</div>' +
      '</div>' +

      progressToolsHtml() +
      '<div class="foot"><span>' + VERSION_FOOTER + ' · все числовые примеры синтетические и предназначены для обучения.</span><span><a href="#/glossary" data-link>Глоссарий</a> · <a href="#/templates" data-link>Шаблоны</a> · <a href="#/exam" data-link>Экзамен</a></span></div>';
    bindProgressTools(view);
  }

  /* ---------------- Progress transfer ---------------- */
  var pendingImport = null;

  function countDoneIn(data) {
    if (!data || !data.completed) return 0;
    return MODULES.filter(function (m) { return !!data.completed[m.id]; }).length;
  }

  function progressToolsHtml() {
    var done = completeCount();
    var quizzes = MODULES.filter(function (m) { return state.quiz[m.id] && state.quiz[m.id].checked; }).length;
    return '<section class="prog-tools" id="progressTools" aria-label="Перенос прогресса">' +
      '<div class="pt-head">' +
        '<div><div class="eyebrow">Перенос прогресса</div><h2>Сохранить или перенести</h2></div>' +
        '<p>Прогресс хранится только в этом браузере. Скачайте файл, чтобы перенести его на другое устройство или не потерять при очистке браузера.</p>' +
      '</div>' +
      '<div class="pt-stats">Пройдено <b>' + done + ' из ' + MODULES.length + '</b> модулей · квизов <b>' + quizzes + '</b> · экзамен <b>' + (state.examBest || 0) + '/' + EXAM_SIZE + '</b></div>' +
      '<div class="pt-actions">' +
        '<button type="button" class="btn btn-dark btn-sm" id="progExport">Скачать прогресс</button>' +
        '<button type="button" class="btn btn-line btn-sm" id="progImportBtn">Загрузить файл</button>' +
        '<button type="button" class="btn btn-line btn-sm danger" id="progReset">Сбросить прогресс</button>' +
        '<input type="file" id="progImport" class="sr" accept="application/json,.json" aria-label="Файл прогресса">' +
      '</div>' +
      '<div class="pt-confirm" id="progConfirm" hidden></div>' +
    '</section>';
  }

  function parseProgressFile(text) {
    var obj;
    try { obj = JSON.parse(text); }
    catch (e) { return { error: "Файл не является корректным JSON." }; }
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return { error: "Файл не похож на экспорт прогресса." };
    if (obj.app && obj.app !== "crm-lifecycle-course") return { error: "Это файл от другого курса или приложения." };
    var src = (obj.progress && typeof obj.progress === "object" && !Array.isArray(obj.progress)) ? obj.progress : obj;
    if (!("completed" in src) && !("quiz" in src) && !("examBest" in src)) {
      return { error: "В файле нет полей прогресса (completed, quiz, examBest)." };
    }
    var completed = {};
    if (src.completed !== undefined) {
      if (!src.completed || typeof src.completed !== "object" || Array.isArray(src.completed)) return { error: "Поле completed повреждено." };
      for (var k in src.completed) {
        if (!Object.prototype.hasOwnProperty.call(src.completed, k)) continue;
        if (!byId[k]) return { error: "Неизвестный модуль в completed: " + k };
        if (src.completed[k]) completed[k] = true;
      }
    }
    function findBankQuestion(mid, qid) {
      var m = byId[mid];
      if (!m) return null;
      if (qid.indexOf("ex-") === 0) {
        var ex = EXAM_BY_ID[qid];
        return (ex && ex.module === mid) ? ex : null;
      }
      for (var j = 0; j < m.quiz.length; j++) if (m.quiz[j].qid === qid) return m.quiz[j];
      return null;
    }
    var legacyPassed = [];
    var quiz = {};
    if (src.quiz !== undefined) {
      if (!src.quiz || typeof src.quiz !== "object" || Array.isArray(src.quiz)) return { error: "Поле quiz повреждено." };
      for (var id in src.quiz) {
        if (!Object.prototype.hasOwnProperty.call(src.quiz, id)) continue;
        var m = byId[id];
        if (!m) return { error: "Неизвестный модуль в quiz: " + id };
        var rec = src.quiz[id];
        if (!rec || typeof rec !== "object" || !Array.isArray(rec.answers)) return { error: "Квиз модуля «" + id + "» повреждён." };
        if (!Array.isArray(rec.ids) || !Array.isArray(rec.orders)) {
          // старый формат без банка вопросов: проверяем ответы, запись не переносим
          if (rec.answers.length === 0 || rec.answers.length > m.quiz.length) return { error: "Квиз модуля «" + id + "»: неверное число ответов." };
          for (var li = 0; li < rec.answers.length; li++) {
            var la = rec.answers[li];
            if (typeof la !== "number" || Math.floor(la) !== la || la < 0 || la >= (m.quiz[li] ? m.quiz[li].options.length : 4)) {
              return { error: "Квиз модуля «" + id + "»: некорректный ответ в вопросе " + (li + 1) + "." };
            }
          }
          if (typeof rec.score !== "number" || Math.floor(rec.score) !== rec.score || rec.score < 0 || rec.score > rec.answers.length) {
            return { error: "Квиз модуля «" + id + "»: некорректный счёт." };
          }
          if (rec.checked && rec.score >= Math.ceil(rec.answers.length * 0.7)) legacyPassed.push(id);
          continue;
        }
        if (rec.answers.length !== rec.ids.length || rec.orders.length !== rec.ids.length) return { error: "Квиз модуля «" + id + "»: неверное число ответов." };
        if (rec.ids.length === 0 || rec.ids.length > 10) return { error: "Квиз модуля «" + id + "»: неверное число вопросов." };
        var answers = [], orders = [], seen = {};
        for (var qi = 0; qi < rec.ids.length; qi++) {
          var qid = rec.ids[qi];
          if (typeof qid !== "string" || seen[qid]) return { error: "Квиз модуля «" + id + "»: некорректный список вопросов." };
          seen[qid] = true;
          var bankQ = findBankQuestion(id, qid);
          if (!bankQ) return { error: "Квиз модуля «" + id + "»: неизвестный вопрос " + qid + "." };
          var order = rec.orders[qi];
          if (!Array.isArray(order) || order.length !== bankQ.options.length) return { error: "Квиз модуля «" + id + "»: повреждён порядок вариантов." };
          var perm = order.slice().sort(function (x, y) { return x - y; });
          for (var pi = 0; pi < perm.length; pi++) if (perm[pi] !== pi) return { error: "Квиз модуля «" + id + "»: повреждён порядок вариантов." };
          var ans = rec.answers[qi];
          if (typeof ans !== "number" || Math.floor(ans) !== ans || ans < 0 || ans >= bankQ.options.length) {
            return { error: "Квиз модуля «" + id + "»: некорректный ответ в вопросе " + (qi + 1) + "." };
          }
          answers.push(ans);
          orders.push(order.slice());
        }
        var score = rec.score;
        if (typeof score !== "number" || Math.floor(score) !== score || score < 0 || score > rec.ids.length) {
          return { error: "Квиз модуля «" + id + "»: некорректный счёт." };
        }
        quiz[id] = { ids: rec.ids.slice(), orders: orders, answers: answers, score: score, checked: !!rec.checked };
      }
    }
    var examBest = 0;
    if (src.examBest !== undefined) {
      if (typeof src.examBest !== "number" || Math.floor(src.examBest) !== src.examBest || src.examBest < 0 || src.examBest > EXAM_SIZE) {
        return { error: "Поле examBest вне диапазона 0–" + EXAM_SIZE + "." };
      }
      examBest = src.examBest;
    }
    var practice = {};
    if (src.practice !== undefined) {
      if (!src.practice || typeof src.practice !== "object" || Array.isArray(src.practice)) return { error: "Поле practice повреждено." };
      var pkeys = ["model", "goal", "constraint", "segment", "mechanics", "metrics", "risks"];
      for (var pk in src.practice) {
        if (!Object.prototype.hasOwnProperty.call(src.practice, pk)) continue;
        if (pkeys.indexOf(pk) < 0) return { error: "Неизвестное поле черновика: " + pk };
        if (typeof src.practice[pk] !== "string") return { error: "Поле practice." + pk + " должно быть строкой." };
        practice[pk] = src.practice[pk].slice(0, 4000);
      }
      if (practice.model && !PRACTICE.models[practice.model]) return { error: "Неизвестная бизнес-модель в черновике." };
      if (practice.goal && !PRACTICE.goals[practice.goal]) return { error: "Неизвестная цель в черновике." };
      if (practice.constraint && !PRACTICE.constraints[practice.constraint]) return { error: "Неизвестное ограничение в черновике." };
    }
    var rubric = {};
    if (src.rubric !== undefined) {
      if (!src.rubric || typeof src.rubric !== "object" || Array.isArray(src.rubric)) return { error: "Поле rubric повреждено." };
      var rkeys = PRACTICE_RUBRIC.map(function (c) { return c.id; });
      for (var rk in src.rubric) {
        if (!Object.prototype.hasOwnProperty.call(src.rubric, rk)) continue;
        if (rkeys.indexOf(rk) < 0) return { error: "Неизвестный критерий рубрики: " + rk };
        if (typeof src.rubric[rk] !== "boolean") return { error: "Критерий рубрики " + rk + " должен быть true или false." };
        if (src.rubric[rk]) rubric[rk] = true;
      }
    }
    var manual = {};
    if (src.manual !== undefined) {
      if (!src.manual || typeof src.manual !== "object" || Array.isArray(src.manual)) return { error: "Поле manual повреждено." };
      for (var mk in src.manual) {
        if (!Object.prototype.hasOwnProperty.call(src.manual, mk)) continue;
        if (!byId[mk]) return { error: "Неизвестный модуль в manual: " + mk };
        if (typeof src.manual[mk] !== "boolean") return { error: "Поле manual." + mk + " должно быть true или false." };
        if (src.manual[mk]) manual[mk] = true;
      }
    }
    legacyPassed.forEach(function (id) { if (!manual[id]) manual[id] = true; });
    var quizWrong = {};
    if (src.quizWrong !== undefined) {
      if (!src.quizWrong || typeof src.quizWrong !== "object" || Array.isArray(src.quizWrong)) return { error: "Поле quizWrong повреждено." };
      for (var wm in src.quizWrong) {
        if (!Object.prototype.hasOwnProperty.call(src.quizWrong, wm)) continue;
        if (!byId[wm]) return { error: "Неизвестный модуль в quizWrong: " + wm };
        var list = src.quizWrong[wm];
        if (!Array.isArray(list)) return { error: "Поле quizWrong." + wm + " должно быть списком." };
        var clean = [];
        for (var wi = 0; wi < list.length; wi++) {
          var wid = list[wi];
          if (typeof wid !== "string" || !findBankQuestion(wm, wid)) return { error: "quizWrong." + wm + ": неизвестный вопрос " + wid + "." };
          clean.push(wid);
        }
        if (clean.length) quizWrong[wm] = clean;
      }
    }
    var quizLast = {};
    if (src.quizLast !== undefined) {
      if (!src.quizLast || typeof src.quizLast !== "object" || Array.isArray(src.quizLast)) return { error: "Поле quizLast повреждено." };
      for (var lm in src.quizLast) {
        if (!Object.prototype.hasOwnProperty.call(src.quizLast, lm)) continue;
        if (!byId[lm] || !Array.isArray(src.quizLast[lm])) continue;
        quizLast[lm] = src.quizLast[lm].filter(function (x) { return typeof x === "string" && findBankQuestion(lm, x); });
      }
    }
    var examWrong = [];
    if (src.examWrong !== undefined) {
      if (!Array.isArray(src.examWrong)) return { error: "Поле examWrong должно быть списком." };
      for (var ei = 0; ei < src.examWrong.length; ei++) {
        var eid = src.examWrong[ei];
        if (typeof eid !== "string" || !EXAM_BY_ID[eid]) return { error: "examWrong: неизвестный вопрос " + eid + "." };
        if (examWrong.indexOf(eid) < 0) examWrong.push(eid);
      }
    }
    var review = { cards: {} };
    if (src.review !== undefined) {
      if (!src.review || typeof src.review !== "object" || Array.isArray(src.review) || !src.review.cards || typeof src.review.cards !== "object" || Array.isArray(src.review.cards)) {
        return { error: "Поле review повреждено." };
      }
      for (var rid in src.review.cards) {
        if (!Object.prototype.hasOwnProperty.call(src.review.cards, rid)) continue;
        var rrec = src.review.cards[rid];
        if (!rrec || typeof rrec !== "object") return { error: "review: карточка " + rid + " повреждена." };
        var rbox = rrec.box, rdue = rrec.due;
        if (typeof rbox !== "number" || Math.floor(rbox) !== rbox || rbox < 1 || rbox > 3) return { error: "review: у карточки " + rid + " некорректная коробка." };
        if (typeof rdue !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(rdue)) return { error: "review: у карточки " + rid + " некорректная дата." };
        var rdd = new Date(+rdue.slice(0, 4), +rdue.slice(5, 7) - 1, +rdue.slice(8, 10));
        if (isNaN(rdd.getTime()) || reviewTodayStr(rdd) !== rdue) return { error: "review: у карточки " + rid + " некорректная дата." };
        if (rid.indexOf("g:") === 0) {
          var gnum = Number(rid.slice(2));
          if (Math.floor(gnum) !== gnum || gnum < 1 || gnum > GLOSSARY.length) return { error: "review: неизвестный термин " + rid + "." };
        } else if (rid.indexOf("q:") === 0) {
          if (!reviewQuestionByQid(rid.slice(2))) return { error: "review: неизвестный вопрос " + rid + "." };
        } else {
          return { error: "review: некорректный id карточки " + rid + "." };
        }
        review.cards[rid] = { box: rbox, due: rdue };
      }
    }
    var certName = "";
    if (src.certName !== undefined) {
      if (typeof src.certName !== "string") return { error: "Поле certName должно быть строкой." };
      certName = src.certName.slice(0, 120);
    }
    return { data: { completed: completed, quiz: quiz, examBest: examBest, practice: practice, rubric: rubric, manual: manual, quizWrong: quizWrong, quizLast: quizLast, examWrong: examWrong, certName: certName, review: review } };
  }

  function exportProgress() {
    var payload = {
      app: "crm-lifecycle-course",
      schema: 1,
      storageKey: STORE,
      exportedAt: new Date().toISOString(),
      progress: {
        completed: state.completed || {},
        quiz: state.quiz || {},
        examBest: state.examBest || 0,
        practice: state.practice || {},
        rubric: state.rubric || {},
        manual: state.manual || {},
        quizWrong: state.quizWrong || {},
        quizLast: state.quizLast || {},
        examWrong: state.examWrong || [],
        certName: state.certName || "",
        review: state.review || { cards: {} }
      }
    };
    var d = new Date();
    var stamp = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "crm-lifecycle-progress-" + stamp + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    toast("Файл прогресса скачан");
  }

  function setProgressPanel(html) {
    var box = qs("#progConfirm");
    if (!box) return;
    box.innerHTML = html;
    box.hidden = !html;
  }

  function showProgressError(msg) {
    setProgressPanel(
      '<div class="pt-confirm-in err"><span>' + esc(msg) + '</span>' +
      '<button type="button" class="btn btn-line btn-sm" id="progConfirmNo">Понятно</button></div>'
    );
    var no = qs("#progConfirmNo");
    if (no) no.addEventListener("click", function () { setProgressPanel(""); });
  }

  function bindProgressTools(view) {
    var btnExport = qs("#progExport", view);
    if (btnExport) btnExport.addEventListener("click", exportProgress);

    var file = qs("#progImport", view);
    var btnImport = qs("#progImportBtn", view);
    if (btnImport && file) btnImport.addEventListener("click", function () { file.click(); });
    if (file) file.addEventListener("change", function () {
      var f = file.files && file.files[0];
      if (!f) return;
      file.value = "";
      var reader = new FileReader();
      reader.onerror = function () { showProgressError("Не удалось прочитать файл."); };
      reader.onload = function () {
        var res = parseProgressFile(String(reader.result || ""));
        if (res.error) { showProgressError("Файл отклонён: " + res.error); return; }
        pendingImport = res.data;
        setProgressPanel(
          '<div class="pt-confirm-in"><span>Заменить текущий прогресс (' + completeCount() + ' из ' + MODULES.length + ' модулей) на данные из файла (' +
            countDoneIn(pendingImport) + ' из ' + MODULES.length + ' модулей, экзамен ' + pendingImport.examBest + '/' + EXAM_SIZE + ')?</span>' +
          '<button type="button" class="btn btn-dark btn-sm" id="progConfirmYes">Да, загрузить</button>' +
          '<button type="button" class="btn btn-line btn-sm" id="progConfirmNo">Отмена</button></div>'
        );
        var yes = qs("#progConfirmYes");
        if (yes) yes.addEventListener("click", function () {
          state.completed = pendingImport.completed;
          state.quiz = pendingImport.quiz;
          state.examBest = pendingImport.examBest;
          state.practice = pendingImport.practice || {};
          state.rubric = pendingImport.rubric || {};
          state.manual = pendingImport.manual || {};
          state.quizWrong = pendingImport.quizWrong || {};
          state.quizLast = pendingImport.quizLast || {};
          state.examWrong = pendingImport.examWrong || [];
          state.certName = pendingImport.certName || "";
          state.review = pendingImport.review || { cards: {} };
          Object.keys(byId).forEach(function (id) { syncCompletion(id); });
          pendingImport = null;
          save();
          render();
          toast("Прогресс загружен: " + completeCount() + " из " + MODULES.length + " модулей");
        });
        var no = qs("#progConfirmNo");
        if (no) no.addEventListener("click", function () { pendingImport = null; setProgressPanel(""); });
      };
      reader.readAsText(f);
    });

    var btnReset = qs("#progReset", view);
    if (btnReset) btnReset.addEventListener("click", function () {
      setProgressPanel(
        '<div class="pt-confirm-in"><span>Сбросить прогресс? Модули, квизы, ручные отметки, результат экзамена, расписание карточек повторения, черновик capstone и рубрика обнулятся. Скачанный файл, если он есть, останется.</span>' +
        '<button type="button" class="btn btn-sm btn-danger" id="progConfirmYes">Да, сбросить</button>' +
        '<button type="button" class="btn btn-line btn-sm" id="progConfirmNo">Отмена</button></div>'
      );
      var yes = qs("#progConfirmYes");
      if (yes) yes.addEventListener("click", function () {
        state.completed = {};
        state.quiz = {};
        state.examBest = 0;
        state.practice = {};
        state.rubric = {};
        state.manual = {};
        state.quizWrong = {};
        state.quizLast = {};
        state.examWrong = [];
        state.review = { cards: {} };
        reviewSession = null;
        save();
        render();
        toast("Прогресс сброшен");
      });
      var no = qs("#progConfirmNo");
      if (no) no.addEventListener("click", function () { setProgressPanel(""); });
    });
  }

  /* ---------------- Module ---------------- */
  function fmtReviewed(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
    return m ? m[3] + "." + m[2] + "." + m[1] : "";
  }

  function moduleHeadings(m) {
    var tmp = document.createElement("div");
    tmp.innerHTML = m.content;
    return Array.prototype.map.call(tmp.querySelectorAll("h2"), function (h) {
      return { id: h.id || "", text: (h.textContent || "").replace(/\s+/g, " ").trim() };
    }).filter(function (h) { return h.id && h.text; });
  }

  function anchorsOf(m) {
    var key = m.id + ":" + (state.lang || "ru");
    if (!HEADING_CACHE[key]) {
      var map = {};
      moduleHeadings(m).forEach(function (h) { map[h.id] = h.text; });
      HEADING_CACHE[key] = map;
    }
    return HEADING_CACHE[key];
  }

  function tocLinks(m, hs) {
    return hs.map(function (h, i) {
      return '<a class="toc-link" href="#/module/' + m.id + '/' + encodeURIComponent(h.id) + '" data-toc-link="' + esc(h.id) + '">' +
        '<span class="toc-n">' + ("0" + (i + 1)).slice(-2) + '</span><span>' + esc(h.text) + '</span></a>';
    }).join("");
  }

  var REPORT_REPO = "https://github.com/dimkaSus/crm-lifecycle-course/issues/new";

  function detectModuleSection(m) {
    var route = parseRoute();
    var map = anchorsOf(m);
    if (route.name === "module" && route.id === m.id && route.anchor && map[route.anchor]) return route.anchor;
    var hs = moduleHeadings(m);
    if (!hs.length) return "";
    var line = Math.max(90, (window.innerHeight || 800) * 0.35);
    var best = "";
    hs.forEach(function (h) {
      var el = document.getElementById(h.id);
      if (el && el.getBoundingClientRect().top <= line) best = h.id;
    });
    return best || hs[0].id;
  }

  function reportIssueUrl(m, sectionId) {
    var map = anchorsOf(m);
    var section = sectionId && map[sectionId] ? map[sectionId] : "Весь модуль";
    var title = "[Контент] " + m.num + " · " + m.short + " — " + section;
    if (title.length > 200) title = title.slice(0, 199) + "…";
    return REPORT_REPO + "?template=content-fix.yml" +
      "&title=" + encodeURIComponent(title) +
      "&module=" + encodeURIComponent(m.num + " · " + m.title) +
      "&section=" + encodeURIComponent(section) +
      "&page=" + encodeURIComponent(location.href);
  }

  function closeReportModal() {
    var cur = document.getElementById("reportModal");
    if (!cur) return;
    document.body.style.overflow = "";
    cur.remove();
    var btn = document.getElementById("reportIssue");
    if (btn && btn.focus) btn.focus();
  }

  function openReportModal(m) {
    closeReportModal();
    var hs = moduleHeadings(m);
    var map = anchorsOf(m);
    var def = detectModuleSection(m);
    if (def && !map[def]) def = hs.length ? hs[0].id : "";
    var wrap = document.createElement("div");
    wrap.className = "rp-backdrop";
    wrap.id = "reportModal";
    wrap.innerHTML =
      '<div class="rp-dialog" role="dialog" aria-modal="true" aria-labelledby="rpTitle">' +
        '<div class="rp-head"><div><div class="k">Обратная связь</div><h3 id="rpTitle">Сообщить об ошибке</h3></div>' +
          '<button class="rp-x" type="button" id="rpClose" aria-label="Закрыть окно">×</button></div>' +
        '<p class="rp-lead">Откроется форма на GitHub: модуль, раздел и адрес страницы подставятся автоматически, а поля «Что не так» и «Ожидалось» вы заполните в самой форме. Для отправки нужен аккаунт GitHub.</p>' +
        '<div class="field"><label for="rpSection">Раздел</label><select id="rpSection">' +
          (hs.length ? hs.map(function (h) {
            return '<option value="' + esc(h.id) + '"' + (h.id === def ? " selected" : "") + '>' + esc(h.text) + '</option>';
          }).join("") : "") +
          '<option value=""' + (!def ? " selected" : "") + '>Весь модуль</option>' +
        '</select></div>' +
        '<div class="rp-preview">' +
          '<div><span>Модуль</span><b>' + m.num + ' · ' + esc(m.short) + '</b></div>' +
          '<div><span>Раздел</span><b id="rpSecLabel">' + esc(def && map[def] ? map[def] : "Весь модуль") + '</b></div>' +
          '<div><span>Страница</span><b>' + esc(location.href.replace(/^https?:\/\//, "")) + '</b></div>' +
        '</div>' +
        '<div class="rp-actions">' +
          '<a class="btn btn-dark btn-sm" id="rpGo" target="_blank" rel="noopener noreferrer" href="' + esc(reportIssueUrl(m, def)) + '">Открыть форму на GitHub →</a>' +
          '<button class="btn btn-line btn-sm" type="button" id="rpCancel">Отмена</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
    document.body.style.overflow = "hidden";
    var sel = qs("#rpSection", wrap);
    function syncHref() {
      var v = sel.value;
      qs("#rpGo", wrap).setAttribute("href", reportIssueUrl(m, v));
      qs("#rpSecLabel", wrap).textContent = v && map[v] ? map[v] : "Весь модуль";
      if (window.applyI18n) window.applyI18n(state.lang, wrap);
    }
    sel.addEventListener("change", syncHref);
    qs("#rpClose", wrap).addEventListener("click", closeReportModal);
    qs("#rpCancel", wrap).addEventListener("click", closeReportModal);
    qs("#rpGo", wrap).addEventListener("click", function () {
      // окно закроем после открытия вкладки, чтобы не оставалось поверх страницы
      setTimeout(closeReportModal, 300);
    });
    wrap.addEventListener("click", function (e) { if (e.target === wrap) closeReportModal(); });
    wrap.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.preventDefault(); closeReportModal(); } });
    if (window.applyI18n) window.applyI18n(state.lang, wrap);
    if (sel && sel.focus) sel.focus();
  }

  function renderModule(view, baseModule) {
    var mv = moduleView(baseModule);
    var m = mv.m;
    var idx = MODULES.indexOf(baseModule);
    var prev = MODULES[idx - 1];
    var next = MODULES[idx + 1];
    var hs = moduleHeadings(m);
    var hasToc = hs.length >= 2;
    var langNote = "";
    if (state.lang === "en") {
      langNote = mv.translated
        ? enNote("Module text and quiz are translated. Interactive labs, charts and some widget labels remain in Russian for now.")
        : enNote("This module is not translated yet — module text, quiz and case are shown in Russian. The interface is in English.");
    }
    var links = hasToc ? tocLinks(m, hs) : "";
    var reviewBar = "";
    if (reviewFlow && reviewFlow.items && reviewFlow.items.length) {
      var curRoute = parseRoute();
      var curAnchor = (curRoute.name === "module" && curRoute.id === m.id) ? (curRoute.anchor || "") : "";
      var rIdx = -1;
      if (curAnchor) {
        for (var ri = 0; ri < reviewFlow.items.length; ri++) {
          if (reviewFlow.items[ri].href === "#/module/" + m.id + "/" + encodeURIComponent(curAnchor)) { rIdx = ri; break; }
        }
      } else {
        for (var rj = 0; rj < reviewFlow.items.length; rj++) {
          if (reviewFlow.items[rj].href.indexOf("#/module/" + m.id + "/") === 0) { rIdx = rj; break; }
        }
      }
      if (rIdx >= 0) {
        var rItem = reviewFlow.items[rIdx];
        var rNext = reviewFlow.items[rIdx + 1];
        reviewBar =
          '<div class="review-bar">' +
            '<div class="rb-txt"><span>Повтор слабых тем · ' + (rIdx + 1) + ' из ' + reviewFlow.items.length + '</span><b>' + esc(rItem.label) + '</b></div>' +
            '<div class="rb-actions">' +
              (rNext ? '<a class="btn btn-dark btn-sm" href="' + rNext.href + '" data-link>Следующая тема →</a>' : '<span class="chip em">Последняя тема</span>') +
              '<button class="btn btn-line btn-sm" id="reviewStop">Завершить повтор</button>' +
            '</div>' +
          '</div>';
      }
    }
    view.innerHTML =
      reviewBar +
      '<section class="mod-hero">' +
        '<div class="ghost" aria-hidden="true">' + m.num + '</div>' +
        '<div class="eyebrow">Модуль ' + m.num + ' · ' + esc(m.level) + '</div>' +
        '<h1>' + esc(m.title) + '</h1>' +
        '<p class="mod-lead">' + esc(m.lead) + '</p>' +
        '<div class="mod-meta">' +
          '<span class="chip">' + m.duration + ' мин</span>' +
          (m.reviewedAt ? '<span class="chip">Проверено ' + fmtReviewed(m.reviewedAt) + '</span>' : '') +
          '<span class="chip">' + m.track.roman + ' · ' + esc(m.track.title) + '</span>' +
          '<span class="chip">' + m.tags.map(esc).join(" · ") + '</span>' +
          '<span class="chip ' + ((isQuizPassed(m.id) || state.manual[m.id]) ? "em" : "") + '" id="modStatusChip">' + moduleStatusText(m.id) + '</span>' +
        '</div>' +
      '</section>' +
      langNote +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:-10px 0 26px">' +
        '<button class="btn btn-dark btn-sm" data-complete="' + m.id + '"' + (isQuizPassed(m.id) ? ' disabled title="Модуль уже засчитан квизом — ручная отметка не нужна"' : '') + '>' + moduleManualLabel(m.id) + '</button>' +
        '<button class="btn btn-line btn-sm" data-print>Печать / PDF</button>' +
      '</div>' +
      '<div class="mod-layout' + (hasToc ? " with-toc" : "") + (reviewBar ? " has-review" : "") + '">' +
        '<div class="mod-main">' +
          (hasToc ? '<details class="toc-mobile"><summary>Содержание · ' + hs.length + ' разделов</summary><nav class="toc-list" aria-label="Содержание модуля">' + links + '</nav></details>' : '') +
          '<div class="takeaways"><div class="k">Главное в модуле</div><ol>' +
            m.takeaways.map(function (t) { return '<li>' + t + '</li>'; }).join('') +
          '</ol></div>' +
          '<div class="prose" id="moduleProse">' + m.content + '</div>' +
          '<div class="quiz" data-quiz="' + m.id + '"></div>' +
        '</div>' +
        (hasToc ? '<aside class="toc" aria-label="Содержание модуля"><div class="toc-k">Содержание</div><nav class="toc-list" id="tocList">' + links + '</nav></aside>' : '') +
      '</div>' +
      '<div class="modnav">' +
        (prev ? '<a href="#/module/' + prev.id + '" data-link><div class="dir">← Предыдущий</div><div class="tt">' + prev.num + ' · ' + esc(prev.short) + '</div></a>' : '<a href="#/overview" data-link><div class="dir">← Назад</div><div class="tt">Обзор курса</div></a>') +
        (next ? '<a class="next" href="#/module/' + next.id + '" data-link><div class="dir">Следующий →</div><div class="tt">' + next.num + ' · ' + esc(next.short) + '</div></a>' : '<a class="next" href="#/exam" data-link><div class="dir">Финал →</div><div class="tt">Экзамен · ' + EXAM_SIZE + ' вопросов</div></a>') +
      '</div>' +
      '<div class="foot mod-foot">' +
        '<span>Нашли опечатку, неверный ответ в квизе или сломанную лабораторию? Сообщите — исправим.</span>' +
        '<span class="mod-foot-actions">' +
          '<button class="btn btn-line btn-sm" type="button" id="reportIssue">Сообщить об ошибке</button>' +
          '<span class="mod-foot-links"><a href="#/glossary" data-link>Глоссарий</a> · <a href="#/templates" data-link>Шаблоны</a></span>' +
        '</span>' +
      '</div>';

    qsa("[data-toc-link]", view).forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var anchor = a.getAttribute("data-toc-link");
        var det = a.closest ? a.closest("details") : null;
        if (det) det.open = false;
        scrollToAnchor(anchor, true);
        qsa('#tocList [data-toc-link]').forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-toc-link") === anchor); });
        try { history.replaceState(null, "", "#/module/" + m.id + "/" + encodeURIComponent(anchor)); } catch (err) {}
      });
    });
    var rStop = qs("#reviewStop", view);
    if (rStop) rStop.addEventListener("click", function () {
      reviewFlow = null;
      render();
    });
    qsa("[data-complete]", view).forEach(function (b) {
      b.addEventListener("click", function () {
        toggleComplete(m.id);
      });
    });
    qsa("[data-print]", view).forEach(function (b) {
      b.addEventListener("click", function () { window.print(); });
    });
    var reportBtn = qs("#reportIssue", view);
    if (reportBtn) reportBtn.addEventListener("click", function () { openReportModal(m); });
    renderQuiz(qs('[data-quiz="' + m.id + '"]', view), m);

    // anchor links inside content work with scroll-margin CSS
  }

  function scrollToTop() {
    var root = document.documentElement;
    var prevBeh = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prevBeh;
  }

  function scrollToAnchor(anchor, smooth) {
    var el = document.getElementById(anchor);
    if (!el) return false;
    var barEl = document.querySelector(".review-bar");
    var offset = 68 + (barEl ? barEl.offsetHeight + 10 : 0);
    var top = Math.max(0, el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - offset);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (smooth && !reduce) { window.scrollTo({ top: top, behavior: "smooth" }); return true; }
    var root = document.documentElement;
    var prevBeh = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, top);
    root.style.scrollBehavior = prevBeh;
    return true;
  }

  function startTocSpy() {
    stopTocSpy();
    var links = qsa("#tocList [data-toc-link]");
    if (!links.length) return;
    function update() {
      var hs = qsa("#moduleProse h2");
      if (!hs.length) return;
      var curId = hs[0].id;
      for (var i = 0; i < hs.length; i++) {
        if (hs[i].getBoundingClientRect().top <= 140) curId = hs[i].id; else break;
      }
      links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-toc-link") === curId); });
    }
    tocSpy = update;
    window.addEventListener("scroll", tocSpy, { passive: true });
    update();
  }

  function stopTocSpy() {
    if (tocSpy) { window.removeEventListener("scroll", tocSpy); tocSpy = null; }
  }

  function toggleComplete(id) {
    if (isQuizPassed(id)) {
      toast("Модуль уже засчитан квизом");
      return;
    }
    if (state.manual[id]) delete state.manual[id]; else state.manual[id] = true;
    syncCompletion(id);
    save();
    updateProgressUI();
    refreshModuleStatus(byId[id]);
    toast(state.manual[id] ? "Модуль отмечен вручную, без проверки" : "Ручная отметка снята");
  }

  /* ---------------- Quiz ---------------- */
  function findQuizQuestion(m, qid) {
    if (qid.indexOf("ex-") === 0) {
      var ex = EXAM_BY_ID[qid];
      return (ex && ex.module === m.id) ? ex : null;
    }
    for (var i = 0; i < m.quiz.length; i++) if (m.quiz[i].qid === qid) return m.quiz[i];
    return null;
  }
  function moduleWeakIds(m) {
    var out = [];
    (state.quizWrong[m.id] || []).forEach(function (id) { if (findQuizQuestion(m, id) && out.indexOf(id) < 0) out.push(id); });
    (state.examWrong || []).forEach(function (id) {
      var q = EXAM_BY_ID[id];
      if (q && q.module === m.id && out.indexOf(id) < 0) out.push(id);
    });
    return out;
  }
  function pickQuizPaper(m) {
    var weakIds = moduleWeakIds(m);
    var lastIds = (state.quizLast && state.quizLast[m.id]) || [];
    var selectedIds = weakIds.slice(0, QUIZ_SIZE);
    var poolIds = m.quiz.map(function (q) { return q.qid; }).filter(function (id) { return selectedIds.indexOf(id) < 0; });
    var fresh = shuffleInPlace(poolIds.filter(function (id) { return lastIds.indexOf(id) < 0; }));
    var seenBefore = shuffleInPlace(poolIds.filter(function (id) { return lastIds.indexOf(id) >= 0; }));
    var fill = fresh.concat(seenBefore);
    while (selectedIds.length < QUIZ_SIZE && fill.length) selectedIds.push(fill.shift());
    shuffleInPlace(selectedIds);
    return selectedIds.map(function (id) { return randomPaperQuestion(findQuizQuestion(m, id)); });
  }
  function paperFromRecord(m, rec) {
    if (!rec || !Array.isArray(rec.ids) || !Array.isArray(rec.orders)) return null;
    var out = [];
    for (var i = 0; i < rec.ids.length; i++) {
      var orig = findQuizQuestion(m, rec.ids[i]);
      if (!orig || !Array.isArray(rec.orders[i]) || rec.orders[i].length !== orig.options.length) return null;
      var order = rec.orders[i];
      out.push(Object.assign({}, orig, {
        options: order.map(function (k) { return orig.options[k]; }),
        answer: order.indexOf(orig.answer),
        orders: order.slice()
      }));
    }
    return out;
  }

  function renderQuiz(host, m) {
    if (!host) return;
    var saved = state.quiz[m.id];
    var checked = !!(saved && saved.checked);
    var paper = checked ? paperFromRecord(m, saved) : null;
    if (checked && !paper) { delete state.quiz[m.id]; checked = false; }
    if (!paper) paper = pickQuizPaper(m);
    var total = paper.length;
    var answers = (checked && saved.answers) ? saved.answers.slice() : new Array(total).fill(-1);
    var score = (checked && typeof saved.score === "number") ? saved.score : 0;
    var weakIdsAll = moduleWeakIds(m);
    var weakCount = paper.filter(function (q) { return weakIdsAll.indexOf(q.qid) >= 0; }).length;
    var weakExam = paper.filter(function (q) { return (q.qid || "").indexOf("ex-") === 0; }).length;
    var passNeed = Math.ceil(total * 0.7);

    host.innerHTML =
      '<div class="quiz-head">' +
        '<div><div class="k">Самопроверка</div><h3>' + total + ' ' + pluralRu(total, "вопрос", "вопроса", "вопросов") + ' из банка ' + m.quiz.length + '</h3></div>' +
        '<div class="quiz-score" id="quizScore"><b>' + (checked ? score + "/" + total : "—") + '</b>' + (checked ? "верно" : "результат") + '</div>' +
      '</div>' +
      (weakCount ? '<p class="quiz-note">В подборке ' + weakCount + ' ' + pluralRu(weakCount, "вопрос", "вопроса", "вопросов") + ' из прошлых ошибок' + (weakExam ? " и экзамена" : "") + '.</p>' : '') +
      '<div id="quizQuestions">' + paper.map(function (q, qi) {
        var chosen = answers[qi];
        var fromExam = (q.qid || "").indexOf("ex-") === 0;
        return '<div class="q" data-q="' + qi + '">' +
          '<div class="qt"><span>' + ("0" + (qi + 1)).slice(-2) + '</span>' + esc(q.q) + (fromExam ? ' <em class="qsrc">из экзамена</em>' : '') + '</div>' +
          '<div class="opts">' + q.options.map(function (o, oi) {
            var cls = "opt";
            if (checked) {
              if (oi === q.answer) cls += " correct";
              else if (oi === chosen) cls += " wrong";
            } else if (oi === chosen) cls += " sel";
            return '<button class="' + cls + '" data-q="' + qi + '" data-o="' + oi + '"' + (checked ? " disabled" : "") + '><span class="ol">' + "ABCD"[oi] + '</span><span>' + esc(o) + '</span></button>';
          }).join("") + '</div>' +
          '<div class="qexpl ' + (checked ? "show" : "") + '">' + esc(q.explanation) + '</div>' +
        '</div>';
      }).join("") + '</div>' +
      '<div class="quiz-actions">' +
        '<button class="btn btn-dark btn-sm" data-check' + (checked ? " disabled" : "") + '>Проверить</button>' +
        '<button class="btn btn-line btn-sm" data-reset>' + (checked ? "Пройти заново" : "Другие вопросы") + '</button>' +
        '<div class="quiz-result" id="quizResult">' + (checked ? '<b>' + Math.round((score / total) * 100) + '%</b>' + (score >= passNeed ? "модуль засчитан квизом" : "попробуйте ещё раз") : '<b>—</b>ответьте на все вопросы') + '</div>' +
      '</div>';
    localize(host);

    qsa(".opt", host).forEach(function (b) {
      b.addEventListener("click", function () {
        if (checked) return;
        var qi = +b.dataset.q, oi = +b.dataset.o;
        answers[qi] = oi;
        qsa('.q[data-q="' + qi + '"] .opt', host).forEach(function (x) { x.classList.toggle("sel", +x.dataset.o === oi); });
      });
    });

    qs("[data-check]", host).addEventListener("click", function () {
      if (answers.some(function (x) { return x < 0; })) { toast("Ответьте на все вопросы"); return; }
      var sc = 0;
      answers.forEach(function (ans, i) { if (ans === paper[i].answer) sc++; });
      var ids = paper.map(function (q) { return q.qid; });
      var orders = paper.map(function (q) { return q.orders; });
      state.quiz[m.id] = { ids: ids, orders: orders, answers: answers.slice(), score: sc, checked: true };
      state.quizWrong = state.quizWrong || {};
      var wrong = paper.filter(function (q, i) { return answers[i] !== q.answer; }).map(function (q) { return q.qid; });
      if (wrong.length) state.quizWrong[m.id] = wrong; else delete state.quizWrong[m.id];
      state.quizLast = state.quizLast || {};
      state.quizLast[m.id] = ids.slice();
      syncCompletion(m.id);
      save();
      updateProgressUI();
      refreshModuleStatus(m);
      renderQuiz(host, m);
      toast(sc >= passNeed ? "Модуль засчитан квизом" : "Проверьте разбор и попробуйте снова");
    });

    qs("[data-reset]", host).addEventListener("click", function () {
      delete state.quiz[m.id];
      save();
      renderQuiz(host, m);
    });
  }

  /* ---------------- Practice ---------------- */
  var PRACTICE = {
    models: {
      subscription: { name: "B2C-подписка", focus: "удержание, продление и expansion", segment: "платящие с разным сроком до продления; отдельно — new и at-risk", channels: "email + in-app + push; WhatsApp — для high-value", metric: "renewal rate, NRR, 60-day churn", risk: "скидка на продление обучает ждать промо" },
      ecommerce: { name: "E-commerce", focus: "частота, корзина и повторная покупка", segment: "RFM + категория + recency; отдельно — брошенная корзина", channels: "email + push + SMS для time-sensitive", metric: "repeat rate, AOV, contribution per eligible", risk: "чрезмерная частота ускоряет отписки и возвраты" },
      edtech: { name: "EdTech / обучение", focus: "активация, привычка и возврат после перерыва", segment: "прогресс, посещаемость, цель обучения, риск отвала", channels: "email + in-app + WhatsApp + human assist", metric: "activation, course completion, renewal", risk: "коммуникация не заменяет качество расписания и поддержки" },
      saas: { name: "SaaS B2B", focus: "activation, seat expansion и renewal", segment: "account + role + usage; отдельно admin и end-user", channels: "email + in-app + human; WhatsApp — только при согласии", metric: "activation, NRR, seat expansion", risk: "один контакт на аккаунт без учёта ролей" },
      marketplace: { name: "Marketplace", focus: "первая сделка, повтор и balance supply/demand", segment: "сторона рынка, категория, гео, частота", channels: "push + email + in-app; SMS — fallback", metric: "first transaction, repeat, take rate", risk: "дискаунт разрушает ценность платформы" }
    },
    goals: {
      activation: { name: "Активация", focus: "быстрый первый результат и время до ценности", offer: "быстрый первый результат, onboarding, помощь человеком", sequence: "welcome → quick win → proof → nudge", metric: "activation rate, time-to-first-value", guard: "unsubscribe, support load" },
      retention: { name: "Удержание", focus: "предотвращение ухода и продление", offer: "ценность, pause/downgrade, human assist; скидка — последний рычаг", sequence: "value reminder → barrier diagnosis → assist → last nudge", metric: "renewal / 60-day retention", guard: "discount depth, refund, margin" },
      expansion: { name: "Expansion", focus: "рост ARPU внутри базы", offer: "annual plan, bundle, cross-sell под задачу", sequence: "proof → usage insight → offer → comparison", metric: "ARPU, expansion MRR, NRR", guard: "30-day churn, refund, support load" },
      winback: { name: "Win-back", focus: "возврат ушедших с релевантным условием", offer: "новый старт, изменённые условия, причина ухода", sequence: "reason survey → new value → offer → sunset", metric: "return rate, 90-day retained contribution", guard: "incentive cost, repeat churn" },
      efficiency: { name: "Эффективность", focus: "снижение стоимости касания без потери охвата", offer: "меньше касаний, лучше таргетинг, выше relevance", sequence: "audit → suppression → frequency cap → holdout", metric: "contribution per 1k eligible, cost per conversion", guard: "reach, retention, complaint" }
    },
    constraints: {
      data: { name: "Низкая зрелость данных", risk: "сегменты на грязных событиях; сначала identity и event contract", channel: "email + in-app, без сложной real-time оркестрации" },
      team: { name: "Маленькая команда", risk: "нет capacity на 10 сценариев; выберите 1–2 и автоматизируйте", channel: "email + in-app; human assist только для high-value" },
      churn: { name: "Высокий churn", risk: "не лечить коммуникацией продуктовую проблему", channel: "human assist + pause/downgrade; email для диагностики" },
      arpu: { name: "Низкий ARPU", risk: "дорогие каналы и инцентивы съедают маржу", channel: "email + push; SMS/WhatsApp — только для high-value" },
      market: { name: "Новый рынок", risk: "нет локальных proof и consent-практик", channel: "email + in-app; локальный WhatsApp после проверки политики" }
    }
  };

  var PRACTICE_RUBRIC = [
    { id: "problem", label: "Проблема и контекст", hint: "что ломается, для кого и почему сейчас" },
    { id: "segment", label: "Сегмент и барьер", hint: "конкретный сегмент и причина, а не «все клиенты»" },
    { id: "mechanics", label: "Механика и оффер", hint: "что именно меняем и почему это должно сработать" },
    { id: "economics", label: "Экономика и incremental value", hint: "contribution, стоимость касания, break-even" },
    { id: "measurement", label: "Измерение и holdout", hint: "primary-метрика, holdout, план проверки SRM" },
    { id: "guardrails", label: "Guardrails и stop rules", hint: "отписки, жалобы, возвраты, глубина скидки" },
    { id: "consent", label: "Данные и consent", hint: "addressable base, согласия, suppression" },
    { id: "ethics", label: "Этика и governance", hint: "прозрачность, обратимость, без тёмных паттернов" },
    { id: "plan", label: "90-дневный план", hint: "первые шаги, владельцы, сроки" }
  ];

  function renderPractice(view) {
    var PR = localizedPractice();
    var isEn = state.lang === "en";
    function L(ru, en) { return isEn ? en : ru; }
    var FIELDS = isEn ? [
      { id: "segment", label: "Segment", ph: "Who exactly, what barrier and why this segment" },
      { id: "mechanics", label: "Mechanics and offer", ph: "What we change, which offer and why it should work" },
      { id: "metrics", label: "Metrics", ph: "Primary metric, guardrails, holdout design and SRM check" },
      { id: "risks", label: "Risks and stop rules", ph: "What can go wrong and at which numbers we stop" }
    ] : [
      { id: "segment", label: "Сегмент", ph: "Кто именно, какой барьер и почему этот сегмент выбран" },
      { id: "mechanics", label: "Механика и оффер", ph: "Что меняем, какой оффер и почему это должно сработать" },
      { id: "metrics", label: "Метрики", ph: "Primary-метрика, guardrails, дизайн holdout и проверка SRM" },
      { id: "risks", label: "Риски и stop rules", ph: "Что может пойти не так и при каких числах останавливаемся" }
    ];
    var pr = state.practice || {};

    view.innerHTML =
      '<section class="mod-hero"><div class="ghost" aria-hidden="true">P</div><div class="eyebrow">Практикум · capstone</div><h1>Соберите lifecycle-программу</h1><p class="mod-lead">Выберите бизнес-модель, цель и ограничение — получите черновик программы с сегментами, сценарием, каналами, метриками, holdout и рисками. Это не генератор «идеального плана», а тренажёр решений.</p></section>' +
      '<div class="grid-3">' +
        '<div class="field"><label for="pr-model">Бизнес-модель</label><select id="pr-model">' + Object.keys(PR.models).map(function (k) { return '<option value="' + k + '">' + esc(PR.models[k].name) + '</option>'; }).join("") + '</select></div>' +
        '<div class="field"><label for="pr-goal">Главная цель</label><select id="pr-goal">' + Object.keys(PR.goals).map(function (k) { return '<option value="' + k + '">' + esc(PR.goals[k].name) + '</option>'; }).join("") + '</select></div>' +
        '<div class="field"><label for="pr-constraint">Ключевое ограничение</label><select id="pr-constraint">' + Object.keys(PR.constraints).map(function (k) { return '<option value="' + k + '">' + esc(PR.constraints[k].name) + '</option>'; }).join("") + '</select></div>' +
      '</div>' +
      '<div class="pr-inputs">' +
        '<div class="pr-inputs-head">' +
          '<div><div class="eyebrow">Ваш черновик</div></div>' +
          '<p>Заполните своими словами — ввод сохраняется в этом браузере и попадает в .md. Пустое поле допустимо: рубрика покажет, чего не хватает.</p>' +
        '</div>' +
        '<div class="grid-2">' +
          FIELDS.map(function (f) {
            return '<div class="field"><label for="pr-' + f.id + '">' + esc(f.label) + '</label>' +
              '<textarea id="pr-' + f.id + '" rows="3" placeholder="' + esc(f.ph) + '"></textarea></div>';
          }).join("") +
        '</div>' +
        '<p class="pr-autosave" id="prSaved">Черновик сохраняется по мере ввода</p>' +
      '</div>' +
      '<div id="practiceOut" style="margin-top:18px"></div>' +
      '<div class="pr-rubric">' +
        '<div class="k">Самопроверка · рубрика capstone</div>' +
        '<p class="pr-rubric-lead">Отметьте пункты, которые в вашем плане уже есть. Рубрика согласована с лабораторией leadership.</p>' +
        '<div class="rubric" id="prRubric">' +
          PR.rubric.map(function (c) {
            return '<label class="check" title="' + esc(c.hint) + '"><input type="checkbox" data-prub="' + c.id + '"> ' + esc(c.label) + '</label>';
          }).join("") +
        '</div>' +
        '<div class="pr-score-row"><span class="pr-score" id="prScore"></span><span class="pr-pct" id="prPct"></span></div>' +
        '<div class="pr-bar"><i id="prBar"></i></div>' +
        '<p class="pr-missing" id="prMissing"></p>' +
      '</div>' +
      '<div class="foot"><span>Черновик можно скачать в Markdown и использовать как бриф.</span><span><button class="btn btn-line btn-sm" id="prDownload">Скачать .md</button></span></div>';

    var out = qs("#practiceOut");
    var savedTimer = null;

    function restoreSelect(id, val, keys) {
      var el = qs("#" + id);
      if (val && keys.indexOf(val) >= 0) el.value = val;
    }
    restoreSelect("pr-model", pr.model, Object.keys(PR.models));
    restoreSelect("pr-goal", pr.goal, Object.keys(PR.goals));
    restoreSelect("pr-constraint", pr.constraint, Object.keys(PR.constraints));

    FIELDS.forEach(function (f) { qs("#pr-" + f.id).value = pr[f.id] || ""; });
    qsa("[data-prub]", view).forEach(function (el) {
      el.checked = !!(state.rubric && state.rubric[el.getAttribute("data-prub")]);
    });

    function markSaved() {
      clearTimeout(savedTimer);
      var el = qs("#prSaved");
      el.textContent = L("Сохранение…", "Saving…");
      savedTimer = setTimeout(function () {
        save();
        el.textContent = L("Сохранено в этом браузере", "Saved in this browser");
      }, 250);
    }

    function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

    function updateRubric() {
      var checked = 0, missing = [];
      PR.rubric.forEach(function (c) {
        if (state.rubric && state.rubric[c.id]) checked++; else missing.push(c.label);
      });
      var total = PR.rubric.length;
      var pct = Math.round(checked / total * 100);
      qs("#prScore").textContent = checked + L(" из ", " of ") + total;
      qs("#prPct").textContent = pct + "%";
      qs("#prBar").style.width = pct + "%";
      var box = qs("#prMissing");
      if (!missing.length) {
        box.textContent = L("Все критерии закрыты. Проверьте, что экономика и дизайн holdout выдержат вопросы на защите.", "All criteria covered. Check that the economics and holdout design survive defence questions.");
        box.className = "pr-missing done";
      } else {
        box.textContent = L("Не хватает: ", "Missing: ") + missing.join("; ") + ".";
        box.className = "pr-missing";
      }
    }

    function build() {
      var modelKey = qs("#pr-model").value;
      var goalKey = qs("#pr-goal").value;
      var conKey = qs("#pr-constraint").value;
      state.practice = state.practice || {};
      state.practice.model = modelKey;
      state.practice.goal = goalKey;
      state.practice.constraint = conKey;
      var model = PR.models[modelKey];
      var goal = PR.goals[goalKey];
      var con = PR.constraints[conKey];
      var filled = FIELDS.filter(function (f) { return ((state.practice && state.practice[f.id]) || "").trim(); });
      out.innerHTML =
        '<div class="bento">' +
          '<div class="b b span-8">' +
            '<div class="k">' + L("Черновик программы", "Program draft") + '</div><h3>' + esc(model.name) + ' · ' + esc(goal.name) + '</h3>' +
            '<p style="margin-top:6px">' + L("<b>Фокус:</b> ", "<b>Focus:</b> ") + esc(goal.focus) + L(". <b>Контекст:</b> ", ". <b>Context:</b> ") + esc(model.focus) + L(". Ограничение: <b>", ". Constraint: <b>") + esc(con.name.toLowerCase()) + '</b>.</p>' +
            '<div class="grid-2">' +
              '<div class="panel"><div class="k">' + L("Сегменты", "Segments") + '</div><p>' + esc(model.segment) + '.</p></div>' +
              '<div class="panel"><div class="k">' + L("Сценарий", "Scenario") + '</div><p>' + esc(goal.sequence) + '.</p></div>' +
              '<div class="panel"><div class="k">' + L("Оффер", "Offer") + '</div><p>' + esc(goal.offer) + '.</p></div>' +
              '<div class="panel"><div class="k">' + L("Каналы", "Channels") + '</div><p>' + esc(model.channels) + '. ' + esc(con.channel) + '.</p></div>' +
            '</div>' +
          '</div>' +
          '<div class="b b span-4 dark">' +
            '<div class="k">' + L("Измерение", "Measurement") + '</div><h3>' + L("Holdout и метрики", "Holdout and metrics") + '</h3>' +
            '<ul><li><b>Primary</b> — ' + esc(goal.metric) + '</li><li><b>Business</b> — ' + esc(model.metric) + '</li><li><b>Guardrails</b> — ' + esc(goal.guard) + '</li><li><b>' + L("Дизайн", "Design") + '</b> — ' + L("local holdout 10–15%, SRM-чек", "local holdout 10–15%, SRM check") + '</li></ul>' +
          '</div>' +
        '</div>' +
        '<div class="grid-2" style="margin-top:12px">' +
          '<div class="panel"><div class="k">' + L("Риски", "Risks") + '</div><p>' + esc(cap(con.risk)) + L(". Дополнительно: ", ". Additionally: ") + esc(model.risk) + '.</p></div>' +
          '<div class="panel"><div class="k">' + L("Первые 14 дней", "First 14 days") + '</div><p>' + L("Проверить addressable base и consent → baseline и MDE → один сценарий с holdout → guardrails и stop rules → решение о масштабе.", "Check the addressable base and consent → baseline and MDE → one scenario with a holdout → guardrails and stop rules → scaling decision.") + '</p></div>' +
        '</div>' +
        (filled.length ?
          '<div class="panel" style="margin-top:12px"><div class="k">' + L("Ваш ввод", "Your input") + '</div>' +
            filled.map(function (f) { return '<p><b>' + esc(f.label) + ':</b> ' + esc(state.practice[f.id].trim()) + '</p>'; }).join("") +
          '</div>' : '');
    }

    function composeMarkdown() {
      var model = PR.models[qs("#pr-model").value];
      var goal = PR.goals[qs("#pr-goal").value];
      var con = PR.constraints[qs("#pr-constraint").value];
      var md;
      if (isEn) {
        md =
          "# Lifecycle program: " + model.name + " / " + goal.name + "\n\n" +
          "## Focus\n" + goal.focus + ". Context: " + model.focus + ". Constraint: " + con.name.toLowerCase() + ".\n\n" +
          "## Segments\n" + model.segment + ".\n\n" +
          "## Scenario\n" + goal.sequence + ". Offer: " + goal.offer + ".\n\n" +
          "## Channels\n" + model.channels + ". With the constraint: " + con.channel + ".\n\n" +
          "## Metrics\nPrimary: " + goal.metric + ". Business: " + model.metric + ".\nGuardrails: " + goal.guard + ".\n\n" +
          "## Control\nLocal holdout 10–15% inside eligible; primary metric — revenue/retention per eligible; SRM and pre-period balance check. For a strategic estimate — a global holdout of 2–5% for a quarter.\n\n" +
          "## Risks\n" + cap(con.risk) + ". Additionally: " + model.risk + ".\n\n" +
          "## First 14 days\n1. Check the addressable base and consent.\n2. Build a baseline and define the MDE.\n3. Launch one scenario with a holdout.\n4. Check guardrails and stop rules.\n5. Decide: scale, change or stop.\n\n" +
          "## My input\n\n";
      } else {
        md =
          "# Lifecycle-программа: " + model.name + " / " + goal.name + "\n\n" +
          "## Фокус\n" + goal.focus + ". Контекст: " + model.focus + ". Ограничение: " + con.name.toLowerCase() + ".\n\n" +
          "## Сегменты\n" + model.segment + ".\n\n" +
          "## Сценарий\n" + goal.sequence + ". Оффер: " + goal.offer + ".\n\n" +
          "## Каналы\n" + model.channels + ". С учётом ограничения: " + con.channel + ".\n\n" +
          "## Метрики\nPrimary: " + goal.metric + ". Business: " + model.metric + ".\nGuardrails: " + goal.guard + ".\n\n" +
          "## Контроль\nLocal holdout 10–15% внутри eligible; primary metric — revenue/retention per eligible; проверка SRM и pre-period balance. Для стратегической оценки — global holdout 2–5% на квартал.\n\n" +
          "## Риски\n" + cap(con.risk) + ". Дополнительно: " + model.risk + ".\n\n" +
          "## Первые 14 дней\n1. Проверить addressable base и consent.\n2. Собрать baseline и определить MDE.\n3. Запустить один сценарий с holdout.\n4. Проверить guardrails и stop rules.\n5. Решить: масштабировать, менять или остановить.\n\n" +
          "## Мой ввод\n\n";
      }
      FIELDS.forEach(function (f) {
        var v = ((state.practice && state.practice[f.id]) || "").trim();
        md += "### " + f.label + "\n" + (v || L("не заполнено", "not filled")) + "\n\n";
      });
      var checked = 0;
      var lines = PR.rubric.map(function (c) {
        var on = !!(state.rubric && state.rubric[c.id]);
        if (on) checked++;
        return "- [" + (on ? "x" : " ") + "] " + c.label;
      });
      md += L("## Самопроверка по рубрике\n\n", "## Self-check against the rubric\n\n") + lines.join("\n") + "\n\n" +
        L("Итого: ", "Total: ") + checked + L(" из ", " of ") + PR.rubric.length + " (" + Math.round(checked / PR.rubric.length * 100) + "%)\n";
      return md;
    }

    ["pr-model", "pr-goal", "pr-constraint"].forEach(function (id) {
      qs("#" + id).addEventListener("change", function () { build(); markSaved(); });
    });
    FIELDS.forEach(function (f) {
      qs("#pr-" + f.id).addEventListener("input", function () {
        state.practice = state.practice || {};
        state.practice[f.id] = qs("#pr-" + f.id).value;
        build();
        markSaved();
      });
    });
    qsa("[data-prub]", view).forEach(function (el) {
      el.addEventListener("change", function () {
        state.rubric = state.rubric || {};
        var cid = el.getAttribute("data-prub");
        if (el.checked) state.rubric[cid] = true; else delete state.rubric[cid];
        save();
        updateRubric();
      });
    });
    qs("#prDownload").addEventListener("click", function () {
      var blob = new Blob([composeMarkdown()], { type: "text/markdown;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "lifecycle-program.md";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      toast("Черновик скачан");
    });
    build();
    updateRubric();
  }

  /* ---------------- Exam ---------------- */
  function pickExamPaper() {
    var weak = (state.examWrong || []).map(function (id) { return EXAM_BY_ID[id]; }).filter(Boolean);
    var selected = [];
    weak.forEach(function (q) { if (selected.length < EXAM_SIZE && selected.indexOf(q) < 0) selected.push(q); });
    var rest = shuffleInPlace(EXAM.filter(function (q) { return selected.indexOf(q) < 0; }));
    while (selected.length < EXAM_SIZE && rest.length) selected.push(rest.shift());
    shuffleInPlace(selected);
    return selected.map(randomPaperQuestion);
  }

  function renderExam(view) {
    if (exam.submitted) return renderExamResult(view);
    if (!exam.active) return renderExamIntro(view);
    renderExamQuestion(view);
  }

  function renderExamIntro(view) {
    var weakN = Math.min((state.examWrong || []).length, EXAM_SIZE);
    view.innerHTML =
      '<section class="mod-hero"><div class="ghost" aria-hidden="true">E</div><div class="eyebrow">Финал · ' + EXAM_SIZE + ' вопросов из банка ' + EXAM.length + '</div><h1>Экзамен по курсу</h1><p class="mod-lead">Проверка не памяти, а решений: знаменатели, holdout, uplift, экономика скидки и архитектура. Один вопрос — один выбор. В конце разбор.</p></section>' +
      '<div class="exam-shell">' +
        '<div class="exam-card">' +
          '<div class="eyebrow" style="margin-bottom:14px">Правила</div>' +
          '<div class="grid-2">' +
            '<div class="panel"><div class="k">Формат</div><h4>' + EXAM_SIZE + ' вопросов</h4><p>Случайная выборка из банка ' + EXAM.length + ' вопросов, варианты перемешиваются. Один правильный ответ. Без таймера. Можно вернуться к предыдущему вопросу.</p></div>' +
            '<div class="panel"><div class="k">Результат</div><h4>Порог — 70%</h4><p>' + Math.ceil(EXAM_SIZE * 0.7) + ' из ' + EXAM_SIZE + '. После отправки — разбор каждого вопроса и сохранение лучшего результата.</p></div>' +
          '</div>' +
          (weakN ? '<p style="margin-top:14px;font-size:12px;color:var(--ink-2)">В следующей попытке будут вопросы прошлых ошибок: <b>' + weakN + '</b>.</p>' : '') +
          (state.examBest ? '<p style="margin-top:14px;font-size:12px;color:var(--muted)">Лучший результат: <b style="color:var(--em)">' + state.examBest + '/' + EXAM_SIZE + '</b></p>' : '') +
          '<div class="exam-nav"><button class="btn btn-dark" id="examStart">Начать экзамен →</button><span class="count">~' + Math.ceil(EXAM_SIZE * 0.8) + ' минут</span></div>' +
        '</div>' +
      '</div>';
    qs("#examStart").addEventListener("click", function () {
      exam = { active: true, index: 0, answers: {}, submitted: false, score: 0, paper: pickExamPaper() };
      renderExam(qs("#view"));
    });
  }

  function renderExamQuestion(view) {
    var total = exam.paper.length;
    var q = localizedExamQ(exam.paper[exam.index]);
    var chosen = exam.answers[exam.index];
    view.innerHTML =
      '<div class="exam-shell">' +
        '<div class="exam-top"><div><div class="eyebrow">Экзамен · вопрос ' + (exam.index + 1) + ' из ' + total + '</div></div><div class="exam-dots">' +
          exam.paper.map(function (_, i) { return '<i class="' + (i === exam.index ? "cur" : exam.answers[i] !== undefined ? "done" : "") + '"></i>'; }).join("") +
        '</div></div>' +
        '<div class="exam-card" id="examCard">' +
          '<div class="qt" style="font-size:18px;font-weight:600;line-height:1.4;margin-bottom:14px">' + esc(q.q) + '</div>' +
          '<div class="exam-opts">' + q.options.map(function (o, i) {
            return '<button class="exam-opt ' + (chosen === i ? "sel" : "") + '" data-o="' + i + '"><span class="ol">' + "ABCD"[i] + '</span><span>' + esc(o) + '</span></button>';
          }).join("") + '</div>' +
          '<div class="exam-nav">' +
            '<button class="btn btn-line btn-sm" id="examPrev"' + (exam.index === 0 ? " disabled" : "") + '>← Назад</button>' +
            (exam.index === total - 1 ? '<button class="btn btn-primary" id="examSubmit">Завершить</button>' : '<button class="btn btn-dark btn-sm" id="examNext">Далее →</button>') +
            '<span class="count">' + Object.keys(exam.answers).length + '/' + total + ' отвечено</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    qsa(".exam-opt", view).forEach(function (b) {
      b.addEventListener("click", function () {
        exam.answers[exam.index] = +b.dataset.o;
        qsa(".exam-opt", view).forEach(function (x) { x.classList.toggle("sel", x === b); });
        var dots = qsa(".exam-dots i", view);
        if (dots[exam.index]) dots[exam.index].classList.add("done");
        var count = qs(".exam-nav .count", view);
        if (count) count.textContent = Object.keys(exam.answers).length + "/" + total + " отвечено";
      });
    });
    var prev = qs("#examPrev");
    if (prev) prev.addEventListener("click", function () { if (exam.index > 0) { exam.index--; renderExamQuestion(view); } });
    var next = qs("#examNext");
    if (next) next.addEventListener("click", function () {
      if (exam.answers[exam.index] === undefined) { toast("Выберите ответ"); return; }
      if (exam.index < total - 1) { exam.index++; renderExamQuestion(view); }
    });
    var submit = qs("#examSubmit");
    if (submit) submit.addEventListener("click", function () {
      if (exam.answers[exam.index] === undefined) { toast("Выберите ответ"); return; }
      if (Object.keys(exam.answers).length < total) { toast("Ответьте на все вопросы"); return; }
      var sc = 0;
      var wrong = [];
      exam.paper.forEach(function (qq, i) {
        if (exam.answers[i] === qq.answer) sc++;
        else wrong.push(qq.qid);
      });
      exam.score = sc;
      exam.submitted = true;
      state.examBest = Math.max(state.examBest || 0, sc);
      state.examWrong = wrong;
      save();
      renderExamResult(view);
    });
    localize(view);
  }

  function examTopic(q) {
    var base = q.module && byId[q.module];
    if (!base) return null;
    var m = moduleView(base).m;
    var anchors = anchorsOf(m);
    var section = q.anchor && anchors[q.anchor] ? anchors[q.anchor] : "";
    return {
      href: "#/module/" + m.id + (q.anchor ? "/" + encodeURIComponent(q.anchor) : ""),
      module: m,
      section: section,
      label: m.num + " · " + m.short + (section ? " · " + section : "")
    };
  }

  function validateExamLinks() {
    EXAM.forEach(function (q, i) {
      if (!q.module || !byId[q.module]) {
        console.warn("[exam] вопрос " + (i + 1) + ": модуль не найден — " + q.module);
        return;
      }
      if (q.anchor && !anchorsOf(moduleView(byId[q.module]).m)[q.anchor]) {
        console.warn("[exam] вопрос " + (i + 1) + ": якорь не найден — " + q.module + "/" + q.anchor);
      }
    });
  }

  function renderExamResult(view) {
    var total = exam.paper.length;
    var paper = exam.paper.map(localizedExamQ);
    var p = Math.round((exam.score / total) * 100);
    var msg = p >= 90 ? "Уровень lead: вы держите систему целиком." : p >= 70 ? "Уровень senior: база есть, точечные пробелы видны в разборе." : "Вернитесь к модулям с ошибками — это не провал, а карта.";
    var weak = [], seen = {};
    paper.forEach(function (q, i) {
      if (exam.answers[i] === q.answer) return;
      var t = examTopic(q);
      var key = t ? t.href : "q" + i;
      if (!seen[key]) { seen[key] = 1; weak.push({ q: q, t: t }); }
    });
    var weakHtml = "";
    if (weak.length) {
      weakHtml =
        '<div class="exam-weak">' +
          '<div class="k">Что перечитать · ' + weak.length + (weak.length === 1 ? " тема" : (weak.length < 5 ? " темы" : " тем")) + '</div>' +
          '<div class="weak-list">' +
            weak.map(function (w) {
              if (!w.t) return "";
              return '<a class="weak-item" href="' + w.t.href + '" data-link>' +
                '<b>' + w.t.module.num + ' · ' + esc(w.t.module.short) + '</b>' +
                '<span>' + esc(w.t.section || w.t.module.title) + '</span></a>';
            }).join("") +
          '</div>' +
          (weak[0].t ? '<a class="btn btn-primary btn-sm" id="examReviewStart" href="' + weak[0].t.href + '" data-link>Повторить слабые темы →</a>' : '') +
        '</div>';
    }
    view.innerHTML =
      '<div class="exam-shell">' +
        '<div class="exam-card">' +
          '<div class="exam-result"><div class="score">' + exam.score + '<small>/' + total + '</small></div><h2>' + p + '%</h2><p>' + msg + '</p></div>' +
          weakHtml +
          '<div class="exam-nav" style="justify-content:center">' +
            '<button class="btn btn-dark" id="examAgain">Пройти заново</button>' +
            (certEligibility().eligible ? '<a class="btn btn-primary" href="#/certificate" data-link>Открыть сертификат →</a>' : '') +
            '<a class="btn btn-line" href="#/overview" data-link>К обзору</a>' +
          '</div>' +
          '<div class="exam-review">' + paper.map(function (q, i) {
            var ok = exam.answers[i] === q.answer;
            var t = (!ok && q.module) ? examTopic(q) : null;
            return '<div class="r"><b class="' + (ok ? "ok" : "no") + '">' + (i + 1) + '. ' + (ok ? "Верно" : "Ошибка") + ' — ' + esc(q.q) + '</b>' +
              'Ваш ответ: ' + (exam.answers[i] !== undefined ? esc(q.options[exam.answers[i]]) : "—") + '<br>' +
              (ok ? "" : 'Правильно: <b>' + esc(q.options[q.answer]) + '</b><br>') +
              (t ? '<a class="review-link" href="' + t.href + '" data-link>→ Модуль ' + t.module.num + ' · ' + esc(t.module.short) + (t.section ? ', раздел «' + esc(t.section) + '»' : '') + '</a><br>' : '') +
              '<span class="rev-expl">' + esc(q.explanation) + '</span></div>';
          }).join("") + '</div>' +
        '</div>' +
      '</div>';
    var rStart = qs("#examReviewStart");
    if (rStart) {
      rStart.addEventListener("click", function () {
        var items = [];
        weak.forEach(function (w) {
          if (w.t) items.push({ href: w.t.href, label: w.t.label });
        });
        reviewFlow = items.length ? { items: items } : null;
      });
    }
    qs("#examAgain").addEventListener("click", function () {
      exam = { active: true, index: 0, answers: {}, submitted: false, score: 0, paper: pickExamPaper() };
      reviewFlow = null;
      renderExamQuestion(qs("#view"));
    });
    localize(view);
  }

  /* ---------------- Certificate ---------------- */
  function certEligibility() {
    var done = MODULES.filter(function (m) { return !!state.completed[m.id]; }).length;
    var examBest = state.examBest || 0;
    var examNeed = Math.ceil(EXAM_SIZE * 0.7);
    var allModules = done === MODULES.length;
    var examPassed = examBest >= examNeed;
    return { done: done, total: MODULES.length, allModules: allModules, examBest: examBest, examNeed: examNeed, examPassed: examPassed, eligible: allModules || examPassed };
  }

  function certQuizStats() {
    var passed = 0, sumScore = 0, sumTotal = 0, checked = 0;
    MODULES.forEach(function (m) {
      var rec = state.quiz[m.id];
      if (rec && rec.checked && Array.isArray(rec.ids) && rec.ids.length) {
        checked++;
        sumScore += rec.score || 0;
        sumTotal += rec.ids.length;
        if (isQuizPassed(m.id)) passed++;
      }
    });
    return { passed: passed, checked: checked, pct: sumTotal ? Math.round((sumScore / sumTotal) * 100) : null };
  }

  function certSummaryString() {
    var parts = MODULES.map(function (m) {
      var rec = state.quiz[m.id];
      if (rec && rec.checked && Array.isArray(rec.ids) && rec.ids.length) return m.id + ":q" + (rec.score || 0) + "/" + rec.ids.length;
      if (state.manual[m.id]) return m.id + ":m";
      return m.id + ":0";
    });
    return "v1|" + parts.join("|") + "|exam:" + (state.examBest || 0);
  }

  function certHash(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
  }

  function certId() {
    var n = certHash(certSummaryString());
    var alpha = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
    var s = "";
    for (var i = 0; i < 10; i++) { s = alpha.charAt(n % 32) + s; n = Math.floor(n / 32); }
    return "CRM-" + s.slice(0, 5) + "-" + s.slice(5);
  }

  function certDateString(d) {
    var months = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
    return d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
  }

  function renderCertificate(view) {
    var el = certEligibility();
    if (!el.eligible) {
      var donePct = Math.round(el.done / el.total * 100);
      var examPctNow = Math.round((el.examBest / EXAM_SIZE) * 100);
      view.innerHTML =
        '<section class="mod-hero"><div class="ghost" aria-hidden="true">C</div><div class="eyebrow">Сертификат · условия</div><h1>Сертификат пока не открыт</h1><p class="mod-lead">Он появляется по результатам: когда пройдены все ' + el.total + ' модулей или сдан экзамен на 70% и выше. Достаточно одного из двух условий.</p></section>' +
        '<div class="cert-locked">' +
          '<div class="cert-req' + (el.allModules ? " ok" : "") + '">' +
            '<div class="cert-req-head"><span class="chip ' + (el.allModules ? "em" : "") + '">' + (el.allModules ? "Выполнено" : "В работе") + '</span><b>Пройти все ' + el.total + ' модулей</b></div>' +
            '<p>Пройдено <b>' + el.done + ' из ' + el.total + '</b> (' + donePct + '%). Модуль засчитывается квизом (70% и выше) или ручной отметкой «пройдено без проверки».</p>' +
            '<div class="cert-bar"><i style="width:' + donePct + '%"></i></div>' +
            '<a class="btn btn-line btn-sm" href="#/module/' + nextModule().id + '" data-link>Продолжить курс →</a>' +
          '</div>' +
          '<div class="cert-req' + (el.examPassed ? " ok" : "") + '">' +
            '<div class="cert-req-head"><span class="chip ' + (el.examPassed ? "em" : "") + '">' + (el.examPassed ? "Выполнено" : "В работе") + '</span><b>Сдать экзамен на 70%</b></div>' +
            '<p>Порог — <b>' + el.examNeed + ' из ' + EXAM_SIZE + '</b>. Лучший результат: <b>' + el.examBest + ' из ' + EXAM_SIZE + '</b> (' + examPctNow + '%). Вопросы выбираются из банка ' + EXAM.length + '.</p>' +
            '<div class="cert-bar"><i style="width:' + examPctNow + '%"></i></div>' +
            '<a class="btn btn-line btn-sm" href="#/exam" data-link>Перейти к экзамену →</a>' +
          '</div>' +
        '</div>';
      return;
    }

    var stats = certQuizStats();
    var quizLine = stats.pct === null ? "пока не сдавались" : stats.passed + " из " + MODULES.length + " сдано · " + stats.pct + "%";
    var examPct = Math.round(((el.examBest || 0) / EXAM_SIZE) * 100);
    var dateStr = certDateString(new Date());
    var id = certId();

    var st = document.createElement("style");
    st.id = "certPageStyle";
    st.textContent = "@page{size:A4 landscape;margin:0}";
    document.head.appendChild(st);
    document.body.classList.add("cert-mode");

    view.innerHTML =
      '<div class="cert-wrap">' +
        '<div class="cert-toolbar no-print">' +
          '<div class="field cert-name-field">' +
            '<label for="certName">Имя на сертификате</label>' +
            '<input id="certName" type="text" maxlength="120" placeholder="Имя и фамилия — необязательно" autocomplete="name">' +
            '<p class="cert-hint">Попадёт на сертификат и в PDF; хранится только в этом браузере.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-dark" id="certPrint">Печать / PDF</button>' +
        '</div>' +
        '<article class="cert" id="certificate" aria-label="Сертификат о прохождении">' +
          '<div class="cert-top">' +
            '<div class="cert-brand"><span class="cert-mark" aria-hidden="true">CL</span><div><b>CRM &amp; Lifecycle</b><span>Advanced course · 2026</span></div></div>' +
            '<div class="cert-kicker">Сертификат о прохождении</div>' +
          '</div>' +
          '<div class="cert-main">' +
            '<div class="cert-eyebrow">Настоящим подтверждается, что</div>' +
            '<div class="cert-name" id="certNameOut"></div>' +
            '<p class="cert-text">прошёл(ла) курс <b>«CRM &amp; Lifecycle Marketing — advanced course»</b>: ' + MODULES.length + ' модулей, ' + LAB_COUNT + ' интерактивных лабораторий, практикум и финальная аттестация по банку из ' + EXAM.length + ' вопросов.</p>' +
          '</div>' +
          '<div class="cert-metrics">' +
            '<div class="cert-m"><span>Квизы по модулям</span><b>' + quizLine + '</b></div>' +
            '<div class="cert-m"><span>Лучший экзамен</span><b>' + el.examBest + ' из ' + EXAM_SIZE + ' · ' + examPct + '%</b></div>' +
            '<div class="cert-m"><span>Дата</span><b>' + dateStr + '</b></div>' +
            '<div class="cert-m"><span>ID сертификата</span><b class="cert-id">' + id + '</b></div>' +
          '</div>' +
          '<div class="cert-foot">' +
            '<div class="cert-sign"><b>Dima Suslov</b><span>автор курса</span></div>' +
            '<div class="cert-note">ID вычисляется из результатов (модули, квизы, экзамен) и воспроизводится при том же наборе данных.<br>Сертификат сформирован страницей курса по локальному прогрессу браузера · dimkasus.github.io/crm-lifecycle-course</div>' +
          '</div>' +
        '</article>' +
      '</div>';

    var nameInput = qs("#certName", view);
    var nameOut = qs("#certNameOut", view);
    nameInput.value = state.certName || "";
    nameOut.textContent = (state.certName || "").trim() || "Слушатель курса";
    nameInput.addEventListener("input", function () {
      var v = nameInput.value.slice(0, 120);
      state.certName = v;
      save();
      nameOut.textContent = v.trim() || (state.lang === "en" ? "Course participant" : "Слушатель курса");
    });
    qs("#certPrint", view).addEventListener("click", function () { window.print(); });
  }

  /* ---------------- Review cards (spaced repetition) ---------------- */
  var REVIEW_INTERVALS = { 1: 1, 2: 3, 3: 7 };
  var reviewSession = null;

  function reviewTodayStr(d) {
    var x = d || new Date();
    var m = x.getMonth() + 1, day = x.getDate();
    return x.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }
  function reviewAddDays(days) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + days);
    return reviewTodayStr(d);
  }
  function reviewDateFromIso(iso) {
    var p = iso.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2], 12);
  }
  function reviewQuestionByQid(qid) {
    if (qid.indexOf("ex-") === 0) { var ex = EXAM_BY_ID[qid]; return ex ? localizedExamQ(ex) : null; }
    for (var i = 0; i < MODULES.length; i++) {
      var qs = MODULES[i].quiz;
      for (var j = 0; j < qs.length; j++) if (qs[j].qid === qid) {
        if (state.lang === "en") {
          var mv = moduleView(MODULES[i]);
          if (mv.translated && mv.m.quiz && mv.m.quiz[j]) return mv.m.quiz[j];
        }
        return qs[j];
      }
    }
    return null;
  }
  function reviewCardState(id) {
    var rec = state.review && state.review.cards ? state.review.cards[id] : null;
    return (rec && rec.box >= 1 && rec.box <= 3 && typeof rec.due === "string") ? rec : null;
  }
  function reviewDeck() {
    var cards = [];
    localizedGlossary().forEach(function (g, i) {
      cards.push({ id: "g:" + (i + 1), kind: "term", cat: g.cat || "", front: g.term, back: g.def });
    });
    var wrongIds = [];
    Object.keys(state.quizWrong || {}).forEach(function (mid) {
      (state.quizWrong[mid] || []).forEach(function (qid) { if (wrongIds.indexOf(qid) < 0) wrongIds.push(qid); });
    });
    (state.examWrong || []).forEach(function (qid) { if (wrongIds.indexOf(qid) < 0) wrongIds.push(qid); });
    wrongIds.forEach(function (qid) {
      var q = reviewQuestionByQid(qid);
      if (!q) return;
      var mod = q.module && byId[q.module];
      var isEn = state.lang === "en";
      var mshort = mod ? (isEn ? (moduleView(mod).m.short || mod.short) : mod.short) : "";
      cards.push({
        id: "q:" + qid,
        kind: "question",
        cat: mod ? ((isEn ? "Mistake · " : "Ошибка · ") + mshort) : (isEn ? "Mistake" : "Ошибка"),
        sub: mod ? (isEn ? ("Module " + mod.num + " · " + mshort + " · question from mistakes") : ("Модуль " + mod.num + " · " + mod.short + " · вопрос из ошибок")) : (isEn ? "Question from mistakes" : "Вопрос из ошибок"),
        front: q.q,
        back: q.options[q.answer] + (q.explanation ? " — " + q.explanation : "")
      });
    });
    return cards;
  }
  function reviewDueList(deck, today) {
    var t = today || reviewTodayStr();
    var due = [], fresh = [];
    deck.forEach(function (c) {
      var rec = reviewCardState(c.id);
      if (!rec) fresh.push(c);
      else if (rec.due <= t) due.push(c);
    });
    due.sort(function (a, b) {
      var da = reviewCardState(a.id).due, db = reviewCardState(b.id).due;
      return da < db ? -1 : da > db ? 1 : 0;
    });
    return { due: due, fresh: fresh, queue: due.concat(fresh) };
  }
  function reviewStats(deck) {
    var t = reviewTodayStr();
    var s = { total: deck.length, box1: 0, box2: 0, box3: 0, fresh: 0, dueToday: 0, nextDue: "" };
    deck.forEach(function (c) {
      var rec = reviewCardState(c.id);
      if (!rec) { s.fresh++; return; }
      s["box" + rec.box]++;
      if (rec.due <= t) s.dueToday++;
      else if (!s.nextDue || rec.due < s.nextDue) s.nextDue = rec.due;
    });
    return s;
  }
  function startReviewSession() {
    var deck = reviewDeck();
    var q = reviewDueList(deck).queue;
    if (!q.length) return;
    reviewSession = { active: true, ids: q.map(function (c) { return c.id; }), index: 0, revealed: false, known: 0, again: 0 };
    render();
  }
  function answerReviewCard(cardId, known) {
    var cur = reviewCardState(cardId);
    var prevBox = cur ? cur.box : 0;
    var newBox = known ? Math.min(3, prevBox + 1) : 1;
    if (!state.review || !state.review.cards) state.review = { cards: {} };
    state.review.cards[cardId] = { box: newBox, due: reviewAddDays(REVIEW_INTERVALS[newBox]) };
    if (known) reviewSession.known++; else reviewSession.again++;
    reviewSession.index++;
    reviewSession.revealed = false;
    save();
    render();
  }
  function renderReview(view) {
    var deck = reviewDeck();
    if (reviewSession && reviewSession.active) {
      if (reviewSession.index >= reviewSession.ids.length) return renderReviewSummary(view);
      return renderReviewCard(view, deck);
    }
    var stats = reviewStats(deck);
    var due = reviewDueList(deck).queue;
    var nQ = deck.filter(function (c) { return c.kind === "question"; }).length;
    var nT = deck.length - nQ;
    var nextText;
    if (!due.length) {
      nextText = stats.nextDue ? ("Следующее повторение: " + certDateString(reviewDateFromIso(stats.nextDue)) + ".") : "Все карточки в третьей коробке.";
    } else {
      var sched = due.length - stats.fresh;
      nextText = "В очереди: " + sched + " по расписанию и " + stats.fresh + " новых.";
    }
    view.innerHTML =
      '<section class="mod-hero"><div class="ghost" aria-hidden="true">R</div><div class="eyebrow">Практика · интервальное повторение</div><h1>Карточки повторения</h1><p class="mod-lead">Термины глоссария и вопросы, в которых вы ошибались в квизах и на экзамене. Три коробки: «знаю» переводит карточку дальше — 1 → 3 → 7 дней, «не знаю» возвращает в первую.</p></section>' +
      '<div class="rev-today">' +
        '<div class="rev-today-copy">' +
          '<div class="k">Повторить сегодня</div>' +
          '<div class="rev-due"><b id="revDueCount">' + due.length + '</b><span>' + pluralRu(due.length, "карточка", "карточки", "карточек") + ' к повторению</span></div>' +
          '<p class="rev-hint">' + nextText + '</p>' +
        '</div>' +
        '<div class="rev-today-act">' +
          '<button type="button" class="btn btn-dark" id="revStart"' + (due.length ? "" : " disabled") + '>' + (due.length ? "Начать повторение →" : "На сегодня всё") + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="rev-boxes">' +
        [1, 2, 3].map(function (b) {
          return '<div class="rev-box"><div class="rev-box-top"><span class="rev-box-n">' + b + '</span><b>Коробка ' + b + '</b></div>' +
            '<div class="rev-box-int">через ' + REVIEW_INTERVALS[b] + ' ' + pluralRu(REVIEW_INTERVALS[b], "день", "дня", "дней") + '</div>' +
            '<div class="rev-box-count">' + stats["box" + b] + ' ' + pluralRu(stats["box" + b], "карточка", "карточки", "карточек") + '</div></div>';
        }).join("") +
        '<div class="rev-box new"><div class="rev-box-top"><span class="rev-box-n">0</span><b>Новые</b></div>' +
          '<div class="rev-box-int">ещё не видели</div>' +
          '<div class="rev-box-count">' + stats.fresh + ' ' + pluralRu(stats.fresh, "карточка", "карточки", "карточек") + '</div></div>' +
      '</div>' +
      '<p class="rev-note">В колоде ' + deck.length + ' ' + pluralRu(deck.length, "карточка", "карточки", "карточек") + ': ' + nT + ' терминов глоссария и ' + nQ + ' ' + pluralRu(nQ, "вопрос", "вопроса", "вопросов") + ' из ошибок квизов и экзамена. Новые ошибки попадают в колоду автоматически, а исправленные — исчезают из неё.</p>';

    var start = qs("#revStart", view);
    if (start) start.addEventListener("click", function () { startReviewSession(); });
  }
  function renderReviewCard(view, deck) {
    var card = null;
    while (!card && reviewSession.index < reviewSession.ids.length) {
      var cid = reviewSession.ids[reviewSession.index];
      for (var ci = 0; ci < deck.length; ci++) if (deck[ci].id === cid) { card = deck[ci]; break; }
      if (!card) reviewSession.index++;
    }
    if (!card) return renderReviewSummary(view);
    var total = reviewSession.ids.length;
    var isQ = card.kind === "question";
    view.innerHTML =
      '<div class="rev-session">' +
        '<div class="rev-bar">' +
          '<span class="rev-pos">Карточка <b>' + (reviewSession.index + 1) + '</b> из ' + total + '</span>' +
          '<div class="rev-prog"><i style="width:' + Math.round((reviewSession.index / total) * 100) + '%"></i></div>' +
          '<button type="button" class="btn btn-line btn-sm" id="revQuit">Выйти</button>' +
        '</div>' +
        '<div class="rev-card">' +
          '<div class="rev-kind">' + esc(isQ ? (card.sub || (state.lang === "en" ? "Question from mistakes" : "Вопрос из ошибок")) : (state.lang === "en" ? ("Term · " + (card.cat || "glossary")) : ("Термин · " + (card.cat || "глоссарий")))) + '</div>' +
          '<div class="rev-front' + (isQ ? " q" : "") + '">' + esc(card.front) + '</div>' +
          (reviewSession.revealed
            ? '<div class="rev-back"><div class="rev-back-k">Ответ</div><div class="rev-answer' + (isQ ? " q" : "") + '">' + esc(card.back) + '</div></div>'
            : '<p class="rev-tap">Вспомните определение или ответ, затем нажмите «Показать ответ».</p>') +
        '</div>' +
        '<div class="rev-actions">' +
          (!reviewSession.revealed
            ? '<button type="button" class="btn btn-dark" id="revShow">Показать ответ</button>'
            : '<button type="button" class="btn btn-line" id="revNo">Не знаю</button><button type="button" class="btn btn-dark" id="revYes">Знаю</button>') +
        '</div>' +
        '<p class="rev-rule">«Знаю» → следующая коробка (1 → 3 → 7 дней). «Не знаю» → первая коробка, повтор завтра.</p>' +
      '</div>';

    var show = qs("#revShow", view);
    if (show) show.addEventListener("click", function () { reviewSession.revealed = true; render(); });
    var no = qs("#revNo", view);
    if (no) no.addEventListener("click", function () { answerReviewCard(card.id, false); });
    var yes = qs("#revYes", view);
    if (yes) yes.addEventListener("click", function () { answerReviewCard(card.id, true); });
    qs("#revQuit", view).addEventListener("click", function () { reviewSession = null; render(); });
  }
  function renderReviewSummary(view) {
    var s = reviewSession;
    var deck = reviewDeck();
    var stats = reviewStats(deck);
    var due = reviewDueList(deck).queue;
    var total = s.ids.length;
    view.innerHTML =
      '<section class="mod-hero"><div class="ghost" aria-hidden="true">R</div><div class="eyebrow">Повторение · итог сессии</div><h1>Сессия завершена</h1><p class="mod-lead">Ответы сохранены: карточки разошлись по коробкам и вернутся в свои сроки.</p></section>' +
      '<div class="rev-summary">' +
        '<div class="rev-sum-cell"><b>' + total + '</b><span>' + pluralRu(total, "карточка пройдена", "карточки пройдено", "карточек пройдено") + '</span></div>' +
        '<div class="rev-sum-cell"><b>' + s.known + '</b><span>знаю</span></div>' +
        '<div class="rev-sum-cell"><b>' + s.again + '</b><span>не знаю</span></div>' +
        '<div class="rev-sum-cell"><b>' + due.length + '</b><span>осталось на сегодня</span></div>' +
      '</div>' +
      '<p class="rev-note">Коробки: 1 — ' + stats.box1 + ' · 2 — ' + stats.box2 + ' · 3 — ' + stats.box3 + ' · новые — ' + stats.fresh + (stats.nextDue ? ' · следующая дата: ' + certDateString(reviewDateFromIso(stats.nextDue)) : '') + '.</p>' +
      '<div class="rev-actions">' +
        '<button type="button" class="btn btn-dark" id="revFinish">К повторению</button>' +
        (due.length ? '<button type="button" class="btn btn-line" id="revMore">Повторить оставшиеся (' + due.length + ')</button>' : '') +
      '</div>';
    qs("#revFinish", view).addEventListener("click", function () { reviewSession = null; render(); });
    var more = qs("#revMore", view);
    if (more) more.addEventListener("click", function () { startReviewSession(); });
  }

  /* ---------------- Glossary ---------------- */
  function renderGlossary(view) {
    var glist = localizedGlossary();
    var cats = ["Все"].concat(Array.from(new Set(glist.map(function (g) { return g.cat; }))));
    view.innerHTML =
      '<section class="mod-hero"><div class="ghost" aria-hidden="true">G</div><div class="eyebrow">Ресурсы · глоссарий</div><h1>Термины без двусмысленности</h1><p class="mod-lead">Определения, которые можно ставить в контракт метрики. Поиск по термину и фильтр по категории.</p></section>' +
      '<div class="gloss-controls"><input id="glossSearch" type="search" placeholder="Найти термин: NCR, uplift, holdout…" autocomplete="off"><div class="chips" id="glossCats">' + cats.map(function (c, i) { return '<button class="' + (i === 0 ? "on" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>'; }).join("") + '</div></div>' +
      '<div class="gloss-grid" id="glossGrid"></div><div class="gloss-empty" id="glossEmpty" style="display:none">Ничего не найдено. Попробуйте другой запрос.</div>';

    var activeCat = "Все";
    function draw() {
      var q = qs("#glossSearch").value.trim().toLowerCase();
      var items = glist.filter(function (g) {
        var catOk = activeCat === "Все" || g.cat === activeCat;
        var qOk = !q || g.term.toLowerCase().indexOf(q) >= 0 || g.def.toLowerCase().indexOf(q) >= 0;
        return catOk && qOk;
      });
      qs("#glossGrid").innerHTML = items.map(function (g) {
        return '<div class="gloss-item"><div class="gh"><h3>' + esc(g.term) + '</h3><span class="cat">' + esc(g.cat) + '</span></div><p>' + esc(g.def) + '</p></div>';
      }).join("");
      qs("#glossEmpty").style.display = items.length ? "none" : "block";
    }
    qs("#glossSearch").addEventListener("input", draw);
    qsa("#glossCats button").forEach(function (b) {
      b.addEventListener("click", function () {
        qsa("#glossCats button").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        activeCat = b.dataset.cat;
        draw();
      });
    });
    if (glossaryPreset) {
      qs("#glossSearch").value = glossaryPreset;
      glossaryPreset = "";
    }
    draw();
  }

  /* ---------------- Templates ---------------- */
  function renderTemplates(view) {
    var tl = localizedTemplates();
    view.innerHTML =
      '<section class="mod-hero"><div class="ghost" aria-hidden="true">T</div><div class="eyebrow">Ресурсы · шаблоны</div><h1>Шаблоны, которые фиксируют решения</h1><p class="mod-lead">Шесть артефактов: контракт метрики, бриф эксперимента, QA, model card, аудит deliverability и бриф lifecycle-программы. Копируйте и адаптируйте.</p></section>' +
      '<div id="tmplList">' + tl.map(function (t, i) {
        return '<details class="tmpl"' + (i === 0 ? " open" : "") + '><summary><span class="tm-n">0' + (i + 1) + '</span><span class="tm-t">' + esc(t.title) + '</span><span class="tm-h">' + esc(t.hint) + '</span></summary>' +
          '<div class="tm-body"><button class="copy-btn" data-copy="' + i + '">Копировать</button><pre><code>' + esc(t.body) + '</code></pre></div></details>';
      }).join("") + '</div>' +
      '<div class="foot"><span>Шаблоны — отправная точка, а не замена юридической и data-проверке.</span><span><a href="#/glossary" data-link>Глоссарий</a></span></div>';

    qsa("[data-copy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var body = tl[+b.dataset.copy].body;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(body).then(function () { toast("Скопировано"); }).catch(function () { fallbackCopy(body); });
        } else fallbackCopy(body);
      });
    });
    function fallbackCopy(text) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("Скопировано"); } catch (e) { toast("Не удалось скопировать"); }
      ta.remove();
    }
  }

  /* ---------------- Search (full content) ---------------- */
  function fold(s) { return String(s).toLowerCase().replace(/ё/g, "е"); }
  function queryTokens(q) { return fold(q).split(/\s+/).filter(Boolean); }
  function hasAll(hay, toks) {
    for (var i = 0; i < toks.length; i++) if (hay.indexOf(toks[i]) < 0) return false;
    return true;
  }

  function nodeText(node) {
    var out = "";
    (function walk(n) {
      if (n.nodeType === 3) { out += n.nodeValue; return; }
      if (n.nodeType !== 1) return;
      var block = /^(P|DIV|LI|UL|OL|TR|TD|TH|TABLE|THEAD|TBODY|H2|H3|H4|BLOCKQUOTE|BR|SECTION|FIGCAPTION|PRE|DT|DD)$/.test(n.tagName);
      if (block) out += " ";
      for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
      if (block) out += " ";
    })(node);
    return out.replace(/\s+/g, " ").trim();
  }

  var SEARCH_LANG = "";
  function buildSearchIndex() {
    SEARCH_LANG = state.lang;
    SEARCH = MODULES.map(function (baseM) {
      var m = moduleView(baseM).m;
      var tmp = document.createElement("div");
      tmp.innerHTML = m.content;
      var raw = [];
      var cur = null;
      Array.prototype.forEach.call(tmp.childNodes, function (node) {
        if (node.nodeType === 1 && node.tagName === "H2") {
          cur = { anchor: node.id || "", heading: nodeText(node), text: "" };
          raw.push(cur);
        } else if (cur) {
          var t = nodeText(node);
          if (t) cur.text += " " + t;
        }
      });
      var sections = raw.filter(function (s) { return s.anchor && s.heading; }).map(function (s) {
        var text = s.text.trim();
        return { anchor: s.anchor, heading: s.heading, text: text, folded: fold(text), headFolded: fold(s.heading), hay: fold(s.heading + " " + text) };
      });
      var headText = [m.num, m.title, m.short, (m.tags || []).join(" "), m.lead || "", (m.takeaways || []).join(" ")].join(" ");
      return { id: m.id, num: m.num, short: m.short, title: m.title, hay: fold(headText), sections: sections };
    });
  }

  function highlight(text, toks) {
    var safe = esc(text);
    var pat = toks.map(function (t) {
      return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/е/g, "[её]");
    }).join("|");
    if (!pat) return safe;
    try { return safe.replace(new RegExp("(" + pat + ")", "gi"), "<mark>$1</mark>"); }
    catch (e) { return safe; }
  }

  function snippet(s, toks) {
    var pos = -1;
    for (var i = 0; i < toks.length; i++) {
      var p = s.folded.indexOf(toks[i]);
      if (p >= 0 && (pos < 0 || p < pos)) pos = p;
    }
    if (pos < 0) pos = 0;
    var start = Math.max(0, pos - 45);
    var end = Math.min(s.text.length, pos + 115);
    if (start > 0) { var sp = s.text.indexOf(" ", start); if (sp >= 0 && sp < pos) start = sp + 1; }
    if (end < s.text.length) { var sp2 = s.text.lastIndexOf(" ", end); if (sp2 > pos) end = sp2; }
    var raw = (start > 0 ? "…" : "") + s.text.slice(start, end) + (end < s.text.length ? "…" : "");
    return highlight(raw, toks);
  }

  function searchAll(q) {
    var toks = queryTokens(q);
    var out = { mods: [], secs: [], gloss: [] };
    if (!toks.length) return out;
    SEARCH.forEach(function (m) {
      if (hasAll(m.hay, toks)) out.mods.push(m);
      m.sections.forEach(function (s) {
        if (hasAll(s.hay, toks)) out.secs.push({ m: m, s: s, headHit: hasAll(s.headFolded, toks) });
      });
    });
    localizedGlossary().forEach(function (g) {
      if (hasAll(fold((g.term || "") + " " + (g.def || "")), toks)) out.gloss.push(g);
    });
    out.secs.sort(function (a, b) { return (b.headHit ? 1 : 0) - (a.headHit ? 1 : 0); });
    return out;
  }

  function openGlossaryTerm(term) {
    glossaryPreset = term;
    var input = qs("#navSearch");
    if (input) { input.value = ""; input.dispatchEvent(new Event("input")); }
    if (location.hash === "#/glossary") render(); else location.hash = "#/glossary";
  }

  function drawSearch() {
    var input = qs("#navSearch");
    var box = qs("#searchResults");
    var navBody = qs("#navBody");
    if (!input || !box || !navBody) return;
    var q = input.value.trim();
    if (!q) {
      box.hidden = true;
      box.innerHTML = "";
      navBody.hidden = false;
      return;
    }
    navBody.hidden = true;
    box.hidden = false;
    var toks = queryTokens(q);
    var r = searchAll(q);
    var maxMods = 6, maxSecs = 12, maxGloss = 4;
    if (!r.mods.length && !r.secs.length && !r.gloss.length) {
      box.innerHTML = '<p class="sres-empty">Ничего не найдено по запросу «' + esc(q) + '». Попробуйте «holdout», «NCR», «WhatsApp» или «скидка».</p>';
      localize(box);
      return;
    }
    var html = "";
    if (r.mods.length) {
      html += '<div class="sres-group">Модули · ' + r.mods.length + '</div>' + r.mods.slice(0, maxMods).map(function (m) {
        return '<a class="sres-item" href="#/module/' + m.id + '" data-link data-sres>' +
          '<span class="sres-meta">' + m.num + ' · ' + esc(m.short) + '</span>' +
          '<span class="sres-title">' + highlight(m.title, toks) + '</span></a>';
      }).join("");
    }
    if (r.secs.length) {
      html += '<div class="sres-group">Разделы · ' + r.secs.length + '</div>' + r.secs.slice(0, maxSecs).map(function (x) {
        return '<a class="sres-item" href="#/module/' + x.m.id + '/' + encodeURIComponent(x.s.anchor) + '" data-link data-sres>' +
          '<span class="sres-meta">' + x.m.num + ' · ' + esc(x.m.short) + '</span>' +
          '<span class="sres-title">' + highlight(x.s.heading, toks) + '</span>' +
          (x.s.text ? '<p class="sres-snip">' + snippet(x.s, toks) + '</p>' : '') + '</a>';
      }).join("") + (r.secs.length > maxSecs ? '<p class="sres-more">Ещё ' + (r.secs.length - maxSecs) + ' — уточните запрос</p>' : "");
    }
    if (r.gloss.length) {
      html += '<div class="sres-group">Глоссарий · ' + r.gloss.length + '</div>' + r.gloss.slice(0, maxGloss).map(function (g) {
        return '<button type="button" class="sres-item sres-gloss" data-link data-gloss="' + esc(g.term) + '">' +
          '<span class="sres-title">' + highlight(g.term, toks) + '</span>' +
          (g.def ? '<p class="sres-snip">' + snippet({ text: g.def, folded: fold(g.def) }, toks) + '</p>' : '') + '</button>';
      }).join("");
    }
    box.innerHTML = html;
    localize(box);
  }

  /* ---------------- Global events ---------------- */
  function applyVersionLabels() {
    qsa("[data-app-version]").forEach(function (el) { el.textContent = VERSION_SIDE; });
  }

  function init() {
    buildNav();
    buildSearchIndex();
    validateExamLinks();
    applyVersionLabels();
    updateProgressUI();

    document.addEventListener("click", function (e) {
      var link = e.target.closest ? e.target.closest("[data-link]") : null;
      if (link) {
        var href = link.getAttribute("href");
        if (href && href === location.hash) {
          e.preventDefault();
          render();
        }
        document.getElementById("app").classList.remove("nav-open");
        qs("#menuBtn").setAttribute("aria-expanded", "false");
      }
    });

    window.addEventListener("hashchange", render);

    qs("#menuBtn").addEventListener("click", function () {
      var app = document.getElementById("app");
      var open = app.classList.toggle("nav-open");
      qs("#menuBtn").setAttribute("aria-expanded", open ? "true" : "false");
    });
    qs("#overlay").addEventListener("click", function () {
      document.getElementById("app").classList.remove("nav-open");
      qs("#menuBtn").setAttribute("aria-expanded", "false");
    });
    qs("#printBtn").addEventListener("click", function () { window.print(); });
    var langBtnInit = qs("#langBtn");
    if (langBtnInit) {
      langBtnInit.addEventListener("click", function () {
        state.lang = state.lang === "en" ? "ru" : "en";
        save();
        render();
      });
    }

    var skip = qs(".skip-link");
    if (skip) {
      skip.addEventListener("click", function (e) {
        e.preventDefault();
        var mainView = qs("#view");
        if (mainView) {
          mainView.focus();
          scrollToTop();
        }
      });
    }

    var search = qs("#navSearch");
    var sres = qs("#searchResults");
    if (search) {
      search.addEventListener("input", drawSearch);
      search.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          search.value = "";
          drawSearch();
          search.blur();
        } else if (e.key === "Enter") {
          var first = qs("#searchResults [data-sres], #searchResults [data-gloss]");
          if (!first) return;
          e.preventDefault();
          if (first.hasAttribute("data-gloss")) openGlossaryTerm(first.getAttribute("data-gloss"));
          else first.click();
        }
      });
    }
    if (sres) {
      sres.addEventListener("click", function (e) {
        var g = e.target.closest ? e.target.closest("[data-gloss]") : null;
        if (g) { openGlossaryTerm(g.getAttribute("data-gloss")); return; }
        var item = e.target.closest ? e.target.closest("[data-sres]") : null;
        if (item && search) { search.value = ""; drawSearch(); }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        document.getElementById("app").classList.remove("nav-open");
        qs("#menuBtn").setAttribute("aria-expanded", "false");
      }
    });

    if (!location.hash) location.hash = "#/overview";
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
