/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What the practice sheets and the writing pages hold (js/sheets.js, js/writeviews.js).
 * sets: id | title | what to write, separated by spaces | kind ("letter", "vowel" for the accents, "mark", "number")
 * alike: letters that are easily confused | what tells them apart. words, lines: text | meaning | picture
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Spanish here. */
(function (g) {
  "use strict";
  const rows = (t) => t.trim().split("\n").map((l) => l.split("|").map((x) => x.trim()));
  const NAMES = new Map(g.DRILLS.es.chant.names.map((x) => [x.show, x])), S = g.Spanish;
  const SOUND = { A: "ah", B: "b", C: "k, or s before e and i", D: "d", E: "eh", F: "f", G: "g, or a strong h before e and i", H: "silent", I: "ee", J: "a strong h", K: "k", L: "l", M: "m", N: "n", Ñ: "ny", O: "oh", P: "p", Q: "k, always with u", R: "one tap; a roll at the start", S: "s", T: "t", U: "oo", V: "b", W: "w", X: "ks", Y: "y", Z: "s" };
  const PIC = Object.fromEntries("A🌳 B🚢 C🏠 D☝️ E🐘 F🌸 G🐱 H🍃 I🏝️ J🌷 K⚖️ L🌙 M✋ N☁️ Ñ🐦 O👁️ P🍞 Q🧀 R🐭 S☀️ T☕ U🍇 V🐄 W🕸️ X🎶 Y🥣 Z👞".split(" ").map((x) => [x[0], x.slice(1)]));
  const MARKED = { á: ["mamá", "mom", "👩"], é: ["café", "coffee", "☕"], í: ["día", "day", "☀️"], ó: ["avión", "airplane", "✈️"], ú: ["menú", "menu", "📋"], ü: ["pingüino", "penguin", "🐧"], ñ: ["niño", "little boy", "👦"] };
  const SIGNS = { "¿": ["the opening question mark", "It stands on its head and hangs below the line.", "¿Qué?", "what?"], "?": ["the closing question mark", "The same as in English.", "¿Qué?", "what?"], "¡": ["the opening exclamation mark", "The dot on top, the line below.", "¡Hola!", "hello!"], "!": ["the closing exclamation mark", "The same as in English.", "¡Hola!", "hello!"] };
  const DIGIT = "cero uno dos tres cuatro cinco seis siete ocho nueve".split(" "), DIGITEN = "zero one two three four five six seven eight nine".split(" ");

  function info(ch) {
    if (/^\d$/.test(ch)) return { ch, forms: [ch], name: DIGIT[ch], sound: ch, word: DIGIT[ch], mean: DIGITEN[ch], pic: "", say: DIGIT[ch], cls: "", fact: `${DIGIT[ch]} = ${DIGITEN[ch]}` };
    if (SIGNS[ch]) { const [name, fact, word, mean] = SIGNS[ch]; return { ch, forms: [ch], name, sound: "", word, mean, pic: "", say: word, cls: "", fact }; }
    const low = ch[ch.length - 1].toLowerCase();
    if (ch.length === 1 && MARKED[low]) { const [word, mean, pic] = MARKED[low]; return { ch, forms: [ch], name: low === "ñ" ? "eñe" : `${low.normalize("NFD")[0]} with ${low === "ü" ? "two dots" : "an accent"}`, sound: low === "ü" ? "the u is said" : low === "ñ" ? "ny" : "the strong part", word, mean, pic, say: word, cls: "", fact: low === "ü" ? "The dots say: pronounce this u." : low === "ñ" ? "A letter of its own, after n." : "The accent marks the strong part of the word." }; }
    const a = NAMES.get(ch[0].toUpperCase()), [word, mean] = a.mean.replace(/ \(.*/, "").split(": ");
    return { ch, forms: ch.length > 1 ? [ch[0], ch[1]] : [ch], name: a.say, sound: SOUND[a.show], word, mean, pic: PIC[a.show], say: a.say, cls: "", fact: `its name is ${a.say}, its sound ${SOUND[a.show]}` };
  }
  const both = (s) => [...s].map((c) => c + c.toLowerCase()).join(" "), all = [...NAMES.keys()].map((c) => c + c.toLowerCase());
  const sets = rows(`
s1|1. A to I|${both("ABCDEFGHI")}
s2|2. J to Q, with the Ñ|${both("JKLMNÑOPQ")}
s3|3. R to Z|${both("RSTUVWXYZ")}
v1|Small letters with an accent|á é í ó ú ü ñ|vowel
v2|Capitals with an accent|Á É Í Ó Ú Ñ|vowel
m1|Question and exclamation marks|¿ ? ¡ !|mark
n1|Numbers|0 1 2 3 4 5 6 7 8 9|number`).map(([id, title, items, kind]) => ({ id, title, items: items.split(" "), kind: kind || "letter" }));

  /* The words of a theme that are short enough to write and have a picture. */
  const wordsOf = (t) => [...S.WORDS.values()].filter((w) => w.topic === t.id && !w.fn && /^[\p{L} ]{2,12}$/u.test(w.es) && g.PICS[w.en]).slice(0, 14).map((w) => ({ text: w.es, mean: w.en, reading: "", pic: g.PICS[w.en] }));
  let words = null;

  g.SHEETS = { es: {
    info, all, chartGroups: [{ title: "", cls: "", items: all }], digits: "0123456789".split(""), digitWords: DIGIT, sets,
    alike: rows(`
n ñ|The wave makes it another letter: mono is a monkey, moño a hair bun.
a á|The accent leans to the right and marks the strong part: papa, papá.
o ó|The same letter with an accent: jugo is juice, jugó means he played.
u ü|Two dots after g mean that the u is said: pingüino.
i í|The accent takes the place of the dot. Write one or the other.
¿ ?|One opens the question, the other closes it. The first hangs below the line.
¡ !|One opens, the other closes. The dot of the first is on top.
b d|b has its line on the left, d on the right. Begin d like a c.
p q|p has its line on the left, q on the right.
b v|They sound alike, so the hand has to know the word: vaca, boca.
c s|Before e and i they sound alike: cena, seis.
s z|They sound alike in Latin America: sopa, zapato.
g j|Before e and i they sound alike: gente, jefe.
n m|m has two arches, n has one.
n h|h has a tall line, n doesn't.
n u|n is round at the top, u at the bottom.
v y|y has a tail below the line.
i l|i is short and has a dot, l is tall.
M W|M has straight legs. W is slanted and open at the top.
E F|F has no line at the bottom.
O Q|Q has a little tail.
P R|R has a leg.`).map(([l, tip]) => ({ items: l.split(" "), tip })),
    get words() { return words || (words = g.THEMES.map((t) => ({ title: t.title.en, words: wordsOf(t) })).filter((u) => u.words.length > 4)); },
    families: rows(`
asa|casa house 🏠|masa dough 🥟|pasa raisin 🍇|tasa rate 📈|gasa gauze 🩹
ato|gato cat 🐱|pato duck 🦆|rato while ⏳|dato fact 📊
una|luna moon 🌙|cuna cradle 👶|duna dune 🏜️|tuna prickly_pear 🌵
ino|vino wine 🍷|pino pine 🌲|fino fine 🧵
oca|boca mouth 👄|foca seal 🦭|roca rock 🪨|poca little 🤏
eso|beso kiss 💋|peso weight ⚖️|yeso plaster 🧱|seso brain 🧠`).map(([end, ...w]) => ({ end, words: w.map((x) => { const [text, mean, pic] = x.split(" "); return { text, mean: mean.replace("_", " "), pic }; }).filter((x) => x.text.length === end.length + 1) })),
    lines: rows(`
Me llamo Ana.|My name is Ana|🙋
¿Cómo estás?|How are you?|👋
Mi gato duerme mucho.|My cat sleeps a lot|🐈
El café está caliente.|The coffee is hot|☕
Hoy hace mucho calor.|It's very hot today|☀️
¡Qué bonito día!|What a beautiful day!|🌤️
Mañana viajo a Perú.|Tomorrow I'm traveling to Peru|✈️
Ella tiene tres niños.|She has three children|👨‍👧‍👦
¿Dónde está el baño?|Where is the bathroom?|🚻
Muchas gracias por todo.|Thank you very much for everything|🙏
El español es fácil.|Spanish is easy|😊
Mi mamá cocina muy bien.|My mom cooks very well|🍲`).map(([text, mean, pic]) => ({ text, mean, pic: pic || "" })),
    sample: "Me llamo Ana",
  } };
})(typeof window !== "undefined" ? window : globalThis);
