/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Answers people really give, one right answer in every question, and two devices that meet. */
"use strict";
require("./load.js");
const fs = require("fs"), path = require("path"), { Quiz, TSync, Memory, Pack, Langs } = globalThis, L = Langs.get("es"), read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 30) console.log("FAIL " + m); } };

/* ── typed ── */
const typed = (key, given) => Quiz.grade(Quiz.question(Quiz.items.get("es.w." + key), false, 3), given);
for (const [k, a] of [["casa", "la casa"], ["casa", "casa"], ["casa", "La Casa"], ["café", "el cafe"], ["adiós", "adios"], ["cómo estás", "¿Cómo estás?"], ["buenos días", "buenos dias"], ["perro", "un perro".slice(3)]]) ok(typed(k, a).ok, `typed "${a}" for ${k}`);
for (const [k, a] of [["casa", "el casa"], ["gato", "perro"], ["año", "ano"], ["perro", "pero sin"], ["dos", "tres"]]) ok(!typed(k, a).ok, `"${a}" is not ${k}`);
{ const g = typed("mañana", "manana"); ok(g.ok && g.near, "n for ñ is a slip, and pointed out"); }
/* ── spoken ── */
const say = (answer, heard) => Quiz.correct({ id: "es.w.x", type: "speak", answer }, heard);
for (const [want, heard] of [["cinco", "5"], ["cinco", "Cinco."], ["veinte", "20"], ["casa", "la casa"], ["buenos días", "Buenos días"], ["sí", "si por favor"], ["niño", "el niño"]]) ok(say(want, heard), `${want}, heard as ${heard}`);
for (const [want, heard] of [["pero", "perro"], ["cinco", "15"], ["uno", "ninguno"], ["año", "ano"]]) ok(!say(want, heard), `${want} is not ${heard}`);
for (const it of Quiz.items.values()) if (it.kind === "word") ok(Quiz.correct({ id: it.id, type: "speak", answer: it.spoken }, it.spoken) && Quiz.correct({ id: it.id, type: "speak", answer: it.spoken }, it.say), it.id + " said right is right");

/* ── one right answer in every question ── */
for (const C of Langs.all()) {
const by = new Map(); for (const side of ["front", "back"]) for (const w of Quiz.cards(C)) { const k = side + w[side]; if (!by.has(k)) by.set(k, []); by.get(k).push(w); }
for (const it of Quiz.items.values()) if (it.kind === "word" && it.id.startsWith(C.id + ".") && it.front !== it.back) for (const v of [0, 1, 2]) {
  const q = Quiz.question(it, true, v), side = q.answer === it.back ? "back" : "front";
  ok(q.options.length === 4 && new Set(q.options).size === 4 && q.options.includes(q.answer), it.id + " has four choices");
  for (const o of q.options) if (o !== q.answer) ok(!(by.get(side + o) || []).every((w) => Quiz.alike(w, it)), `${it.id}: ${o} would be right too`);
}
}
/* In English: no apostrophes needed, a word with the same meaning is right too, and one that isn't, isn't. */
const typedEn = (key, given) => Quiz.grade(Quiz.question(Quiz.items.get("en.w." + key), false, 3), given);
for (const [k, a] of [["house", "house"], ["house", "home"], ["don't", "dont"], ["what's your name", "What's your name?"], ["speak", "talk"], ["I'm".toLowerCase(), "I’m"]]) ok(typedEn(k, a).ok, `typed "${a}" for ${k}`);
for (const [k, a] of [["house", "horse"], ["ship".length ? "cat" : "", "dog"], ["three", "tree"]]) ok(!typedEn(k, a).ok || typedEn(k, a).near, `"${a}" is not ${k}`);

/* ── two devices ── */
const d = Memory.day(), right = [20, 5, d, d + 18, 6, 0], miss = Memory.answer("x", right, Memory.AGAIN);
ok(Memory.pick(miss, right) === miss && Memory.pick(right, miss) === miss, "a miss is not undone by a sync on the same day");
const start = () => TSync.points({ xp: 300, best: {}, mem: {} }), a = start(), b = start();
TSync.earn(a, "phone", 100); TSync.earn(b, "laptop", 50);
const both = TSync.mergeState(a, b, false);
ok(both.xp === 450 && TSync.mergeState(both, a, false).xp === 450 && TSync.mergeState(both, both, false).xp === 450, "points from two devices add up, once");
const visitor = { xp: 40, savedAt: 5, best: { "es.a": { pct: 90, at: 1 } } }, joined = TSync.mergeState(both, TSync.guest(visitor, both), false);
ok(joined.xp === 490 && joined.best["es.a"] && TSync.mergeState(joined, TSync.guest(visitor, joined), false).xp === 490, "points from before signing in are added, once");
const old = Object.assign(start(), { savedAt: 10, best: { "es.a": { pct: 90, at: 1 } } }), empty = { xp: 0, best: {}, mem: {}, erased: 20 };
for (const m of [TSync.mergeState(old, empty, true), TSync.mergeState(empty, old, false)]) ok(m.xp === 0 && !Object.keys(m.best).length && m.erased === 20, "progress from before erasing does not come back");
{ const back = Pack.open(JSON.parse(JSON.stringify(Pack.close(Object.assign({ log: {}, settings: {} }, empty))))); ok(back.erased === 20, "and that travels through the account"); }

/* ── a program of its own: nothing is shared with Thai Lab, which may stand at the same address ── */
const root = path.join(__dirname, ".."), files = [...fs.readdirSync(path.join(root, "js")).filter((f) => f.endsWith(".js")).map((f) => "js/" + f), ...fs.readdirSync(path.join(root, "js/data")).map((f) => "js/data/" + f), "js/lang/es.js", "js/lang/en.js", "sw.js", "index.html", "manifest.webmanifest", "css/styles.css"];
for (const f of files) { const t = read(f); ok(!/thailab|labs\.thai|thai-lab|[\u0E00-\u0E7F]/i.test(t), f + " still has a name or a letter from Thai Lab"); }
ok(/labs: \{ spanish:/.test(read("js/account.js")), "the account keeps this progress under its own name");
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
