/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The measurements behind the sound drills (js/phones.js), tried on made-up sounds. */
"use strict";
require("./load.js");
const { Phones } = globalThis;
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log("FAIL", m); } };
const RATE = 24000, sec = (s) => Math.round(s * RATE);
/* A made-up voice: a buzz at 140 Hz with overtones. And noise, for air. */
const voice = (s, a = 0.3) => Float32Array.from({ length: sec(s) }, (_, i) => a * [1, 2, 3, 4, 5].reduce((v, k) => v + Math.sin(2 * Math.PI * 140 * k * i / RATE) / (k * 2), 0));
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741823.5 - 1; };
const noise = (s, a) => { let last = 0; return Float32Array.from({ length: sec(s) }, () => { const v = rnd(), d = v - last; last = v; return d * a; }); };
const join = (...p) => { const out = new Float32Array(p.reduce((a, b) => a + b.length, 0)); let at = 0; for (const x of p) { out.set(x, at); at += x.length; } for (let i = 0; i < out.length; i++) out[i] += rnd() * 0.0004; return out; };
const still = (s) => new Float32Array(sec(s));
const puff = Phones.air(join(still(0.3), noise(0.08, 0.05), voice(0.4), still(0.3)), RATE), plain = Phones.air(join(still(0.3), noise(0.008, 0.05), voice(0.4), still(0.3)), RATE);
ok(puff > 60 && puff < 105, `80 ms of air measured as ${puff}`); ok(plain < 25, `8 ms of air measured as ${plain}`);
const h = Phones.held(join(still(0.2), voice(0.5), still(0.4)), RATE); ok(Math.abs(h - 500) < 45, `half a second of voice measured as ${h}`);
const s1 = Phones.hiss(join(still(0.2), voice(0.3), noise(0.2, 0.05), still(0.4)), RATE), s0 = Phones.hiss(join(still(0.2), voice(0.3), still(0.4)), RATE);
ok(s1 > 150 && s0 < 40, `hiss after the voice: ${s1} and ${s0}`);
ok(Phones.buzz(join(still(0.2), voice(1), still(0.4)), RATE) > 0.8 && Phones.buzz(join(still(0.2), noise(1, 0.05), still(0.4)), RATE) < 0.2, "voice buzzes, breath does not");
ok(Phones.air(join(still(1)), RATE) === null && Phones.held(join(still(1)), RATE) === null, "silence is not measured");
console.log(`${n} checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
