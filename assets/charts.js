/* Lightweight SVG charts — no dependencies */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var COLORS = ["#0B6B53", "#C34F3B", "#3E6485", "#A87B2E", "#6B4E8E", "#2E9E7E"];

  function el(tag, attrs, text) {
    var node = document.createElementNS(NS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k) && attrs[k] !== null && attrs[k] !== undefined) {
          node.setAttribute(k, attrs[k]);
        }
      }
    }
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function svgRoot(host, w, h) {
    host.innerHTML = "";
    var svg = el("svg", {
      viewBox: "0 0 " + w + " " + h,
      preserveAspectRatio: "xMidYMid meet",
      role: "img",
      "aria-hidden": "true"
    });
    host.appendChild(svg);
    return svg;
  }

  function fmtNum(v, digits) {
    if (v === null || v === undefined || isNaN(v)) return "—";
    var d = digits === undefined ? 0 : digits;
    return Number(v).toLocaleString("ru-RU", { maximumFractionDigits: d, minimumFractionDigits: d });
  }

  function fmtMoney(v, digits) {
    if (v === null || v === undefined || isNaN(v)) return "—";
    var d = digits === undefined ? 0 : digits;
    return "$" + Number(v).toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
  }

  function fmtPct(v, digits) {
    if (v === null || v === undefined || isNaN(v)) return "—";
    var d = digits === undefined ? 1 : digits;
    return Number(v).toLocaleString("ru-RU", { maximumFractionDigits: d, minimumFractionDigits: d }) + "%";
  }

  function fmtShort(v) {
    var n = Number(v);
    if (!isFinite(n)) return "—";
    var abs = Math.abs(n);
    if (abs >= 1000000) return (n / 1000000).toFixed(abs >= 10000000 ? 0 : 1).replace(".", ",") + "M";
    if (abs >= 1000) return (n / 1000).toFixed(abs >= 10000 ? 0 : 1).replace(".", ",") + "k";
    return String(Math.round(n));
  }

  function niceMax(v) {
    if (v <= 0) return 1;
    var pow = Math.pow(10, Math.floor(Math.log(v) / Math.LN10));
    var n = v / pow;
    var step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
    return step * pow;
  }

  function legend(host, series) {
    var div = document.createElement("div");
    div.className = "legend";
    series.forEach(function (s) {
      var span = document.createElement("span");
      var i = document.createElement("i");
      i.style.background = s.color;
      span.appendChild(i);
      span.appendChild(document.createTextNode(s.name));
      div.appendChild(span);
    });
    host.appendChild(div);
  }

  /* ---------------- Line ---------------- */
  function line(host, opts) {
    if (!host) return;
    var W = 720;
    var H = opts.height || 250;
    var m = { t: 18, r: 18, b: 34, l: 46 };
    var iw = W - m.l - m.r;
    var ih = H - m.t - m.b;
    var labels = opts.labels || [];
    var series = (opts.series || []).map(function (s, i) {
      return Object.assign({ color: COLORS[i % COLORS.length] }, s);
    });
    var all = [];
    series.forEach(function (s) { s.values.forEach(function (v) { if (v !== null && isFinite(v)) all.push(v); }); });
    var yMin = opts.yMin !== undefined ? opts.yMin : 0;
    var yMax = opts.yMax !== undefined ? opts.yMax : niceMax(Math.max.apply(null, all.concat([1])));
    if (yMax === yMin) yMax = yMin + 1;
    var yFormat = opts.yFormat || function (v) { return fmtShort(v); };
    var xFormat = opts.xFormat || function (v) { return v; };
    var svg = svgRoot(host, W, H);

    function X(i) {
      if (labels.length <= 1) return m.l + iw / 2;
      return m.l + (i / (labels.length - 1)) * iw;
    }
    function Y(v) {
      return m.t + ih - ((v - yMin) / (yMax - yMin)) * ih;
    }

    // grid + y labels
    var ticks = opts.yTicks || 4;
    for (var g = 0; g <= ticks; g++) {
      var val = yMin + ((yMax - yMin) * g) / ticks;
      var yy = Y(val);
      svg.appendChild(el("line", { x1: m.l, x2: m.l + iw, y1: yy, y2: yy, class: "grid-line" }));
      svg.appendChild(el("text", { x: m.l - 9, y: yy + 3.5, "text-anchor": "end", class: "axis-text" }, yFormat(val)));
    }

    // x labels
    var every = opts.xEvery || Math.max(1, Math.ceil(labels.length / 8));
    labels.forEach(function (lb, i) {
      if (i % every !== 0 && i !== labels.length - 1) return;
      svg.appendChild(el("text", {
        x: X(i), y: H - 12, "text-anchor": i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle",
        class: "axis-text"
      }, xFormat(lb)));
    });

    // areas + lines
    series.forEach(function (s) {
      var pts = [];
      s.values.forEach(function (v, i) {
        if (v === null || !isFinite(v)) return;
        pts.push([X(i), Y(v)]);
      });
      if (!pts.length) return;
      if (s.area) {
        var areaD = "M " + pts[0][0] + " " + Y(yMin) + " L " + pts.map(function (p) { return p[0] + " " + p[1]; }).join(" L ") + " L " + pts[pts.length - 1][0] + " " + Y(yMin) + " Z";
        svg.appendChild(el("path", { d: areaD, fill: s.color, class: "series-area" }));
      }
      var d = "M " + pts.map(function (p) { return p[0] + " " + p[1]; }).join(" L ");
      svg.appendChild(el("path", { d: d, stroke: s.color, class: "series-line" }));
    });

    if (opts.annotation && isFinite(opts.annotation.value)) {
      var ay = Y(opts.annotation.value);
      svg.appendChild(el("line", { x1: m.l, x2: m.l + iw, y1: ay, y2: ay, class: "ref-line" }));
      if (opts.annotation.label) {
        svg.appendChild(el("text", {
          x: m.l + iw, y: ay - 5, "text-anchor": "end", class: "axis-text", fill: "#C34F3B"
        }, opts.annotation.label));
      }
    }

    // hover bands
    labels.forEach(function (lb, i) {
      var bandW = labels.length <= 1 ? iw : iw / (labels.length - 1);
      var x0 = Math.max(m.l, X(i) - bandW / 2);
      var rect = el("rect", {
        x: x0, y: m.t, width: bandW, height: ih, fill: "transparent",
        "data-tip": tipHtml(lb, series, i, opts)
      });
      svg.appendChild(rect);
      // invisible focus dot
      series.forEach(function (s) {
        var v = s.values[i];
        if (v === null || !isFinite(v)) return;
        var c = el("circle", { cx: X(i), cy: Y(v), r: 8, fill: "transparent", "data-tip": tipHtml(lb, series, i, opts), style: "cursor:crosshair" });
        svg.appendChild(c);
      });
    });

    // last point markers
    series.forEach(function (s) {
      var idx = -1;
      for (var i = s.values.length - 1; i >= 0; i--) { if (s.values[i] !== null && isFinite(s.values[i])) { idx = i; break; } }
      if (idx < 0) return;
      svg.appendChild(el("circle", { cx: X(idx), cy: Y(s.values[idx]), r: 3.4, fill: s.color, class: "dot" }));
    });

    if (series.length > 1) legend(host, series);
  }

  function tipHtml(label, series, i, opts) {
    var rows = series.map(function (s) {
      var v = s.values[i];
      var txt = v === null || !isFinite(v) ? "—" : (opts.tipFormat ? opts.tipFormat(v, s) : fmtNum(v, opts.tipDigits === undefined ? 1 : opts.tipDigits));
      return "<span style='opacity:.7'>" + escapeHtml(s.name) + ":</span> <b>" + escapeHtml(txt) + "</b>";
    }).join("<br>");
    return "<div style='margin-bottom:3px;color:#D9F26B'>" + escapeHtml(String(label)) + "</div>" + rows;
  }

  /* ---------------- Bars ---------------- */
  function bars(host, opts) {
    if (!host) return;
    var data = opts.data || [];
    var horizontal = !!opts.horizontal;
    var W = 720;
    var H = horizontal ? Math.max(140, data.length * 34 + 26) : (opts.height || 250);
    var m = horizontal ? { t: 10, r: 46, b: 18, l: opts.labelWidth || 150 } : { t: 18, r: 14, b: 54, l: 46 };
    var iw = W - m.l - m.r;
    var ih = H - m.t - m.b;
    var max = opts.max || niceMax(Math.max.apply(null, data.map(function (d) { return d.value; }).concat([1])));
    var svg = svgRoot(host, W, H);
    var fmt = opts.valueFormat || function (v) { return fmtShort(v); };
    var color = opts.color || "#0B6B53";

    if (horizontal) {
      data.forEach(function (d, i) {
        var y = m.t + i * 34 + 8;
        var barH = 16;
        var w = Math.max(2, (Math.max(0, d.value) / max) * iw);
        svg.appendChild(el("text", { x: m.l - 10, y: y + 12, "text-anchor": "end", class: "axis-text" }, d.label));
        svg.appendChild(el("rect", { x: m.l, y: y, width: iw, height: barH, rx: 4, fill: "#E8E3D7" }));
        svg.appendChild(el("rect", {
          x: m.l, y: y, width: w, height: barH, rx: 4, fill: d.color || color,
          "data-tip": "<b>" + escapeHtml(d.label) + "</b><br>" + escapeHtml(fmt(d.value))
        }));
        svg.appendChild(el("text", { x: m.l + w + 7, y: y + 12, class: "label-strong" }, fmt(d.value)));
      });
    } else {
      var gap = Math.min(14, iw / data.length * 0.22);
      var bw = (iw - gap * (data.length - 1)) / data.length;
      var tickN = 4;
      for (var g = 0; g <= tickN; g++) {
        var val = (max * g) / tickN;
        var yy = m.t + ih - (val / max) * ih;
        svg.appendChild(el("line", { x1: m.l, x2: m.l + iw, y1: yy, y2: yy, class: "grid-line" }));
        svg.appendChild(el("text", { x: m.l - 8, y: yy + 3.5, "text-anchor": "end", class: "axis-text" }, fmt(val)));
      }
      data.forEach(function (d, i) {
        var x = m.l + i * (bw + gap);
        var h = Math.max(2, (Math.max(0, d.value) / max) * ih);
        var y = m.t + ih - h;
        svg.appendChild(el("rect", {
          x: x, y: y, width: bw, height: h, rx: 4, fill: d.color || color, class: "bar",
          "data-tip": "<b>" + escapeHtml(d.label) + "</b><br>" + escapeHtml(fmt(d.value))
        }));
        svg.appendChild(el("text", { x: x + bw / 2, y: H - 30, "text-anchor": "middle", class: "axis-text" }, d.label));
        if (opts.showValues) {
          svg.appendChild(el("text", { x: x + bw / 2, y: y - 5, "text-anchor": "middle", class: "label-strong" }, fmt(d.value)));
        }
      });
    }
  }

  /* ---------------- Funnel ---------------- */
  function funnel(host, opts) {
    if (!host) return;
    var steps = opts.steps || [];
    var W = 720;
    var rowH = 54;
    var H = steps.length * rowH + 16;
    var left = 150;
    var barW = 460;
    var max = steps.length ? steps[0].value : 1;
    var svg = svgRoot(host, W, H);
    steps.forEach(function (s, i) {
      var y = 8 + i * rowH;
      var w = Math.max(3, (s.value / max) * barW);
      svg.appendChild(el("text", { x: left - 12, y: y + 17, "text-anchor": "end", class: "label-strong" }, s.label));
      svg.appendChild(el("rect", { x: left, y: y + 3, width: barW, height: 29, rx: 5, fill: "#EDE8DD" }));
      svg.appendChild(el("rect", {
        x: left, y: y + 3, width: w, height: 29, rx: 5, fill: s.color || "#0B6B53",
        "data-tip": "<b>" + escapeHtml(s.label) + "</b><br>" + escapeHtml(opts.valueFormat ? opts.valueFormat(s.value) : fmtNum(s.value))
      }));
      svg.appendChild(el("text", { x: left + 9, y: y + 22, class: "axis-text", fill: "#fff" }, opts.valueFormat ? opts.valueFormat(s.value) : fmtNum(s.value)));
      if (i > 0) {
        var prev = steps[i - 1].value;
        var pct = prev ? (s.value / prev) * 100 : 0;
        svg.appendChild(el("text", { x: left + barW + 12, y: y + 22, class: "axis-text" }, fmtPct(pct, 1) + T(" шаг")));
      }
    });
  }

  /* ---------------- Radar ---------------- */
  function radar(host, opts) {
    if (!host) return;
    var W = 360, H = 300;
    var cx = 180, cy = 150, r = 94;
    var axes = opts.axes || [];
    var series = opts.series || [];
    var n = axes.length;
    var svg = svgRoot(host, W, H);
    function pt(i, val) {
      var a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      var rr = (val / (opts.max || 10)) * r;
      return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr];
    }
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      var d = "";
      for (var i = 0; i < n; i++) {
        var p = pt(i, (opts.max || 10) * f);
        d += (i === 0 ? "M " : " L ") + p[0] + " " + p[1];
      }
      svg.appendChild(el("path", { d: d + " Z", fill: "none", stroke: "#DCD6C8", "stroke-width": 1 }));
    });
    for (var i = 0; i < n; i++) {
      var p = pt(i, opts.max || 10);
      svg.appendChild(el("line", { x1: cx, y1: cy, x2: p[0], y2: p[1], stroke: "#E1DCCF", "stroke-width": 1 }));
      var lp = pt(i, (opts.max || 10) * 1.2);
      var anchor = lp[0] < cx - 4 ? "end" : lp[0] > cx + 4 ? "start" : "middle";
      svg.appendChild(el("text", { x: lp[0], y: lp[1] + 3, "text-anchor": anchor, class: "axis-text" }, axes[i]));
    }
    series.forEach(function (s, si) {
      var d = "";
      s.values.forEach(function (v, i) {
        var p = pt(i, Math.max(0, Math.min(opts.max || 10, v)));
        d += (i === 0 ? "M " : " L ") + p[0] + " " + p[1];
      });
      svg.appendChild(el("path", { d: d + " Z", fill: s.color, "fill-opacity": si === 0 ? 0.14 : 0.08, stroke: s.color, "stroke-width": 2 }));
    });
  }

  /* ---------------- Histogram ---------------- */
  function histogram(host, opts) {
    if (!host) return;
    var values = opts.values || [];
    var W = 720, H = opts.height || 220;
    var m = { t: 18, r: 18, b: 34, l: 44 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var bins = opts.bins || 18;
    var min = opts.min !== undefined ? opts.min : Math.min.apply(null, values);
    var max = opts.max !== undefined ? opts.max : Math.max.apply(null, values);
    if (max === min) max = min + 1;
    var counts = new Array(bins).fill(0);
    values.forEach(function (v) {
      var idx = Math.floor(((v - min) / (max - min)) * bins);
      if (idx < 0) idx = 0;
      if (idx >= bins) idx = bins - 1;
      counts[idx]++;
    });
    var maxC = Math.max.apply(null, counts.concat([1]));
    var svg = svgRoot(host, W, H);
    for (var g = 0; g <= 3; g++) {
      var val = (maxC * g) / 3;
      var yy = m.t + ih - (val / maxC) * ih;
      svg.appendChild(el("line", { x1: m.l, x2: m.l + iw, y1: yy, y2: yy, class: "grid-line" }));
      svg.appendChild(el("text", { x: m.l - 8, y: yy + 3.5, "text-anchor": "end", class: "axis-text" }, Math.round(val)));
    }
    var bw = iw / bins;
    counts.forEach(function (c, i) {
      var h = (c / maxC) * ih;
      var x = m.l + i * bw;
      var y = m.t + ih - h;
      var lo = min + (i / bins) * (max - min);
      var hi = min + ((i + 1) / bins) * (max - min);
      svg.appendChild(el("rect", {
        x: x + 1, y: y, width: Math.max(1, bw - 2), height: h, rx: 2, fill: "#3E6485", opacity: 0.78,
        "data-tip": "<b>" + fmtPct(lo, 1) + " – " + fmtPct(hi, 1) + "</b><br>" + c + T(" симуляций")
      }));
    });
    if (opts.trueValue !== undefined) {
      var tv = m.l + ((opts.trueValue - min) / (max - min)) * iw;
      svg.appendChild(el("line", { x1: tv, x2: tv, y1: m.t, y2: m.t + ih, class: "ref-line" }));
      svg.appendChild(el("text", { x: tv + 6, y: m.t + 11, class: "axis-text", fill: "#C34F3B" }, opts.trueLabel || T("истина")));
    }
    svg.appendChild(el("text", { x: m.l, y: H - 12, "text-anchor": "start", class: "axis-text" }, fmtPct(min, 1)));
    svg.appendChild(el("text", { x: m.l + iw, y: H - 12, "text-anchor": "end", class: "axis-text" }, fmtPct(max, 1)));
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  /* ---------------- Tooltip binding ---------------- */
  var tipEl = null;
  function initTip() {
    tipEl = document.getElementById("vizTip");
    if (!tipEl) return;
    document.addEventListener("mouseover", function (e) {
      var target = e.target.closest ? e.target.closest("[data-tip]") : null;
      if (!target) return;
      tipEl.innerHTML = target.getAttribute("data-tip");
      tipEl.classList.add("on");
    });
    document.addEventListener("mousemove", function (e) {
      if (!tipEl.classList.contains("on")) return;
      var x = e.clientX + 14;
      var y = e.clientY + 14;
      var r = tipEl.getBoundingClientRect();
      if (x + r.width > window.innerWidth - 8) x = e.clientX - r.width - 12;
      if (y + r.height > window.innerHeight - 8) y = e.clientY - r.height - 12;
      tipEl.style.left = x + "px";
      tipEl.style.top = y + "px";
    });
    document.addEventListener("mouseout", function (e) {
      var target = e.target.closest ? e.target.closest("[data-tip]") : null;
      if (!target) return;
      tipEl.classList.remove("on");
    });
    document.addEventListener("scroll", function () { tipEl.classList.remove("on"); }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTip);
  } else {
    initTip();
  }

  window.Charts = {
    line: line,
    bars: bars,
    funnel: funnel,
    radar: radar,
    histogram: histogram,
    colors: COLORS
  };
  window.fmt = {
    num: fmtNum,
    money: fmtMoney,
    pct: fmtPct,
    short: fmtShort
  };
})();
