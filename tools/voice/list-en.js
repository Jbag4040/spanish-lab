/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Every English text the program can speak, with the voices it needs: { t, k, v }, one on each line. Used by make_voice_en.py and
 * tests/voicetest.js. Voices as in list.js: f and m act out the conversations, f2 tells the long story, and all four share the rest. */
"use strict";
require("../../tests/load.js");
const { PATH, Langs, VoiceKey, DRILLS, STORIES, SERIES, English, Exams, SHEETS } = globalThis, L = Langs.get("en"), all = new Map();
const add = (t, ...v) => { t = String(t).split(" / ")[0].replace(/…/g, "...").trim(); const k = VoiceKey.key(t); if (!VoiceKey.clean(t)) return; if (!all.has(k)) all.set(k, { t, v: [] }); const x = all.get(k); for (const w of v.length ? v : [VoiceKey.voiceOf(t)]) if (!x.v.includes(w)) x.v.push(w); };
for (const w of L.dict.WORDS.values()) add(L.word(w).say);
for (const it of PATH.items.values()) if (it.id.startsWith("en.")) {
  if (it.kind === "read") add(it.say); else if (it.kind === "alpha") { add(it.a.ch, "f"); add(`${it.a.ch}. ${it.a.word}`, "f"); }
  else if (it.kind === "pair") for (const x of [it.a, it.b]) add(x, "f", "m", "f2", "m2");
  else if (it.kind === "sent") it.s.who ? add(it.say, it.s.who) : add(it.say);
}
for (const t of L.themes) for (const l of [t.talk, ...t.more].flat()) add(L.line(l).say, l.who);
for (const e of SERIES) for (const l of e.lines) add(L.line(l).say, l.who === "n" ? "f2" : l.who);
for (const s of STORIES) for (const p of VoiceKey.parts(s.en)) add(p, "f");
for (const x of DRILLS.en.spoken()) add(x.say, ...x.v);
for (const l of Exams.LEVELS) for (const e of [Exams.get("en", l), Exams.training("en", l)]) if (e) for (const p of e.papers) for (const part of p.parts) for (const r of [...part.rec, ...part.qs.flatMap((q) => q.rec)]) for (const x of r.say) add(x, r.who);
for (const s of SHEETS.en.sets) for (const x of s.items) add(SHEETS.en.info(x).say, "f");
add(L.sample, "f");
/* Numbers are put together from these pieces: up to 99, the hundreds, and the thousands up to 99. */
for (let n = 0; n < 100; n++) { add(English.number(n), "f"); if (n) add(English.number(n * 1000), "f"); }
for (let n = 1; n < 10; n++) add(English.number(n * 100), "f");
/* Words whose recording came from Thai Lab keep the voice they have there, not the one whose turn it would be: "key voice", one on each line. */
const OTHER = new Map(require("fs").readFileSync(require("path").join(__dirname, "voice-en.txt"), "utf8").trim().split("\n").map((l) => l.split(" ")));
module.exports = [...all].map(([k, x]) => ({ k, t: x.t, v: x.v.length === 1 && OTHER.has(k) ? [OTHER.get(k)] : x.v }));
if (require.main === module) for (const x of module.exports) console.log(JSON.stringify(x));
