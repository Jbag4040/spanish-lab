/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The sounds of American English for people who speak Spanish, explained in Spanish: the alphabet, reading lessons, words that differ in one
 * sound, and the drills of js/drills.js. How sounds are written for Spanish eyes is explained in tools/say-en.js.
 * ALPHABET_EN: letter | its name | its sound | example | meaning
 * READ_EN: = id | title | letters taught, then notes (*) and words:  English ; Spanish
 * PAIRS_EN: = id | title, then a note (*) and pairs:  a | b | what differs
 * NEEDS A NATIVE SPEAKER'S CHECK. */
(function (g) {
  "use strict";
  const rows = (t) => t.trim().split("\n").map((l) => l.split("|").map((x) => x.trim()));
  const say = (s) => g.English.sounds(s);
  g.ALPHABET_EN = rows(`
A|ei|ei, como en «rey», o una a abierta que casi es e|apple|manzana
B|bii|b, siempre con los labios cerrados|book|libro
C|sii|k; delante de e, i, y suena s|cat|gato
D|dii|d fuerte, también entre vocales|dog|perro
E|ii|e corta, o una i larga|egg|huevo
F|ef|f|fish|pez
G|dyii|g de «gato»; delante de e, i suele ser dy|girl|niña
H|eich|j muy suave, solo aire|house|casa
I|ai|ai, o una i corta y floja|ice|hielo
J|dyei|dy, como una y fuerte|job|trabajo
K|kei|k con aire; muda en know|key|llave
L|el|l|lamp|lámpara
M|em|m, con los labios cerrados hasta el final|milk|leche
N|en|n|nose|nariz
O|ou|ou, o una a larga|orange|naranja
P|pii|p con un soplo de aire|pen|bolígrafo
Q|kiuu|kw, siempre con u|question|pregunta
R|aar|r sin tocar el paladar|red|rojo
S|es|s; a menudo zumba como una z|sun|sol
T|tii|t con aire; entre vocales, una d rápida|table|mesa
U|iuu|a corta, o iuu|umbrella|paraguas
V|vii|v, con los dientes en el labio|voice|voz
W|DA-bal iuu|w, como la u de «hueso»|water|agua
X|eks|ks|taxi|taxi
Y|wai|i al empezar, nunca «ll»|yes|sí
Z|zii|s que zumba, como una abeja|zero|cero`).map(([ch, name, sound, word, mean]) => ({ ch, name, sound, word, mean }));

  g.READ_EN = `
= vow1 | Cinco letras, cinco sonidos cortos | A E I O U
* En inglés las vocales tienen varios sonidos. Empieza por los cortos, los de las palabras de tres letras.
* La a de cat queda entre a y e. La i de big es floja, casi una e. La u de sun es una a corta. La o de hot es una a larga.
cat;gato
bed;cama
big;grande
hot;caliente
sun;sol
ten;diez
= scluster | Nunca digas «e» antes de la s | S T P M N
* En español ninguna palabra empieza con s y consonante, y por eso ponemos una e: «eschool». En inglés la s va sola.
* Empieza con el silbido largo, sss, y pega lo demás: sss-top.
stop;parar
school;escuela
street;calle
speak;hablar
small;pequeño
snow;nieve
= magic | La e muda que cambia la vocal | K C F
* Una e final no se dice, pero hace que la vocal anterior diga su nombre: hat, hate; bit, bite.
* Así la a es ei; la i, ai; la o, ou.
name;nombre
time;tiempo
home;hogar
five;cinco
late;tarde
nice;agradable
= longi | Dos letras para la i larga | Y
* Ee y ea casi siempre son una i larga, con la boca en sonrisa: see, eat.
* La diferencia con la i corta cambia la palabra: leave es irse, live es vivir.
see;ver
eat;comer
street;calle
read;leer
week;semana
teacher;maestro
= oo | OO, OU, OW | W
* Oo es una u larga en food, y corta en book.
* Ou y ow suenan casi siempre au: house, now. En slow suenan ou.
food;comida
book;libro
moon;luna
house;casa
brown;café
slow;lento
= shch | SH y CH | H
* Ch es la de «chico». Sh es el sonido para pedir silencio, y se puede alargar.
* Shop es tienda; chop, picar. Un solo sonido hace la diferencia.
shop;tienda
fish;pez
shoe;zapato
chair;silla
lunch;almuerzo
watch;reloj
= th | TH: saca la lengua | 
* Th se dice con la punta de la lengua entre los dientes. En think solo sale aire, como la z de Madrid. En this además vibra, como la d de «cada».
* No es t, ni s, ni d. Mírate al espejo: tienes que ver la lengua.
think;pensar
three;tres
bath;baño
this;este
mother;madre
weather;tiempo
= bv | B y V son dos letras distintas | B V
* En español suenan igual. En inglés la b cierra los labios, y la v pone los dientes de arriba sobre el labio de abajo y zumba.
* Very con b es berry, una fruta.
very;muy
voice;voz
seven;siete
bag;bolsa
baby;bebé
number;número
= jyh | J, Y y H | J G
* J empieza con un golpe: dy, como la y cuando te enojas. Y es una i rápida: yes suena «ies».
* H es solo aire, sin raspar. No es la jota.
job;trabajo
yes;sí
yellow;amarillo
house;casa
hand;mano
orange;naranja
= r | La R que no toca nada | R L
* Echa la lengua hacia atrás sin tocar el paladar y redondea los labios. No vibra nunca.
* Después de una vocal también suena: car, door, bird.
red;rojo
right;derecha
car;carro
door;puerta
bird;pájaro
girl;niña
= ends | Los finales se dicen | D
* En español casi ninguna palabra acaba en consonante fuerte, y las dejamos caer. En inglés, sin el final no se sabe qué dijiste: car, card, cart.
* Llega hasta la última letra, aunque sean dos o tres juntas.
card;tarjeta
hand;mano
desk;escritorio
friend;amigo
milk;leche
cold;frío
= silent | Letras que no se dicen | X Z Q
* La k de know, la w de write, la l de walk, la gh de night, la b de climb y la t de listen están solo de adorno.
* No hay regla para todas: escucha primero y mira las letras después.
know;saber
write;escribir
night;noche
walk;caminar
listen;escuchar
answer;respuesta
= schwa | La vocal escondida | 
* Cada palabra larga tiene una sílaba fuerte. Las demás se achican, y su vocal se vuelve una a corta y sin color: about, problem, family.
* Es el sonido más común del inglés. Si dices todas las vocales completas, cuesta entenderte aunque cada letra esté bien.
about;sobre
problem;problema
family;familia
banana;plátano
tomorrow;mañana
hospital;hospital`.trim().split(/^= /m).filter(Boolean).map((b) => {
    const [head, ...rest] = b.trim().split("\n"), [id, title, adds = ""] = head.split("|").map((x) => x.trim());
    return { id, title, adds: adds.split(" ").filter(Boolean), tip: rest.filter((l) => l.startsWith("* ")).map((l) => l.slice(2)).join("\n"), words: rest.filter((l) => !l.startsWith("* ")).map((l) => { const [en, es] = l.split(";"); return { en, es }; }) };
  });

  g.PAIRS_EN = `
= vowels | Vocales que no existen en español
* El inglés tiene más del doble de vocales que el español. Escucha estas parejas con calma: al principio suenan iguales, y el oído aprende de oírlas juntas.
sheep|ship|Sheep (oveja) lleva i larga y sonrisa. Ship (barco), una i corta y floja.
leave|live|Leave (irse) lleva i larga. Live (vivir), corta.
eat|it|Eat (comer) es larga; it (eso), corta.
bad|bed|Bad (malo) abre mucho la boca. Bed (cama), la mitad.
man|men|Man es un hombre; men, varios. Solo cambia lo que abres la boca.
cat|cut|Cat (gato) es entre a y e. Cut (cortar), una a corta y cerrada.
hat|hot|Hat (sombrero) es entre a y e. Hot (caliente), una a larga.
cup|cop|Cup (taza) es una a corta. Cop (policía), una a larga.
pool|pull|Pool (piscina) lleva u larga; pull (jalar), corta.
walk|work|Walk (caminar) abre la boca. Work (trabajar) echa la lengua hacia atrás para la r.
= cons | Consonantes que se confunden
* Son los sonidos que el español no separa. Pon la mano en la garganta: unas vibran y otras no.
berry|very|Berry (baya) cierra los labios. Very (muy) pone los dientes en el labio.
boat|vote|Boat (bote) con b; vote (votar) con v.
sink|think|Sink (hundirse) con s. Think (pensar) saca la lengua.
day|they|Day (día) con d. They (ellos) saca la lengua y vibra.
three|tree|Three (tres) saca la lengua y sopla. Tree (árbol) da un golpe.
share|chair|Share (compartir) sopla sin golpe. Chair (silla) empieza con un golpe.
wash|watch|Wash (lavar) termina soplando. Watch (reloj, mirar) corta antes.
yellow|jello|Yellow (amarillo) empieza con i. Jello (gelatina), con un golpe: dy.
sip|zip|Sip (sorbo) sin voz. Zip (cierre) zumba.
ice|eyes|Ice (hielo) acaba en s. Eyes (ojos) acaba zumbando.
= ends | El final cambia la palabra
* Aquí todo está en la última letra. Si no la dices, dices otra palabra.
car|card|Car (carro) y card (tarjeta): la d se tiene que oír.
ten|tent|Ten (diez) y tent (tienda de campaña).
book|books|Book es uno; books, varios.
work|worked|Work es hoy; worked, ayer. La -ed es solo una t.
back|bag|Back (espalda) corta rápido. Bag (bolsa) alarga la vocal y vibra.
seat|seed|Seat (asiento) corta. Seed (semilla) alarga y vibra.
sing|sin|Sing (cantar) termina atrás, en la garganta. Sin (pecado), con la punta de la lengua.
some|sun|Some (algo) cierra los labios. Sun (sol) no.
= strong | La sílaba fuerte engaña
* Dos números que todos confunden, y palabras que cambian al mover la fuerza.
thirteen|thirty|Thirteen (trece) empuja el final: ther-TIIN. Thirty (treinta), el principio: THER-di.
fifteen|fifty|Fifteen (quince) empuja el final. Fifty (cincuenta), el principio.
desert|dessert|Desert (desierto) empuja el principio. Dessert (postre), el final.
can|can't|Can suena corto y débil dentro de una frase. Can't, siempre fuerte.`.trim().split(/^= /m).filter(Boolean).map((b) => {
    const [head, tip, ...rest] = b.trim().split("\n"), [id, title] = head.split("|").map((x) => x.trim());
    return { id, title, tip: tip.slice(2), pairs: rows(rest.join("\n")).map(([a, b_, why]) => ({ a, b: b_, why })) };
  });

  /* ── the drills ── */
  const word = (s, mean = "") => ({ say: s, get rom() { return say(s); }, mean }), many = (s) => s.split(" ").map((x) => word(x)), pairs = (s) => s.split("|").map((p) => p.trim().split(" ").map((x) => word(x)));
  const Z = (id, letters, name, how, tip, mouth, demo) => ({ id, letters: letters.split(" "), name, how: how.split(" / "), tip, mouth, demo: many(demo) });
  const flat = (a) => a.flat(9);
  const LADDER = "B bee bay by bow boo|P pea pay pie poe pooh|T tea tay tie toe two|D dee day die doe do|K key kay kie ko coo|F fee fay fie foe foo|V vee vay vie voe voo|TH thee they thy though thoo|S see say sigh so sue|Z zee zay zye zoe zoo|SH she shay shy show shoe|CH chee chay chai cho chew|J gee jay jye joe joo|M me may my mow moo|N knee nay nigh no new|L lee lay lie low loo|R ree ray rye roe roo|W we way why woe woo|Y ye yay yie yo you|H he hay hi hoe who".split("|").map((r) => { const [head, ...c] = r.split(" "); return { head, cells: c.map((x) => ({ say: x, rom: "", mean: "" })) }; });
  const FAMILIES = rows(`
at|cat gato 🐈|hat sombrero 👒|bat murciélago 🦇|rat rata 🐀|mat tapete
an|man hombre 👨|fan ventilador|pan sartén 🍳|can lata 🥫|van camioneta 🚐
en|pen bolígrafo 🖊|ten diez 🔟|men hombres 👬|hen gallina 🐔|den guarida
ig|pig cerdo 🐖|big grande|dig cavar ⛏|wig peluca|fig higo
op|top cima 🔝|hop brincar 🐇|mop trapeador|pop reventar 🍿|cop policía 👮
ug|mug tazón|bug insecto 🐛|rug alfombra|hug abrazo 🤗|jug jarra 🏺`).map(([end, ...w]) => ({ end, words: w.map((x) => { const [text, mean, pic] = x.split(" "); return { text, mean, pic: pic || "" }; }) }));

  const EN = {
    chant: { names: g.ALPHABET_EN.map((a) => ({ show: a.ch + a.ch.toLowerCase(), say: `${a.ch}. ${a.word}`, rom: a.name, mean: `${a.word}: ${a.mean}`, cls: "BCDEGPTVZ".includes(a.ch) ? "ee" : "FLMNSX".includes(a.ch) ? "e" : "AHJK".includes(a.ch) ? "ay" : "rest" })), groups: [["all", "Las 26"], ["ee", "Acaban en «ii»: B C D E G P T V Z"], ["e", "Empiezan con «e»: F L M N S X"], ["ay", "Llevan «ei»: A H J K"], ["rest", "Las demás: I O Q R U W Y"]] },
    sounds: [
      Z("v", "v", "v", "Pon los dientes de arriba sobre el labio de abajo. / Suelta el aire con voz, hasta que el labio cosquillee.", "Si cierras los labios, sale una b, y very se vuelve berry.", { tongue: "rest", lips: "bite", air: "stream", voice: true }, "van very leave"),
      Z("b", "b", "b", "Cierra los labios. / Ábrelos con voz.", "Ciérralos también entre vocales: en baby las dos son iguales. En español la segunda se ablanda.", { tongue: "rest", lips: "closed", air: "hold", voice: true }, "big baby cab"),
      Z("thin", "th", "th sin voz", "Saca la punta de la lengua entre los dientes. / Sopla sin usar la voz.", "Es la z de Madrid. No es t, ni s, ni f.", { tongue: "teeth", lips: "small", air: "stream" }, "thin think bath"),
      Z("this", "th", "th con voz", "La lengua en el mismo lugar que en thin. / Ahora con voz, para que vibre.", "Es la d suave de «cada». They y day son dos palabras.", { tongue: "teeth", lips: "small", air: "stream", voice: true }, "this they mother"),
      Z("d", "d", "d", "Punta de la lengua detrás de los dientes, en la encía. / Suelta con voz.", "Entre vocales y al final sigue siendo fuerte: ladder, red. No la dejes caer.", { tongue: "ridge", lips: "small", air: "hold", voice: true }, "dog ladder red"),
      Z("t", "t", "t con aire", "Punta de la lengua en la encía. / Suelta con un soplo.", "Pon la mano delante de la boca: en ten se siente el aire. Entre vocales se vuelve la r de «cara»: water, city.", { tongue: "ridge", lips: "small", air: "puff" }, "ten water cat"),
      Z("p", "p", "p con aire", "Cierra los labios. / Ábrelos con un soplo.", "Después de s no hay soplo: spin. Lo mismo pasa con la k.", { tongue: "rest", lips: "open", air: "puff" }, "pen pig cup"),
      Z("k", "k c q", "k con aire", "La parte de atrás de la lengua toca el paladar. / Suelta con un soplo.", "La c es k delante de a, o, u.", { tongue: "soft", lips: "open", air: "puff" }, "kid cat back"),
      Z("z", "z s", "s que zumba", "La boca de la s. / Enciende la voz, como una abeja.", "En español no existe. Muchas s finales suenan así: dogs, is, eyes.", { tongue: "near", lips: "small", air: "stream", voice: true }, "zoo zip eyes"),
      Z("s", "s c", "s", "Lengua cerca de la encía, sin tocar. / Aire fino, sin voz.", "Al principio va sola: stop, no «estop». Y al final se tiene que oír.", { tongue: "near", lips: "small", air: "stream" }, "sun stop rice"),
      Z("sh", "sh", "sh", "La lengua un poco más atrás que en la s, labios redondos. / Sopla largo, como para pedir silencio.", "Se puede alargar todo lo que quieras. La ch, no.", { tongue: "palate", lips: "round", air: "stream" }, "she shop fish"),
      Z("ch", "ch tch", "ch", "La lengua toca el paladar. / Suelta de golpe.", "Es la ch de «chico».", { tongue: "palate", lips: "round", air: "puff" }, "chin chair watch"),
      Z("j", "j g dge", "dy", "La boca de la ch. / Suelta con voz.", "Como la y de «¡yo no fui!» cuando te enojas. Job empieza así; yes, no.", { tongue: "palate", lips: "round", air: "hold", voice: true }, "jam job orange"),
      Z("y", "y", "i rápida", "Sube el centro de la lengua sin tocar el paladar. / Pasa enseguida a la vocal.", "Yes suena «ies». Si la lengua toca, sale Jess.", { tongue: "front", lips: "small", voice: true }, "yes you yellow"),
      Z("h", "h", "solo aire", "Abre la boca para la vocal. / Echa el aliento, como para limpiar un vidrio.", "No raspa como la jota. Y en hour y honest no suena.", { tongue: "rest", lips: "open", air: "stream" }, "hat hot house"),
      Z("r", "r", "r americana", "Echa la lengua hacia atrás sin tocar nada. / Redondea un poco los labios.", "No vibra ni golpea. Después de vocal también suena: car, bird.", { tongue: "curl", lips: "round", voice: true }, "red run car"),
      Z("w", "w wh", "w", "Labios pequeños y redondos. / Ábrelos hacia la vocal.", "Es la u de «hueso», sin g delante: woman no es «guoman».", { tongue: "backup", lips: "round", voice: true }, "we wet water"),
      Z("m", "m", "m al final", "Cierra los labios. / Deja salir la voz por la nariz.", "Al final de palabra en español suena n. En inglés cierra bien: some no es sun.", { tongue: "rest", lips: "closed", nose: true, air: "nose", voice: true }, "man some time"),
      Z("ng", "ng", "ng", "La parte de atrás de la lengua toca el paladar. / La voz sale por la nariz.", "Es la n de «tengo», sin la g.", { tongue: "soft", lips: "open", nose: true, air: "nose", voice: true }, "sing long king"),
    ],
    vowels: rows(`
see|sit|Labios en sonrisa, larga|Boca floja, corta, entre i y e
food|good|Labios redondos, larga|Labios flojos, corta, entre u y o
say|bed|Empieza en e y se desliza hacia i|Una e abierta y corta
go|law|Empieza en o y se desliza hacia u|Una o muy abierta y larga
hot|cat|La boca más abierta de todas: a larga|Entre a y e, con sonrisa
bird|cup|La lengua atrás, todo es r|Una a corta, con la boca casi cerrada
my|now|De a hacia i|De a hacia u
boy|year|De o hacia i|De i hacia la r`).map(([a, b, tipA, tipB]) => ({ long: word(a), short: word(b), tip: tipA, tip2: tipB })),
    ladder: { cols: ["ii", "ei", "ai", "ou", "uu"], rows: [{ id: "a", title: "Cinco vocales largas", rows: LADDER.slice(0, 10) }, { id: "b", title: "Cinco vocales largas (sigue)", rows: LADDER.slice(10) }], families: FAMILIES.map((f) => ({ head: "-" + f.end, cells: f.words.map((w) => word(w.text, w.mean)) })), famTitle: "Vocales cortas: cambia solo la primera letra" },
    spell: { byName: true, words: many("cat dog bed pig sun red ten bus hat leg van jet zip box yes fish shop milk tree blue cake road five desk") },
    ends: rows(`
La -s del final|Se tiene que oír, también después de otra consonante.|rice bus face house six
Con -s y sin -s|Uno o varios: la diferencia está solo en el final.|book books cup cups cat cats
Finales que soplan: f, sh, ch, th|Deja salir el aire hasta el fin.|leaf wash watch bath
Finales con voz: b, d, g, v, z|Alarga la vocal y termina vibrando.|cab seed bag leave eyes
M al final|Cierra los labios. No digas n.|some home time name
-ed del final|Worked acaba en t; called, en d; wanted suma una sílaba.|walked worked called wanted`).map(([title, tip, w]) => ({ title, tip, items: many(w) })),
    hiss: pairs("rice rye|price pry|books book|cups cup|house how|face fay").map(([yes, no]) => ({ yes, no })),
    cluster: pairs("stop top|spot pot|skin kin|star tar|play pay|black back|train rain|sport support|blow below|string ring|spring ring|street treat|glass gas|friend fend"),
    twins: rows(`
B / V|B cierra los labios. V pone los dientes en el labio.|berry very|boat vote|best vest|ban van
ee / i|Ee con sonrisa y larga; i floja y corta.|sheep ship|leave live|seat sit|eat it
a / e|La a abre más la boca.|bad bed|man men|pan pen|sat set
a / u|La a de cat es casi e. La u de cut es una a corta.|cat cut|hat hut|cap cup|ran run
u / o|La u es corta; la o abre mucho y es larga.|cup cop|hut hot|nut not|luck lock
oo / u|Oo redonda y larga; u floja y corta.|pool pull|fool full
SH / CH|Sh se puede alargar. Ch da un golpe.|share chair|ship chip|shop chop|wash watch|cash catch
Y / J|Y es una i rápida. J da un golpe con voz.|yellow jello|yet jet|year jeer|yam jam
TH / T|Th sopla largo. T da un golpe.|three tree|thin tin|bath bat
TH / S|Th saca la lengua. S la deja adentro.|think sink|thick sick|mouth mouse
TH / D|Las dos con voz, pero th saca la lengua.|they day|then den
Z / S|Z zumba, s no.|zip sip|zoo sue|eyes ice|buzz bus
M / N|M cierra los labios, también al final.|some sun|comb cone|meat neat
NG / N|Ng termina atrás; n, con la punta de la lengua.|sing sin|thing thin|wing win
D / T al final|Antes de d la vocal se alarga.|seed seat|bad bat|card cart
G / K al final|Antes de g la vocal se alarga.|bag back|dog dock`).map(([name, tip, ...p]) => ({ name, tip, pairs: pairs(p.join("|")) })),
    puff: 45,
    air: pairs("spin pin|stop top|skin kin|spy pie|spot pot|star tar").map(([no, yes]) => ({ no: { say: no.say, rom: no.rom, mean: "", lead: true }, yes })),
    buzz: [["S y Z", "sue", "zoo", "ssss", "zzzz, como una abeja"], ["F y V", "fan", "van", "ffff", "vvvv, con el labio vibrando"], ["TH sin voz y con voz", "thin", "this", "thhh, solo aire", "thhh, con la lengua vibrando"]].map(([name, off, on, offHow, onHow]) => ({ name, off: word(off), on: word(on), offHow, onHow })),
    long: pairs("cap cab|back bag|leaf leave|rope robe|hat had|safe save|ice eyes|seat seed|bus buzz").map(([short, long]) => ({ short, long })), ratio: 1.12,
    twist: [
      ["She sells seashells by the seashore.", "Ella vende conchas a la orilla del mar.", "sh contra s"], ["Very well, very wet, very white.", "Muy bien, muy mojado, muy blanco.", "v contra w"], ["Six slippery snails slid slowly.", "Seis caracoles resbalosos se deslizaron despacio.", "s y consonante, sin «e» delante"], ["This is the third Thursday.", "Este es el tercer jueves.", "th con voz y sin voz"],
      ["Three free throws.", "Tres tiros libres.", "th contra f"], ["Red leather, yellow leather.", "Cuero rojo, cuero amarillo.", "r, l e i rápida"], ["Which watch did Rich wash?", "¿Qué reloj lavó Rich?", "ch contra sh"], ["Fresh fried fish.", "Pescado frito fresco.", "fr y sh al final"],
    ].map(([text, mean, tip]) => ({ say: text, words: text.split(" "), rom: "", mean, tip })),
    rush: [["Las vocales", "La E se llama «ii» y la I se llama «ai». Es la trampa más grande.", "A E I O U"], ["G, J e Y", "La G es «dyii» y la J, «dyei».", "G J H Y"], ["B y V", "Las dos acaban en «ii». Mira los labios.", "B V P D T"], ["Todas", "", "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z"]].map(([title, tip, l]) => ({ title, tip, items: l.split(" ").map((ch) => ({ show: ch, say: ch, rom: "" })) })),
  };
  /** Every text of the drills, with the voices it needs: tools/voice/list.js. */
  const only = (v) => (x) => ({ say: x.say, v });
  EN.spoken = () => [
    ...EN.chant.names.map(only(["f"])), ...EN.rush.flatMap((r) => r.items).map(only(["f"])), ...flat(EN.sounds.map((s) => s.demo)).map(only(["f"])), ...EN.vowels.flatMap((v) => [v.long, v.short]).map(only(["f"])), ...flat(EN.ladder.rows.map((r) => r.rows.map((x) => x.cells))).map(only(["f"])), ...flat(EN.ladder.families.map((f) => f.cells)).map(only(["f"])), ...EN.spell.words.map(only(["f"])), ...flat(EN.ends.map((e) => e.items)).map(only(["f"])), ...EN.hiss.flatMap((p) => [p.yes, p.no]).map(only(["f"])), ...EN.buzz.flatMap((p) => [p.off, p.on]).map(only(["f"])), ...EN.air.flatMap((p) => [p.no, p.yes]).map(only(["f"])),
    ...flat(EN.cluster).map(only(["f", "m"])), ...EN.long.flatMap((p) => [p.short, p.long]).map(only(["f", "m"])), ...flat(EN.twins.map((t) => t.pairs)).map(only(["f", "m", "f2", "m2"])), ...EN.twist.map(only(["f", "m"])),
  ];
  g.DRILLS.en = EN;
  g.FAMILIES_EN = FAMILIES;
})(typeof window !== "undefined" ? window : globalThis);
