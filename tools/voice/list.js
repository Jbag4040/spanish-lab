/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Every text the program can speak, with the voices it needs: [{ t, v: ["f", …] }].   node tools/voice/list.js > list.json
 * Voices: f and m act out the conversations, f2 tells the long story, and all four share words and sentences (js/voicekey.js). */
"use strict";
/* Recordings that were tried and not clear enough to keep, where other voices say the same: "voice/key", one on each line. */
const fs = require("fs"), path = require("path"), skipFile = path.join(__dirname, "skip.txt"), SKIP = new Set(fs.existsSync(skipFile) ? fs.readFileSync(skipFile, "utf8").split(/\s+/) : []);
require("../../tests/load.js");
const { PATH, Langs, VoiceKey, DRILLS, STORIES, SERIES, THEMES, Spanish } = globalThis, L = Langs.get("es"), all = new Map();
const add = (t, ...v) => { const k = VoiceKey.key(t); if (!VoiceKey.clean(t)) return; if (!all.has(k)) all.set(k, { t: String(t).split(" / ")[0], v: [] }); const x = all.get(k); for (const w of v.length ? v : [VoiceKey.voiceOf(t)]) if (!x.v.includes(w)) x.v.push(w); };
for (const w of L.dict.WORDS.values()) add(L.word(w).say);
for (const it of PATH.items.values()) if (it.id.startsWith("es.")) {
  if (it.kind === "read") add(it.say); else if (it.kind === "alpha") add(it.a.word);
  else if (it.kind === "pair") for (const x of [it.a, it.b]) add(x, "f", "m", "f2", "m2");
  else if (it.kind === "sent") it.s.who ? add(it.say, it.s.who) : add(it.say);
}
for (const t of THEMES) for (const l of [t.talk, ...t.more].flat()) add(L.line(l).say, l.who);
for (const e of SERIES) for (const l of e.lines) add(L.line(l).say, l.who === "n" ? "f2" : l.who);
for (const s of STORIES) for (const p of VoiceKey.parts(s.es)) add(p, "f");
for (const x of DRILLS.es.spoken()) add(x.say, ...x.v);
/* The recordings of the exams and of the training for them. */
for (const l of globalThis.Exams.LEVELS) for (const e of [globalThis.Exams.get("es", l), globalThis.Exams.training("es", l)]) if (e) for (const p of e.papers) for (const part of p.parts) for (const r of [...part.rec, ...part.qs.flatMap((q) => q.rec)]) for (const x of r.say) add(x, r.who);
for (const s of globalThis.SHEETS.es.sets) for (const x of s.items) add(globalThis.SHEETS.es.info(x).say, "f");
add(L.sample, "f");
/* Numbers are put together from these pieces: up to 99, the hundreds, and the thousands up to 99. */
for (let n = 0; n < 100; n++) { add(Spanish.number(n), "f"); if (n) add(Spanish.number(n * 1000), "f"); }
for (let n = 1; n < 10; n++) { add(Spanish.number(n * 100), "f"); add(Spanish.number(n * 100 + 1).replace(/ uno$/, ""), "f"); }
module.exports = [...all].map(([k, x]) => ({ k, t: x.t, v: x.v.filter((v) => !SKIP.has(`${v}/${k}`)) }));
if (require.main === module) process.stdout.write(JSON.stringify(module.exports, null, 0));
