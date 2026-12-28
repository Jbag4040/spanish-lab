/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What js/english.js can't make from the shared word list: the little words of English, better English for some entries, and the meanings of
 * words the course uses but doesn't teach. */
(function (g) {
  "use strict";
  const core = `
the; el, la, los, las; fn
a; un, una; fn
an; un, una (antes de vocal); fn
and; y; fn
or; o; fn
but; pero; fn
because; porque; fn
if; si; fn
of; de; fn
from; de, desde; fn
to; a, para; fn
in; en, dentro de; fn
on; en, encima de; fn
at; en, a (un lugar o una hora exactos); fn
with; con; fn
without; sin; fn
for; para, por, durante; fn
by; por, junto a; fn
about; sobre, acerca de; fn
that; que, ese, esa, eso; fn
this; este, esta, esto; fn
these; estos, estas; fn
those; esos, esas; fn
I; yo; fn
you; tú, usted, ustedes; fn
he; él; fn
she; ella; fn
it; ello, lo (una cosa o un animal); fn
we; nosotros; fn
they; ellos, ellas; fn
me; me, mí; fn
him; lo, le, él; fn
her; la, le, ella; su (de ella); fn
us; nos, nosotros; fn
them; los, las, les, ellos; fn
my; mi, mis; fn
your; tu, su (de usted); fn
his; su, suyo (de él); fn
its; su (de una cosa); fn
our; nuestro, nuestra; fn
their; su (de ellos); fn
myself; yo mismo, me; fn
yourself; tú mismo, te; fn
himself; él mismo, se; fn
herself; ella misma, se; fn
itself; sí mismo, se; fn
ourselves; nosotros mismos, nos; fn
themselves; ellos mismos, se; fn
be; ser, estar; fn + being
am; soy, estoy; fn
is; es, está; fn
are; eres, somos, son; estás, están; fn
was; era, estaba, fue; fn
were; eras, éramos, eran; estabas, estaban; fn
been; sido, estado; fn
I'm; soy, estoy; fn
you're; eres, estás; fn
he's; él es, él está; fn
she's; ella es, ella está; fn
it's; es, está (una cosa); fn
we're; somos, estamos; fn
they're; son, están (ellos); fn
isn't; no es, no está; fn
aren't; no son, no están; fn
wasn't; no era, no estaba; fn
weren't; no eran, no estaban; fn
do; hacer; ayuda a preguntar y a negar; fn + did, done, doing
does; hace; ayuda a preguntar (he, she, it); fn
don't; no (con I, you, we, they); fn
doesn't; no (con he, she, it); fn
didn't; no (en el pasado); fn
have; tener; haber; fn + having
has; tiene; ha (he, she, it); fn
had; tenía, tuvo; había; fn
haven't; no he, no han; fn
hasn't; no ha; fn
hadn't; no había; fn
I've; yo he; fn
you've; tú has; fn
we've; hemos; fn
they've; han; fn
can; poder: puedo, puede; fn
can't; no poder: no puedo, no puede; fn
could; podría, podía; fn
couldn't; no podía, no pude; fn
will; hace el futuro: will go, irá; fn
won't; no (en el futuro); fn
I'll; yo + futuro; fn
you'll; tú + futuro; fn
he'll; él + futuro; fn
she'll; ella + futuro; fn
it'll; eso + futuro; fn
we'll; nosotros + futuro; fn
they'll; ellos + futuro; fn
would; hace el condicional: would go, iría; fn
wouldn't; no (en el condicional); fn
I'd; yo + condicional; yo había; fn
you'd; tú + condicional; tú habías; fn
he'd; él + condicional; él había; fn
she'd; ella + condicional; ella había; fn
we'd; nosotros + condicional; fn
they'd; ellos + condicional; fn
should; debería; fn
shouldn't; no debería; fn
must; deber: debo, debe; fn
may; puede que, poder; fn
might; tal vez, podría; fn
let; dejar, permitir; fn
let's; vamos a…; fn
there is; hay (una cosa); fn + there's, is there, there was, there isn't, there wasn't
there are; hay (varias cosas); fn + are there, there were, there aren't, there weren't
who; quién; fn + who's
whose; de quién, cuyo; fn
which; cuál, que; fn
as; como, tan, mientras; fn
than; que (al comparar: bigger than); fn
like; gustar; como; fn + likes, liked
so; así que, tan; fn
too; también; demasiado; fn
some; algunos, un poco de; fn
any; algún, ningún (en preguntas y con not); fn
not; no; fn
no; no, ningún; fn
one; uno, una
hers; de ella; fn
want; querer
mean; querer decir, significar; + means, meant, meaning
know; saber, conocer`;

  /* Spanish key → the English to teach for it ("" for none: it is taught elsewhere). */
  const put = {
    preparar: "make",
    piscina: "pool",
    el: "", la: "", los: "", las: "", un: "", una: "", y: "", o: "", de: "", del: "", a: "", al: "", en: "", con: "", sin: "", para: "", por: "through", que: "", pero: "", porque: "", si: "", yo: "", "tú": "", usted: "", "él": "", ella: "", nosotros: "", ustedes: "", ellos: "", mi: "", tu: "", su: "", nuestro: "", me: "", te: "", le: "", lo: "", se: "", soy: "", eres: "", es: "", ser: "", estoy: "", "estás": "", "está": "", estar: "", tengo: "", tener: "have", quiero: "", querer: "want", hay: "", este: "", esta: "", esto: "", ese: "", esa: "", eso: "", "mí": "", ti: "", "cuál": "", "quién": "", significa: "", "se dice": "", cuando: "when", "como~like": "", muchos: "many", voy: "", ir: "go", hacer: "make", puedo: "", poder: "be able to", dejar: "leave", "tampoco": "either", desde: "since", "verte": "see you", conocer: "know / meet", "así": "like this", he: "", nos: "", quien: "whoever", "lo cual": "", don: "", suyo: "yours", "un abrazo": "hug", ni: "neither / nor", donde: "where", pues: "well", ojalá: "I hope so / hopefully",
    "cómo te llamas": "what's your name", "y tú": "and you", igual: "same", limonero: "", "me trae": "could you bring me", "me duele": "it hurts", "qué significa": "what does it mean", "no sé": "I don't know", saber: "", ayuda: "", "me gusta": "", "te gusta": "", "le gusta": "", "nos gusta": "", cuesta: "cost", llueve: "", "me encanta": "", "me queda": "", quisiera: "I'd like", "me gustaría": "", "tengo sueño": "sleepy", "hace~ago": "ago", "se puede": "", "hay que": "have to", "hace calor": "", "hace frío": "", "hace sol": "sunny", "frío": "cold", calor: "heat", "Estados Unidos": "the United States",
    amiga: "friend", señor: "Mr. / gentleman", "señora": "Mrs. / lady", medio: "half", media: "half", despacio: "slowly", "a la derecha": "on the right", "a la izquierda": "on the left", derecho: "straight ahead", cerca: "near / close", llegar: "arrive / get to", salir: "leave / go out", tomar: "take", hora: "hour / time", trabajo: "work / job", "le": "", "está bien": "all right / OK", correo: "mail / email", "dirección": "address", llevar: "wear / carry", pedir: "order / ask for", tiempo: "weather / time", tocar: "play / touch", jugar: "play", aburrido: "boring / bored", kilo: "", vez: "time", felicidades: "congratulations", cumplir: "turn", mayor: "older", menor: "younger", profesor: "professor", alguno: "", ninguno: "none", sobre: "", llevarse: "take", parecer: "seem", "parecerse a": "look like", medir: "measure", "ayudar a": "help", pez: "fish", arepa: "", doblar: "turn", "dedicarse a": "do for a living", pasado: "last", "dejar de": "stop", tardar: "take", durar: "last", mover: "move", tan: "", tanto: "so much", "qué tal": "how's it going", "aló": "", recado: "message", enviar: "send", oye: "hey / listen", "fíjate": "", "tener que ver": "have to do with", sencillo: "simple / single", billete: "bill", coche: "car", "una vez": "once", "niño~child": "child", "ya que": "since", apenas: "hardly", soler: "usually", "por más que": "however much", "cumplir con": "fulfill / meet", "a salvo": "safe", mundial: "world", "invierno pasado": "", "por casualidad": "by chance", "tanto como~both": "both", "cuanto más": "the more", "siglo pasado": "", "lo que": "what", "sin que": "without", "a medida que": "as", "sino": "", "de modo que": "so that", "auxilio": "help", "arriba": "up / upstairs", "abajo": "down / downstairs", "ahí": "there", "tarifa": "rate / fare", "solar": "solar", "doble~twice": "twice as much", "servicios": "utilities", "disculpas": "apology", "mil": "thousand", "cien": "hundred", "cientos": "", "miles": "", "doscientos": "", "quinientos": "", "te quiero": "I love you", "demás": "the others", "ventas": "sales", "instrucciones": "instructions", "tranquilo": "calm / relaxed", "pueblo": "town / village", "convenir": "suit", "dirigirse a": "write to", "jubilación": "retirement / pension", "molesto": "annoyed / annoying", "consulta": "doctor's appointment / office", "alimentación": "diet", "exterior": "outside", "interior": "inside", "vivienda": "housing", "lucha": "struggle", "luchar": "struggle", "estimado": "dear", "emprender": "set out on", "pena": "shame", "regalar": "give", "raro": "strange / rare", "quemarse": "get sunburned", "desperdiciar": "waste", "seguir": "follow / go on", "todo": "everything / all", "así que": "", "antiguo": "antique", "de acuerdo": "agreed", "todavía no": "not yet", "ánimo": "cheer up", "luego": "then / later", "entonces": "", "esperar que": "expect", "darse cuenta de": "realize", "respuesta~reply": "reply",
  };

  /* English → the Spanish on its card, where the list made from the shared words would mislead. */
  const only = { hundred: "cien, ciento", half: "medio, media / la mitad", office: "la oficina / el consultorio", expect: "esperar (contar con algo)", reason: "la razón / el motivo", foot: "el pie (también 30 centímetros)", yours: "tuyo, suyo", help: "ayudar / la ayuda", "Mr.": "señor", "Mrs.": "señora (casada)", where: "dónde, donde", when: "cuándo, cuando", careful: "cuidadoso", both: "ambos, los dos", work: "trabajar / el trabajo / funcionar", hug: "abrazar / el abrazo", right: "correcto, adecuado / el derecho / derecha", last: "último / pasado / durar", cousin: "el primo, la prima", friend: "el amigo, la amiga", there: "allí, ahí", check: "la cuenta / revisar", show: "mostrar / enseñar / el programa", waste: "desperdiciar / el desperdicio" };

  /* Words worth teaching in English that the Spanish list has no entry for: topic ; English ; Spanish ; v, n or a. */
  const extra = `
small;really;de verdad, realmente
travel;out;afuera, fuera
travel;over;sobre, por encima de
travel;into;adentro de, hacia dentro
travel;away;lejos, (irse) de un lugar
travel;off;fuera, apagado; (bajarse) de
health;alone;solo, sin compañía
health;afraid;con miedo
health;hungry;con hambre;a
health;thirsty;con sed;a
health;hurt;doler, lastimar;v
health;headache;dolor de cabeza;n
people;grandparents;abuelos (abuelo y abuela)
relatives;grandchildren;nietos y nietas
people;kid;niño, hijo;n
people;guy;tipo, muchacho;n
hello;Mrs.;señora (casada)
hello;Mr.;señor
hello;Ms.;señora, señorita
hello;sir;señor (sin apellido)
hello;ma'am;señora (sin apellido)
hello;hi;hola (informal)
hello;fine;bien;
describe;great;muy bueno, genial;a
describe;little;pequeño; poco
describe;large;grande;a
describe;beautiful;hermoso;a
describe;wonderful;maravilloso;a
weather;warm;cálido, tibio;a
weather;cool;fresco;a
weather;windy;con viento;a
weather;rainy;lluvioso;a
time;o'clock;en punto
time;begin;empezar;v
time;ever;alguna vez
numbers2;twice;dos veces
numbers2;few;pocos
numbers2;meter;metro (100 centímetros);n
numbers2;foot;pie (también 30 centímetros)
numbers2;mile;milla (1.6 kilómetros);n
numbers2;pound;libra (casi medio kilo);n
numbers;zero;cero
numbers;thousand;mil;n
numbers;cent;centavo;n
about1;everyone;todos, todo el mundo
about1;everybody;todos, todo el mundo
about1;anyone;alguien (en preguntas), nadie (con not)
about1;anything;algo (en preguntas), nada (con not)
useful;else;más, otro (someone else: otra persona)
useful;such;tan, tal
useful;away;lejos, (irse) de un lugar
useful;especially;sobre todo
useful;unfortunately;por desgracia
about1;interested;interesado
feel2;embarrassed;avergonzado
feel2;lucky;con suerte;a
feel2;glad;contento
help2;favor;favor;n
help2;borrow;pedir prestado;v
help2;apologize;disculparse;v
help2;police;policía
time;asleep;dormido
home;furniture;muebles
home;roommate;compañero de casa;n
travel;bike;bicicleta;n
clothes;shoe;zapato;n
clothes;fit;quedar bien (de talla);v
kitchen;pan;sartén;n
kitchen;add;agregar;v
opinions;agree;estar de acuerdo;v
opinions;depend;depender;v
move3;drop;dejar caer; gota;v n
move3;reach;alcanzar, llegar a;v
move3;hold;sostener;v
move3;lock;cerrar con llave;v n
move3;hit;golpear;v
move3;blow;soplar;v
move3;add;agregar;v
move3;top;cima, parte de arriba
place3;among;entre (varios)
place3;beside;al lado de
place3;within;dentro de
past2;holiday;día feriado, fiesta;n
time;past;pasado; y (half past two)
help2;relax;relajarse;v
work;earn;ganar (dinero);v
time;evening;noche (temprano), tarde;n
time;often;a menudo
town;shop;tienda pequeña;n
town;café;café (el lugar);n
town;local;local, del lugar;a
food;noodles;fideos
food;mango;mango;n
small;spell;deletrear;v
kitchen;fridge;refrigerador;n
kitchen;bowl;tazón, plato hondo;n
animals2;farm;granja;n
animals2;elephant;elefante;n
doing;sit;estar sentado, sentarse;v
doing;toy;juguete;n
plans;present;regalo;n
plans;join;unirse a, participar en;v
plans;plan;planear;v
useful;instead;en lugar de eso
useful;nearly;casi
useful;somewhere;en algún lugar
useful;everywhere;en todas partes
useful;anywhere;en cualquier lugar; en ninguno (con not)
useful;somebody;alguien
health;ill;enfermo
help2;suggest;proponer, sugerir;v
transport;catch;tomar (un autobús), atrapar;v
past2;become;hacerse, volverse;v
past2;terrible;terrible
past2;journey;viaje largo;n
describe3;wooden;de madera
describe3;object;objeto;n
describe3;real;verdadero, real
thing3;return;devolver; volver;v
weather;lovely;precioso, encantador
nature2;air;aire
nature2;field;campo, terreno;n
free;film;película;n
tech;website;sitio web;n
speak3;conversation;conversación;n
work;design;diseño; diseñar;n v
work;staff;personal, empleados
work;continue;continuar;v
think3;choice;elección, opción;n
think3;importance;importancia
people5;ignore;no hacer caso;v
people5;assume;suponer;v
people5;perhaps;quizás
people5;remind;recordarle algo a alguien;v
people5;silent;callado, en silencio
people5;rude;grosero, maleducado;a
place3;hall;salón grande; pasillo;n
city5;council;consejo municipal;n
letter5;grateful;agradecido
argue5;particular;en particular, concreto
argue5;personal;personal
story5;guilty;culpable
story5;stuck;atascado
health5;attention;atención
health5;improvement;mejora;n
work;career;carrera profesional;n
fitness;score;marcar, anotar (un gol);v n
past2;die;morir;v
time;yet;todavía, ya (en preguntas)
routine;look;mirar; verse;v
small2;end;terminar; final;v n
small2;reason;razón;n
small2;expect;esperar, contar con;v
fitness;hurry;darse prisa;v
health;injured;herido, lesionado
useful;shall;(yo, nosotros) ¿quieres que…?
mind4;appreciate;agradecer, valorar;v
world2;disaster;desastre;n
small2;public;público
people5;lively;animado;a
people5;ashamed;avergonzado (con culpa)
restaurant;roast;asado
restaurant;loaf;una barra (de pan);n
restaurant;waitress;mesera;n
clothes;tight;apretado;a
health;toothache;dolor de muelas;n
health;allergic;alérgico
health;insurance;seguro
looks;collar;collar (de perro), cuello (de camisa);n
people;grandmother;abuela;n
people;grandfather;abuelo;n
food;chili;chile;n`;

  const forms = { zero: "zeros", hundred: "hundreds", thousand: "thousands", hope: "hopes, hoped, hoping", dream: "dreamed", light: "lit", test: "tested, testing", point: "pointed", form: "formed", file: "filed", water: "watering", list: "lists", shape: "shaped", stress: "stressed", sweat: "sweated", cost: "costs, costing", smile: "smiles, smiled, smiling", rain: "rained, raining, rains", trust: "trusted", "work": "worked", "listen to": "listen, listened, listening", "look at": "looks at", few: "fewer, fewest", };

  const gloss = `
noodle;fideo
hole;agujero
beyond;más allá de
example;ejemplo
attack;ataque
prepare;preparar
cannot;no poder
lemon;limón
squirrel;ardilla
transferred;transferido
listens;escucha
discussed;discutir
real;verdadero
across;de un lado al otro
boxing;boxeo
lets;deja
downs;bajadas
thick;grueso
land;aterrizar; tierra
speaking;hablar
twin;gemelo
beauty;belleza
mouse;ratón
pizza;pizza
guilty;culpable
shopping;compras
rule;regla
spread;extenderse
costs;costos
downside;desventaja
wallet;cartera
despite;a pesar de
dancer;bailarín, bailarina
pick;escoger
pilot;piloto
lift;levantar
wonder;preguntarse
earlier;más temprano
haunted;con fantasmas
circumstances;circunstancias
rarely;pocas veces
sooner;antes
kindness;amabilidad
disagree;no estar de acuerdo
weakness;debilidad
worker;trabajador
useless;inútil
addition;suma (in addition: además)
instance;caso (for instance: por ejemplo)
annoy;molestar
light;encender; ligero
let;dejar, permitir
become;hacerse, volverse
transfer;transferir
lot;montón (a lot: mucho)
worth;que vale (la pena)

internet;internet
fry;freír
point;señalar
shape;forma
box;caja; boxeo
down;abajo
test;examinar
stress;estresar
form;formar
interior;interior
glove;guante
extinguisher;extintor
influence;influir
parrot;loro
anymore;ya no (con not)
soil;tierra (para plantas)
sit;sentarse
salesman;vendedor
saleswoman;vendedora
oh;ah
okay;está bien
cute;lindo
digit;cifra
yum;¡qué rico!
fry;papa frita; freír
plenty;más que suficiente
chubby;gordito
sweetheart;cariño
beware;¡cuidado!
tiny;diminuto
alike;parecidos
ride;montar, ir en
odd;raro
arepa;arepa
sixteenth;decimosexto
fifteenth;decimoquinto
eleventh;undécimo
tenth;décimo
seventh;séptimo
eighth;octavo
thirtieth;trigésimo
set;poner; conjunto
pop;reventar
phew;¡uf!
embarrass;avergonzar
rob;robar (a alguien)
sore;adolorido
web;red
rise;subir
return;volver, devolver
entry;entrada
delayed;retrasado
haired;de pelo…
fold;doblar
marry;casarse con
medical;médico
manage;lograr; dirigir
done;hecho, listo
candy;dulces
eve;víspera
mole;mole
wifi;wifi
spill;derramar
household;hogar
shape;forma
lay;poner; yacía
steady;firme
kilo;kilo
flash;destello
scaredy;miedoso
billion;mil millones
cheat;hacer trampa
trust;confiar en
box;caja
hesitate;dudar un momento
ah;ah
somebody;alguien
sake;bien (for your sake: por tu bien)
intermediate;intermedio
forever;para siempre
mango;mango
wake;despertar
lifesaver;salvavidas
encouragement;ánimo
nearly;casi
involve;implicar
sum;suma; resumir
principle;principio
enormous;enorme
industrial;industrial
inland;tierra adentro
surround;rodear
shorten;acortar
peaceful;tranquilo
ups;subidas
devastate;devastar
commit;cometer
evening;noche (temprano)
bathe;bañarse
climb;subir, trepar
dream;soñar
provide;dar, ofrecer
beat;vencer; latido
often;a menudo
monthly;mensual
attendance;asistencia
per;por (cada)
enjoy;disfrutar
silly;tonto
tiredness;cansancio
test;prueba; probar
search;búsqueda
net;red
anywhere;en cualquier lugar
everywhere;en todas partes
nowhere;en ningún lugar
somewhere;en algún lugar
purely;puramente
professional;profesional
lonely;solitario
cruel;cruel
affection;cariño
unimportant;sin importancia
uh;eh…
secure;seguro; asegurar
worthy;digno
dismissal;despido
nationwide;en todo el país
expense;gasto
spot;lugar; mancha
exaggerate;exagerar
though;aunque
hope;esperar
cocoa;cacao
dump;tirar basura
priority;prioridad
concentrate;concentrarse
wastefulness;derroche
unbearable;insoportable
garbage;basura
manufacturing;fabricación
manufacture;fabricar
appliance;electrodoméstico
file;archivo; presentar
grateful;agradecido
choice;elección
contact;contacto
purchase;compra
god;dios
frighten;asustar
gather;reunir
wag;mover (la cola)
rich;rico
infect;infectar
surgery;cirugía
vary;variar
prevention;prevención
distinguish;distinguir
effect;efecto
operate;operar
operating;de operaciones
feed;alimentar
remedy;remedio
compose;componer
there'll;habrá
stress;estrés; estresar
scary;que da miedo
tend;tender (a)
whether;si (una cosa u otra)
gain;ganar
audience;público
journey;viaje
ought;debería (to)
above;por encima de
lovely;encantador
salon;peluquería
soldier;soldado
aboard;a bordo
stuck;atascado
assure;asegurar
stamp;estampilla
post;correo; poste
cupboard;armario
bench;banco (para sentarse)
delight;encantar
ill;enfermo
praise;elogiar
rebelliousness;rebeldía
deny;negar
businessman;hombre de negocios
enemy;enemigo
concern;preocupar
villager;vecino del pueblo
clockmaker;relojero
funeral;funeral
divide;dividir
tape;cinta
diary;diario
aloud;en voz alta
dawn;amanecer
envelope;sobre
maintain;mantener
committee;comité
form;formar; formulario
anthem;himno
stormy;tormentoso
torn;roto, rasgado
knock;tocar a la puerta
unpleasant;desagradable
tidy;ordenado
water;agua; regar
shiny;brillante
paw;pata
rooftop;azotea
booking;reservación
unusual;poco común
halfway;a medio camino
genuine;auténtico
terrible;terrible
root;raíz
shovel;pala
grab;agarrar
lemonade;limonada
upset;molesto
optimist;optimista
anybody;alguien, nadie
username;nombre de usuario
along;a lo largo de
baker;panadero
elderly;anciano
create;crear
lack;falta; faltar
ban;prohibir
extremely;extremadamente
attachment;archivo adjunto
director;director
lower;bajar
critic;crítico
sense;sentido
admission;entrada, admisión
attend;asistir a
devote;dedicar
drop;gota; dejar caer
realize;darse cuenta
others;otros
gate;puerta (de embarque), portón
wooden;de madera
meantime;mientras tanto
capital;capital
regards;saludos
nearby;cercano
sirs;señores
other;otro
one;uno
ones;los, las (unos)
raining;lloviendo`;

  /* Second meanings the course has no sentences for. */
  const skip = "fine | not well | special offer | town square | match | slim | mug | reserve | usual | ladder | roasted | salesperson | manage to get | do for a living | do again | embarrassment | shame | hopefully | give back | how's it going | take away | put away | be left over | not anymore | round trip | degree course | middle school | hall | dismiss | fulfill | excuse | load | let know | warn | still to do | easter | commission | invoice | scuba dive | transparent | run away | injured person | give an opinion | be in favor of | discuss | change one's mind | go over | in other words | news program | reflect | think over | verify | be embarrassing | provided that | free of charge | capital city | review | set out on | devote time to | career path | state | be convinced of | apply for | launch | operate on | deal with | security | awful | agriculture | young woman | facing | rule | ruler | port | pupil | short time | tell apart | discussion | never ever | tongue | hole | rare | arise | string | certain | just right | guard | background | occupy | sensation | accompany | employment | mix up | relaxed | swimming pool | good night | program | fare | lemon | autumn | agreed | leaf | phrase | belong";

  const names = "Mexico Peru Brazil Spain Thursdays Wednesdays Tuesdays Leo Americas Doña Don R Reina Texas Chicago York Miami Billete Coche Ana Vega Ayuda ayuda billete coche salida Squi Squir squir rel r ana vega Oh oh Ah ah Ha ha";

  /* Words taught earlier here than their Spanish partner is there, since the English exams ask for them sooner:  word topic | … */
  const move = "father people|mother people|under home|picture home|pool town|in front of town|I'm sorry hello|seafood food|pet describe|bird describe|funny describe|wall home|stairs home|driver travel|classroom school1|best friend free|both useful|different clothes|customer market|guest plans|OK hello|beginning past2|adult people|leader school1|platform transport|festival plans|owner housework|repair housework|build describe3|space describe3|hole clothes|earn jobs|thief help2|weigh market|usual routine|protect animals2|write down speak3|start to doing|main trip2|international trip2|copy school|draw school|care love|rich money|brain health|musician free|free time free|turn around move3|shake move3|warn emergency|foreign countries|others useful";

  g.WORDS_EN = { core, names, put, skip, only, move, extra, forms, gloss };
})(typeof window !== "undefined" ? window : globalThis);
