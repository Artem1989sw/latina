/* Спрощена українська транскрипція латинської вимови.
   Режими: "classic" — класична (І ст. до н. е.), "church" — церковна (італійська).
   Наголос і довгота голосних не позначаються: для цього потрібні словники. */
(function () {
  "use strict";

  var VOWELS = "aeiouy";
  var MAP = {
    a: "а", b: "б", c: "к", d: "д", e: "е", f: "ф", g: "ґ", h: "г", i: "і", k: "к",
    l: "л", m: "м", n: "н", o: "о", p: "п", q: "к", r: "р", s: "с", t: "т", u: "у",
    v: "в", x: "кс", y: "і", z: "дз", J: "й"
  };
  var SPECIAL = {
    classic: { mihi: "міхі", nihil: "ніхіль" },
    church: { mihi: "міки", nihil: "нікіль" }
  };
  // слова, де oe/ae не є дифтонгом
  var HIATUS = /^(poet|poem|aer|aeris|aere)/;

  function isV(c) { return !!c && VOWELS.indexOf(c) >= 0; }

  function convertWord(raw, church) {
    var s = raw.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/j/g, "i");
    var special = SPECIAL[church ? "church" : "classic"][s];
    if (special) return special;
    if (!/[aeiouy]/.test(s)) return raw; // абревіатури, наприклад SPQR

    var out = [];
    var n = s.length;
    var i = 0;
    var hiatus = HIATUS.test(s);
    function at(k) { return k >= 0 && k < n ? s[k] : ""; }
    function soft(k) { // чи м’який голосний після c/g
      var a = at(k), b = at(k + 1);
      if (a === "e" || a === "i" || a === "y") return true;
      if (!hiatus && (a === "a" || a === "o") && b === "e") return true;
      return false;
    }

    while (i < n) {
      var c = s[i], c1 = at(i + 1), c2 = at(i + 2);

      // i як приголосний (j): на початку перед голосним або між голосними
      if (c === "i" && isV(c1) && (i === 0 || isV(at(i - 1)))) { out.push("J"); i++; continue; }

      // дифтонги
      if (c === "a" && c1 === "e" && !hiatus) { out.push(church ? "е" : "ай"); i += 2; continue; }
      if (c === "o" && c1 === "e" && !hiatus) { out.push(church ? "е" : "ой"); i += 2; continue; }

      // диграфи
      if (c === "c" && c1 === "h") { out.push(church ? "к" : "х"); i += 2; continue; }
      if (c === "p" && c1 === "h") { out.push("ф"); i += 2; continue; }
      if (c === "t" && c1 === "h") { out.push("т"); i += 2; continue; }
      if (c === "r" && c1 === "h") { out.push("р"); i += 2; continue; }
      if (c === "q" && c1 === "u") { out.push("кв"); i += 2; continue; }
      if (c === "g" && c1 === "u" && isV(c2) && at(i - 1) === "n") { out.push("ґв"); i += 2; continue; }

      // c
      if (c === "c") {
        if (church && soft(i + 1)) { out.push("ч"); i++; continue; }
        out.push("к"); i++; continue;
      }
      // sc перед м’яким голосним у церковній вимові: ш
      if (church && c === "s" && c1 === "c" && soft(i + 2)) { out.push("ш"); i += 2; continue; }

      // g
      if (c === "g") {
        if (church && soft(i + 1)) { out.push("дж"); i++; continue; }
        if (c1 === "n") { out.push(church ? "нь" : "ґн"); i += 2; continue; }
        out.push("ґ"); i++; continue;
      }

      // h: у церковній вимові не читається
      if (c === "h") { if (!church) out.push("г"); i++; continue; }

      // ti + голосний → ці (церковна), крім s/t/x перед ti
      if (church && c === "t" && c1 === "i" && isV(c2)) {
        var prev = at(i - 1);
        if (prev !== "s" && prev !== "t" && prev !== "x") { out.push("ц"); i++; continue; }
      }

      out.push(MAP[c] !== undefined ? MAP[c] : c);
      i++;
    }

    var res = out.join("")
      .replace(/Jа/g, "я").replace(/Jу/g, "ю").replace(/Jе/g, "є")
      .replace(/J/g, "й");
    if (raw.charAt(0) !== raw.charAt(0).toLowerCase()) res = res.charAt(0).toUpperCase() + res.slice(1);
    return res;
  }

  function convertText(text, mode) {
    var church = mode === "church";
    return text.replace(/[A-Za-zÀ-ɏ]+/g, function (w) { return convertWord(w, church); });
  }

  window.LatinReading = { convert: convertText, convertWord: convertWord };
})();
