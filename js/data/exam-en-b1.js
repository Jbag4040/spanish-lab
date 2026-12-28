/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The practice exam of the English course, B1. Its shape follows the public description of the Cambridge B1 Preliminary exam; the texts were written
 * for Thai Lab's English course and turned to Spanish speakers here. English first, Spanish after ";;". How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest. */
(function (g) {
  "use strict";
  const own = (g.EXAM_OWN = g.EXAM_OWN || {}), en = (own.en = own.en || { sides: ["en", "es"], EXAM: {}, TRAIN: {} });
  en.EXAM.B1 = `
@ R 45
= r mc ;; Read the five short texts. What does each one say? ;; Lee los cinco textos cortos. ¿Qué dice cada uno?
~ Kai, the plumber called. He can come on Thursday morning or not until next week. You're at home on Thursday, aren't you? Let him know today, please. Mom ;; Kai: llamó el plomero. Puede venir el jueves en la mañana, o si no, hasta la próxima semana. El jueves estás en casa, ¿verdad? Avísale hoy, por favor. Mamá
? Kai's mother wants him to ;; La mamá de Kai quiere que él
* tell the plumber if Thursday is possible. ;; le diga al plomero si puede el jueves.
- repair something before Thursday. ;; repare algo antes del jueves.
- find another plumber for next week. ;; busque otro plomero para la próxima semana.
~ GYM MEMBERS: Lockers must be empty by 10 p.m. each night. Anything left inside will be kept at the front desk for one week only. ;; SOCIOS DEL GIMNASIO: los casilleros deben estar vacíos a las 10 de la noche. Lo que se quede adentro se guardará en la recepción solo una semana.
? What happens to things that people forget? ;; ¿Qué pasa con las cosas que la gente olvida?
* You have seven days to get them back. ;; Tienes siete días para recuperarlas.
- They stay in the locker for a week. ;; Se quedan una semana en el casillero.
- They're thrown away the same night. ;; Las tiran esa misma noche.
~ To: Drama club. We've sold more tickets than we expected, so Saturday's show has moved from Room 12 to the main hall. It still starts at 7. Please tell your families! ;; Para: Club de teatro. Hemos vendido más boletos de lo que esperábamos, así que la función del sábado pasa del salón 12 al salón principal. Empieza a las 7, como estaba previsto. ¡Por favor, avisen a sus familias!
? Why has the show moved? ;; ¿Por qué cambió de lugar la función?
* More people are coming than they thought. ;; Va a venir más gente de la que pensaban.
- The time of the show has changed. ;; Cambió la hora de la función.
- Room 12 is being repaired. ;; Están reparando el salón 12.
~ This cheese should be eaten within three days of opening. Take it out of the fridge an hour before you serve it for the best taste. ;; Este queso se debe comer en los tres días después de abrirlo. Para que sepa mejor, sáquelo del refrigerador una hora antes de servirlo.
? The label tells you ;; La etiqueta te dice
* when to eat the cheese and how to enjoy it most. ;; cuándo comer el queso y cómo disfrutarlo más.
- to keep the cheese out of the fridge once it is open. ;; que guardes el queso fuera del refrigerador una vez abierto.
- that the cheese is ready to eat after an hour's cooking. ;; que el queso está listo después de una hora de cocción.
~ Hi Sofia, thanks for lending me your notes. I've copied everything except page 4. Your little brother has drawn a dinosaur on it! Can we go through it together? Will ;; Hola, Sofía: gracias por prestarme tus apuntes. Copié todo menos la página 4. ¡Tu hermanito dibujó un dinosaurio encima! ¿La revisamos juntos? Will
? Why is Will writing to Sofia? ;; ¿Por qué le escribe Will a Sofía?
* He needs help with something he can't read. ;; Necesita ayuda con algo que no puede leer.
- He wants to borrow her notes again. ;; Quiere que le preste otra vez los apuntes.
- He's sorry that he drew on her notes. ;; Se arrepiente de haber dibujado en sus apuntes.

= r match ;; These five people want to take a weekend class. Choose the best class (A to H) for each person. There are three you don't need. ;; Estas cinco personas quieren tomar una clase de fin de semana. Elige la mejor clase (A a H) para cada una. Hay tres que no necesitas.
: Clay and Coffee. Make your own cups and bowls. No experience needed. Classes are small, with six people at most, on Saturday afternoons. Everything is included, and you take your work home after two weeks. ;; Barro y café. Haz tus propias tazas y tazones. No hace falta experiencia. Los grupos son pequeños, de seis personas como máximo, los sábados en la tarde. Todo está incluido, y te llevas tu trabajo a casa después de dos semanas.
: Early Birds. Walk through the national park with an expert and learn to recognize forty birds. We start at 5 a.m. on Sundays. Bring strong shoes. Children over ten are welcome with an adult. ;; Aves madrugadoras. Camina por el parque nacional con un experto y aprende a reconocer cuarenta aves. Empezamos a las 5 de la mañana los domingos. Trae zapatos resistentes. Los niños mayores de diez años son bienvenidos con un adulto.
: Phone Photographer. You don't need an expensive camera! Learn to take and edit better pictures with your phone. Four Sunday evenings online, so you can join from anywhere. ;; Fotógrafo de celular. ¡No necesitas una cámara cara! Aprende a tomar y editar mejores fotos con tu teléfono. Cuatro domingos en la noche, en línea, así que puedes participar desde cualquier lugar.
: Speak Up! Do you get nervous when you have to talk in front of people? In this one-day course for working adults you'll give three short talks and get advice after each one. ;; ¡Habla más fuerte! ¿Te pones nervioso cuando tienes que hablar delante de la gente? En este curso de un día para adultos que trabajan harás tres presentaciones cortas y recibirás consejos después de cada una.
: Market to Table. Meet our cook at the morning market, choose the food, then prepare five dishes and eat them together. Vegetarian group on Sundays. ;; Del mercado a la mesa. Encuentra a nuestra cocinera en el mercado por la mañana, elige la comida, prepara cinco platos y cómanlos juntos. Grupo vegetariano los domingos.
: Fix It Yourself. Don't throw it away! Bring a broken lamp, chair or bicycle and our team will show you how to repair it. Free, every Saturday morning. ;; Repáralo tú mismo. ¡No lo tires! Trae una lámpara, una silla o una bicicleta rota y nuestro equipo te enseñará a repararla. Gratis, todos los sábados en la mañana.
: Deep Water. Learn to dive in three weekends, first in the pool and then in the sea. You must be able to swim 200 meters. You get an international card at the end. ;; Aguas profundas. Aprende a bucear en tres fines de semana, primero en la piscina y después en el mar. Debes poder nadar 200 metros. Al final recibes una credencial internacional.
: Guitar for Groups. Already know a few songs? Play with four other people, and give a small concert in our café at the end of the month. Friday nights and Saturday nights. ;; Guitarra en grupo. ¿Ya sabes unas canciones? Toca con otras cuatro personas y den un pequeño concierto en nuestro café a fin de mes. Viernes y sábados en la noche.
? Marta has just been made a manager. She has to present her team's results every month, and it frightens her. She only has one free day. ;; A Marta la acaban de nombrar gerente. Tiene que presentar los resultados de su equipo cada mes, y le da miedo. Solo tiene un día libre.
* D
? Omar loves nature and wants to do something with his twelve-year-old daughter. They both wake up early. ;; A Omar le encanta la naturaleza y quiere hacer algo con su hija de doce años. Los dos se despiertan temprano.
* B
? Jane doesn't eat meat. She has learned to cook from videos, but now she would like to meet people and learn how to buy good vegetables. ;; Jane no come carne. Ha aprendido a cocinar con videos, pero ahora le gustaría conocer gente y aprender a comprar buenas verduras.
* E
? Pablo has little money at the moment. His bicycle hasn't worked since last month and a new one is too expensive. ;; Pablo tiene poco dinero en este momento. Su bicicleta no funciona desde el mes pasado, y una nueva es demasiado cara.
* F
? Nora often travels for work, so she can't always be in the same place. She wants the pictures from her trips to look better. ;; Nora viaja mucho por trabajo, así que no puede estar siempre en el mismo lugar. Quiere que las fotos de sus viajes salgan mejor.
* C

= r mc ;; Read the text and choose the best answer. ;; Lee el texto y elige la mejor respuesta.
# The last boat maker ;; El último constructor de barcos
| When I was twenty-six, I had a good job in an office in the city. My friends were surprised when I told them that I was going back to my grandfather's village to build wooden boats. Some of them laughed. My parents did not laugh, but they did not speak to me for a week. ;; A los veintiséis años tenía un buen trabajo en una oficina de la ciudad. Mis amigos se sorprendieron cuando les dije que volvía al pueblo de mi abuelo a construir barcos de madera. Algunos se rieron. Mis papás no se rieron, pero no me hablaron en una semana.
| My grandfather was the last boat maker in the village. Fifty years ago there were eleven. Then people started to buy plastic boats, which are cheaper and need less work. My grandfather never complained about this. "Plastic is fine," he used to say, "but nobody ever fell in love with a plastic boat." ;; Mi abuelo era el último constructor de barcos del pueblo. Hace cincuenta años había once. Después la gente empezó a comprar barcos de plástico, que son más baratos y dan menos trabajo. Mi abuelo nunca se quejó de eso. «El plástico está bien —decía—, pero nadie se ha enamorado nunca de un barco de plástico».
| The first year was terrible. I cut my hands, I cut the wood too short, and I slept badly because my back hurt. My grandfather did not say much. When I made a mistake, he just gave me another piece of wood. I thought that he was disappointed. Later he told me that he had made the same mistakes, and that nobody had told him so. ;; El primer año fue terrible. Me corté las manos, corté la madera demasiado corta y dormía mal porque me dolía la espalda. Mi abuelo no decía mucho. Cuando me equivocaba, solo me daba otro pedazo de madera. Yo pensaba que estaba decepcionado. Más tarde me contó que él había cometido los mismos errores, y que nadie se lo había dicho.
| Now I have been here for six years. My grandfather is too old to work, but he sits in the shade and watches. We sell only five or six boats a year, mostly to hotels. It is not enough, so on weekends I teach visitors to make small model boats. At first I felt ashamed of this, because it was not "real" work. Then a girl of nine wrote to me. She said that she wanted to be a boat maker too. ;; Ya llevo seis años aquí. Mi abuelo es demasiado viejo para trabajar, pero se sienta en la sombra y mira. Vendemos solo cinco o seis barcos al año, casi todos a hoteles. No es suficiente, así que los fines de semana enseño a los visitantes a hacer barquitos de modelo. Al principio me daba vergüenza, porque no era trabajo «de verdad». Entonces me escribió una niña de nueve años. Decía que ella también quería ser constructora de barcos.
| People ask me if I miss the city. I miss my friends, and I miss being able to buy a pizza at midnight. But I don't miss looking at the clock. Here I stop when the light goes. ;; La gente me pregunta si extraño la ciudad. Extraño a mis amigos, y extraño poder comprar una pizza a medianoche. Pero no extraño mirar el reloj. Aquí paro cuando se va la luz.
? How did the writer's parents feel about his plan? ;; ¿Qué pensaron del plan los papás del autor?
* They weren't happy about it. ;; No les gustó.
- They thought it was funny. ;; Les pareció gracioso.
- They had expected it. ;; Ya se lo esperaban.
- They wanted to come with him. ;; Querían irse con él.
? What did the grandfather think about plastic boats? ;; ¿Qué pensaba el abuelo de los barcos de plástico?
* They're useful, but people don't care about them in the same way. ;; Son útiles, pero la gente no los quiere de la misma manera.
- They're dangerous and shouldn't be sold. ;; Son peligrosos y no se deberían vender.
- They're harder to look after than wooden boats. ;; Son más difíciles de cuidar que los de madera.
- They were the reason he became angry with his neighbors. ;; Por ellos se enojó con sus vecinos.
? When the writer made mistakes, his grandfather ;; Cuando el autor se equivocaba, su abuelo
* let him try again without saying much. ;; lo dejaba intentar otra vez sin decir mucho.
- told him that everyone makes mistakes. ;; le decía que todos se equivocan.
- finished the work himself. ;; terminaba él mismo el trabajo.
- said that he was disappointed. ;; decía que estaba decepcionado.
? Why did the writer change his mind about teaching visitors? ;; ¿Por qué cambió de opinión el autor sobre enseñar a los visitantes?
* It made a child interested in his work. ;; Hizo que una niña se interesara por su trabajo.
- It earned more money than he had hoped. ;; Ganaba más dinero de lo que esperaba.
- The hotels asked him to do it. ;; Los hoteles se lo pidieron.
- His grandfather enjoyed it. ;; A su abuelo le gustaba.
? What would the writer say about his life now? ;; ¿Qué diría el autor de su vida de ahora?
* "I earn less and I miss some things, but my time belongs to me." ;; «Gano menos y extraño algunas cosas, pero mi tiempo es mío».
- "I should have stayed in the city with my friends." ;; «Me debí quedar en la ciudad con mis amigos».
- "Building boats has made me rich, as I always knew it would." ;; «Construir barcos me ha hecho rico, como siempre supe que pasaría».
- "I'm waiting for the right moment to find another job." ;; «Estoy esperando el momento adecuado para buscar otro trabajo».

= r match ;; Five sentences are missing from the text. Choose the sentence (A to H) that fits each gap. There are three you don't need. ;; Faltan cinco frases en el texto. Elige la frase (A a H) que va en cada espacio. Hay tres que no necesitas.
# A week without my phone ;; Una semana sin mi teléfono
| Last month I decided to live without my phone for a week. I gave it to my neighbor and asked her not to give it back to me. (1) The first morning I was late for work, because my phone is also my alarm clock. ;; El mes pasado decidí vivir una semana sin teléfono. Se lo di a mi vecina y le pedí que no me lo devolviera. (1) La primera mañana llegué tarde al trabajo, porque mi teléfono es también mi despertador.
| On the bus I didn't know what to do with my hands. Everyone around me was looking at a screen. (2) I saw a small park that I had never noticed before, although I had passed it every day for two years. ;; En el autobús no sabía qué hacer con las manos. Todos a mi alrededor miraban una pantalla. (2) Vi un parque pequeño en el que nunca me había fijado, aunque había pasado por allí todos los días durante dos años.
| The hardest part was meeting friends. We had planned to eat together on Wednesday, but the restaurant was closed. (3) In the end I went home and ate noodles alone. ;; Lo más difícil fue ver a los amigos. Habíamos quedado para comer juntos el miércoles, pero el restaurante estaba cerrado. (3) Al final me fui a casa y comí fideos solo.
| By Friday something had changed. I was sleeping better, and I had finished two books. (4) When my neighbor brought the phone back on Sunday, there were 214 messages. (5) The others could wait, and most of them were not even for me. ;; Para el viernes algo había cambiado. Dormía mejor y había terminado dos libros. (4) Cuando mi vecina me trajo el teléfono el domingo, había 214 mensajes. (5) Los demás podían esperar, y la mayoría ni siquiera eran para mí.
: So I looked out of the window instead. ;; Así que miré por la ventana.
: I even remembered three phone numbers. ;; Hasta recordé tres números de teléfono.
: She laughed and said I would be back in an hour. ;; Ella se rio y dijo que yo volvería en una hora.
: Only two of them were important. ;; Solo dos eran importantes.
: I bought a new one the next day. ;; Compré uno nuevo al día siguiente.
: They had all moved to another place, but I couldn't know that. ;; Todos se habían ido a otro lugar, pero yo no lo podía saber.
: The food there was better than I expected. ;; La comida era mejor de lo que esperaba.
: That's why I never take the bus. ;; Por eso nunca tomo el autobús.
? (1)
* C
? (2)
* A
? (3)
* F
? (4)
* B
? (5)
* D

= r mc ;; Read the text and choose the best word for each gap. ;; Lee el texto y elige la mejor palabra para cada espacio.
# Why we yawn ;; Por qué bostezamos
| Everybody yawns, and nobody is completely sure why. People used to think that we yawn because we need more air, but experiments have (1) that this is not true. Many scientists now (2) that a yawn helps to cool the brain. This would explain why we yawn when we are tired, as the brain is slightly warmer (3). What everyone knows is that yawning is easy to (4) from other people. If you see someone yawn, you will (5) do the same within five minutes. You may even be yawning now, just because you are reading (6) it! ;; Todos bostezamos, y nadie está completamente seguro de por qué. Antes se pensaba que bostezamos porque necesitamos más aire, pero los experimentos han (1) que no es verdad. Muchos científicos ahora (2) que un bostezo ayuda a enfriar el cerebro. Eso explicaría por qué bostezamos cuando estamos cansados, ya que el cerebro está un poco más caliente (3). Lo que todos saben es que los bostezos se (4) fácilmente de otras personas. Si ves bostezar a alguien, (5) harás lo mismo en menos de cinco minutos. ¡Quizás estés bostezando ahora, solo por leer (6) esto!
? (1)
* shown
- looked
- seen
- told
? (2)
* believe
- want
- agree to
- explain to
? (3)
* then
- so
- there
- already
? (4)
* catch
- keep
- bring
- hold
? (5)
* probably
- hardly
- carefully
- lately
? (6)
* about
- for
- with
- at

= r gap ;; Read the text. Write ONE word in each gap. ;; Lee el texto. Escribe UNA palabra en cada espacio.
# My first job ;; Mi primer trabajo
| I got my first job (1) I was sixteen. My uncle has a small bookshop, and he asked me to help him (2) Saturdays. I didn't earn (3) money, but I loved it. The shop was usually quiet, so I had time to read. One day a woman came in who (4) looking for a book from her childhood. She didn't know the name of the book or (5) had written it. She only remembered a blue cover with a horse on it. I looked everywhere, and after an hour I found it. She was so happy (6) she started to cry. ;; Conseguí mi primer trabajo (1) tenía dieciséis años. Mi tío tiene una librería pequeña, y me pidió que lo ayudara (2) sábados. No ganaba (3) dinero, pero me encantaba. La tienda casi siempre estaba tranquila, así que tenía tiempo para leer. Un día entró una mujer que (4) buscando un libro de su infancia. No sabía el nombre del libro ni (5) lo había escrito. Solo recordaba una portada azul con un caballo. Busqué por todas partes, y después de una hora lo encontré. Estaba tan contenta (6) empezó a llorar.
? (1)
+ when
? (2)
+ on
? (3)
+ much
? (4)
+ was
? (5)
+ who
? (6)
+ that

@ W 45
= w write 100 ;; You must answer this question. Write about 100 words. ;; Esta pregunta es obligatoria. Escribe unas 100 palabras.
~ Hi! Great news: I'm coming to your city for a week in December! Where should I stay, in the center or somewhere quieter? I'd love to do one thing that tourists don't usually do. Any ideas? Also, my brother may come with me. He's 10. Is that okay? Write soon! Robin ;; ¡Hola! Buenas noticias: ¡voy a tu ciudad una semana en diciembre! ¿Dónde me quedo, en el centro o en un lugar más tranquilo? Me encantaría hacer algo que los turistas no hacen normalmente. ¿Alguna idea? Además, quizás venga mi hermano. Tiene 10 años. ¿Está bien? ¡Escríbeme pronto! Robin
? Read the email from your friend Robin. Write your answer, using all the notes. ;; Lee el correo de tu amigo Robin. Escribe tu respuesta, usando todas las notas.
. say that you're happy ;; di que estás contento
. say where to stay, and why ;; di dónde quedarse, y por qué
. suggest something unusual to do ;; propón algo poco común
. answer the question about the brother ;; contesta la pregunta sobre el hermano
m Hi Robin! That's wonderful news. I can't wait to see you! I think you should stay near the river, not in the center. It's quieter there, and there are some small hotels that aren't too expensive. You can take a boat into the city in twenty minutes. If you want to do something different, we could go to the flower market at four in the morning. It's cold and dark, but it's beautiful, and there are hardly any tourists. Of course your brother can come! My cousin is the same age, so they can play together. Does he like spicy food? Tell me when your plane arrives, and I'll pick you up. See you soon, Nina ;; ¡Hola, Robin! Qué noticia tan maravillosa. ¡Ya quiero verte! Creo que deberías quedarte cerca del río, no en el centro. Es más tranquilo, y hay unos hoteles pequeños que no son demasiado caros. Puedes tomar un barco a la ciudad en veinte minutos. Si quieres hacer algo diferente, podríamos ir al mercado de flores a las cuatro de la mañana. Hace frío y está oscuro, pero es hermoso, y casi no hay turistas. ¡Claro que puede venir tu hermano! Mi primo tiene la misma edad, así que pueden jugar juntos. ¿Le gusta la comida picante? Dime a qué hora llega tu avión y te recojo. Nos vemos pronto, Nina
= w write 100 ;; Choose ONE of these. Write about 100 words. ;; Elige UNO de estos. Escribe unas 100 palabras.
? Write one of these texts. ;; Escribe uno de estos textos.
o Story. Your story must begin with this sentence: "When I opened the door, there was a small dog sitting outside." ;; Cuento. Tu cuento debe empezar con esta frase: «Cuando abrí la puerta, había un perrito sentado afuera».
o Article. A magazine asks: "What is the best way to relax after a busy day? Do people today have enough time to relax?" Write the article. ;; Artículo. Una revista pregunta: «¿Cuál es la mejor manera de relajarse después de un día ocupado? ¿Tiene la gente de hoy tiempo suficiente para relajarse?» Escribe el artículo.
. give reasons or details ;; da razones o detalles
. link your ideas or events ;; une tus ideas o los sucesos
. finish well ;; termina bien
m When I opened the door, there was a small dog sitting outside. It was raining, and he was wet and shaking. I had never seen him before. I gave him some water and an old towel, and he fell asleep in my kitchen. The next morning I walked through the whole neighborhood and asked everyone, but nobody knew him. Then I saw a photo on a wall near the school. It was the same dog! I called the number, and a boy answered. Ten minutes later he was at my door with his father. The boy was crying because he was so happy. Now they visit me every Sunday, and the dog still sleeps in my kitchen. ;; Cuando abrí la puerta, había un perrito sentado afuera. Llovía, y estaba mojado y temblando. Nunca lo había visto. Le di agua y una toalla vieja, y se durmió en mi cocina. A la mañana siguiente caminé por todo el barrio y les pregunté a todos, pero nadie lo conocía. Entonces vi una foto en una pared cerca de la escuela. ¡Era el mismo perro! Llamé al número y contestó un niño. Diez minutos después estaba en mi puerta con su papá. El niño lloraba de lo contento que estaba. Ahora me visitan todos los domingos, y el perro todavía duerme en mi cocina.

@ L 30
= l mc ;; You will hear seven short recordings. Choose the right picture. ;; Vas a oír siete grabaciones cortas. Elige el dibujo correcto.
> f: Did you find anything for the kitchen? You said we needed new glasses. ;; ¿Encontraste algo para la cocina? Dijiste que necesitábamos vasos nuevos.
> m: They only had expensive ones. But I saw this pan, and it was half price, so I couldn't say no. ;; Solo tenían caros. Pero vi esta sartén, y estaba a mitad de precio, así que no pude decir que no.
> f: As long as it isn't another knife! ;; ¡Mientras no sea otro cuchillo!
? What did the man buy? ;; ¿Qué compró el hombre?
* 🍳
- 🥛
- 🔪
> m2: And now the weather. After a wet and windy night, the rain will stop before breakfast. It stays cloudy in the morning, but this afternoon we can all look forward to some sunshine. ;; Y ahora el tiempo. Después de una noche de lluvia y viento, dejará de llover antes del desayuno. En la mañana seguirá nublado, pero esta tarde todos podremos disfrutar de un poco de sol.
? What will the weather be like in the afternoon? ;; ¿Qué tiempo va a hacer en la tarde?
* ☀
- 🌧
- ☁
> f2: I'd like to send this to my son in Australia. How long will it take? ;; Quisiera mandarle esto a mi hijo, a Australia. ¿Cuánto tarda?
> m: By ship it's two months. By plane it's a week, but for a box this size, that's not cheap. ;; En barco, dos meses. En avión, una semana, pero para una caja de este tamaño no es barato.
> f2: His birthday is in ten days, so I have no choice. ;; Su cumpleaños es en diez días, así que no tengo otra opción.
? How will the woman send the box? ;; ¿Cómo va a mandar la caja la mujer?
* ✈
- 🚢
- 🚚
> m: What did the doctor say about your arm? ;; ¿Qué dijo el médico de tu brazo?
> f: The arm is fine. He was more worried about my knee, so I can't run for a month. He says I should swim. ;; El brazo está bien. Le preocupaba más mi rodilla, así que no puedo correr en un mes. Dice que debería nadar.
? What should the woman do for exercise? ;; ¿Qué ejercicio debe hacer la mujer?
* 🏊
- 🏃
- 🏋
> f: Excuse me, is this seat free? ;; Disculpe, ¿está libre este asiento?
> m2: Sorry, my wife is sitting here. She's just gone to get some coffee. But that one by the window is free. ;; Lo siento, aquí está sentada mi esposa. Solo fue por café. Pero ese junto a la ventana está libre.
> f: Oh, even better. I love looking at the sea. ;; Ah, mejor todavía. Me encanta mirar el mar.
? What can the woman see from her seat? ;; ¿Qué puede ver la mujer desde su asiento?
* 🌊
- ⛰
- 🏙
> f2: This is your captain speaking. We have started our journey to the island a little late because of a problem with a passenger's car, but we should arrive on time. The restaurant is on deck two. ;; Les habla el capitán. Salimos hacia la isla un poco tarde por un problema con el carro de un pasajero, pero esperamos llegar a tiempo. El restaurante está en la cubierta dos.
? Where are the passengers? ;; ¿Dónde están los pasajeros?
* ⛴
- 🚌
- ✈
> m: Is it your turn to look after grandma's animals? ;; ¿Te toca cuidar los animales de la abuela?
> f: Yes, all weekend. The cat is easy, and I love the birds. But the goat ate my homework! ;; Sí, todo el fin de semana. El gato es fácil, y me encantan los pájaros. ¡Pero la cabra se comió mi tarea!
? Which animal caused a problem? ;; ¿Qué animal causó un problema?
* 🐐
- 🐈
- 🐦

= l mc ;; You will hear six short conversations. Choose the best answer. ;; Vas a oír seis conversaciones cortas. Elige la mejor respuesta.
> f: So how's the new apartment? ;; ¿Qué tal el apartamento nuevo?
> m: I thought the noise from the street would drive me crazy, but I don't even hear it now. What I can't get used to is the kitchen. There's no room to put anything! ;; Pensé que el ruido de la calle me iba a volver loco, pero ya ni lo oigo. A lo que no me acostumbro es a la cocina. ¡No hay dónde poner nada!
? What does the man not like about his apartment? ;; ¿Qué no le gusta al hombre de su apartamento?
* The kitchen is too small. ;; La cocina es demasiado pequeña.
- It's too noisy. ;; Hay demasiado ruido.
- It's too far from the street. ;; Está muy lejos de la calle.
> m2: You were great in the show last night! ;; ¡Estuviste genial en la obra anoche!
> f2: Really? I forgot two whole lines. Didn't you notice? ;; ¿De verdad? Se me olvidaron dos líneas enteras. ¿No te diste cuenta?
> m2: Nobody did. You just smiled, and we thought it was part of the play. ;; Nadie se dio cuenta. Solo sonreíste, y pensamos que era parte de la obra.
? What do we learn about the woman's show? ;; ¿Qué sabemos de la obra de la mujer?
* She made a mistake that people didn't see. ;; Cometió un error que la gente no vio.
- She laughed at the wrong moment. ;; Se rio en el momento equivocado.
- She had only two lines to say. ;; Solo tenía que decir dos líneas.
> f: Are you really going to walk to work every day? It's an hour! ;; ¿De verdad vas a ir a pie al trabajo todos los días? ¡Es una hora!
> m: In the car it's fifty minutes, because of the traffic. And I don't have to pay for parking. My doctor will be happy too, but honestly, I'm doing it for my wallet. ;; En carro son cincuenta minutos, por el tráfico. Y no tengo que pagar estacionamiento. Mi médico también estará contento, pero la verdad, lo hago por mi cartera.
? What's the man's main reason for walking? ;; ¿Cuál es la razón principal del hombre para caminar?
* to save money ;; ahorrar dinero
- to save time ;; ahorrar tiempo
- to get healthier ;; estar más sano
> f2: Did you like the book I gave you? ;; ¿Te gustó el libro que te di?
> m: The beginning was so slow that I almost gave up. But then I read the last hundred pages in one night. ;; El principio era tan lento que casi me rindo. Pero después leí las últimas cien páginas en una noche.
? What did the man think of the book? ;; ¿Qué le pareció el libro al hombre?
* It got better toward the end. ;; Mejoraba hacia el final.
- It was too long. ;; Era demasiado largo.
- It had a disappointing end. ;; Tenía un final decepcionante.
> m2: Should we invite the new neighbors to dinner? ;; ¿Invitamos a cenar a los vecinos nuevos?
> f: I'd love to, but let them unpack first. They only moved in yesterday. Let's take them some fruit, and ask them next week. ;; Me encantaría, pero déjalos desempacar primero. Se mudaron apenas ayer. Vamos a llevarles fruta, y los invitamos la próxima semana.
? What does the woman suggest? ;; ¿Qué propone la mujer?
* waiting a few days before the dinner ;; esperar unos días antes de la cena
- helping the neighbors to unpack ;; ayudar a los vecinos a desempacar
- having fruit instead of dinner ;; comer fruta en lugar de cenar
> f2: You look tired. Is it the baby? ;; Te ves cansado. ¿Es por el bebé?
> m2: No, he sleeps like an angel. It's my sister. She's staying with us, and she talks on the phone until two in the morning! ;; No, él duerme como un ángel. Es mi hermana. Se está quedando con nosotros, ¡y habla por teléfono hasta las dos de la mañana!
? Why is the man tired? ;; ¿Por qué está cansado el hombre?
* Someone in the house is noisy at night. ;; Alguien en la casa hace ruido de noche.
- His baby doesn't sleep. ;; Su bebé no duerme.
- He works until late. ;; Trabaja hasta tarde.

= l gap ;; You will hear a man talking to volunteers at an animal hospital. Write one or two words, or a number, in each gap. ;; Vas a oír a un hombre que habla con los voluntarios de un hospital de animales. Escribe una o dos palabras, o un número, en cada espacio.
# Elephant hospital ;; Hospital de elefantes
>> m: Good morning, and welcome to the elephant hospital. Thank you for giving us a week of your time. ;; Buenos días, y bienvenidos al hospital de elefantes. Gracias por regalarnos una semana de su tiempo.
>> m: This hospital was opened in nineteen ninety-three. It was the first of its kind in the world. ;; Este hospital se abrió en mil novecientos noventa y tres. Fue el primero de su tipo en el mundo.
>> m: At the moment we're looking after six elephants. The youngest is only two years old. She hurt her foot in the forest. ;; En este momento cuidamos a seis elefantes. La más joven tiene solo dos años. Se lastimó la pata en el bosque.
>> m: Your day will start at six thirty with breakfast. Not yours, theirs! Each elephant eats about two hundred kilos of food a day. ;; Su día empezará a las seis y media con el desayuno. ¡No el de ustedes, el de ellos! Cada elefante come unos doscientos kilos de comida al día.
>> m: Most of it is grass, but they also get bananas. We hide their medicine inside the bananas, because they don't like the taste. ;; La mayor parte es hierba, pero también les damos plátanos. Escondemos la medicina dentro de los plátanos, porque no les gusta el sabor.
>> m: After that we walk with them to the river for their bath. This is what visitors enjoy most, but please be careful. Never stand behind an elephant. ;; Después caminamos con ellos al río para su baño. Es lo que más disfrutan los visitantes, pero tengan cuidado, por favor. Nunca se pongan detrás de un elefante.
>> m: In the afternoon it's too hot to work outside, so you'll help in the office, or paint the new wall. ;; En la tarde hace demasiado calor para trabajar afuera, así que ayudarán en la oficina o pintarán el muro nuevo.
>> m: One last thing. You can take as many photos as you like, but please don't use a flash. It frightens them. ;; Una última cosa. Pueden tomar todas las fotos que quieran, pero por favor no usen flash. Los asusta.
? Number of elephants there now: ___ ;; Número de elefantes que hay ahora: ___
+ 6 / six ;; 6 / seis
? The youngest elephant has a problem with her ___ ;; La elefanta más joven tiene un problema en la ___
+ foot ;; pata
? Work begins at: ___ ;; El trabajo empieza a las: ___
+ 6:30 / 6.30 / 630 / six thirty / half past six ;; 6:30
? The medicine is put inside ___ ;; La medicina se pone dentro de los ___
+ bananas / banana / the bananas ;; plátanos
? Never stand ___ an elephant ;; Nunca se pongan ___ de un elefante
+ behind ;; detrás
? When you take photos, don't use a ___ ;; Cuando tomen fotos, no usen ___
+ flash ;; flash

= l mc ;; You will hear an interview with a young woman, Rosa, who opened a restaurant on a train. Choose the best answer. ;; Vas a oír una entrevista con una joven, Rosa, que abrió un restaurante en un tren. Elige la mejor respuesta.
>> m: Today I'm talking to Rosa, who has opened a restaurant in an old train. Rosa, where did the idea come from? ;; Hoy hablo con Rosa, que ha abierto un restaurante en un tren viejo. Rosa, ¿de dónde salió la idea?
>> f: People think that my family worked on the railroad, but no. I was studying design, and we had to find a new use for something old. Everyone else chose bottles or clothes. ;; La gente cree que mi familia trabajaba en el ferrocarril, pero no. Yo estudiaba diseño, y teníamos que encontrar un nuevo uso para algo viejo. Todos los demás eligieron botellas o ropa.
>> m: And you chose a train! Was it difficult to get one? ;; ¡Y tú elegiste un tren! ¿Fue difícil conseguir uno?
>> f: Getting it was easy. It was standing in a field, and the owner was happy to sell it. Moving it was the hard part. We had to close a road for a whole night. ;; Conseguirlo fue fácil. Estaba en un campo, y el dueño estaba encantado de venderlo. Lo difícil fue moverlo. Tuvimos que cerrar una carretera toda una noche.
>> m: How did you pay for all this? ;; ¿Cómo pagaste todo esto?
>> f: The bank said no, twice. So I asked friends to give me a little each. In return, they eat for free for one year. Some of them come every day! ;; El banco dijo que no, dos veces. Así que les pedí a mis amigos que me dieran un poco cada uno. A cambio, comen gratis durante un año. ¡Algunos vienen todos los días!
>> m: What do you cook? ;; ¿Qué cocinas?
>> f: Only six dishes, and they change every month. There's no space for a big kitchen, so we have to keep it simple. At first I was sorry about that. Now I think it's the best thing about the place, because nothing is ever old. ;; Solo seis platos, y cambian cada mes. No hay espacio para una cocina grande, así que tiene que ser sencillo. Al principio me daba pena. Ahora creo que es lo mejor del lugar, porque nunca hay nada viejo.
>> m: Do your customers ever complain? ;; ¿Se quejan alguna vez tus clientes?
>> f: Tall people do! The door is low, and at least one person hits his head every week. We put up a sign, but people look at their phones, not at the sign. ;; ¡La gente alta, sí! La puerta es baja, y por lo menos una persona se pega en la cabeza cada semana. Pusimos un letrero, pero la gente mira el teléfono, no el letrero.
>> m: And what's next? A second train? ;; ¿Y qué sigue? ¿Un segundo tren?
>> f: Everyone asks me that. I'd rather make this one better. But my brother has just bought an old boat, so who knows? ;; Todos me preguntan eso. Prefiero mejorar este. Pero mi hermano acaba de comprar un barco viejo, así que ¿quién sabe?
? Rosa first had the idea ;; A Rosa se le ocurrió la idea
* when she was a student. ;; cuando era estudiante.
- from someone in her family. ;; por alguien de su familia.
- on a train journey. ;; en un viaje en tren.
? What was the biggest problem at the beginning? ;; ¿Cuál fue el mayor problema al principio?
* taking the train to its new place ;; llevar el tren a su nuevo lugar
- finding a train ;; encontrar un tren
- talking to the owner ;; hablar con el dueño
? Rosa got the money for the restaurant from ;; Rosa consiguió el dinero para el restaurante de
* her friends. ;; sus amigos.
- the bank. ;; el banco.
- her university. ;; su universidad.
? How does Rosa feel now about having a small menu? ;; ¿Qué piensa Rosa ahora de tener un menú pequeño?
* She thinks it's a good thing. ;; Cree que es algo bueno.
- She's still sorry about it. ;; Todavía le da pena.
- She wants to change it soon. ;; Quiere cambiarlo pronto.
? Some customers complain because ;; Algunos clientes se quejan porque
* they hurt themselves at the door. ;; se lastiman en la puerta.
- they can't read the sign. ;; no pueden leer el letrero.
- other people use their phones. ;; otras personas usan el teléfono.
? What does Rosa want to do next? ;; ¿Qué quiere hacer Rosa ahora?
* improve the restaurant she has ;; mejorar el restaurante que tiene
- open a restaurant on a boat ;; abrir un restaurante en un barco
- buy a second train ;; comprar un segundo tren

@ S 12
= s say ;; The examiner asks about you. ;; El examinador pregunta por ti.
t 0 20
> f2: Where do you live, and who do you live with? ;; ¿Dónde vive, y con quién?
m I live in a small town about an hour from the capital. I share a house with two friends from work, which is fun most of the time. ;; Vivo en un pueblo pequeño a una hora de la capital. Comparto casa con dos amigos del trabajo, y casi siempre es divertido.
> f2: What do you enjoy about learning languages? ;; ¿Qué le gusta de aprender idiomas?
m I like it when I suddenly understand something, for example a song. The grammar is less fun, but talking to people makes it worth it. ;; Me gusta cuando de repente entiendo algo, por ejemplo una canción. La gramática es menos divertida, pero hablar con la gente hace que valga la pena.
> f2: What did you do yesterday evening? ;; ¿Qué hizo ayer en la noche?
m I was going to go to the gym, but it was raining, so I stayed at home and called my sister instead. ;; Iba a ir al gimnasio, pero estaba lloviendo, así que me quedé en casa y llamé a mi hermana.
> f2: Do you think you'll still live in the same place in five years? Why? ;; ¿Cree que seguirá viviendo en el mismo lugar en cinco años? ¿Por qué?
m Probably not. I'd like to work in another country for a while, because I think I would learn a lot. ;; Probablemente no. Me gustaría trabajar un tiempo en otro país, porque creo que aprendería mucho.
= s say ;; Describe the picture. Talk for about one minute. ;; Describe el dibujo. Habla más o menos un minuto.
t 5 60
p A fair with lights and a wheel
> f2: Here's your picture. Please tell us what you can see. ;; Este es su dibujo. Por favor, díganos qué ve.
m This picture shows a fair at night. There are a lot of lights, and there's a big wheel in the background. I think it's quite warm, because it looks like a summer evening. I can also see small stands where people probably sell food or play games. It might be a town festival, or maybe the last day of the holidays. It looks busy, but everyone is probably relaxed. I'd like to go there, because I love trying different kinds of food, and I've never been on such a high wheel. ;; Este dibujo muestra una feria de noche. Hay muchas luces, y al fondo hay una rueda grande. Creo que hace bastante calor, porque parece una noche de verano. También veo puestos pequeños donde probablemente venden comida o hay juegos. Podría ser la fiesta de un pueblo, o quizás el último día de las vacaciones. Parece que hay mucha gente, pero seguro que todos están relajados. Me gustaría ir, porque me encanta probar comida distinta, y nunca me he subido a una rueda tan alta.
= s say ;; Talk about the situation with the examiner, who plays your partner. ;; Habla de la situación con el examinador, que hace de tu compañero.
t 15 45
p Coffee by the window | A guitar in the afternoon sun | Wooden boats on a Caribbean beach | A kitchen with clay pots
> f: A friend from another country is visiting your town for one day. Here are some things you could do together. Talk about the different ideas, and say which would be best. ;; Un amigo de otro país visita su ciudad un día. Aquí hay algunas cosas que podrían hacer juntos. Hablen de las ideas, y digan cuál sería la mejor.
m Well, we could sit in a café, but he can do that at home too. What about a cooking class? It would be more interesting, and he could make the food again for his family. A boat trip is also a good idea, but it depends on the weather. ;; Bueno, podríamos sentarnos en un café, pero eso también lo puede hacer en su país. ¿Qué tal una clase de cocina? Sería más interesante, y él podría preparar la comida otra vez para su familia. Un paseo en barco también es buena idea, pero depende del tiempo.
t 0 25
> m: I'm not sure about cooking. Maybe your friend doesn't like spicy food. How about listening to some live guitar music? ;; No estoy seguro de lo de cocinar. Quizás a su amigo no le gusta lo picante. ¿Qué tal escuchar música de guitarra en vivo?
m That's a good point. But we can make it without chili. Live music is great, but concerts usually start late, and he's only here for a day. Should we ask him first? ;; Es verdad. Pero la podemos hacer sin chile. La música en vivo es genial, pero los conciertos suelen empezar tarde, y él solo está aquí un día. ¿Y si le preguntamos primero?
> m: Okay. So what should we choose in the end? ;; Muy bien. ¿Qué elegimos entonces?
m Let's go for the boat trip in the morning, when it's cool, and then cook lunch together. Do you agree? ;; Hagamos el paseo en barco en la mañana, cuando está fresco, y después cocinamos juntos el almuerzo. ¿Está de acuerdo?
= s say ;; Talk more about the same topic. ;; Habla más sobre el mismo tema.
t 0 30
> f2: Do you prefer to plan your trips, or to decide when you are there? Why? ;; ¿Prefiere planear sus viajes, o decidir cuando ya está allí? ¿Por qué?
m I plan the first day, and after that I just see what happens. If you plan everything, you never get a surprise. ;; Planeo el primer día, y después solo veo qué pasa. Si lo planeas todo, nunca te llevas una sorpresa.
> f2: What can people learn when they travel? ;; ¿Qué puede aprender la gente cuando viaja?
m They learn that other people live in different ways, and that there isn't just one right way to do things. You also learn to solve problems on your own. ;; Aprende que otra gente vive de otras maneras, y que no hay una sola forma correcta de hacer las cosas. También aprendes a resolver problemas solo.
> f2: Is it a good thing for a town to have a lot of tourists? ;; ¿Es bueno para una ciudad tener muchos turistas?
m Yes and no. They bring money and jobs, but things become more expensive for the people who live there. I think a town needs some rules. ;; Sí y no. Traen dinero y trabajo, pero las cosas se vuelven más caras para la gente que vive allí. Creo que una ciudad necesita algunas reglas.
`;
})(typeof window !== "undefined" ? window : globalThis);
