/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The rules of English in js/english.js, and that everything the English course shows is complete. */
"use strict";
require("./load.js");
const { English: E, PATH, THEMES, SERIES, STORIES, GRAMMAR_EN, READ_EN, PAIRS_EN, DRILLS, AGAIN_EN, SWAP_EN, Langs, Spanish } = globalThis, L = Langs.get("en");
const { stiff } = require("../tools/everyday.js");
let fails = 0, checks = 0;
const same = (a, b, m) => { checks++; if (String(a) !== String(b)) { fails++; if (fails < 40) console.log(`FAIL ${m}: ${a}, wanted ${b}`); } }, ok = (c, m) => same(!!c, true, m);
for (const [v, f] of [["work", "works,working,worked"], ["go", "goes,going,went,gone"], ["study", "studies,studying,studied"], ["stop", "stops,stopping,stopped"], ["make", "makes,making,made"], ["lie", "lies,lying,lied"], ["begin", "begins,beginning,began,begun"], ["visit", "visits,visiting,visited"], ["see", "sees,seeing,saw,seen"], ["play", "plays,playing,played"]]) same(E.verb(v), f, "forms of " + v);
for (const [w, p] of [["bus", "buses"], ["city", "cities"], ["woman", "women"], ["knife", "knives"], ["day", "days"], ["watch", "watches"], ["child", "children"], ["grandchild", "grandchildren"], ["human", "humans"]]) same(E.plural(w), p, "more than one " + w);
for (const [w, f] of [["big", "bigger,biggest,bigly"], ["easy", "easier,easiest,easily"], ["good", "better,best"], ["simple", "simpler,simplest,simply"], ["careful", "carefully"], ["late", "later,latest,lately"]]) same(E.adjective(w), f, "forms of " + w);
for (const [n, s] of [[0, "zero"], [15, "fifteen"], [21, "twenty-one"], [100, "one hundred"], [250, "two hundred fifty"], [2026, "two thousand twenty-six"], [21000, "twenty-one thousand"], [1000000, "one million"]]) same(E.number(n), s, n);
for (const [w, s] of [["water", "WOO-der"], ["sheep", "shiip"], ["ship", "ship"], ["think", "think"], ["this", "dhis"], ["family", "FÆ-ma-li"], ["get up", "guet ap"], ["thirteen", "ther-TIIN"], ["thirty", "THER-dii"], ["school", "skuul"]]) same(E.sounds(w), s, "how " + w + " sounds");
for (const [w, b] of [["tomorrow", "010"], ["hospital", "100"], ["cat", null], ["good morning", null], ["about", "01"]]) same(E.beats(w), b, "strong part of " + w);
/* Every word can be shown: a reading for each of its words, a meaning, and at least one sentence. */
const met = new Set(); for (const it of PATH.items.values()) if (it.kind === "sent" && it.id.startsWith("en.")) it.words.forEach((w) => met.add(w));
for (const w of L.dict.WORDS.values()) { const x = L.word(w); ok(x.front && x.back && x.reading.split(" ").length === w.word.split(/[ -]/).length && !/undefined|~/.test(Object.values(x).join()), `complete: ${w.key} (${x.reading})`); }
{ const never = [...L.dict.WORDS.keys()].filter((w) => !met.has(w)); ok(never.length <= 5, "words without a sentence: " + never); }
/* Its own sentences: everyday English, both sides there, both ending like sentences. */
const own = [...GRAMMAR_EN.flatMap((x) => x.sentences), ...Object.values(AGAIN_EN).flat(), ...SWAP_EN.values()];
const FORMAL = new Set(GRAMMAR_EN.filter((x) => ["g-passive2", "g-essay"].includes(x.id)).flatMap((x) => x.sentences)); /* writing, not talk */
for (const l of own) {
  const m = FORMAL.has(l) ? null : stiff(l.en); ok(!m, `nobody says "${m}": ${l.en}`);
  ok(/[.?!]$/.test(l.en) && /[.?!»]$/.test(l.es) && !/;/.test(l.en + l.es), "ends like a sentence: " + l.en);
  const n = (c) => l.es.split(c).length - 1; ok(n("¿") === n("?") && n("¡") === n("!") && n("«") === n("»"), "opening and closing marks: " + l.es);
  ok(!/(?<!\p{L})(vosotr[oa]s|vuestr[oa]s?|coger|zumo|ordenador|móvil|patatas?|gafas|conducir)(?!\p{L})|(?<!\p{L})(?!dieciséis|veintiséis|seis)\p{L}+(áis|éis)(?!\p{L})/iu.test(l.es), "said in Spain: " + l.es);
}
{ const all = own.map((l) => l.en), twice = all.filter((x, i) => all.indexOf(x) !== i); ok(!twice.length, "written twice: " + [...new Set(twice)].join(" | ")); }
ok(GRAMMAR_EN.length >= 50 && GRAMMAR_EN.every((x) => x.notes.length >= 3 && x.sentences.length === 8), "every grammar lesson has notes and eight sentences");
{ const used = new Set(PATH.en.flatMap((s) => s.lessons.map((l) => l.id))); for (const x of GRAMMAR_EN) ok(used.has(x.id), "grammar on the path: " + x.id); }
ok(READ_EN.length === 13 && READ_EN.every((p) => p.tip && p.words.length >= 6 && p.words.every((w) => E.sounds(w.en) && w.es)), "thirteen reading lessons");
for (const p of PAIRS_EN) for (const x of p.pairs) ok(x.a !== x.b && x.why && E.sounds(x.a) && E.sounds(x.b), "pair " + x.a);
for (const s of STORIES) ok(s.title.es && s.qEs.length === s.q.length && s.qEs.every(([q, a], i) => q && a.length === s.q[i][1].length), "Spanish side of " + s.id);
for (const e of SERIES) ok(e.title.es, "Spanish title of episode " + e.id);
for (const t of THEMES) { ok(t.title.es && L.cans[t.title.es], "Spanish title and goal of " + t.id); ok(L.notes[t.id].split("\n").length === 2, "two notes for " + t.id); }
for (const s of PATH.en) ok(!/undefined/.test(s.title + s.can), s.title);
for (const x of DRILLS.en.spoken()) ok(x.say && x.v.length, "drill text");
ok(!Object.values(L.notes).some((t) => /[a-z]\?[A-Z]/.test(t)), "notes are clean"); void Spanish;
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
