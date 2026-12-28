/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Every lesson can be played, every answer is accepted, and no sentence uses a word before it is taught. Also: the engine names no language. */
"use strict";
require("./load.js");
const fs = require("fs"), path = require("path"), { Quiz, PATH, THEMES, Langs, LISTENQ, READ, DRILLS } = globalThis, ES = Langs.get("es"), lessons = PATH.es.flatMap((s) => s.lessons);
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 30) console.log("FAIL " + m); } };

const ids = new Set(), EN = Langs.get("en");
for (const lessons of Langs.ids().map((c) => PATH[c].flatMap((s) => s.lessons))) { ids.clear();
for (const l of lessons) { ok(!ids.has(l.id), "duplicate lesson " + l.id); ids.add(l.id); ok(l.title && l.icon && (l.kind === "story" ? l.read : l.kind === "train" || l.items.length) && l.items.every(Boolean), "empty lesson " + l.id); if (l.kind !== "story") for (const audio of [false, true]) ok(Quiz.lesson(l, audio, [], [...l.items]).every(Boolean), l.id + " steps"); }
}
Quiz.setMic(true);
for (const it of Quiz.items.values()) for (const audio of [true, false]) for (const v of [0, 1, 2, 3, 4, 5, 6]) {
  const q = Quiz.question(it, audio, v);
  ok(q && q.ask && q.answer && !/undefined|NaN/.test(JSON.stringify(q)), `${it.id} v${v}`);
  if (q.type === "choice") { ok(q.options.includes(q.answer) && q.options.length >= 2 && new Set(q.options).size === q.options.length && (q.big || q.hear || q.gap), `${it.id} v${v} choices: ${q.options}`); if (q.gap) ok(q.gap.filter((x) => x === null).length === 1 && q.options.length === 4 && !q.gap.includes(q.answer), it.id + " blank"); }
  else ok(Quiz.correct(q, q.answer) && !Quiz.correct(q, "zzzz") && !Quiz.correct(q, ""), `${it.id} v${v} grading`);
  if (q.type === "build") { const left = q.tiles.slice(); for (const w of q.words) { const i = left.indexOf(w); ok(i >= 0, it.id + " tile " + w); left.splice(i, 1); } }
  if (!audio) ok(!q.hear, it.id + " listening without a voice");
}
Quiz.setMic(false);

for (const C of Langs.ids()) {
/* ── goals and levels ── */
for (const s of PATH[C]) { ok(!!s.can, `section "${s.title}" has a can-do goal`); if (!s.abc) ok(!!s.level, `section "${s.title}" has a level`); if (s.lessons.some((l) => l.items.length)) ok(s.lessons.filter((l) => l.kind === "practice").length >= 3, `"${s.title}" has practice`); }
for (const v of PATH.levels[C].levels) { const c = PATH[C].flatMap((s) => s.lessons).find((l) => l.id === "check-" + v.id); ok(c && Quiz.lesson(c, false).length === 20, v.id + " checkpoint"); }

/* ── taught before it is used, and taught once ── */
const seen = new Set();
for (const s of PATH[C]) if (!s.abc && !s.review) for (const l of s.lessons.filter(PATH.core)) {
  if (l.kind === "checkpoint") continue;
  for (const it of l.items) if (it.kind === "word") { ok(!seen.has(it.key) || /^numbers-/.test(l.id), `${C} ${l.id}: ${it.key} taught twice`); seen.add(it.key); }
  for (const it of l.items) if (it.kind === "sent") for (const w of it.words) ok(seen.has(w), `${C} ${l.id}: ${w} used before it is taught`);
}
ok(seen.size > 540, `${seen.size} words are taught`);
for (const s of PATH[C]) for (const l of s.lessons) ok(s.abc || (l.kind !== "story" && !l.items.some((x) => ["read", "alpha", "pair"].includes(x.kind))), l.id + ": reading aloud has its own track");

}
/* ── conversations, numbers, letters ── */
for (const t of THEMES) {
  ok(ES.notes[t.id] && t.extra && t.extra.length >= 4, t.id + " has a note and more sentences");
  [t.talk, ...t.more].forEach((talk, i) => { const x = LISTENQ.es.get(t.id + "." + i); ok(x && x.q && new Set(x.a).size === 3 && x.a.every(Boolean), `listening question ${t.id}.${i}`); ok(new Set(talk.map((l) => l.who)).size === 2 && talk.length >= 6, `${t.id}.${i} is a conversation of two`); });
  for (const l of t.talk) { const other = t.talk.find((o) => o.en !== l.en); const es = ES.line(l).text; ok(Quiz.close(es, l, ES) === 1 && Quiz.close(es.normalize("NFD").replace(/[\u0300\u0301]/g, ""), l, ES) === 1, "line accepted: " + l.es); if (other && other.es.length > 12) ok(Quiz.close(ES.line(other).text, l, ES) < 0.8, `${other.es} taken for ${l.es}`); }
}
for (const t of EN.themes) {
  ok(EN.notes[t.id] && t.extra.length >= 4, t.id + " has a note and more sentences in the English course");
  [t.talk, ...t.more].forEach((talk, i) => { const x = LISTENQ.en.get(t.id + "." + i); ok(x && x.q && new Set(x.a).size === 3 && x.a.every(Boolean), `listening question in Spanish ${t.id}.${i}`); });
  for (const l of t.talk) { const en = EN.line(l).text; ok(Quiz.close(en, l, EN) === 1 && Quiz.close(en.toLowerCase().replace(/['.,?!]/g, ""), l, EN) === 1, "line accepted: " + en); }
}
for (const [k, x] of LISTENQ.es) ok(LISTENQ.en.has(k) && LISTENQ.en.get(k).a.length === x.a.length, "question " + k + " in both languages");
for (let i = 0; i < 40; i++) for (const audio of [true, false]) for (const q of Quiz.numbers("en", audio)) ok(q.options.length === 4 && new Set(q.options).size === 4 && q.options.includes(q.answer) && !/undefined|NaN/.test(JSON.stringify(q)), "numbers " + q.answer);
for (const k of ["chant", "sounds", "vowels", "ladder", "spell", "ends", "hiss", "cluster", "twins", "air", "buzz", "long", "twist", "rush"]) ok(DRILLS.en[k], "English drill " + k);
for (let i = 0; i < 40; i++) for (const audio of [true, false]) for (const q of Quiz.numbers("es", audio)) ok(q.options.length === 4 && new Set(q.options).size === 4 && q.options.includes(q.answer) && !/undefined|NaN/.test(JSON.stringify(q)), "numbers " + q.answer);
ok(READ.length === 10 && READ.every((p) => p.tip && p.words.length >= 6), "ten reading lessons");
for (const k of ["chant", "sounds", "ladder", "twins", "twist", "rush"]) ok(DRILLS.es[k], "drill " + k);

/* ── the engine names no language, so that it can be copied to the next program as it is ── */
for (const f of ["path", "quiz", "studio", "resume", "memory", "sync", "tales", "checkup", "exam", "exams", "drills", "phones", "mouth"]) { const code = fs.readFileSync(path.join(__dirname, "../js", f + ".js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/h\("th"/g, ""); ok(!/"es"|"en"|Spanish\./.test(code), `js/${f}.js names a language`); }
for (const P of [ES, EN]) { const missing = require("../tools/check-pack.js").check(P); ok(!missing.length, "the pack is complete: " + missing.join("; ")); }
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
