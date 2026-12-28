/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Writes js/data/say-en.js: how every English word of the course sounds, spelled for somebody who reads Spanish. The sounds come from the CMU
 * Pronouncing Dictionary (Carnegie Mellon University, BSD license), as packed for npm in cmu-pronouncing-dictionary.
 *   node tools/say-en.js <folder of the unpacked npm package>
 * Run it again after adding English words; tests/englishtest.js names the ones without a sound.
 *
 * How it is spelled: two letters alike make a long vowel (ii in see, uu in food, aa in hot, oo in law). æ is between a and e (cat). a is short
 * and closed (cut, and the weak vowel of about). th: tongue out, only air; dh: the same with voice; sh: a hush; dy: the j of job; z: an s that
 * buzzes; zh: the s of vision; j: only breath. gu before e and i is the g of guerra. The strong syllable is in capitals. */
"use strict";
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
require(path.join(root, "tests/load.js"));
const g = globalThis, src = fs.readFileSync(path.join(process.argv[2], "index.js"), "utf8"), dict = new Map([...src.matchAll(/^\s*"([^"]+)": "([^"]+)"/gm)].map((m) => [m[1], m[2]]));
/* The commonest reading of words spelled alike, and words the dictionary lacks. */
const OWN = {
  live: "L IH1 V", read: "R IY1 D", close: "K L OW1 Z", use: "Y UW1 Z", wind: "W IH1 N D", tear: "T IH1 R", lead: "L IY1 D", excuse: "IH0 K S K Y UW1 Z", minute: "M IH1 N AH0 T", object: "AA1 B JH EH0 K T", present: "P R EH1 Z AH0 N T", record: "R IH0 K AO1 R D", content: "K AA1 N T EH0 N T", project: "P R AA1 JH EH0 K T", was: "W AH1 Z", does: "D AH1 Z", a: "AH0", the: "DH AH0", an: "AE1 N", and: "AE1 N D", because: "B IH0 K AH1 Z", either: "IY1 DH ER0", neither: "N IY1 DH ER0", often: "AO1 F AH0 N", our: "AW1 ER0", hour: "AW1 ER0", been: "B IH1 N", can: "K AE1 N", have: "HH AE1 V", that: "DH AE1 T", resume: "R IH0 Z UW1 M", "résumé": "R EH1 Z AH0 M EY2", house: "HH AW1 S", houses: "HH AW1 Z IH0 Z", accent: "AE1 K S EH2 N T", online: "AO2 N L AY1 N", overcome: "OW2 V ER0 K AH1 M", forbidden: "F ER0 B IH1 D AH0 N", "good-looking": "G UH2 D L UH1 K IH0 NG", coworker: "K OW1 W ER2 K ER0", contents: "K AA1 N T EH0 N T S", costume: "K AA1 S T UW2 M", discount: "D IH1 S K AW2 N T", employee: "EH0 M P L OY0 IY1", essay: "EH1 S EY2", cannot: "K AH0 N AA1 T", email: "IY1 M EY2 L", perfect: "P ER1 F IH0 K T", research: "R IY1 S ER0 CH", researcher: "R IY1 S ER0 CH ER0", sometimes: "S AH1 M T AY2 M Z", subject: "S AH1 B JH EH0 K T", subjects: "S AH1 B JH EH0 K T S", sunscreen: "S AH1 N S K R IY2 N", survey: "S ER1 V EY2", surveys: "S ER1 V EY2 Z", transport: "T R AE1 N S P AO2 R T", august: "AO1 G AH0 S T", lima: "L IY1 M AH0", kilo: "K IY1 L OW0", putting: "P UH1 T IH0 NG", really: "R IY1 L IY0", fie: "F AY1", syrup: "S IH1 R AH0 P", halfway: "HH AE2 F W EY1", "well-being": "W EH2 L B IY1 IH0 NG", "twenty-one": "T W EH2 N T IY0 W AH1 N", separate: "S EH1 P ER0 EY2 T", graduate: "G R AE1 JH UW0 EY2 T", conflict: "K AA1 N F L IH0 K T", contract: "K AA1 N T R AE2 K T", produce: "P R AH0 D UW1 S", progress: "P R AA1 G R EH2 S", refund: "R IY1 F AH2 N D", increase: "IH0 N K R IY1 S", decrease: "D IH0 K R IY1 S", permit: "P ER0 M IH1 T", protest: "P R OW1 T EH2 S T", suspect: "S AH0 S P EH1 K T", desert: "D EH1 Z ER0 T", dessert: "D IH0 Z ER1 T", address: "AH0 D R EH1 S", estimate: "EH1 S T AH0 M AH0 T", wound: "W UW1 N D", sewed: "S OW1 D", sew: "S OW1", bow: "B OW1", row: "R OW1", bass: "B EY1 S", polish: "P AA1 L IH0 SH",
  voicemail: "V OY1 S M EY2 L", wifi: "W AY1 F AY2", laundromat: "L AO1 N D R AH0 M AE2 T", okay: "OW2 K EY1", ok: "OW2 K EY1", "ma'am": "M AE1 M", ms: "M IH1 Z", mr: "M IH1 S T ER0", mrs: "M IH1 S IH0 Z", tv: "T IY2 V IY1", atm: "EY2 T IY2 EH1 M", id: "AY2 D IY1", ceviche: "S AH0 V IY1 CH EY0", arepa: "AH0 R EY1 P AH0", empanada: "EH2 M P AH0 N AA1 D AH0", tamale: "T AH0 M AA1 L IY0", "piñata": "P IY0 N Y AA1 T AH0", "o'clock": "AH0 K L AA1 K", tapping: "T AE1 P IH0 NG", clothes: "K L OW1 Z", arepas: "AH0 R EY1 P AH0 Z", empanadas: "EH2 M P AH0 N AA1 D AH0 Z", clockmaker: "K L AA1 K M EY2 K ER0", octopuses: "AA1 K T AH0 P UH2 S IH0 Z", scaredy: "S K EH1 R D IY0", tidies: "T AY1 D IY0 Z", toothache: "T UW1 TH EY2 K", yum: "Y AH1 M", phew: "F Y UW1", uh: "AH1", ah: "AA1", oh: "OW1",
};
const V = { AA: "aa", AE: "æ", AH: "a", AO: "oo", AW: "au", AY: "ai", EH: "e", ER: "er", EY: "ei", IH: "i", IY: "ii", OW: "ou", OY: "oi", UH: "u", UW: "uu" };
const C = { B: "b", CH: "ch", D: "d", DH: "dh", F: "f", G: "g", HH: "j", JH: "dy", K: "k", L: "l", M: "m", N: "n", NG: "ng", P: "p", R: "r", S: "s", SH: "sh", T: "t", TH: "th", V: "v", W: "w", Y: "i", Z: "z", ZH: "zh" };
/* What may begin an English syllable. */
const START = new Set("B R,B L,B Y,CH,D R,D W,F R,F L,F Y,G R,G L,G W,HH Y,HH W,K R,K L,K W,K Y,M Y,P R,P L,P Y,S K,S L,S M,S N,S P,S T,S W,S F,S K R,S K W,S P R,S P L,S T R,SH R,T R,T W,TH R,TH W,V Y,N Y".split(","));
function spell(phones) {
  const p = phones.split(" ").map((x) => ({ s: x.replace(/\d/, ""), n: /\d/.test(x) ? +x.slice(-1) : null })), at = p.map((x, i) => (V[x.s] ? i : -1)).filter((i) => i >= 0);
  const main = at.filter((i) => p[i].n === 1).pop() ?? at[0] /* the last of two strong ones: four-TEEN, down-TOWN */, cuts = [0];
  for (let k = 0; k < at.length - 1; k++) {
    let from = at[k] + 1; const to = at[k + 1], short = ["AE", "EH", "IH", "UH", "AH"].includes(p[at[k]].s) && p[at[k]].n === 1;
    while (from < to - 1 && !START.has(p.slice(from, to).map((x) => x.s).join(" "))) from++;
    if (from < to && p[from].s === "NG") from++;
    void short; cuts.push(from);
  }
  return cuts.map((from, k) => {
    const to = cuts[k + 1] ?? p.length; let out = "";
    for (let i = from; i < to; i++) {
      const x = p[i], next = p[i + 1], sound = (() => {
        if (x.s === "IY" && x.n === 0) return "i";
        if (V[x.s]) { if (next && next.s === "R" && i + 1 < to) { if (x.s === "AO" || x.s === "OW") return "o"; if (x.s === "IH" || x.s === "IY") return "ii"; if (x.s === "EH") return "ee"; if (x.s === "UH") return "uu"; } return V[x.s]; }
        if (x.s === "G" && next && ["EH", "ER", "EY", "IH", "IY"].includes(next.s)) return "gu";
        if (x.s === "NG" && next && ["K", "G"].includes(next.s)) return "n";
        if (x.s === "T" && i && next && V[next.s] && next.n === 0 && (V[p[i - 1].s] || p[i - 1].s === "R")) return "d"; /* water, city, party */
        if (x.s === "Y" && next && /^I[HY]$/.test(next.s)) return "y";
        return C[x.s];
      })();
      out += sound;
    }
    return at[k] === main && cuts.length > 1 ? out.toUpperCase() : out;
  }).join("-");
}
const E = g.English, words = new Set(), take = (t) => { for (const w of String(t).toLowerCase().replace(/’/g, "'").split(/[^a-zñéáíóú'-]+/)) for (const x of [w, ...w.split("-")]) { const k = x.replace(/^'+|'+$/g, ""); if (k) { words.add(k); if (/'s$/.test(k)) words.add(k.slice(0, -2)); } } };
for (const w of E.WORDS.values()) take(w.word);
for (const k of E.GLOSS.keys()) take(k);
for (const id of ["en"]) for (const it of g.PATH.items.values()) if (it.id.startsWith(id + ".")) take([it.text, it.say, it.front].filter(Boolean).join(" "));
for (const s of g.STORIES) take(s.en);
for (const s of g.SERIES) for (const l of s.lines) take(l.en);
for (const s of g.GRAMMAR_EN) for (const l of s.sentences) take(l.en);
for (const p of g.READ_EN) for (const w of p.words) take(w.en);
for (const p of g.PAIRS_EN) for (const x of p.pairs) take(x.a + " " + x.b);
for (const x of g.DRILLS.en.spoken()) take(x.say);
const out = {}, none = [], BOTH = { close: "klouz/klous" }; /* close: cerrar with a buzzing s, cerca without */
for (const w of [...words].sort()) {
  let p = OWN[w] || dict.get(w);
  if (!p && /'s$/.test(w)) continue;
  if (!p && /s$/.test(w) && dict.get(w.slice(0, -1))) p = dict.get(w.slice(0, -1)) + (/( [PTKF]| TH)$/.test(dict.get(w.slice(0, -1))) ? " S" : " Z");
  if (p) out[w] = BOTH[w] || spell(p); else if (!g.English.NAMES.has(w[0].toUpperCase() + w.slice(1)) && !w.includes("-") && w.length > 1) none.push(w);
}
fs.writeFileSync(path.join(root, "js/data/say-en.js"), `/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* How English words sound, spelled for somebody who reads Spanish. Made by tools/say-en.js, which explains the spelling, from the CMU Pronouncing
 * Dictionary, copyright 1993-2015 Carnegie Mellon University (fonts/BSD-CMU-dictionary.txt). Don't edit by hand. */
(function (g) {
  "use strict";
  g.SAY_EN = Object.fromEntries("${Object.entries(out).map(([k, v]) => k + " " + v).join("|")}".split("|").map((x) => x.split(" ")));
})(typeof window !== "undefined" ? window : globalThis);
`);
console.log(`${Object.keys(out).length} words. Without a sound: ${none.join(" ")}`);
