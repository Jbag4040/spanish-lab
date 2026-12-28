/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Every text the program can speak has its voice clips, and the clips and the lists in js/data/voices*.js agree. For every course. */
"use strict";
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), LISTS = { es: require("../tools/voice/list.js"), en: require("../tools/voice/list-en.js") }, { VoiceKey, Langs } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 20) console.log("FAIL " + m); } };
for (const L of Langs.all()) {
const lang = L.id;
const have = Object.fromEntries(Object.entries(L.clips).map(([v, s]) => [v, new Set(s.match(/.{10}/g))])), keys = new Set();
ok(["f", "m", "f2", "m2"].every((v) => have[v]), "four voices");
for (const x of LISTS[lang]) { ok(x.k.length === 10 && x.k === VoiceKey.key(x.t) && !keys.has(x.k), "its own file name: " + x.t); keys.add(x.k); for (const v of x.v) ok(have[v] && have[v].has(x.k), `no ${v} clip for "${x.t}": see tools/voice`); }
for (const [v, set] of Object.entries(have)) {
  const files = new Set(fs.readdirSync(path.join(root, "audio/" + lang, v)).map((f) => f.replace(".mp3", "")));
  for (const k of set) ok(files.has(k), `missing file ${v}/${k}`);
  for (const f of files) { ok(set.has(f), `unlisted file ${v}/${f}`); const size = fs.statSync(path.join(root, "audio/" + lang, v, f + ".mp3")).size; ok(size > 1200 && size < 120000, `odd size ${v}/${f}: ${size}`); }
}
/* Any number up to 99,999 can be put together from the pieces, and its words are known as number words. */
const piece = (w) => have.f.has(VoiceKey.key(w));
for (let n = 0; n < 100000; n += n < 1000 ? 1 : 100) {
  const w = VoiceKey.clean(L.number(n).say).split(" "); let i = 0;
  ok(w.every((x) => L.numberWord.test(x)), "number words: " + w.join(" "));
  while (i < w.length) { let j = Math.min(w.length, i + 5); while (j > i && !piece(w.slice(i, j).join(" "))) j--; if (j === i) { ok(false, `${n}: no clip for "${w.slice(i).join(" ")}"`); break; } i = j; }
}
}
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
