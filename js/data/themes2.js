/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Themes ten to eighteen of level A1. How a theme is written is explained in js/data/themes1.js.
 * NEEDS A NATIVE SPEAKER'S CHECK. */
(function (g) {
  "use strict";
  const theme = g.addTheme;

  theme("describe", "Describing people and things", "🎨", `
== can
I can describe people and things: size, color, and what they're like.
== note
The describing word usually comes after the thing, and it matches it: un carro rojo, una casa roja, dos casas rojas.
Ser describes what someone is like (es guapo), estar how they are at this moment (está guapo: he looks good today).
== words
el color;color;🎨;+ colores
rojo;red;🔴;adj
azul;blue;🔵;adj
verde;green;🟢;adj
amarillo;yellow;🟡;adj
blanco;white;⚪;adj
negro;black;⚫;adj
alto;tall / high;🦒;adj
bajo;short / low;📉;adj
bonito;pretty;🌸;adj
feo;ugly;👹;adj
largo;long;📏;adj
rápido;fast;🏎️;adj
fácil;easy;🧩;adj
difícil;difficult;🧗;adj
simpático;nice / friendly;😄;adj
inteligente;smart;🧠;adj
fuerte;strong / loud;💪;adj
el pelo;hair;💇
el ojo;eye;👁️
igual que;just like;👯
creer;think / believe;💭;v creo crees cree creemos creen
ver;see / watch;👀;v veo ves ve vemos ven + verlo
== lines
Mi hermano es muy alto.;My brother is very tall.
Ella tiene los ojos verdes.;She has green eyes.
El español no es difícil.;Spanish isn't hard.
Quiero el rojo, no el azul.;I want the red one, not the blue one.
Tu perro es muy bonito.;Your dog is very pretty.
Mi abuelo tiene el pelo blanco.;My grandpa has white hair.
¿De qué color es tu carro?;What color is your car?
Es una calle muy larga.;It's a very long street.
La maestra es muy simpática.;The teacher is very nice.
Creo que es más fácil así.;I think it's easier this way.
Las flores amarillas son bonitas.;The yellow flowers are pretty.
No veo la casa blanca.;I don't see the white house.
== talk
f;¿Quién es tu maestro?;Who's your teacher?
m;Es ese hombre alto, de pelo negro.;It's that tall man with black hair.
f;¿Cómo es?;What's he like?
m;Es muy simpático y muy inteligente.;He's really nice and really smart.
f;¿Y es fácil la clase?;And is the class easy?
m;No, pero me gusta mucho.;No, but I like it a lot.
== talk2
m;Busco a mi perro. ¿Lo ves?;I'm looking for my dog. Do you see him?
f;¿De qué color es?;What color is he?
m;Es negro y blanco, muy pequeño.;He's black and white, very small.
f;¿Tiene el pelo largo?;Does he have long hair?
m;Sí, y es muy rápido.;Yes, and he's very fast.
f;¡Creo que está en tu carro!;I think he's in your car!
== ask
What is the teacher like?|Nice and smart|Short and quiet|Old and serious
Where is the dog?|In the man's car|In the park|In the house`);

  theme("health", "How I feel", "🩹", `
== can
I can say how I feel, what hurts, and ask for something at a pharmacy.
== note
"Me duele" works like "me gusta": the thing that hurts comes after it. Me duele la cabeza, me duelen los pies. Spanish says "the head", not "my head".
A pharmacy (farmacia) is often the first stop for something small. The pharmacist gives advice, and there's usually one open all night.
== words
la cabeza;head;🧑
el estómago;stomach;🤢
la mano;hand;✋
el pie;foot;🦶
la espalda;back (of the body);🔙
la garganta;throat;🗣️
el diente;tooth;🦷
me duele;it hurts (me);🤕;+ me duelen, te duele, le duele
enfermo;sick;🤒;adj
cansado;tired;😩;adj
feliz;happy;😊;+ felices
triste;sad;😢;adj
preocupado;worried;😟;adj
nervioso;nervous;😬;adj
la medicina;medicine;💊
la farmacia;pharmacy;⚕️
el hospital;hospital;🏥;+ hospitales
la fiebre;fever;🌡️
el resfriado;cold (the illness);🤧
sentirse;feel;💓;v:ie
descansar;rest;🛋️;v
la pastilla;pill;💊
el cuerpo;body;🧍
== lines
Me duele la cabeza.;My head hurts.
Estoy muy cansada hoy.;I'm very tired today.
¿Cómo te sientes?;How do you feel?
Me siento mejor, gracias.;I feel better, thank you.
Mi hijo está enfermo.;My son is sick.
Tiene fiebre desde ayer.;He's had a fever since yesterday.
¿Hay una farmacia cerca?;Is there a pharmacy nearby?
Necesito algo para la garganta.;I need something for my throat.
Tienes que descansar.;You have to rest.
Me duelen los pies.;My feet hurt.
Estoy feliz de verte.;I'm happy to see you.
¿Por qué estás triste?;Why are you sad?
== talk
f;¿Cómo te sientes?;How do you feel?
m;Mal. Me duele mucho la cabeza.;Bad. My head really hurts.
f;¿Tienes fiebre?;Do you have a fever?
m;Creo que sí. Y estoy muy cansado.;I think so. And I'm very tired.
f;Tienes que beber agua y descansar.;You have to drink water and rest.
m;Está bien. ¿Hay medicina en casa?;OK. Is there any medicine at home?
f;No, pero voy a la farmacia.;No, but I'm going to the pharmacy.
== talk2
m;Buenas noches. ¿En qué le ayudo?;Good evening. How can I help you?
f;Necesito algo para el estómago.;I need something for my stomach.
m;¿Le duele mucho?;Does it hurt a lot?
f;No mucho, pero desde esta mañana.;Not much, but since this morning.
m;Puede tomar una pastilla cada ocho horas.;You can take one pill every eight hours.
f;¿Con comida o sin comida?;With food or without food?
m;Con comida, y mucha agua.;With food, and lots of water.
== ask
What is the woman going to do?|Go to the pharmacy|Go to bed|Call a doctor
How should she take the pills?|With food|Without food|Only at night`);

  theme("clothes", "Clothes and shopping", "👕", `
== can
I can talk about clothes, ask for my size, and say if something fits.
== note
"Me queda bien" means it fits me well. If it's too big: me queda grande. Too small: me queda pequeño.
"Solo estoy mirando, gracias" is the friendly way to say you're just looking.
== words
la ropa;clothes;🧺
la camisa;shirt;👔
la camiseta;T-shirt;👕
los pantalones;pants;👖
el vestido;dress;👗
la falda;skirt;🩳
los zapatos;shoes;👟;+ zapato
la chaqueta;jacket;🧥
el suéter;sweater;🧶;+ suéteres
el sombrero;hat;👒
los lentes;glasses;👓
la bolsa;bag;👜
la talla;size (of clothes);📐
llevar;wear / carry;🎒;v
mirar;look at;👁️;v + mirando
buscar;look for;🔎;v
me queda;it fits me;🪞;+ me quedan, te queda, le queda
la tienda;store;🏪
el precio;price;🏷️
la oferta;sale / special offer;🏷️
abierto;open (not closed);🟢;adj
cerrado;closed;🔴;adj
ponerse;put on;🧤;v pongo pones pone ponemos ponen
== lines
Busco una camisa blanca.;I'm looking for a white shirt.
¿Qué talla necesita?;What size do you need?
Me queda grande.;It's too big for me.
Estos zapatos son muy bonitos.;These shoes are really pretty.
Mi abuela lleva un sombrero.;My grandma is wearing a hat.
¿Tiene este vestido en azul?;Do you have this dress in blue?
La tienda está cerrada.;The store is closed.
Los pantalones negros me quedan bien.;The black pants fit me well.
¿Dónde están mis lentes?;Where are my glasses?
Me pongo el suéter en la noche.;I put on my sweater at night.
El precio es muy bueno.;The price is very good.
Solo estoy mirando, gracias.;I'm just looking, thanks.
== talk
f;Buenas tardes. ¿Le ayudo?;Good afternoon. Can I help you?
m;Sí, busco una chaqueta.;Yes, I'm looking for a jacket.
f;¿De qué color?;What color?
m;Negra o azul, talla grande.;Black or blue, size large.
f;Tengo esta. Está en oferta.;I have this one. It's on sale.
m;Me queda muy bien. ¿Cuánto cuesta?;It fits me really well. How much is it?
f;Solo treinta dólares.;Just thirty dollars.
== talk2
m;¿Te gusta este sombrero?;Do you like this hat?
f;Es muy grande. Pareces mi abuelo.;It's really big. You look like my grandpa.
m;¿Y este? Es más pequeño.;And this one? It's smaller.
f;Ese te queda muy bien.;That one looks great on you.
m;¿Lo compro?;Should I buy it?
f;Claro. Y yo quiero estos lentes.;Of course. And I want these glasses.
== ask
What does the man want?|A jacket|A hat|Shoes
What does the woman think of the first hat?|It's too big|It's too expensive|It's perfect`);

  theme("town", "Around town", "🏙️", `
== can
I can name places in town and say where they are.
== note
Most towns are built around a plaza, with a church on one side and the town hall on another. In the evening it fills with families, food carts and children playing.
De plus el becomes del: al lado del banco, enfrente del parque.
== words
el centro;downtown / center;🏙️
la plaza;town square;⛲
la iglesia;church;⛪
el banco;bank;🏦
el mercado;market;🧺
el supermercado;supermarket;🛒
el restaurante;restaurant;🍴
el parque;park;🌳
el museo;museum;🏛️
el cine;movie theater;🎬
la biblioteca;library;📚
la panadería;bakery;🥖
la esquina;corner;📐
el edificio;building;🏢
el lugar;place;📍;+ lugares
al lado de;next to;👉;+ al lado del
enfrente de;across from;🔄;+ enfrente del, enfrente
detrás de;behind;🔙;+ detrás del
visitar;visit;🧳;v
encontrar;find;🔍;v:ue
la flor;flower;🌼;+ flores
el puente;bridge;🌉
la casa de cambio;currency exchange;💱
el policía;police officer;👮;+ policías
== lines
El banco está en la esquina.;The bank is on the corner.
La iglesia está enfrente de la plaza.;The church is across from the square.
Hay un cine al lado del parque.;There's a movie theater next to the park.
Vamos al mercado los sábados.;We go to the market on Saturdays.
El museo está cerrado los lunes.;The museum is closed on Mondays.
¿Conoces un buen restaurante?;Do you know a good restaurant?
No encuentro mi hotel.;I can't find my hotel.
Compro pan en la panadería.;I buy bread at the bakery.
La biblioteca es un edificio viejo.;The library is an old building.
Quiero visitar el centro.;I want to visit downtown.
Es mi lugar favorito.;It's my favorite place.
El puente está detrás de la estación.;The bridge is behind the station.
== talk
m;Perdón, ¿hay un banco por aquí?;Excuse me, is there a bank around here?
f;Sí, hay uno en la plaza.;Yes, there's one on the square.
m;¿Al lado de la iglesia?;Next to the church?
f;No, enfrente, en la esquina.;No, across from it, on the corner.
m;¿Está abierto ahora?;Is it open now?
f;Hoy es domingo. Está cerrado.;It's Sunday. It's closed.
m;¡Ay, no! Gracias.;Oh no! Thanks.
== talk2
f;¿Qué quieres hacer hoy?;What do you want to do today?
m;Quiero visitar el museo.;I want to visit the museum.
f;¿Y después?;And afterward?
m;Podemos comer en el mercado.;We can eat at the market.
f;¡Me gusta! Hay un lugar muy rico allí.;I like it! There's a place with great food there.
m;Entonces vamos. ¿Caminamos?;Let's go then. Shall we walk?
f;Sí, está al lado del parque.;Yes, it's next to the park.
== ask
Why can't the man use the bank?|It's Sunday|It's too far|He has no card
What will they do after the museum?|Eat at the market|Go to the movies|Go home`);

  theme("restaurant", "At the restaurant", "🍽️", `
== can
I can order a meal, ask about a dish, and pay the check.
== note
The check doesn't come until you ask: "la cuenta, por favor". Bringing it early would feel like asking you to leave.
"Me trae…" (will you bring me) and "quisiera…" (I'd like) are friendlier than "quiero" with a waiter.
== words
el menú;menu;📜;+ menús
el mesero;waiter;🤵;+ mesera, meseras
la cuenta;check / bill;🧾
el plato;plate / dish;🍽️
el vaso;glass;🥃
la sopa;soup;🍜
la ensalada;salad;🥗
el postre;dessert;🍰
el helado;ice cream;🍨
la cerveza;beer;🍺
el vino;wine;🍷
la sal;salt;🧂
el azúcar;sugar;🍬
el hielo;ice;🧊
el tenedor;fork;🍴;+ tenedores
el cuchillo;knife;🔪
la cuchara;spoon;🥄
el desayuno;breakfast;🥞
el almuerzo;lunch;🥪
la cena;dinner;🌙
picante;spicy;🌶️;adj
pedir;ask for / order;🙋;v:i
quisiera;I'd like;🙏
me trae;will you bring me;🫴
la propina;tip;💵
== lines
Una mesa para dos, por favor.;A table for two, please.
¿Me trae el menú?;Could you bring me the menu?
Quisiera la sopa de tomate.;I'd like the tomato soup.
¿Este plato es picante?;Is this dish spicy?
Sin hielo, por favor.;No ice, please.
La cuenta, por favor.;The check, please.
De postre quiero helado.;For dessert I want ice cream.
Siempre pido la ensalada.;I always order the salad.
El desayuno es a las ocho.;Breakfast is at eight.
Necesito un tenedor.;I need a fork.
La cena está lista.;Dinner is ready.
Esta sopa necesita sal.;This soup needs salt.
== talk
m;Buenas noches. ¿Qué va a pedir?;Good evening. What will you have?
f;Quisiera el pescado con ensalada.;I'd like the fish with salad.
m;Muy bien. ¿Y para beber?;Very good. And to drink?
f;Un vaso de vino blanco.;A glass of white wine.
m;¿Algo más?;Anything else?
f;Sí, ¿me trae pan, por favor?;Yes, could you bring me some bread, please?
m;Claro, señora.;Of course, ma'am.
== talk2
f;¿Quieres postre?;Do you want dessert?
m;No, gracias. Solo un café sin azúcar.;No, thanks. Just a coffee with no sugar.
f;Yo quiero helado.;I want ice cream.
m;¿Pedimos la cuenta también?;Shall we ask for the check too?
f;Sí. ¿Cuánto dejamos de propina?;Yes. How much do we leave for a tip?
m;Diez por ciento está bien.;Ten percent is fine.
== ask
What does the woman drink?|White wine|Beer|Water
What does the man want at the end?|Coffee|Ice cream|More bread`);

  theme("weather", "Weather and seasons", "🌦️", `
== can
I can talk about the weather, the seasons and important dates.
== note
Weather is made, not had: hace sol, hace calor, hace frío. For yourself, use tener: tengo frío.
South of the equator the seasons are the other way around: in Buenos Aires, Christmas is a summer holiday.
== words
el tiempo;weather / time;🌤️
hace calor;it's hot;🥵
hace frío;it's cold;🥶
hace sol;it's sunny;☀️
el sol;sun;🌞
la lluvia;rain;🌧️
llueve;it's raining / it rains;☔
el viento;wind;💨
la nieve;snow;❄️
el cielo;sky;🌌
la nube;cloud;☁️
el paraguas;umbrella;🌂
el verano;summer;🏖️
el invierno;winter;⛄
la primavera;spring;🌷
el otoño;fall / autumn;🍂
el mes;month;📅
enero;January;
julio;July;
diciembre;December;
la playa;beach;🏝️
la montaña;mountain;⛰️
el mar;sea;🌊;+ mares
el frío;the cold;🧊
el calor;heat;🔥
== lines
¿Qué tiempo hace hoy?;What's the weather like today?
Hace mucho calor.;It's very hot.
Llueve mucho en julio.;It rains a lot in July.
Tengo frío.;I'm cold.
En invierno hace frío.;It's cold in winter.
El cielo está azul.;The sky is blue.
Necesitas un paraguas.;You need an umbrella.
Vamos a la playa en verano.;We go to the beach in the summer.
Hay nieve en la montaña.;There's snow on the mountain.
Hoy hay mucho viento.;It's very windy today.
Me gusta más la primavera.;I like spring better.
Diciembre es mi mes favorito.;December is my favorite month.
== talk
f;¿Qué tiempo hace allí, Pablo?;What's the weather like there, Pablo?
m;Hace mucho frío. Hay nieve en la calle.;It's really cold. There's snow on the street.
f;¿En julio?;In July?
m;Claro. Aquí julio es invierno.;Of course. Here July is winter.
f;Es verdad. Aquí hace calor y voy a la playa.;That's true. Here it's hot and I'm going to the beach.
m;¡Qué bien! Yo llevo dos suéteres.;Lucky you! I'm wearing two sweaters.
== talk2
m;¿Vamos a la montaña hoy?;Shall we go to the mountains today?
f;Mira el cielo. Hay muchas nubes.;Look at the sky. There are a lot of clouds.
m;Pero no llueve.;But it isn't raining.
f;Todavía no. ¿Tienes paraguas?;Not yet. Do you have an umbrella?
m;No. Entonces vamos al cine.;No. Then let's go to the movies.
f;Buena idea.;Good idea.
== ask
Why is it cold where Pablo is?|July is winter there|He's in the mountains|It's night
Where do they decide to go?|To the movies|To the mountains|To the beach`);

  theme("free", "Free time", "⚽", `
== can
I can talk about hobbies, sports and music, and say what I like doing.
== note
After me gusta, the verb stays whole: me gusta bailar, me gusta leer.
Jugar is for games and sports (jugar al fútbol), tocar for instruments (tocar la guitarra). Tocar also means "to touch".
== words
la música;music;🎵
la canción;song;🎶;+ canciones
la guitarra;guitar;🎸
tocar;play (an instrument) / touch;🎹;v
cantar;sing;🎤;v
bailar;dance;💃;v
jugar;play (a game);🎮;v:ue
el fútbol;soccer;⚽
el partido;game / match;🏟️
el equipo;team;👕
ganar;win;🏆;v
nadar;swim;🏊;v
correr;run;🏃;v
la película;movie;🎞️
el libro;book;📕
escuchar;listen to;🎧;v
cocinar;cook;👩‍🍳;v
viajar;travel;✈️;v
favorito;favorite;⭐;adj
divertido;fun;🤪;adj
aburrido;boring / bored;🥱;adj
el fin de semana;weekend;🎉;+ fines de semana
el juego;game;🎲
juntos;together;👫;+ juntas
== lines
Me gusta bailar.;I like dancing.
¿Qué haces los fines de semana?;What do you do on weekends?
Mi hermana toca la guitarra.;My sister plays the guitar.
Jugamos al fútbol en el parque.;We play soccer in the park.
Esta canción es mi favorita.;This song is my favorite.
La película es un poco aburrida.;The movie is a little boring.
¿Te gusta leer?;Do you like reading?
Nado en el mar en verano.;I swim in the sea in the summer.
Mi equipo nunca gana.;My team never wins.
Escucho música cuando cocino.;I listen to music when I cook.
Corro cada mañana.;I run every morning.
Viajamos juntos cada año.;We travel together every year.
== talk
m;¿Qué te gusta hacer?;What do you like to do?
f;Me gusta mucho bailar. ¿Y a ti?;I really like dancing. And you?
m;A mí me gusta la música. Toco la guitarra.;I like music. I play the guitar.
f;¿De verdad? ¿Cantas también?;Really? Do you sing too?
m;Un poco, pero canto muy mal.;A little, but I sing really badly.
f;¡No importa! Tú tocas y yo bailo.;It doesn't matter! You play and I'll dance.
== talk2
f;¿Vas a ver el partido?;Are you going to watch the game?
m;Claro. Juega mi equipo favorito.;Of course. My favorite team is playing.
f;¿A qué hora empieza?;What time does it start?
m;A las cuatro. ¿Quieres verlo aquí?;At four. Do you want to watch it here?
f;Sí. Yo llevo algo de comer.;Yes. I'll bring something to eat.
m;¡Perfecto! Pero hoy ganamos nosotros.;Perfect! But today we're going to win.
== ask
What does the man do badly?|Sing|Dance|Play the guitar
What will the woman bring?|Food|A guitar|Her brother`);

  theme("market", "At the market", "🥭", `
== can
I can buy food at a market, ask for an amount, and say how I want it.
== note
Sellers often call you amigo, amiga, güera, mi amor or joven. It's friendly, not personal.
You can ask to taste first: "¿Puedo probar?". For a round price or a little extra, people ask "¿Me hace un descuento?" with a smile.
== words
el kilo;kilo (about 2 pounds);⚖️
medio;half;🌗;adj
la cebolla;onion;🧅
el ajo;garlic;🧄
el limón;lime / lemon;🍋;+ limones
el plátano;banana;🍌
el aguacate;avocado;🥑
el maíz;corn;🌽
la tortilla;tortilla;🫓
el chile;chili pepper;🌶️
el aceite;oil;🫒
la olla;pot;🍲
fresco;fresh;🌿;adj
maduro;ripe;🥭;adj
dulce;sweet;🍯;adj
la lista;list;📝
vender;sell;🏬;v
cortar;cut;✂️;v
probar;try / taste;👅;v:ue
algo más;anything else;➕
bastante;enough / quite;👌
el descuento;discount;🔖
la sandía;watermelon;🍉
la zanahoria;carrot;🥕
== lines
Un kilo de tomates, por favor.;A kilo of tomatoes, please.
¿Están maduros los aguacates?;Are the avocados ripe?
Medio kilo de cebollas.;Half a kilo of onions.
¿Puedo probar la sandía?;Can I try the watermelon?
Está muy dulce.;It's very sweet.
Vendemos fruta fresca.;We sell fresh fruit.
Necesito ajo, aceite y limones.;I need garlic, oil and limes.
El maíz está muy barato hoy.;Corn is really cheap today.
¿Me hace un descuento?;Can you give me a discount?
Eso es todo, gracias.;That's all, thank you.
Tengo la lista en mi bolsa.;I have the list in my bag.
Corto la zanahoria para la sopa.;I'm cutting the carrot for the soup.
== talk
f;¡Buenos días! ¿Qué le doy?;Good morning! What can I get you?
m;Un kilo de tomates y dos aguacates.;A kilo of tomatoes and two avocados.
f;¿Para hoy o para mañana?;For today or for tomorrow?
m;Para hoy, bien maduros.;For today, nice and ripe.
f;Aquí están. ¿Algo más?;Here they are. Anything else?
m;¿A cuánto están los limones?;How much are the limes?
f;A diez pesos el kilo.;Ten pesos a kilo.
== talk2
m;¿Está dulce la sandía?;Is the watermelon sweet?
f;Muy dulce. ¿Quiere probar?;Very sweet. Would you like to try it?
m;¡Qué rica! ¿Cuánto cuesta?;Delicious! How much is it?
f;Cuarenta pesos.;Forty pesos.
m;¿Me hace un descuento?;Can you give me a discount?
f;Para usted, treinta y cinco.;For you, thirty-five.
m;Gracias, señora. Muy amable.;Thank you, ma'am. That's very kind.
== ask
When will the man eat the avocados?|Today|Tomorrow|On Sunday
How much does he pay for the watermelon?|Thirty-five pesos|Forty pesos|Ten pesos`);

  theme("plans", "Making plans", "📅", `
== can
I can invite someone, say yes or no, and say what I'm going to do.
== note
Voy a plus a verb is the easiest way to talk about the future: voy a comer, vamos a bailar.
If a party starts at eight, few guests come before nine. "Ahorita" can mean right now, in an hour, or never: listen to the tone.
== words
invitar;invite;💌;v
venir;come;🛬;v vengo vienes viene venimos vienen + ven
la fiesta;party;🎉
el cumpleaños;birthday;🎂
el regalo;gift;🎁
llamar;call;📞;v + llámame
el mensaje;message;✉️
el celular;cell phone;📱;+ celulares
la computadora;computer;💻
conmigo;with me;🫂
contigo;with you;🫵
esta noche;tonight;🌃
próximo;next;⏭️;adj
listo;ready;🏁;adj
ocupado;busy;🚧;adj
libre;free (not busy);🕊️;adj
empezar;start;▶️;v:ie
terminar;finish;🏁;v
pensar;think;💭;v:ie
me encanta;I love (a thing);😍;+ me encantan
la idea;idea;💡
el concierto;concert;🎤
quedarse;stay;🏕️;v
perfecto;perfect;💯;adj
== lines
Voy a llamar a mi mamá.;I'm going to call my mom.
¿Quieres venir conmigo?;Do you want to come with me?
La fiesta empieza a las ocho.;The party starts at eight.
Hoy estoy ocupada.;I'm busy today.
¿Estás libre el viernes?;Are you free on Friday?
Vamos a comer juntos.;We're going to eat together.
Me encanta la idea.;I love the idea.
Es el cumpleaños de Sofía.;It's Sofía's birthday.
Tengo un regalo para ti.;I have a gift for you.
Esta noche me quedo en casa.;I'm staying home tonight.
El próximo año voy a viajar.;I'm going to travel next year.
¿Estás listo?;Are you ready?
== talk
f;¿Qué vas a hacer el sábado?;What are you going to do on Saturday?
m;Nada. ¿Por qué?;Nothing. Why?
f;Es mi cumpleaños. ¿Quieres venir a mi fiesta?;It's my birthday. Do you want to come to my party?
m;¡Claro que sí! ¿A qué hora?;Of course! What time?
f;Empieza a las ocho.;It starts at eight.
m;Perfecto. ¿Qué llevo?;Perfect. What should I bring?
f;Solo tu guitarra.;Just your guitar.
== talk2
m;Hola, Sofía. ¿Estás libre esta noche?;Hi, Sofía. Are you free tonight?
f;No, perdón. Tengo que trabajar.;No, sorry. I have to work.
m;¿Y mañana?;How about tomorrow?
f;Mañana sí. ¿Qué piensas hacer?;Tomorrow, yes. What are you thinking of doing?
m;Hay un concierto en la plaza.;There's a concert on the square.
f;¡Me encanta! ¿Me llamas mañana?;I love it! Will you call me tomorrow?
m;Sí, te llamo a las cinco.;Yes, I'll call you at five.
== ask
What should the man bring to the party?|His guitar|A cake|A friend
Why can't Sofía go out tonight?|She has to work|She's sick|She's at a concert`);
})(typeof window !== "undefined" ? window : globalThis);
