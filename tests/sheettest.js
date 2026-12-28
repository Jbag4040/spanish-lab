/* The writing sheets: every letter can be drawn, every kind of sheet comes out for every set, nothing
 * runs off the paper. Run: node tests/sheettest.js */
"use strict";
require("./load.js");
const fs = require("fs"), path = require("path");
const { Hand, Sheets, SHEETS, I18N, Langs, Spanish, VoiceKey } = globalThis;
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; if (bad < 40) console.log("FAIL", m); } };

/* ── the path of the pen ── */
for (const c of "abcdefghijklmnñopqrstuvwxyzáéíóúüABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚÜ0123456789¿?¡!.,") ok(Hand.knows("es", c), "no strokes for " + c);
for (const w of Spanish.WORDS.values()) if (/^[\p{L} ]+$/u.test(w.es)) ok(Hand.knows("es", w.es), "cannot write " + w.es);
for (const w of globalThis.English.WORDS.values()) if (/^[a-z ]+$/i.test(w.word)) ok(Hand.knows("en", w.word), "cannot write " + w.word);
for (const c of ["es", "en"]) { ok(SHEETS[c].words.length > 30, `${SHEETS[c].words.length} themes have words to write`); for (const u of SHEETS[c].words) ok(u.words.length > 4 && u.words.every((w) => Hand.knows(c, w.text) && w.mean && w.pic), "words of " + u.title); }
for (const u of SHEETS.es.words) ok(u.words.length > 4 && u.words.every((w) => Hand.knows("es", w.text) && w.mean && w.pic), "words of " + u.title);
ok(SHEETS.es.words.length > 30, `${SHEETS.es.words.length} themes have words to write`);
for (const f of SHEETS.es.families) ok(f.words.length > 2 && f.words.every((w) => w.text.endsWith(f.end)), "family " + f.end);
/* What a learner drew. */
for (const [lang, list] of [["es", "A a B g i k Q s 5 ñ á ü Ñ É ¿ ¡".split(" ")], ["en", "A a B g W w 7".split(" ")]]) for (const ch of list) {
  const b = Hand.lines(lang).base, path_ = Hand.lay(ch, lang).parts.flatMap((p) => p.strokes.map((s) => s.map(([x, y]) => [p.x + x, p.y + y - b])));
  ok(Hand.check(ch, lang, path_) === "good", `${ch} drawn right is right`); ok(Hand.check(ch, lang, path_.map((s) => s.slice().reverse())) === "dir", `${ch} drawn backwards is noticed`);
  ok(Hand.check(ch, lang, [path_[0].slice(0, 2)]) === "short", `half of ${ch} is not enough`); ok(["off", "start"].includes(Hand.check(ch, lang, [[[900, -300], [1500, 900], [1900, -200]]])), `a scribble is not ${ch}`);
}

/* From memory, with a hand that shakes, leans and writes too large or small: nearly every letter is known for what it is,
 * hardly any other passes for it, and a letter with a stroke left out does not count. */
{
  let seed = 7; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647, G = () => (R() + R() + R() + R() - 2) / 0.58;
  const hand = (ch, lang, k) => { const b = Hand.lines(lang), T = b.top - b.base, sx = 1 + G() * 0.1 * k, sy = 1 + G() * 0.07 * k, lean = G() * 0.06 * k, dx = G() * T * 0.2, dy = G() * T * 0.05 * k; return Hand.model(ch, lang).map((s) => { const l = Hand.long(s), m = Math.max(1, Math.round(l / 25)), w = 0.006 + R() * 0.006, p = R() * 6, q = R() * 6; return Array.from({ length: m + 1 }, (_, i) => { const d = l * i / m, a = Hand.along(s, d); return [a.x * sx + a.y * lean + dx + Math.sin(d * w + p) * T * 0.03 * k, a.y * sy + dy + Math.sin(d * w + q) * T * 0.03 * k]; }); }); };
  for (const lang of Langs.ids()) for (const kind of ["letter", "vowel", "number"]) {
    const D = SHEETS[lang], all = [...new Set(D.sets.filter((s) => s.kind === kind).flatMap((s) => s.items).flatMap((c) => D.info(c).forms))];
    if (!all.length) continue;
    const pass = (want, mine) => Hand.check(want, lang, mine, { free: true }) === "good" && Hand.instead(want, lang, mine, all, { free: true }) === null;
    let right = 0, tried = 0, through = 0, others = 0;
    for (const ch of all) { ok(pass(ch, Hand.model(ch, lang)), `${ch} written exactly is right`); for (let i = 0; i < 3; i++) { tried++; if (pass(ch, hand(ch, lang, 0.8))) right++; } const mine = hand(ch, lang, 0.8); for (const want of all) if (want !== ch) { others++; if (pass(want, mine)) through++; } }
    ok(right / tried > 0.93, `${lang} ${kind}: ${right} of ${tried} shaky ones are read`); ok(through / others < 0.006, `${lang} ${kind}: ${through} of ${others} wrong ones pass`);
    let kept = 0, parts = 0; for (const ch of all) { const m = Hand.model(ch, lang); if (m.length > 1) m.forEach((_, k) => { parts++; if (pass(ch, m.filter((x, i) => i !== k))) kept++; }); }
    ok(kept <= Math.max(1, parts * 0.05), `${lang} ${kind}: ${kept} of ${parts} pass with a stroke left out`);
  }
}

/* ── the sheets ── */
const box = (svg) => { let out = 0; const [, , W, H] = svg.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number); for (const [, d] of svg.replace(/<g transform.*?<\/g>/g, "").matchAll(/ d="([^"]+)"/g)) { const v = d.match(/-?\d+(\.\d+)?/g); if (!v || /[HVh]/.test(d)) continue; for (let i = 0; i + 1 < v.length; i += 2) if (v[i] < 8 || v[i] > W - 8 || v[i + 1] < 8 || v[i + 1] > H - 16) out++; } return out; };
for (const lang of Langs.ids()) {
  const D = SHEETS[lang], L = Langs.get(lang), t = L.ui.sh, kinds = Sheets.kinds(lang);
  ok(kinds.length === 19, lang + " has all its kinds of sheet");
  for (const k of kinds) {
    ok(t.kinds[k.id] && t.kinds[k.id][0] && t.how[k.id === "own" ? "own" : k.id], `${lang} ${k.id} has its texts`);
    for (const paper of ["letter", "a4"]) for (const set of k.uses.includes("L") ? ["all", ...D.sets.map((s) => s.id)] : ["s1"]) {
      if (["hunt", "match", "recall", "dictation"].includes(k.id) && set !== "all" && D.sets.find((s) => s.id === set).kind !== "letter") continue;
      const p = Sheets.make({ lang, page: L.page, t, kind: k.id, set, size: "medium", paper, seed: 5, word: 3 }), at = `${lang} ${k.id} ${set} ${paper}`;
      ok(p.length > 0 && p.length < 60, `${at}: ${p.length} pages`);
      for (const s of p) { ok(!/NaN|undefined|null|Infinity/.test(s), at + " has a hole in it"); ok(box(s) === 0, `${at}: ${box(s)} points off the paper`); }
      if (set === "all" && k.id === "trace") for (const ch of D.all) ok(p.join("").length > 0 && D.info(ch).name, ch + " has a name");
    }
  }
  /* A dictation is the same every time it is asked for, and different for another code. */
  const d1 = Sheets.dictated(lang, "s1", 12).map((x) => x.ch).join(), d2 = Sheets.dictated(lang, "s1", 12).map((x) => x.ch).join();
  ok(d1 === d2 && d1 !== Sheets.dictated(lang, "s1", 13).map((x) => x.ch).join(), lang + " dictation goes by its code");
  for (const a of D.alike) ok(a.items.length > 1 && a.tip && a.items.every((x) => Hand.knows(lang, x)), `${lang} look-alikes ${a.items}`);
  for (const l of D.lines) ok(Hand.knows(lang, l.text) && l.mean, "line " + l.text);
  for (const s of D.sets) for (const x of s.items) { const i = D.info(x); ok(Hand.knows(lang, x) && i.name && i.say, `${lang} ${s.id} ${x}`); }
  /* Every letter is in one of the sets that are not "all". */
  const inSets = new Set(D.sets.filter((s) => /^s/.test(s.id)).flatMap((s) => s.items)); for (const x of D.all) ok(inSets.has(x), `${lang}: ${x} is in no set`);
}

const clip = (text, c) => { const k = VoiceKey.key(text); return ["f", "m", "f2", "m2"].some((v) => fs.existsSync(path.join(__dirname, "../audio/" + c, v, k + ".mp3"))); };
for (const c of ["es", "en"]) for (const s of SHEETS[c].sets) for (const x of s.items) ok(clip(SHEETS[c].info(x).say, c), `no ${c} voice for ${SHEETS[c].info(x).say}`);
console.log(`${n} checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
