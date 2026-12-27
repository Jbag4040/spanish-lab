/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The little words that hold sentences together, and a few verbs every theme needs. They belong to no theme: js/path.js teaches
 * each one just before the first sentence that uses it. How a line is written is explained in js/spanish.js (add).
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Spanish here. */
(function (g) {
  "use strict";
  const S = g.Spanish;
  S.add("core", `
el;the (one masculine thing);;fn
la;the (one feminine thing);;fn
los;the (several masculine things);;fn
las;the (several feminine things);;fn
un;a / an (masculine);;fn + unos
una;a / an (feminine);;fn + unas
y;and;➕;fn + e
o;or;;fn + u
de;of / from;;fn
del;of the;;fn
a;to;;fn
al;to the;;fn
en;in / on / at;;fn
con;with;🤝;fn
sin;without;🚫;fn
para;for (meant for);;fn
por;for / through / because of;;fn
que;that;;fn
pero;but;;fn
porque;because;;fn
si;if;;fn
yo;I;🙋;fn
tú;you (a friend);👉;fn
usted;you (polite);;fn
él;he;;fn
ella;she;;fn
nosotros;we;;fn + nosotras
ustedes;you (several people);;fn
ellos;they;;fn + ellas
mi;my;;fn + mis
tu;your (a friend's);;fn + tus
su;his / her / your (polite);;fn + sus
nuestro;our;;fn + nuestra, nuestros, nuestras
me;me / myself;;fn
te;you (after a verb's "to you");;fn
le;to him / to her / to you (polite);;fn + les
lo;it / him;;fn + los
se;himself / herself;;fn
soy;I'm (who or what I am);;
eres;you're (who or what you are);;
es;is / it's (what something is);;
ser;be (what something is);;v soy eres es somos son
estoy;I'm (how or where I am);;
estás;you're (how or where you are);;
está;is / it's (how or where something is);;
estar;be (how or where something is);;v estoy estás está estamos están
tengo;I have;🤲;
tener;have;🤲;v tengo tienes tiene tenemos tienen
quiero;I want;;
querer;want;;v quiero quieres quiere queremos quieren
hay;there is / there are;;
este;this (masculine);👇;fn + estos
esta;this (feminine);👇;fn + estas
esto;this (thing);👇;fn
ese;that (masculine);👆;fn + esos
esa;that (feminine);👆;fn + esas
eso;that (thing);👆;fn
qué;what;❓;
quién;who;🕵️;+ quiénes
dónde;where;📍;
cuándo;when;⏰;
cómo;how;🤔;
cuál;which one;;+ cuáles
cuánto;how much;💲;+ cuánta
cuántos;how many;🔢;+ cuántas
por qué;why;❔;
muy;very;;
más;more;➕;
mucho;a lot / much;;+ mucha
muchos;many;;+ muchas
un poco;a little;🤏;
también;also / too;;
aquí;here;📌;
allí;there;👉;
ahora;now;⌚;
todo;everything / all;;+ toda, todos, todas
nada;nothing;;
otro;another / other;;+ otra, otros, otras
cada;each / every;;
solo;only;;fn
mí;me (after a, para);;fn
ti;you (after a, para);;fn
luego;then / later;⏩;
tampoco;not either;🙅;
bueno;good;👍;adj + buen
malo;bad;👎;adj
mejor;better;📈;+ mejores
peor;worse;📉;+ peores
se dice;you say (it's said);💬;
significa;it means;📖;+ significan
la cosa;thing;📦;
algo;something;🎁;
alguien;someone;👤;
después;afterward;⏭️;
antes;before;⏮️;
hasta;until;;fn
traer;bring;🫴;v traigo traes trae traemos traen
ya;already;✔️;
desde;since / from (a time);;fn
ayer;yesterday;⏪;
así;like this / this way;👇;
como~like;like / as;;fn + como siempre
cuando;when (at the time that);;fn
todavía;still;⏳;
todavía no;not yet;⏳;
tranquilo;calm / relaxed;😌;adj
amable;kind;💗;adj
la clase;class;🏫;
la salida;exit;🚪;
el dólar;dollar;💵;+ dólares
cuarenta;forty;;
por ciento;percent;💯;
verte;see you / seeing you;👀;
conocer;know (a person or place);🤝;v conozco conoces conoce conocemos conocen
parecer;look like / seem;🪞;v parezco pareces parece parecemos parecen
dejar;leave (a thing);📥;v
dar;give;🫴;v doy das da damos dan
entonces;then / so;;
ir;go;🚶;v voy vas va vamos van
voy;I'm going / I go;🚶;
hacer;do / make;🔨;v hago haces hace hacemos hacen
poder;be able to;💪;v:ue
puedo;I can;💪;`);
  S.names("Ana Luis Lucía Mateo Rosa Carlos Marta Diego Sofía Elena Pablo Pedro México Colombia Perú Bogotá Lima Cusco Madrid Buenos Aires Cartagena Oaxaca Lola Sol Mar Luna Bolívar Hidalgo Canela ah ay oh help Navidad Cali");
})(typeof window !== "undefined" ? window : globalThis);
