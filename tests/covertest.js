/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What the exams ask for is taught before them: the words of every exam, and every kind of task.
 * Run: node tests/covertest.js   (node tests/covertest.js 1 prints what is not taught)
 * Names of people and places are left out: the exam explains them, as a real one does. */
"use strict";
require("./load.js");
const { PATH, Exams, Langs } = globalThis;
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log("FAIL", m); } };
const LEAST = { A1: 0.97, A2: 0.97, B1: 0.97, B2: 0.97 };
const textsOf = (e) => e.papers.flatMap((p) => p.parts.flatMap((part) => [part.title, ...part.text, ...part.bank, ...part.rec, ...part.qs.flatMap((q) => [q.q, ...q.text, ...q.opts, ...q.rec, ...q.points, ...q.tasks, q.model])])).filter(Boolean).map((x) => x.t);
for (const ES of Langs.all()) {
const C = ES.id, known = new Set(), kinds = {};
for (const s of PATH[C]) for (const l of s.lessons) {
  if (l.kind === "train") (kinds[l.level] = kinds[l.level] || []).push(l.paper);
  for (const it of l.items || []) { if (it.key) known.add(it.key); for (const k of it.words || []) known.add(k); }
  if (l.kind !== "checkpoint" || !Exams.get(C, l.level)) continue;
  const e = Exams.get(C, l.level), t = Exams.training(C, l.level);
  for (const [what, src] of [["exam", e], ["training", t]]) {
    let all = 0, got = 0; const left = new Map();
    for (const x of textsOf(src)) for (const w of ES.split(x)) {
      if (w.sep || !/[a-záéíóúñü]/i.test(w.t) || !ES.counts(w)) continue;
      if (/^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+$/.test(w.t) && !ES.find(w.k)) continue; /* a name */
      all++; if (known.has(w.k)) got++; else left.set(w.k, (left.get(w.k) || 0) + 1);
    }
    if (process.argv[2]) console.log(`${C} ${l.level} ${what}: ${(100 * got / all).toFixed(1)}% of ${all} words taught before it. Not taught: ${[...left].map(([k, c]) => (c > 1 ? k + " ×" + c : k)).join(", ")}`);
    ok(got / all >= LEAST[l.level], `${C} ${l.level} ${what}: ${(100 * got / all).toFixed(1)}% of the words are taught before it`);
  }
  const has = (x) => [...new Set(x.papers.flatMap((p) => p.parts.map((q) => q.skill + q.type)))].sort().join();
  ok(has(e) === has(t), `${C} ${l.level}: every kind of task is practiced`);
  ok(new Set(kinds[l.level]).size >= 4, `${C} ${l.level}: all four skills have a training lesson`);
}
}
console.log(`${n} checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
