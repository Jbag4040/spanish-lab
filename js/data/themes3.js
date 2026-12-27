/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The rest of level A1, section by section as in the template. How a theme is written is explained in js/data/themes1.js;
 * "== more" holds sentences that bring the words back. NEEDS A NATIVE SPEAKER'S CHECK. */
(function (g) {
  "use strict";
  const theme = g.addTheme;

  theme("numbers2", "Bigger numbers", "💯", `
== can
I can count past ten, say a year, and use first, second and third.
== note
From 16 to 29 the number is one word: dieciséis, veintidós. From 31 on it's three: treinta y uno.
Years are said as whole numbers, never in pairs: 1998 is mil novecientos noventa y ocho.
== words
once;eleven;1️⃣
doce;twelve;🕛
trece;thirteen;
catorce;fourteen;
quince;fifteen;
dieciséis;sixteen;
dieciocho;eighteen;🔞
veintiuno;twenty-one;;+ veintiún
sesenta;sixty;
setenta;seventy;
noventa;ninety;
doscientos;two hundred;;+ doscientas
quinientos;five hundred;;+ quinientas
el millón;million;💰;+ millones
segundo;second (in order);🥈;adj
tercero;third;🥉;adj + tercer
el total;total;🧮
el par;pair;🧦;+ pares
la docena;dozen;🥚
la vez;time (once, twice);🔁;+ veces
== lines
Tengo once primos.;I have eleven cousins.
Una docena son doce.;A dozen is twelve.
El boleto cuesta quince pesos.;The ticket is fifteen pesos.
Mi hermano tiene dieciséis años.;My brother is sixteen.
Mi abuela tiene setenta años.;My grandma is seventy.
Son doscientos pesos en total.;It's two hundred pesos in total.
La ciudad tiene un millón de personas.;The city has a million people.
Vivo en el segundo piso.;I live on the second floor.
La tercera puerta es el baño.;The third door is the bathroom.
Quiero una docena de huevos.;I want a dozen eggs.
Necesito un par de zapatos.;I need a pair of shoes.
Trabajo~trabajar dos veces por semana.;I work twice a week.
== talk
f;¿Cuántos huevos quiere, señor?;How many eggs would you like, sir?
m;Una docena, por favor.;A dozen, please.
f;Son dieciocho pesos.;That's eighteen pesos.
m;Y quince naranjas.;And fifteen oranges.
f;En total son sesenta pesos.;In total that's sixty pesos.
m;Aquí tiene. Gracias.;Here you are. Thank you.
== talk2
m;¿En qué piso vives?;What floor do you live on?
f;En el tercer piso. ¿Y tú?;On the third floor. And you?
m;En el segundo.;On the second.
f;¿Cuántas personas viven en tu casa?;How many people live at your place?
m;Somos once. ¡Una familia grande!;There are eleven of us. A big family!
f;¡Once! ¿Y cuántos baños hay?;Eleven! And how many bathrooms are there?
== ask
How much does the man pay?|60 pesos|18 pesos|15 pesos
What floor does the man live on?|The second|The third|The first
== more
Tengo trece años y mi hermana tiene catorce.;I'm thirteen and my sister is fourteen.
Mi tía tiene sesenta años y mi tío setenta.;My aunt is sixty and my uncle seventy.
Este hotel tiene noventa cuartos.;This hotel has ninety rooms.
Son quinientos dólares en total.;It's five hundred dollars in total.
El tren sale a las dieciséis horas.;The train leaves at sixteen hundred hours.
Hay trece sillas y catorce personas.;There are thirteen chairs and fourteen people.
Tengo dieciocho años. ¿Y tú, veintiuno?;I'm eighteen. And you, twenty-one?
Este apartamento cuesta un millón de pesos.;This apartment costs a million pesos.
Es la tercera vez que llegas tarde.;It's the third time you've been late.
El primer día es fácil, pero el segundo es difícil.;The first day is easy, but the second is hard.
Quiero dos pares de zapatos.;I want two pairs of shoes.
Hay veintiún estudiantes en mi clase.;There are twenty-one students in my class.
La casa tiene quinientos años.;The house is five hundred years old.
Son noventa pesos por la docena.;It's ninety pesos for the dozen.
Doscientos pesos es mucho dinero para mí.;Two hundred pesos is a lot of money for me.`);

  theme("dates", "Days and months", "📅", `
== can
I can say the date, name days and months, and say when my birthday is.
== note
Days and months are written small: lunes, enero. "El lunes" is this Monday, "los lunes" is every Monday.
A date goes day first: el cinco de mayo. Only the first of the month is special: el primero de mayo.
== words
martes;Tuesday;2️⃣
miércoles;Wednesday;🐪
jueves;Thursday;4️⃣
febrero;February;💘
marzo;March;🌬️
abril;April;🌧️
mayo;May;🌼
junio;June;🍒
agosto;August;🏖️
septiembre;September;🍎
octubre;October;🎃
noviembre;November;🍂
la fecha;date (on the calendar);📆
el feriado;public holiday;🎉
el calendario;calendar;🗓️
felicidades;congratulations / happy birthday;🎂
cumplir;turn (an age);🎈;v
== lines
¿Qué día es hoy?;What day is it today?
Hoy es martes.;Today is Tuesday.
¿Cuál es la fecha de hoy?;What's today's date?
Hoy es el quince de mayo.;Today is May fifteenth.
Mi hija nació en abril.;My daughter was born in April.
Estudio español los miércoles.;I study Spanish on Wednesdays.
El jueves es feriado.;Thursday is a public holiday.
Cumplo veinte años en marzo.;I turn twenty in March.
En agosto no hay escuela.;There's no school in August.
La universidad abre en septiembre.;The university opens in September.
Escribo la fecha en el calendario.;I write the date on the calendar.
¡Felicidades por tus quince años!;Happy fifteenth birthday!
== talk
f;¿Cuándo nació tu hijo?;When was your son born?
m;El once de octubre.;On October eleventh.
f;¡Hoy es once de octubre!;Today is October eleventh!
m;Sí, hoy cumple tres años.;Yes, he turns three today.
f;¡Felicidades!;Congratulations!
m;Muchas gracias.;Thank you very much.
== talk2
m;¿Trabajas el jueves?;Are you working on Thursday?
f;No, el jueves es feriado.;No, Thursday is a public holiday.
m;¿De verdad? ¿Qué fecha es?;Really? What date is it?
f;Es el primero de mayo.;It's May first.
m;Entonces yo tampoco trabajo~trabajar.;Then I'm not working either.
f;¡Mira el calendario!;Look at the calendar!
== ask
How old is the man's son today?|Three|Eleven|Ten
Why does nobody work on Thursday?|It's a public holiday|It's a birthday|It's Sunday
== more
Los martes y los jueves trabajo~trabajar hasta tarde.;On Tuesdays and Thursdays I work late.
Febrero tiene menos días que marzo.;February has fewer days than March.
En junio y en agosto no estudio.;In June and in August I don't study.
Mi hermano cumple dieciocho años en noviembre.;My brother turns eighteen in November.
El feriado es el miércoles, no el martes.;The holiday is on Wednesday, not Tuesday.
¿Cuál es tu fecha favorita del año?;What's your favorite date of the year?
Septiembre tiene treinta días.;September has thirty days.
El calendario está en la puerta de la cocina.;The calendar is on the kitchen door.
Mi esposa y yo nacimos en junio.;My wife and I were born in June.
¡Felicidades, hija! Hoy cumples doce años.;Happy birthday, sweetheart! You're twelve today.
En octubre y noviembre hay dos feriados.;In October and November there are two holidays.
Mi papá cumple sesenta años en febrero.;My dad turns sixty in February.
De abril a mayo estudio mucho.;From April to May I study a lot.`);

  theme("relatives", "Relatives and looks", "👵", `
== can
I can say who's who in a bigger family, and what someone looks like.
== note
An older brother is hermano mayor, a younger one hermano menor.
Gordo and gordito sound harsh to English ears, but between people who love each other they're often sweet nicknames. Don't try it with strangers.
== words
el novio;boyfriend;💑
la novia;girlfriend;👩‍❤️‍👨
el sobrino;nephew;👦
la sobrina;niece;👧
el nieto;grandson;🧒
la nieta;granddaughter;👧
la suegra;mother-in-law;👵
el cuñado;brother-in-law;🧔
la prima;cousin (a woman);👩
mayor;older / oldest;👴;+ mayores
menor;younger / youngest;👶;+ menores
guapo;good-looking;😎;adj
delgado;thin / slim;🧍;adj
gordo;fat;🐷;adj
rubio;blond;👱;adj
moreno;dark-haired;👩🏽;adj
serio;serious;😐;adj
alegre;cheerful;😄;+ alegres
la barba;beard;🧔
parecerse a;look like;👯;+ me parezco a, te pareces a, se parece a, nos parecemos a, se parecen a
== lines
Mi hermana mayor es doctora.;My older sister is a doctor.
Mi hermano menor estudia inglés.;My younger brother studies English.
Mi novio es guapo y alto.;My boyfriend is good-looking and tall.
Mi abuela tiene cinco nietos.;My grandma has five grandchildren.
¿Cómo se llama tu novia?;What's your girlfriend's name?
Mi sobrina tiene el pelo rubio.;My niece has blond hair.
Mi suegra es muy simpática.;My mother-in-law is very nice.
Mi cuñado tiene barba.;My brother-in-law has a beard.
Soy morena y tengo los ojos negros.;I'm dark-haired and I have dark eyes.
Mi gato está muy gordo.;My cat is really fat.
Mi abuelo es serio, pero bueno.;My grandpa is serious but kind.
Mi sobrino se parece a su papá.;My nephew looks like his dad.
== talk
f;¿Quién es ese hombre de la foto?;Who's that man in the photo?
m;Es mi cuñado, el esposo de mi hermana.;That's my brother-in-law, my sister's husband.
f;¿Y la niña rubia?;And the blond girl?
m;Es mi sobrina. Tiene seis años.;That's my niece. She's six.
f;Se parece a tu hermana.;She looks like your sister.
m;Sí, y es muy alegre.;Yes, and she's very cheerful.
== talk2
m;¿A dónde vas hoy?;Where are you going today?
f;A la casa de mi suegra.;To my mother-in-law's house.
m;¿Con tu esposo?;With your husband?
f;Sí, y con mi hija menor.;Yes, and with my younger daughter.
m;¿Cómo es tu suegra?;What's your mother-in-law like?
f;Es delgada, seria y cocina muy bien.;She's thin, serious, and a very good cook.
== ask
Who is the blond girl?|His niece|His sister|His daughter
What is the mother-in-law like?|Serious|Cheerful|Blond
== more
Mi prima y mi cuñado viven en Lima.;My cousin and my brother-in-law live in Lima.
La nieta de la señora Rosa es muy guapa.;Mrs. Rosa's granddaughter is very good-looking.
Mi hijo mayor es delgado y mi hijo menor es gordo.;My older son is thin and my younger son is fat.
Tu novio es muy serio.;Your boyfriend is very serious.
Mi novia y yo cenamos con mi suegra.;My girlfriend and I are having dinner with my mother-in-law.
El hombre de la barba negra es mi tío.;The man with the black beard is my uncle.
¿Te pareces a tu mamá o a tu papá?;Do you look like your mom or your dad?
La niña alegre es la nieta de mi vecina.;The cheerful girl is my neighbor's granddaughter.
Mi nieto es rubio, pero su papá es moreno.;My grandson is blond, but his dad is dark-haired.
Mi sobrino y mi sobrina nacieron el mismo día.;My nephew and my niece were born on the same day.
Mi prima es alegre y tiene muchos amigos.;My cousin is cheerful and has lots of friends.`);

  theme("routine", "My day", "🪥", `
== can
I can describe my day from morning to night, with times.
== note
Lunch, el almuerzo, is usually between one and three, and dinner is late and light.
The verbs with "me" are things you do to yourself: me visto, I get dressed; me acuesto, I go to bed.
== words
despertarse;wake up;⏰;v despierto despiertas despierta despertamos despiertan + me despierto, te despiertas, se despierta, nos despertamos, se despiertan
acostarse;go to bed;🛏️;v acuesto acuestas acuesta acostamos acuestan + me acuesto, te acuestas, se acuesta, nos acostamos, se acuestan
vestirse;get dressed;👕;v visto vistes viste vestimos visten + me visto, te vistes, se viste, nos vestimos, se visten
lavarse;wash (your hands, your face);🧼;v
cepillarse;brush (your teeth);🪥;v
desayunar;have breakfast;🥣;v
almorzar;have lunch;🍽️;v:ue
volver;come back;🔙;v:ue
el mediodía;noon;🕛
la medianoche;midnight;🌃
el jabón;soap;🧼;+ jabones
la toalla;towel;🧖
la cara;face;🙂
el reloj;clock / watch;⌚;+ relojes
tengo sueño;I'm sleepy;🥱;+ tienes sueño, tiene sueño, tienen sueño
a veces;sometimes;🔀
todos los días;every day;📆
a tiempo;on time;✅
la tarea;homework;📝
la televisión;TV;📺
== lines
Me despierto a las seis.;I wake up at six.
Me lavo la cara con jabón.;I wash my face with soap.
Me cepillo los dientes todos los días.;I brush my teeth every day.
Me visto y desayuno.;I get dressed and have breakfast.
Almorzamos al mediodía.;We have lunch at noon.
Mi papá vuelve a casa a las siete.;My dad comes home at seven.
A veces veo televisión en la noche.;Sometimes I watch TV at night.
Me acuesto a las once.;I go to bed at eleven.
Tengo sueño. Es medianoche.;I'm sleepy. It's midnight.
El autobús llega a tiempo.;The bus arrives on time.
Mi reloj no está bien.;My watch isn't right.
¿Dónde está mi toalla?;Where's my towel?
== talk
f;¿A qué hora te despiertas?;What time do you wake up?
m;A las seis de la mañana.;At six in the morning.
f;¿Y qué haces después?;And what do you do then?
m;Me baño, me visto y salgo.;I take a shower, get dressed and leave.
f;¿No desayunas en casa?;You don't have breakfast at home?
m;A veces. Siempre tengo sueño.;Sometimes. I'm always sleepy.
== talk2
m;¿Vuelves temprano hoy?;Are you coming back early today?
f;No, vuelvo a medianoche.;No, I'm coming back at midnight.
m;¿A medianoche? ¿Por qué?;At midnight? Why?
f;Trabajo~trabajar hasta las once.;I work until eleven.
m;Entonces yo me acuesto temprano.;Then I'm going to bed early.
f;Está bien. Buenas noches.;All right. Good night.
== ask
What does the man always feel?|Sleepy|Hungry|Cold
When is the woman coming back?|At midnight|At noon|At seven
== more
Mi hija hace la tarea en la tarde.;My daughter does her homework in the afternoon.
Me lavo las manos antes de comer.;I wash my hands before eating.
¿Te cepillas los dientes en la noche?;Do you brush your teeth at night?
Los domingos nos despertamos tarde.;On Sundays we wake up late.
El reloj de la sala es de mi abuelo.;The clock in the living room is my grandpa's.
Necesito jabón y una toalla, por favor.;I need soap and a towel, please.
Los niños se acuestan a las ocho.;The children go to bed at eight.
A veces almuerzo en la oficina.;Sometimes I have lunch at the office.
Desayunamos juntos todos los días.;We have breakfast together every day.
Hoy no llego a tiempo.;Today I won't be on time.
Mi mamá se viste muy rápido.;My mom gets dressed very quickly.
No hay televisión en mi cuarto.;There's no TV in my room.
Tienes la cara roja. ¿Estás bien?;Your face is red. Are you all right?
Al mediodía hace mucho calor.;It's very hot at noon.
¿Haces la tarea con la televisión?;Do you do your homework with the TV on?`);

  theme("kitchen", "In the kitchen", "🍳", `
== can
I can cook with someone, ask for things in the kitchen, and follow a simple recipe.
== note
Recipes and family say what to do in the present: "Pones el agua, cortas la cebolla…" You put, you cut.
Before eating people say buen provecho, also to strangers as they walk past a table.
== words
el refrigerador;refrigerator;🧊;+ refrigeradores
la estufa;stove;🔥
el horno;oven;♨️
la sartén;frying pan;🍳;+ sartenes
la botella;bottle;🍾
la taza;cup / mug;☕
la receta;recipe;📖
la verdura;vegetable;🥦
el chocolate;chocolate;🍫
la bebida;drink;🥤
la mantequilla;butter;🧈
la pimienta;pepper;🌶️
la servilleta;napkin;🧻
hervir;boil;♨️;v:ie
freír;fry;🍳;+ fríes, fríe, freímos, fríen
mezclar;mix;🥣;v
poner;put;👇;v pongo pones pone ponemos ponen
el comedor;dining room;🍽️;+ comedores
limpio;clean;✨;adj
sucio;dirty;🧽;adj
buen provecho;enjoy your meal;😋
== lines
La leche está en el refrigerador.;The milk is in the refrigerator.
Pongo la sartén en la estufa.;I put the frying pan on the stove.
Mi mamá hierve los huevos.;My mom is boiling the eggs.
Mezclas el azúcar con la mantequilla.;You mix the sugar with the butter.
¿Tienes la receta de tu abuela?;Do you have your grandma's recipe?
Necesito un poco de sal y pimienta.;I need a little salt and pepper.
El pan está en el horno.;The bread is in the oven.
Quiero una taza de chocolate.;I want a cup of hot chocolate.
Estos vasos están sucios.;These glasses are dirty.
Las servilletas están en el comedor.;The napkins are in the dining room.
Como verduras todos los días.;I eat vegetables every day.
¡Buen provecho!;Enjoy your meal!
== talk
f;¿Qué cocinas?;What are you cooking?
m;Una sopa de verduras.;A vegetable soup.
f;¿Pones chile?;Do you put chili in it?
m;Solo un poco, con sal y pimienta.;Just a little, with salt and pepper.
f;¿Puedo probar?;Can I taste it?
m;Claro. ¿Está rica?;Of course. Is it good?
== talk2
m;¿Dónde está la sartén?;Where's the frying pan?
f;Está en la estufa, pero está sucia.;It's on the stove, but it's dirty.
m;¿Hay mantequilla?;Is there any butter?
f;No. Tampoco hay huevos.;No. There aren't any eggs either.
m;Entonces voy a la tienda.;Then I'm going to the store.
f;¿Y me traes un chocolate?;And will you bring me a chocolate?
== ask
What is the man cooking?|Vegetable soup|Eggs|Fish
What's wrong with the pan?|It's dirty|It's too small|It's in the oven
== more
Hay dos botellas de agua en el refrigerador.;There are two bottles of water in the refrigerator.
¿Qué bebida quieres, agua o jugo?;What drink do you want, water or juice?
La cocina está limpia, pero el comedor está sucio.;The kitchen is clean, but the dining room is dirty.
Mi abuelo fríe el pescado en la sartén.;My grandpa fries the fish in the pan.
Mezclo la leche con el chocolate.;I mix the milk with the chocolate.
El agua hierve en la olla.;The water is boiling in the pot.
No como pan con mantequilla.;I don't eat bread with butter.
Las tazas limpias están al lado de la estufa.;The clean cups are next to the stove.
La receta es fácil: pones todo en el horno.;The recipe is easy: you put everything in the oven.
¿Me das una servilleta, por favor?;Could you give me a napkin, please?
Fríes las papas y pones sal y pimienta.;You fry the potatoes and add salt and pepper.
Una botella de vino y dos bebidas sin hielo.;A bottle of wine and two drinks without ice.
Comemos en el comedor los domingos.;We eat in the dining room on Sundays.
Las verduras del mercado son frescas. ¡Buen provecho!;The vegetables from the market are fresh. Enjoy!`);

  theme("countries", "Countries and people", "🌎", `
== can
I can say what country people are from, what they speak, and what a place is like.
== note
Twenty countries have Spanish as their language, and each has its own words. A bus is autobús, camión, guagua or colectivo; everyone understands autobús.
Languages and nationalities are written small: soy mexicana, hablo francés.
== words
la nacionalidad;nationality;🪪
el pasaporte;passport;🛂
el idioma;language;🗣️
el extranjero;foreigner;🌐;+ extranjera
la bandera;flag;🚩
francés;French;🇫🇷;adj + francesa, franceses
chino;Chinese;🇨🇳;adj
japonés;Japanese;🇯🇵;adj + japonesa, japoneses
italiano;Italian;🇮🇹;adj
brasileño;Brazilian;🇧🇷;adj
argentino;Argentinian;🇦🇷;adj
colombiano;Colombian;🇨🇴;adj
el viaje;trip;🧳
el río;river;🏞️
el árbol;tree;🌳;+ árboles
el campo;countryside;🌾
la isla;island;🏝️
el norte;north;🧭
el sur;south;⬇️
interesante;interesting;🤔;+ interesantes
famoso;famous;🌟;adj
== lines
¿Cuál es su nacionalidad?;What's your nationality?
Soy colombiano, de Cali.;I'm Colombian, from Cali.
Mi pasaporte es azul.;My passport is blue.
Hablo dos idiomas.;I speak two languages.
Ella habla francés y japonés.;She speaks French and Japanese.
La comida italiana es muy rica.;Italian food is delicious.
La bandera de Argentina es azul y blanca.;Argentina's flag is blue and white.
Hay muchos extranjeros en esta ciudad.;There are a lot of foreigners in this city.
Cuba es una isla.;Cuba is an island.
Vivimos en el campo, cerca del río.;We live in the countryside, near the river.
El norte del país es muy seco.;The north of the country is very dry.
Es un viaje muy interesante.;It's a very interesting trip.
== talk
f;¿De dónde eres?;Where are you from?
m;Soy brasileño. ¿Y tú?;I'm Brazilian. And you?
f;Soy argentina, del sur.;I'm Argentinian, from the south.
m;¿Qué idiomas hablas?;What languages do you speak?
f;Español, inglés y un poco de francés.;Spanish, English and a little French.
m;¡Qué interesante!;How interesting!
== talk2
m;Buenos días. Su pasaporte, por favor.;Good morning. Your passport, please.
f;Aquí está.;Here it is.
m;¿Nacionalidad?;Nationality?
f;Estadounidense.;American.
m;¿Es su primer viaje a este país?;Is this your first trip to this country?
f;No, es el tercero.;No, it's my third.
== ask
Where is the man from?|Brazil|Argentina|France
How many trips has the woman made to this country, with this one?|Three|One|Two
== more
El idioma de Brasil no es el español.;The language of Brazil isn't Spanish.
Este río es famoso en todo el mundo.;This river is famous all over the world.
Hay un árbol muy viejo en la plaza.;There's a very old tree on the square.
Mi vecino es chino y su esposa es italiana.;My neighbor is Chinese and his wife is Italian.
En el sur hay montañas, y en el norte hay playas.;In the south there are mountains, and in the north there are beaches.
Los árboles del campo son muy altos.;The trees in the countryside are very tall.
Un cocinero japonés famoso trabaja aquí.;A famous Japanese cook works here.
La bandera de Colombia es amarilla, azul y roja.;Colombia's flag is yellow, blue and red.
El chino es un idioma difícil para mí.;Chinese is a difficult language for me.
Soy extranjera, pero me gusta vivir aquí.;I'm a foreigner, but I like living here.
¿Me da su nacionalidad y su número de pasaporte?;Could you give me your nationality and passport number?
El viaje a la isla es de dos horas.;The trip to the island takes two hours.
Mi amigo colombiano baila muy bien.;My Colombian friend dances very well.
Mi esposo es argentino y yo soy brasileña.;My husband is Argentinian and I'm Brazilian.
El museo es interesante, pero no es famoso.;The museum is interesting, but it isn't famous.`);

  theme("signs1", "Signs and messages", "🪧", `
== can
I can understand signs, short notices and messages, and ask what they mean.
== note
Signs often use "se": se vende, for sale; se habla inglés, English spoken; no se puede fumar, no smoking.
Jale means pull and empuje means push. Jale looks nothing like pull, and everyone gets it wrong once.
== words
el letrero;sign;🪧
bienvenido;welcome;🤗;adj
prohibido;forbidden;⛔;adj
fumar;smoke;🚬;v
la entrada;entrance;🚪
la piscina;swimming pool;🏊
el elevador;elevator;🛗;+ elevadores
el metro;subway;🚇
cuidado;careful / watch out;⚠️
se puede;you can / it's allowed;👌
hay que;you have to (everyone);📋
reservar;book / reserve;📖;v
el periódico;newspaper;📰
la revista;magazine;📖
la carta;letter;✉️
la radio;radio;📻
internet;the internet;🌐
el sofá;sofa;🛋️;+ sofás
gris;gray;🩶;+ grises
el animal;animal;🐾;+ animales
adentro;inside;🏠
afuera;outside;🌳
== lines
¿Qué dice ese letrero?;What does that sign say?
No se puede fumar aquí.;You can't smoke here.
La entrada está a la derecha.;The entrance is on the right.
La piscina abre a las nueve.;The pool opens at nine.
Los animales están prohibidos.;You can't bring animals in.
Hay que pagar en efectivo.;You have to pay in cash.
Cuidado, el piso está sucio.;Careful, the floor is dirty.
¡Bienvenidos a nuestro hotel!;Welcome to our hotel!
El elevador está cerrado hoy.;The elevator is closed today.
Quiero reservar una mesa para cuatro.;I want to book a table for four.
Leo el periódico en internet.;I read the newspaper on the internet.
Los niños juegan afuera.;The children are playing outside.
== talk
m;Perdón, ¿qué dice este letrero?;Excuse me, what does this sign say?
f;Dice que está prohibido fumar.;It says smoking is forbidden.
m;¿Y dónde está la piscina?;And where's the pool?
f;Afuera, detrás del hotel.;Outside, behind the hotel.
m;¿A qué hora cierra?;What time does it close?
f;A las seis. Hay que llevar toalla.;At six. You have to bring a towel.
== talk2
f;¡Bienvenido! ¿Cuántas personas?;Welcome! How many people?
m;Dos. Adentro, por favor. Hace frío afuera.;Two. Inside, please. It's cold outside.
f;¿Es su primera vez aquí?;Is this your first time here?
m;Sí. ¿Hay que reservar?;Yes. Do you have to book?
f;Hoy no. ¿Quiere algo de beber?;Not today. Would you like something to drink?
m;Sí, un té caliente.;Yes, a hot tea.
== ask
What is forbidden?|Smoking|Swimming|Animals
Where does the man want to sit?|Inside|Outside|By the pool
== more
Hay una carta para ti al lado del periódico.;There's a letter for you next to the newspaper.
Escucho la radio en el carro.;I listen to the radio in the car.
El sofá gris es muy viejo.;The gray sofa is very old.
¿Se puede nadar en este río?;Can you swim in this river?
La entrada del metro está en la esquina.;The subway entrance is on the corner.
Hay una revista en el sofá.;There's a magazine on the sofa.
No hay internet adentro, solo afuera.;There's no internet inside, only outside.
Prohibido correr al lado de la piscina.;No running beside the pool.
El letrero dice: «Cuidado con el perro».;The sign says, "Beware of the dog."
Mi abuelo todavía escribe cartas.;My grandpa still writes letters.
Voy al trabajo en metro y leo una revista.;I take the subway to work and read a magazine.
El elevador está al lado de la entrada.;The elevator is next to the entrance.
Bienvenida a mi casa, Elena.;Welcome to my house, Elena.
La radio y el periódico dicen lo mismo.;The radio and the newspaper say the same thing.
Tengo un pantalón gris y dos camisas grises.;I have gray pants and two gray shirts.
Mi hermano fuma, pero siempre afuera.;My brother smokes, but always outside.
Hay que reservar los boletos por internet.;You have to book the tickets on the internet.
Los animales duermen adentro cuando llueve.;The animals sleep inside when it rains.`);

  theme("school1", "Me and my class", "🎒", `
== can
I can follow a class in Spanish, talk about jobs and sports, and say what I prefer.
== note
A teacher is maestro for small children and profesor from high school on. Many students simply say "profe".
Tests are el examen; "¿Cómo te fue?" asks how it went.
== words
el profesor;teacher (high school, college);👨‍🏫;+ profesora, profesores, profesoras
el cuaderno;notebook;📓
el lápiz;pencil;✏️;+ lápices
la pluma;pen;🖊️
el papel;paper;📄;+ papeles
el diccionario;dictionary;📕
el examen;test / exam;📝
la respuesta;answer;💡
repetir;repeat;🔁;v:i
preguntar;ask;🙋;v
oír;hear;👂;v oigo oyes oye oímos oyen
el abogado;lawyer;⚖️;+ abogada
el secretario;secretary;🗂️;+ secretaria
la empresa;company;🏢
la fábrica;factory;🏭
el teatro;theater;🎭
el deporte;sport;🏅
el tenis;tennis;🎾
el compañero;classmate / coworker;🧑‍🤝‍🧑;+ compañera
la pierna;leg;🦵
preferir;prefer;👍;v:ie
aquel;that one over there;👉;fn + aquella, aquellos, aquellas
== lines
La profesora habla despacio.;The teacher speaks slowly.
¿Puede repetir, por favor?;Could you repeat that, please?
Escribo las palabras en mi cuaderno.;I write the words in my notebook.
No oigo bien. ¿Otra vez?;I can't hear well. Once more?
¿Tienes un lápiz o una pluma?;Do you have a pencil or a pen?
La respuesta está en el diccionario.;The answer is in the dictionary.
El examen es el lunes.;The test is on Monday.
Mi compañera es de Chile.;My classmate is from Chile.
Mi mamá es abogada en una empresa.;My mom is a lawyer at a company.
Mi tío trabaja en una fábrica.;My uncle works in a factory.
Prefiero el tenis al fútbol.;I prefer tennis to soccer.
¿Ves aquella casa en la montaña?;Do you see that house over there on the mountain?
== talk
f;¿Quién es tu compañero de clase?;Who's your classmate?
m;Se llama Marco. Es italiano.;His name is Marco. He's Italian.
f;¿Trabaja o estudia?;Does he work or study?
m;Es secretario en una empresa.;He's a secretary at a company.
f;¿Y qué deporte prefiere?;And what sport does he prefer?
m;El tenis, como yo.;Tennis, like me.
== talk2
m;Profesora, tengo una pregunta.;Ma'am, I have a question.
f;Claro. ¿Qué quieres preguntar?;Of course. What do you want to ask?
m;¿El examen es en papel?;Is the test on paper?
f;Sí. Necesitas una pluma, no un lápiz.;Yes. You need a pen, not a pencil.
m;¿Y puedo mirar el diccionario?;And can I look at the dictionary?
f;No. ¡La respuesta está en tu cabeza!;No. The answer is in your head!
== ask
What sport does the classmate prefer?|Tennis|Soccer|Swimming
What do they need for the test?|A pen|A pencil|A dictionary
== more
El profesor repite la pregunta dos veces.;The teacher repeats the question twice.
Prefiero el teatro al cine.;I prefer the theater to the movies.
¿Oyes la música del teatro?;Do you hear the music from the theater?
Me duele la pierna después del tenis.;My leg hurts after tennis.
Mi deporte favorito es nadar.;My favorite sport is swimming.
El secretario escribe la fecha en el papel.;The secretary writes the date on the paper.
Mis compañeros de la fábrica son simpáticos.;My coworkers at the factory are nice.
Aquel hombre alto es el abogado de la empresa.;See that tall man? He's the company lawyer.
¿Me das un papel y un lápiz?;Could you give me a piece of paper and a pencil?
En el examen hay veinte preguntas.;There are twenty questions on the test.
Los niños preguntan todo.;Children ask about everything.
El diccionario y el cuaderno están en mi bolsa.;The dictionary and the notebook are in my bag.
Tengo las piernas cansadas.;My legs are tired.
Esa pluma es de mi compañero.;That pen is my classmate's.
¿Prefieres estudiar solo o con amigos?;Do you prefer to study alone or with friends?
La abogada tiene la respuesta.;The lawyer has the answer.
Hacemos deporte los jueves.;We do sports on Thursdays.
Las empresas grandes tienen fábricas en el norte.;Big companies have factories in the north.`);
})(typeof window !== "undefined" ? window : globalThis);
