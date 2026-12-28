/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The pictures and the guides are drawn without a hole in them, and no picture comes twice before all have been seen. */
"use strict";
globalThis.document = {}; globalThis.localStorage = { getItem: () => null, setItem: () => {} };
require("../js/scenes.js"); require("../js/guide.js");
const { Scenes, Guide } = globalThis, fs = require("fs"), file = (f) => fs.readFileSync(require("path").join(__dirname, "..", f), "utf8");
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log("FAIL " + m); } };
/** Every tag that is opened is closed, in order. */
const sound = (svg) => { const open = []; for (const [, end, tag, self] of svg.matchAll(/<(\/?)([a-zA-Z]+)[^>]*?(\/?)>/g)) { if (self) continue; if (end) { if (open.pop() !== tag) return false; } else open.push(tag); } return !open.length; };
const N = Scenes.size * Scenes.lights, seen = new Set();
ok(Scenes.size === 24 && new Set(Scenes.list.map((s) => s.en)).size === 24, "24 different pictures");
for (let i = 0; i < Scenes.size; i++) for (let t = 0; t < Scenes.lights; t++) { const s = Scenes.art(i, t); ok(!/NaN|undefined|\[object/.test(s), `bad value in ${Scenes.list[i].en}`); ok(sound(s), `broken drawing: ${Scenes.list[i].en}`); }
for (let i = 0; i < N; i++) { const s = Scenes.slot(i); seen.add(s.scene + "." + s.time); }
ok(seen.size === N, `no picture repeats in ${N} lessons`);
ok(Scenes.get(-1).url.length > 500 && Scenes.get(N * 3 + 5).caption, "any place on the path has a picture");
ok(Guide.WHO.length === 5, "five guides");
for (const w of Guide.WHO) for (const m of ["idle", "wave", "happy", "sad"]) { const s = Guide.svg(w.id, m); ok(!/NaN|undefined/.test(s) && sound(s), `${w.id} ${m}`); }
/* The logo is a picture: both sizes have to be there, and index.html has to name them, or they are not published nor kept for use without a connection. */
for (const big of [false, true]) { const src = (Guide.mark(big).match(/src="([^"]+)"/) || [])[1]; ok(sound(Guide.mark(big)) && src && file("index.html").includes(`href="${src}"`) && fs.existsSync(require("path").join(__dirname, "..", src.split("?")[0])), "the logo: " + src); }
/* Dark is the only look: nothing may follow the device's setting. */
ok(!/prefers-color-scheme/.test(file("css/styles.css") + file("index.html")) && /color-scheme:dark/.test(file("css/styles.css")), "dark only");
/* The scenes come out in the evening colors, except the pictures an exam asks the learner to describe. */
for (let i = 0; i < Scenes.size; i++) ok(!/#e4007c/i.test(Scenes.art(i, 0, true)), "in two inks: " + i);
ok(Guide.current().id === "none", "nobody is chosen at first");
/* Every picture sign is in the one-color typeface, or is one whose color is its meaning. tools/make-icon-font.py puts new ones in. */
{
  const css = file("css/styles.css"), list = css.match(/font-family:Pictures;[^}]*unicode-range:([^}]*)\}/)[1].split(",").map((r) => r.slice(2).split("-").map((x) => parseInt(x, 16)));
  const has = (c) => list.some(([a, b]) => c >= a && c <= (b || a)), COLOR = "🔴🟠🟡🟢🔵🟣🟤⚫⚪🟥🟧🟨🟩🟦🟪🟫⬛⬜🌈";
  const dir = require("path").join(__dirname, "../js"), files = fs.readdirSync(dir, { recursive: true }).filter((f) => /\.js$/.test(f) && !/vendor|voices/.test(f));
  const out = new Set(); for (const f of files) { const t = file("js/" + f); ok(!t.includes("\ufe0f"), f + ": a picture with a variation selector is drawn in color"); for (const c of t) { const n = c.codePointAt(0); if (n > 0x1f2ff && !has(n) && !COLOR.includes(c)) out.add(c); } }
  ok(!out.size, "not in the typeface of pictures: " + [...out].join(" "));
}
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
