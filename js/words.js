/* Слова: 300 слів за темами, пошук, фільтри, самоперевірка, відмітки про вивчене. */
(function () {
  "use strict";
  var L = window.Latina, $ = L.$, esc = L.esc;

  // основні 300 слів і розширений словник
  var CATS = [];
  window.LATIN_WORDS.forEach(function (c) { CATS.push({ id: c.id, name: c.name, items: c.items, core: true }); });
  (window.LATIN_WORDS_EXTRA || []).forEach(function (c) { CATS.push({ id: c.id, name: c.name, items: c.items, core: false }); });

  var all = [];
  CATS.forEach(function (c) {
    c.items.forEach(function (it) {
      all.push({ id: L.wordId(it[0]), lem: it[0], mean: it[1], deriv: it[2], cat: c.id, catName: c.name, core: c.core });
    });
  });

  var learned = {};
  L.store.get("learned", []).forEach(function (id) { learned[id] = true; });
  var prefs = L.store.get("wprefs", { veil: false, sort: "topic", status: "all", set: "all" });
  prefs.set = prefs.set || "all";
  var state = { q: "", cat: "all", seed: 1 };
  var revealed = {};

  var elList = $("#list"), elChips = $("#chips"), elQ = $("#q"), elTally = $("#tally"), elLabel = $("#tallyLabel"), elShuffle = $("#shuffle");

  /* ——— зарубки прогресу ——— */
  elTally.innerHTML = all.map(function (w) { return '<li data-id="' + w.id + '"' + (learned[w.id] ? ' class="on"' : "") + "></li>"; }).join("");
  function updateTally() {
    var n = 0;
    Array.prototype.forEach.call(elTally.children, function (li) {
      var on = !!learned[li.getAttribute("data-id")];
      li.classList.toggle("on", on);
      if (on) n++;
    });
    elLabel.innerHTML = "Вивчено <b>" + n + "</b> з <b>" + all.length + "</b>";
  }

  /* ——— допоміжне ——— */
  function head(w) { return w.lem.split(",")[0]; }
  function formatLem(w) {
    var i = w.lem.indexOf(",");
    return i < 0 ? esc(w.lem) : esc(w.lem.slice(0, i)) + "<i>" + esc(w.lem.slice(i)) + "</i>";
  }
  function shuffle(arr, seed) {
    var a = arr.slice(), s = seed;
    function rnd() { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function visible() {
    var q = state.q.trim().toLowerCase();
    return all.filter(function (w) {
      if (prefs.set === "core" && !w.core) return false;
      if (prefs.set === "extra" && w.core) return false;
      if (state.cat !== "all" && w.cat !== state.cat) return false;
      if (prefs.status === "learned" && !learned[w.id]) return false;
      if (prefs.status === "learning" && learned[w.id]) return false;
      if (q && (w.lem + " " + w.mean + " " + w.deriv).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }

  function rowHtml(w) {
    var done = !!learned[w.id];
    var veil = prefs.veil && !revealed[w.id];
    var vAttr = veil ? ' tabindex="0" role="button" aria-label="Показати переклад"' : "";
    return '<li class="word' + (done ? " done" : "") + '" id="' + w.id + '">' +
      '<span class="lem la" lang="la">' + formatLem(w) + "</span>" +
      '<span class="mean' + (veil ? " veil" : "") + '"' + vAttr + ">" + esc(w.mean) + "</span>" +
      '<span class="deriv' + (veil ? " veil" : "") + '"' + vAttr + ">" + esc(w.deriv) + "</span>" +
      '<label class="learn"><input type="checkbox" data-id="' + w.id + '"' + (done ? " checked" : "") + '>' +
      '<span class="box"></span><svg viewBox="0 0 16 16" aria-hidden="true"><path pathLength="1" d="M3 8.5l3.2 3.2L13 4.5"/></svg>' +
      '<span class="sr-only">Вивчено: ' + esc(head(w)) + "</span></label></li>";
  }

  /* ——— список ——— */
  function render() {
    var list = visible();
    elShuffle.hidden = prefs.sort !== "random";
    if (!list.length) {
      elList.innerHTML = '<p class="noresult">Нічого не знайдено. Змініть пошук або фільтри.</p>';
      return;
    }
    if (prefs.sort === "topic") {
      var html = "";
      CATS.forEach(function (c) {
        var items = list.filter(function (w) { return w.cat === c.id; });
        if (!items.length) return;
        html += '<section class="wgroup" aria-labelledby="g-' + c.id + '"><h3 id="g-' + c.id + '">' + esc(c.name) +
          "<small>" + items.length + "</small></h3><ul class=\"words\" role=\"list\">" + items.map(rowHtml).join("") + "</ul></section>";
      });
      elList.innerHTML = html;
    } else {
      var arr = prefs.sort === "alpha"
        ? list.slice().sort(function (a, b) { return head(a).toLowerCase().localeCompare(head(b).toLowerCase(), "la"); })
        : shuffle(list, state.seed);
      elList.innerHTML = '<section class="wgroup"><ul class="words" role="list">' + arr.map(rowHtml).join("") + "</ul></section>";
    }
  }

  /* ——— теми ——— */
  function inSet(c) { return prefs.set === "all" || (prefs.set === "core" ? c.core : !c.core); }
  function renderChips() {
    var cats = CATS.filter(inSet);
    var total = 0;
    cats.forEach(function (c) { total += c.items.length; });
    var html = '<button type="button" class="chip" data-c="all" aria-pressed="' + (state.cat === "all") + '">Усі<small>' + total + "</small></button>";
    cats.forEach(function (c) {
      html += '<button type="button" class="chip" data-c="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + esc(c.name) + "<small>" + c.items.length + "</small></button>";
    });
    elChips.innerHTML = html;
  }
  elChips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    state.cat = b.getAttribute("data-c");
    renderChips();
    render();
  });

  /* ——— керування ——— */
  function syncSeg() {
    Array.prototype.forEach.call(document.querySelectorAll(".seg button"), function (b) {
      b.setAttribute("aria-pressed", String(String(prefs[b.getAttribute("data-k")]) === b.getAttribute("data-v")));
    });
  }
  document.querySelector(".options").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-k]");
    if (!b) return;
    var k = b.getAttribute("data-k"), v = b.getAttribute("data-v");
    prefs[k] = v === "true" ? true : v === "false" ? false : v;
    if (k === "veil") revealed = {};
    if (k === "set") { state.cat = "all"; renderChips(); }
    L.store.set("wprefs", prefs);
    syncSeg();
    render();
  });
  elShuffle.addEventListener("click", function () { state.seed = (state.seed * 7 + 13) % 100003; render(); });
  elQ.addEventListener("input", function () { state.q = elQ.value; render(); });

  /* ——— відмітки й відкриття перекладу ——— */
  elList.addEventListener("change", function (e) {
    var cb = e.target;
    if (!cb.matches || !cb.matches('input[type="checkbox"]')) return;
    var id = cb.getAttribute("data-id");
    if (cb.checked) learned[id] = true; else delete learned[id];
    L.store.set("learned", Object.keys(learned));
    var row = cb.closest(".word");
    row.classList.toggle("done", cb.checked);
    updateTally();
    if (prefs.status !== "all") setTimeout(render, 350);
  });

  function unveil(row) {
    var id = row.id;
    revealed[id] = true;
    Array.prototype.forEach.call(row.querySelectorAll(".veil"), function (el) {
      el.classList.remove("veil");
      el.removeAttribute("tabindex");
      el.removeAttribute("role");
      el.removeAttribute("aria-label");
    });
  }
  elList.addEventListener("click", function (e) {
    var v = e.target.closest(".veil");
    if (v) unveil(v.closest(".word"));
  });
  elList.addEventListener("keydown", function (e) {
    var v = e.target.closest && e.target.closest(".veil");
    if (v && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); unveil(v.closest(".word")); }
  });

  /* ——— посилання з текстів: #w-слово ——— */
  function gotoHash() {
    var id = (location.hash || "").slice(1);
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    Array.prototype.forEach.call(document.querySelectorAll(".word.is-target"), function (x) { x.classList.remove("is-target"); });
    el.classList.add("is-target");
    if (prefs.veil) unveil(el);
    el.scrollIntoView({ block: "center", behavior: L.reduced ? "auto" : "smooth" });
  }
  window.addEventListener("hashchange", function () {
    state.cat = "all"; prefs.status = "all"; prefs.set = "all"; state.q = ""; elQ.value = "";
    renderChips(); syncSeg(); render(); gotoHash();
  });

  renderChips();
  syncSeg();
  updateTally();
  render();
  gotoHash();
})();
