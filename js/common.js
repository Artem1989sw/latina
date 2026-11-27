/* Спільне для всіх сторінок: видряпані літери, воскова дощечка, закладка, зв’язок слів із текстами. */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ——— сховище (localStorage), не падає, якщо недоступне ——— */
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem("latina:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem("latina:" + k, JSON.stringify(v)); } catch (e) { /* ігноруємо */ }
    }
  };

  /* ——— Видряпані літери: римські капітальні з засічками ———
     Висота 100. Запис: [ширина, товсті штрихи, середні (дуги), тонкі (перекладини й засічки)].
     Товсті штрихи пишуться з нажимом, тонкі ледь торкаються воску. */
  var GLYPHS = {
    A: [80, "M38 0 L68 100", "", "M38 0 L6 100 M18 68 H58 M-2 100 H14 M58 100 H78"],
    B: [66, "M12 0 V100", "M12 0 H34 Q56 0 56 23 Q56 46 34 46 H12 M34 46 Q60 46 60 73 Q60 100 34 100 H12", "M2 0 H12 M2 100 H12"],
    C: [72, "", "M64 18 Q52 0 36 0 Q6 0 6 50 Q6 100 36 100 Q52 100 64 82", "M64 18 V30 M64 82 V70"],
    D: [68, "M12 0 V100", "M12 0 H28 Q62 0 62 50 Q62 100 28 100 H12", "M2 0 H12 M2 100 H12"],
    E: [60, "M12 0 V100", "", "M12 0 H54 M12 48 H44 M12 100 H54 M2 0 H12 M2 100 H12 M54 0 V14 M54 100 V86 M44 48 V38 M44 48 V58"],
    F: [56, "M12 0 V100", "", "M12 0 H52 M12 48 H42 M2 0 H12 M2 100 H22 M52 0 V14 M42 48 V38 M42 48 V58"],
    G: [72, "M66 58 V92", "M66 18 Q54 0 36 0 Q6 0 6 50 Q6 100 36 100 Q58 100 66 90", "M66 18 V30 M40 58 H66"],
    H: [72, "M12 0 V100 M60 0 V100", "", "M12 50 H60 M2 0 H22 M2 100 H22 M50 0 H70 M50 100 H70"],
    I: [26, "M13 0 V100", "", "M3 0 H23 M3 100 H23"],
    J: [40, "M26 0 V74", "M26 74 Q26 100 12 100 Q6 100 3 95", "M16 0 H36"],
    K: [70, "M12 0 V100 M26 40 L60 100", "", "M58 0 L12 56 M2 0 H22 M2 100 H22 M48 0 H68 M50 100 H70"],
    L: [56, "M12 0 V100", "", "M12 100 H52 M2 0 H22 M2 100 H12 M52 100 V86"],
    M: [82, "M12 0 V100 M70 0 V100", "", "M12 0 L41 78 L70 0 M2 0 H22 M2 100 H22 M60 0 H80 M60 100 H80"],
    N: [72, "M12 0 L62 100", "", "M12 0 V100 M62 0 V100 M2 0 H22 M2 100 H22 M52 0 H72 M52 100 H72"],
    O: [74, "", "M37 0 A31 50 0 1 0 37 100 A31 50 0 1 0 37 0", ""],
    P: [60, "M12 0 V100", "M12 0 H32 Q56 0 56 24 Q56 48 32 48 H12", "M2 0 H12 M2 100 H22"],
    Q: [74, "", "M37 0 A31 50 0 1 0 37 100 A31 50 0 1 0 37 0", "M44 74 L68 106"],
    R: [68, "M12 0 V100 M32 48 L58 100", "M12 0 H32 Q56 0 56 24 Q56 48 32 48 H12", "M2 0 H12 M2 100 H22 M48 100 H68"],
    S: [60, "", "M54 14 Q44 0 30 0 Q8 0 8 24 Q8 42 30 50 Q54 58 54 76 Q54 100 30 100 Q14 100 4 86", "M54 14 V26 M4 86 V74"],
    T: [64, "M32 0 V100", "", "M4 0 H60 M4 0 V16 M60 0 V16 M20 100 H44"],
    U: [74, "M12 0 V66", "M12 66 Q12 100 38 100 Q64 100 64 66", "M64 0 V66 M2 0 H22 M54 0 H74"],
    V: [70, "M4 0 L34 100", "", "M34 100 L64 0 M-4 0 H16 M54 0 H74"],
    W: [94, "M4 0 L22 100 L44 20", "", "M44 20 L66 100 L84 0 M-4 0 H14 M74 0 H94"],
    X: [70, "M6 0 L60 100", "", "M60 0 L6 100 M-2 0 H18 M50 0 H70 M-2 100 H18 M50 100 H70"],
    Y: [68, "M4 0 L32 50 M32 50 V100", "", "M32 50 L60 0 M-4 0 H16 M50 0 H70 M20 100 H44"],
    Z: [66, "M58 0 L6 100", "", "M6 0 H58 M6 0 V14 M6 100 H60 M60 100 V86"]
  };

  // увесь контур літери одним рядком (для пунктирного зразка на canvas)
  function glyphD(ch) {
    var g = GLYPHS[String(ch).toUpperCase()];
    return g ? [g[1], g[2], g[3]].filter(Boolean).join(" ") : "";
  }

  function glyphSvg(text, o) {
    o = o || {};
    var stroke = o.stroke || 7;
    var gap = o.gap == null ? 16 : o.gap;
    var pad = stroke * 1.5 + 4;
    var weights = [stroke * 1.45, stroke, stroke * 0.6];
    var x = 0, i = 0;
    var parts = [[], [], []];
    String(text).toUpperCase().split("").forEach(function (ch) {
      if (ch === " ") { x += 40; return; }
      var g = GLYPHS[ch];
      if (!g) return;
      for (var k = 0; k < 3; k++) {
        if (g[k + 1]) parts[k].push('<path class="gl" style="--i:' + i + '" transform="translate(' + x + ' 0)" d="' + g[k + 1] + '" pathLength="1"/>');
      }
      i++;
      x += g[0] + gap;
    });
    function layer(cls, extra, stroke0) {
      var html = '<g class="' + cls + '" ' + extra + ">";
      for (var k = 0; k < 3; k++) {
        if (parts[k].length) html += '<g stroke-width="' + weights[k].toFixed(1) + '"' + (stroke0 ? ' stroke="currentColor"' : "") + ">" + parts[k].join("") + "</g>";
      }
      return html + "</g>";
    }
    var w = Math.max(x - gap, 10);
    var vbw = w + pad * 2, vbh = 100 + pad * 2 + 6;
    return '<svg class="glyphs' + (o.rough ? " glyphs--rough" : "") + (o.draw && !reduced ? " draw" : "") +
      '" viewBox="' + (-pad) + " " + (-pad) + " " + vbw + " " + vbh + '" width="' + vbw + '" height="' + vbh +
      '" aria-hidden="true" focusable="false" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      layer("gl-lit", 'transform="translate(0 4.2)"', false) +
      layer("gl-sh", 'transform="translate(1.8 2.8)"', false) +
      layer("gl-ink", "", true) + "</svg>";
  }

  // ширина рядка з літер (для підбору масштабу зразка)
  function textAdv(text, gap) {
    gap = gap == null ? 16 : gap;
    var x = 0;
    String(text).toUpperCase().split("").forEach(function (ch) {
      if (ch === " ") { x += 40; return; }
      var g = GLYPHS[ch];
      if (g) x += g[0] + gap;
    });
    return x - gap;
  }

  function installFilter() {
    if ($("#rough")) return;
    var d = document.createElement("div");
    d.setAttribute("aria-hidden", "true");
    d.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    d.innerHTML = '<svg width="0" height="0"><defs><filter id="rough" x="-3%" y="-3%" width="106%" height="106%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.05 0.11" numOctaves="2" seed="7" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="4.6" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>';
    document.body.appendChild(d);
  }

  function renderDisplayHeadings() {
    $$("[data-glyphs]").forEach(function (el) {
      var label = el.textContent.trim();
      var lines = el.getAttribute("data-glyphs").split("|");
      var small = el.classList.contains("display--page");
      el.innerHTML = '<span class="sr-only">' + esc(label) + "</span>" +
        lines.map(function (t, k) {
          return glyphSvg(t, { draw: true, rough: true, stroke: small ? 8.5 : 8 }).replace("<svg ", '<svg style="--d:' + (k * 420 + 120) + 'ms" ');
        }).join("");
    });
    $$("[data-glyph-inline]").forEach(function (el) {
      el.innerHTML = glyphSvg(el.getAttribute("data-glyph-inline"), { stroke: 10, gap: 20 });
    });
  }

  /* ——— Воскова дощечка: малюнок стилусом на canvas ——— */
  function WaxPad(canvas, opt) {
    opt = opt || {};
    this.c = canvas;
    this.ctx = canvas.getContext("2d");
    this.strokes = [];
    this.cur = null;
    this.guide = opt.guide || null;
    this.onfirst = opt.onfirst || null;
    this.ink = opt.ink || "#f0e1ba";
    this.w = opt.width || 2.8;
    var self = this;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (window.ResizeObserver) new ResizeObserver(function () { self.resize(); }).observe(canvas);
    canvas.addEventListener("pointerdown", function (e) { self.down(e); });
    canvas.addEventListener("pointermove", function (e) { self.move(e); });
    ["pointerup", "pointercancel"].forEach(function (t) { canvas.addEventListener(t, function () { self.cur = null; }); });
    this.resize();
  }
  WaxPad.prototype.resize = function () {
    var r = this.c.getBoundingClientRect();
    if (!r.width || !r.height) return;
    this.cw = r.width; this.ch = r.height;
    this.c.width = Math.round(r.width * this.dpr);
    this.c.height = Math.round(r.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.drawAll();
  };
  WaxPad.prototype.pt = function (e) {
    var r = this.c.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  WaxPad.prototype.down = function (e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    try { this.c.setPointerCapture(e.pointerId); } catch (err) { /* ігноруємо */ }
    this.cur = [this.pt(e)];
    this.strokes.push(this.cur);
    this.drawStroke(this.cur);
    if (this.onfirst) { this.onfirst(); this.onfirst = null; }
    e.preventDefault();
  };
  WaxPad.prototype.move = function (e) {
    if (!this.cur) return;
    var p = this.pt(e), l = this.cur[this.cur.length - 1];
    if (Math.hypot(p.x - l.x, p.y - l.y) < 1.2) return;
    this.cur.push(p);
    this.drawStroke(this.cur);
  };
  WaxPad.prototype.drawStroke = function (pts) {
    var c = this.ctx;
    c.lineCap = "round"; c.lineJoin = "round";
    function trace(dx, dy) {
      c.beginPath();
      c.moveTo(pts[0].x + dx, pts[0].y + dy);
      if (pts.length === 1) c.lineTo(pts[0].x + dx, pts[0].y + dy);
      for (var i = 1; i < pts.length; i++) c.lineTo(pts[i].x + dx, pts[i].y + dy);
    }
    trace(0.8, 1.6);
    c.strokeStyle = "rgba(0,0,0,.7)"; c.lineWidth = this.w + 2.2; c.stroke();
    trace(0, 0);
    c.strokeStyle = this.ink; c.lineWidth = this.w; c.stroke();
  };
  WaxPad.prototype.drawAll = function () {
    this.ctx.clearRect(0, 0, this.cw || 0, this.ch || 0);
    if (this.guide) this.guide(this.ctx, this.cw, this.ch);
    for (var i = 0; i < this.strokes.length; i++) this.drawStroke(this.strokes[i]);
  };
  WaxPad.prototype.clear = function () { this.strokes = []; this.cur = null; this.drawAll(); };
  WaxPad.prototype.setGuide = function (g) { this.guide = g; this.drawAll(); };

  /* ——— Слова зі списку: словник для підкреслення в текстах ——— */
  function headword(lem) { return lem.split(/[,\s(]/)[0].toLowerCase(); }
  function wordId(lem) { return "w-" + headword(lem); }

  function formsOf(lem) {
    var out = [];
    var parts = lem.split(",").map(function (s) { return s.trim(); });
    var head = headword(lem);
    out.push(head);
    var alt = /\(([a-z]+)\)/i.exec(lem);
    if (alt) out.push(alt[1].toLowerCase());
    var second = parts[1] ? parts[1].split(/\s+/)[0] : "";
    if (second && second[0] !== "-" && /^[a-z]{2,}$/i.test(second)) out.push(second.toLowerCase());
    var end2 = parts[1] || "";
    var stem;
    if (/a$/.test(head) && /^-ae/.test(end2)) {
      stem = head.slice(0, -1);
      ["ae", "am", "as", "arum", "is", "a"].forEach(function (e) { out.push(stem + e); });
    } else if (/us$/.test(head) && /^-i\b/.test(end2)) {
      stem = head.slice(0, -2);
      ["i", "o", "um", "e", "orum", "is", "os"].forEach(function (e) { out.push(stem + e); });
    } else if (/um$/.test(head) && /^-i\b/.test(end2)) {
      stem = head.slice(0, -2);
      ["i", "o", "a", "orum", "is"].forEach(function (e) { out.push(stem + e); });
    } else if (/us$/.test(head) && /^-a$/.test(end2)) {
      stem = head.slice(0, -2);
      ["a", "um", "i", "ae", "o", "am", "os", "as", "e", "is", "orum", "arum"].forEach(function (e) { out.push(stem + e); });
    }
    return out;
  }

  var lexicon = null;
  function getLexicon() {
    if (lexicon) return lexicon;
    lexicon = {};
    (window.LATIN_WORDS || []).concat(window.LATIN_WORDS_EXTRA || []).forEach(function (cat) {
      cat.items.forEach(function (it) {
        var rec = { id: wordId(it[0]), lem: it[0].split(",")[0], mean: it[1] };
        formsOf(it[0]).forEach(function (f) { if (!lexicon[f]) lexicon[f] = rec; });
      });
    });
    return lexicon;
  }

  /* Латинський рядок → HTML, у якому знайомі слова ведуть до словника */
  function markWords(line, active) {
    if (!active) return esc(line);
    var lex = getLexicon();
    return line.replace(/([A-Za-z]+)|([^A-Za-z]+)/g, function (m, w, other) {
      if (!w) return esc(other);
      var rec = lex[w.toLowerCase()];
      if (!rec || w.length < 2) return esc(w);
      return '<a class="kw" href="words.html#' + rec.id + '" title="' + esc(rec.lem + " — " + rec.mean) + '">' + esc(w) + "</a>";
    });
  }

  /* ——— Закладка: куди ви дійшли востаннє ——— */
  function renderBookmark(currentId) {
    var el = $("#bookmark");
    if (!el) return;
    var last = store.get("last", null);
    if (!last || !last.id || last.id === currentId) { el.hidden = true; return; }
    el.href = "texts.html#" + last.id;
    el.innerHTML = "<span>Продовжити: " + esc(last.title) + "</span>";
    el.title = "Повернутися до тексту «" + last.title + "»";
    el.hidden = false;
  }

  /* ——— Лічильники з даних ——— */
  function fillCounts() {
    var texts = window.LATIN_TEXTS || [];
    var core = 0, extra = 0;
    (window.LATIN_WORDS || []).forEach(function (c) { core += c.items.length; });
    (window.LATIN_WORDS_EXTRA || []).forEach(function (c) { extra += c.items.length; });
    var sayings = 0;
    texts.forEach(function (t) { if (t.form === "list") sayings += t.lines.length; });
    var map = { texts: texts.length, words: core + extra, corewords: core, sayings: sayings };
    $$("[data-count]").forEach(function (el) {
      var v = map[el.getAttribute("data-count")];
      if (v) el.textContent = v;
    });
  }

  function init() {
    installFilter();
    renderDisplayHeadings();
    fillCounts();
    renderBookmark(window.Latina.currentId || null);
  }

  window.Latina = {
    currentId: null,
    $: $, $$: $$, esc: esc, store: store, reduced: reduced,
    glyphSvg: glyphSvg, glyphD: glyphD, textAdv: textAdv, GLYPHS: GLYPHS, WaxPad: WaxPad,
    wordId: wordId, getLexicon: getLexicon, markWords: markWords, renderBookmark: renderBookmark
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
