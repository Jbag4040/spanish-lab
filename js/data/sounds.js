/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Reading Spanish aloud. Spanish is written almost exactly as it is said, so ten short lessons are enough to read any word.
 * ALPHABET: the letters whose sound an English reader would not guess.   letter | name | how it sounds | example | meaning
 * READ: lessons.   = id | title | letters taught | then notes (*) and words:  Spanish ; English
 * PAIRS: words that differ in one sound.  a | b | what differs
 * NEEDS A NATIVE SPEAKER'S CHECK. */
(function (g) {
  "use strict";
  const rows = (t) => t.trim().split("\n").map((l) => l.split("|").map((x) => x.trim()));
  g.LETTERS = rows(`
A|a|ah, as in "father"|casa|house
E|e|eh, as in "bed", and never "ee"|mesa|table
I|i|ee, as in "machine"|vino|wine
O|o|oh, short, without closing into "oo"|todo|everything
U|u|oo, as in "rule"|luna|moon
H|hache|nothing at all: it's always silent|hola|hello
Ñ|eñe|ny, as in "canyon"|niño|little boy
LL|elle|y, as in "yes"|llave|key
J|jota|a strong h, from the back of the mouth|jugo|juice
G|ge|g as in "go"; before e and i, like the j|gente|people
C|ce|k; before e and i, an s|cinco|five
Z|zeta|s, never a buzzing z|zapato|shoe
QU|cu|k; the u is silent|queso|cheese
R|ere|one quick tap, like the tt in "butter"|pero|but
RR|erre|a roll: several taps in a row|perro|dog
V|ve|the same soft b as the letter B|vaso|glass
D|de|soft between vowels, like the th in "this"|cada|each
GÜ|ge con diéresis|gw: here the two dots make the u heard|pingüino|penguin`).map(([ch, name, sound, word, mean]) => ({ ch, name, sound, word, mean }));

  g.READ = `
= vowels | The five vowels | A E I O U
* Five vowels, five sounds, and they never change. Keep each one short and clean, even at the end of a word.
* Get these right and people understand you, whatever else goes wrong.
mesa;table
vino;wine
tomate;tomato
luna;moon
amigo;friend
uno;one
= silent | H is silent, and Ñ, LL | H Ñ LL
* The h is only for the eyes: hola begins with an o.
* The mark on the ñ makes it another letter, not an n with an accent. LL is said like the y in "yes".
hola;hello
hijo;son
niño;little boy
mañana;tomorrow
llave;key
calle;street
= hard | J and G | J G
* J is a strong h. G is a hard g before a, o, u, but before e and i it sounds like the j.
* To keep the g hard before e and i, Spanish adds a silent u: guitarra.
jugo;juice
rojo;red
gente;people
gato;cat
guitarra;guitar
jueves;Thursday
= cz | C, Z and QU | C Z QU
* C is a k before a, o, u, and an s before e and i. Z is always an s in Latin America. In most of Spain both are the th of "think".
* QU is a k. You never hear its u.
casa;house
cinco;five
zapato;shoe
queso;cheese
quince;fifteen
cocina;kitchen
= r | R and RR | R RR
* One r between vowels is a single tap: Americans make it in "butter". Two, or one at the start of a word, are rolled.
* Can't roll it yet? Say "butter, butter, butter" faster and faster. It comes with weeks, not minutes.
pero;but
perro;dog
caro;expensive
carro;car
rojo;red
tres;three
= bvd | B, V and D | V D
* B and V are one sound. At the start it's a b; between vowels the lips hardly touch.
* D between vowels is soft, like the th in "this": cada, todo.
vaso;glass
beber;drink
huevo;egg
cada;each
todo;everything
verde;green
= join | Two vowels, one beat | GÜ
* I and u lean on the vowel beside them: bueno has two beats, bue-no; adiós has two, a-diós.
* With an accent mark they stand alone: día is dí-a, two beats.
bueno;good
tienda;store
agua;water
ciudad;city
pingüino;penguin
día;day
= strong | Which part is strong? | 
* Ends in a vowel, n or s: the last beat but one is strong. CA-sa, HA-blan.
* Ends in anything else: the last one. ha-BLAR, ciu-DAD.
hablar;speak
hablan;they speak
ciudad;city
examen;exam
español;Spanish
lunes;Monday
= accent | The accent mark | 
* A word that breaks the rule carries a mark on its strong vowel: café, sábado, avión. So a mark always tells you where to push.
* On short words it tells two apart: tú is you and tu is your, sí is yes and si is if.
café;coffee
sábado;Saturday
avión;plane
autobús;bus
inglés;English
teléfono;phone
= signs | Signs you'll see | 
* You can read any sign now. These are the ones that matter on the street.
salida;exit
entrada;entrance
abierto;open
cerrado;closed
peligro;danger
prohibido;not allowed`.trim().split(/^= /m).filter(Boolean).map((b) => {
    const [head, ...rest] = b.trim().split("\n"), [id, title, adds = ""] = head.split("|").map((x) => x.trim());
    return { id, title, adds: adds.split(" ").filter(Boolean), tip: rest.filter((l) => l.startsWith("* ")).map((l) => l.slice(2)).join("\n"), words: rest.filter((l) => !l.startsWith("* ")).map((l) => { const [es, en] = l.split(";"); return { es, en }; }) };
  });

  g.PAIRS = rows(`
pero|perro|One tap or a roll: pero is "but", perro is "dog".
caro|carro|One tap or a roll: caro is "expensive", carro is "car".
cero|cerro|One tap or a roll: cero is "zero", cerro is "hill".
pelo|pero|L or a tapped R: pelo is "hair", pero is "but".
mono|moño|N or Ñ: mono is "monkey", moño is "hair bun".
cana|caña|N or Ñ: cana is "gray hair", caña is "cane".
peso|beso|P or B: peso is "weight" or money, beso is "kiss".
poca|boca|P or B: poca is "little", boca is "mouth".
dos|tos|D or T: dos is "two", tos is "cough".
gato|dato|G or D: gato is "cat", dato is "fact".
hambre|hombre|A or O: hambre is "hunger", hombre is "man".
mesa|misa|E or I: mesa is "table", misa is "mass" in church.
hablo|habló|The strong part moves: HAblo is "I speak", haBLÓ is "he spoke".
papa|papá|The strong part moves: PApa is "potato", paPÁ is "Dad".
esta|está|The strong part moves: ESta is "this", esTÁ is "it is".
jugo|jugó|The strong part moves: JUgo is "juice", juGÓ is "he played".
seis|sois|The vowels: seis is "six", sois is "you are" in Spain.
ojo|hijo|O or I: ojo is "eye", hijo is "son".`).map(([a, b, why]) => ({ a, b, why }));

  /* ── the drills: js/drills.js shows them ── */
  const say = (s, mean = "") => ({ say: s, rom: "", mean }), many = (s) => s.split(" ").map((x) => say(x)), pairs = (s) => s.split("|").map((p) => p.trim().split(" ").map((x) => say(x)));
  const Z = (id, letters, name, how, tip, mouth, demo) => ({ id, letters: letters.split(" "), name, how: how.split(" / "), tip, mouth, demo: many(demo) });
  const NAMES = "A a,B be,C ce,D de,E e,F efe,G ge,H hache,I i,J jota,K ka,L ele,M eme,N ene,Ñ eñe,O o,P pe,Q cu,R erre,S ese,T te,U u,V uve,W doble ve,X equis,Y ye,Z zeta".split(",").map((x) => { const at = x.indexOf(" "); return [x.slice(0, at), x.slice(at + 1)]; });
  const LIKE = "árbol barco casa dedo elefante flor gato hoja isla jardín kilo luna mano nube ñandú ojo pan queso ratón sol taza uva vaca web xilófono yogur zapato".split(" "), MEAN = "tree,ship,house,finger,elephant,flower,cat,leaf,island,garden,kilo,moon,hand,cloud,rhea (a big bird),eye,bread,cheese,mouse,sun,cup,grape,cow,web,xylophone,yogurt,shoe".split(",");
  const letters = NAMES.map(([ch, name], i) => ({ show: ch, say: name, rom: name, mean: `${LIKE[i]}: ${MEAN[i]}`, cls: "AEIOU".includes(ch) ? "v" : /^e.+e$/.test(name) ? "e" : /^.e$/.test(name) ? "ee" : "rest" }));
  const L = (s) => letters.filter((x) => s.split(" ").includes(x.show)).map((x) => ({ show: x.show, say: x.say, rom: x.rom }));
  const ES = {
    chant: { names: letters, groups: [["all", "All 27"], ["v", "The vowels"], ["ee", "be, ce, de…"], ["e", "efe, ele, eme…"], ["rest", "The others"]] },
    sounds: [
      Z("a", "a", "ah", "Open your mouth wide, tongue flat. / Say it short, and stop before it slides into anything else.", "The same a every time, strong or not: ba-na-na has three equal ones.", { tongue: "flat", lips: "wide", voice: true }, "casa mamá banana"),
      Z("e", "e", "eh", "Lips half open and a little spread. / Hold still: English \"say\" glides, Spanish e doesn't.", "Say \"bed\" and stop on its vowel.", { tongue: "near", lips: "open", voice: true }, "mesa té leche"),
      Z("i", "i", "ee", "Tongue high at the front, lips in a smile. / Short.", "Never the i of \"sit\".", { tongue: "front", lips: "small", voice: true }, "vino sí amigo"),
      Z("o", "o", "oh", "Round your lips. / Keep them there: English \"go\" closes at the end, Spanish o doesn't.", "Stop before your lips move.", { tongue: "backup", lips: "round", voice: true }, "ojo no poco"),
      Z("u", "u", "oo", "Lips small and round, tongue at the back. / Short.", "Never \"you\": it's oo-no, not you-no.", { tongue: "soft", lips: "round", voice: true }, "uno luna gusto"),
      Z("r", "r", "one tap", "Relax the tip of your tongue. / Let it touch the ridge behind your teeth once, very fast.", "It's the tt of American \"butter\" and the dd of \"ladder\". Not the English r, where the tongue touches nothing.", { tongue: "ridge", lips: "open", air: "stream", voice: true }, "pero caro tres"),
      Z("rr", "rr r-", "a roll", "Tongue as for the tap, but loose. / Push air over it so that it flutters by itself.", "At the start of a word one r is rolled too: rojo. If nothing moves, begin with \"dr\": tr, dr, rr.", { tongue: "ridge", lips: "open", air: "puff", voice: true }, "perro rojo guitarra"),
      Z("j", "j ge gi", "a strong h", "Raise the back of your tongue near the soft part of the roof. / Breathe out so that it scrapes a little.", "Softer in the Caribbean and Colombia, rougher in Mexico and Spain. An English h is always understood.", { tongue: "soft", lips: "open", air: "stream" }, "jugo rojo gente"),
      Z("n~", "ñ", "ny", "Press the middle of your tongue against the roof of your mouth. / Let the sound out through your nose.", "One sound, not n and then y.", { tongue: "palate", lips: "open", air: "nose", nose: true, voice: true }, "niño año mañana"),
      Z("ll", "ll y", "y", "Lift the middle of your tongue, close to the roof. / Closer than in English \"yes\", almost a j.", "In Argentina and Uruguay it's sh: calle, CAH-sheh.", { tongue: "front", lips: "small", air: "stream", voice: true }, "llave calle yo"),
      Z("bv", "b v", "one soft b", "At the start, close your lips as for b. / Between vowels let them almost touch, and let the air run.", "Never bite your lip as in English \"very\".", { tongue: "rest", lips: "small", air: "stream", voice: true }, "vaso huevo beber"),
      Z("d", "d", "d, then soft", "Put the tip of your tongue behind your upper teeth, not on the ridge. / Between vowels let it slip, like \"this\".", "At the end of a word it nearly disappears: ciudad.", { tongue: "teeth", lips: "small", air: "hold", voice: true }, "dos cada ciudad"),
      Z("t", "t", "t with no air", "Tongue against the back of your teeth. / Let go without a puff.", "Hold a hand to your lips. English \"ten\" blows on it, Spanish té doesn't. The same goes for p and k.", { tongue: "teeth", lips: "small", air: "hold" }, "té tomate taco"),
      Z("s", "s z ce ci", "s", "Tongue near the ridge, a thin stream of air. / Never let your voice buzz.", "It stays s between vowels and before m: casa, mismo. No z sound.", { tongue: "near", lips: "small", air: "stream" }, "casa zapato cinco"),
    ],
    ladder: { cols: ["a", "e", "i", "o", "u"], rows: [
      { id: "a", title: "One letter, five vowels", rows: [["M", "ma me mi mo mu"], ["P", "pa pe pi po pu"], ["T", "ta te ti to tu"], ["D", "da de di do du"], ["L", "la le li lo lu"], ["N", "na ne ni no nu"], ["S", "sa se si so su"], ["B", "ba be bi bo bu"]].map(([head, s]) => ({ head, cells: many(s) })) },
      { id: "b", title: "The ones that need care", rows: [["Ñ", "ña ñe ñi ño ñu"], ["LL", "lla lle lli llo llu"], ["J", "ja je ji jo ju"], ["RR", "ra re ri ro ru"], ["C, QU", "ca que qui co cu"], ["G, GU", "ga gue gui go gu"], ["Z, C", "za ce ci zo zu"], ["CH", "cha che chi cho chu"]].map(([head, s]) => ({ head, cells: many(s) })) }] },
    twins: rows(`
R / RR|One tap for r, a roll for rr.|pero perro|caro carro|cero cerro|coro corro
L / R|L holds the tongue in place, r taps and leaves.|pelo pero|hola hora|mal mar|celo cero
N / Ñ|N at the ridge, ñ with the middle of the tongue on the roof.|mono moño|cana caña|sonar soñar|pena peña
P / B|P has no voice and no puff, b has voice.|peso beso|poca boca|pata bata|pino vino
D / T|D has voice, t has none. Both at the teeth.|dos tos|día tía|cada cata|dan tan
E / I|E half open, i a smile.|mesa misa|pena pina|peso piso|seis sois
O / U|O round, u smaller.|modo mudo|poro puro|rosa rusa|lona luna
The strong part moves|Push the marked vowel.|hablo habló|papa papá|esta está|jugo jugó`).map(([name, tip, ...p]) => ({ name, tip, pairs: pairs(p.join("|")) })),
    twist: [["Tres tristes tigres tragaban trigo en un trigal.", "Three sad tigers were swallowing wheat in a wheat field.", "tr: t at the teeth, then one tap"], ["Pablito clavó un clavito. ¿Qué clavito clavó Pablito?", "Little Pablo nailed a little nail. Which little nail did little Pablo nail?", "cl, and v as a soft b"], ["Erre con erre, guitarra; erre con erre, barril.", "R and r, guitar; r and r, barrel.", "rr: keep the tongue loose"], ["Mi mamá me mima mucho.", "My mom spoils me a lot.", "Five clean vowels"], ["Cuando cuentes cuentos, cuenta cuántos cuentos cuentas.", "When you tell stories, count how many stories you tell.", "cue and cua in one beat"], ["Pepe Pecas pica papas con un pico.", "Pepe Pecas picks potatoes with a pick.", "p with no puff of air"], ["Compré pocas copas, pocas copas compré.", "I bought few glasses, few glasses I bought.", "p, c and clean o"]].map(([text, mean, tip]) => ({ say: text, words: text.split(" "), rom: "", mean, tip })),
    rush: [{ title: "The vowels", tip: "E is eh and i is ee: English ears swap them.", items: L("A E I O U") }, { title: "G, J and H", tip: "ge, jota, hache", items: L("G J H Y I") }, { title: "Look-alikes", tip: "be, ve, pe, de, te", items: L("B V P D T") }, { title: "All 27", tip: "", items: letters.map((x) => ({ show: x.show, say: x.say, rom: x.rom })) }],
  };
  const flat = (a) => a.flat(9);
  /** Every text of the drills, with the voices it needs: tools/voice/list.js. */
  ES.spoken = () => [...letters.map((x) => ({ say: x.say, v: ["f"] })), ...flat(ES.sounds.map((s) => s.demo)).map((x) => ({ say: x.say, v: ["f"] })), ...flat(ES.ladder.rows.map((r) => r.rows.map((x) => x.cells))).map((x) => ({ say: x.say, v: ["f"] })), ...flat(ES.twins.map((t) => t.pairs)).map((x) => ({ say: x.say, v: ["f", "m", "f2", "m2"] })), ...ES.twist.map((x) => ({ say: x.say, v: ["f", "m"] }))];
  g.DRILLS = { es: ES };
  g.SHEETS = g.SHEETS || {}; /* no writing sheets: whoever learns from English can write these letters already */
})(typeof window !== "undefined" ? window : globalThis);
