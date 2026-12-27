/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The rules of Spanish in js/spanish.js, and one variety of it throughout the course. */
"use strict";
require("./load.js");
const { Spanish: S, PATH, THEMES, SERIES, STORIES, GRAMMAR, Langs } = globalThis, L = Langs.get("es");
let fails = 0, checks = 0;
const same = (a, b, m) => { checks++; if (String(a) !== String(b)) { fails++; if (fails < 30) console.log(`FAIL ${m}: ${a}, wanted ${b}`); } }, ok = (c, m) => same(!!c, true, m);
for (const [w, s, b] of [["casa", "ca.sa", "10"], ["adiós", "a.diós", "01"], ["ciudad", "ciu.dad", "01"], ["día", "dí.a", "10"], ["país", "pa.ís", "01"], ["abuelo", "a.bue.lo", "010"], ["guitarra", "gui.ta.rra", "010"], ["queso", "que.so", "10"], ["pingüino", "pin.güi.no", "010"], ["transporte", "trans.por.te", "010"], ["leer", "le.er", "01"], ["autobús", "au.to.bús", "001"], ["miércoles", "miér.co.les", "100"], ["hablan", "ha.blan", "10"], ["Uruguay", "u.ru.guay", "001"], ["calle", "ca.lle", "10"], ["estación", "es.ta.ción", "001"], ["sol", "sol", null]]) { same(S.syllables(w).join("."), s, w + " in syllables"); same(S.beats(w), b, w + " strong part"); }
for (const [w, s] of [["casa", "KAH-sah"], ["queso", "KEH-soh"], ["llave", "YAH-beh"], ["hijo", "EE-hoh"], ["niño", "NEE-nyoh"], ["cinco", "SEEN-koh"], ["gente", "HEHN-teh"], ["guitarra", "ghee-TAH-rrah"], ["seguir", "seh-GHEER"], ["México", "MEH-hee-koh"], ["reloj", "rreh-LOH"]]) same(S.sounds(w), s, w + " as it sounds");
for (const [v, c, f] of [["hablar", "", "hablo hablas habla hablamos hablan"], ["vivir", "", "vivo vives vive vivimos viven"], ["poder", "ue", "puedo puedes puede podemos pueden"], ["cerrar", "ie", "cierro cierras cierra cerramos cierran"], ["pedir", "i", "pido pides pide pedimos piden"], ["dormir", "ue", "duermo duermes duerme dormimos duermen"], ["entender", "ie", "entiendo entiendes entiende entendemos entienden"], ["encontrar", "ue", "encuentro encuentras encuentra encontramos encuentran"], ["jugar", "ue", "juego juegas juega jugamos juegan"], ["empezar", "ie", "empiezo empiezas empieza empezamos empiezan"], ["sentir", "ie", "siento sientes siente sentimos sienten"]]) same(S.present(v, c).join(" "), f, v);
for (const [w, p] of [["casa", "casas"], ["flor", "flores"], ["luz", "luces"], ["avión", "aviones"], ["autobús", "autobuses"], ["lunes", "lunes"], ["café", "cafés"], ["mes", "meses"]]) same(S.plural(w), p, "more than one " + w);
for (const [n, s] of [[0, "cero"], [16, "dieciséis"], [21, "veintiuno"], [31, "treinta y uno"], [100, "cien"], [101, "ciento uno"], [500, "quinientos"], [999, "novecientos noventa y nueve"], [1000, "mil"], [2026, "dos mil veintiséis"], [21000, "veintiún mil"], [31000, "treinta y un mil"], [100000, "cien mil"], [742000, "setecientos cuarenta y dos mil"]]) same(S.number(n), s, n);
/* Every word can be shown: a reading, a voice text, a strong part that matches its syllables, a meaning. */
for (const w of L.dict.WORDS.values()) { const x = L.word(w); ok(x.front && x.back && x.reading && !/undefined|~/.test(Object.values(x).join()), "complete: " + w.key); if (L.beats(w)) ok(/^0*10*$/.test(L.beats(w)), "one strong part: " + w.key); }
/* One variety: Latin American. The words of Spain are mentioned in notes, never used in a sentence. */
const lines = [...THEMES.flatMap((t) => [...t.sentences, ...t.talk, ...t.more.flat(), ...(t.extra || [])]), ...GRAMMAR.flatMap((x) => x.sentences), ...SERIES.flatMap((e) => e.lines), ...STORIES];
const SPAIN = new Set(GRAMMAR.filter((x) => x.id === "g-spain").flatMap((x) => x.sentences)); /* the lesson about Spain itself */
for (const l of lines) {
  const m = l.es.match(/(?<!\p{L})(vosotr[oa]s|os|vuestr[oa]s?|coger?|cojo|zumo|ordenador|móvil|patatas?|gafas|billetes?|conducir|(?<!que )vale(?! más| la pena)|aparcar)(?!\p{L})/iu) || l.es.match(/(?<!\p{L})(?!dieciséis|veintiséis)\p{L}+(áis|éis)(?!\p{L})/u);
  if (/España|Madrid/.test(l.es) || SPAIN.has(l)) continue; /* said in Spain, on purpose */
  ok(!m, `said in Spain, not in Latin America: ${m && m[0]}: ${l.es}`);
  /* Marks that open are closed, and a question in one language is a question in the other. */
  const n = (c) => l.es.split(c).length - 1;
  ok(n("¿") === n("?") && n("¡") === n("!") && n("«") === n("»"), "opening and closing marks: " + l.es);
  ok(/[.?!…»]$/.test(l.es) && /[.?!…"]$/.test(l.en), "ends like a sentence: " + l.es);
  ok(/^[¿¡«]*[\p{Lu}]/u.test(l.es), "begins with a capital: " + l.es);
}
/* The first thing said with a new noun is its article. */
ok([...L.dict.WORDS.values()].filter((w) => w.art).every((w) => L.word(w).front.startsWith(w.art + " ")), "nouns are learned with their article");
ok(PATH.es.length > 25, "a whole level");
console.log(`${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
