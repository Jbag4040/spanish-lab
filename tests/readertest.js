/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Every word of every story, episode and sentence has a meaning when it is tapped, and no text is lost in splitting it. */
"use strict";
require("./load.js");
const { PATH, Reader, Langs, GLOSS, Spanish, SERIES, VoiceKey } = globalThis, L = Langs.get("es");
let fails = 0, checks = 0;
const strangers = (t) => Spanish.strangers(t).filter((w) => !L.find(w.toLowerCase())); /* rare words are explained when tapped, not taught */
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 900) console.log("FAIL " + m); } };
const whole = (t, id) => { const k = L.split(t); ok(k.map((x) => x.t).join("") === Spanish.clean(t), `${id} splits without losing text: ${t}`); return k; };
for (const l of PATH.es.flatMap((s) => s.lessons).filter((x) => x.kind === "story")) {
  const lost = whole(l.read.text, l.id).filter((x) => !x.sep && L.counts(x) && !L.find(x.k)).map((x) => x.t);
  ok(!lost.length, `${l.id} has words with no meaning: ${lost}`);
  /* The reading light finds its place by counting letters, so the spoken parts must hold all of them. */
  const solid = (x) => x.replace(/\s/g, "").length;
  ok(VoiceKey.parts(l.read.text).reduce((a, p) => a + solid(p), 0) === solid(l.read.text), l.id + ": the parts read aloud are the whole text");
}
for (const it of PATH.items.values()) if (it.kind === "sent" && it.id.startsWith("es.")) { whole(it.text, it.id); ok(!strangers(it.s.es).length, `${it.id}: not in the dictionary: ${strangers(it.s.es)}`); ok(it.words.length || it.tiles.length < 3, it.id + " knows its words"); }
for (const e of SERIES) for (const l of e.lines) ok(!strangers(l.es).length, `episode ${e.id}: not in the dictionary: ${strangers(l.es)}`);
const keys = (t) => L.split(t).filter((x) => !x.sep).map((x) => x.k).join("|");
ok(keys("Buenos días, me levanto temprano.") === "buenos días|levantarse|temprano", "words that belong together: " + keys("Buenos días, me levanto temprano."));
ok(keys("Las casas rojas son bonitas.") === "las|casa|rojo|ser|bonito", "forms lead to their word: " + keys("Las casas rojas son bonitas."));
ok(keys("En la mañana") === "en|mañana~morning" && keys("Hasta mañana") === "hasta mañana" && keys("Voy mañana") === "voy|mañana", "two words spelled alike");
ok(Math.abs(Reader.coverage(L.split("La casa es grande."), new Set(["casa", "es"]), L.counts) - 0.5) < 1e-9, "coverage");
ok(new Set(GLOSS.map((x) => x[0])).size === GLOSS.length && GLOSS.every((x) => x[0] && x[1]), "the list of story words has no repeats and no gaps");
/* The same for the English course. */
{
  const E = globalThis.English, N = Langs.get("en");
  const all = (t, id) => { const k = N.split(t); ok(k.map((x) => x.t).join("") === t, `${id} splits without losing text: ${t}`); const lost = k.filter((x) => !x.sep && N.counts(x) && !N.find(x.k)).map((x) => x.t); ok(!lost.length, `${id} has words with no meaning: ${lost}`); };
  for (const l of PATH.en.flatMap((s) => s.lessons).filter((x) => x.kind === "story")) { all(l.read.text, l.id); const solid = (x) => x.replace(/\s/g, "").length; ok(VoiceKey.parts(l.read.text).reduce((a, p) => a + solid(p), 0) === solid(l.read.text), l.id + ": the parts read aloud are the whole text"); }
  for (const it of PATH.items.values()) if (it.kind === "sent" && it.id.startsWith("en.")) { all(it.text, it.id); ok(it.words.length || it.tiles.length < 3, it.id + " knows its words"); }
  for (const e of SERIES) for (const l of e.lines) all(l.en, "episode " + e.id);
  const of = (t) => N.split(t).filter((x) => !x.sep).map((x) => x.k).join("|");
  ok(of("Good morning, she got up early.") === "good morning|she|get up|early", "words that belong together: " + of("Good morning, she got up early."));
  ok(of("The houses were bigger.") === "the|house|were|big", "forms lead to their word: " + of("The houses were bigger."));
  ok(of("Ana's cat doesn't sleep") === "ana|cat|doesn't|sleep", "'s and n't: " + of("Ana's cat doesn't sleep"));
  void E;
}
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
