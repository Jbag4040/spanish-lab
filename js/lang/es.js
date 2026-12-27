/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Spanish, taught in English. What a pack holds is explained in js/lang.js. */
(function (g) {
  "use strict";
  const { Langs, Pick, Spanish, THEMES, STORIES, GRAMMAR, READ, LETTERS, PAIRS, GLOSS, I18N, EXTRA } = g; void EXTRA;
  const { shuffle, options, oneOf } = Pick, { WORDS, TOPICS, NAMES } = Spanish;
  const t = I18N.en, gloss = new Map(GLOSS);
  const tiles = (s) => Spanish.clean(s).replace(/[¿?¡!.,:;«»"…]/g, "").split(/\s+/).filter(Boolean);
  const front = (w) => (w.art ? w.art + " " : "") + w.es;
  /* Words that several others could replace: never the one left out of a sentence. */
  const DULL = new Set("los las una unos unas del con sin por para que muy más este esta esto ese esa eso sus mis tus les está son hay pero también aquí allí".split(" "));
  const PEOPLE = ["yo", "tú", "él, ella, usted", "nosotros", "ellos, ustedes"];
  const formsNote = (w) => (w.verb ? w.verb.map((f, i) => `${PEOPLE[i]} ${f}`).join(" · ") : "");
  const usage = {};
  for (const w of WORDS.values()) { const n = [g.WORDNOTES[w.key], formsNote(w)].filter(Boolean).join(" "); if (n) usage[w.key] = n; }
  const readWords = READ.flatMap((p) => p.words);

  Langs.add({
    id: "es", flag: "¿", name: "Spanish", pick: ["Learn Spanish", "From zero, in English"],
    page: "en", ui: t, meanLang: "en", speech: "es-MX", voices: /^es[-_](mx|us|419|co|pe|ar|cl)/i, script: /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/, ownScript: false, joiner: " ", type: "es", meanType: "",
    dict: { WORDS, TOPICS }, themes: THEMES, stories: STORIES, goals: g.GOALS.es, cans: g.CANS.es, notes: g.CULTURE.es, usage, sample: "Hola, ¿cómo estás?",
    get listen() { return g.LISTENQ.es; }, get clips() { return g.VOICES || {}; },
    series: g.SERIES,
    story: (x) => ({ text: x.es, mean: x.en, q: x.q }),
    title: (x) => x.en,
    key: (w) => w.key,
    /* A noun is learned with its article, which says whether it is masculine or feminine; typed or said without it is right too. */
    word: (w) => ({ front: front(w), back: w.en, reading: Spanish.sounds(front(w)), say: front(w), typed: w.art ? `${front(w)} / ${w.es}` : w.es, spoken: w.es }),
    readingLabel: "Say: ",
    note: (it) => `${it.front} = ${it.back}`,
    line: (l) => ({ text: Spanish.clean(l.es), mean: l.en, tiles: tiles(l.es), reading: null, say: Spanish.clean(l.es), words: Spanish.wordsOf(l.es) }),
    teachable: () => true, little: (w) => w.fn,
    uses: (w) => (it) => it.words.includes(w.key),
    gap: (x) => /^[a-záéíóúüñ]{3,}$/.test(x) && !DULL.has(x), meaning: () => null,
    sounds: (w) => w.es,
    /* Typed without accent marks is fine. The ñ counts as a slip, because it is a letter of its own: año is not ano. */
    typedKey: (s) => Spanish.plain(s.toLowerCase()).replace(/ñ/g, "nn").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim(),
    spokenKey: (s) => Spanish.plain(s.toLowerCase()).replace(/[^a-zñ ]/g, " ").replace(/\s+/g, " ").trim(),
    split: Spanish.split, counts: (x) => !NAMES.has(x.t),
    find: (k) => { const w = WORDS.get(k); return w ? { front: front(w), back: w.en, reading: Spanish.sounds(front(w)) } : gloss.has(k) ? { front: k, back: gloss.get(k), reading: Spanish.sounds(k), untaught: true } : null; },
    number: (n) => ({ say: Spanish.number(n), text: Spanish.number(n) }),
    /* Numbers are put together from recordings of these pieces (js/voice.js). */
    numberWord: /^(cero|un|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|veinte|cien|ciento|mil|y|dieci\S+|veinti\S+|\S+(enta|inta)|\S+cientos|quinientos)$/,
    beats: (w) => (w.verb && / /.test(w.verb[0]) ? null : Spanish.beats(w.es)),
    inOrder: new Set("uno dos tres cuatro cinco seis siete ocho nueve diez".split(" ")),
    grammarId: "g", closeBy: true,
    names: {
      words: (title, n) => `${title}: words ${n}`, sentences: (title, n) => `${title}: sentences ${n}`, talk: (title, n) => `${title}: conversation${n > 1 ? " " + n : ""}`,
      extra: (title, n) => `${title}: words again${n > 1 ? " " + n : ""}`,
      useful: (title, n) => `${title}: words you'll need${n}`, review: (n) => "Review " + n, reviewCan: (names) => `I still remember: ${names.join(", ")}.`, train: (k) => `Exam practice: ${t.ex.skill[k].toLowerCase()}`, checkpoint: (id, name) => `Level checkpoint: ${name}`,
      modes: { recall: "Recall", match: "Matching pairs", listen: "Listen and pick", type: "Type from memory", build: "Build sentences", fill: "Fill in the blank", mix: "Mixed practice", check: "Section checkpoint" },
    },

    sections(b) {
      const { add, sec, themes, theme, themeLessons, sentences, tale } = b;
      const gram = (id) => sentences(GRAMMAR.find((x) => x.id === id));
      const letter = (ch) => add({ id: "es.a." + ch, kind: "alpha", a: LETTERS.find((a) => a.ch === ch) });
      const reads = READ.map((p) => ({ id: "read-" + p.id, title: p.title, icon: p.adds[0] || { strong: "💪", accent: "É", signs: "🪧" }[p.id] || "Aa", tip: p.tip, items: [...p.adds.map(letter), ...p.words.map((w) => b.read(w, `${p.id}.${w.es}`))] }));
      const pairs = (id, title, from, to, tip) => ({ id, title, icon: "👂", tip, items: PAIRS.slice(from, to).map((p) => add({ id: `es.p.${p.a}-${p.b}`, kind: "pair", a: p.a, b: p.b, why: p.why })) });
      const lesson = (id, ...more) => sec(theme(id).title.en, [...themeLessons(theme(id)), ...more]);

      /* The order of the template (js/lang/th.js in Thai Lab). Describing, clothes, health, weather, restaurant and free time come in A1
       * here, because the official Spanish exam at A1 (DELE) asks for them. */
      lesson("hello");
      sec("Read Spanish aloud", reads.slice(0, 4), true);
      lesson("people", gram("s-gender"));
      sec("The famous r, and friends", [...reads.slice(4, 7), pairs("pairs-r", "Hear the r", 0, 4, "Four pairs where one tap or a roll changes the word. Hear one, pick it. Guessing is fine at first; the ear learns from hearing both.")], true);
      lesson("numbers", gram("s-plural"));
      lesson("food", gram("s-gustar"));
      sec("Strong syllables and signs", [...reads.slice(7), pairs("pairs-sound", "Small differences", 4, 12, "One sound changes, and so does the word."), pairs("pairs-strong", "Move the strong part", 12, 18, "The accent mark moves the strong part, and the meaning with it.")], true);
      lesson("home", gram("s-ser-estar"));
      lesson("travel", gram("s-question"));
      lesson("time", gram("s-reflexive"));
      themes("small relatives numbers2 market kitchen");
      sec("How sentences work", ["s-ar", "s-er", "s-no", "s-mio", "s-tener"].map(gram));
      themes("town routine dates countries signs1 about1 school1 describe clothes health weather restaurant free");
      sec("Say more", ["s-stem", "s-compare", "s-going"].map(gram));
      themes("plans");
      const ready = (level, list) => sec(`Get ready for the ${level} exam`, [...list.map(gram), ...b.train(level)]);
      ready("A1", ["s-lo", "s-rules", "s-que"]);
      themes("useful looks personality animals2 housework");
      sec("What happened", ["g-past", "g-past2", "g-do"].map(gram));
      themes("transport food2 jobs now2");
      sec("How things were", ["g-was", "g-ing", "g-have"].map(gram));
      themes("doing describe3 feel2 help2 speak3");
      sec("Building sentences", ["g-selo", "g-as"].map(gram));
      themes("move3 thing3 trip2 past2");
      ready("A2", ["g-join"]);
      themes("small2 school work hotel phone festival");
      sec("What will be, what would be", ["g-will", "g-would", "g-had"].map(gram));
      themes("tech money beach renting fitness emergency nature2");
      sec("Wishes and feelings", ["g-want", "g-feel", "g-dont"].map(gram));
      themes("love opinions society learn2 work2 link2 world2 people3");
      sec("Longer sentences", ["g-until", "g-porpara", "g-se", "g-passive", "g-still"].map(gram));
      themes("think3 place3 life3 link3 course4 mind4 world4");
      ready("B1", ["g-spain", "g-vos"]); /* the real exam uses recordings from several countries */
      themes("people5 career5 argue5 city5");
      sec("What isn't so", ["g-if2", "g-if3", "g-wanted"].map(gram));
      themes("letter5 story5 health5 links5");
      sec("Precise sentences", ["g-told", "g-although", "g-someone"].map(gram));
      ready("B2", ["g-become", "g-by-then"]);
      sec("Reading and stories", STORIES.map(tale), true);
    },

    asks: {
      alpha(it, q, audio, v) {
        const a = it.a;
        if (v === 1) return { ...q, ask: t.letterIn, big: a.sound, answer: a.ch, options: options(a.ch, LETTERS.map((x) => x.ch)), note: `${a.ch}: ${a.word} (${a.mean})` };
        return { ...q, ask: t.whatSound, big: a.ch, say: a.word, answer: a.sound, options: options(a.sound, LETTERS.map((x) => x.sound)), note: `${a.ch}: ${a.word} (${a.mean})` };
      },
      pair(it, q, audio) {
        const target = Math.random() < 0.5 ? it.a : it.b;
        return { ...q, ask: audio ? t.listenPick : t.pickShown, hear: audio ? target : undefined, voice: Math.floor(Math.random() * 4), big: audio ? undefined : target, answer: target, pair: it, options: [it.a, it.b], note: it.why };
      },
    },
    /* Hear the word, pick which syllable is strong. */
    extraAsk(it, q) {
      const right = Spanish.beats(it.w.es);
      if (!right) return null;
      const n = right.length, all = Array.from({ length: n }, (_, i) => "0".repeat(i) + "1" + "0".repeat(n - i - 1));
      return { ...q, ask: t.whichBeat, hear: it.say, say: it.say, beat: true, big: it.w.es, answer: right, options: all.slice(0, 4).includes(right) ? all.slice(0, 4) : all.slice(-4) };
    },
    readNote: (w) => `${w.es} (${Spanish.sounds(w.es)}) = ${w.en}`,
    readWord: (w) => ({ front: w.es, back: w.en, reading: Spanish.sounds(w.es), say: w.es }),
    readOthers: (w) => readWords.filter((x) => x.es !== w.es && x.en !== w.en).map((x) => ({ front: x.es, back: x.en, reading: Spanish.sounds(x.es) })),
    pairs: { alpha: (it) => [it.a.ch, it.a.sound] },
    says: { alpha: (it) => it.a.word },
    faces: {
      alpha: (it, { h, sound }) => [h("div", { class: "glyph" }, it.a.ch), h("p", {}, it.a.sound), h("p", { class: "muted" }, `${it.a.word} = ${it.a.mean}`), sound(it.a.word)],
      pair: (it, { h, sound }) => [h("div", { class: "glyph word" }, it.a), sound(it.a), h("div", { class: "glyph word" }, it.b), sound(it.b), h("p", { class: "muted" }, it.why)],
    },
    recaps: { alpha: (it) => ({ a: it.a.ch, b: `${it.a.sound}: ${it.a.word}`, say: it.a.word }) },
    /* The sound gym: pairs that differ in one sound, in several voices, then the strong syllable. */
    gym(audio, { Quiz, learned }) {
      const all = [...Quiz.items.values()].filter((it) => it.id.startsWith("es.")), mine = learned.filter((it) => it.kind === "word"), known = mine.length > 20 ? mine : all.filter((it) => it.kind === "word").slice(0, 120);
      const steps = shuffle(all.filter((it) => it.kind === "pair")).slice(0, 8).map((it) => Quiz.question(it, audio));
      if (audio) steps.push(...shuffle(known.filter((it) => Spanish.beats(it.w.es))).slice(0, 5).map((it) => Quiz.question(it, audio, 6)));
      return steps;
    },
    alphabet: {
      intro: "Spanish is written the way it's said. Ten short lessons, and you can read any word aloud.", all: "🔤 The letters that surprise", letters: "🗣️ Practice letters", reading: "📖 Practice reading", letterKinds: ["alpha"],
      chart: (tile, h) => h("div", { class: "lgrid wide" }, LETTERS.map((a) => tile(a.ch, `${a.sound}. ${a.word}`, a.word, "", null))),
    },
  });
  void oneOf;
})(typeof window !== "undefined" ? window : globalThis);
