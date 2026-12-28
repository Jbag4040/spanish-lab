/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Adds words to lexicon-extra.txt, which tells the English voice how to say what its own list lacks.
 *   node tools/voice/lexicon.js <folder of the npm package cmu-pronouncing-dictionary> word word …
 * Names and foreign words stand below, in the sounds of the same dictionary. */
"use strict";
const fs = require("fs"), path = require("path"), file = path.join(__dirname, "lexicon-extra.txt");
const dict = new Map([...fs.readFileSync(path.join(process.argv[2], "index.js"), "utf8").matchAll(/^\s*"([^"]+)": "([^"]+)"/gm)].map((m) => [m[1], m[2]]));
const OWN = { ana: "AA1 N AH0", amparo: "AA0 M P AA1 R OW0", andrés: "AA0 N D R EH1 S", bogotá: "B OW2 G AH0 T AA1", bolívar: "B OW0 L IY1 V AA0 R", capitán: "K AA2 P IY0 T AA1 N", colón: "K OW0 L OW1 N", doña: "D OW1 N Y AH0", elvira: "EH0 L V IY1 R AH0", emilio: "EH0 M IY1 L IY0 OW0", lucía: "L UW0 S IY1 AH0", lópez: "L OW1 P EH0 Z", mateo: "M AA0 T EY1 OW0", nadia: "N AA1 D IY0 AH0", ramón: "R AA0 M OW1 N", reina: "R EY1 N AH0", ruiz: "R UW0 IY1 Z", ríos: "R IY1 OW0 S", salas: "S AA1 L AH0 S", sanz: "S AA1 N Z", sofía: "S OW0 F IY1 AH0", squi: "S K W ER1", squir: "S K W ER1", rel: "R AH0 L", teo: "T EY1 OW0", tobar: "T OW0 B AA1 R", tomás: "T OW0 M AA1 S", antpitta: "AE1 N T P IH2 T AH0", arepas: "AH0 R EY1 P AH0 Z", ayuda: "AA0 Y UW1 D AH0", café: "K AE0 F EY1", coche: "K OW1 CH EY0", empanadas: "EH2 M P AH0 N AA1 D AH0 Z", piñata: "P IY0 N Y AA1 T AH0", résumé: "R EH1 Z AH0 M EY2", salida: "S AH0 L IY1 D AH0", scaredy: "S K EH1 R D IY0", tidies: "T AY1 D IY0 Z", wifi: "W AY1 F AY2", ms: "M IH1 Z", atm: "EY2 T IY2 EH1 M", websites: "W EH1 B S AY2 T S", ortiz: "AO0 R T IY1 Z", diego: "D IY0 EY1 G OW0", paco: "P AA1 K OW0", soto: "S OW1 T OW0", vega: "V EY1 G AH0", "all's": "AO1 L Z" };
const V = { AA: "ɑ", AE: "æ", AO: "ɔ", AW: "W", AY: "I", EH: "ɛ", EY: "A", IH: "ɪ", IY: "i", OW: "O", OY: "Y", UH: "ʊ", UW: "u" }, C = { CH: "ʧ", JH: "ʤ", TH: "θ", DH: "ð", SH: "ʃ", ZH: "ʒ", NG: "ŋ", R: "ɹ", HH: "h", Y: "j", G: "ɡ" };
const say = (arpa) => { const p = arpa.split(" "); return p.flatMap((x, i) => {
  const s = x.replace(/\d/, ""), n = /\d/.test(x) ? x.slice(-1) : null, mark = n === "1" ? ["ˈ"] : n === "2" ? ["ˌ"] : [];
  if (s === "AH") return [...mark, n === "0" ? "ə" : "ʌ"];
  if (s === "ER") return [...mark, ...(n === "0" ? ["ə", "ɹ"] : ["ɜ", "ɹ"])];
  if (V[s]) return [...mark, V[s]];
  if (s === "T" && i && /\d/.test(p[i - 1]) && /0$/.test(p[i + 1] || "")) return ["ɾ"];
  return [C[s] || s.toLowerCase()];
}).join(" "); };
const tail = (s) => (/ (P|T|K|F|TH)$/.test(s) ? s + " S" : / (S|Z|SH|ZH|CH|JH)$/.test(s) ? s + " IH0 Z" : s + " Z");
const have = new Set(fs.readFileSync(file, "utf8").split("\n").map((l) => l.split(" ")[0])), none = [], add = [];
for (const raw of process.argv.slice(3)) {
  const w = raw.replace(/,$/, "").toLowerCase(); if (have.has(w)) continue;
  const own = w.replace(/'s$|(s)'$/, "$1"), stem = OWN[w] || dict.get(w) || (own !== w && (OWN[own] || dict.get(own)) ? (/'$/.test(w) ? OWN[own] || dict.get(own) : tail(OWN[own] || dict.get(own))) : null) || (/s$/.test(w) && dict.get(w.slice(0, -1)) ? tail(dict.get(w.slice(0, -1))) : null);
  if (!stem) { none.push(w); continue; }
  have.add(w); add.push(`${w} ${say(stem)}`);
}
fs.appendFileSync(file, add.map((x) => x + "\n").join(""));
console.log(add.length, "added.", none.length ? "Not known: " + none.join(" ") : "");
