/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The first nine themes of level A1. g.addTheme takes one text, with a heading before each part:
 *   can     what the learner can do afterwards        note    "good to know", shown before the first conversation
 *   words   Spanish ; English ; picture ; kind        (js/spanish.js explains the kinds)
 *   lines   Spanish ; English
 *   talk    f or m ; Spanish ; English                talk2   the second conversation
 *   more    sentences that bring the words back (for the first themes these stand in more.js)
 *   ask     one question about each conversation:     question | right | wrong | wrong
 * "word~key" says which dictionary word is meant when two are spelled alike; the part after ~ is never shown.
 * Reword freely and add at the end of a list, but take nothing out: progress is stored by a word's name and a sentence's place.
 * One variety: everyday Latin American Spanish. "Tú" among friends and family, "usted" with strangers and older people.
 * NEEDS A NATIVE SPEAKER'S CHECK. No one has reviewed this Spanish yet. */
(function (g) {
  "use strict";
  const S = g.Spanish;
  g.THEMES = []; g.CANS = { es: {} }; g.CULTURE = { es: {} }; g.LISTENQ = { es: new Map() };
  const rows = (t) => (t || "").trim().split("\n").filter(Boolean).map((l) => l.split(/;(?! )/).map((x) => x.trim())) /* a semicolon inside a sentence has a space after it */;
  g.addTheme = (id, title, icon, text) => {
    const part = Object.fromEntries(text.trim().split(/^== /m).filter(Boolean).map((b) => { const at = b.indexOf("\n"); return [b.slice(0, at).trim(), b.slice(at + 1).trim()]; }));
    S.add(id, part.words);
    const line = ([es, en]) => ({ es, en }), said = ([who, es, en]) => ({ who, es, en });
    g.THEMES.push({ id, title: { en: title }, icon, topics: [id], sentences: rows(part.lines).map(line), talk: rows(part.talk).map(said), more: [rows(part.talk2).map(said)] });
    g.CANS.es[title] = part.can; g.CULTURE.es[id] = part.note;
    if (part.more) g.THEMES[g.THEMES.length - 1].extra = rows(part.more).map(line);
    part.ask.split("\n").forEach((l, i) => { const [q, ...a] = l.split("|").map((x) => x.trim()); g.LISTENQ.es.set(`${id}.${i}`, { q, a }); });
  };
  const theme = g.addTheme;

  theme("hello", "Say hello", "👋", `
== can
I can say hello and goodbye, be polite, and say my name.
== note
Buenos días is for the morning, buenas tardes from about noon, and buenas noches from dark. In a small shop, an elevator or a waiting room, people greet everyone as they walk in.
Friends often greet with one light kiss on the cheek, or a hug. With someone new, a handshake and "mucho gusto" are always right.
== words
hola;hello;👋
buenos días;good morning;🌅
buenas tardes;good afternoon;🌤️
buenas noches;good evening / good night;🌙
adiós;goodbye;🚪
hasta luego;see you later;👋
hasta mañana;see you tomorrow;📅
gracias;thank you;🙏
de nada;you're welcome;😊
por favor;please;🤲
perdón;sorry / excuse me;😔
sí;yes;✅
no;no / not;❌
bien;well / fine;👍
mal;badly / not well;👎
me llamo;my name is;🪪;+ se llama, te llamas, se llaman
cómo te llamas;what's your name;❓
cómo estás;how are you;🙂
y tú;and you;👉
mucho gusto;nice to meet you;🤝
el señor;Mr. / gentleman;👨‍🦳
la señora;Mrs. / lady;👵
el nombre;name;🏷️
== lines
Hola, buenos días.;Hello, good morning.
Me llamo Ana.;My name is Ana.
¿Cómo te llamas?;What's your name?
Mucho gusto, Luis.;Nice to meet you, Luis.
Estoy bien, gracias.;I'm fine, thank you.
¿Cómo estás, Ana?;How are you, Ana?
Muy bien, ¿y tú?;Very well, and you?
No estoy bien.;I'm not doing well.
Perdón, señora.;Excuse me, ma'am.
Sí, por favor.;Yes, please.
No, gracias.;No, thank you.
Buenas noches, hasta mañana.;Good night, see you tomorrow.
== talk
f;Hola, buenos días.;Hello, good morning.
m;Buenos días. ¿Cómo te llamas?;Good morning. What's your name?
f;Me llamo Ana. ¿Y tú?;My name is Ana. And you?
m;Me llamo Luis. Mucho gusto.;My name is Luis. Nice to meet you.
f;Mucho gusto, Luis. ¿Cómo estás?;Nice to meet you, Luis. How are you?
m;Muy bien, gracias.;Very well, thank you.
f;Hasta luego.;See you later.
== talk2
m;Buenas tardes, señora Rosa.;Good afternoon, Mrs. Rosa.
f;Buenas tardes, Luis. ¿Cómo estás?;Good afternoon, Luis. How are you?
m;Bien, gracias. ¿Y usted?;Fine, thank you. And you?
f;No muy bien hoy.;Not so well today.
m;Perdón, señora. Con permiso.;Excuse me, ma'am. May I get by?
f;Sí, adiós. Gracias.;Yes, goodbye. Thank you.
m;De nada. Hasta mañana.;You're welcome. See you tomorrow.
== ask
How is the man doing?|Very well|Badly|He doesn't say
How is Mrs. Rosa today?|Not so well|Very well|She's sleeping`);

  theme("people", "People and family", "👨‍👩‍👧", `
== can
I can talk about my family and say who people are.
== note
Mamá and papá are what people say at home; madre and padre sound more formal. Aunts, uncles and cousins are often part of daily life, and Sunday lunch together is common.
Many people use two last names, the first from the father and the second from the mother.
== words
la familia;family;👨‍👩‍👧
la mamá;mom;👩
el papá;dad;👨
la hermana;sister;👧
el hermano;brother;👦
la hija;daughter;👧🏽
el hijo;son;👦🏽
la abuela;grandma;👵🏽
el abuelo;grandpa;👴
la tía;aunt;👩‍🦰
el tío;uncle;🧔
el primo;cousin (a boy or man);🧒;+ primo, prima, primos, primas
la esposa;wife;👰
el esposo;husband;🤵
el amigo;friend (a man);🧑‍🤝‍🧑
la amiga;friend (a woman);👭
el bebé;baby;👶
la niña;girl / little girl;👧🏻
el niño;boy / little boy;👦🏻
la mujer;woman;👩🏽
el hombre;man;👨🏽
la gente;people;👥
el perro;dog;🐶
el gato;cat;🐱
== lines
Ella es mi mamá.;She's my mom.
Mi papá se llama Carlos.;My dad's name is Carlos.
Tengo un hermano y una hermana.;I have a brother and a sister.
¿Tienes hijos?;Do you have children?
Mi abuela es muy buena.;My grandma is very kind.
¿Quién es ese hombre?;Who's that man?
Es mi tío Pedro.;He's my uncle Pedro.
Mis primos están aquí.;My cousins are here.
La niña tiene un gato.;The little girl has a cat.
No tengo perro.;I don't have a dog.
Ellos son mis amigos.;They're my friends.
Hay mucha gente aquí.;There are a lot of people here.
== talk
m;¿Quién es ella?;Who's she?
f;Es mi hermana Lucía.;That's my sister Lucía.
m;¿Y el niño?;And the little boy?
f;Es su hijo. Se llama Mateo.;That's her son. His name is Mateo.
m;¿Tienes hijos?;Do you have children?
f;No, pero tengo un perro.;No, but I have a dog.
m;¡Qué bien! Yo tengo un gato.;Great! I have a cat.
== talk2
f;¿Es tu familia?;Is this your family?
m;Sí. Mi mamá, mi papá y mis abuelos.;Yes. My mom, my dad and my grandparents.
f;¿Y quién es esa mujer?;And who's that woman?
m;Es mi tía Elena.;That's my aunt Elena.
f;¿Tienes hermanos?;Do you have brothers and sisters?
m;Tengo una hermana, pero no está aquí.;I have a sister, but she isn't here.
== ask
Who is Mateo?|Her sister's son|Her brother|Her dog
Who isn't in the picture?|His sister|His mom|His aunt`);

  theme("numbers", "Numbers and prices", "💵", `
== can
I can count, ask what something costs, and pay.
== note
Prices are asked with "¿Cuánto cuesta?" for one thing and "¿Cuánto cuestan?" for several. In a market, "¿A cuánto está?" is just as common.
Money has a different name in each country: pesos in Mexico, Colombia, Chile and Argentina, soles in Peru, quetzales in Guatemala, euros in Spain.
== words
uno;one;1️⃣
dos;two;2️⃣
tres;three;3️⃣
cuatro;four;4️⃣
cinco;five;5️⃣
seis;six;6️⃣
siete;seven;7️⃣
ocho;eight;8️⃣
nueve;nine;9️⃣
diez;ten;🔟
veinte;twenty;
treinta;thirty;
cincuenta;fifty;
cien;a hundred;💯
mil;a thousand;
el número;number;🔢
el peso;peso (money);💵
el dinero;money;💰
la tarjeta;card;💳
el efectivo;cash;💵
cuesta;it costs;🏷️;+ cuestan
caro;expensive;💎;adj
barato;cheap;🪙;adj
pagar;pay;💳;v
comprar;buy;🛍️;v
== lines
¿Cuánto cuesta esto?;How much is this?
Cuesta veinte pesos.;It's twenty pesos.
Es muy caro.;It's very expensive.
Quiero dos, por favor.;I'd like two, please.
¿Puedo pagar con tarjeta?;Can I pay by card?
Solo tengo efectivo.;I only have cash.
Tengo tres hermanos.;I have three brothers.
Los boletos cuestan cinco pesos.;The tickets are five pesos.
¿Cuál es tu número?;What's your number?
Quiero comprar este.;I want to buy this one.
Este es más barato.;This one is cheaper.
No tengo dinero ahora.;I don't have any money right now.
== talk
m;Buenas tardes. ¿Cuánto cuesta este?;Good afternoon. How much is this one?
f;Cuesta cien pesos.;It's a hundred pesos.
m;Es un poco caro. ¿Y ese?;That's a little expensive. And that one?
f;Ese cuesta cincuenta.;That one is fifty.
m;Muy bien. Quiero dos.;Great. I'll take two.
f;¿Tarjeta o efectivo?;Card or cash?
m;Efectivo, por favor.;Cash, please.
== talk2
f;Perdón, ¿cuánto cuestan los boletos?;Excuse me, how much are the tickets?
m;Diez pesos cada uno.;Ten pesos each.
f;Quiero tres, por favor.;I'd like three, please.
m;Son treinta pesos.;That's thirty pesos.
f;¿Puedo pagar con tarjeta?;Can I pay by card?
m;No, perdón. Solo efectivo.;No, sorry. Cash only.
== ask
How does the man pay?|In cash|By card|He doesn't buy anything
How many tickets does she want?|Three|Ten|Thirty`);

  theme("food", "Food and drink", "🥑", `
== can
I can name common food and drinks and say what I like.
== note
"Me gusta" means "it pleases me", so the verb follows the food: me gusta el café, but me gustan las frutas.
Lunch is the big meal of the day in much of the Spanish-speaking world, often between one and three. "Buen provecho" is what you say to people who are eating, even strangers.
== words
el agua;water;💧
el café;coffee;☕
la leche;milk;🥛
el jugo;juice;🧃
el té;tea;🍵
el pan;bread;🍞
el arroz;rice;🍚
los frijoles;beans;🫘
el huevo;egg;🥚
el queso;cheese;🧀
el pollo;chicken;🍗
la carne;meat;🥩
el pescado;fish;🐟
la fruta;fruit;🍎
la manzana;apple;🍏
la naranja;orange;🍊
el tomate;tomato;🍅
la papa;potato;🥔
comer;eat;🍽️;v
beber;drink;🥤;v
me gusta;I like;😋;+ me gustan
te gusta;you like;🙂;+ te gustan
la comida;food / meal;🍲
rico;delicious;😋;adj
el hambre;hunger;🍽️
la sed;thirst;🥵
== lines
Me gusta el café.;I like coffee.
¿Te gusta el pescado?;Do you like fish?
No me gusta la leche.;I don't like milk.
Quiero un jugo de naranja.;I want an orange juice.
Tengo hambre.;I'm hungry.
Tengo mucha sed.;I'm really thirsty.
Me gustan las manzanas.;I like apples.
Mi papá come arroz con pollo.;My dad is eating chicken and rice.
La comida está muy rica.;The food is delicious.
¿Hay pan?;Is there any bread?
Bebo agua con la comida.;I drink water with my meals.
No como carne.;I don't eat meat.
== talk
f;Tengo hambre. ¿Qué hay de comer?;I'm hungry. What is there to eat?
m;Hay arroz, frijoles y pollo.;There's rice, beans and chicken.
f;Yo no como carne. ¿Hay huevos?;I don't eat meat. Are there any eggs?
m;Sí, y hay queso también.;Yes, and there's cheese too.
f;¡Qué rico! ¿Y de beber?;Yum! And to drink?
m;Agua, jugo o café.;Water, juice or coffee.
f;Un jugo, por favor.;A juice, please.
== talk2
m;¿Te gusta el café?;Do you like coffee?
f;Sí, con leche. ¿Y a ti?;Yes, with milk. How about you?
m;A mí no. Me gusta más el té.;Not me. I like tea better.
f;¿Quieres pan con queso?;Do you want some bread and cheese?
m;Sí, gracias. Está muy rico.;Yes, thanks. It's really good.
f;Hay más, si quieres.;There's more if you want.
== ask
What doesn't the woman eat?|Meat|Eggs|Cheese
What does the man prefer?|Tea|Coffee|Juice`);

  theme("home", "At home", "🏠", `
== can
I can talk about my home and say where things are.
== note
"Mi casa es su casa" is a real thing people say, and they mean it: guests are offered something to drink right away, and it's kind to accept.
Está says where something is: la llave está en la mesa. Hay says that it exists: hay una llave.
== words
la casa;house / home;🏠
el apartamento;apartment;🏢
la cocina;kitchen;🍳
el baño;bathroom;🛁
el cuarto;room / bedroom;🛏️
la sala;living room;🛋️
la puerta;door;🚪
la ventana;window;🪟
la mesa;table;🪑
la silla;chair;💺
la cama;bed;🛌
la llave;key;🔑
la lámpara;lamp;💡
el jardín;garden / yard;🌷;+ jardines
el piso;floor;🧱
el teléfono;phone;☎️
la foto;photo;🖼️;+ fotos
grande;big;🐘;adj
pequeño;small;🐜;adj
nuevo;new;✨;adj
viejo;old;🏚️;adj
vivir;live;🏡;v
abrir;open;📂;v
cerrar;close;🔒;v:ie
entre;between;↔️;fn
== lines
Vivo en una casa pequeña.;I live in a small house.
La cocina es muy grande.;The kitchen is very big.
¿Dónde está el baño?;Where's the bathroom?
La llave está en la mesa.;The key is on the table.
Mi cuarto tiene dos ventanas.;My room has two windows.
¿Puedes abrir la puerta?;Can you open the door?
Hay cuatro sillas en la cocina.;There are four chairs in the kitchen.
El gato está en la cama.;The cat is on the bed.
La casa de mi abuela es vieja.;My grandma's house is old.
¿Dónde vives?;Where do you live?
La lámpara es nueva.;The lamp is new.
La mesa está entre las sillas.;The table is between the chairs.
== talk
m;¿Dónde vives, Ana?;Where do you live, Ana?
f;Vivo en un apartamento pequeño.;I live in a small apartment.
m;¿Cuántos cuartos tiene?;How many bedrooms does it have?
f;Dos cuartos, un baño y una cocina.;Two bedrooms, a bathroom and a kitchen.
m;¿Tiene jardín?;Does it have a yard?
f;No, pero tiene una ventana muy grande.;No, but it has a really big window.
m;¡Qué bien!;Nice!
== talk2
f;¿Dónde están mis llaves?;Where are my keys?
m;¿Están en la mesa?;Are they on the table?
f;No, aquí no hay nada.;No, there's nothing here.
m;¿En tu cuarto, en la cama?;In your room, on the bed?
f;Tampoco. ¡Ah, el gato!;Not there either. Oh, the cat!
m;¿El gato tiene tus llaves?;The cat has your keys?
f;Sí, está en la silla con mis llaves.;Yes, it's on the chair with my keys.
== ask
What does Ana's apartment have?|A big window|A yard|Three bedrooms
Where are the keys?|With the cat|On the table|On the bed`);

  theme("travel", "Getting around", "🚌", `
== can
I can ask for directions and take a bus, a taxi or a train.
== note
A bus is an autobús everywhere, but each place has its own word: camión in Mexico, colectivo in Argentina, guagua in the Caribbean, micro in Chile.
People often give directions by blocks (cuadras) and landmarks: "two blocks past the church" is more usual than a street number.
== words
el autobús;bus;🚌
el taxi;taxi;🚕
el tren;train;🚆
el carro;car;🚗
el avión;plane;✈️
la bicicleta;bicycle;🚲
la calle;street;🛣️
la cuadra;block;🏘️
la estación;station;🚉
el aeropuerto;airport;🛫
la parada;bus stop;🚏
el boleto;ticket;🎫
el mapa;map;🗺️
a la derecha;on the right / to the right;➡️
a la izquierda;on the left / to the left;⬅️
derecho;straight ahead;⬆️
cerca;near / close;📍
lejos;far;🔭
llegar;arrive / get to;🏁;v
salir;leave / go out;🚪;v salgo sales sale salimos salen
tomar;take / drink;🖐️;v
caminar;walk;🚶;v
la maleta;suitcase;🧳
el hotel;hotel;🏨;+ hoteles
== lines
¿Dónde está la estación?;Where's the station?
Está a la derecha.;It's on the right.
El hotel está cerca.;The hotel is close by.
Voy al aeropuerto.;I'm going to the airport.
¿A qué hora sale el tren?;What time does the train leave?
Un boleto a Lima, por favor.;One ticket to Lima, please.
Camino dos cuadras.;I walk two blocks.
El autobús llega en cinco minutos.;The bus gets here in five minutes.
¿Está lejos?;Is it far?
Podemos tomar un taxi.;We can take a taxi.
Mi maleta es roja.;My suitcase is red.
La parada está en esta calle.;The bus stop is on this street.
== talk
f;Perdón, señor. ¿Dónde está la estación?;Excuse me, sir. Where's the station?
m;Está cerca. A tres cuadras.;It's close. Three blocks away.
f;¿A la derecha o a la izquierda?;To the right or to the left?
m;Derecho, y luego a la izquierda.;Straight ahead, and then to the left.
f;¿Puedo caminar?;Can I walk?
m;Sí, son diez minutos.;Yes, it's ten minutes.
f;Muchas gracias.;Thank you very much.
== talk2
m;Buenos días. ¿A dónde va?;Good morning. Where are you going?
f;Al Hotel Sol, por favor. ¿Está lejos?;To the Hotel Sol, please. Is it far?
m;Un poco. Veinte minutos.;A little. Twenty minutes.
f;¿Cuánto cuesta?;How much is it?
m;Son ocho dólares.;It's eight dollars.
f;Está bien. Tengo una maleta grande.;All right. I have a big suitcase.
m;No hay problema.;No problem.
== ask
How far is the station?|Three blocks|Ten blocks|It's very far
Where does the woman want to go?|To a hotel|To the airport|To the station`);

  theme("time", "Time and daily life", "⏰", `
== can
I can tell the time and describe an ordinary day.
== note
Time is counted with ser: es la una, but son las dos, son las tres. "De la mañana", "de la tarde" and "de la noche" say which half of the day it is.
Mañana is both "tomorrow" and "morning". "Mañana por la mañana" is tomorrow morning.
== words
la hora;hour / time;🕐
el minuto;minute;⏱️
el día;day;☀️;+ días
la mañana~morning;morning;🌅;+ la mañana, las mañanas, esta mañana, cada mañana
la tarde~afternoon;afternoon;🌇;+ la tarde, las tardes
la noche;night;🌃
hoy;today;📆
mañana;tomorrow;⏭️
la semana;week;🗓️
el lunes;Monday;
el viernes;Friday;
el sábado;Saturday;
el domingo;Sunday;
siempre;always;♾️
nunca;never;🚫
temprano;early;🐓
tarde;late;🦉
levantarse;get up;🥱;v
bañarse;take a shower;🚿;v
trabajar;work;💼;v
estudiar;study;📖;v
dormir;sleep;😴;v:ue
el trabajo;work / job;💼
la escuela;school;🏫
media;half (past);🕧
== lines
¿Qué hora es?;What time is it?
Son las tres y media.;It's half past three.
Es la una.;It's one o'clock.
Me levanto a las seis.;I get up at six.
Trabajo~trabajar de lunes a viernes.;I work Monday to Friday.
Hoy es domingo.;Today is Sunday.
Mi hermana estudia en la noche.;My sister studies at night.
Nunca tomo café en la tarde.;I never drink coffee in the afternoon.
Siempre llego temprano.;I always arrive early.
Los sábados duermo mucho.;On Saturdays I sleep a lot.
El niño va a la escuela.;The little boy goes to school.
Me baño en la mañana.;I take a shower in the morning.
== talk
f;¿A qué hora te levantas?;What time do you get up?
m;A las cinco y media.;At half past five.
f;¡Muy temprano! ¿Por qué?;So early! Why?
m;Porque trabajo~trabajar lejos.;Because I work far away.
f;¿Y los domingos?;And on Sundays?
m;Los domingos duermo todo el día.;On Sundays I sleep all day.
== talk2
m;Perdón, ¿qué hora es?;Excuse me, what time is it?
f;Son las ocho.;It's eight o'clock.
m;¿Las ocho? ¡Es muy tarde!;Eight? It's really late!
f;¿Vas al trabajo?;Are you going to work?
m;Sí, y siempre llego tarde los lunes.;Yes, and I'm always late on Mondays.
f;Tranquilo. Hoy es domingo.;Relax. Today is Sunday.
== ask
Why does the man get up early?|He works far away|He studies|He has a baby
What day is it really?|Sunday|Monday|Friday`);

  theme("small", "Keeping a conversation going", "🗨️", `
== can
I can say I don't understand, ask for help, and keep a short conversation going.
== note
"¿Mande?" in Mexico and "¿cómo?" nearly everywhere are the polite ways to say "what was that?". A plain "¿qué?" can sound sharp.
"Claro" is worth using a lot: it means "of course" and keeps a conversation warm.
== words
hablar;speak / talk;🗣️;v
entender;understand;💡;v:ie
no sé;I don't know;🤷
saber;know (a fact);🧠;v sé sabes sabe sabemos saben
decir;say;💬;v digo dices dice decimos dicen
la palabra;word;🔤
el español;Spanish (the language);🇲🇽
el inglés;English (the language);🇺🇸
despacio;slowly;🐢
otra vez;again;🔁
claro;of course;👌
tal vez;maybe;🤔
la verdad;truth;⚖️
la pregunta;question;❓
ayudar;help;🆘;v + ayudarme, me ayuda, me ayudas
la ayuda;help (a noun);🛟
con permiso;excuse me (to get by);🚶
no importa;it doesn't matter;🙆
el problema;problem;⚠️
igual;the same / same here;🟰
está bien;all right / OK;👍
qué significa;what does it mean;📖
necesitar;need;📌;v
esperar;wait;⏳;v
== lines
No entiendo.;I don't understand.
¿Hablas inglés?;Do you speak English?
Hablo un poco de español.;I speak a little Spanish.
Más despacio, por favor.;More slowly, please.
Otra vez, por favor.;Once more, please.
¿Qué significa esta palabra?;What does this word mean?
¿Cómo se dice esto en español?;How do you say this in Spanish?
No sé, tal vez mañana.;I don't know, maybe tomorrow.
Tengo una pregunta.;I have a question.
¿Me ayudas, por favor?;Can you help me, please?
Claro, no hay problema.;Of course, no problem.
Necesito tu ayuda.;I need your help.
== talk
m;¿Hablas español?;Do you speak Spanish?
f;Un poco. Más despacio, por favor.;A little. More slowly, please.
m;Claro. ¿De dónde eres?;Of course. Where are you from?
f;Perdón, no entiendo. ¿Otra vez?;Sorry, I don't understand. Once more?
m;¿De qué país eres?;What country are you from?
f;¡Ah! Soy de Estados Unidos.;Oh! I'm from the United States.
m;Hablas muy bien.;You speak very well.
== talk2
f;Con permiso. ¿Me ayudas?;Excuse me. Can you help me?
m;Claro. ¿Qué necesitas?;Sure. What do you need?
f;¿Qué significa esta palabra?;What does this word mean?
m;Significa «salida».;It means "exit".
f;¿Y cómo se dice «help»?;And how do you say "help"?
m;Se dice «ayuda».;You say "ayuda".
f;¡Gracias por la ayuda!;Thanks for the help!
== ask
Where is the woman from?|The United States|Mexico|Spain
What does the first word mean?|Exit|Help|Question`);

  theme("about1", "About me", "🪪", `
== can
I can say where I'm from, what I do and how old I am.
== note
Age is something you have, not something you are: tengo veinte años.
Jobs need no "a": soy maestra, soy doctor. Many change with the person: maestro and maestra, enfermero and enfermera.
== words
el país;country;🌎
la ciudad;city;🏙️
el pueblo;town / village;🏘️
el año;year;🎂
la edad;age;🎈
Estados Unidos;the United States;🇺🇸
estadounidense;American (from the U.S.);🗽
mexicano;Mexican;🇲🇽;adj
el maestro;teacher;👩‍🏫;+ maestra, maestras
el doctor;doctor;🩺;+ doctora, doctoras
el estudiante;student;🎒
el cocinero;cook;👨‍🍳;+ cocinera, cocineras
el enfermero;nurse;💉;+ enfermera, enfermeras
la oficina;office;🏢
la universidad;college / university;🎓
joven;young;🌱;adj + jóvenes
casado;married;💍;adj
soltero;single;🙋;adj
el apellido;last name;📛
el correo;email / mail;📧
la dirección;address;📮
escribir;write;✍️;v
leer;read;📚;v leo lees lee leemos leen
aprender;learn;🧠;v
nacer;be born;🐣;v + nací, nació
== lines
Soy de Estados Unidos.;I'm from the United States.
¿De dónde eres?;Where are you from?
Tengo veinte años.;I'm twenty years old.
Mi mamá es maestra.;My mom is a teacher.
¿Cuántos años tienes?;How old are you?
Trabajo~trabajar en una oficina.;I work in an office.
Mi amiga es mexicana.;My friend is Mexican.
Estudio en la universidad.;I go to college.
Aprendo español por mi familia.;I'm learning Spanish because of my family.
¿Cuál es tu apellido?;What's your last name?
Mi hermano está casado.;My brother is married.
Vivo en un pueblo pequeño.;I live in a small town.
== talk
f;¿De dónde eres, Diego?;Where are you from, Diego?
m;Soy de Colombia, de Cartagena. ¿Y tú?;I'm from Colombia, from Cartagena. And you?
f;Yo soy de Estados Unidos.;I'm from the United States.
m;¿Y en qué trabajas?;And what do you do for work?
f;Soy enfermera. ¿Y tú?;I'm a nurse. And you?
m;Soy estudiante. Tengo veinte años.;I'm a student. I'm twenty.
f;¡Qué joven!;So young!
== talk2
m;Buenas tardes. ¿Su nombre, por favor?;Good afternoon. Your name, please?
f;Me llamo Marta Luna.;My name is Marta Luna.
m;¿Luna es su apellido?;Is Luna your last name?
f;Sí. ¿Necesita mi correo?;Yes. Do you need my email?
m;Sí, y su dirección.;Yes, and your address.
f;Vivo en la calle Bolívar, número ocho.;I live at number eight, Bolívar Street.
m;Muy bien. Gracias, señora Luna.;Great. Thank you, Mrs. Luna.
== ask
What does Diego do?|He's a student|He's a nurse|He's a cook
What does the man ask for last?|Her address|Her age|Her phone number`);
})(typeof window !== "undefined" ? window : globalThis);
