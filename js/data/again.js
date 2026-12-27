/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* More sentences for words that came up only once or twice, like extra.js in the template: "= theme", then  Spanish ; English. Each one
 * brings back two or more words from earlier sections. node tests/seriestest.js 1 lists the words that still need some.
 * NEEDS A NATIVE SPEAKER'S CHECK. */
(function (g) {
  "use strict";
  g.Spanish.add("again", `
un abrazo;a hug / love (end of a letter);🤗;fn + abrazo
la mitad;half;🌓;+ mitad
la imagen;picture;🖼️;+ imágenes
el barrio;neighborhood;🏘️
el abrigo;coat;🧥
la boda;wedding;💒
pintar;paint;🖌️;v
los datos;details / data;📇
especial;special;✨;+ especiales
ni;neither / nor;;fn
gratis;free (costs nothing);🆓
la salud;health;🩺
debajo de;under;⬇️
encima de;on top of;⬆️
abajo;downstairs / down;👇
el error;mistake;❗;+ errores
nos;us / ourselves;;fn
dentro de;inside / in (an hour);📥
el este~east;east;➡️
el oeste;west;⬅️
el champú;shampoo;🧴
el impermeable;raincoat;🧥;+ impermeables
nublado;cloudy;☁️;adj
la gripe;flu;🤒
el estudio;study;📚
la pareja;couple / partner;💑
el garaje;garage;🏠
el litro;liter;🥛
el gramo;gram;⚖️
la ciencia;science;🔬
la exposición;exhibition;🖼️;+ exposiciones
pasear;go for a walk;🚶;v
la joyería;jewelry store;💎
la alcaldía;city hall;🏛️
la contaminación;pollution;🏭
reciclar;recycle;♻️;v
decidir;decide;🤔;v
afeitarse;shave;🪒;v
hacia;toward;➡️;fn
contento;happy / pleased;😊;adj
suyo;his / hers / yours (polite);;+ suya, suyos, suyas
el estante;shelf;📚;+ estantes`);
  const S = g.Spanish;
  S.names("Cuba España Brasil América Ruiz Marco Uf");
  /* Forms that no rule makes. */
  S.forms("hay", "había, hubo, haber"); S.forms("te gusta", "te gustó, te gustaron, te gustaba"); S.forms("me gusta", "me gustó, me gustaron, me gustaba");
  S.forms("le gusta", "gustó, gustaron, gustaba, gustaban, le gustó, les gustó, les gusta"); S.forms("me encanta", "me encantó, me encantaría, encantó"); S.forms("me gustaría", "gustaría");
  S.forms("el tuyo", "tuya, tuyo, tuyos, tuyas, la tuya"); S.forms("guantes", "guante"); S.forms("pantalones", "pantalón"); S.forms("cuñado", "cuñada"); S.forms("gato", "gata"); S.forms("solo", "sola, solos, solas");
  S.forms("dentro de", "dentro"); S.forms("debajo de", "debajo"); S.forms("encima de", "encima"); S.forms("por favor", "favor"); S.forms("reírse", "reír, reíamos, reían, se reían, nos reíamos"); S.forms("llueve", "llover, lloviendo, llovía, llovió");
  S.forms("me queda", "quedan, le queda, le quedan, te quedan"); S.forms("probarse", "probármelas");
  S.forms("caballo", "andar a caballo");
  S.add("have", `
he;I have (done something);✅;fn + has, ha, hemos, han
sacar;get (a grade) / take out;💯;v`);
  `
= free
Mi sobrino toca la guitarra y mi nieta canta.;My nephew plays the guitar and my granddaughter sings.
El miércoles juega mi equipo a las siete y media.;My team plays on Wednesday at seven thirty.
Mi novia lee una revista en el sofá gris.;My girlfriend is reading a magazine on the gray sofa.
En junio cumplo sesenta años.;I turn sixty in June.
A mediodía jugamos al tenis con mi cuñado.;At noon we play tennis with my brother-in-law.
El hombre de la barba gris tiene setenta años.;The man with the gray beard is seventy.
Me duelen las piernas y la espalda después del partido.;My legs and my back hurt after the game.
Mi hermana mayor es delgada y muy guapa.;My older sister is thin and very pretty.
Tengo sueño. Me cepillo los dientes y me acuesto.;I'm sleepy. I'll brush my teeth and go to bed.
En total somos catorce en la clase de guitarra.;In total there are fourteen of us in the guitar class.
Mi compañero chino habla tres idiomas.;My Chinese classmate speaks three languages.
Vemos una película brasileña en el teatro.;We're watching a Brazilian movie at the theater.
= plans
En febrero viajamos al sur con mi suegra.;In February we're traveling south with my mother-in-law.
¿Mezclas la mantequilla con el azúcar? Yo hiervo el agua.;Will you mix the butter with the sugar? I'll boil the water.
Llevo dos botellas de vino y las servilletas.;I'm bringing two bottles of wine and the napkins.
La fiesta es en abril, y vienen trece personas.;The party is in April, and thirteen people are coming.
Pongo el pan en el horno a las dieciséis horas.;I'm putting the bread in the oven at sixteen hundred hours.
¿Quién fríe las papas? ¡Buen provecho a todos!;Who's frying the potatoes? Enjoy your meal, everyone!
En septiembre mi nieto empieza la escuela.;My grandson starts school in September.
Quiero preguntar algo: ¿el elevador funciona?;I want to ask something: does the elevator work?
Necesito jabón, una toalla y un reloj.;I need soap, a towel and a watch.
Mi primo colombiano vuelve en noviembre.;My Colombian cousin is coming back in November.
Quinientos pesos es bastante para la cena.;Five hundred pesos is plenty for the dinner.
El secretario tiene un cuaderno y un par de plumas.;The secretary has a notebook and a pair of pens.
Tengo dieciocho años y mi novio veintiuno.;I'm eighteen and my boyfriend is twenty-one.
Una taza de té caliente es buena para la garganta.;A cup of hot tea is good for the throat.
La camiseta gris y la bandera son para el partido.;The gray T-shirt and the flag are for the game.
Con este resfriado me duele el cuerpo y el estómago.;With this cold my body and my stomach hurt.
Un millón de personas viven en el centro del país.;A million people live in the center of the country.
Los extranjeros usan la casa de cambio del aeropuerto.;Foreigners use the currency exchange at the airport.
Mi sobrino gordo y moreno es muy alegre.;My chubby, dark-haired nephew is very cheerful.
¿Quieres otra bebida? El último jugo es el tuyo.;Do you want another drink? The last juice is yours.
Almuerzo con mi jefe todos los martes.;I have lunch with my boss every Tuesday.
De nada, mamá. Te quiero.;You're welcome, Mom. I love you.
= personality
Mi suegra es generosa y optimista, y se lleva bien con todos.;My mother-in-law is generous and optimistic, and gets along with everyone.
De tan tímido, no me contestó.;He was so shy that he didn't answer me.
El hermano trabajador ayuda a su hermano flojo.;The hardworking brother helps his lazy brother.
Es un niño educado, pero demasiado hablador.;He's a polite boy, but too talkative.
Tener buen carácter es más importante que ser guapo.;Having a good temper is more important than being good-looking.
La edad no es un problema para una persona optimista.;Age is no problem for an optimistic person.
No comparte nada con nadie. ¡Qué egoísta!;He doesn't share anything with anybody. How selfish!
Según mi hermana, no soy muy paciente.;According to my sister, I'm not very patient.
Elige bien a tus amigos.;Choose your friends well.
Aunque es callada, tiene varios amigos.;Although she's quiet, she has several friends.
No recuerdo ningún día tan largo.;I don't remember any day so long.
Es calvo, tiene bigote y las orejas pequeñas.;He's bald, with a mustache and small ears.
Mi hija tiene el pelo castaño y liso, y la boca grande.;My daughter has straight brown hair and a big mouth.
Mi hermana valiente cuida leones y monos.;My brave sister looks after lions and monkeys.
= housework
Mientras barres, yo limpio~limpiar la ducha.;While you sweep, I'll clean the shower.
Mi compañero de cuarto nunca limpia ni ordena.;My roommate never cleans or tidies up.
Limpiamos toda la casa antes de mudarnos.;We're cleaning the whole house before we move.
Pronto vamos a cambiar los muebles de la sala.;Soon we're going to change the furniture in the living room.
Me duelen los dedos de tanto limpiar.;My fingers hurt from so much cleaning.
Hay un espejo roto debajo de la escalera.;There's a broken mirror under the stairs.
La lavadora está abajo, dentro del baño.;The washing machine is downstairs, in the bathroom.
Quizás el ruido viene del techo.;Maybe the noise is coming from the roof.
= food2
Quisiera ceviche, arroz y mariscos asados.;I'd like ceviche, rice and grilled seafood.
El tamal es salado, y la mermelada es dulce.;The tamale is salty, and the jam is sweet.
Me duele el cuello y no puedo cocinar. ¿Pedimos tacos con salsa?;My neck hurts and I can't cook. Shall we order tacos with sauce?
Sirven uvas y fresas de postre.;They serve grapes and strawberries for dessert.
Corta la lechuga y sirve el pollo asado.;Cut the lettuce and serve the roast chicken.
La mitad de los clientes pide mariscos.;Half of the customers order seafood.
Mi orden no lleva cebolla, por favor.;No onion in my order, please.
Me llevo la mitad del pastel y dos latas de atún.;I'll take half the cake and two cans of tuna.
Los niños eligen helado con sabor a fresa.;The children choose strawberry ice cream.
La segunda orden de tacos es gratis.;The second order of tacos is free.
Este café es tan amargo como una medicina.;This coffee is as bitter as medicine.
= jobs
El ingeniero firmó su contrato y va a cambiar de puesto.;The engineer signed his contract and is changing jobs.
El vendedor sonríe a cada cliente.;The salesman smiles at every customer.
Mi prima está desempleada y busca trabajo de vendedora.;My cousin is unemployed and looking for a job as a saleswoman.
Con este horario almuerzo a las cuatro.;With this schedule I have lunch at four.
¿A qué se dedica tu papá? Es ingeniero.;What does your dad do? He's an engineer.
El puesto está listo, solo faltan sus datos.;The position is ready, we just need your details.
Busco trabajo y tengo dos entrevistas esta semana.;I'm looking for work and I have two interviews this week.
Mi cuñada se dedica a pintar casas.;My sister-in-law paints houses for a living.
El conductor del camión duerme en la carretera.;The truck driver sleeps on the road.
Escriba sus datos en esta hoja, por favor.;Write your details on this sheet, please.
Es un sueldo normal para un empleado sin experiencia.;It's a normal salary for an employee without experience.
Mis errores en la entrevista fueron tres.;I made three mistakes in the interview.
= now2
Por fin llegó la primavera, mi época favorita.;Spring is here at last, my favorite time.
Normalmente contesta enseguida.;Normally he answers right away.
En el futuro los coches van a ser diferentes.;In the future cars are going to be different.
Los errores son frecuentes al principio.;Mistakes are frequent at first.
Terminamos rápidamente y salimos enseguida.;We finished quickly and left right away.
Dentro de un siglo nadie va a recordar esto.;A century from now nobody will remember this.
Doble a la derecha y pare enfrente del hospital.;Turn right and stop in front of the hospital.
Vuelvo dentro de una hora.;I'll be back in an hour.
Dejé de comer carne el siglo pasado.;I stopped eating meat last century.
Hable rápidamente, acaba de sonar mi otro teléfono.;Speak quickly, my other phone has just rung.
La cita con la peluquera es en este momento.;The appointment with the hairdresser is right now.
Llegamos en la madrugada y bajamos las maletas.;We arrived before dawn and took the suitcases down.
Baja la escalera y espérame abajo.;Go down the stairs and wait for me at the bottom.
= describe3
El río es ancho aquí y estrecho en el pueblo.;The river is wide here and narrow in the village.
El asiento de madera es incómodo, pero el sofá es cómodo.;The wooden seat is uncomfortable, but the sofa is comfortable.
¿Es posible vivir sin plástico? Quizás es imposible.;Is it possible to live without plastic? Maybe it's impossible.
El metro moderno es menos ruidoso.;The modern subway is less noisy.
Tu maleta está llena y muy pesada.;Your suitcase is full and very heavy.
El abrigo es demasiado estrecho para mí.;The coat is too tight for me.
Este pan está muy duro.;This bread is very hard.
Los asientos eran duros e incómodos.;The seats were hard and uncomfortable.
El autobús venía lleno y yo llevaba una caja pesada.;The bus came full, and I was carrying a heavy box.
Tuve un sueño muy extraño: soñé con un oso redondo.;I had a very strange dream: I dreamed about a round bear.
Mi barrio es antiguo, y el tuyo es diferente.;My neighborhood is old, and yours is different.
Es un abrigo suave y ligero, muy especial.;It's a soft, light coat, very special.
El bosque es más oscuro que el camino.;The forest is darker than the path.
La caja vacía está encima del mueble cuadrado.;The empty box is on top of the square piece of furniture.
= feel2
Estoy muy contenta con mi trabajo nuevo.;I'm very happy with my new job.
Mi jefe no está contento con el retraso.;My boss isn't happy about the delay.
El amor y la tristeza son sentimientos difíciles.;Love and sadness are difficult feelings.
Mi papá está orgulloso y emocionado.;My dad is proud and excited.
No sientas vergüenza por un error.;Don't be ashamed of a mistake.
A nadie le interesa mi idea, ni a mi perro.;Nobody is interested in my idea, not even my dog.
¿Vienes mañana? ¡Ojalá! Te extraño~extrañar.;Are you coming tomorrow? I hope so! I miss you.
Estoy sorprendido: no hay ninguna razón para eso.;I'm surprised: there's no reason for that.
Extraño~extrañar a mis amigos del barrio.;I miss my friends from the neighborhood.
¿Me extrañaste durante el viaje?;Did you miss me during the trip?
Siento mucha alegría cuando te veo.;I feel great joy when I see you.
Mi hijo odia las verduras, y yo odiaba la leche.;My son hates vegetables, and I used to hate milk.
Estaba emocionada y un poco sorprendida.;She was excited and a little surprised.
Se preocupa por la salud de su mamá.;He worries about his mom's health.
¡Ojalá tengas suerte en la entrevista!;I hope you're lucky in the interview!
= help2
La ambulancia llegó rápidamente al accidente.;The ambulance got to the accident quickly.
De acuerdo. ¿Es necesario firmar otro formulario?;All right. Is it necessary to sign another form?
Me robaron en la calle, y nadie me ayudó. ¡Qué emergencia!;I was robbed in the street, and nobody helped me. What an emergency!
La dentista me recomendó un jarabe para la garganta.;The dentist recommended a syrup for my throat.
Mi salud es buena, pero tengo gripe cada invierno.;My health is good, but I get the flu every winter.
¿Me da un consejo? Busco la mejor manera de aprender.;Could you give me some advice? I'm looking for the best way to learn.
No perdió sangre, y la herida ya está limpia.;He didn't lose any blood, and the cut is clean now.
Con la receta~medical, el jarabe es gratis.;With the prescription, the syrup is free.
Pide permiso antes de usar mis cosas.;Ask permission before you use my things.
Es una oportunidad especial. ¿Qué te recomiendan tus amigos?;It's a special opportunity. What do your friends recommend?
Gracias por el consejo. Es necesario hablar con ella.;Thanks for the advice. It's necessary to talk to her.
Pedí permiso para salir temprano.;I asked permission to leave early.
En una emergencia, llame a los bomberos.;In an emergency, call the firefighters.
La herida es pequeña, pero hay mucha sangre.;The cut is small, but there's a lot of blood.
Tengo gripe, tos y dolor de garganta.;I have the flu, a cough and a sore throat.
¿Hay alguna razón para no firmar?;Is there any reason not to sign?
Fue la mejor oportunidad de mi vida.;It was the best opportunity of my life.
¿Me devuelves el paraguas que te presté?;Will you give me back the umbrella I lent you?
= speak3
¿Aló? ¿De parte de quién? Un momento, por favor.;Hello? Who's calling? One moment, please.
Recibí una llamada de un programa de radio.;I got a call from a radio show.
El anuncio está en la página dos.;The ad is on page two.
Fíjate, ya no tengo ese canal en mi televisión.;Look, I don't have that channel on my TV anymore.
Envíame la imagen por mensaje, no por las redes sociales.;Send me the picture by message, not on social media.
Eso no tiene nada que ver. Además de caro, es feo.;That has nothing to do with it. Besides being expensive, it's ugly.
¿Qué significa este anuncio? No sé, pregúntale a alguien.;What does this ad mean? I don't know, ask someone.
Un señor llamó. No sé de parte de quién.;A man called. I don't know who he was.
Oye, fíjate en esa imagen: ¡es mi barrio!;Hey, look at that picture: it's my neighborhood!
Este sitio tiene fotos especiales de la boda.;This site has special photos of the wedding.
Además de cantar, pinta y escribe cuentos.;Besides singing, she paints and writes stories.
Mi dolor de cabeza tiene que ver con el estrés.;My headache has to do with stress.
Vi la noticia en las redes sociales.;I saw the news on social media.
De repente recordé mi contraseña.;Suddenly I remembered my password.
= move3
Un litro de leche y doscientos gramos de queso.;A liter of milk and two hundred grams of cheese.
Reciclo las botellas y guardo las latas en el garaje.;I recycle the bottles and keep the cans in the garage.
Faltan cien gramos de azúcar y medio litro de agua.;We're a hundred grams of sugar and half a liter of water short.
Conté los pedazos: faltan dos.;I counted the pieces: two are missing.
Mi abuela sembró flores debajo de la ventana.;My grandma planted flowers under the window.
Está nublado. ¿Dónde guardaste mi impermeable?;It's cloudy. Where did you put my raincoat?
El sol sale por el este~east y se esconde por el oeste.;The sun rises in the east and hides in the west.
Quité el espejo y colgué una imagen del lago.;I took down the mirror and hung up a picture of the lake.
Enciende la luz. Apagaste la lámpara y no veo.;Turn on the light. You turned off the lamp and I can't see.
= thing3
En la joyería hay anillos de oro en el estante.;At the jewelry store there are gold rings on the shelf.
Ese paraguas es suyo, señora.;That umbrella is yours, ma'am.
Los libros de ciencia están en el tercer estante.;The science books are on the third shelf.
La joyería y la carnicería están en la misma calle.;The jewelry store and the butcher's are on the same street.
Guardo los calcetines y la corbata en el estante.;I keep the socks and the tie on the shelf.
No es mía. Creo que la moto del garaje es suya.;It isn't mine. I think the motorcycle in the garage is his.
La lana no es buena para mi piel.;Wool isn't good for my skin.
Lleva aretes de plata y un collar de madera.;She's wearing silver earrings and a wooden necklace.
Me llevo el cinturón. ¿Hay algún descuento?;I'll take the belt. Is there any discount?
Me duele la rodilla y el cuello, pero voy a la zapatería.;My knee and my neck hurt, but I'm going to the shoe store.
Lleva un traje~suit gris y un collar para la boda.;She's wearing a gray suit and a necklace for the wedding.
¿Me pruebo el abrigo o los guantes primero?;Shall I try on the coat or the gloves first?
La cajera olvidó darme el recibo.;The cashier forgot to give me the receipt.
Este cinturón no cuesta ni la mitad.;This belt doesn't cost even half.
Se quema la piel sin sombrero.;Your skin burns without a hat.
= trip2
Hay mucha contaminación en la ciudad. Tenemos que reciclar más.;There's a lot of pollution in the city. We have to recycle more.
La alcaldía recicla el papel y el plástico.;City hall recycles paper and plastic.
Caminen hacia el norte y pregunten en la alcaldía.;Walk north and ask at city hall.
La contaminación es mala para la salud y para la tierra.;Pollution is bad for your health and for the earth.
Está nublado: lleva el impermeable y las botas.;It's cloudy: bring your raincoat and boots.
El hotel está en el este~east de la isla, y la playa en el oeste.;The hotel is in the east of the island, and the beach in the west.
El champú está dentro de la maleta, debajo de la toalla.;The shampoo is in the suitcase, under the towel.
Baja la temperatura: diez grados y está nublado.;The temperature is dropping: ten degrees and cloudy.
Por eso siempre viajo con impermeable y paraguas.;That's why I always travel with a raincoat and an umbrella.
Es un lugar seguro, pero cuida tu cámara.;It's a safe place, but look after your camera.
El guía bajó primero y nosotros después.;The guide went down first, and we went after.
La entrada al museo es gratis para los niños.;Entry to the museum is free for children.
Nos perdimos dos veces en el desierto.;We got lost twice in the desert.
No te pierdas la vista desde el volcán.;Don't miss the view from the volcano.
Necesito champú, jabón y una toalla para acampar.;I need shampoo, soap and a towel for camping.
El guía nos explicó la historia del bosque.;The guide explained the history of the forest to us.
Hay que mostrar el documento y los datos del vuelo.;You have to show your ID and the flight details.
Le escribo a mi mamá: «Todo bien. Un abrazo».;I'm writing to my mom, "All's well. Love."
La aduana está abajo, al lado de la llegada.;Customs is downstairs, next to arrivals.
= past2
Saqué buena nota y mis papás están contentos.;I got a good grade and my parents are happy.
La pareja decidió casarse en la alcaldía.;The couple decided to get married at city hall.
Paseamos hacia el río todas las tardes.;We go for a walk toward the river every afternoon.
La exposición de ciencia fue muy interesante.;The science exhibition was very interesting.
Mi papá se afeita antes de desayunar.;My dad shaves before breakfast.
Decidí afeitarme la barba.;I decided to shave off my beard.
Mi pareja y yo paseamos por el barrio.;My partner and I go for a walk around the neighborhood.
Decidimos ir a la exposición el domingo.;We decided to go to the exhibition on Sunday.
Una vez, mi hijo comió todo el pastel antes de la fiesta.;Once, my son ate the whole cake before the party.
Se conocieron en la boda de un amigo, en primavera.;They met at a friend's wedding, in the spring.
Un abrazo y hasta pronto, escribió al final de la carta.;Love, and see you soon, she wrote at the end of the letter.
Los estudios eran importantes para mi abuelo.;Education was important to my grandpa.
Nosotros almorzamos y luego celebramos en el barrio.;We had lunch and then celebrated in the neighborhood.
Mi amiga del pelo rizado es actriz de teatro.;My curly-haired friend is a theater actress.
Una vez conocí a una actriz en el elevador.;Once I met an actress in the elevator.
Al final, la actriz y el bombero se casaron.;In the end, the actress and the firefighter got married.
De niño~child, tenía miedo de la tormenta.;As a child, I was afraid of the storm.
De niña~child, mi mamá vivía en el oeste del país.;As a child, my mom lived in the west of the country.
Mis estudios duraron cinco años.;My studies lasted five years.
Dejó de llover al final del partido de básquetbol.;It stopped raining at the end of the basketball game.
La boda fue en un barco, y bailamos hasta la madrugada.;The wedding was on a boat, and we danced until the small hours.
Al principio odiaba el gimnasio, pero ahora me gusta.;At first I hated the gym, but now I like it.
Un pedazo de papel cambió su vida.;A piece of paper changed his life.
= animals2
Mi mascota es una gallina, y duerme en el clóset.;My pet is a hen, and she sleeps in the closet.
El caballo y la vaca están debajo del árbol.;The horse and the cow are under the tree.
En la selva hay mariposas de todos los colores.;In the jungle there are butterflies of every color.
La abeja está sobre la flor.;The bee is on the flower.
El conejo tiene tierra en la nariz.;The rabbit has soil on its nose.
= transport
Para manejar una moto hay que tener licencia y casco.;To drive a motorcycle you need a license and a helmet.
El conductor paró en el centro comercial.;The driver stopped at the mall.
Cruce la calle y doble a la derecha.;Cross the street and turn right.
Doblamos en el semáforo y seguimos derecho.;We turn at the traffic light and go straight on.
Bajamos del camión y cruzamos el río.;We got off the truck and crossed the river.
Hay un descuento en cascos y guantes de moto.;There's a discount on motorcycle helmets and gloves.
= doing
Intenta sonreír en la foto.;Try to smile in the photo.
Mi maestra me enseñó a compartir.;My teacher taught me to share.
Recoge los globos y prepara la mesa.;Pick up the balloons and set the table.
Párate, por favor. Este asiento es para la señora.;Stand up, please. This seat is for the lady.
Anoche soñé con un caballo que volaba.;Last night I dreamed about a horse that was flying.
Mi sueño es enseñar y compartir lo que sé.;My dream is to teach and to share what I know.`.trim().split(/^= /m).filter(Boolean).forEach((b) => {
    const [id, ...rest] = b.trim().split("\n"), t = g.THEMES.find((x) => x.id === id);
    t.extra = [...(t.extra || []), ...rest.map((l) => { const [es, en] = l.split(";"); return { es, en }; })];
  });
  /* All of these are practiced in the lessons. Only two in five also come back later on the memory schedule (js/path.js), so that the
   * daily review stays as short as in the template and is mostly about words. */
  for (const t of g.THEMES) (t.extra || []).forEach((l, i) => { l.light = i % 5 > 1; });
})(typeof window !== "undefined" ? window : globalThis);
