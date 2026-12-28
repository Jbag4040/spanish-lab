/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The story series, the extra sentences, second tries, sentence review, the check-up and the measure of fluency. */
"use strict";
require("./load.js");
for (const f of ["tones", "sound", "tales", "checkup"]) require(`../js/${f}.js`);
const { SERIES, THEMES, PATH, Langs, Quiz, Tales, Checkup, Sound, Memory, TSync } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 30) console.log("FAIL " + m); } };

for (const L of Langs.all()) {
/* Words taught by the end of each theme, in the order of the path. */
const known = new Set(), by = {};
for (const s of PATH[L.id]) if (!s.abc && !s.review) { for (const l of s.lessons) if (l.kind !== "checkpoint") for (const it of l.items) if (it.kind === "word") known.add(it.key); const talk = s.lessons.find((l) => l.kind === "talk"); if (talk) by[talk.id.replace(/-talk.*/, "")] = new Set(known); }

/* ── the series ── */
const order = Object.keys(by);
SERIES.forEach((e, i) => {
  ok(Number(e.id) === i + 1 && by[e.after], `${L.id} episode ${e.id} comes after a theme`);
  ok(!i || order.indexOf(e.after) >= order.indexOf(SERIES[i - 1].after), `${L.id} episode ${e.id} is in the order of the course`);
  for (const l of e.lines) { ok("nfm".includes(l.who) && l.en && l.es, `${L.id} episode ${e.id}: ${l.en}`); ok(!/[0-9]/.test(l.en + l.es), "numbers in words: " + l.en); }
  const fresh = Tales.newWords(L, e, by[e.after]);
  ok(fresh.length <= (L.id === "en" ? 14 : 10), `${L.id} episode ${e.id} has ${fresh.length} words not taught yet: ${fresh.map((w) => w.key)}`);
  const c = Tales.cues(L, e); ok(c.length === 6 && new Set(c).size === 6, `${L.id} episode ${e.id} cue words`);
  const q = L.listen.get("tale." + e.id); ok(q && q.q && new Set(q.a).size === 3, `${L.id} episode ${e.id} question`);
  ok(new Set(e.lines.map((l) => l.en)).size >= e.lines.length - 1 && e.lines.length >= 11, `${L.id} episode ${e.id} is long enough`);
});

/* ── how often words come back ── */
const count = new Map(), bump = (ws) => { for (const w of ws) count.set(w, (count.get(w) || 0) + 1); }, seen = new Set();
for (const it of PATH.items.values()) if (it.kind === "sent" && it.id.startsWith(L.id + ".") && !seen.has(it.text)) { seen.add(it.text); bump(it.words); }
for (const e of SERIES) for (const l of e.lines) bump(L.line(l).words);
for (const l of PATH[L.id].flatMap((s) => s.lessons)) if (l.kind === "story") bump(L.split(l.read.text).filter((x) => !x.sep).map((x) => x.k));
const never = [...known].filter((w) => !count.get(w)), lonely = [...known].filter((w) => (count.get(w) || 0) < 2);
ok(!never.length, `${L.id}: ${never.length} words are taught and never used: ${never}`);
ok(lonely.length <= known.size * 0.1, `${L.id}: ${lonely.length} of ${known.size} taught words come up only once: ${lonely}`);
const often = [...known].filter((w) => count.get(w) >= 3); ok(often.length >= known.size * 0.85, `${L.id}: ${often.length} of ${known.size} words come up three times or more`);
if (process.argv[2]) console.log(`three times or more: ${often.length} of ${known.size}; twice: ${[...known].filter((w) => count.get(w) === 2).join(", ")}`);
if (process.argv[2]) console.log(`once: ${lonely.length} of ${known.size}: ${lonely.join(", ")}`);

}

/* ── sentences on the schedule ── */
for (const id of Langs.ids()) {
  const all = [...PATH.items.values()].filter((it) => it.kind === "sent" && it.id.startsWith(id + ".")), back = all.filter((it) => it.review);
  ok(back.length > 600 && back.length < 1300, `${id}: ${back.length} sentences come back`);
  ok(back.every((it) => it.tiles.length > 1 && !/\.d\./.test(it.id)), id + ": lines of conversations are not on the schedule");
  for (const t of THEMES) ok(back.some((it) => it.id.startsWith(`${id}.s.${t.id}.`)), `${id}: a sentence of ${t.id} comes back`);
}
{ const days = [...PATH.items.keys()].filter((k) => PATH.items.get(k).review).map((k) => Memory.seed(k, 4, 100, 100, 60)[3]); ok(Math.max(...days) <= 160 && Math.min(...days) > 100 && new Set(days).size > 50, "old sentences are spread over two months"); }

/* ── by ear, aloud, and a second try ── */
Quiz.setMic(true);
for (const it of PATH.items.values()) if (it.kind === "sent" && it.review) {
  const ear = Quiz.question(it, true, 2), say = Quiz.question(it, true, 4), build = Quiz.question(it, false, 0);
  ok(ear.type === "build" && ear.hear === it.say && !ear.show && Quiz.correct(ear, it.tiles.join(ear.joiner)), it.id + " by ear");
  ok(say.type === "speak" && Quiz.correct(say, "x\n" + it.text) && !Quiz.correct(say, "zzzz"), it.id + " aloud");
  const L = Langs.ofItem(it.id), n = it.tiles.length;
  ok(Quiz.hint(build, it.tiles.slice(0, n - 1).join(L.joiner)).start === n - 1, it.id + " hint counts the right start");
}
{ const q = Quiz.question(PATH.items.get("es.w.mercado"), false, 3), x = Quiz.hint(q, "xx"); ok(/^e… m…$/.test(x.letters) && !x.close && Quiz.hint(q, "el mercad").close, "a typed word: first letters only: " + JSON.stringify([q.answer, x])); }
for (const id of ["es.w.arroz", "es.w.comer"]) for (let i = 0; i < 30; i++) { const q = Quiz.question(PATH.items.get(id), true, i % 3), wrong = q.options.find((o) => o !== q.answer), x = Quiz.hint(q, wrong); ok(x.pick && (x.pick.front === wrong || x.pick.back === wrong), `${id}: says what "${wrong}" is`); }

/* ── the check-up ── */
const m = (right, wrong) => ({ right, wrong }), DAY = 864e5;
ok(Checkup.estimate([100, 100], [m(3, 0), m(3, 0)]) === 200 && Checkup.estimate([100, 100], [m(3, 0), m(0, 0)]) === 100, "all right, none right");
ok(Checkup.estimate([120], [m(1, 3)]) === 0, "guessing one in four counts for nothing");
ok(Checkup.due([], 0) === 0 && Checkup.due([{ at: 0 }], 5 * DAY) === null && Checkup.due([{ at: 0 }], 30 * DAY) === 30 && Checkup.due([{ at: 0 }, { at: 31 * DAY }], 40 * DAY) === null, "first, not yet, 30 days, done");
ok(Checkup.due([{ at: 0 }, { at: 31 * DAY }], 91 * DAY) === 90 && Checkup.due([{ at: 0 }], 200 * DAY) === 90 && Checkup.due([{ at: 0 }, { at: 95 * DAY }], 400 * DAY) === null, "90 days, missed, done");
{ const a = { tests: [{ course: "es", at: 1, words: 5 }] }, b = { tests: [{ course: "es", at: 1, words: 5 }, { course: "en", at: 2, words: 9 }] }; for (const x of [TSync.mergeState(a, b, true), TSync.mergeState(b, a, false), TSync.mergeState(TSync.mergeState(a, b, true), b, true)]) ok(x.tests.length === 2 && x.tests[1].words === 9, "check-ups from two devices"); ok(TSync.mergeState({}, {}, true).tests.length === 0, "no check-ups"); }

/* ── how fluent ── */
const say = (...parts) => parts.flatMap(([on, s]) => Array(Math.round(s / 0.05)).fill(!!on));
{ const f = Sound.flow(say([0, 2], [1, 4], [0, 0.2], [1, 3], [0, 2.5], [1, 5], [0, 4]), 0.05); ok(f.spoke === 12 && f.pause === 2.5 && f.pauses === 1, "12 s of speech, one pause of 2.5 s: " + JSON.stringify(f)); }
ok(Sound.flow(say([0, 5]), 0.05).spoke === 0 && Sound.flow([], 0.05).pause === 0, "silence");

console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
