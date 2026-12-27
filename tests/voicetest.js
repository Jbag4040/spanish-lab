/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Every text the program can speak has its voice clips, and the clips and the list in js/data/voices.js agree. */
"use strict";
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), list = require("../tools/voice/list.js"), { VOICES, VoiceKey, Langs, Spanish } = globalThis;
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; if (fails < 20) console.log("FAIL " + m); } };
const have = Object.fromEntries(Object.entries(VOICES).map(([v, s]) => [v, new Set(s.match(/.{10}/g))])), keys = new Set();
ok(["f", "m", "f2", "m2"].every((v) => have[v]), "four voices");
for (const x of list) { ok(x.k.length === 10 && x.k === VoiceKey.key(x.t) && !keys.has(x.k), "its own file name: " + x.t); keys.add(x.k); for (const v of x.v) ok(have[v] && have[v].has(x.k), `no ${v} clip for "${x.t}": run tools/voice/make_voice.py`); }
for (const [v, set] of Object.entries(have)) {
  const files = new Set(fs.readdirSync(path.join(root, "audio/es", v)).map((f) => f.replace(".mp3", "")));
  for (const k of set) ok(files.has(k), `missing file ${v}/${k}`);
  for (const f of files) { ok(set.has(f), `unlisted file ${v}/${f}`); const size = fs.statSync(path.join(root, "audio/es", v, f + ".mp3")).size; ok(size > 1200 && size < 120000, `odd size ${v}/${f}: ${size}`); }
}
/* Any number up to 99,999 can be put together from the pieces, and its words are known as number words. */
const L = Langs.get("es"), piece = (w) => have.f.has(VoiceKey.key(w));
for (let n = 0; n < 100000; n += n < 1000 ? 1 : 100) {
  const w = Spanish.number(n).split(" "); let i = 0;
  ok(w.every((x) => L.numberWord.test(x)), "number words: " + w.join(" "));
  while (i < w.length) { let j = Math.min(w.length, i + 5); while (j > i && !piece(w.slice(i, j).join(" "))) j--; if (j === i) { ok(false, `${n}: no clip for "${w.slice(i).join(" ")}"`); break; } i = j; }
}
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
