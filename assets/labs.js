/* Interactive labs — vanilla JS, no dependencies */
(function () {
  "use strict";

  var F = window.fmt;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function shell(host, ico, kicker, title, desc, body) {
    host.innerHTML =
      '<div class="lab">' +
        '<div class="lab-head">' +
          '<div class="lab-ico">' + ico + '</div>' +
          '<div><div class="k">' + kicker + '</div><h3>' + title + '</h3><p>' + desc + '</p></div>' +
        '</div>' +
        '<div class="lab-body">' + body + '</div>' +
      '</div>';
  }

  function range(id, label, min, max, step, value, display) {
    return '<div class="field">' +
      '<label for="' + id + '">' + label + '<b id="' + id + '-v">' + display + '</b></label>' +
      '<input id="' + id + '" type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + value + '">' +
    '</div>';
  }

  /* =========================================================
     1. UNIT ECONOMICS
     ========================================================= */
  function unitEconomics(host) {
    shell(host, "01", T("Лаборатория · unit economics"), T("Соберите экономику когорты"),
      T("Меняйте удержание, ARPU и CAC — смотрите, как меняются LTV, payback и форма кривой."),
      '<div class="lab-grid wide">' +
        '<div class="controls">' +
          range("ue-n", T("Размер когорты"), 1000, 100000, 1000, 10000, "10 000") +
          range("ue-ret", T("Удержание в месяц"), 70, 99, 0.5, 90, "90%") +
          range("ue-exp", T("Рост ARPU в месяц"), 0, 5, 0.1, 1, "+1,0%") +
          range("ue-arpu", T("ARPU, месяц 0"), 5, 200, 1, 30, "$30") +
          range("ue-margin", "Gross margin", 20, 95, 1, 70, "70%") +
          range("ue-cac", "CAC", 10, 500, 5, 60, "$60") +
          range("ue-disc", T("Ставка дисконтирования"), 0, 3, 0.1, 1, "1,0%") +
          T('<p class="lab-note">LTV считается как дисконтированная contribution margin на одного клиента из стартовой когорты. Payback — месяц, когда накопленная contribution покрывает CAC.</p>') +
        '</div>' +
        '<div>' +
          '<div class="results" id="ue-results"></div>' +
          '<div class="tabs" id="ue-tabs">' +
            T('<button class="on" data-tab="ret">Удержание</button>') +
            '<button data-tab="rev">Contribution</button>' +
          '</div>' +
          T('<div class="tab-panel on" id="ue-panel-ret"><div class="viz" id="ue-chart-ret"></div><div class="chart-caption">Остаток когорты по месяцам. Площадь — для акцента на скорости оттока.</div></div>') +
          T('<div class="tab-panel" id="ue-panel-rev"><div class="viz" id="ue-chart-rev"></div><div class="chart-caption">Месячная contribution margin когорты после маржи и дисконтирования.</div></div>') +
        '</div>' +
      '</div>');

    var ids = ["ue-n", "ue-ret", "ue-exp", "ue-arpu", "ue-margin", "ue-cac", "ue-disc"];
    var H = 24;

    function values() {
      return {
        n: +qs("#ue-n", host).value,
        ret: +qs("#ue-ret", host).value / 100,
        exp: +qs("#ue-exp", host).value / 100,
        arpu: +qs("#ue-arpu", host).value,
        margin: +qs("#ue-margin", host).value / 100,
        cac: +qs("#ue-cac", host).value,
        disc: +qs("#ue-disc", host).value / 100
      };
    }

    function calc(v) {
      var customers = [], revenue = [], contribution = [];
      var cum = 0, payback = null;
      for (var m = 0; m <= H; m++) {
        var c = v.n * Math.pow(v.ret, m);
        var arpu = v.arpu * Math.pow(1 + v.exp, m);
        var rev = c * arpu;
        var con = rev * v.margin / Math.pow(1 + v.disc, m);
        customers.push(c);
        revenue.push(rev);
        contribution.push(con);
        cum += con;
        if (payback === null && cum >= v.cac * v.n) payback = m;
      }
      var ltv = contribution.reduce(function (a, b) { return a + b; }, 0) / v.n;
      return {
        customers: customers, revenue: revenue, contribution: contribution,
        ltv: ltv, payback: payback,
        ltvCac: v.cac ? ltv / v.cac : 0,
        m12ret: customers[12] / v.n,
        m12rev: revenue[12],
        m12con: contribution[12],
        revRet12: revenue[12] / revenue[0]
      };
    }

    function updateLabels(v) {
      qs("#ue-n-v", host).textContent = F.num(v.n);
      qs("#ue-ret-v", host).textContent = F.pct(v.ret * 100, 1);
      qs("#ue-exp-v", host).textContent = (v.exp >= 0 ? "+" : "") + F.pct(v.exp * 100, 1);
      qs("#ue-arpu-v", host).textContent = F.money(v.arpu);
      qs("#ue-margin-v", host).textContent = F.pct(v.margin * 100, 0);
      qs("#ue-cac-v", host).textContent = F.money(v.cac);
      qs("#ue-disc-v", host).textContent = F.pct(v.disc * 100, 1);
    }

    function render() {
      var v = values();
      updateLabels(v);
      var r = calc(v);
      var pay = r.payback === null ? T("&gt; 24 мес.") : r.payback + T(" мес.");
      var cards = [
        ["LTV", F.money(r.ltv, 1), "contribution, discounted"],
        ["LTV / CAC", r.ltvCac.toFixed(2) + "×", r.ltvCac >= 3 ? T("здоровый запас") : r.ltvCac >= 1.5 ? T("умеренный") : T("риск")],
        ["Payback", pay, T("возврат CAC")],
        ["Retention M12", F.pct(r.m12ret * 100, 1), T("от стартовой когорты")],
        ["Revenue M12", F.money(r.m12rev), T("месячная выручка")],
        ["Cohort revenue retention", F.pct(r.revRet12 * 100, 1), T("M12 к выручке M0")]
      ];
      qs("#ue-results", host).innerHTML = cards.map(function (c, i) {
        var cls = i === 1 ? (r.ltvCac >= 3 ? " good" : r.ltvCac < 1.5 ? " bad" : "") : "";
        return '<div class="result' + cls + '"><div class="k">' + c[0] + '</div><div class="v">' + c[1] + '</div><div class="m">' + c[2] + '</div></div>';
      }).join("");

      var labels = r.customers.map(function (_, i) { return "M" + i; });
      window.Charts.line(qs("#ue-chart-ret", host), {
        labels: labels,
        series: [{ name: T("Остаток когорты"), values: r.customers, color: "#0B6B53", area: true }],
        yFormat: function (x) { return F.short(x); },
        tipFormat: function (x) { return F.num(x, 0) + T(" чел."); },
        height: 240,
        xEvery: 3
      });
      window.Charts.line(qs("#ue-chart-rev", host), {
        labels: labels,
        series: [{ name: "Contribution", values: r.contribution, color: "#C34F3B", area: true }],
        yFormat: function (x) { return "$" + F.short(x); },
        tipFormat: function (x) { return F.money(x); },
        height: 240,
        xEvery: 3
      });
    }

    ids.forEach(function (id) {
      qs("#" + id, host).addEventListener("input", render);
    });
    qsa("#ue-tabs button", host).forEach(function (b) {
      b.addEventListener("click", function () {
        qsa("#ue-tabs button", host).forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        qsa(".tab-panel", host).forEach(function (p) { p.classList.remove("on"); });
        qs("#ue-panel-" + b.dataset.tab, host).classList.add("on");
      });
    });
    render();
  }

  /* =========================================================
     2. LIFECYCLE CANVAS
     ========================================================= */
  function lifecycle(host) {
    var stages = [
      { id: "new", t: "New", s: T("первый контакт"), goal: T("Довести до первого результата, а не до покупки любой ценой."), trigger: T("Регистрация / первый лид / старт триала."), offer: T("Быстрый win, onboarding-чек-лист, помощь человеком."), channel: "Email + in-app + push", metric: "Activation rate, time-to-first-value", guard: T("Не перегружать шагами; не продавать до ценности.") },
      { id: "active", t: "Activated", s: T("есть первый результат"), goal: T("Сформировать привычку и второй результат."), trigger: T("Ключевое действие выполнено 1–2 раза."), offer: T("Серия, план, напоминание, социальное доказательство."), channel: "Email + push + in-app", metric: T("D7/D30 retention, 2-я покупка"), guard: T("Частота; не подменять продукт коммуникацией.") },
      { id: "habit", t: "Habit", s: T("регулярное использование"), goal: T("Удержать и расширить ценность."), trigger: T("Регулярная активность / повторная покупка."), offer: T("Апгрейд, bundle, annual plan, cross-sell."), channel: "Email + in-app + WhatsApp", metric: "NRR, ARPU, expansion", guard: T("Не делать upsell до подтверждённой ценности.") },
      { id: "risk", t: "At-risk", s: T("сигнал снижения"), goal: T("Предотвратить уход, поняв причину."), trigger: T("Падение активности / конец периода / тикет."), offer: T("Pause, downgrade, human assist, релевантная помощь."), channel: "Email + push + call", metric: "Renewal, saved revenue", guard: T("Не спамить; не давать скидку без причины.") },
      { id: "churn", t: "Churned", s: T("нет оплаты/активности"), goal: T("Понять причину и вернуть, если есть fit."), trigger: T("Истечение периода / отмена."), offer: T("Reactivation, новый старт, изменённые условия."), channel: "Email + WhatsApp + SMS", metric: "Return rate, reactivation ROI", guard: T("Не возвращать любой ценой; consent.") },
      { id: "win", t: "Win-back", s: T("ушедший, но reachable"), goal: T("Вернуть с релевантным оффером или отпустить."), trigger: T("Окно после churn / сигнал изменения."), offer: T("Причина ухода + новый сценарий; скидка — последний рычаг."), channel: "Email + WhatsApp + paid retargeting", metric: "Return rate, 90-day retained contribution", guard: T("Sunset после N попыток; не обучать ждать промо.") }
    ];
    shell(host, "02", T("Лаборатория · lifecycle"), T("Соберите сценарий по стадии"),
      T("Выберите стадию — получите цель, триггер, оффер, канал, метрику и ограничение."),
      '<div class="life-grid" id="life-grid">' + stages.map(function (s, i) {
        return '<button class="life-step' + (i === 0 ? " on" : "") + '" data-stage="' + s.id + '"><div class="n">0' + (i + 1) + '</div><div class="t">' + s.t + '</div><div class="s">' + s.s + '</div></button>';
      }).join("") + '</div>' +
      '<div class="life-detail" id="life-detail"></div>');

    function show(id) {
      var s = stages.filter(function (x) { return x.id === id; })[0] || stages[0];
      qsa(".life-step", host).forEach(function (b) { b.classList.toggle("on", b.dataset.stage === id); });
      qs("#life-detail", host).innerHTML =
        '<h4>' + s.t + ' — ' + s.s + '</h4>' +
        T('<p><b>Цель:</b> ') + s.goal + '</p>' +
        '<div class="kv">' +
          T('<div>Триггер<b>') + s.trigger + '</b></div>' +
          T('<div>Оффер<b>') + s.offer + '</b></div>' +
          T('<div>Канал<b>') + s.channel + '</b></div>' +
          T('<div>Метрика<b>') + s.metric + '</b></div>' +
          T('<div>Ограничение<b>') + s.guard + '</b></div>' +
        '</div>';
    }
    qsa(".life-step", host).forEach(function (b) {
      b.addEventListener("click", function () { show(b.dataset.stage); });
    });
    show("new");
  }

  /* =========================================================
     3. STACK
     ========================================================= */
  function stack(host) {
    var layers = [
      { t: "Sources", s: "web / app / backend", what: T("События, транзакции, профили, обращения в поддержку, офлайн-данные."), fail: T("Событие не отправлено или отправлено с другим смыслом."), diag: T("Сверка объёма с продуктовой аналитикой; схема и владелец источника.") },
      { t: "Ingestion", s: "SDK / API / batch", what: T("Приём, валидация, идемпотентность, dead-letter, задержка."), fail: T("Потеря 2–5% событий; дубли; поздние данные."), diag: "Event volume, lag, DLQ, schema errors." },
      { t: "Identity", s: "merge / unmerge", what: T("Связывание cookie, email, phone, user_id; B2B-иерархия."), fail: T("Дубли, один клиент — несколько профилей."), diag: T("Match rate, доля профилей с >1 id, unmerge-аудит.") },
      { t: "Profile", s: "customer 360", what: T("Атрибуты, consent, подписки, скоры, история."), fail: T("Устаревшие поля; consent расходится с каналом."), diag: "Freshness, completeness, consent mismatch." },
      { t: "Decisioning", s: "segments / NBA", what: T("Eligibility, приоритет, частота, выбор действия/оффера."), fail: T("Конфликт кампаний; модель обходит правила."), diag: "Arbitration log, pressure budget, rule violations." },
      { t: "Orchestration", s: "journeys / triggers", what: T("Триггеры, ожидания, ветвления, stop rules, fallback."), fail: T("Джорни не останавливается после покупки."), diag: "Journey state, duplicate touches, stop-rule audit." },
      { t: "Channels", s: "email / push / WA / SMS", what: T("Доставка, шаблоны, политика, провайдеры."), fail: T("Блокировка домена/номера; шаблон отклонён."), diag: "Deliverability, quality rating, bounce/complaint." },
      { t: "Measurement", s: "exposure / holdout", what: T("Exposure, конверсии, варианты, инкрементальность."), fail: T("Нет связи exposure и outcome; SRM."), diag: "Join rate, SRM, holdout integrity." },
      { t: "Governance", s: "schema / PII / QA", what: T("Контракты, доступ, retention, аудит, инциденты."), fail: T("PII в логах; удаление не доходит до вендоров."), diag: "Access review, deletion SLA, audit trail." }
    ];
    shell(host, "03", T("Лаборатория · архитектура"), T("Найдите слабое звено"),
      T("Кликните по слою: что он делает, как ломается и что мониторить."),
      '<div class="stack" id="stack-grid">' + layers.map(function (l, i) {
        return '<button class="stack-layer' + (i === 2 ? " on" : "") + '" data-layer="' + i + '"><div class="n">0' + (i + 1) + '</div><div class="t">' + l.t + '</div><div class="s">' + l.s + '</div></button>';
      }).join("") + '</div><div class="stack-detail" id="stack-detail"></div>');
    function show(i) {
      var l = layers[i];
      qsa(".stack-layer", host).forEach(function (b) { b.classList.toggle("on", +b.dataset.layer === i); });
      qs("#stack-detail", host).innerHTML =
        '<h4>' + l.t + ' <span style="font-weight:400;color:var(--muted);font-size:11px">/ ' + l.s + '</span></h4>' +
        '<p>' + l.what + '</p>' +
        T('<p style="margin-top:6px"><b>Как ломается:</b> ') + l.fail + '</p>' +
        T('<div class="diag"><b>Мониторить:</b> ') + l.diag + '</div>';
    }
    qsa(".stack-layer", host).forEach(function (b) {
      b.addEventListener("click", function () { show(+b.dataset.layer); });
    });
    show(2);
  }

  /* =========================================================
     STATS HELPERS
     ========================================================= */
  function erf(x) {
    var sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    var a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
    var t = 1 / (1 + p * x);
    var y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return sign * y;
  }
  function normalCdf(z) { return 0.5 * (1 + erf(z / Math.sqrt(2))); }
  function invNorm(p) {
    // Acklam's algorithm
    if (p <= 0) return -Infinity;
    if (p >= 1) return Infinity;
    var a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    var b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
    var c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    var d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
    var plow = 0.02425, phigh = 1 - plow, q, r;
    if (p < plow) {
      q = Math.sqrt(-2 * Math.log(p));
      return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    } else if (p <= phigh) {
      q = p - 0.5; r = q * q;
      return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
    } else {
      q = Math.sqrt(-2 * Math.log(1 - p));
      return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
  }
  function sampleSize(p1, mdeRel, alpha, power) {
    var p2 = p1 * (1 + mdeRel);
    var za = invNorm(1 - alpha / 2);
    var zb = invNorm(power);
    var n = Math.pow(za + zb, 2) * (p1 * (1 - p1) + p2 * (1 - p2)) / Math.pow(p2 - p1, 2);
    return { n: Math.ceil(n), p2: p2 };
  }
  function zTest(cN, cC, tN, tC) {
    var pc = cC / cN, pt = tC / tN;
    var pooled = (cC + tC) / (cN + tN);
    var sePooled = Math.sqrt(pooled * (1 - pooled) * (1 / cN + 1 / tN));
    var z = sePooled ? (pt - pc) / sePooled : 0;
    var p = 2 * (1 - normalCdf(Math.abs(z)));
    var seDiff = Math.sqrt(pc * (1 - pc) / cN + pt * (1 - pt) / tN);
    var diff = pt - pc;
    return {
      pc: pc, pt: pt, diff: diff,
      rel: pc ? diff / pc : 0,
      z: z, p: p,
      ci: [diff - 1.96 * seDiff, diff + 1.96 * seDiff],
      seDiff: seDiff
    };
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function randn(rnd) {
    var u = rnd() || 1e-9, v = rnd() || 1e-9;
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  /* =========================================================
     4. EXPERIMENTS
     ========================================================= */
  function experiments(host) {
    shell(host, "04", T("Лаборатория · эксперименты"), T("Выборка, результат, holdout"),
      T("Три инструмента: расчёт размера выборки, чтение A/B-результата и симуляция holdout."),
      '<div class="tabs" id="exp-tabs">' +
        T('<button class="on" data-tab="size">Размер выборки</button>') +
        T('<button data-tab="result">Результат</button>') +
        '<button data-tab="holdout">Holdout</button>' +
      '</div>' +
      '<div class="tab-panel on" id="exp-size">' +
        '<div class="lab-grid">' +
          '<div class="controls">' +
            range("ex-base", T("Базовая конверсия"), 0.2, 20, 0.1, 3, "3,0%") +
            range("ex-mde", T("Относительный MDE"), 2, 50, 1, 10, "10%") +
            range("ex-alpha", "Alpha", 1, 10, 1, 5, "5%") +
            range("ex-power", "Power", 60, 95, 5, 80, "80%") +
            range("ex-traffic", T("Eligible в месяц"), 10000, 2000000, 10000, 200000, "200 000") +
          '</div>' +
          '<div>' +
            '<div class="results" id="ex-size-results"></div>' +
            '<div class="viz" id="ex-size-chart" style="margin-top:12px"></div>' +
            T('<div class="chart-caption">Чувствительность выборки к MDE. Малый эффект требует непропорционально большой выборки.</div>') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tab-panel" id="exp-result">' +
        '<div class="lab-grid">' +
          '<div class="controls">' +
            '<div class="inline-fields">' +
              T('<div class="field"><label for="ex-cn">Контроль, пользователи</label><input id="ex-cn" type="number" value="24000" min="100"></div>') +
              T('<div class="field"><label for="ex-cc">Контроль, конверсии</label><input id="ex-cc" type="number" value="720" min="0"></div>') +
              T('<div class="field"><label for="ex-tn">Treatment, пользователи</label><input id="ex-tn" type="number" value="24200" min="100"></div>') +
              T('<div class="field"><label for="ex-tc">Treatment, конверсии</label><input id="ex-tc" type="number" value="822" min="0"></div>') +
            '</div>' +
            T('<p class="lab-note">Двухвыборочный z-тест для пропорций; 95% CI для абсолютной разницы. Для малых выборок лучше точный тест.</p>') +
          '</div>' +
          '<div>' +
            '<div class="results" id="ex-result-results"></div>' +
            '<div class="viz" id="ex-result-chart" style="margin-top:12px"></div>' +
            T('<div class="chart-caption">Сравнение конверсий. Значимость — не то же самое, что экономическая ценность.</div>') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tab-panel" id="exp-holdout">' +
        '<div class="lab-grid">' +
          '<div class="controls">' +
            range("ex-hn", T("Eligible, всего"), 10000, 1000000, 10000, 200000, "200 000") +
            range("ex-hbase", T("Базовая конверсия"), 0.5, 10, 0.1, 2, "2,0%") +
            range("ex-hlift", T("Истинный относительный lift"), 0, 40, 1, 15, "15%") +
            range("ex-hhold", T("Размер holdout"), 2, 30, 1, 10, "10%") +
            T('<p class="lab-note">300 симуляций. Распределение измеренного lift; красная линия — истина. Маленький holdout экономит охват, но делает оценку шумной.</p>') +
          '</div>' +
          '<div>' +
            '<div class="results" id="ex-hold-results"></div>' +
            '<div class="viz" id="ex-hold-chart" style="margin-top:12px"></div>' +
            T('<div class="chart-caption">Ширина распределения — неопределённость. Сравнивайте не только среднее, но и CI.</div>') +
          '</div>' +
        '</div>' +
      '</div>');

    qsa("#exp-tabs button", host).forEach(function (b) {
      b.addEventListener("click", function () {
        qsa("#exp-tabs button", host).forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        qsa(".tab-panel", host).forEach(function (p) { p.classList.remove("on"); });
        qs("#exp-" + b.dataset.tab, host).classList.add("on");
        if (b.dataset.tab === "size") sizeRender();
        if (b.dataset.tab === "result") resultRender();
        if (b.dataset.tab === "holdout") holdoutRender();
      });
    });

    /* sample size */
    function sizeRender() {
      var base = +qs("#ex-base", host).value / 100;
      var mde = +qs("#ex-mde", host).value / 100;
      var alpha = +qs("#ex-alpha", host).value / 100;
      var power = +qs("#ex-power", host).value / 100;
      var traffic = +qs("#ex-traffic", host).value;
      qs("#ex-base-v", host).textContent = F.pct(base * 100, 1);
      qs("#ex-mde-v", host).textContent = F.pct(mde * 100, 0);
      qs("#ex-alpha-v", host).textContent = F.pct(alpha * 100, 0);
      qs("#ex-power-v", host).textContent = F.pct(power * 100, 0);
      qs("#ex-traffic-v", host).textContent = F.num(traffic);
      var r = sampleSize(base, mde, alpha, power);
      var total = r.n * 2;
      var days = traffic ? (total / traffic) * 30 : 0;
      var perDay = traffic / 30;
      var cards = [
        [T("На вариант"), F.num(r.n), T("участников")],
        [T("Всего"), F.num(total), T("при 50/50")],
        [T("Длительность"), days < 1 ? T("&lt; 1 дня") : Math.ceil(days) + T(" дн."), T("при текущем трафике")],
        [T("Ожидаемая конверсия B"), F.pct(r.p2 * 100, 2), T("при MDE")],
        [T("Участников в день"), F.num(perDay), "eligible / 30"],
        [T("Минимум конверсий"), F.num(Math.ceil(r.n * base)), T("на вариант")]
      ];
      qs("#ex-size-results", host).innerHTML = cards.map(function (c) {
        return '<div class="result"><div class="k">' + c[0] + '</div><div class="v">' + c[1] + '</div><div class="m">' + c[2] + '</div></div>';
      }).join("");
      var mdes = [5, 10, 15, 20, 25, 30];
      var vals = mdes.map(function (m) { return sampleSize(base, m / 100, alpha, power).n; });
      window.Charts.bars(qs("#ex-size-chart", host), {
        horizontal: true,
        labelWidth: 92,
        data: mdes.map(function (m, i) {
          return { label: "MDE " + m + "%", value: vals[i], color: m === Math.round(mde * 100) ? "#0B6B53" : "#9CC9BA" };
        }),
        valueFormat: function (v) { return F.num(v); }
      });
    }

    /* result */
    function resultRender() {
      var cN = Math.max(1, +qs("#ex-cn", host).value);
      var cC = clamp(+qs("#ex-cc", host).value, 0, cN);
      var tN = Math.max(1, +qs("#ex-tn", host).value);
      var tC = clamp(+qs("#ex-tc", host).value, 0, tN);
      var r = zTest(cN, cC, tN, tC);
      var sig = r.p < 0.05;
      var decision = sig && r.ci[0] > 0 ? T("Значимый рост") : sig && r.ci[1] < 0 ? T("Значимое падение") : T("Недостаточно доказательств");
      var cards = [
        [T("Контроль"), F.pct(r.pc * 100, 2), F.num(cC) + " / " + F.num(cN)],
        ["Treatment", F.pct(r.pt * 100, 2), F.num(tC) + " / " + F.num(tN)],
        [T("Относительный lift"), (r.rel >= 0 ? "+" : "") + F.pct(r.rel * 100, 1), T("к контролю")],
        ["p-value", r.p < 0.001 ? "&lt; 0,001" : r.p.toFixed(3).replace(".", ","), sig ? "&lt; 0,05" : "&ge; 0,05"],
        [T("95% CI разницы"), "[" + (r.ci[0] * 100).toFixed(2).replace(".", ",") + "; " + (r.ci[1] * 100).toFixed(2).replace(".", ",") + T("] п.п."), T("абсолютная")],
        [T("Решение"), decision, sig ? T("статистически") : T("недостаточно")]
      ];
      qs("#ex-result-results", host).innerHTML = cards.map(function (c, i) {
        var cls = i === 2 ? (r.rel > 0 ? " good" : " bad") : i === 5 ? (sig && r.ci[0] > 0 ? " good" : sig && r.ci[1] < 0 ? " bad" : "") : "";
        return '<div class="result' + cls + '"><div class="k">' + c[0] + '</div><div class="v">' + c[1] + '</div><div class="m">' + c[2] + '</div></div>';
      }).join("");
      window.Charts.bars(qs("#ex-result-chart", host), {
        data: [
          { label: T("Контроль"), value: r.pc * 100, color: "#9AA198" },
          { label: "Treatment", value: r.pt * 100, color: "#0B6B53" }
        ],
        valueFormat: function (v) { return F.pct(v, 2); },
        showValues: true,
        max: Math.max(r.pc, r.pt) * 100 * 1.35 || 1
      });
    }

    /* holdout */
    function holdoutRender() {
      var N = +qs("#ex-hn", host).value;
      var base = +qs("#ex-hbase", host).value / 100;
      var lift = +qs("#ex-hlift", host).value / 100;
      var hold = +qs("#ex-hhold", host).value / 100;
      qs("#ex-hn-v", host).textContent = F.num(N);
      qs("#ex-hbase-v", host).textContent = F.pct(base * 100, 1);
      qs("#ex-hlift-v", host).textContent = F.pct(lift * 100, 0);
      qs("#ex-hhold-v", host).textContent = F.pct(hold * 100, 0);
      var rnd = mulberry32(42);
      var sims = 300;
      var vals = [], cover = 0, positiveSig = 0, widths = [];
      var nC = Math.max(50, Math.round(N * hold));
      var nT = Math.max(50, N - nC);
      var pC = base, pT = base * (1 + lift);
      var trueDiff = pT - pC;
      for (var s = 0; s < sims; s++) {
        var cC = Math.round(nC * pC + Math.sqrt(nC * pC * (1 - pC)) * randn(rnd));
        var cT = Math.round(nT * pT + Math.sqrt(nT * pT * (1 - pT)) * randn(rnd));
        cC = clamp(cC, 0, nC); cT = clamp(cT, 0, nT);
        var z = zTest(nC, cC, nT, cT);
        vals.push(z.rel * 100);
        widths.push((z.ci[1] - z.ci[0]) * 100);
        if (z.ci[0] <= trueDiff && z.ci[1] >= trueDiff) cover++;
        if (z.p < 0.05 && z.rel > 0) positiveSig++;
      }
      var mean = vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
      var sd = Math.sqrt(vals.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / vals.length);
      var avgW = widths.reduce(function (a, b) { return a + b; }, 0) / widths.length;
      var cards = [
        [T("Средний измеренный lift"), F.pct(mean, 1), T("истина ") + F.pct(lift * 100, 0)],
        [T("Стандартное отклонение"), F.pct(sd, 1), T("шум оценки")],
        [T("Средняя ширина 95% CI"), F.pct(avgW, 1), T("п.п.")],
        [T("Покрытие CI"), F.pct((cover / sims) * 100, 0), T("должно быть ~95%")],
        [T("Мощность (p &lt; 0,05)"), F.pct((positiveSig / sims) * 100, 0), T("рост обнаружен")],
        ["Holdout", F.num(nC), T("контроль")]
      ];
      qs("#ex-hold-results", host).innerHTML = cards.map(function (c, i) {
        var cls = i === 3 ? (cover / sims > 0.9 ? " good" : " bad") : i === 4 ? (positiveSig / sims > 0.7 ? " good" : " bad") : "";
        return '<div class="result' + cls + '"><div class="k">' + c[0] + '</div><div class="v">' + c[1] + '</div><div class="m">' + c[2] + '</div></div>';
      }).join("");
      window.Charts.histogram(qs("#ex-hold-chart", host), {
        values: vals,
        bins: 18,
        trueValue: lift * 100,
        trueLabel: T("истина"),
        min: Math.min.apply(null, vals),
        max: Math.max.apply(null, vals),
        height: 230
      });
    }

    qsa("input", host).forEach(function (inp) {
      inp.addEventListener("input", function () {
        if (inp.closest("#exp-size")) sizeRender();
        else if (inp.closest("#exp-result")) resultRender();
        else if (inp.closest("#exp-holdout")) holdoutRender();
      });
    });
    sizeRender();
    resultRender();
    holdoutRender();
  }

  /* =========================================================
     5. COHORTS
     ========================================================= */
  function cohorts(host) {
    shell(host, "05", T("Лаборатория · когорты"), T("Прочитайте треугольник"),
      T("Меняйте кривую удержания и смотрите, как выглядит матрица. Кликните по ячейке для расшифровки."),
      '<div class="lab-grid">' +
        '<div class="controls">' +
          range("co-ret", T("Удержание M1"), 55, 95, 1, 82, "82%") +
          range("co-shape", T("Форма кривой"), 0.6, 1.2, 0.05, 0.9, "0,90") +
          range("co-arpu", "ARPU", 5, 200, 1, 30, "$30") +
          T('<div class="field"><label>Показатель</label><div class="seg" id="co-mode"><button class="on" data-mode="ret">Retention</button><button data-mode="rev">Revenue</button></div></div>') +
          T('<p class="lab-note">8 когорт по 1 000 клиентов. Последние когорты «моложе» — у них меньше наблюдений. Это цензурирование, а не пропуск данных.</p>') +
        '</div>' +
        '<div>' +
          '<div class="results" id="co-results" style="margin-bottom:10px"></div>' +
          '<div class="table-wrap" style="margin:0"><table id="co-table" style="min-width:520px"></table></div>' +
          '<div class="rfm-detail" id="co-detail" style="margin-top:10px"></div>' +
        '</div>' +
      '</div>');

    var C = 8, M = 8, N0 = 1000;
    var mode = "ret";
    var data = [];
    var selected = { c: 0, m: 0 };

    function build() {
      var base = +qs("#co-ret", host).value / 100;
      var shape = +qs("#co-shape", host).value;
      var arpu = +qs("#co-arpu", host).value;
      qs("#co-ret-v", host).textContent = F.pct(base * 100, 0);
      qs("#co-shape-v", host).textContent = shape.toFixed(2).replace(".", ",");
      qs("#co-arpu-v", host).textContent = F.money(arpu);
      data = [];
      for (var c = 0; c < C; c++) {
        var row = [];
        var mult = 1 + (c - 3.5) * 0.012;
        for (var m = 0; m < M; m++) {
          if (m > (M - 1 - c)) { row.push(null); continue; }
          var r;
          if (m === 0) {
            r = 1;
          } else {
            r = Math.pow(base, Math.pow(m, shape)) * mult;
            r = clamp(r + Math.sin(c * 2.7 + m * 1.3) * 0.006, 0, 1);
          }
          row.push(r);
        }
        data.push(row);
      }
      render();
    }

    function render() {
      var arpu = +qs("#co-arpu", host).value;
      var table = qs("#co-table", host);
      var html = T('<thead><tr><th>Когорта</th>');
      for (var m = 0; m < M; m++) html += '<th class="num">M' + m + '</th>';
      html += '</tr></thead><tbody>';
      for (var c = 0; c < C; c++) {
        html += T('<tr><td><b>К') + (c + 1) + '</b></td>';
        for (var m = 0; m < M; m++) {
          var v = data[c][m];
          if (v === null) {
            html += '<td class="num" style="color:var(--muted)">—</td>';
          } else if (v >= 0) {
            var pct = v * 100;
            var display = mode === "ret" ? F.pct(pct, 0) : F.money(N0 * v * arpu);
            var a = pct <= 55 ? 0.06 + clamp((pct - 20) / 35, 0, 1) * 0.60 : 0.86 + clamp((pct - 55) / 45, 0, 1) * 0.10;
            var color = pct > 55 ? "#fff" : "#10201B";
            html += '<td class="num" data-c="' + c + '" data-m="' + m + T('" data-tip="<b>К') + (c + 1) + ' · M' + m + '</b><br>Retention ' + F.pct(pct, 1) + '<br>Revenue ' + F.money(N0 * v * arpu) + '" style="cursor:pointer;background:rgba(11,107,83,' + a.toFixed(2) + ');color:' + color + ';font-variant-numeric:tabular-nums">' + display + '</td>';
          }
        }
        html += '</tr>';
      }
      html += '</tbody>';
      table.innerHTML = html;

      var m1 = [], m3 = [];
      data.forEach(function (row) { if (row[1] !== null) m1.push(row[1]); if (row[3] !== null) m3.push(row[3]); });
      var avg = function (arr) { return arr.length ? arr.reduce(function (a, b) { return a + b; }, 0) / arr.length : 0; };
      var totalRev = 0;
      data.forEach(function (row) { row.forEach(function (v) { if (v !== null) totalRev += N0 * v * arpu; }); });
      var cards = [
        [T("Средний M1"), F.pct(avg(m1) * 100, 1), T("по доступным когортам")],
        [T("Средний M3"), F.pct(avg(m3) * 100, 1), T("по доступным когортам")],
        [T("Всего revenue"), F.money(totalRev), T("в матрице")],
        [T("Когорт"), C, T("наблюдений")]
      ];
      qs("#co-results", host).innerHTML = cards.map(function (c) {
        return '<div class="result"><div class="k">' + c[0] + '</div><div class="v">' + c[1] + '</div><div class="m">' + c[2] + '</div></div>';
      }).join("");

      function showCell(c, m) {
        selected = { c: c, m: m };
        var v = data[c][m];
        if (v === null) return;
        qs("#co-detail", host).innerHTML = T('<div class="k">Когорта ') + (c + 1) + T(' · месяц ') + m + '</div><h4>' +
          (mode === "ret" ? F.pct(v * 100, 1) + T(" удержания") : F.money(N0 * v * arpu) + T(" выручки")) + '</h4>' +
          T('<p>Осталось ') + F.num(N0 * v, 0) + T(' клиентов из 1 000. ') +
          (m === 0 ? T("M0 — база когорты, 100%.") : T("Сравните эту ячейку по горизонтали (возраст) и по диагонали (календарь).")) + '</p>';
      }

      qsa("td[data-c]", host).forEach(function (td) {
        td.addEventListener("click", function () {
          showCell(+td.dataset.c, +td.dataset.m);
        });
      });
      if (data[selected.c] && data[selected.c][selected.m] !== null) showCell(selected.c, selected.m);
      else showCell(0, 0);
    }

    qsa("#co-mode button", host).forEach(function (b) {
      b.addEventListener("click", function () {
        qsa("#co-mode button", host).forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        mode = b.dataset.mode;
        render();
      });
    });
    qsa("#co-ret,#co-shape,#co-arpu", host).forEach(function (inp) {
      inp.addEventListener("input", build);
    });
    build();
  }

  /* =========================================================
     6. RFM
     ========================================================= */
  function rfm(host) {
    var segs = {
      "Champions": { color: "#0B6B53", action: "Reward & advocacy", offer: "Early access, referral bonus, community", channel: "Email + in-app", risk: T("Не давать скидку — обесценивает.") },
      "Loyal": { color: "#2E9E7E", action: "Expand", offer: "Bundle, annual plan, cross-sell", channel: "Email + in-app", risk: T("Не перегружать upsell.") },
      "Potential": { color: "#7CC9B3", action: "Develop", offer: "Education, second purchase, plan comparison", channel: "Email + push", risk: T("Слишком ранний upsell.") },
      "New": { color: "#D9F26B", action: "Activate", offer: "First value, onboarding, quick win", channel: "Email + in-app", risk: T("Не продавать до ценности.") },
      "Need attention": { color: "#E8C97A", action: "Re-engage", offer: "Survey, relevant content, human check-in", channel: "Email + push", risk: T("Не спамить.") },
      "At risk": { color: "#E09A7E", action: "Retain", offer: "Pause, downgrade, human assist", channel: "Email + call", risk: T("Скидка без причины ухода.") },
      "Can't lose": { color: "#B0452F", action: "Save", offer: "Dedicated support, pause, custom terms", channel: "Human + email", risk: T("Высокая цена ошибки.") },
      "Hibernating": { color: "#B9B2A2", action: "Low-cost reactivation", offer: "Content, new feature, one last nudge", channel: "Email", risk: T("Sunset после N попыток.") },
      "Lost": { color: "#8E8A80", action: "Suppress / sunset", offer: T("Ничего или редкий nurture"), channel: "—", risk: T("Не тратить бюджет.") }
    };
    var matrix = [
      ["New", "New", "Potential", "Loyal", "Champions"],
      ["New", "New", "Potential", "Loyal", "Champions"],
      ["Hibernating", "Need attention", "Potential", "Loyal", "Can't lose"],
      ["Lost", "At risk", "At risk", "At risk", "Can't lose"],
      ["Lost", "Lost", "Hibernating", "At risk", "Can't lose"]
    ];
    var weights = [
      [2, 3, 5, 7, 9],
      [4, 6, 8, 10, 8],
      [6, 8, 10, 9, 5],
      [10, 9, 7, 5, 3],
      [12, 9, 6, 3, 2]
    ];
    var totalW = 0;
    weights.forEach(function (row) { row.forEach(function (w) { totalW += w; }); });
    var counts = weights.map(function (row) { return row.map(function (w) { return Math.round((w / totalW) * 100000); }); });
    var revWeights = weights.map(function (row, ri) {
      return row.map(function (w, ci) { return w * (20 + Math.pow(ci + 1, 2) * 28 + (5 - ri) * 12); });
    });
    var totalRevW = 0;
    revWeights.forEach(function (row) { row.forEach(function (w) { totalRevW += w; }); });

    shell(host, "06", T("Лаборатория · сегментация"), T("RFM: 25 клеток, 9 решений"),
      T("Кликните по клетке: размер, доля выручки, действие, оффер, канал и риск."),
      '<div class="rfm-wrap">' +
        T('<div><div class="rfm-grid" id="rfm-grid"></div><p class="lab-note">R — recency (сверху свежие), FM — среднее frequency/monetary (слева низкое, справа высокое). Сетка — эвристика, не причинная модель.</p></div>') +
        '<div class="rfm-detail" id="rfm-detail"></div>' +
      '</div>');

    var html = '<div class="rfm-axis"></div>';
    for (var f = 1; f <= 5; f++) html += '<div class="rfm-axis">FM ' + f + '</div>';
    for (var r = 0; r < 5; r++) {
      html += '<div class="rfm-axis">R' + (5 - r) + '</div>';
      for (var f2 = 0; f2 < 5; f2++) {
        var seg = matrix[r][f2];
        var count = counts[r][f2];
        var share = count / 100000 * 100;
        var revShare = revWeights[r][f2] / totalRevW * 100;
        var bg = segs[seg].color;
        var darkText = seg !== "Champions" && seg !== "Can't lose";
        html += '<button class="rfm-cell" data-r="' + (5 - r) + '" data-fm="' + (f2 + 1) + '" data-seg="' + seg + '" style="background:' + bg + ';color:' + (darkText ? "#10201B" : "#fff") + '" data-tip="<b>' + seg + '</b><br>' + F.num(count) + T(' клиентов · ') + F.pct(share, 1) + T('<br>Выручка: ') + F.pct(revShare, 1) + '">' +
          '<span class="rn">' + seg + '</span><span class="rv">' + F.pct(share, 0) + '</span></button>';
      }
    }
    qs("#rfm-grid", host).innerHTML = html;

    function show(r, fm) {
      var row = 5 - r, col = fm - 1;
      var seg = matrix[row][col];
      var info = segs[seg];
      var count = counts[row][col];
      var share = count / 100000 * 100;
      var revShare = revWeights[row][col] / totalRevW * 100;
      qsa(".rfm-cell", host).forEach(function (b) {
        b.classList.toggle("on", +b.dataset.r === r && +b.dataset.fm === fm);
      });
      qs("#rfm-detail", host).innerHTML =
        '<div class="k">R' + r + ' · FM' + fm + '</div><h4>' + seg + '</h4>' +
        '<p>' + info.action + ': ' + info.offer + '</p>' +
        '<div class="kv">' +
          T('<div>Клиентов<b>') + F.num(count) + '</b></div>' +
          T('<div>Доля базы<b>') + F.pct(share, 1) + '</b></div>' +
          T('<div>Доля выручки<b>') + F.pct(revShare, 1) + '</b></div>' +
          T('<div>Канал<b>') + info.channel + '</b></div>' +
        '</div>' +
        T('<p style="margin-top:8px;color:var(--coral)"><b>Риск:</b> ') + info.risk + '</p>';
    }
    qsa(".rfm-cell", host).forEach(function (b) {
      b.addEventListener("click", function () { show(+b.dataset.r, +b.dataset.fm); });
    });
    show(5, 5);
  }

  /* =========================================================
     7. CHANNELS
     ========================================================= */
  function channels(host) {
    var data = [
      { name: "Email", reach: 5, cost: 5, speed: 2, rich: 5, consent: 4, risk: 4, role: T("Масштаб, lifecycle, сложные сценарии") },
      { name: "Mobile push", reach: 4, cost: 5, speed: 5, rich: 3, consent: 2, risk: 3, role: T("Immediacy, возврат в приложение") },
      { name: "Web push", reach: 3, cost: 5, speed: 4, rich: 2, consent: 2, risk: 3, role: T("Возврат на сайт, дешёвый re-engage") },
      { name: "WhatsApp", reach: 3, cost: 2, speed: 5, rich: 4, consent: 2, risk: 2, role: T("Высокий отклик, сервис, high-value") },
      { name: "SMS", reach: 5, cost: 2, speed: 5, rich: 1, consent: 3, risk: 3, role: T("Критичное, универсальное, fallback") },
      { name: "In-app", reach: 3, cost: 5, speed: 4, rich: 4, consent: 5, risk: 5, role: T("Контекст, onboarding, adoption") },
      { name: "Pop-up", reach: 4, cost: 4, speed: 4, rich: 4, consent: 3, risk: 2, role: T("Захват намерения, lead capture") }
    ];
    shell(host, "07", T("Лаборатория · каналы"), T("Соберите свой channel mix"),
      T("Задайте веса критериев — рейтинг пересчитается. Это фреймворк приоритизации, а не прогноз."),
      '<div class="lab-grid wide">' +
        '<div class="controls">' +
          range("ch-reach", T("Охват"), 0, 5, 1, 4, "4") +
          range("ch-cost", T("Экономичность"), 0, 5, 1, 3, "3") +
          range("ch-speed", T("Скорость"), 0, 5, 1, 3, "3") +
          range("ch-rich", "Richness", 0, 5, 1, 3, "3") +
          range("ch-consent", T("Простота consent"), 0, 5, 1, 2, "2") +
          range("ch-risk", T("Безопасность"), 0, 5, 1, 3, "3") +
          T('<p class="lab-note">Веса 0–5. Оценки каналов 1–5 — экспертные, не универсальные. Для своего рынка замените их на свои.</p>') +
        '</div>' +
        '<div>' +
          '<div class="results" id="ch-results" style="margin-bottom:10px"></div>' +
          '<div class="viz" id="ch-chart"></div>' +
          '<div class="table-wrap" style="margin-top:12px"><table id="ch-table" style="min-width:620px"></table></div>' +
          T('<p class="lab-note">Профиль: охват · экономичность · скорость · richness · простота consent · безопасность. Оценки 1–5.</p>') +
        '</div>' +
      '</div>');

    function render() {
      var w = {
        reach: +qs("#ch-reach", host).value,
        cost: +qs("#ch-cost", host).value,
        speed: +qs("#ch-speed", host).value,
        rich: +qs("#ch-rich", host).value,
        consent: +qs("#ch-consent", host).value,
        risk: +qs("#ch-risk", host).value
      };
      qs("#ch-reach-v", host).textContent = w.reach;
      qs("#ch-cost-v", host).textContent = w.cost;
      qs("#ch-speed-v", host).textContent = w.speed;
      qs("#ch-rich-v", host).textContent = w.rich;
      qs("#ch-consent-v", host).textContent = w.consent;
      qs("#ch-risk-v", host).textContent = w.risk;
      var sum = w.reach + w.cost + w.speed + w.rich + w.consent + w.risk || 1;
      var scored = data.map(function (d) {
        var s = (d.reach * w.reach + d.cost * w.cost + d.speed * w.speed + d.rich * w.rich + d.consent * w.consent + d.risk * w.risk) / sum / 5 * 100;
        return Object.assign({}, d, { score: s });
      }).sort(function (a, b) { return b.score - a.score; });
      var top = scored.slice(0, 3);
      qs("#ch-results", host).innerHTML =
        T('<div class="result" style="grid-column:span 2"><div class="k">Ядро стека</div><div class="v" style="font-size:15px;white-space:normal">') + top.map(function (d) { return d.name; }).join(" + ") + T('</div><div class="m">по вашим весам</div></div>') +
        T('<div class="result"><div class="k">Лидер</div><div class="v">') + scored[0].name + '</div><div class="m">' + F.pct(scored[0].score, 0) + ' score</div></div>' +
        T('<div class="result"><div class="k">Нижний приоритет</div><div class="v">') + scored[scored.length - 1].name + T('</div><div class="m">при ваших весах</div></div>');
      window.Charts.bars(qs("#ch-chart", host), {
        horizontal: true,
        labelWidth: 92,
        data: scored.map(function (d) {
          return { label: d.name, value: d.score, color: d.name === top[0].name ? "#0B6B53" : "#9CC9BA" };
        }),
        valueFormat: function (v) { return Math.round(v) + "/100"; },
        max: 100
      });
      var table = qs("#ch-table", host);
      table.style.minWidth = "0";
      table.innerHTML = T('<thead><tr><th>Канал</th><th title="Охват · Цена · Скорость · Richness · Consent · Риск">Профиль</th><th class="num">Score</th><th>Роль</th></tr></thead><tbody>') +
        scored.map(function (d) {
          return '<tr><td><b>' + d.name + '</b></td><td><span class="tag">' + d.reach + '·' + d.cost + '·' + d.speed + '·' + d.rich + '·' + d.consent + '·' + d.risk + '</span></td><td class="num"><b>' + Math.round(d.score) + '</b></td><td>' + d.role + '</td></tr>';
        }).join("") + '</tbody>';
    }
    qsa("input[type=range]", host).forEach(function (x) { x.addEventListener("input", render); });
    render();
  }

  /* =========================================================
     8. EMAIL ANATOMY
     ========================================================= */
  function emailAnatomy(host) {
    var notes = [
      { t: T("Отправитель и preheader"), d: T("Sender name — понятный бренд, не no-reply. Preheader продолжает обещание темы, а не дублирует её.") },
      { t: T("Header и логотип"), d: T("Компактно. В dark mode проверьте контраст и прозрачность PNG; логотип не должен исчезать.") },
      { t: T("Hero-визуал"), d: T("Один акцент. Смысл не должен зависеть от картинки: при images-off остаётся текст и alt.") },
      { t: T("Заголовок"), d: T("Конкретный результат или задача. Без кликбейта и игры слов, которая ломает доверие.") },
      { t: "Primary CTA", d: T("Один, контрастный, с глаголом и результатом. Tap target — минимум 44 px.") },
      { t: "Footer", d: T("Отписка, preference center, legal и адрес. Не прячьте выход — это риск жалоб и регуляторики.") }
    ];
    shell(host, "08", T("Лаборатория · дизайн"), T("Разберите письмо по слоям"),
      T("Кликайте по маркерам и переключайте режимы. Хороший дизайн выживает в dark mode и без картинок."),
      '<div class="email-lab">' +
        '<div class="email-stage">' +
          '<div class="email-toolbar">' +
            '<button class="btn btn-line btn-sm" data-toggle="dark">Dark mode</button>' +
            '<button class="btn btn-line btn-sm" data-toggle="images">Images off</button>' +
          '</div>' +
          '<div class="email-preview" id="emailPreview">' +
            '<div class="em-top"><span>Northstar · 09:41</span><span>Inbox</span></div>' +
            '<div class="em-brand"><span class="em-logo">N</span><b>NORTHSTAR</b></div>' +
            T('<div class="em-hero"><span>Ваш прогресс за месяц</span></div>') +
            '<div class="em-body">' +
              T('<div class="em-kicker">Ежемесячный итог</div>') +
              T('<div class="em-h">7 из 10 целей закрыты</div>') +
              T('<div class="em-p">Вы близко к результату. Осталось три шага — и следующий займёт 12 минут.</div>') +
              T('<a class="em-btn">Забрать следующий шаг</a>') +
              T('<div class="em-note">Вы получаете это письмо, потому что включили ежемесячные итоги. Отписаться или изменить частоту — в настройках.</div>') +
            '</div>' +
            '<button class="hotspot" data-note="0" style="top:7px;left:12px">1</button>' +
            '<button class="hotspot" data-note="1" style="top:38px;right:12px">2</button>' +
            '<button class="hotspot" data-note="2" style="top:92px;left:50%;transform:translateX(-50%)">3</button>' +
            '<button class="hotspot" data-note="3" style="top:170px;left:12px">4</button>' +
            '<button class="hotspot" data-note="4" style="top:224px;left:12px">5</button>' +
            '<button class="hotspot" data-note="5" style="bottom:9px;right:12px">6</button>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div class="email-notes" id="emailNotes">' + notes.map(function (n, i) {
            return '<button class="email-note-item' + (i === 0 ? " on" : "") + '" data-note="' + i + '"><span class="hn">0' + (i + 1) + '</span><span><b>' + n.t + '.</b> ' + n.d + '</span></button>';
          }).join("") + '</div>' +
          '<div class="email-readout" id="emailReadout"></div>' +
        '</div>' +
      '</div>');

    function show(i) {
      qsa(".hotspot", host).forEach(function (h) { h.classList.toggle("on", +h.dataset.note === i); });
      qsa(".email-note-item", host).forEach(function (n) { n.classList.toggle("on", +n.dataset.note === i); });
      qs("#emailReadout", host).innerHTML = '<b>' + notes[i].t + '.</b> ' + notes[i].d;
    }

    function positionHotspots() {
      var preview = qs("#emailPreview", host);
      if (!preview) return;
      var p = preview.getBoundingClientRect();
      var targets = [".em-top", ".em-brand", ".em-hero", ".em-h", ".em-btn", ".em-note"];
      qsa(".hotspot", host).forEach(function (h, i) {
        var t = qs(targets[i], host);
        if (!t) return;
        var r = t.getBoundingClientRect();
        var size = 19;
        // Annotation rail on the right edge of the email card — never covers copy.
        var x = p.width - 10;
        var y = r.top - p.top + r.height / 2 - size / 2;
        h.style.left = Math.max(2, x) + "px";
        h.style.top = Math.max(2, y) + "px";
        h.style.right = "auto";
        h.style.bottom = "auto";
        h.style.transform = "none";
      });
    }

    qsa(".hotspot,.email-note-item", host).forEach(function (b) {
      b.addEventListener("click", function () { show(+b.dataset.note); });
    });
    qsa("[data-toggle]", host).forEach(function (b) {
      b.addEventListener("click", function () {
        var prev = qs("#emailPreview", host);
        if (b.dataset.toggle === "dark") {
          prev.classList.toggle("dark");
          b.classList.toggle("btn-dark");
        } else {
          prev.classList.toggle("images-off");
          b.classList.toggle("btn-dark");
        }
        requestAnimationFrame(positionHotspots);
      });
    });
    window.addEventListener("resize", positionHotspots);
    show(0);
    requestAnimationFrame(positionHotspots);
  }

  /* =========================================================
     9. OFFER SCORECARD
     ========================================================= */
  function offer(host) {
    shell(host, "09", T("Лаборатория · оффер"), T("Оцените силу оффера"),
      T("Семь критериев, радиар и рекомендации. Ниже — калькулятор точки безубыточности скидки."),
      '<div class="lab-grid">' +
        '<div class="controls">' +
          range("of-rel", T("Релевантность сегменту"), 1, 10, 1, 7, "7") +
          range("of-clar", T("Ясность обещания"), 1, 10, 1, 8, "8") +
          range("of-val", T("Воспринимаемая ценность"), 1, 10, 1, 7, "7") +
          range("of-proof", T("Доказательство"), 1, 10, 1, 6, "6") +
          range("of-urg", T("Срочность (реальная)"), 1, 10, 1, 4, "4") +
          range("of-risk", T("Снятие риска"), 1, 10, 1, 6, "6") +
          range("of-fric", T("Лёгкость (10 = нет трения)"), 1, 10, 1, 7, "7") +
        '</div>' +
        '<div>' +
          '<div class="lab-grid" style="grid-template-columns:1fr 1fr;gap:14px">' +
            '<div><div class="results" id="of-results"></div><div id="of-recs" style="margin-top:10px;font-size:11px;line-height:1.5;color:var(--ink-2)"></div></div>' +
            '<div class="viz" id="of-radar"></div>' +
          '</div>' +
          '<div class="hr" style="margin:16px 0"></div>' +
          '<div class="inline-fields">' +
            T('<div class="field"><label for="of-margin">Маржа до скидки, %</label><input id="of-margin" type="number" value="70" min="1" max="99"></div>') +
            T('<div class="field"><label for="of-discount">Скидка, %</label><input id="of-discount" type="number" value="10" min="0" max="90"></div>') +
          '</div>' +
          '<div class="result" id="of-breakeven" style="margin-top:10px"></div>' +
          T('<p class="lab-note">Если требуемый рост конверсии выше реалистичного — скидка не окупается, даже если кампания выглядит успешной.</p>') +
        '</div>' +
      '</div>');

    function render() {
      var keys = ["of-rel", "of-clar", "of-val", "of-proof", "of-urg", "of-risk", "of-fric"];
      var labels = [T("Релевантность"), T("Ясность"), T("Ценность"), T("Доказательство"), T("Срочность"), T("Снятие риска"), T("Лёгкость")];
      var vals = keys.map(function (k) { var el = qs("#" + k, host); qs("#" + k + "-v", host).textContent = el.value; return +el.value; });
      var weights = [0.2, 0.2, 0.2, 0.15, 0.1, 0.1, 0.05];
      var score = vals.reduce(function (a, v, i) { return a + v * weights[i]; }, 0) * 10;
      var label = score >= 90 ? T("Очень сильный") : score >= 75 ? T("Сильный") : score >= 55 ? T("Средний") : T("Слабый");
      qs("#of-results", host).innerHTML =
        '<div class="result ' + (score >= 75 ? "good" : score < 55 ? "bad" : "") + '"><div class="k">Offer score</div><div class="v">' + Math.round(score) + '/100</div><div class="m">' + label + '</div></div>' +
        T('<div class="result"><div class="k">Слабое звено</div><div class="v" style="font-size:14px;white-space:normal">') + labels[vals.indexOf(Math.min.apply(null, vals))] + T('</div><div class="m">минимальный критерий</div></div>');
      var recs = [];
      if (vals[0] < 6) recs.push(T("Проверьте stage-offer fit: оффер не соответствует стадии."));
      if (vals[1] < 6) recs.push(T("Сократите обещание до одного результата и одного действия."));
      if (vals[2] < 6) recs.push(T("Усильте ценность: результат, скорость, доказательство — не только цена."));
      if (vals[3] < 6) recs.push(T("Добавьте доказательство: цифра, кейс, отзыв, гарантия."));
      if (vals[4] < 5) recs.push(T("Не добавляйте ложную срочность; используйте реальный дедлайн или не используйте вовсе."));
      if (vals[5] < 6) recs.push(T("Снимите риск: возврат, пауза, отмена, прозрачные условия."));
      if (vals[6] < 6) recs.push(T("Уберите шаги: предзаполнение, one-click, меньше полей."));
      if (!recs.length) recs.push(T("Оффер сбалансирован. Следующий шаг — тест одного элемента и guardrails."));
      qs("#of-recs", host).innerHTML = recs.slice(0, 3).map(function (r) { return "• " + r; }).join("<br>");
      window.Charts.radar(qs("#of-radar", host), {
        axes: [T("Релевантность"), T("Ясность"), T("Ценность"), T("Доказательство"), T("Срочность"), T("Риск"), T("Лёгкость")],
        series: [{ name: T("Оффер"), values: vals, color: "#0B6B53" }],
        max: 10
      });

      var margin = +qs("#of-margin", host).value / 100;
      var disc = +qs("#of-discount", host).value / 100;
      var be = qs("#of-breakeven", host);
      if (disc >= margin) {
        be.className = "result bad";
        be.innerHTML = T('<div class="k">Точка безубыточности</div><div class="v" style="font-size:15px">Скидка ≥ маржи</div><div class="m">contribution отрицательная</div>');
      } else {
        var req = margin / (margin - disc) - 1;
        be.className = "result " + (req > 0.3 ? "bad" : "");
        be.innerHTML = T('<div class="k">Требуемый рост конверсии</div><div class="v">+') + F.pct(req * 100, 1) + T('</div><div class="m">чтобы сохранить contribution</div>');
      }
    }
    qsa("input", host).forEach(function (x) { x.addEventListener("input", render); });
    render();
  }

  /* =========================================================
     10. NBA / NBO
     ========================================================= */
  function nba(host) {
    shell(host, "10", T("Лаборатория · decisioning"), T("Соберите NBA и NBO"),
      T("Задайте профиль клиента — эвристика выберет действие, оффер и покажет expected value альтернатив."),
      '<div class="nba-grid">' +
        '<div class="nba-left">' +
          T('<div class="field"><label for="nb-stage">Стадия</label><select id="nb-stage"><option value="new">New</option><option value="active">Active</option><option value="risk" selected>At-risk</option><option value="churned">Churned</option><option value="lapsed">Lapsed</option></select></div>') +
          range("nb-risk", "Churn risk", 0, 100, 1, 68, "68") +
          range("nb-prop", T("Propensity к покупке"), 0, 100, 1, 35, "35") +
          range("nb-margin", T("Маржа с заказа"), 20, 500, 10, 120, "$120") +
          range("nb-ltv", "LTV contribution", 200, 6000, 100, 1400, "$1 400") +
          range("nb-fatigue", "Fatigue", 0, 100, 1, 30, "30") +
          '<div class="field"><label>Consent</label><label class="check"><input type="checkbox" id="nb-email" checked> Email</label><label class="check"><input type="checkbox" id="nb-push" checked> Push</label><label class="check"><input type="checkbox" id="nb-wa"> WhatsApp</label></div>' +
        '</div>' +
        '<div>' +
          '<div id="nb-action"></div>' +
          '<div class="table-wrap" style="margin-top:10px"><table class="cand-table" id="nb-table"></table></div>' +
          T('<p class="lab-note">Это прозрачная эвристика для обучения логике, а не обученная модель. В продакшене P(success) должна быть инкрементальной и откалиброванной.</p>') +
        '</div>' +
      '</div>');

    var stageMap = { new: "New", active: "Active", risk: "At-risk", churned: "Churned", lapsed: "Lapsed" };
    var offers = {
      onboard: T("Onboarding-чек-лист + быстрый первый результат"),
      nurture: T("Кейс / контент под барьер"),
      retain: T("Pause plan или human assist; скидка — только при подтверждённой цене"),
      winback: T("Новый старт с изменёнными условиями; скидка — последний рычаг"),
      upsell: T("Annual plan / bundle с расчётом выгоды"),
      crosssell: T("Комплементарный продукт под задачу"),
      suppress: "—"
    };

    function compute() {
      var stage = qs("#nb-stage", host).value;
      var risk = +qs("#nb-risk", host).value / 100;
      var prop = +qs("#nb-prop", host).value / 100;
      var margin = +qs("#nb-margin", host).value;
      var ltv = +qs("#nb-ltv", host).value;
      var fatigue = +qs("#nb-fatigue", host).value / 100;
      var consents = ["nb-email", "nb-push", "nb-wa"].filter(function (id) { return qs("#" + id, host).checked; });
      var consentCount = consents.length;

      qs("#nb-risk-v", host).textContent = Math.round(risk * 100);
      qs("#nb-prop-v", host).textContent = Math.round(prop * 100);
      qs("#nb-margin-v", host).textContent = F.money(margin);
      qs("#nb-ltv-v", host).textContent = F.money(ltv);
      qs("#nb-fatigue-v", host).textContent = Math.round(fatigue * 100);

      var fatiguePenalty = fatigue * 18;
      var consentFactor = consentCount ? 1 : 0;
      var acts = [
        { id: "suppress", name: T("Не беспокоить"), p: 0, value: 0, cost: 0, pen: 0, note: T("Нет положительного EV или высокий риск.") },
        { id: "onboard", name: "Onboarding", p: (stage === "new" ? 0.32 : 0.06) * consentFactor, value: margin * 1.2, cost: 3, pen: 2, note: T("Первый результат важнее продажи.") },
        { id: "nurture", name: T("Nurture / контент"), p: (0.07 + prop * 0.08) * consentFactor, value: margin * 0.8, cost: 2, pen: 2, note: T("Низкое давление, долгий горизонт.") },
        { id: "retain", name: T("Удержание"), p: risk * 0.38 * consentFactor, value: ltv * 0.45, cost: ltv * 0.10, pen: 3, note: T("Спасаем ценность, но тратим инцентив.") },
        { id: "winback", name: "Win-back", p: (stage === "churned" || stage === "lapsed" ? risk * 0.28 : 0.02) * consentFactor, value: ltv * 0.30, cost: ltv * 0.12, pen: 4, note: T("Работает только при причине, которую можно снять.") },
        { id: "upsell", name: "Upsell", p: prop * 0.35 * consentFactor, value: margin * 1.5, cost: margin * 0.12, pen: 3, note: T("Только при подтверждённой ценности.") },
        { id: "crosssell", name: "Cross-sell", p: prop * 0.22 * consentFactor, value: margin * 0.9, cost: margin * 0.08, pen: 2, note: T("Комплементарный продукт, не случайный.") }
      ];
      acts.forEach(function (a) {
        a.ev = a.p * a.value - a.cost - a.pen * (1 + fatigue);
      });
      // stage constraints
      if (stage === "new") {
        acts.forEach(function (a) { if (a.id === "retain" || a.id === "winback") a.constraint = T("не для New"); });
      }
      if (stage === "churned") {
        acts.forEach(function (a) { if (a.id === "upsell" || a.id === "onboard") a.constraint = T("не для Churned"); });
      }
      if (!consentCount) {
        acts.forEach(function (a) { if (a.id !== "suppress") a.constraint = T("нет consent"); });
      }
      acts.forEach(function (a) {
        if (a.constraint) a.ev = -Infinity;
      });
      acts.sort(function (a, b) { return b.ev - a.ev; });
      var best = acts[0];
      if (!isFinite(best.ev) || best.ev <= 0) best = acts.filter(function (a) { return a.id === "suppress"; })[0];
      return { acts: acts, best: best, stage: stage, consentCount: consentCount, risk: risk, prop: prop, fatigue: fatigue, margin: margin, ltv: ltv };
    }

    function render() {
      var r = compute();
      var best = r.best;
      var offer = offers[best.id] || "—";
      var why = best.note;
      if (r.consentCount === 0) why = T("Нет ни одного consent — единственное допустимое действие: не беспокоить.");
      qs("#nb-action", host).innerHTML =
        '<div class="nba-action">' +
          '<div class="k">Action layer · NBA</div>' +
          '<h4>' + best.name + '</h4>' +
          '<div class="offer"><b>NBO:</b> ' + offer + '</div>' +
          '<div class="why"><b>EV:</b> ' + (isFinite(best.ev) ? F.money(best.ev) : "—") + ' · <b>P(success):</b> ' + F.pct(best.p * 100, 1) + '<br>' + why + '</div>' +
        '</div>';

      var table = qs("#nb-table", host);
      table.innerHTML = T('<thead><tr><th>Действие</th><th class="num">P</th><th class="num">Value</th><th class="num">Cost</th><th class="num">EV</th><th>Ограничение</th></tr></thead><tbody>') +
        r.acts.map(function (a) {
          var ev = isFinite(a.ev) ? F.money(a.ev) : "—";
          return '<tr class="' + (a.id === best.id ? "pick" : "") + '"><td>' + a.name + '</td><td class="num">' + F.pct(a.p * 100, 1) + '</td><td class="num">' + F.money(a.value) + '</td><td class="num">' + F.money(a.cost) + '</td><td class="num">' + ev + '</td><td>' + (a.constraint || "—") + '</td></tr>';
        }).join("") + '</tbody>';
    }
    qsa("input,select", host).forEach(function (x) { x.addEventListener("input", render); x.addEventListener("change", render); });
    render();
  }

  /* =========================================================
     11. CAREER
     ========================================================= */
  function career(host) {
    var roles = [
      { id: "lead", t: "CRM / Lifecycle Lead", mission: T("Отвечает за экономику базы и систему lifecycle-программ."), skills: [T("Unit economics и P&L базы"), T("Эксперименты и holdout"), T("Операционная модель и люди")], plan: [T("Аудит метрик и top-5 потерь"), T("Один holdout-эксперимент с incremental эффектом"), T("Playbook и развитие команды")], proof: T("Рост retained contribution с доказанным вкладом.") },
      { id: "strat", t: "Lifecycle Strategist", mission: T("Проектирует сценарии и офферы по стадиям и сегментам."), skills: [T("JTBD и journey mapping"), "Offer architecture", T("Копирайт и UX")], plan: [T("Карта стадий и барьеров"), T("3 сценария с stage-offer fit"), T("Библиотека офферов и stop rules")], proof: T("Конверсия и удержание в сценариях.") },
      { id: "ds", t: "Marketing Data Scientist", mission: T("Строит модели, uplift и причинное измерение."), skills: ["Python/SQL", "Causal inference", T("Калибровка и Qini")], plan: [T("Аудит данных и leakage"), T("Uplift-модель + Qini"), T("Мониторинг и model card")], proof: T("Incremental lift, а не только AUC.") },
      { id: "arch", t: "MarTech / CRM Architect", mission: T("Проектирует стек, данные и интеграции."), skills: ["CDP/ESP/API", T("Identity и consent"), T("Security и cost")], plan: [T("Карта потоков и SLA"), "Identity merge/unmerge", T("Наблюдаемость и data contracts")], proof: T("Надёжность, latency, стоимость владения.") },
      { id: "exp", t: "Experimentation Lead", mission: T("Строит культуру валидных экспериментов."), skills: [T("Дизайн и power"), T("Sequential и CUPED"), "Guardrails"], plan: [T("Аудит текущих тестов"), T("Шаблон брифа и SRM-чек"), T("Портфель экспериментов")], proof: T("Доля валидных тестов и incremental impact.") },
      { id: "ai", t: "AI Ops / Agent Orchestrator", mission: T("Автоматизирует CRM-операции с контролем риска."), skills: [T("LLM и evals"), "Guardrails", "Observability"], plan: [T("Карта задач для автоматизации"), T("Пилот с human-in-the-loop"), T("Evals и audit log")], proof: T("Скорость + отсутствие инцидентов.") },
      { id: "conv", t: "Conversation Designer", mission: T("Проектирует диалоги в мессенджерах и in-app."), skills: ["UX writing", "Policy WhatsApp", "Branching"], plan: [T("Аудит текущих диалогов"), T("Сценарий с fallback"), T("Метрики resolution/opt-out")], proof: T("Resolution rate и CSAT.") },
      { id: "analytics", t: "CRM Analytics Lead", mission: T("Делает метрики и отчётность управляемыми."), skills: ["Metric contracts", "Cohorts", T("BI и storytelling")], plan: [T("Словарь метрик"), T("Дашборд решений"), T("QA и lineage")], proof: T("Одно число, которому доверяют.") },
      { id: "pm", t: "Retention Product Manager", mission: T("Соединяет продукт и lifecycle для удержания."), skills: ["Product discovery", "Activation", T("Эксперименты")], plan: [T("Карта ага-момента"), T("Onboarding-эксперимент"), "Retention roadmap"], proof: T("Рост activation и retention.") },
      { id: "privacy", t: "Privacy / Consent Ops", mission: T("Обеспечивает consent, suppression и удаление."), skills: ["GDPR/CCPA", "Preference center", T("Аудит")], plan: [T("Карта consent по каналам"), T("Suppression-аудит"), T("Процесс удаления")], proof: T("Ноль нарушений и быстрый DSAR.") }
    ];
    shell(host, "11", T("Лаборатория · карьера"), T("Выберите роль и 90-дневный план"),
      T("Роль, миссия, навыки, первые 90 дней и доказательство работы."),
      '<div class="chips" id="career-chips">' + roles.map(function (r, i) {
        return '<button class="' + (i === 0 ? "on" : "") + '" data-role="' + r.id + '">' + r.t + '</button>';
      }).join("") + '</div>' +
      '<div class="life-detail" id="career-detail" style="margin-top:12px"></div>');

    function show(id) {
      var r = roles.filter(function (x) { return x.id === id; })[0] || roles[0];
      qsa("#career-chips button", host).forEach(function (b) { b.classList.toggle("on", b.dataset.role === id); });
      qs("#career-detail", host).innerHTML =
        '<h4>' + r.t + '</h4><p>' + r.mission + '</p>' +
        '<div class="kv">' +
          T('<div>Навыки<b>') + r.skills.join(" · ") + '</b></div>' +
          T('<div>Доказательство<b>') + r.proof + '</b></div>' +
        '</div>' +
        T('<p style="margin-top:9px"><b>90 дней:</b></p><ol style="margin:4px 0 0 18px;font-size:11px;color:var(--ink-2);line-height:1.55">') +
          r.plan.map(function (p) { return '<li>' + p + '</li>'; }).join("") + '</ol>';
    }
    qsa("#career-chips button", host).forEach(function (b) {
      b.addEventListener("click", function () { show(b.dataset.role); });
    });
    show("lead");
  }


  /* =========================================================
     12. BEHAVIORAL AUDIT
     ========================================================= */
  function behavioralAudit(host) {
    var stages = [
      { id: "awareness", label: "Awareness", prompt: T("Клиент впервые видит ценность. Барьер — непонимание, зачем это ему, и отсутствие доверия. Не начинайте с давления.") },
      { id: "consideration", label: "Consideration", prompt: T("Клиент сравнивает варианты. Барьер — непрозрачная цена, непонятный состав плана, страх обязательства.") },
      { id: "purchase", label: "Purchase", prompt: T("Клиент готов действовать. Барьер — форма, оплата, скрытые условия, предвыбранные допы.") },
      { id: "onboarding", label: "Onboarding", prompt: T("Клиент уже заплатил. Барьер — длинная экскурсия и отсутствие быстрого первого результата.") },
      { id: "habit", label: "Habit", prompt: T("Клиент возвращается. Барьер — нет своевременного prompt, слишком много или слишком мало касаний.") },
      { id: "renewal", label: "Renewal / cancel", prompt: T("Клиент решает, продлевать ли. Барьер — сложная отмена, скрытое автопродление, потеря доверия.") }
    ];
    var items = [
      { id: "f1", type: "friction", label: T("Слишком много шагов или полей"), detail: T("Сократите путь до одного действия; предзаполните известное; уберите необязательные вопросы.") },
      { id: "f2", type: "friction", label: T("Непонятно, что входит и сколько стоит"), detail: T("Покажите состав, цену, период и условия до CTA. Одна цена — один смысл.") },
      { id: "f3", type: "friction", label: T("Нет доказательства или доверия"), detail: T("Добавьте проверяемое proof рядом с точкой сомнения: цифра, кейс, гарантия, отзыв.") },
      { id: "f4", type: "friction", label: T("Техническое трение: ошибка, ожидание, неудобно"), detail: T("Почините оплату, загрузку, deep link и мобильный ввод. Это не «креатив», это база.") },
      { id: "p1", type: "pressure", label: T("Ложная срочность или дефицит"), detail: T("Уберите таймеры, которые перезапускаются. Оставьте только реальный дедлайн с причиной.") },
      { id: "p2", type: "pressure", label: T("Скрытые условия или предвыбранные опции"), detail: T("Сделайте условия видимыми, допы — выключенными по умолчанию, отказ — равноправным.") },
      { id: "p3", type: "pressure", label: T("Сложная отмена или удержание любой ценой"), detail: T("Отмена должна быть простой. Pause и downgrade — альтернатива, а не ловушка.") },
      { id: "p4", type: "pressure", label: T("Слишком частые касания и давление"), detail: T("Введите общий pressure budget и приоритет критичных сообщений.") }
    ];
    var selected = { f1: true, f2: true, p1: false, f3: false, f4: false, p2: false, p3: false, p4: false };
    var stage = "purchase";

    shell(host, "B", T("Лаборатория · поведение"), T("Проведите behavioral-аудит"),
      T("Выберите стадию и отметьте барьеры. Лаборатория покажет friction, давление и риск для доверия."),
      '<div class="audit-stage" id="bh-stages">' + stages.map(function (s) {
        return '<button data-bh-stage="' + s.id + '"' + (s.id === stage ? ' class="on"' : '') + '>' + s.label + '</button>';
      }).join("") + '</div>' +
      '<div class="audit-prompt" id="bh-prompt"></div>' +
      '<div class="audit-cols">' +
        T('<div class="audit-col"><div class="k">Friction — уберите или упростите</div>') +
          items.filter(function (x) { return x.type === "friction"; }).map(function (x) {
            return '<label class="check"><input type="checkbox" data-bh="' + x.id + '"' + (selected[x.id] ? " checked" : "") + '> ' + x.label + '</label>';
          }).join("") + '</div>' +
        T('<div class="audit-col"><div class="k">Pressure — проверьте этику</div>') +
          items.filter(function (x) { return x.type === "pressure"; }).map(function (x) {
            return '<label class="check"><input type="checkbox" data-bh="' + x.id + '"' + (selected[x.id] ? " checked" : "") + '> ' + x.label + '</label>';
          }).join("") + '</div>' +
      '</div>' +
      '<div class="results" id="bh-results" style="margin-top:12px"></div>' +
      '<div class="panel" id="bh-recs" style="margin-top:10px"></div>');

    function findItem(id) { return items.filter(function (x) { return x.id === id; })[0]; }

    function renderPrompt() {
      var s = stages.filter(function (x) { return x.id === stage; })[0];
      qs("#bh-prompt", host).innerHTML = '<b>' + s.label + '.</b> ' + s.prompt;
      qsa("[data-bh-stage]", host).forEach(function (b) { b.classList.toggle("on", b.dataset.bhStage === stage); });
    }

    function render() {
      var f = 0, p = 0;
      items.forEach(function (x) {
        var on = qs('[data-bh="' + x.id + '"]', host).checked;
        selected[x.id] = on;
        if (on && x.type === "friction") f++;
        if (on && x.type === "pressure") p++;
      });
      var friction = Math.round((f / 4) * 100);
      var pressure = Math.round((p / 4) * 100);
      var quality = Math.round(Math.max(0, Math.min(100, 100 - friction * 0.55 - pressure * 0.7)));
      var trust = Math.round(Math.max(0, Math.min(100, pressure * 0.8 + (friction > 50 ? 15 : 0))));
      qs("#bh-results", host).innerHTML =
        '<div class="result ' + (friction > 50 ? "bad" : friction === 0 ? "good" : "") + '"><div class="k">Friction</div><div class="v">' + friction + '/100</div><div class="m">' + f + T(' из 4 барьеров</div></div>') +
        '<div class="result ' + (pressure > 25 ? "bad" : "good") + '"><div class="k">Pressure</div><div class="v">' + pressure + '/100</div><div class="m">' + p + T(' из 4 практик</div></div>') +
        '<div class="result ' + (quality < 50 ? "bad" : "good") + '"><div class="k">Behavioral quality</div><div class="v">' + quality + T('/100</div><div class="m">ясность + доверие</div></div>') +
        '<div class="result ' + (trust > 50 ? "bad" : "good") + '"><div class="k">Trust risk</div><div class="v">' + trust + T('/100</div><div class="m">риск жалоб и оттока</div></div>');

      var recs = items.filter(function (x) { return selected[x.id]; }).slice(0, 3).map(function (x) {
        return '<div style="margin-bottom:6px"><b>' + x.label + ':</b> ' + x.detail + '</div>';
      }).join("");
      if (!recs) recs = T('<p>Барьеры не отмечены. Проверьте стадию по данным: аналитика, интервью, тикеты поддержки.</p>');
      if (p > 0) recs += T('<p style="color:var(--coral);margin-top:8px"><b>Этика:</b> давление без прозрачности и обратимости — это не рост, а перенос проблемы в жалобы, refund и churn.</p>');
      qs("#bh-recs", host).innerHTML = T('<div class="k">Что делать</div>') + recs;
    }

    qsa("[data-bh-stage]", host).forEach(function (b) {
      b.addEventListener("click", function () { stage = b.dataset.bhStage; renderPrompt(); });
    });
    qsa("[data-bh]", host).forEach(function (x) { x.addEventListener("change", render); });
    renderPrompt();
    render();
  }

  /* =========================================================
     13. CRO PRIORITIZATION
     ========================================================= */
  function croPrioritization(host) {
    var ideas = [
      { title: T("Переписать above-the-fold"), note: T("Один outcome + для кого + CTA"), i: 4, c: 4, e: 2 },
      { title: T("Social proof рядом с CTA"), note: T("Отзыв/цифра в точке сомнения"), i: 3, c: 4, e: 1 },
      { title: T("Сократить форму"), note: T("7 полей → 3, prefill"), i: 4, c: 5, e: 2 },
      { title: T("Annual anchor на pricing"), note: T("Показать экономию annual"), i: 4, c: 3, e: 2 },
      { title: "Comparison table", note: T("Снять страх непонятного состава"), i: 3, c: 4, e: 2 },
      { title: T("Упростить отмену"), note: T("Этичный quick win"), i: 3, c: 5, e: 2 },
      { title: T("Новый hook для cold traffic"), note: T("Angle, не микровариация"), i: 5, c: 2, e: 4 },
      { title: T("Перестроить pricing page"), note: "Packaging + proof + FAQ", i: 5, c: 2, e: 5 }
    ];
    shell(host, "C", T("Лаборатория · CRO"), T("Приоритизируйте CRO-гипотезы"),
      T("Меняйте Impact, Confidence и Effort — рейтинг пересчитается. Это фильтр, а не замена эксперименту."),
      '<div class="cro-list" id="cro-list">' + ideas.map(function (d, idx) {
        return '<div class="cro-row" data-cro="' + idx + '">' +
          '<div class="cro-title"><b>' + d.title + '</b><span>' + d.note + '</span></div>' +
          '<div class="cro-inputs">' +
            '<label>I<input type="number" min="1" max="5" value="' + d.i + '" data-k="i"></label>' +
            '<label>C<input type="number" min="1" max="5" value="' + d.c + '" data-k="c"></label>' +
            '<label>E<input type="number" min="1" max="5" value="' + d.e + '" data-k="e"></label>' +
          '</div>' +
          '<div class="cro-score" data-score>—</div>' +
          '<div class="cro-rank" data-rank>—</div>' +
        '</div>';
      }).join("") + '</div>' +
      '<div class="results" id="cro-results" style="margin-top:12px"></div>' +
      '<div class="viz" id="cro-chart" style="margin-top:10px"></div>' +
      T('<p class="lab-note">ICE = Impact × Confidence / Effort. Высокий impact без confidence — это big bet, а не quick win.</p>'));

    function compute() {
      var rows = qsa(".cro-row", host).map(function (row, idx) {
        var i = clamp(+qs('[data-k="i"]', row).value, 1, 5);
        var c = clamp(+qs('[data-k="c"]', row).value, 1, 5);
        var e = clamp(+qs('[data-k="e"]', row).value, 1, 5);
        var score = (i * c) / e;
        return { row: row, idx: idx, title: ideas[idx].title, i: i, c: c, e: e, score: score };
      });
      var sorted = rows.slice().sort(function (a, b) { return b.score - a.score; });
      sorted.forEach(function (r, rank) {
        qs("[data-score]", r.row).textContent = r.score.toFixed(1);
        qs("[data-rank]", r.row).textContent = "#" + (rank + 1);
        r.row.classList.toggle("top", rank === 0);
      });
      var quick = sorted.filter(function (r) { return r.e <= 2 && r !== sorted[0]; })[0] || sorted.filter(function (r) { return r.e <= 2; })[0] || sorted[0];
      var big = sorted.filter(function (r) { return r.i >= 4 && r.e >= 4; })[0];
      qs("#cro-results", host).innerHTML =
        T('<div class="result"><div class="k">Лучший следующий тест</div><div class="v" style="font-size:13px;white-space:normal">') + sorted[0].title + '</div><div class="m">ICE ' + sorted[0].score.toFixed(1) + '</div></div>' +
        '<div class="result"><div class="k">Quick win</div><div class="v" style="font-size:13px;white-space:normal">' + quick.title + '</div><div class="m">effort ' + quick.e + '/5</div></div>' +
        '<div class="result"><div class="k">Big bet</div><div class="v" style="font-size:13px;white-space:normal">' + (big ? big.title : T('Нет явного big bet')) + '</div><div class="m">' + (big ? 'impact ' + big.i + ' · effort ' + big.e : T('ищите идею с impact ≥ 4 и effort ≥ 4')) + '</div></div>' +
        T('<div class="result"><div class="k">Проверить сначала</div><div class="v" style="font-size:13px;white-space:normal">') + sorted[sorted.length - 1].title + '</div><div class="m">ICE ' + sorted[sorted.length - 1].score.toFixed(1) + '</div></div>';
      window.Charts.bars(qs("#cro-chart", host), {
        horizontal: true,
        labelWidth: 180,
        data: sorted.slice(0, 8).map(function (r) {
          return { label: r.title, value: r.score, color: r === sorted[0] ? "#0B6B53" : "#9CC9BA" };
        }),
        valueFormat: function (v) { return v.toFixed(1); },
        max: 25
      });
    }

    qsa("input", host).forEach(function (x) { x.addEventListener("input", compute); });
    compute();
  }

  /* =========================================================
     14. SUBSCRIPTION MONETIZATION
     ========================================================= */
  function monetizationLab(host) {
    shell(host, "M", T("Лаборатория · монетизация"), T("Соберите экономику планов"),
      T("Сравните monthly и annual: cash, 12-месячную выручку, break-even скидки и retention."),
      '<div class="lab-grid">' +
        '<div class="controls">' +
          range("mn-price", "Monthly price", 10, 200, 1, 30, "$30") +
          range("mn-disc", "Annual discount", 0, 40, 1, 20, "20%") +
          range("mn-mix", "Annual mix", 0, 100, 1, 35, "35%") +
          range("mn-churn", "Monthly churn", 1, 15, 0.5, 6, "6%") +
          range("mn-exp", "Monthly expansion", 0, 5, 0.1, 1, "1,0%") +
          range("mn-trial", "Trial → paid", 5, 80, 1, 35, "35%") +
          range("mn-margin", "Gross margin", 30, 95, 1, 75, "75%") +
          range("mn-new", "New customers / month", 100, 10000, 100, 1000, "1 000") +
        '</div>' +
        '<div>' +
          '<div class="results" id="mn-results"></div>' +
          '<div class="viz" id="mn-chart" style="margin-top:12px"></div>' +
          T('<div class="chart-caption">Накопленный cash на одного клиента: annual платит upfront, monthly — по месяцам. Сравнение cash, не признанной выручки.</div>') +
        '</div>' +
      '</div>');

    function calc() {
      var p = +qs("#mn-price", host).value;
      var d = +qs("#mn-disc", host).value / 100;
      var mix = +qs("#mn-mix", host).value / 100;
      var c = +qs("#mn-churn", host).value / 100;
      var ex = +qs("#mn-exp", host).value / 100;
      var trial = +qs("#mn-trial", host).value / 100;
      var margin = +qs("#mn-margin", host).value / 100;
      var newC = +qs("#mn-new", host).value;
      qs("#mn-price-v", host).textContent = F.money(p);
      qs("#mn-disc-v", host).textContent = F.pct(d * 100, 0);
      qs("#mn-mix-v", host).textContent = F.pct(mix * 100, 0);
      qs("#mn-churn-v", host).textContent = F.pct(c * 100, 1);
      qs("#mn-exp-v", host).textContent = F.pct(ex * 100, 1);
      qs("#mn-trial-v", host).textContent = F.pct(trial * 100, 0);
      qs("#mn-margin-v", host).textContent = F.pct(margin * 100, 0);
      qs("#mn-new-v", host).textContent = F.num(newC);

      var annualPrice = 12 * p * (1 - d);
      var monthly = [], monthlyCum = [], annualCum = [];
      var sum = 0;
      for (var m = 0; m < 24; m++) {
        var rev = p * Math.pow(1 - c, m) * Math.pow(1 + ex, m);
        sum += rev;
        monthly.push(rev);
        monthlyCum.push(sum);
        annualCum.push(annualPrice);
      }
      var monthly12 = monthlyCum[11];
      var be = 1 - monthly12 / (12 * p);
      var revRet12 = Math.pow((1 - c) * (1 + ex), 12);
      var blended = mix * annualPrice / 12 + (1 - mix) * p;
      var cohortCash = newC * trial * mix * annualPrice;
      var cards = [
        [T("Annual / мес."), F.money(annualPrice / 12, 1), T("эффективная цена")],
        ["Annual cash", F.money(annualPrice), T("на клиента upfront")],
        ["12m monthly", F.money(monthly12), T("выручка на клиента")],
        ["12m annual", F.money(annualPrice), T("cash на клиента")],
        ["Break-even discount", be <= 0 ? "0%*" : F.pct(be * 100, 1), be <= 0 ? T("monthly выигрывает") : "annual = monthly"],
        ["Revenue retention M12", F.pct(revRet12 * 100, 1), "churn + expansion"],
        ["Blended ARPU", F.money(blended, 1), "monthly equivalent"],
        ["Contribution from new cohort", F.money(cohortCash * margin), T("annual only · после margin")]
      ];
      qs("#mn-results", host).innerHTML = cards.map(function (x, i) {
        return '<div class="result' + (i === 4 && be <= 0 ? " good" : "") + '"><div class="k">' + x[0] + '</div><div class="v">' + x[1] + '</div><div class="m">' + x[2] + '</div></div>';
      }).join("");
      window.Charts.line(qs("#mn-chart", host), {
        labels: monthlyCum.map(function (_, i) { return "M" + i; }),
        series: [
          { name: "Monthly cash", values: monthlyCum, color: "#0B6B53" },
          { name: "Annual cash", values: annualCum, color: "#C34F3B" }
        ],
        yFormat: function (v) { return "$" + F.short(v); },
        tipFormat: function (v) { return F.money(v); },
        height: 250,
        xEvery: 3
      });
    }
    qsa("input", host).forEach(function (x) { x.addEventListener("input", calc); });
    calc();
  }

  /* =========================================================
     15. LEADERSHIP & CAPSTONE
     ========================================================= */
  function leadershipLab(host) {
    var rubrics = [
      T("Проблема и контекст"),
      T("Сегмент и барьер"),
      T("Механика и оффер"),
      T("Экономика и incremental value"),
      T("Измерение и holdout"),
      T("Этика и governance"),
      T("90-дневный план")
    ];
    shell(host, "L", T("Лаборатория · лидерство"), T("Соберите operating model"),
      T("Настройте мандат, команду и зрелость данных. Внизу — рубрика capstone."),
      '<div class="lead-grid">' +
        '<div class="controls">' +
          T('<div class="field"><label for="ld-mandate">Мандат</label><select id="ld-mandate"><option value="retention">Retention</option><option value="revenue">Revenue</option><option value="pnl">Full P&L</option><option value="activation">Activation</option></select></div>') +
          range("ld-team", T("Команда, человек"), 1, 20, 1, 5, "5") +
          T('<div class="field"><label for="ld-data">Зрелость данных</label><select id="ld-data"><option value="low">Низкая</option><option value="mid" selected>Средняя</option><option value="high">Высокая</option></select></div>') +
          T('<div class="field"><label for="ld-scope">Скоуп</label><select id="ld-scope"><option value="single" selected>Один продукт / рынок</option><option value="multi">Несколько рынков</option></select></div>') +
          T('<div class="field"><label for="ld-budget">Бюджет</label><select id="ld-budget"><option value="low">Низкий</option><option value="mid" selected>Средний</option><option value="high">Высокий</option></select></div>') +
          T('<div class="field"><label for="ld-ai">AI-зрелость</label><select id="ld-ai"><option value="low">Низкая</option><option value="mid" selected>Средняя</option><option value="high">Высокая</option></select></div>') +
        '</div>' +
        '<div>' +
          '<div class="lead-summary" id="ld-summary"></div>' +
          '<div class="grid-2" id="ld-blocks" style="margin-top:10px"></div>' +
          '<div class="panel" style="margin-top:10px"><div class="k">Capstone readiness</div><div class="rubric" id="ld-rubric">' +
            rubrics.map(function (r, i) { return '<label class="check"><input type="checkbox" data-rub="' + i + '"' + (i < 4 ? " checked" : "") + '> ' + r + '</label>'; }).join("") +
          '</div><div class="rubric-score" id="ld-score"></div><div class="lab-note" id="ld-feedback"></div></div>' +
        '</div>' +
      '</div>');

    function render() {
      var mandate = qs("#ld-mandate", host).value;
      var team = +qs("#ld-team", host).value;
      var data = qs("#ld-data", host).value;
      var scope = qs("#ld-scope", host).value;
      var budget = qs("#ld-budget", host).value;
      var ai = qs("#ld-ai", host).value;
      qs("#ld-team-v", host).textContent = team;

      var model, modelText;
      if (team <= 3 || budget === "low") {
        model = "Central";
        modelText = T("Небольшая команда и ограниченный бюджет: один центр компетенций, минимальный стек, максимум переиспользования.");
      } else if (scope === "multi" || team >= 8) {
        model = "Hub-and-spoke";
        modelText = T("Центр задаёт данные, инструменты, policy и measurement; споки запускают кампании в своих рынках.");
      } else {
        model = "Embedded + central";
        modelText = T("Средняя команда: CRM-специалисты в продуктах, центральная функция — стандарты, данные и эксперименты.");
      }
      var roles = ["CRM Lead", "Analytics", "Lifecycle Manager", "Designer"];
      if (team >= 5 || data === "high") roles.push("Experimentation / Data Scientist");
      if (scope === "multi") roles.push("Localization / CRM Ops");
      if (ai !== "low") roles.push("AI Ops / Automation");
      if (team <= 3) roles = ["T-shaped CRM generalist", "Analytics", "Lifecycle Manager"];
      var plans = {
        retention: [T("Аудит churn и top-5 причин ухода"), T("Один save-сценарий с holdout"), "Guardrails: refund, discount depth, 60-day churn"],
        revenue: [T("Аудит expansion и pricing"), T("Один upsell/annual тест"), "Guardrails: 30-day churn, margin"],
        pnl: [T("Unit economics и карта P&L базы"), T("Портфель H1/H2/H3"), T("Budget и vendor review")],
        activation: [T("Карта aha-момента"), T("Onboarding-эксперимент"), T("D1/D7 и time-to-value")]
      };
      var risks = [];
      if (data === "low") risks.push(T("Сначала identity и event contract, потом сложная оркестрация."));
      if (budget === "low") risks.push(T("Не распыляйте бюджет: 1–2 программы, остальное — в данные и QA."));
      if (scope === "multi") risks.push(T("Риск фрагментации каналов и бренда; нужен общий pressure budget."));
      if (team <= 3) risks.push(T("Capacity — главное ограничение; автоматизируйте рутину, не стратегию."));
      if (ai !== "low") risks.push(T("AI без evals и audit log масштабирует ошибки."));
      if (!risks.length) risks.push(T("Риск — переоптимизация локальных метрик без holdout."));
      qs("#ld-summary", host).innerHTML = T('<div class="k">Рекомендуемая модель</div><h4>') + model + '</h4><p>' + modelText + '</p>';
      qs("#ld-blocks", host).innerHTML =
        T('<div class="lead-block"><div class="k">Функции (могут совмещаться)</div><p>') + roles.join(" · ") + '</p></div>' +
        T('<div class="lead-block"><div class="k">90 дней</div><p>') + plans[mandate].join(" → ") + '</p></div>' +
        T('<div class="lead-block"><div class="k">Ритмы</div><p>Weekly ops · Monthly portfolio · Quarterly strategy') + (ai !== "low" ? " · AI evals" : "") + '</p></div>' +
        T('<div class="lead-block"><div class="k">Риски</div><p>') + risks.join(" ") + '</p></div>';

      var checked = qsa("[data-rub]", host).filter(function (x) { return x.checked; }).length;
      qs("#ld-score", host).textContent = checked + "/7";
      qs("#ld-feedback", host).textContent = checked >= 6 ? T("Capstone готов к защите. Проверьте, что экономика и holdout выдерживают вопросы.") : checked >= 4 ? T("Есть основа. Добавьте недостающие блоки — особенно экономику и измерение.") : T("Пока это идея, а не capstone. Начните с проблемы, сегмента и барьера.");
    }

    qsa("input,select", host).forEach(function (x) { x.addEventListener("input", render); x.addEventListener("change", render); });
    render();
  }


  /* =========================================================
     16. PRIORITY MATRIX
     ========================================================= */
  function priorityMatrix(host) {
    var items = [
      { code: "OB", title: "Onboarding redesign", i: 5, e: 3, why: T("Активация — ранний рычаг retention: чем быстрее первый результат, тем выше D30."), next: T("Один first-value шаг + holdout 10%; primary — activation, guardrail — support load."), risk: T("Длинный онбординг может снизить завершение.") },
      { code: "AS", title: "At-risk human assist", i: 5, e: 2, why: T("Высокая ценность на клиента, низкое усилие: точечный контакт вместо массовой скидки."), next: T("Триггер за 14 дней до конца периода + call/WhatsApp для high-value."), risk: T("Ёмкость команды и качество скрипта.") },
      { code: "WB", title: T("Win-back со скидкой 30%"), i: 2, e: 2, why: T("Быстро запускается, но легко каннибализирует маржу и обучает ждать промо."), next: T("Сначала причина ухода; скидку тестировать против pause/downgrade."), risk: T("Contribution margin и repeat churn.") },
      { code: "WA", title: "WhatsApp pilot", i: 3, e: 4, why: T("Высокий отклик в отдельных сценариях, но требует opt-in, шаблонов и policy."), next: T("Пилот на сервисных сценариях, не на массовом промо."), risk: T("Quality rating, блокировки, стоимость.") },
      { code: "DQ", title: "Data cleanup / identity", i: 5, e: 5, why: T("Без единого профиля и событий остальные программы измеряются неправильно."), next: T("Event contract, merge/unmerge, match rate, 30 дней."), risk: T("Долгий payback, нужен спонсор.") },
      { code: "RF", title: "Referral program", i: 3, e: 3, why: T("Может дать дешёвый acquisition, но эффект зависит от продукта и мотивации."), next: T("Тест на лояльном сегменте, учёт fraud и CAC."), risk: T("Каннибализация и качество лидов.") },
      { code: "AA", title: "Annual plan anchor", i: 4, e: 2, why: T("Меняет выбор на pricing page, улучшает cash и retention без нового продукта."), next: T("A/B на pricing: annual рядом с monthly, прозрачная экономия."), risk: T("Скидка съедает margin; нужен break-even.") }
    ];
    shell(host, "P", T("Лаборатория · приоритеты"), T("Расставьте инициативы по impact и effort"),
      T("Кликните по bubbles: quicks wins, big bets, fill-ins и money pit. Это фильтр для портфеля, а не замена расчёту EV."),
      '<div class="pm-wrap">' +
        '<div>' +
          '<div class="pm-legend"><span><i style="background:rgba(217,242,107,.9)"></i>Quick wins</span><span><i style="background:rgba(46,158,126,.55)"></i>Big bets</span><span><i style="background:rgba(16,32,27,.25)"></i>Fill-ins</span><span><i style="background:rgba(195,79,59,.4)"></i>Money pit</span></div>' +
          '<div class="pm-matrix" id="pm-matrix">' +
            items.map(function (d, idx) {
            var left = 8 + ((d.e - 1) / 4) * 84;
            var top = 8 + ((5 - d.i) / 4) * 84;
            return '<button class="pm-bubble' + (idx === 0 ? " on" : "") + '" data-pm="' + idx + '" style="left:' + left + '%;top:' + top + '%" title="' + esc(d.title) + '">' + d.code + '</button>';
          }).join("") +
          '</div>' +
          '<div class="pm-axis-caption"><span>Impact ↑</span><span>Effort →</span></div>' +
        '</div>' +
        '<div class="pm-detail" id="pm-detail"></div>' +
      '</div>');

    function show(idx) {
      var d = items[idx];
      qsa(".pm-bubble", host).forEach(function (b) { b.classList.toggle("on", +b.dataset.pm === idx); });
      var q = d.i >= 3 && d.e <= 3 ? "Quick win" : d.i >= 3 && d.e > 3 ? "Big bet" : d.i < 3 && d.e <= 3 ? "Fill-in" : "Money pit";
      qs("#pm-detail", host).innerHTML =
        '<div class="k">' + q + '</div><h4>' + d.title + '</h4>' +
        T('<p><b>Почему:</b> ') + d.why + '</p>' +
        T('<p><b>Следующий шаг:</b> ') + d.next + '</p>' +
        T('<p style="color:var(--coral)"><b>Риск:</b> ') + d.risk + '</p>' +
        '<div class="pm-meta"><span class="tag em">Impact ' + d.i + '/5</span><span class="tag">Effort ' + d.e + '/5</span></div>';
    }
    qsa(".pm-bubble", host).forEach(function (b) {
      b.addEventListener("click", function () { show(+b.dataset.pm); });
    });
    show(0);
  }

  /* =========================================================
     DATASET TASKS
     ========================================================= */
  function dsNum(v, digits) {
    return (Math.round(v * Math.pow(10, digits)) / Math.pow(10, digits)).toFixed(digits).replace(".", ",");
  }
  function dsParse(raw) {
    var s = String(raw || "").replace(/\s+/g, "").replace(",", ".");
    if (!s) return NaN;
    return Number(s);
  }
  function dsMeanCol(rows, idx) {
    var vals = [];
    rows.forEach(function (r) { if (r[idx] !== null && r[idx] !== undefined && r[idx] !== "") vals.push(+r[idx]); });
    if (!vals.length) return 0;
    return vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
  }
  function dsAbTotals(ds) {
    var t = { cu: 0, cc: 0, tu: 0, tc: 0 };
    ds.rows.forEach(function (r) { t.cu += +r[1]; t.cc += +r[2]; t.tu += +r[3]; t.tc += +r[4]; });
    return t;
  }
  function dsAbChi2(ds) {
    var t = dsAbTotals(ds);
    var n = t.cu + t.tu, exp = n / 2;
    return (Math.pow(t.cu - exp, 2) + Math.pow(t.tu - exp, 2)) / exp;
  }
  function dsAbLift(ds) {
    var t = dsAbTotals(ds);
    var pc = t.cc / t.cu, pt = t.tc / t.tu;
    return (pt - pc) / pc * 100;
  }
  function dsRfmStats(ds) {
    var out = { n: ds.rows.length, hiCount: 0, total: 0, hiRev: 0 };
    ds.rows.forEach(function (r) {
      var f = +r[2], m = +r[3];
      out.total += m;
      if (f >= 4) { out.hiCount++; out.hiRev += m; }
    });
    out.custShare = out.n ? out.hiCount / out.n * 100 : 0;
    out.revShare = out.total ? out.hiRev / out.total * 100 : 0;
    return out;
  }

  var DATASET_TASKS = {
    cohorts: {
      datasetKey: "cohorts",
      kicker: T("Лаборатория · учебные данные"),
      title: T("Средние по выгрузке когорт"),
      intro: T("В выгрузке — удержание по месяцам для 5 когорт, в процентах. Пустая ячейка значит, что месяц ещё не наблюдался. Посчитайте средние арифметические по когортам, где значение есть (без взвешивания). Допуск — ±0,2 п.п."),
      fields: [
        { id: "ds-coh-m1", label: T("Средний M1, %"), tol: 0.2, digits: 1, compute: function (d) { return dsMeanCol(d.rows, 1); }, hint: T("M1 наблюдался у всех 5 когорт.") },
        { id: "ds-coh-m3", label: T("Средний M3, %"), tol: 0.2, digits: 1, compute: function (d) { return dsMeanCol(d.rows, 3); }, hint: T("M3 есть только у части когорт — пустые ячейки в среднее не входят.") }
      ],
      explain: function (d) {
        var n3 = d.rows.filter(function (r) { return r[3] !== null && r[3] !== undefined; }).length;
        return T("M3 посчитан по ") + n3 + T(" когортам из ") + d.rows.length + T(": остальные ещё не дожили до третьего месяца. Если включить пустые ячейки как нули или делить на 5, среднее занизится — типичная ошибка чтения треугольника.");
      }
    },
    experiments: {
      datasetKey: "ab_srm",
      kicker: T("Лаборатория · учебные данные"),
      title: T("A/B-выгрузка с SRM"),
      intro: T("В файле — 14 дней A/B-теста: пользователи и конверсии по вариантам. Рандомизация планировалась 50/50. Посчитайте χ² для проверки SRM по числу пользователей и относительный lift конверсии treatment к control. Допуск: ±0,3 для χ², ±0,5 п.п. для lift."),
      fields: [
        { id: "ds-ab-chi", label: T("χ² SRM (пользователи)"), tol: 0.3, digits: 2, compute: dsAbChi2, hint: T("Ожидание для каждого варианта — половина всех пользователей; χ² = Σ (наблюдение − ожидание)² / ожидание.") },
        { id: "ds-ab-lift", label: T("Относительный lift, %"), tol: 0.5, digits: 1, compute: dsAbLift, hint: T("Сначала сложите пользователей и конверсии по дням, потом считайте ставки.") }
      ],
      explain: function (d) {
        var t = dsAbTotals(d);
        var chi2 = dsAbChi2(d);
        var p = 1 - erf(Math.sqrt(chi2 / 2));
        var lift = dsAbLift(d);
        return T("Пользователей: ") + F.num(t.cu, 0) + T(" в контроле и ") + F.num(t.tu, 0) + T(" в treatment (") + dsNum(t.cu / (t.cu + t.tu) * 100, 1) + "% / " + dsNum(t.tu / (t.cu + t.tu) * 100, 1) + "%). χ² = " + dsNum(chi2, 2) + ", p ≈ " + dsNum(p, 3) + T(" < 0,05 — это SRM: тест сломан на этапе рандомизации. Lift ") + dsNum(lift, 1) + T("% читать нельзя: часть разницы может быть артефактом дисбаланса. Действие — найти причину SRM и перезапустить, а не масштабировать победителя.");
      }
    },
    rfm: {
      datasetKey: "rfm",
      kicker: T("Лаборатория · учебные данные"),
      title: T("RFM-выгрузка: концентрация выручки"),
      intro: T("В файле — 20 клиентов с давностью визита, числом заказов и выручкой. Посчитайте, какую долю составляет группа с frequency ≥ 4: по числу клиентов и по выручке. Допуск ±0,5 п.п."),
      fields: [
        { id: "ds-rfm-cust", label: T("Доля клиентов с frequency ≥ 4, %"), tol: 0.5, digits: 1, compute: function (d) { return dsRfmStats(d).custShare; }, hint: T("Знаменатель — все 20 клиентов.") },
        { id: "ds-rfm-rev", label: T("Доля выручки с frequency ≥ 4, %"), tol: 0.5, digits: 1, compute: function (d) { return dsRfmStats(d).revShare; }, hint: T("Знаменатель — сумма monetary по всем 20 клиентам.") }
      ],
      explain: function (d) {
        var s = dsRfmStats(d);
        return T("Клиентов с frequency ≥ 4: ") + s.hiCount + T(" из ") + s.n + " (" + dsNum(s.custShare, 1) + T("%), их выручка — ") + dsNum(s.revShare, 1) + T("% от ") + F.num(s.total, 0) + T(" ₽. Порог ≥ 4 взят как пример: в реальной работе границу задаёт распределение и экономика удержания.");
      }
    }
  };

  function renderDatasetTable(ds) {
    var html = '<div class="table-wrap ds-table-wrap"><table class="ds-table"><thead><tr>' +
      ds.columns.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join("") + '</tr></thead><tbody>';
    ds.rows.forEach(function (r) {
      html += '<tr>' + r.map(function (v, i) {
        return '<td' + (i === 0 ? "" : ' class="num"') + '>' + (v === null || v === undefined ? "—" : esc(String(v))) + '</td>';
      }).join("") + '</tr>';
    });
    return html + '</tbody></table></div>';
  }

  function appendDatasetTask(host, cfg) {
    var dsAll = window.COURSE_DATASETS || {};
    var ds = dsAll[cfg.datasetKey];
    if (!ds) return;
    var wrap = document.createElement("div");
    wrap.className = "lab ds-lab";
    wrap.setAttribute("data-ds", cfg.datasetKey);
    wrap.innerHTML =
      '<div class="lab-head">' +
        '<div class="lab-ico">D</div>' +
        '<div><div class="k">' + esc(cfg.kicker) + '</div><h3>' + esc(cfg.title) + '</h3><p>' + esc(T(ds.description)) + '</p></div>' +
      '</div>' +
      '<div class="lab-body">' +
        '<p class="ds-intro">' + esc(cfg.intro) + '</p>' +
        renderDatasetTable(ds) +
        '<div class="ds-actions"><a class="btn btn-line btn-sm" href="data/' + cfg.datasetKey + T('.csv" download>Скачать CSV</a>') +
          T('<span class="ds-note">Те же строки лежат в файле; эталон считается из данных, а не задан числом.</span></div>') +
        '<div class="ds-fields">' +
          cfg.fields.map(function (f) {
            return '<div class="field"><label for="' + f.id + '">' + esc(f.label) + ' <span class="ds-tol">±' + dsNum(f.tol, 1) + '</span></label>' +
              '<input id="' + f.id + '" type="text" inputmode="decimal" autocomplete="off" spellcheck="false"></div>';
          }).join("") +
        '</div>' +
        T('<div class="ds-row"><button class="btn btn-dark btn-sm" type="button" data-ds-check>Проверить</button>') +
          T('<span class="ds-hint">Введите ответ с запятой или точкой.</span></div>') +
        '<div class="ds-result" aria-live="polite"></div>' +
      '</div>';
    host.appendChild(wrap);

    var checkBtn = qs("[data-ds-check]", wrap);
    var resultBox = qs(".ds-result", wrap);

    function check() {
      var lines = [];
      var allOk = true;
      cfg.fields.forEach(function (f) {
        var input = qs("#" + f.id, wrap);
        var val = dsParse(input.value);
        var ref = f.compute(ds);
        var row;
        if (!isFinite(val)) {
          allOk = false;
          row = T('<div class="ds-line"><b class="ds-no">Нужно число:</b> ') + esc(f.label) + '</div>';
          input.setAttribute("aria-invalid", "true");
        } else if (Math.abs(val - ref) <= f.tol + 1e-9) {
          row = T('<div class="ds-line"><b class="ds-ok">Верно:</b> ') + esc(f.label) + ' = ' + dsNum(ref, f.digits) + '</div>';
          input.removeAttribute("aria-invalid");
        } else {
          allOk = false;
          row = T('<div class="ds-line"><b class="ds-no">Не совпало:</b> ') + esc(f.label) + '. ' + esc(f.hint) + '</div>';
          input.setAttribute("aria-invalid", "true");
        }
        lines.push(row);
      });
      var html = lines.join("");
      if (allOk) html += T('<div class="ds-explain"><b>Разбор.</b> ') + esc(cfg.explain(ds)) + '</div>';
      resultBox.innerHTML = html;
      resultBox.classList.toggle("solved", allOk);
    }

    checkBtn.addEventListener("click", check);
    qsa("input", wrap).forEach(function (inp) {
      inp.addEventListener("input", function () {
        if (resultBox.innerHTML) { resultBox.innerHTML = ""; resultBox.classList.remove("solved"); }
        inp.removeAttribute("aria-invalid");
      });
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); check(); } });
    });
  }

  /* =========================================================
     DISPATCH
     ========================================================= */
  var map = {
    "unit-economics": unitEconomics,
    "lifecycle": lifecycle,
    "stack": stack,
    "experiments": experiments,
    "cohorts": cohorts,
    "rfm": rfm,
    "channels": channels,
    "email-anatomy": emailAnatomy,
    "offer": offer,
    "nba": nba,
    "career": career,
    "behavioral-audit": behavioralAudit,
    "priority-matrix": priorityMatrix,
    "cro-prioritization": croPrioritization,
    "monetization": monetizationLab,
    "leadership": leadershipLab
  };

  function localizeDatasetTask(cfg) {
    return {
      datasetKey: cfg.datasetKey,
      kicker: T(cfg.kicker),
      title: T(cfg.title),
      intro: T(cfg.intro),
      fields: cfg.fields.map(function (f) {
        return { id: f.id, label: T(f.label), tol: f.tol, digits: f.digits, compute: f.compute, hint: T(f.hint) };
      }),
      explain: cfg.explain
    };
  }

  window.Labs = {
    mount: function (host) {
      var name = host.getAttribute("data-lab");
      if (map[name]) {
        try { map[name](host); }
        catch (e) {
          console.error("Lab error:", name, e);
          host.innerHTML = T('<div class="lab"><div class="lab-body"><b>Не удалось загрузить лабораторию.</b><br><span style="font-size:11px;color:var(--muted)">') + esc(e.message) + '</span></div></div>';
        }
        if (DATASET_TASKS[name] && host.querySelector(".lab")) {
          try { appendDatasetTask(host, localizeDatasetTask(DATASET_TASKS[name])); }
          catch (e) { console.error("Dataset task error:", name, e); }
        }
      }
    }
  };
})();
