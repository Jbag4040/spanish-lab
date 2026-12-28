/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The grammar of American English for people who speak Spanish, explained in Spanish, A1 to B2. Every lesson starts from what a Spanish
 * speaker is likely to get wrong. Written like js/data/grammar2.js, with the English first:  = id | title | icon,  * note,  English;Spanish
 * NEEDS A NATIVE SPEAKER'S CHECK. */
(function (g) {
  "use strict";
  const TEXT = `
= s-be | I am, you are, she is | 🙋
* Ser y estar son un solo verbo: to be. I'm Ana, «soy Ana»; I'm tired, «estoy cansado».
* El sujeto nunca se quita: «es caro» es it's expensive. «Is expensive» suena incompleto.
* La edad, el hambre, el frío y el sueño también van con to be: I'm twenty, I'm hungry, I'm cold.
* Para negar, not va detrás: I'm not, she isn't, they aren't.
I'm from Colombia.;Soy de Colombia.
She's a nurse, and he's a cook.;Ella es enfermera y él es cocinero.
It's a small town.;Es un pueblo pequeño.
We're ready.;Estamos listos.
They aren't at home.;No están en casa.
My son is ten.;Mi hijo tiene diez años.
Are you hungry or thirsty?;¿Tienes hambre o sed?
The menu isn't in English.;El menú no está en inglés.
= s-articles | A, an, the | 🅰
* The sirve para el, la, los y las. No cambia nunca.
* An va antes de un sonido de vocal: an egg, an hour (la h no suena), pero a university (suena «iu»).
* Con un trabajo se pone a: I'm a teacher. En español decimos solo «soy maestro».
* Para hablar de algo en general no se pone the: «me gusta la música» es I like music.
I'm a teacher.;Soy maestro.
I eat an egg and an apple.;Como un huevo y una manzana.
The keys are on the table.;Las llaves están en la mesa.
I like music.;Me gusta la música.
Life is short.;La vida es corta.
She works in an office.;Trabaja en una oficina.
It takes an hour.;Tarda una hora.
Dogs are friendly.;Los perros son amistosos.
= s-plural | One dog, two dogs | 🔢
* El plural se hace con -s, y con -es después de s, x, ch y sh: buses, boxes, watches.
* La -s final se tiene que oír. Después de un sonido suave zumba, como en dogs; después de p, t o k, no: cats.
* Algunos cambian por dentro: man, men; woman, women; child, children; foot, feet.
* Los adjetivos no tienen plural: two red cars, nunca «reds».
I have two dogs.;Tengo dos perros.
There are three women in the office.;Hay tres mujeres en la oficina.
Her feet are cold.;Tiene los pies fríos.
The children are asleep.;Los niños están dormidos.
I need two boxes.;Necesito dos cajas.
Those people are my grandparents.;Esas personas son mis abuelos.
The knives are in the kitchen.;Los cuchillos están en la cocina.
She has two red bags.;Tiene dos bolsas rojas.
= s-like | I like coffee | ❤
* En español el café «te gusta» a ti. En inglés tú haces la acción: I like coffee.
* Si gusta una actividad, el verbo lleva -ing: I like dancing.
* Would like es «quisiera», la forma amable de pedir: I'd like some water, please.
* No contestes «me too no». A algo negativo se contesta me neither.
I like the beach.;Me gusta la playa.
She likes chocolate.;A ella le gusta el chocolate.
We like dancing.;Nos gusta bailar.
I don't like onions.;No me gustan las cebollas.
Do you like your job?;¿Te gusta tu trabajo?
I'd like a glass of water, please.;Quisiera un vaso de agua, por favor.
They like living here.;Les gusta vivir aquí.
Would you like more bread?;¿Quiere más pan?
= s-have | I have, she has | 🤲
* Tener es have, y con he, she e it es has. Olvidar has es muy común: she has a car.
* Lo que sientes no se «tiene»: I'm hungry, I'm hot, I'm afraid.
* Tener que es have to: I have to work.
* Las comidas y la ducha también usan have o take: have lunch, take a shower.
I have two sisters.;Tengo dos hermanas.
She has a new car.;Ella tiene un carro nuevo.
He has to work today.;Tiene que trabajar hoy.
I don't have time.;No tengo tiempo.
Do you have a pen?;¿Tienes un bolígrafo?
We have lunch at one.;Almorzamos a la una.
My house has a small yard.;Mi casa tiene un jardín pequeño.
She doesn't have a car.;Ella no tiene carro.
= s-question | Do you…? Does she…? | ❓
* En español basta el tono. El inglés necesita un ayudante al principio: do, o does con he, she e it.
* Does se lleva la -s, y el verbo se queda sin ella: Does she work?, no «does she works».
* Con to be no hace falta ayudante: se dan la vuelta las palabras. Is she here?
* La palabra de pregunta va primero de todo: Where do you live?
Do you work on Sundays?;¿Trabajas los domingos?
Where do your parents live?;¿Dónde viven tus papás?
Does she work here?;¿Ella trabaja aquí?
What does he want?;¿Qué quiere?
Is the bank open?;¿Está abierto el banco?
How do you get to work?;¿Cómo vas al trabajo?
What time does the store open?;¿A qué hora abre la tienda?
Why are they late?;¿Por qué llegan tarde?
= s-present | She works, he goes | 🔁
* El verbo casi no cambia: I work, you work, we work, they work. Solo he, she e it llevan -s: she works.
* Es la letra más olvidada del inglés. En los exámenes la miran siempre.
* Goes, does, watches y studies cambian un poco al escribirse.
* Always, often y never van delante del verbo, pero detrás de to be: I never drive, she's always late.
I live in Texas.;Vivo en Texas.
My brother works at night.;Mi hermano trabaja de noche.
She goes to school by bus.;Va a la escuela en autobús.
We often eat together.;Muchas veces comemos juntos.
He never drinks coffee.;Nunca toma café.
My mom watches TV after dinner.;Mi mamá ve la tele después de cenar.
She's always on time.;Siempre llega a tiempo.
The bus leaves at six.;El autobús sale a las seis.
= s-not | I don't, she doesn't | 🚫
* Para negar se necesita don't, o doesn't con he, she e it. «I no understand» se entiende, pero suena a error.
* Con doesn't, el verbo pierde la -s: she doesn't work.
* Dos negaciones no se suman como en español: «no quiero nada» es I don't want anything, o I want nothing.
I don't know the address.;No sé la dirección.
She doesn't eat meat.;Ella no come carne.
We don't want anything.;No queremos nada.
He doesn't know anyone here.;No conoce a nadie aquí.
I don't drink milk either.;Yo tampoco tomo leche.
It doesn't work.;No funciona.
They don't live here anymore.;Ya no viven aquí.
Nobody knows the answer.;Nadie sabe la respuesta.
= s-mine | Ana's car, his car, her car | 🔑
* Para decir de quién es algo, primero va el dueño: Ana's car. «The car of Ana» suena raro.
* «Su» se divide según el dueño: his, de él; her, de ella; your, de usted; their, de ellos; its, de una cosa.
* No importa el género de la cosa: her brother es el hermano de ella.
* Mine, yours, his, hers y ours van solos: It's mine.
This is Ana's car.;Este es el carro de Ana.
Her brother is a lawyer.;El hermano de ella es abogado.
His sister lives with their parents.;La hermana de él vive con sus papás.
Our house is on the left.;Nuestra casa está a la izquierda.
Is this bag yours?;¿Esta bolsa es suya?
No, it's hers.;No, es de ella.
The city and its parks are beautiful.;La ciudad y sus parques son hermosos.
Whose bicycle is this?;¿De quién es esta bicicleta?
= s-adj | A red car | 🎨
* El adjetivo va delante: a red car, a big house. Y no cambia ni en género ni en número.
* Si hay varios, va primero la opinión, luego el tamaño y luego el color: a nice little white house.
* Very va con el adjetivo; a lot, con el verbo: very happy, pero I like it a lot.
I want a red car.;Quiero un carro rojo.
She has long brown hair.;Tiene el pelo largo y castaño.
They live in a nice little house.;Viven en una casita bonita.
It's a very difficult question.;Es una pregunta muy difícil.
We need warm clothes.;Necesitamos ropa abrigada.
He's a kind old man.;Es un viejito amable.
I like this song a lot.;Me gusta mucho esta canción.
It was a wonderful meal.;Fue una comida maravillosa.
= s-ing | I'm working now | ⏳
* Lo que pasa en este momento lleva am, is o are y el verbo con -ing: I'm cooking.
* En español «trabajo» sirve para ahora y para siempre. En inglés no: I work es costumbre; I'm working, ahora.
* Want, need, know, like y understand casi nunca llevan -ing.
* También sirve para un plan ya decidido: We're leaving tomorrow.
I'm cooking dinner.;Estoy cocinando la cena.
What are you doing?;¿Qué haces?
She's sleeping.;Está durmiendo.
It isn't raining now.;Ahora no está lloviendo.
They're waiting outside.;Están esperando afuera.
I usually drive, but today I'm walking.;Casi siempre manejo, pero hoy voy a pie.
We're leaving tomorrow.;Nos vamos mañana.
Who is he talking to?;¿Con quién está hablando?
= s-in-on-at | In, on, at | 📍
* Las tres son «en». In es dentro: in the kitchen, in Mexico. On es encima: on the table, on the wall. At es un punto: at home, at work.
* Con el tiempo pasa igual, de lo grande a lo pequeño: in May, in 2020; on Monday, on May 3; at six o'clock.
* Dos que se aprenden de memoria: in the morning, at night.
* En el carro es in the car, pero en el autobús, on the bus.
The eggs are in the refrigerator.;Los huevos están en el refrigerador.
Your phone is on the chair.;Tu teléfono está en la silla.
I'm at the bus stop.;Estoy en la parada.
My birthday is in May.;Mi cumpleaños es en mayo.
The class is on Wednesday at six o'clock.;La clase es el miércoles a las seis en punto.
I work in the morning and study at night.;Trabajo en la mañana y estudio en la noche.
She's on the bus.;Está en el autobús.
We stay at home on Sundays.;Los domingos nos quedamos en casa.
= s-past | I worked, I lived | ⏪
* Una sola forma para todos: I worked, she worked, they worked. Se añade -ed.
* La -ed casi nunca es una sílaba más: worked suena «werkt», y lived, «livd». Solo después de t o d se oye: wanted, needed.
* To be tiene dos: was para I, he, she e it; were para los demás.
* Para el pasado de hay: there was, there were.
I worked until eight.;Trabajé hasta las ocho.
She lived in Chicago for a year.;Vivió un año en Chicago.
We wanted to help.;Queríamos ayudar.
They called me yesterday.;Me llamaron ayer.
I was tired.;Estaba cansado.
The stores were closed.;Las tiendas estaban cerradas.
He studied English at school.;Estudió inglés en la escuela.
There was a problem with the bill.;Hubo un problema con la cuenta.
= s-going | I'm going to… | 🔮
* «Voy a comer» se dice igual en inglés: I'm going to eat. Al hablar suena gonna.
* No olvides to be: «I going to eat» está incompleto.
* Si ya estás yendo a un lugar, no repitas: I'm going to the store.
I'm going to call my mother.;Voy a llamar a mi mamá.
It's going to rain.;Va a llover.
What are you going to do tonight?;¿Qué vas a hacer esta noche?
We aren't going to buy it.;No vamos a comprarlo.
Is she going to come?;¿Ella va a venir?
They're going to have a baby.;Van a tener un bebé.
I'm going to the bank.;Voy al banco.
You're going to like it.;Te va a gustar.
= s-can | I can, I can't | 💪
* Can es igual para todos: I can, she can. Nunca lleva -s ni to: she can swim, no «she can to swim».
* Can suena casi «kan» muy rápido, y can't, fuerte y claro. El tono dice cuál es.
* Para una pregunta se da la vuelta: Can you help me?
* «Sé nadar» también es can: I can swim.
I can swim.;Sé nadar.
She can speak three languages.;Ella habla tres idiomas.
I can't find my keys.;No encuentro mis llaves.
Can you help me?;¿Me puede ayudar?
Can I use your phone?;¿Puedo usar tu teléfono?
You can't park here.;No se puede estacionar aquí.
We can go together.;Podemos ir juntos.
He can't come on Friday.;No puede venir el viernes.
= s-there | There is, there are | 🏘
* Hay son dos en inglés: there is para una cosa, there are para varias.
* No es lo mismo que it is. There's a bank here, «aquí hay un banco»; it's a bank, «es un banco».
* Para preguntar se da la vuelta: Is there a bank near here?
There's a pharmacy on the corner.;Hay una farmacia en la esquina.
There are two bathrooms.;Hay dos baños.
Is there a bank near here?;¿Hay un banco cerca de aquí?
There isn't any milk.;No hay leche.
Are there any questions?;¿Hay preguntas?
There are a lot of people today.;Hoy hay mucha gente.
There's a problem.;Hay un problema.
There aren't any chairs.;No hay sillas.
= s-me | I see him, he sees me | 👉
* Me, you, him, her, it, us y them van siempre detrás del verbo: I love you, I see him. «I him see» no existe.
* Me, te, le y nos no se repiten: «a Juan le di el libro» es I gave Juan the book.
* Las cosas también se dicen: Do you like it? «Do you like?» suena a medias.
I don't know him.;No lo conozco.
She calls me every day.;Me llama todos los días.
Can you help us?;¿Nos puede ayudar?
I bought it yesterday.;Lo compré ayer.
I gave her the keys.;Le di las llaves.
Tell them the truth.;Diles la verdad.
Do you like it?;¿Te gusta?
Come with me.;Ven conmigo.
= s-polite | Could you…? Let's… | 🙏
* Para mandar basta el verbo: Open the door. No lleva sujeto. Para negar: Don't open it.
* Para pedir, mejor una pregunta: Could you open the door, please?
* Let's es «vamos a»: Let's eat.
* Con desconocidos, please y thank you se dicen todo el tiempo, también al mesero.
Could you speak more slowly, please?;¿Podría hablar más despacio, por favor?
Please sit down.;Siéntese, por favor.
Don't worry.;No te preocupes.
Let's go home.;Vamos a casa.
Don't throw it away!;¡No lo tires!
Could I have the check, please?;¿Me trae la cuenta, por favor?
Turn left at the traffic light.;Doble a la izquierda en el semáforo.
Excuse me, could you repeat that?;Disculpe, ¿podría repetir eso?
= g-past2 | Went, had, saw | 🏃
* Los verbos más usados no llevan -ed: go, went; have, had; see, saw; eat, ate; buy, bought; come, came.
* Se aprenden de uno en uno, y vuelven tanto que se quedan pronto.
* Para preguntar y negar se usa did, y el verbo vuelve a su forma normal: Did you go? I didn't go. Nunca «didn't went».
I went to the dentist.;Fui al dentista.
We had a good time.;La pasamos bien.
Did you see the news?;¿Viste las noticias?
I didn't buy anything.;No compré nada.
She came home late.;Llegó tarde a casa.
What did he say?;¿Qué dijo?
They ate in the parking lot.;Comieron en el estacionamiento.
I forgot my password.;Olvidé mi contraseña.
= g-was | I was sleeping when… | 🌙
* Lo que estaba pasando: was o were y -ing. I was sleeping.
* El pasado corto entra en medio: I was sleeping when you called.
* While acompaña lo que dura, y when, lo que ocurre de golpe.
I was sleeping when you called.;Dormía cuando llamaste.
It was raining when we left.;Llovía cuando salimos.
What were you doing at midnight?;¿Qué estabas haciendo a medianoche?
While I was cooking, the lights went out.;Mientras cocinaba, se fue la luz.
They weren't listening.;No estaban escuchando.
She fell while she was running.;Se cayó mientras corría.
He was watching TV in the dark.;Estaba viendo la tele a oscuras.
I saw him when I was crossing the street.;Lo vi cuando cruzaba la calle.
= g-comp | Bigger, more expensive | ⚖
* Palabras cortas: -er y the -est. Cheap, cheaper, the cheapest. Si acaban en -y: easy, easier, the easiest.
* Palabras largas: more y the most. More expensive, the most expensive. Nunca las dos juntas: «more cheaper» no.
* «Que» es than, no that: bigger than mine.
* Good, better, the best; bad, worse, the worst. Igual de: as tall as.
My car is older than yours.;Mi carro es más viejo que el tuyo.
This hotel is more expensive.;Este hotel es más caro.
It's the best restaurant in town.;Es el mejor restaurante del pueblo.
She's as tall as her father.;Es tan alta como su papá.
Today is colder than yesterday.;Hoy hace más frío que ayer.
This is the easiest way.;Esta es la forma más fácil.
The traffic is worse on Fridays.;El tráfico está peor los viernes.
This bag is lighter and cheaper.;Esta bolsa es más ligera y más barata.
= g-much | Much, many, a few | 🥛
* Lo que se cuenta lleva many y a few: many friends, a few days. Lo que no se cuenta, much y a little: much water, a little sugar.
* A lot of sirve para todo, y es lo más común en frases afirmativas.
* No se cuentan: money, information, advice, furniture, news. «An advice» no existe: a piece of advice.
* Some va en afirmaciones y ofertas; any, en preguntas y con not.
How much sugar do you want?;¿Cuánta azúcar quieres?
How many people are coming?;¿Cuántas personas vienen?
I have a few questions.;Tengo unas preguntas.
We need a little more time.;Necesitamos un poco más de tiempo.
There isn't much furniture.;No hay muchos muebles.
She gave me a piece of advice.;Me dio un consejo.
Do you have any luggage?;¿Trae equipaje?
Would you like some soup?;¿Quieres sopa?
= g-will | I'll help you | 🚀
* Will va delante del verbo y no cambia: I will, she will. Casi siempre se oye corto: I'll, she'll. En negativo: won't.
* Se usa para lo que decides en el momento, para promesas y para lo que crees que pasará.
* Un plan ya hecho prefiere going to: I'm going to move in June.
I'll help you with the bags.;Te ayudo con las bolsas.
It'll be cold tomorrow.;Mañana hará frío.
I won't tell anyone.;No se lo diré a nadie.
They'll be here soon.;Llegarán pronto.
She'll call you on Monday.;Te llamará el lunes.
Will you marry me?;¿Te casas conmigo?
I think she'll win.;Creo que va a ganar.
Don't worry, you'll find it.;No te preocupes, lo vas a encontrar.
= g-must | Have to, should, must | 📏
* Tener que es have to: I have to go. Deberías es should: You should rest.
* Must es más fuerte y se lee sobre todo en letreros y reglas.
* Cuidado con el negativo: you don't have to es «no hace falta»; you must not, «está prohibido».
* Should y must no llevan to ni -s: she should rest.
You should see a doctor.;Deberías ver a un médico.
I have to get up at five.;Tengo que levantarme a las cinco.
You don't have to pay now.;No hace falta que pague ahora.
Passengers must show their documents.;Los pasajeros deben mostrar sus documentos.
You must not smoke here.;Está prohibido fumar aquí.
Do we have to wait?;¿Tenemos que esperar?
You shouldn't drive so fast.;No deberías manejar tan rápido.
He had to sell his bike.;Tuvo que vender su bicicleta.
= g-perfect | Have you ever…? | ✅
* Have o has y el participio: I've been, she's seen. Habla de la vida hasta hoy, sin decir cuándo.
* Si dices cuándo, vuelve el pasado simple: I went in 2019, nunca «I have gone in 2019».
* Ever es «alguna vez»; never, «nunca»; already, «ya»; yet, «todavía» al final de la frase.
Have you ever been to New York?;¿Has estado alguna vez en Nueva York?
I've never seen snow.;Nunca he visto la nieve.
She's already eaten.;Ya comió.
I haven't finished yet.;Todavía no he terminado.
We've lost the tickets.;Hemos perdido los boletos.
Has the mail arrived yet?;¿Ya llegó el correo?
They've moved to another city.;Se mudaron a otra ciudad.
He hasn't paid the rent.;No ha pagado la renta.
= g-ly | Quickly, well, hard | 🐢
* «-mente» es -ly: slow, slowly; careful, carefully; happy, happily.
* Good es adjetivo y well, adverbio: She's a good singer. She sings well.
* Hard y fast no cambian. Hardly es otra palabra: «casi no».
* El adverbio va al final, nunca entre el verbo y su objeto: I speak English well, no «I speak well English».
Please drive carefully.;Maneje con cuidado, por favor.
She speaks English very well.;Habla inglés muy bien.
He works hard.;Trabaja duro.
I hardly know him.;Casi no lo conozco.
They finished quickly.;Terminaron rápido.
You sing beautifully.;Cantas hermoso.
We can solve this easily.;Podemos resolver esto fácilmente.
He answered angrily.;Contestó enojado.
= g-toing | Want to go, enjoy going | 🪝
* Después de otro verbo, el inglés elige: to + verbo, o verbo + -ing.
* Con to: want, need, hope, decide, plan, learn, promise. I want to go.
* Con -ing: enjoy, finish, stop, avoid, keep, mind. I enjoy cooking.
* Después de in, at, of, for, without y about, siempre -ing: without paying.
* «Para» + verbo es solo to: I came to help, nunca «for help you».
I want to learn English.;Quiero aprender inglés.
She enjoys cooking for friends.;Disfruta cocinar para sus amigos.
He left without paying.;Se fue sin pagar.
I came here to work.;Vine aquí a trabajar.
Thank you for waiting.;Gracias por esperar.
We decided to stay.;Decidimos quedarnos.
Stop talking and listen.;Deja de hablar y escucha.
I'm thinking about changing jobs.;Estoy pensando en cambiar de trabajo.
= g-move | To, into, through | 🧭
* To es hacia un lugar: go to school. Pero go home y go there van sin to.
* Arrive at un lugar pequeño, arrive in una ciudad. «Arrive to» no se dice.
* Into es entrar; out of, salir; through, atravesar; across, de un lado al otro.
* Pensar en es think about; depender de, depend on; casarse con, marry, sin nada.
We arrived in Miami at noon.;Llegamos a Miami a mediodía.
She walked into the room.;Entró al cuarto.
He took his phone out of the bag.;Sacó el teléfono de la bolsa.
The train goes through the mountains.;El tren atraviesa las montañas.
I'm going home.;Me voy a casa.
It depends on the weather.;Depende del tiempo.
She married a doctor.;Se casó con un médico.
The laundromat is across from the park.;La lavandería está enfrente del parque.
= g-used | I used to… | 🕰
* Lo que antes era costumbre y ya no: I used to smoke, «antes fumaba».
* Para preguntar o negar, use pierde la d: Did you use to…?
* No lo confundas con be used to, «estar acostumbrado a», que lleva -ing: I'm used to getting up early.
I used to live in the countryside.;Antes vivía en el campo.
She used to be a professional dancer.;Antes era bailarina profesional.
We used to play here after school.;Jugábamos aquí después de la escuela.
Did you use to have long hair?;¿Antes tenías el pelo largo?
He didn't use to like fish.;Antes no le gustaba el pescado.
I'm used to getting up early.;Estoy acostumbrado a levantarme temprano.
You'll get used to the cold.;Te vas a acostumbrar al frío.
There used to be a river here.;Aquí había un río.
= g-because | So, because, although | 🔗
* So es «así que», y because, «porque». La causa pregunta con why y contesta con because.
* Although y but no van juntos en la misma frase: «aunque…, pero…» en inglés sobra uno.
* Después de when, if, before y until se usa el presente, aunque hables del futuro: I'll call you when I get home.
I was cold, so I closed the window.;Tenía frío, así que cerré la ventana.
We stayed because it was raining.;Nos quedamos porque llovía.
Although it's small, it's comfortable.;Aunque es pequeño, es cómodo.
I'll call you when I get home.;Te llamo cuando llegue a casa.
Wait here until I come back.;Espera aquí hasta que yo vuelva.
Wash your hands before you eat.;Lávate las manos antes de comer.
I'd like to go, but I can't.;Me gustaría ir, pero no puedo.
He failed the test, so he was sad.;Reprobó el examen, así que estaba triste.
= g-phrasal | Turn on, give up | 🧲
* Un verbo corto más una palabrita hacen un verbo nuevo: give, dar; give up, rendirse.
* Muchos se pueden separar, y con it o them es obligatorio: Turn it off, nunca «turn off it».
* No se traducen por partes. Apréndelos enteros, como si fueran una sola palabra.
Turn off the lights before you leave.;Apaga las luces antes de salir.
It's too loud. Turn it down!;Está muy fuerte. ¡Bájale!
Don't give up now.;No te rindas ahora.
I'm looking for my glasses.;Estoy buscando mis lentes.
We ran out of milk.;Se nos acabó la leche.
Could you pick me up at six?;¿Me puedes recoger a las seis?
She turned down the job.;Rechazó el trabajo.
He grew up in a small village.;Creció en un pueblo pequeño.
= g-for | For two years, since May | 📅
* «Vivo aquí desde hace dos años» no va en presente: I've lived here for two years.
* For lleva una cantidad: for two years. Since lleva un punto de partida: since May, since 2020.
* Si sigue pasando, también se dice con -ing: I've been waiting for an hour.
* «Hace dos años» para algo terminado es ago: I moved here two years ago.
I've lived here for ten years.;Vivo aquí desde hace diez años.
She's worked there since March.;Trabaja allí desde marzo.
How long have you been married?;¿Cuánto tiempo llevas casado?
I've been waiting for an hour.;Llevo una hora esperando.
We've known each other since childhood.;Nos conocemos desde la infancia.
It hasn't rained since June.;No llueve desde junio.
He moved here two years ago.;Se mudó aquí hace dos años.
They've been arguing all day.;Llevan todo el día discutiendo.
= g-if1 | If it rains… | 🌧
* Algo posible: if y presente, después will. If it rains, we'll stay home. Nunca «if it will rain».
* Algo que siempre pasa: presente en las dos partes. If you heat ice, it melts.
* Unless es «a menos que», y ya lleva la negación dentro.
If it rains, we'll stay home.;Si llueve, nos quedamos en casa.
If you see her, give her this.;Si la ves, dale esto.
I'll be sad if you leave.;Voy a estar triste si te vas.
We won't go unless you come too.;No iremos a menos que vengas tú también.
If you don't hurry, you'll miss the bus.;Si no te apuras, vas a perder el autobús.
What will you do if they say no?;¿Qué vas a hacer si dicen que no?
If I drink coffee at night, I can't sleep.;Si tomo café en la noche, no puedo dormir.
Call me if you need anything.;Llámame si necesitas algo.
= g-if2 | If I had the money… | 💭
* Algo imaginario de ahora: if y pasado, después would. If I had money, I would travel.
* Es el «si tuviera». El inglés usa el pasado normal, porque casi no tiene subjuntivo.
* Con to be se escribe were para todos: If I were you, «yo que tú».
* Would no va nunca en la parte de if.
If I had time, I'd learn to paint.;Si tuviera tiempo, aprendería a pintar.
If I were you, I'd say nothing.;Yo que tú no diría nada.
What would you do with a million dollars?;¿Qué harías con un millón de dólares?
She'd be happier if she lived near the sea.;Sería más feliz si viviera cerca del mar.
If we lived closer, we'd see you more.;Si viviéramos más cerca, te veríamos más.
I wouldn't sign it if I were him.;Yo no lo firmaría si fuera él.
They'd come if you invited them.;Vendrían si los invitaras.
If he knew the answer, he'd tell us.;Si supiera la respuesta, nos la diría.
= g-who | The man who, the thing that | 🧩
* Who es para personas y which para cosas; that sirve para las dos. Whose es «cuyo» y where, «donde».
* Si detrás viene otro sujeto, se puede quitar: the house (that) I want. En español nunca.
* La preposición se va al final: the man I work with, «el hombre con quien trabajo».
The woman who lives upstairs is a lawyer.;La mujer que vive arriba es abogada.
The movie we saw was boring.;La película que vimos era aburrida.
That's the man I work with.;Ese es el hombre con quien trabajo.
I need a phone that takes good photos.;Necesito un teléfono que tome buenas fotos.
Is this the street where you grew up?;¿Es esta la calle donde creciste?
I have a friend whose father is a pilot.;Tengo un amigo cuyo papá es piloto.
The people I met were very friendly.;La gente que conocí fue muy amable.
What's the name of the hotel we stayed at?;¿Cómo se llama el hotel donde nos quedamos?
= g-passive | It was built in 1920 | 🏛
* Cuando no importa quién lo hizo, el inglés usa to be y el participio: It was built in 1920.
* Es la forma normal de decir «se»: se habla español, Spanish is spoken; se vende, for sale.
* Quien lo hizo va con by: written by my uncle.
This bridge was built in 1920.;Este puente se construyó en 1920.
English is spoken all over the world.;El inglés se habla en todo el mundo.
My car was stolen last night.;Anoche me robaron el carro.
The letter was written by a child.;La carta la escribió un niño.
Breakfast is served until ten.;El desayuno se sirve hasta las diez.
The packages will be delivered tomorrow.;Los paquetes se entregarán mañana.
Nobody was hurt in the accident.;Nadie salió herido en el accidente.
Where are these shoes made?;¿Dónde se hacen estos zapatos?
= g-said | He said that… | 💬
* Say es decir algo; tell, decirle a alguien: She said no. She told me no. «She said me» no se dice.
* Al contarlo después, el verbo da un paso atrás: «I'm tired» → He said he was tired.
* Una orden se cuenta con to: She told me to wait.
* Con una pregunta no hay do: He asked me where I lived.
She said she was tired.;Dijo que estaba cansada.
He told me the store was closed.;Me dijo que la tienda estaba cerrada.
My boss told me to wait.;Mi jefe me dijo que esperara.
They asked me where I lived.;Me preguntaron dónde vivía.
I told him not to touch it.;Le dije que no lo tocara.
She asked if there was a discount.;Preguntó si había descuento.
He said he would call back.;Dijo que volvería a llamar.
What did the doctor tell you?;¿Qué te dijo el médico?
= g-tag | It's nice, isn't it? | 🎣
* «¿Verdad?» cambia según la frase: se repite el ayudante al revés. You're tired, aren't you? She works here, doesn't she?
* Frase positiva, coletilla negativa; frase negativa, coletilla positiva.
* Para «yo también» y «yo tampoco»: So do I. Neither do I. Más fácil: Me too. Me neither.
It's a nice day, isn't it?;Qué día tan bonito, ¿verdad?
You're from Peru, aren't you?;Eres de Perú, ¿verdad?
She works here, doesn't she?;Ella trabaja aquí, ¿no?
You don't smoke, do you?;Tú no fumas, ¿verdad?
They left early, didn't they?;Se fueron temprano, ¿no?
You can swim, can't you?;Sabes nadar, ¿verdad?
We haven't met before, have we?;No nos conocíamos, ¿verdad?
I don't like it, and neither does he.;A mí no me gusta, y a él tampoco.
= g-maybe | It might, it must be | 🎲
* May y might son «puede que»: It might rain. No llevan to.
* Must también sirve para adivinar: You must be tired, «debes de estar cansado».
* Can't be es lo contrario: That can't be true, «no puede ser verdad».
* Maybe es una palabra sola y va al principio: Maybe she's at home.
It might rain later.;Puede que llueva más tarde.
You must be tired after the trip.;Debes de estar cansado después del viaje.
That can't be true.;Eso no puede ser verdad.
She might be at work.;Tal vez esté en el trabajo.
He must have a lot of money.;Debe de tener mucho dinero.
I may be a little late.;Puede que llegue un poco tarde.
There might be a mistake in the bill.;Puede que haya un error en la cuenta.
Someone must know the truth.;Alguien debe de saber la verdad.
= g-makedo | Make, do, get, take | 🛠
* «Hacer» son dos: make crea algo (make dinner, make a mistake, make money); do es una tarea (do the dishes, do your homework, do a favor).
* Get es el comodín: get a job, conseguir; get home, llegar; get tired, cansarse; get an email, recibir.
* Take acompaña a photos, showers, exams, notes, a break y the bus.
I made a mistake.;Cometí un error.
Could you do me a favor?;¿Me haces un favor?
She's doing her homework.;Está haciendo la tarea.
Let's take a break.;Vamos a descansar un rato.
I got an email from the bank.;Recibí un correo del banco.
It's getting dark.;Está oscureciendo.
We took a lot of photos.;Tomamos muchas fotos.
He makes good money, but he gets home late.;Gana bien, pero llega tarde a casa.
= g-false | False friends | 🎭
* Se parecen al español y significan otra cosa. Actually es «en realidad»; library, biblioteca; parents, papá y mamá.
* Assist es ayudar; attend, asistir. Realize es darse cuenta. Success es éxito; exit, salida.
* Carpet es alfombra y folder, carpeta. Embarrassed es avergonzado; pregnant, embarazada.
* Support es apoyar, y soportar es stand: I can't stand him.
Actually, I'm from Chile.;En realidad, soy de Chile.
I borrowed this book from the library.;Saqué este libro de la biblioteca.
My parents live in Peru.;Mis papás viven en Perú.
She didn't attend the meeting.;Ella no asistió a la reunión.
I didn't realize it was so late.;No me di cuenta de que era tan tarde.
He was embarrassed by the question.;La pregunta le dio vergüenza.
I can't stand the heat.;No soporto el calor.
The movie was a great success.;La película fue un gran éxito.
= g-sothat | So that, so much, such a | 🎯
* So that es «para que»: Speak up so that everyone can hear.
* So va con un adjetivo solo: so tired. Such, si hay un sustantivo: such a long day.
* Too es «demasiado» y va con to: too young to drive. Enough va detrás: old enough to drive.
Speak louder so that everyone can hear.;Habla más fuerte para que todos oigan.
I was so tired that I fell asleep.;Estaba tan cansado que me dormí.
It was such a long day.;Fue un día larguísimo.
He's too young to drive.;Es muy joven para manejar.
She's old enough to vote.;Ya tiene edad para votar.
There was so much noise that we left.;Había tanto ruido que nos fuimos.
The box is too heavy to lift.;La caja pesa demasiado para levantarla.
We have such good neighbors!;¡Tenemos tan buenos vecinos!
= g-want | I want you to come | 🫱
* «Quiero que vengas» no lleva that: I want you to come. Persona + to + verbo.
* Igual con ask, tell, expect, allow y help: They asked us to wait.
* Make y let van sin to: She made me laugh. Let me see.
I want you to come with me.;Quiero que vengas conmigo.
She wants us to help her move.;Quiere que la ayudemos a mudarse.
They asked me to sign the document.;Me pidieron que firmara el documento.
That song makes me cry.;Esa canción me hace llorar.
Let me see your hand.;Déjame ver tu mano.
My parents don't allow us to eat in bed.;Mis papás no nos dejan comer en la cama.
What do you want me to do?;¿Qué quieres que haga?
He helped me find a roommate.;Me ayudó a encontrar compañero de casa.
= g-asking | Do you know where…? | 🗣
* Dentro de otra frase, la pregunta pierde do y vuelve al orden normal: Do you know where she lives?
* Es más amable que preguntar directo: Could you tell me what time it is?
* Si la respuesta es sí o no, se pone if: Do you know if it's open?
Do you know where she lives?;¿Sabes dónde vive?
Could you tell me what time it is?;¿Me puede decir qué hora es?
I don't know what this word means.;No sé qué significa esta palabra.
Do you know if the pharmacy is open?;¿Sabe si la farmacia está abierta?
Can you tell me how much it costs?;¿Me puede decir cuánto cuesta?
I wonder why he didn't come.;Me pregunto por qué no vino.
I can't remember where I parked.;No recuerdo dónde me estacioné.
Tell me what you think.;Dime qué piensas.
= g-had | I had already left | ⏮
* Un pasado antes del pasado: had y el participio. When I arrived, the train had left.
* Es el «había salido» del español, y se usa igual.
* Con had been + -ing se dice cuánto llevaba algo: I had been waiting for an hour.
When I arrived, the train had left.;Cuando llegué, el tren ya había salido.
I had never seen so much snow.;Nunca había visto tanta nieve.
She was sad because she had lost her ring.;Estaba triste porque había perdido el anillo.
We hadn't eaten all day.;No habíamos comido en todo el día.
He had been driving for ten hours.;Llevaba diez horas manejando.
By the time we got there, they had closed.;Cuando llegamos, ya habían cerrado.
I realized I had forgotten my wallet.;Me di cuenta de que había olvidado la cartera.
Had you met before the wedding?;¿Se habían conocido antes de la boda?
= g-if3 | If I had known… | 🥀
* Lo que ya no tiene remedio: if y had + participio, después would have + participio.
* «Si hubiera sabido, habría venido»: If I had known, I would have come. En inglés, would solo en la segunda parte.
* Al hablar suena corto: I'd've come. Al escribir, completo.
If I had known, I would have come.;Si lo hubiera sabido, habría venido.
If you had called, I would have waited.;Si hubieras llamado, te habría esperado.
We wouldn't have gotten lost with a map.;Con un mapa no nos habríamos perdido.
If it hadn't rained, we would have gone to the beach.;Si no hubiera llovido, habríamos ido a la playa.
She would have passed if she had studied.;Habría aprobado si hubiera estudiado.
What would you have done?;¿Qué habrías hecho tú?
If he had been more careful, nothing would have happened.;Si hubiera tenido más cuidado, no habría pasado nada.
I could have helped you.;Yo te habría podido ayudar.
= g-wish | I wish I could | 🌠
* Ojalá para lo que no es: wish y un paso atrás en el tiempo. I wish I had a car, «ojalá tuviera carro».
* Para lamentar el pasado: I wish I had studied, «ojalá hubiera estudiado».
* Hope es para lo que todavía puede pasar: I hope you feel better.
* If only es más dramático: If only I knew!
I wish I had more time.;Ojalá tuviera más tiempo.
I wish I could stay.;Ojalá pudiera quedarme.
She wishes she had studied medicine.;Quisiera haber estudiado medicina.
I wish you were here.;Ojalá estuvieras aquí.
He wishes he hadn't said it.;Se arrepiente de haberlo dicho.
I hope you feel better soon.;Espero que te mejores pronto.
If only I had listened to you!;¡Si te hubiera hecho caso!
I wish they would turn down the music.;Ojalá bajaran la música.
= g-should | You should have told me | 🙍
* Should have + participio reprocha o lamenta: You should have told me, «me lo hubieras dicho».
* Must have adivina el pasado: They must have left. Can't have lo niega.
* Might have deja la duda: She might have forgotten.
* Suenan «shuda» y «maita». Es have, aunque muchos escriban of.
You should have told me.;Me lo hubieras dicho.
They must have left already.;Ya se deben de haber ido.
She might have forgotten.;Puede que se le haya olvidado.
I shouldn't have eaten so much.;No debí comer tanto.
He can't have done it alone.;No puede haberlo hecho solo.
Someone must have taken it by mistake.;Alguien se lo debe de haber llevado por error.
We should have left earlier.;Debimos salir más temprano.
I must have dropped my keys here.;Se me deben de haber caído aquí las llaves.
= g-done | I had my car fixed | 💇
* Si otro lo hace por ti: have o get + la cosa + participio. I had my hair cut, «me corté el pelo» en la peluquería.
* I cut my hair quiere decir que lo hiciste tú, con las tijeras.
* También para lo malo: He had his wallet stolen.
I had my hair cut yesterday.;Ayer me corté el pelo.
We're having the kitchen painted.;Nos están pintando la cocina.
She got her phone repaired.;Le repararon el teléfono.
Where did you have your photo taken?;¿Dónde te tomaron la foto?
He had his wallet stolen on the train.;Le robaron la cartera en el tren.
I need to get this translated.;Necesito que me traduzcan esto.
They had the documents checked by a lawyer.;Un abogado les revisó los documentos.
You should have your eyes tested.;Deberías hacerte un examen de la vista.
= g-despite | Despite, however, whereas | ⚖
* Although lleva una frase: although it was late. Despite e in spite of, un sustantivo o -ing: despite the rain.
* «Despite of» no existe.
* However conecta dos frases y lleva coma: It's expensive. However, it lasts longer.
* Whereas y while contrastan: He likes the city, whereas she prefers the country.
Despite the rain, we had a good time.;A pesar de la lluvia, la pasamos bien.
In spite of being tired, she kept working.;A pesar de estar cansada, siguió trabajando.
It's expensive. However, it lasts longer.;Es caro. Sin embargo, dura más.
He loves the city, whereas she prefers the countryside.;A él le encanta la ciudad, mientras que ella prefiere el campo.
Even though he apologized, she's still angry.;Aunque él se disculpó, ella sigue enojada.
Despite what they say, it's safe.;A pesar de lo que dicen, es seguro.
We lost. Nevertheless, I'm proud of the team.;Perdimos. No obstante, estoy orgulloso del equipo.
I like the job, although the pay is low.;Me gusta el trabajo, aunque pagan poco.
= g-passive2 | It is said that… | 📰
* «Se dice que» y «se cree que» son it is said that e it is believed that. Se leen en noticias y ensayos.
* También con la persona primero: He is said to be rich, «se dice que es rico».
* Con dos objetos, la persona suele ser el sujeto: I was given a prize, «me dieron un premio».
It is said that the house is haunted.;Se dice que en la casa hay fantasmas.
He is said to be very rich.;Se dice que es muy rico.
I was given a second chance.;Me dieron una segunda oportunidad.
It is believed that the fire was an accident.;Se cree que el incendio fue un accidente.
She was offered a better position.;Le ofrecieron un mejor puesto.
The results are expected next week.;Los resultados se esperan para la próxima semana.
We were told to wait outside.;Nos dijeron que esperáramos afuera.
The road is being repaired.;Están reparando la carretera.
= g-the2 | With the, without the | 🧹
* Sin the: lo general (people, love, nature), las comidas, los idiomas, los títulos con nombre: Mr. Ramos, Doctor Vega.
* Con the: lo único (the sun, the president), los ríos, los mares y los países en plural: the United States.
* Las partes del cuerpo llevan my, your, her: I washed my hands, no «the hands».
* The + adjetivo es un grupo de gente: the rich, the elderly. Va en plural.
Nature is stronger than we think.;La naturaleza es más fuerte de lo que pensamos.
Mr. Ramos had breakfast early.;El señor Ramos desayunó temprano.
She broke her leg.;Se rompió la pierna.
The elderly need more support.;Los ancianos necesitan más apoyo.
People have the right to know the truth.;La gente tiene derecho a saber la verdad.
I'm studying the history of the United States.;Estudio la historia de Estados Unidos.
Money can't buy happiness.;El dinero no compra la felicidad.
He put his hands in his pockets.;Se metió las manos en los bolsillos.
= g-front | Never have I… | 🔄
* Para dar fuerza, una negación pasa al principio, y el verbo se da la vuelta como en una pregunta: Never have I seen such a mess.
* Igual con not only, rarely, no sooner y under no circumstances.
* Es formal. Lo verás en ensayos y discursos, no en la cocina.
Never have I heard such a strange story.;Nunca he oído una historia tan extraña.
Not only did he apologize, but he also paid for it.;No solo se disculpó, sino que además lo pagó.
Under no circumstances should you open the door.;Bajo ninguna circunstancia debes abrir la puerta.
Rarely do we agree.;Pocas veces estamos de acuerdo.
Only then did I understand.;Solo entonces entendí.
No sooner had we sat down than the phone rang.;Apenas nos habíamos sentado cuando sonó el teléfono.
Little did she know that he was watching.;Ella no se imaginaba que él la miraba.
Not until midnight did they come home.;No volvieron a casa hasta la medianoche.
= g-what | What I need is… | 🔦
* Para señalar lo importante: What I need is a rest, «lo que necesito es descansar».
* It's … that hace lo mismo: It was Ana who told me, «fue Ana quien me lo dijo».
* Do da énfasis en una afirmación: I do like it, «sí que me gusta».
What I need is a rest.;Lo que necesito es un descanso.
It was Ana who told me.;Fue Ana quien me lo dijo.
I do like it!;¡Sí que me gusta!
What surprised me was the price.;Lo que me sorprendió fue el precio.
It's your attitude that annoys me.;Es tu actitud lo que me molesta.
All I want is some peace and quiet.;Lo único que quiero es un poco de paz y tranquilidad.
She did call, but nobody answered.;Sí llamó, pero nadie contestó.
It was only later that we found the note.;Solo más tarde encontramos la nota.
= g-build | Happy, unhappy, happiness | 🧱
* Muchas palabras se construyen: un-, in-, im- y dis- niegan: unfair, impossible, disagree.
* -ness y -ity hacen sustantivos: happiness, responsibility. -ful es «con» y -less, «sin»: careful, careless.
* -tion es casi siempre «-ción», y -ty, «-dad»: information, university. Ya conoces miles.
Her kindness surprised everyone.;Su amabilidad sorprendió a todos.
It's impossible to park here.;Es imposible estacionarse aquí.
They disagree about everything.;No están de acuerdo en nada.
Be careful with the glasses.;Ten cuidado con los vasos.
His silence was a sign of weakness.;Su silencio era una señal de debilidad.
It's unfair to blame the workers.;Es injusto echarles la culpa a los trabajadores.
Loneliness is a serious problem.;La soledad es un problema grave.
The solution was useless.;La solución no sirvió de nada.
= g-by-then | By then, I will have… | 🏁
* Will have + participio mira hacia atrás desde el futuro: By June I'll have finished, «para junio habré terminado».
* Will be + -ing es lo que estará pasando en un momento: This time tomorrow I'll be flying.
* By es «para, a más tardar»; until, «hasta»: Finish by Friday. Stay until Friday.
By June I'll have finished the course.;Para junio habré terminado el curso.
This time tomorrow I'll be flying.;Mañana a esta hora estaré volando.
She'll have retired by then.;Para entonces ya se habrá jubilado.
I need the report by Friday.;Necesito el informe para el viernes.
Don't call at eight. We'll be having dinner.;No llames a las ocho. Estaremos cenando.
By the end of the year, they will have saved enough.;Para fin de año habrán ahorrado bastante.
Will you be using the car tonight?;¿Vas a usar el carro esta noche?
In ten years, the world will have changed.;En diez años, el mundo habrá cambiado.
= g-essay | Writing an essay | 📝
* Un ensayo en inglés dice su opinión en el primer párrafo, da una razón por párrafo y vuelve a ella al final.
* Las frases son más cortas que en español. Si llevas tres comas, pon un punto.
* Para ordenar: First of all, In addition, On the other hand, For instance, In conclusion.
* En un texto formal no hay contracciones: do not, it is.
First of all, public transportation is cheaper.;En primer lugar, el transporte público es más barato.
In addition, it reduces pollution.;Además, reduce la contaminación.
On the other hand, it takes longer.;Por otro lado, tarda más.
For instance, many buses do not run at night.;Por ejemplo, muchos autobuses no circulan de noche.
There is no doubt that cities must change.;No hay duda de que las ciudades deben cambiar.
As a result, the majority of residents drive.;Como resultado, la mayoría de los residentes maneja.
Some people argue that cars give us freedom.;Algunos sostienen que el carro nos da libertad.
In conclusion, the advantages are greater than the disadvantages.;En conclusión, las ventajas son mayores que las desventajas.
`;
  g.GRAMMAR_EN = TEXT.trim().split(/\n?^= /m).filter(Boolean).map((p) => {
    const [head, ...rest] = p.split("\n"), [id, title, icon] = head.split("|").map((x) => x.trim());
    return { id, title, icon, notes: rest.filter((l) => l.startsWith("* ")).map((l) => l.slice(2)), sentences: rest.filter((l) => l && !l.startsWith("* ")).map((l) => { const i = l.indexOf(";"); return { en: l.slice(0, i).trim(), es: l.slice(i + 1).trim() }; }) };
  });
})(typeof window !== "undefined" ? window : globalThis);
