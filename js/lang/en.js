/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* American English, taught in Spanish. What a pack holds is explained in js/lang.js. The themes, conversations and stories are the ones of the
 * Spanish course turned round (as in Thai Lab); the grammar, the sounds, the notes and the exams are English's own. */
(function (g) {
  "use strict";
  const { Langs, Pick, English, THEMES, STORIES, GRAMMAR_EN, READ_EN, ALPHABET_EN, PAIRS_EN, SWAP_EN, AGAIN_EN, I18N } = g;
  const { shuffle, options } = Pick, { WORDS, TOPICS } = English, t = I18N.es;
  English.names([...g.Spanish.NAMES].join(" ")); English.names(g.WORDS_EN.names); English.build(g.WORDS_EN);

  const tiles = (s) => s.replace(/[.?!,:;"“”…]/g, "").split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x));
  /* Words that several others could replace: never the one left out of a sentence. */
  const DULL = new Set("the and are was were you your she her his him they them our who that this there have has had for from with not but does did can will would could too very some any these those what which its all one very".split(" "));
  const readWords = READ_EN.flatMap((p) => p.words);
  /* A line that talks about learning Spanish has another in this course. */
  const own = (l) => (SWAP_EN.has(l.en) ? { ...l, ...SWAP_EN.get(l.en) } : l), meaning = (s) => g.Spanish.clean(s);
  const back = (w) => w.es.join(" / ");
  /* Typed, any English word with the same meaning is right: house or home, speak or talk. */
  const same = new Map();
  for (const w of WORDS.values()) if (!w.fn) for (const s of w.es) same.set(s, [...(same.get(s) || []), w.word]);
  const typed = (w) => [...new Set([w.word, ...(w.fn ? [] : same.get(w.es[0]) || [])])].join(" / ");
  /* The sentences written only for this course join those of their theme; the ones for words that come up everywhere are shared out among later themes. */
  const MORE = { extra: "useful looks", again: "now2 feel2", again2: "learn2 work2 link2 world2 people3 think3 place3 life3", again4: "course4 mind4 world4 people5 career5 argue5 city5 letter5 story5 health5 links5" }, again = {};
  for (const [id, list] of Object.entries(AGAIN_EN)) { const to = (MORE[id] || id).split(" "), n = Math.ceil(list.length / to.length); to.forEach((x, i) => { (again[x] = again[x] || []).push(...list.slice(i * n, (i + 1) * n).map((s) => ({ ...s, light: true }))); }); }
  const themes = THEMES.map((th) => ({ ...th, extra: [...(th.extra || []), ...(again[th.id] || [])] }));

  Langs.add({
    id: "en", flag: "Aa", name: "inglés", pick: ["Aprende inglés", "Desde cero, en español"],
    page: "es", ui: t, meanLang: "es", speech: "en-US", voices: /^en[-_]us/i, script: /[A-Za-z]/, ownScript: false, joiner: " ", type: "", meanType: "",
    dict: { WORDS, TOPICS }, themes, stories: STORIES, goals: g.GOALS.en, cans: g.CANS.en, notes: g.CULTURE.en, usage: {}, sample: "Hello, how are you?",
    get listen() { return g.LISTENQ.en; }, get clips() { return g.VOICES_EN || {}; },
    series: g.SERIES,
    story: (x) => ({ text: x.en, mean: meaning(x.es), q: x.qEs }),
    title: (x) => x.es,
    key: (w) => w.key,
    word: (w) => ({ front: w.word, back: back(w), reading: English.sounds(w.word), say: w.word, typed: typed(w), spoken: w.word }),
    readingLabel: "Suena: ",
    note: (it) => `${it.front} = ${it.back}`,
    line: (l) => { const x = own(l); return { text: x.en, mean: meaning(x.es), tiles: tiles(x.en), reading: null, say: x.en, words: English.wordsOf(x.en) }; },
    teachable: () => true, little: (w) => w.fn,
    uses: (w) => (it) => it.words.includes(w.key),
    gap: (x) => /^[a-z]{3,}$/.test(x) && !DULL.has(x), meaning: () => null,
    sounds: (w) => w.word,
    typedKey: (s) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim(),
    spokenKey: (s) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim(),
    dropped: /^(a|an|the) (?=.)/, /* does no harm in front of a typed answer in an exam */
    split: English.split, counts: (x) => !English.isName(x),
    find: (k) => { const w = WORDS.get(k), m = w ? null : English.gloss(k); return w ? { front: w.word, back: back(w), reading: English.sounds(w.word) } : m ? { front: k, back: m, reading: English.sounds(k), untaught: true } : null; },
    number: (n) => ({ say: English.number(n), text: English.number(n) }),
    numberWord: /^(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\S+teen|(twen|thir|for|fif|six|seven|eigh|nine)ty(one|two|three|four|five|six|seven|eight|nine)?|hundred|thousand|million)$/,
    beats: (w) => English.beats(w.word),
    inOrder: new Set("one two three four five six seven eight nine ten".split(" ")),
    grammarId: "g", closeBy: true,
    names: {
      words: (title, n) => `${title}: palabras ${n}`, sentences: (title, n) => `${title}: frases ${n}`, talk: (title, n) => `${title}: conversación${n > 1 ? " " + n : ""}`,
      extra: (title, n) => `${title}: otra vez las palabras${n > 1 ? " " + n : ""}`,
      useful: (title, n) => `${title}: palabras que vas a necesitar${n}`, review: (n) => "Repaso " + n, reviewCan: (names) => `Todavía recuerdo: ${names.join(", ")}.`, train: (k) => `Práctica de examen: ${t.ex.skill[k].toLowerCase()}`, checkpoint: (id, name) => `Prueba de nivel: ${name}`,
      modes: { recall: "Recordar", match: "Unir parejas", listen: "Escuchar y elegir", type: "Escribir de memoria", build: "Armar frases", fill: "Completar la frase", mix: "Práctica variada", check: "Prueba de la sección" },
    },

    sections(b) {
      const { add, sec, themes, theme, themeLessons, sentences, tale } = b;
      const gram = (id) => sentences(GRAMMAR_EN.find((x) => x.id === id));
      const letter = (ch) => add({ id: "en.a." + ch, kind: "alpha", a: ALPHABET_EN.find((a) => a.ch === ch) });
      const reads = READ_EN.map((p) => ({ id: "read-" + p.id, title: p.title, icon: p.adds[0] || { th: "👅", schwa: "ə" }[p.id] || "Aa", tip: p.tip, items: [...p.adds.map(letter), ...p.words.map((w) => b.read(w, `${p.id}.${w.en}`))] }));
      const pairs = (id) => { const p = PAIRS_EN.find((x) => x.id === id); return { id: "pairs-" + id, title: p.title, icon: "👂", tip: p.tip, items: p.pairs.map((x) => add({ id: `en.p.${x.a}-${x.b}`, kind: "pair", a: x.a, b: x.b, why: x.why })) }; };
      const lesson = (id, ...more) => sec(theme(id).title.es, [...themeLessons(theme(id)), ...more]);

      /* The same order as the Spanish course, so that the words of every lesson are known when a conversation needs them. */
      const first = themeLessons(theme("hello"));
      first[0].tip = "Debajo de cada palabra verás cómo suena, escrito para quien lee español. Hello suena ja-LOU: la parte en mayúsculas es la fuerte.\nDos letras iguales son una vocal larga: ii, uu, aa, oo. La æ está entre la a y la e, como en cat (kæt).\nEn th se saca la lengua y se sopla; en dh, lo mismo pero con voz. La j es solo aire, la z zumba como una abeja, y dy es una y fuerte.\nEs solo una ayuda. Quien manda es la voz: escúchala siempre primero.";
      sec(theme("hello").title.es, [...first, gram("s-be")]);
      sec("Leer inglés en voz alta", reads.slice(0, 5), true);
      lesson("people", gram("s-plural"));
      sec("Sonidos que no tenemos", [...reads.slice(5, 10), pairs("vowels"), pairs("cons")], true);
      lesson("numbers", gram("s-articles"));
      lesson("food", gram("s-like"));
      sec("Finales y sílabas fuertes", [...reads.slice(10), pairs("ends"), pairs("strong")], true);
      lesson("home", gram("s-have"));
      lesson("travel", gram("s-question"));
      lesson("time", gram("s-present"));
      themes("small relatives numbers2 market kitchen");
      sec("Cómo se arma la frase", ["s-not", "s-mine", "s-adj", "s-ing", "s-in-on-at"].map(gram));
      themes("town routine dates countries signs1 about1 school1 describe clothes health weather restaurant free");
      sec("Decir más", ["s-past", "s-going", "s-can"].map(gram));
      themes("plans");
      const ready = (level, list) => sec(`Prepárate para el examen ${level}`, [...list.map(gram), ...b.train(level)]);
      ready("A1", ["s-there", "s-me", "s-polite"]);
      themes("useful looks personality animals2 housework");
      sec("Lo que pasó", ["g-past2", "g-was", "g-comp"].map(gram));
      themes("transport food2 jobs now2");
      sec("Cantidades, planes y deberes", ["g-much", "g-will", "g-must"].map(gram));
      themes("doing describe3 feel2 help2 speak3");
      sec("Experiencias y maneras", ["g-perfect", "g-ly", "g-toing"].map(gram));
      themes("move3 thing3 trip2 past2");
      ready("A2", ["g-move", "g-used", "g-because"]);
      themes("small2 school work hotel phone festival");
      sec("Verbos de dos palabras, y desde cuándo", ["g-phrasal", "g-for", "g-if1"].map(gram));
      themes("tech money beach renting fitness emergency nature2");
      sec("Si tuviera… y lo que se hizo", ["g-if2", "g-who", "g-passive"].map(gram));
      themes("love opinions society learn2 work2 link2 world2 people3");
      sec("Contar lo que dijeron", ["g-said", "g-tag", "g-maybe", "g-makedo", "g-false"].map(gram));
      themes("think3 place3 life3 link3 course4 mind4 world4");
      ready("B1", ["g-sothat", "g-want", "g-asking"]);
      themes("people5 career5 argue5 city5");
      sec("Lo que pudo ser", ["g-had", "g-if3", "g-wish", "g-should"].map(gram));
      themes("letter5 story5 health5 links5");
      sec("Frases precisas", ["g-done", "g-despite", "g-passive2", "g-the2"].map(gram));
      ready("B2", ["g-front", "g-what", "g-build", "g-by-then", "g-essay"]);
      sec("Lectura y cuentos", STORIES.map(tale), true);
    },

    asks: {
      alpha(it, q, audio, v) {
        const a = it.a;
        if (v === 2 && audio) return { ...q, ask: t.listenPick, hear: a.ch, answer: a.ch, options: options(a.ch, ALPHABET_EN.map((x) => x.ch)) };
        if (v === 1) return { ...q, ask: t.letterIn, big: a.sound, answer: a.ch, options: options(a.ch, ALPHABET_EN.map((x) => x.ch)), note: `${a.ch}: ${a.word} (${a.mean})` };
        return { ...q, ask: t.whatSound, big: a.ch + a.ch.toLowerCase(), say: `${a.ch}. ${a.word}`, answer: a.sound, options: options(a.sound, ALPHABET_EN.map((x) => x.sound)), note: `${a.ch}: ${a.word} (${a.mean})` };
      },
      pair(it, q, audio) {
        const target = Math.random() < 0.5 ? it.a : it.b;
        return { ...q, ask: audio ? t.listenPick : t.pickShown, hear: audio ? target : undefined, voice: Math.floor(Math.random() * 4), big: audio ? undefined : target, answer: target, pair: it, options: [it.a, it.b], note: it.why };
      },
    },
    /* Hear the word, pick which syllable is strong. */
    extraAsk(it, q) {
      const right = English.beats(it.w.word);
      if (!right) return null;
      const n = right.length, all = Array.from({ length: n }, (_, i) => "0".repeat(i) + "1" + "0".repeat(n - i - 1));
      return { ...q, ask: t.whichBeat, hear: it.say, say: it.say, beat: true, big: it.w.word, answer: right, options: all.slice(0, 4).includes(right) ? all.slice(0, 4) : all.slice(-4) };
    },
    readNote: (w) => `${w.en} (${English.sounds(w.en)}) = ${w.es}`,
    readWord: (w) => ({ front: w.en, back: w.es, reading: English.sounds(w.en), say: w.en }),
    readOthers: (w) => readWords.filter((x) => x.en !== w.en && x.es !== w.es).map((x) => ({ front: x.en, back: x.es, reading: English.sounds(x.en) })),
    pairs: { alpha: (it) => [it.a.ch, it.a.sound] },
    says: { alpha: (it) => `${it.a.ch}. ${it.a.word}` },
    faces: {
      alpha: (it, { h, sound }) => [h("div", { class: "glyph" }, it.a.ch + it.a.ch.toLowerCase()), h("p", {}, `Se llama ${it.a.name}. ${it.a.sound}`), h("p", { class: "muted" }, `${it.a.word} = ${it.a.mean}`), sound(`${it.a.ch}. ${it.a.word}`)],
      pair: (it, { h, sound }) => [h("div", { class: "glyph word" }, it.a), sound(it.a), h("div", { class: "glyph word" }, it.b), sound(it.b), h("p", { class: "muted" }, it.why)],
    },
    recaps: { alpha: (it) => ({ a: it.a.ch + it.a.ch.toLowerCase(), b: `${it.a.name}: ${it.a.word}`, say: `${it.a.ch}. ${it.a.word}` }) },
    /* The sound gym: pairs that differ in one sound, in several voices, then the strong syllable. */
    gym(audio, { Quiz, learned }) {
      const all = [...Quiz.items.values()].filter((it) => it.id.startsWith("en.")), mine = learned.filter((it) => it.kind === "word"), known = mine.length > 20 ? mine : all.filter((it) => it.kind === "word").slice(0, 150);
      const steps = shuffle(all.filter((it) => it.kind === "pair")).slice(0, 8).map((it) => Quiz.question(it, audio));
      if (audio) steps.push(...shuffle(known.filter((it) => English.beats(it.w.word))).slice(0, 5).map((it) => Quiz.question(it, audio, 6)));
      return steps;
    },
    alphabet: {
      intro: "En inglés, las letras y los sonidos no siempre van juntos. Trece lecciones cortas te dan las reglas que más sirven.", all: "🔤 El alfabeto", letters: "🗣 Practicar letras", reading: "📖 Practicar lectura", letterKinds: ["alpha"],
      chart: (tile, h) => h("div", { class: "lgrid wide" }, ALPHABET_EN.map((a) => tile(a.ch + a.ch.toLowerCase(), a.name, `${a.ch}. ${a.word}`, "", null))),
    },
  });
})(typeof window !== "undefined" ? window : globalThis);
