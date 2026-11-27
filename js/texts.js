/* Тексти: список, пошук, жанри, читання з перекладом, вимовою й знайомими словами. */
(function () {
  "use strict";
  var L = window.Latina, $ = L.$, esc = L.esc;

  var texts = (window.LATIN_TEXTS || []).slice();
  var CATS = [
    ["all", "Усі"], ["poetry", "Поезія"], ["prose", "Проза"], ["sayings", "Афоризми"],
    ["sacred", "Біблія й молитви"], ["hymns", "Гімни й пісні"], ["prof", "Право й медицина"]
  ];
  var ERAS = { antique: "Антична доба", late: "Пізня антична доба", medieval: "Середньовіччя", modern: "Новий час" };

  var prefs = L.store.get("prefs", { pron: "off", veil: false, kw: true });
  var state = { q: "", cat: "all", id: null };

  texts.forEach(function (t) {
    t._s = (t.title + " " + t.author + " " + t.work + " " + t.lines.map(function (l) { return l.join(" "); }).join(" ")).toLowerCase();
  });
  var byId = {};
  texts.forEach(function (t) { byId[t.id] = t; });

  var elIndex = $("#index"), elReading = $("#reading"), elChips = $("#chips"), elQ = $("#q");

  function filtered() {
    var q = state.q.trim().toLowerCase();
    return texts.filter(function (t) {
      return (state.cat === "all" || t.cat === state.cat) && (!q || t._s.indexOf(q) >= 0);
    });
  }

  function isLatin(s) { return !/[А-Яа-яІіЇїЄєҐґ]/.test(s); }

  /* ——— жанри ——— */
  function renderChips() {
    elChips.innerHTML = CATS.map(function (c) {
      var n = c[0] === "all" ? texts.length : texts.filter(function (t) { return t.cat === c[0]; }).length;
      return '<button type="button" class="chip" data-c="' + c[0] + '" aria-pressed="' + (state.cat === c[0]) + '">' + c[1] + "<small>" + n + "</small></button>";
    }).join("");
  }

  /* ——— список ——— */
  function renderIndex() {
    var list = filtered();
    $("#indexCount").textContent = list.length === texts.length ? "Усі тексти: " + texts.length + ". Прокрутіть список." : "Знайдено " + list.length + " з " + texts.length;
    if (!list.length) {
      elIndex.innerHTML = '<li class="empty">Нічого не знайдено. Спробуйте інше слово або жанр «Усі».</li>';
      return;
    }
    elIndex.innerHTML = list.map(function (t) {
      return '<li><a href="#' + t.id + '"' + (t.id === state.id ? ' aria-current="true"' : "") + '>' +
        '<span class="t" lang="' + (isLatin(t.title) ? "la" : "uk") + '">' + esc(t.title) + "</span>" +
        '<span class="m">' + esc(t.author) + " · " + esc(t.work) + "</span></a></li>";
    }).join("");
  }

  /* ——— читання ——— */
  function render(id) {
    var t = byId[id];
    if (!t) return;
    state.id = id;
    L.currentId = t.id;
    L.store.set("last", { id: t.id, title: t.title });
    L.renderBookmark(t.id);

    var list = filtered();
    var pool = list.some(function (x) { return x.id === id; }) ? list : texts;
    var pos = pool.map(function (x) { return x.id; }).indexOf(id);
    var prev = pool[pos - 1], next = pool[pos + 1];

    var verse = t.form === "verse";
    var pron = prefs.pron;
    var lines = t.lines.map(function (pair, i) {
      var lat = pair[0], uk = pair[1], src = pair[2];
      var num = verse && (i + 1) % 5 === 0 ? i + 1 : "";
      return '<li class="pair"><span class="n" aria-hidden="true">' + num + '</span><div>' +
        '<p class="la" lang="la">' + L.markWords(lat, prefs.kw) + "</p>" +
        (pron !== "off" ? '<p class="rd" lang="uk" aria-label="Вимова">' + esc(window.LatinReading.convert(lat, pron)) + "</p>" : "") +
        '<p class="uk' + (prefs.veil ? " veil" : "") + '"' + (prefs.veil ? ' tabindex="0" role="button" aria-label="Показати переклад"' : "") + ">" + esc(uk) + "</p>" +
        (src ? '<p class="src">' + esc(src) + "</p>" : "") +
        "</div></li>";
    }).join("");

    var meta = [esc(t.work), esc(t.date)];
    if (t.meter) meta.push(esc(t.meter));

    elReading.innerHTML =
      '<h2 lang="' + (isLatin(t.title) ? "la" : "uk") + '">' + esc(t.title) + "</h2>" +
      '<p class="byline"><b>' + esc(t.author) + "</b> · " + meta.join(" · ") + "</p>" +
      '<p class="era-tag">' + ERAS[t.era] + "</p>" +
      (prefs.veil ? '<p style="margin-top:1rem"><button class="btn" id="revealAll" type="button">Відкрити весь переклад</button></p>' : "") +
      '<ol class="lines' + (t.form === "list" ? " lines--list" : "") + (prefs.kw ? "" : " nokw") + '">' + lines + "</ol>" +
      '<p class="note"><b>Довідка.</b> ' + esc(t.note) + "</p>" +
      '<nav class="prevnext" aria-label="Сусідні тексти">' +
      (prev ? '<a class="prev" href="#' + prev.id + '"><small>Попередній</small><span lang="' + (isLatin(prev.title) ? "la" : "uk") + '">' + esc(prev.title) + "</span></a>" : "") +
      (next ? '<a class="next" href="#' + next.id + '"><small>Наступний</small><span lang="' + (isLatin(next.title) ? "la" : "uk") + '">' + esc(next.title) + "</span></a>" : "") +
      "</nav>";

    document.title = t.title + " — " + t.author + ": Латина";
    renderIndex();
    var cur = elIndex.querySelector('[aria-current="true"]');
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest" });
  }

  /* ——— керування ——— */
  function syncSeg() {
    Array.prototype.forEach.call(document.querySelectorAll(".seg button"), function (b) {
      var k = b.getAttribute("data-k"), v = b.getAttribute("data-v");
      b.setAttribute("aria-pressed", String(String(prefs[k]) === v));
    });
  }

  document.querySelector(".options").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-k]");
    if (!b) return;
    var k = b.getAttribute("data-k"), v = b.getAttribute("data-v");
    prefs[k] = v === "true" ? true : v === "false" ? false : v;
    L.store.set("prefs", prefs);
    syncSeg();
    render(state.id);
  });

  elChips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    state.cat = b.getAttribute("data-c");
    renderChips();
    renderIndex();
  });

  elQ.addEventListener("input", function () {
    state.q = elQ.value;
    renderIndex();
  });

  // відкриття закритого перекладу
  function reveal(el) {
    el.classList.remove("veil");
    el.removeAttribute("tabindex");
    el.removeAttribute("role");
    el.removeAttribute("aria-label");
  }
  elReading.addEventListener("click", function (e) {
    var v = e.target.closest(".uk.veil");
    if (v) { reveal(v); return; }
    if (e.target.id === "revealAll") {
      Array.prototype.forEach.call(elReading.querySelectorAll(".uk.veil"), reveal);
    }
  });
  elReading.addEventListener("keydown", function (e) {
    var v = e.target.closest && e.target.closest(".uk.veil");
    if (v && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); reveal(v); }
  });

  /* ——— адреса й початок ——— */
  function fromHash() {
    var id = decodeURIComponent((location.hash || "").slice(1));
    return byId[id] ? id : null;
  }
  window.addEventListener("hashchange", function () {
    var id = fromHash();
    if (!id) return;
    render(id);
    if (window.innerWidth <= 980 && elReading.scrollIntoView) elReading.scrollIntoView({ behavior: L.reduced ? "auto" : "smooth", block: "start" });
  });

  var last = L.store.get("last", null);
  var startId = fromHash() || (last && byId[last.id] ? last.id : texts[0].id);
  renderChips();
  syncSeg();
  render(startId);
})();
