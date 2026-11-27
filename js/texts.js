/* Тексти: список, пошук, жанр, читання з перекладом, вимовою й знайомими словами. */
(function () {
  "use strict";
  var L = window.Latina, $ = L.$, esc = L.esc;

  var texts = (window.LATIN_TEXTS || []).slice();
  var CATS = [
    ["all", "Усі жанри"], ["poetry", "Поезія"], ["prose", "Проза"], ["sayings", "Афоризми"],
    ["sacred", "Біблія й молитви"], ["hymns", "Гімни й пісні"], ["prof", "Право й медицина"]
  ];
  var ERAS = { antique: "Антична доба", late: "Пізня антична доба", medieval: "Середньовіччя", modern: "Новий час" };

  var saved = L.store.get("prefs", {});
  var prefs = { pron: saved.pron || "off", veil: !!saved.veil, kw: saved.kw !== false };
  var state = { q: "", cat: "all", id: null };

  texts.forEach(function (t) {
    t._s = (t.title + " " + t.author + " " + t.work + " " + t.lines.map(function (l) { return l.join(" "); }).join(" ")).toLowerCase();
  });
  var byId = {};
  texts.forEach(function (t) { byId[t.id] = t; });

  var elIndex = $("#index"), elReading = $("#reading"), elGenre = $("#genre"), elPron = $("#pron"), elQ = $("#q");

  function filtered() {
    var q = state.q.trim().toLowerCase();
    return texts.filter(function (t) {
      return (state.cat === "all" || t.cat === state.cat) && (!q || t._s.indexOf(q) >= 0);
    });
  }

  function isLatin(s) { return !/[А-Яа-яІіЇїЄєҐґ]/.test(s); }

  /* ——— жанри (випадаючий список) ——— */
  function renderGenres() {
    elGenre.innerHTML = CATS.map(function (c) {
      var n = c[0] === "all" ? texts.length : texts.filter(function (t) { return t.cat === c[0]; }).length;
      return '<option value="' + c[0] + '">' + c[1] + " (" + n + ")</option>";
    }).join("");
    elGenre.value = state.cat;
  }

  /* ——— список ——— */
  function renderIndex() {
    var list = filtered();
    $("#indexCount").textContent = list.length === texts.length ? "Усі тексти: " + texts.length + ". Прокрутіть список." : "Знайдено " + list.length + " з " + texts.length;
    if (!list.length) {
      elIndex.innerHTML = '<li class="empty">Нічого не знайдено. Спробуйте інше слово або «Усі жанри».</li>';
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
  function syncControls() {
    elPron.value = prefs.pron;
    Array.prototype.forEach.call(document.querySelectorAll(".toolbar button[data-k]"), function (b) {
      b.setAttribute("aria-pressed", String(!!prefs[b.getAttribute("data-k")]));
    });
  }

  document.querySelector(".toolbar").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-k]");
    if (!b) return;
    var k = b.getAttribute("data-k");
    prefs[k] = !prefs[k];
    L.store.set("prefs", prefs);
    syncControls();
    render(state.id);
  });

  elPron.addEventListener("change", function () {
    prefs.pron = elPron.value;
    L.store.set("prefs", prefs);
    render(state.id);
  });

  elGenre.addEventListener("change", function () {
    state.cat = elGenre.value;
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
  renderGenres();
  syncControls();
  render(startId);
})();
