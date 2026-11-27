/* Алфавіт: вибір літери, вправа стилусом, таблиці, читалка, римські цифри. */
(function () {
  "use strict";
  var L = window.Latina, $ = L.$, esc = L.esc;
  var data = window.LATIN_ALPHABET;

  /* ——— сітка літер ——— */
  var grid = $("#letterGrid");
  grid.innerHTML = data.letters.map(function (l, i) {
    var late = l.t === "пізніша";
    return '<li><button type="button" class="cell' + (late ? " late" : "") + '" data-i="' + i + '" aria-pressed="false" aria-label="Літера ' + l.u + (l.t ? ", " + l.t : "") + '">' +
      L.glyphSvg(l.u, { stroke: 8 }) +
      '<span class="low la" aria-hidden="true">' + l.l + "</span>" +
      '<span class="tag" aria-hidden="true">' + (l.t ? esc(l.t) : "") + "</span>" +
      "</button></li>";
  }).join("");

  /* ——— вправа стилусом ——— */
  function guideFor(letter) {
    var g = L.GLYPHS[letter];
    if (!g || typeof Path2D === "undefined") return null;
    var path = new Path2D(L.glyphD(letter));
    return function (ctx, w, h) {
      var scale = (h * 0.72) / 100;
      ctx.save();
      ctx.translate((w - g[0] * scale) / 2, h * 0.14);
      ctx.scale(scale, scale);
      ctx.lineCap = "butt";
      ctx.lineJoin = "round";
      ctx.setLineDash([9, 7]);
      ctx.lineWidth = 6;
      ctx.strokeStyle = "rgba(240,225,186,.5)";
      ctx.stroke(path);
      ctx.restore();
    };
  }
  var pad = new L.WaxPad($("#padCanvas2"), { width: 3 });
  $("#smooth2").addEventListener("click", function () { pad.clear(); });

  /* ——— вибір літери ——— */
  var current = -1;
  function select(i, focus) {
    var l = data.letters[i];
    if (!l) return;
    current = i;
    Array.prototype.forEach.call(grid.querySelectorAll(".cell"), function (b) {
      b.setAttribute("aria-pressed", String(+b.getAttribute("data-i") === i));
    });
    $("#dBig").innerHTML = L.glyphSvg(l.u, { draw: true, rough: true, stroke: 8 });
    $("#dLetter").innerHTML = '<span class="la" style="font-size:1.35rem">' + l.u + " " + l.l + "</span> · назва «" + esc(l.n) + "»" + (l.t ? ", " + esc(l.t) + " літера" : "");
    $("#dClass").textContent = l.c;
    $("#dChurch").textContent = l.e;
    $("#dEx").textContent = l.x[1] ? l.x[0] + " (" + l.x[1] + ")" : l.x[0];
    pad.strokes = [];
    pad.setGuide(guideFor(l.u));
    if (focus) { try { history.replaceState(null, "", "#" + l.u.toLowerCase()); } catch (err) { /* ігноруємо */ } }
  }
  grid.addEventListener("click", function (e) {
    var b = e.target.closest(".cell");
    if (b) select(+b.getAttribute("data-i"), true);
  });
  // стрілки між літерами
  grid.addEventListener("keydown", function (e) {
    var keys = { ArrowRight: 1, ArrowLeft: -1 };
    if (!(e.key in keys)) return;
    var cells = grid.querySelectorAll(".cell");
    var idx = Array.prototype.indexOf.call(cells, document.activeElement);
    if (idx < 0) return;
    var n = Math.min(Math.max(idx + keys[e.key], 0), cells.length - 1);
    cells[n].focus();
    e.preventDefault();
  });
  var start = 0;
  var hash = (location.hash || "").slice(1).toUpperCase();
  data.letters.forEach(function (l, i) { if (hash && l.u === hash) start = i; });
  select(start, false);

  /* ——— таблиці ——— */
  $("#digraphs").innerHTML = data.digraphs.map(function (r) {
    return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + '</td><td class="ex"><span lang="la">' + esc(r[3]) + '</span> <span class="muted">' + esc(r[4]) + "</span></td></tr>";
  }).join("");
  $("#stress").innerHTML = data.stress.map(function (r) {
    return '<li><span>' + esc(r[0]) + '</span><span class="ex la" lang="la">' + esc(r[1]) + "</span></li>";
  }).join("");
  $("#numtable").innerHTML = data.numerals.map(function (n) {
    return "<li><b>" + n[0] + "</b><span>" + n[1] + "</span></li>";
  }).join("");

  /* ——— читалка ——— */
  var rdIn = $("#rdIn");
  function read() {
    var t = rdIn.value;
    $("#rdCl").textContent = t.trim() ? window.LatinReading.convert(t, "classic") : "";
    $("#rdCh").textContent = t.trim() ? window.LatinReading.convert(t, "church") : "";
  }
  rdIn.addEventListener("input", read);
  Array.prototype.forEach.call(document.querySelectorAll(".samples [data-s]"), function (b) {
    b.addEventListener("click", function () { rdIn.value = b.getAttribute("data-s"); read(); });
  });
  read();

  /* ——— римські цифри ——— */
  var ROM = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  function toRoman(n) {
    var s = "";
    ROM.forEach(function (p) { while (n >= p[0]) { s += p[1]; n -= p[0]; } });
    return s;
  }
  function fromRoman(s) {
    s = s.toUpperCase().replace(/\s+/g, "");
    if (!s || !/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(s)) return null;
    var v = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }, n = 0;
    for (var i = 0; i < s.length; i++) {
      var a = v[s[i]], b = v[s[i + 1]] || 0;
      n += a < b ? -a : a;
    }
    return n;
  }
  function conv() {
    var n = parseInt($("#numIn").value, 10);
    $("#numOut").textContent = n >= 1 && n <= 3999 ? toRoman(n) : "введіть від 1 до 3999";
    var r = fromRoman($("#romIn").value);
    $("#romOut").textContent = r === null ? ($("#romIn").value.trim() ? "це не римське число" : "") : String(r);
  }
  $("#numIn").addEventListener("input", conv);
  $("#romIn").addEventListener("input", conv);
  conv();
})();
