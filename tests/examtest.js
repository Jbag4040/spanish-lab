/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The practice exams: as many parts and questions as the exams they are modeled on, every question answerable, and
 * marks that turn into the right result. Run: node tests/examtest.js */
"use strict";
const fs = require("fs"), path = require("path");
require("./load.js");
require("../js/scenes.js");
const { Exams: E, Langs, Scenes, VoiceKey, TSync, I18N } = globalThis;
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log("FAIL", m); } };

/* Questions in each part, as published in the guides to DELE A1 and A2 (Instituto Cervantes). */
const SHAPES = { es: {
  A1: { R: [45, 5, 6, 6, 8], L: [25, 5, 5, 8, 7], W: [25, 1, 1], S: [10, 1, 1, 5] },
  A2: { R: [60, 5, 8, 6, 6], L: [40, 6, 6, 6, 7], W: [45, 1, 1], S: [12, 1, 1, 5] },
  B1: { R: [70, 6, 6, 6, 6, 6], L: [40, 6, 6, 6, 6, 6], W: [60, 1, 1], S: [15, 1, 4, 2, 4] },
  B2: { R: [70, 6, 10, 6, 14], L: [40, 6, 6, 6, 6, 6], W: [80, 1, 1], S: [20, 3, 2, 3] },
}, en: { /* LanguageCert A1 and A2, Cambridge B1 Preliminary and B2 First */
  A1: { L: [20, 7, 7, 6, 6], RW: [80, 6, 5, 7, 8, 1, 1], S: [6, 5, 3, 2, 3] },
  A2: { RW: [60, 6, 7, 5, 6, 6, 1, 1], L: [30, 5, 5, 5, 5, 5], S: [10, 4, 5] },
  B1: { R: [45, 5, 5, 5, 5, 6, 6], W: [45, 1, 1], L: [30, 7, 6, 6, 6], S: [12, 4, 1, 3, 3] },
  B2: { R: [75, 8, 8, 8, 6, 6, 6, 10], W: [80, 1, 1], L: [40, 8, 10, 5, 7], S: [14, 4, 2, 3, 3] },
} };
const TOTALS = { es: { A1: { l: 25, r: 25 }, A2: { l: 25, r: 25 }, B1: { l: 30, r: 30 }, B2: { l: 30, r: 36 } }, en: { A1: { l: 26, r: 26 }, A2: { l: 25, r: 30 }, B1: { l: 25, r: 32 }, B2: { l: 30, r: 42, u: 28 } } };
const scenes = new Set(Scenes.list.map((s) => s.en));
for (const side of ["es", "en"]) for (const level of E.LEVELS) {
  const SHAPE = SHAPES[side], TOTAL = TOTALS[side];
  const e = E.get(side, level), L = Langs.get(side), at = `${side} ${level}`;
  ok(e, at + " exists"); if (!e) continue;
  ok(JSON.stringify(Object.fromEntries(e.papers.map((p) => [p.id, [p.min, ...p.parts.map((x) => x.qs.length)]]))) === JSON.stringify(SHAPE[level]), at + " has the parts of the real exam");
  const sum = {};
  for (const p of e.papers) {
    const right = {}, wrong = {};
    E.each(p, (q, id, part) => {
      const here = `${at} ${p.id} ${id}`, texts = [q.q, ...q.text, ...q.opts, ...q.points, ...q.tasks, ...(q.model ? [q.model] : [])];
      ok(texts.every((x) => x.t) && part.how.t && part.how.m, here + " has all its texts");
      ok(part.how.t !== part.how.m, here + " instructions in both languages");
      ok(q.rec.concat(part.rec).every((r) => r.who && r.t && r.m && r.say.length ), here + " recordings name a voice and are in the exam's language");
      ok(q.pics.every((x) => scenes.has(x)), here + " pictures exist: " + q.pics.filter((x) => !scenes.has(x)));
      if (part.type === "mc") { ok(q.opts.length === 3 || (side === "en" && q.opts.length === 4), here + " has the usual number of choices: " + q.opts.length); ok(new Set(q.opts.map((o) => o.t)).size === q.opts.length, here + " choices differ"); right[id] = 0; wrong[id] = 1; }
      if (part.type === "match") { ok(part.bank[q.answer], here + " points to an entry of the list"); right[id] = q.answer; wrong[id] = (q.answer + 1) % part.bank.length; }
      if (part.type === "gap") { ok(q.accept.length && q.accept.every((a) => E.mark(q, part, " " + a.toUpperCase() + ". ", L).got === 1), here + " accepts its own answers"); right[id] = q.accept[0]; wrong[id] = "zzz"; }
      if (part.type === "trans") { ok(q.key && q.accept.every((a) => a.length === 2 && a.join(" ").toLowerCase().includes(q.key.toLowerCase())), here + " uses the word given"); right[id] = q.accept[0].join(" "); wrong[id] = "zzz"; ok(E.mark(q, part, q.accept[0][0] + " zzz", L).got === 1, here + " half right gets half"); }
      const hole = q.q.t.match(/^\((\d+)\)$/);
      if (hole) ok(part.text.some((x) => new RegExp(`\\(${hole[1]}( [^)]+)?\\)`).test(x.t)), here + " has its gap in the text");
      if (part.type === "write") { const words = L.split(q.model.t).filter((x) => !x.sep).length; ok(q.model.m && words >= part.words * 0.9, `${here} model answer is long enough: ${words} of ${part.words}`); }
      if (part.type === "say") ok(q.model && q.model.m && q.time && q.time[1] >= 15, here + " has a model answer and a time");
    });
    for (const [k, v] of Object.entries(E.score(p, right, L))) { ok(v.got === v.of, `${at} ${p.id} ${k}: right answers get full marks`); sum[k] = (sum[k] || 0) + v.of; }
    for (const v of Object.values(E.score(p, wrong, L))) ok(v.got === 0, `${at} ${p.id}: wrong answers get nothing`);
    for (const v of Object.values(E.score(p, {}, L))) ok(v.got === 0, `${at} ${p.id}: an empty paper gets nothing`);
    /* Both plays and the pauses fit into the time of the paper. */
    if (p.id === "L") {
      const secs = (r) => r.say.reduce((a, s) => { const f = path.join(__dirname, "../audio", side, r.who, VoiceKey.key(s) + ".mp3"); return a + (fs.existsSync(f) ? fs.statSync(f).size / 5000 : 0); }, 0.6);
      const tape = p.parts.reduce((a, x) => a + (x.rec.length ? 7 + 2 * x.rec.reduce((b, r) => b + secs(r), 0) : x.qs.reduce((b, q) => b + 7 + 2 * q.rec.reduce((c, r) => c + secs(r), 0), 0)), 0) / 60;
      ok(tape < p.min * 0.85, `${at} recordings take ${tape.toFixed(1)} of ${p.min} minutes`);
      if (process.argv[2]) console.log(at, "tape", tape.toFixed(1), "of", p.min);
    }
  }
  ok(Object.entries(TOTAL[level]).every(([k, v]) => sum[k] === v), `${at} marks: ${JSON.stringify(sum)}`);
  ok(Object.keys(E.PASS[side][level]).every((k) => e.papers.some((p) => E.skillsOf(p).includes(k))), at + " has every skill");
}

/* Marks to points to a result. */
for (const side of ["es", "en"]) for (const l of E.LEVELS) for (const [k, p] of Object.entries(E.PASS[side][l])) {
  const of = (TOTALS[side][l] || {})[k] || 60, need = Math.round(p * of);
  ok(E.points(l, k, need / of, side) >= 60 && E.points(l, k, (need - 1) / of, side) < 60, `${side} ${l} ${k}: ${need} of ${of} is the pass mark`);
  ok(E.points(l, k, 0, side) === 0 && E.points(l, k, 1, side) === 100, `${l} ${k} goes from 0 to 100`);
}
ok(!E.result("A2", { l: [80, 1] }, "es").all && !E.result("A2", undefined, "es").all, "no result before every paper is done");
const r = E.result("A2", { l: [80, 1], r: [75, 2], w: [45, 5], s: [44, 3] }, "es");
ok(r.all && r.total === 61 && r.grade === "pass" && r.at === 5, "a strong paper makes up for its weak partner");
ok(E.result("A2", { l: [100, 1], r: [70, 2], w: [40, 5], s: [100, 3] }, "es").grade === "below", "but not for the other pair, as in the real exam");
ok(E.result("A2", { l: [100, 1], r: [70, 2], w: [40, 5], s: [100, 3] }, "en").grade === "good", "in English every paper counts the same");
ok(E.judged("w", [3, 3, 3]) === 0.6 && Math.abs(E.judged("s", [3, 3, 3, 3]) - 0.6) < 1e-9 && E.judged("s", [5, 5, 5, 5, 5]) === 1, "criteria to a share");
ok(JSON.stringify(E.order(4, "x")) === JSON.stringify(E.order(4, "x")) && E.order(4, "x").slice().sort().join() === "0,1,2,3", "options keep their order for a seed");
ok(new Set(Array.from({ length: 60 }, (_, i) => E.order(3, i).join())).size === 6, "and every order comes up");
ok(new Set(Array.from({ length: 60 }, (_, i) => E.order(3, i)[0])).size === 3, "the right one is not always first");
for (const odd of ["constructor", "__proto__", "toString", "", "C9", undefined]) ok(E.get("es", odd) === null && E.training("en", odd) === null, "no exam called " + odd);
/* Kept with the progress. */
const m = TSync.mergeState({ xp: 1, exams: { "es.A1": { l: [50, 1], r: [70, 1] } } }, { xp: 1, exams: { "es.A1": { l: [65, 2] }, "es.B2": { s: [30, 2] } } }, false);
ok(m.exams["es.A1"].l[0] === 65 && m.exams["es.A1"].r[0] === 70 && m.exams["es.B2"].s[0] === 30, "two devices: the best of each paper");
console.log(`${n} checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
