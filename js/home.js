/* Головна: воскова дощечка зі стилусом і розбір одного рядка. */
(function () {
  "use strict";
  var L = window.Latina;
  var $ = L.$;

  /* пунктирний зразок рядка для обведення: учитель пише зверху, учень копіює нижче */
  var MODEL = ["NULLA DIES", "SINE LINEA"];
  function ghost(ctx, w) {
    if (typeof Path2D === "undefined") return;
    var gap = 16;
    var adv = Math.max(L.textAdv(MODEL[0], gap), L.textAdv(MODEL[1], gap));
    var scale = Math.min((w - 40) / adv, 0.34);
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.setLineDash([0.1, 11]);
    ctx.lineWidth = 12;
    ctx.strokeStyle = "rgba(240,225,186,.82)";
    MODEL.forEach(function (line, row) {
      var x = 0;
      ctx.save();
      ctx.translate(20, 13 + row * 52);
      ctx.scale(scale, scale);
      line.split("").forEach(function (ch) {
        if (ch === " ") { x += 40; return; }
        var g = L.GLYPHS[ch];
        if (!g) return;
        ctx.save();
        ctx.translate(x, 0);
        ctx.stroke(new Path2D(L.glyphD(ch)));
        ctx.restore();
        x += g[0] + gap;
      });
      ctx.restore();
    });
    ctx.restore();
  }

  var board = $("#board");
  var canvas = $("#padCanvas");
  if (canvas) {
    var pad = new L.WaxPad(canvas, { guide: ghost });
    var markUsed = function () { board.classList.add("used"); };
    pad.onfirst = markUsed;
    $("#smooth").addEventListener("click", function () {
      pad.clear();
      board.classList.remove("used");
      pad.onfirst = markUsed;
    });
  }

  // розбір першого рядка з Цезаря на основі даних сайту
  var text = (window.LATIN_TEXTS || []).filter(function (t) { return t.id === "caesar-bg-1"; })[0];
  if (text && $("#anLa")) {
    var lat = text.lines[0][0].replace(/[,.;:]+$/, "");
    $("#anLa").innerHTML = L.markWords(lat, true);
    $("#anCl").textContent = window.LatinReading.convert(lat, "classic");
    $("#anCh").textContent = window.LatinReading.convert(lat, "church");
    $("#anUk").textContent = text.lines[0][1].replace(/[,.;:]+$/, "");
  }
})();
