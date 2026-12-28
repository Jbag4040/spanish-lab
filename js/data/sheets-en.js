/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The practice sheets and writing pages of the English course, in Spanish (see js/data/sheets.js). */
(function (g) {
  "use strict";
  const rows = (t) => t.trim().split("\n").map((l) => l.split("|").map((x) => x.trim())), E = new Map(g.ALPHABET_EN.map((a) => [a.ch, a]));
  const PIC = Object.fromEntries("A🍎 B📖 C🐱 D🐶 E🥚 F🐟 G👧 H🏠 I🧊 J💼 K🔑 L💡 M🥛 N👃 O🍊 P🖊 Q❓ R🟥 S☀ T🪑 U☂ V🗣 W💧 X🚕 Y👍 Z0".split(" ").map((x) => [x[0], x.slice(1).replace("0", "")]));
  const DIGIT = "zero one two three four five six seven eight nine".split(" "), DIGITES = "cero uno dos tres cuatro cinco seis siete ocho nueve".split(" ");
  function info(ch) {
    if (/^\d$/.test(ch)) return { ch, forms: [ch], name: DIGIT[ch], sound: ch, word: DIGIT[ch], mean: DIGITES[ch], pic: "", say: DIGIT[ch], cls: "", fact: `${DIGIT[ch]} = ${DIGITES[ch]}` };
    const a = E.get(ch[0].toUpperCase());
    return { ch, forms: ch.length > 1 ? [ch[0], ch[1]] : [ch], name: a.name, sound: a.sound, word: a.word, mean: a.mean, pic: PIC[a.ch], say: `${a.ch}. ${a.word}`, cls: "", fact: `Se llama «${a.name}». Suena: ${a.sound}.` };
  }
  const both = (s) => [...s].map((c) => c + c.toLowerCase()).join(" "), all = g.ALPHABET_EN.map((a) => a.ch + a.ch.toLowerCase()), W = g.English.WORDS;
  /* The words of a theme that are short enough to write and have a picture. */
  const wordsOf = (t) => [...W.values()].filter((w) => w.topic === t.id && !w.fn && /^[a-z ]{2,12}$/i.test(w.word) && g.PICS[w.en]).slice(0, 14).map((w) => ({ text: w.word, mean: w.es[0], reading: g.English.sounds(w.word), pic: g.PICS[w.en] }));
  let words = null;
  g.STROKES.en = g.STROKES.es; /* the same print letters */
  g.SHEETS.en = {
    info, all, chartGroups: [{ title: "", cls: "", items: all }], digits: "0123456789".split(""), digitWords: DIGIT,
    sets: rows(`
s1|1. De la A a la I|${both("ABCDEFGHI")}
s2|2. De la J a la R|${both("JKLMNOPQR")}
s3|3. De la S a la Z|${both("STUVWXYZ")}
n1|Números|0 1 2 3 4 5 6 7 8 9|number`).map(([id, title, items, kind]) => ({ id, title, items: items.split(" "), kind: kind || "letter" })),
    alike: rows(`
A E|La A se llama «ei» y la E se llama «ii». Al deletrear, son las que más se confunden.
E I|La E se llama «ii» y la I se llama «ai».
G J|La G es «dyii» y la J, «dyei».
B V|B cierra los labios. V pone los dientes en el labio. Al deletrear: B as in boy, V as in Victor.
b d|La b tiene el palo a la izquierda, la d a la derecha.
p q|La p tiene el palo a la izquierda, la q a la derecha.
n m|La m tiene dos arcos; la n, uno.
n h|La h tiene el palo alto; la n, no.
n u|La n es redonda arriba; la u, abajo.
v w|La w son dos v juntas. Se llama «doble u», no «doble ve».
v y|La y tiene una cola que baja de la línea.
i l|La i es corta y lleva punto; la l es alta.
M W|La M tiene las patas rectas. La W va inclinada y se abre arriba.
E F|La F no lleva la línea de abajo.
O Q|La Q tiene una colita.
P R|La R tiene una pierna.`).map(([l, tip]) => ({ items: l.split(" "), tip })),
    get words() { return words || (words = g.THEMES.map((t) => ({ title: t.title.es, words: wordsOf(t) })).filter((u) => u.words.length > 4)); },
    families: g.FAMILIES_EN,
    lines: rows(`
My name is Ana.|Me llamo Ana|🙋
How are you?|¿Cómo estás?|👋
The cat is on the bed.|El gato está en la cama|🐈
I like coffee.|Me gusta el café|☕
It's very hot today.|Hoy hace mucho calor|☀
What a beautiful day!|¡Qué bonito día!|🌤
She has three children.|Ella tiene tres hijos|👨‍👧‍👦
Where is the bathroom?|¿Dónde está el baño?|🚻
I don't understand.|No entiendo|🤷
We're going home now.|Ya nos vamos a casa|🏠
Thank you for your help.|Gracias por su ayuda|🙏
I'd like some water, please.|Quisiera agua, por favor|💧`).map(([text, mean, pic]) => ({ text, mean, pic })),
    sample: "My name is Ana",
  };
})(typeof window !== "undefined" ? window : globalThis);
