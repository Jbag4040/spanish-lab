/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What is true of Spanish and of no other language: how a word divides into syllables, which one is strong, how it sounds
 * to somebody who reads English, the forms of verbs, nouns and adjectives, numbers, and which dictionary word a word in a
 * sentence is a form of. Pure functions; tests/spanishtest.js runs them.
 * One variety throughout: everyday Latin American Spanish, with "ustedes" and with c and z said as s. */
(function (g) {
  "use strict";
  const STRONG = "aeoáéó", WEAK = "iuü", HARD = "íú", VOWELS = STRONG + WEAK + HARD;
  const plain = (s) => s.normalize("NFD").replace(/[\u0300\u0301\u0302\u0308]/g, "").normalize("NFC"); /* keeps the ñ */
  const isV = (c) => VOWELS.includes(c);

  /* A word as units: consonant sounds, and vowels that belong together ("ie" in tienda, not "ía" in día). */
  function units(word) {
    const w = word.toLowerCase(), out = [];
    for (let i = 0; i < w.length;) {
      const two = w.slice(i, i + 2), next = w[i + 2] || "";
      if (["ch", "ll", "rr"].includes(two)) { out.push({ c: two }); i += 2; continue; }
      if ((two === "qu" || two === "gu") && /[eiéí]/.test(next)) { out.push({ c: two }); i += 2; continue; }
      if (isV(w[i]) || (w[i] === "y" && (i === w.length - 1 || !isV(w[i + 1])))) {
        let v = w[i++];
        while (i < w.length) {
          const c = w[i], y = c === "y" && i === w.length - 1, a = v[v.length - 1];
          if (y) { v += c; i++; break; }
          if (!isV(c) || HARD.includes(c) || HARD.includes(a)) break;
          if (STRONG.includes(a) && STRONG.includes(c)) break;
          if (a === c || v.length === 3) break;
          v += c; i++;
        }
        out.push({ v }); continue;
      }
      out.push({ c: w[i++] });
    }
    return out;
  }
  const PAIR = /^[pbtdcgfk][rl]$/, NOT = new Set(["dl", "tl"]);
  /** The syllables of one word, each as its units. */
  function split(word) {
    const u = units(word), at = u.map((x, i) => (x.v ? i : -1)).filter((i) => i >= 0);
    if (at.length < 2) return [u];
    const cuts = [];
    for (let n = 0; n < at.length - 1; n++) {
      const between = at[n + 1] - at[n] - 1, last = u[at[n + 1] - 1], but = u[at[n + 1] - 2];
      if (!between) cuts.push(at[n + 1]);
      else if (between === 1) cuts.push(at[n + 1] - 1);
      else cuts.push(at[n + 1] - (PAIR.test(but.c + last.c) && !NOT.has(but.c + last.c) ? 2 : 1));
    }
    return [0, ...cuts].map((from, i) => u.slice(from, cuts[i] === undefined ? u.length : cuts[i]));
  }
  const text = (syl) => syl.map((x) => x.c || x.v).join("");
  const syllables = (word) => split(word).map(text);
  /** Which syllable is strong, counted from 0: the one with the accent mark; or else the last but one after a vowel, n or s,
   * and the last after anything else. */
  function stress(word) {
    const s = syllables(word), marked = s.findIndex((x) => /[áéíóú]/.test(x));
    if (marked >= 0) return marked;
    return s.length === 1 ? 0 : /[aeiouns]$/.test(word.toLowerCase()) ? s.length - 2 : s.length - 1;
  }
  /** "010" for mañana: 1 is the strong one. null for a word of one syllable or for several words. */
  function beats(word) {
    if (!/^[a-záéíóúüñ]+$/i.test(word)) return null;
    const n = syllables(word).length, at = stress(word);
    return n < 2 || n > 5 ? null : Array.from({ length: n }, (_, i) => (i === at ? "1" : "0")).join("");
  }

  /* ── how it sounds, for eyes that read English ── */
  const SAY = { a: "ah", e: "eh", i: "ee", o: "oh", u: "oo", y: "ee", ai: "eye", ay: "eye", ei: "ay", ey: "ay", oi: "oy", oy: "oy", au: "ow", eu: "ehw", ou: "oh", ia: "yah", ie: "yeh", io: "yoh", iu: "yoo", ua: "wah", ue: "weh", ui: "wee", uy: "wee", uo: "woh", uai: "wye", uay: "wye", iai: "yai", iei: "yay", uei: "way", uey: "way" };
  const ODD = { méxico: "MEH-hee-koh", mexicano: "meh-hee-KAH-noh", mexicana: "meh-hee-KAH-nah", internet: "een-tehr-NEHT" };
  function sayWord(word) {
    const w = word.toLowerCase();
    if (ODD[w]) return ODD[w];
    const parts = split(w), at = stress(w), all = parts.flat();
    let n = 0;
    const out = parts.map((syl) => syl.map((x) => {
      const i = n++, next = all[i + 1], v = next && next.v ? plain(next.v)[0] : "";
      if (x.v) { const p = plain(x.v); return SAY[p] || [...p].map((c) => SAY[c]).join(""); }
      switch (x.c) {
        case "c": return /[ei]/.test(v) ? "s" : "k";
        case "z": return "s"; case "qu": return "k"; case "gu": return "gh"; /* "gee" would be read as "jee" */ case "h": return "";
        case "g": return /[ei]/.test(v) ? "h" : "g";
        case "j": return "h"; case "ll": return "y"; case "ñ": return "ny"; case "v": return "b"; case "x": return i ? "ks" : "s"; case "w": return "w";
        case "r": return i ? "r" : "rr"; /* rolled at the start of a word */
        default: return x.c;
      }
    }).join(""));
    return out.map((s, i) => (i === at && out.length > 1 ? s.toUpperCase() : s)).join("-").replace(/hh/gi, (x) => x[0]);
  }
  const sounds = (t) => t.replace(/[¿?¡!.,…]/g, "").split(/\s+/).filter(Boolean).map(sayWord).join(" ");

  /* ── forms ── */
  const MANY = { país: "países", joven: "jóvenes", examen: "exámenes", imagen: "imágenes", orden: "órdenes", volumen: "volúmenes", resumen: "resúmenes", origen: "orígenes", carácter: "caracteres", currículum: "currículums", clóset: "clósets" };
  const plural = (w) => MANY[w] || (/[aeiouáéó]$/.test(w) ? w + "s" : /z$/.test(w) ? w.slice(0, -1) + "ces" : /[áéíóú][ns]$/.test(w) ? plain(w) + "es" : /[^áéíóú]s$/.test(w) && syllables(w).length > 1 && stress(w) < syllables(w).length - 1 ? w : w + "es");
  function adjective(w) {
    if (/o$/.test(w)) { const s = w.slice(0, -1); return [s + "a", s + "os", s + "as"]; }
    if (/(or|és|án|ón|ñol)$/.test(w) && w !== "mejor" && w !== "peor" && w !== "mayor" && w !== "menor") { const p = plain(w); return [p + "a", p + "es", p + "as"]; }
    return [plural(w)];
  }
  const END = { a: ["o", "as", "a", "amos", "an"], e: ["o", "es", "e", "emos", "en"], i: ["o", "es", "e", "imos", "en"] };
  /** The five forms of the present: yo, tú, él, nosotros, ellos. `change`: "ue" for poder, puedo; "ie" for querer, quiero; "i" for pedir, pido. */
  function present(verb, change) {
    const base = verb.replace(/se$/, ""), kind = plain(base).slice(-2, -1), stem = base.slice(0, -2);
    const other = change ? stem.replace(change === "ue" ? /[ou](?=[^aeiou]*$)/ : /e(?=[^aeiou]*$)/, change) : stem;
    return END[kind].map((e, i) => (i === 3 ? stem : other) + e);
  }
  const SELF = ["me", "te", "se", "nos", "se"];

  /* ── past, going on, and asking: the forms A2 needs, for every verb ── */
  const PAST = { seguir: "seguí seguiste siguió seguimos siguieron", conseguir: "conseguí conseguiste consiguió conseguimos consiguieron", ser: "fui fuiste fue fuimos fueron", ir: "fui fuiste fue fuimos fueron", dar: "di diste dio dimos dieron", ver: "vi viste vio vimos vieron", hacer: "hice hiciste hizo hicimos hicieron", decir: "dije dijiste dijo dijimos dijeron", traer: "traje trajiste trajo trajimos trajeron", "reír": "reí reíste rio reímos rieron", "sonreír": "sonreí sonreíste sonrió sonreímos sonrieron", "oír": "oí oíste oyó oímos oyeron" };
  const STEM = { mantener: "mantuv", proponer: "propus", suponer: "supus", producir: "produj", traducir: "traduj", reducir: "reduj", estar: "estuv", tener: "tuv", poder: "pud", poner: "pus", saber: "sup", querer: "quis", venir: "vin", haber: "hub", andar: "anduv" };
  const DONE = { proponer: "propuesto", suponer: "supuesto", describir: "descrito", descubrir: "descubierto", resolver: "resuelto", hacer: "hecho", decir: "dicho", ver: "visto", escribir: "escrito", abrir: "abierto", poner: "puesto", volver: "vuelto", devolver: "devuelto", romper: "roto", morir: "muerto", "freír": "frito", ir: "ido" };
  const GOING = { seguir: "siguiendo", conseguir: "consiguiendo", ir: "yendo", decir: "diciendo", venir: "viniendo", poder: "pudiendo", "reír": "riendo", "oír": "oyendo" };
  const WILL = { tener: "tendr", poner: "pondr", venir: "vendr", salir: "saldr", poder: "podr", querer: "querr", saber: "sabr", haber: "habr", hacer: "har", decir: "dir", mantener: "mantendr", proponer: "propondr" }, WE = { ir: "vaya", ser: "sea", estar: "este", dar: "de", saber: "sepa", ver: "vea", dormir: "durma", morir: "muera" };
  const ASK = { ir: "vaya vayan", ser: "sea sean", estar: "esté estén", dar: "dé den", saber: "sepa sepan" }, DO = { hacer: "haz", decir: "di", poner: "pon", salir: "sal", tener: "ten", venir: "ven", ir: "ve" };
  /** What a verb can also look like. five: its present; the vowel that changes in it changes here too. */
  function later(verb, five) {
    const self = /se$/.test(verb), base = verb.replace(/se$/, ""), kind = plain(base).slice(-2, -1), stem = base.slice(0, -2), vowel = /[aeiouáéíóú]$/.test(stem) && !/[gq]u$/.test(stem);
    const bare = five.map((f) => f.split(" ").pop()), narrow = kind === "i" ? (/(ie|i)[^aeiou]+(e|o)$/.test(bare[0]) && /e[^aeiou]+$/.test(stem) ? stem.replace(/e([^aeiou]+)$/, "i$1") : /o[^aeiou]+$/.test(stem) && /ue/.test(bare[0]) ? stem.replace(/o([^aeiou]+)$/, "u$1") : stem) : stem;
    const soft = stem.replace(/c$/, "qu").replace(/g$/, "gu").replace(/z$/, "c");
    const past = PAST[base] ? PAST[base].split(" ") : STEM[base] ? ["e", "iste", "o", "imos", /j$/.test(STEM[base]) ? "eron" : "ieron"].map((e) => STEM[base] + e) : kind === "a" ? [soft + "é", stem + "aste", stem + "ó", stem + "amos", stem + "aron"]
      : vowel ? [stem + "í", stem + "íste", stem + "yó", stem + "ímos", stem + "yeron"] : [stem + "í", stem + "iste", narrow + "ió", stem + "imos", narrow + "ieron"];
    const was = base === "ser" ? ["era", "eras", "era", "éramos", "eran"] : base === "ir" ? ["iba", "ibas", "iba", "íbamos", "iban"] : base === "ver" ? ["veía", "veías", "veía", "veíamos", "veían"] : kind === "a" ? ["aba", "abas", "aba", "ábamos", "aban"].map((e) => stem + e) : ["ía", "ías", "ía", "íamos", "ían"].map((e) => stem + e);
    const done = DONE[base] || stem + (kind === "a" ? "ado" : vowel ? "ído" : "ido"), going = GOING[base] || (kind === "a" ? stem + "ando" : vowel ? stem + "yendo" : narrow + "iendo");
    const ask = ASK[base] ? ASK[base].split(" ") : (() => { const r = bare[0].replace(/o$/, ""), x = kind === "a" ? r.replace(/c$/, "qu").replace(/g$/, "gu").replace(/z$/, "c") + "e" : r + "a"; return [x, x + "n"]; })();
    const mine = (list) => (self ? list.map((f, i) => SELF[i] + " " + f) : list);
    const out = [...mine(past), ...mine(was), done, going, ...ask, ask[0] + "s"];
    if (DO[base]) out.push(DO[base]);
    /* What will be, what would be, and what one wants, doubts or hopes: hablaré, hablaría, hablemos, hablara. */
    const root = WILL[base] || plain(base), end = kind === "i" && !WILL[base] ? narrow : stem;
    out.push(...mine(["é", "ás", "á", "emos", "án"].map((e) => root + e)), ...mine(["ía", "ías", "ía", "íamos", "ían"].map((e) => root + e)));
    out.push(...mine([(WE[base] || (/(go|zco|yo)$/.test(bare[0]) ? ask[0] : end.replace(...(kind === "a" ? [/c$/, "qu"] : [/$/, ""])).replace(...(kind === "a" ? [/g$/, "gu"] : [/(?!)/, ""])).replace(...(kind === "a" ? [/z$/, "c"] : [/(?!)/, ""])) + (kind === "a" ? "e" : "a"))) + "mos"]).map((x) => (self ? x.replace(/^me /, "nos ") : x)));
    if (self) out.push(...[ask[0], ask[0] + "s", ask[1]].map((f, i) => ["se", "te", "se"][i] + " " + f), "me " + ask[0]);
    const they = past[4].replace(/ron$/, "");
    out.push(...mine([they + "ra", they + "ras", they + "ra", they.replace(/a$/, "á").replace(/e$/, "é") + "ramos", they + "ran"]));
    if (/o$/.test(done)) out.push(done.replace(/o$/, "a"), done + "s", done.replace(/o$/, "as"));
    /* With the little words at the end: verlo, dígame, siéntese, ayúdame, mirándolo. */
    const strong = (f) => {
      if (/[áéíóú]/.test(f)) return f;
      const parts = split(f), at = stress(f), flat = (l) => l.flat().map((x) => x.v || x.c).join(""), syl = parts[at], lead = syl.slice(0, syl.findIndex((x) => x.v)), i = flat(parts.slice(0, at)).length + flat([lead]).length, rest = syl.find((x) => x.v).v, m = rest.match(/[aeo]/) || rest.match(/[iu](?!.*[iu])/);
      return m ? f.slice(0, i + m.index) + { a: "á", e: "é", i: "í", o: "ó", u: "ú" }[m[0]] + f.slice(i + m.index + 1) : f;
    };
    const little = self ? ["me", "te", "se", "nos"] : ["me", "te", "lo", "la", "los", "las", "le", "les", "nos"], tu = DO[base] || bare[2];
    for (const x of little) {
      out.push(base + x, strong(going) + x);
      const many = (f) => split(f).length > 1;
      if (x !== "te" || self) { out.push((many(ask[0]) ? strong(ask[0]) : plain(ask[0])) + x, strong(ask[1]) + x); }
      if (x !== "se") out.push((many(tu) ? strong(tu) : tu) + x);
    }
    return out;
  }

  /* ── numbers ── */
  const ONES = "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve".split(" ");
  const TENS = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"], HUNDREDS = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
  /** A number up to a million, as it is said. */
  function number(n) {
    if (n < 30) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " y " + ONES[n % 10] : "");
    if (n === 100) return "cien";
    if (n < 1000) return HUNDREDS[Math.floor(n / 100)] + (n % 100 ? " " + number(n % 100) : "");
    const t = Math.floor(n / 1000), before = t === 1 ? "" : number(t).replace(/veintiuno$/, "veintiún").replace(/ y uno$/, " y un") + " ";
    return before + "mil" + (n % 1000 ? " " + number(n % 1000) : "");
  }

  /* ── the dictionary, and finding a word of a sentence in it ── */
  const WORDS = new Map(), TOPICS = {}, FORMS = new Map(), NAMES = new Set();
  const RUN = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:~[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)?/g;
  let longest = 1;
  const MORE = [];
  /** Forms of a word that no rule makes: forms("morir", "murió, murieron"). */
  const forms = (key, list) => MORE.push([key, list.split(",").map((x) => x.trim())]);
  const form = (f, key) => { if (!FORMS.has(f)) FORMS.set(f, key); longest = Math.max(longest, f.split(" ").length); };
  /** Words of a topic, one on each line:  Spanish ; English ; picture ; kind
   * A noun is written with its article: "la casa". kind: adj, or v (a regular verb), v:ue, v:ie, v:i (the vowel changes), or v with the
   * five forms of the present written out; "+ …" adds forms, for any kind of word; fn marks a little word.
   * Two words spelled alike get a name after ~, which is part of the key and never shown: "la mañana~morning". */
  function add(topic, lines) {
    TOPICS[topic] = (TOPICS[topic] || []).concat(lines.trim().split("\n").map((line) => {
      const [full, en, pic, kind = ""] = line.split(";").map((x) => x.trim()), noun = full.match(/^(el|la|los|las) (.+)$/), key = noun && !/fn/.test(kind) ? noun[2] : full, es = key.split("~")[0];
      if (WORDS.has(key)) throw new Error("already in the dictionary: " + key);
      const w = { key, es, art: noun && !/fn/.test(kind) ? noun[1] : "", en, topic, fn: /\bfn\b/.test(kind) }, [main, more] = kind.split("+").map((x) => x.trim());
      WORDS.set(key, w);
      if (pic) { g.PICS = g.PICS || {}; g.PICS[en] = g.PICS[en] || pic; }
      if (w.art && !/^l[oa]s$/.test(w.art) && !/[ ~]/.test(key)) w.forms = [plural(key)];
      else if (main === "adj") w.forms = adjective(key);
      else if (/^v\b/.test(main || "")) {
        const own = main.slice(1).trim().split(" ").filter((x) => x && !x.startsWith(":")), five = own.length === 5 ? own : present(key, (main.match(/^v:(\w+)/) || [])[1]);
        w.verb = /se$/.test(key) ? five.map((f, i) => SELF[i] + " " + f) : five;
        w.forms = [...w.verb, ...(/se$/.test(key) ? ["me", "te", "se", "nos"].map((x) => key.slice(0, -2) + x) : [])];
      } else w.forms = [];
      if (more) w.forms.push(...more.split(",").map((x) => x.trim()));
      return w;
    }));
  }
  /** After all words are in: the forms, then the words themselves, which come first when both are spelled alike. */
  function index() {
    for (const w of TOPICS.core || []) { WORDS.delete(w.key); WORDS.set(w.key, w); } /* little words stand last in lists */
    FORMS.clear(); longest = 1; for (const w of WORDS.values()) if (w.key === w.es) { FORMS.set(w.es.toLowerCase(), w.key); longest = Math.max(longest, w.es.split(" ").length); } for (const w of WORDS.values()) for (const f of w.forms || []) form(f, w.key);
    for (const w of WORDS.values()) if (w.verb && w.key === w.es) for (const f of later(w.es, w.verb)) form(f, w.key);
    for (const [k, list] of MORE) for (const f of list) form(f, k);
  }
  /** A text in pieces: { t, k } for a word, k being the dictionary word it is a form of (or itself, if there is none), and { t, sep: true }
   * between words. Words that belong together ("buenos días", "me levanto") are one piece. */
  function split_(t) {
    const out = [], runs = [...String(t).matchAll(RUN)].map((m) => ({ t: m[0], at: m.index }));
    let end = 0;
    for (let i = 0; i < runs.length;) {
      let n = Math.min(longest, runs.length - i), key = null;
      for (; n > 0; n--) {
        const part = runs.slice(i, i + n), last = part[n - 1], raw = t.slice(part[0].at, last.at + last.t.length);
        if (n > 1 && !/^[\p{L} ]+$/u.test(raw)) continue;
        const [bare, told] = raw.split("~"); key = told && WORDS.has(`${bare.toLowerCase()}~${told}`) ? `${bare.toLowerCase()}~${told}` : told || FORMS.get(bare.toLowerCase()) || null;
        if (key || n === 1) break;
      }
      const last = runs[i + n - 1], from = runs[i].at, to = last.at + last.t.length;
      if (from > end) out.push({ t: t.slice(end, from), sep: true });
      const shown = t.slice(from, to).split("~")[0];
      out.push({ t: shown, k: key || shown.toLowerCase(), known: !!key }); end = to; i += n;
    }
    if (end < t.length) out.push({ t: t.slice(end), sep: true });
    return out;
  }
  const clean = (t) => t.replace(/~[\p{L}]+/gu, "");
  /** The dictionary words a sentence uses. */
  const wordsOf = (t) => [...new Set(split_(t).filter((x) => x.known && WORDS.has(x.k)).map((x) => x.k))];
  /** Words of a sentence that are neither in the dictionary nor a name: the tests want none. */
  const strangers = (t) => split_(t).filter((x) => !x.sep && !x.known && !NAMES.has(x.t) && !NAMES.has(x.t.toLowerCase())).map((x) => x.t);

  g.Spanish = { plain, syllables, stress, beats, sounds, plural, adjective, present, later, forms, number, add, index, split: split_, clean, wordsOf, strangers, names: (s) => s.split(" ").forEach((n) => NAMES.add(n)), WORDS, TOPICS, FORMS, NAMES };
})(typeof window !== "undefined" ? window : globalThis);
