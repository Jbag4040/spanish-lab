/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The practice exam of the English course, A2. Its shape follows the public description of the LanguageCert A2 exam; the texts were written
 * for Thai Lab's English course and turned to Spanish speakers here. English first, Spanish after ";;". How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest. */
(function (g) {
  "use strict";
  const own = (g.EXAM_OWN = g.EXAM_OWN || {}), en = (own.en = own.en || { sides: ["en", "es"], EXAM: {}, TRAIN: {} });
  en.EXAM.A2 = `
@ RW 60
= r mc ;; Read the six short texts. What does each one say? ;; Lee los seis textos cortos. ¿Qué dice cada uno?
~ Joy, I can't meet you at the station. Please take a taxi to my house. I'll pay for it. Nina ;; Joy: no puedo ir por ti a la estación. Por favor, toma un taxi a mi casa. Yo lo pago. Nina
? What should Joy do? ;; ¿Qué debe hacer Joy?
* take a taxi to Nina's house ;; tomar un taxi a la casa de Nina
- wait for Nina at the station ;; esperar a Nina en la estación
- pay for Nina's taxi ;; pagar el taxi de Nina
~ LIBRARY. This Friday we close at 5 p.m. because of a staff meeting. On Saturday we're open as usual, 9 a.m. to 8 p.m. ;; BIBLIOTECA. Este viernes cerramos a las 5 de la tarde por una reunión del personal. El sábado abrimos como siempre, de 9 de la mañana a 8 de la noche.
? What's different this week? ;; ¿Qué es diferente esta semana?
* The library closes early on Friday. ;; La biblioteca cierra temprano el viernes.
- The library is closed all day on Friday. ;; La biblioteca está cerrada todo el viernes.
- The library opens late on Saturday. ;; La biblioteca abre tarde el sábado.
~ FOR SALE: child's bicycle, blue, almost new. My son is too big for it now. Call Tony after 6 p.m. ;; SE VENDE: bicicleta de niño, azul, casi nueva. Ya le queda pequeña a mi hijo. Llame a Tony después de las 6 de la tarde.
? Why is Tony selling the bicycle? ;; ¿Por qué vende la bicicleta Tony?
* His son needs a bigger one. ;; Su hijo necesita una más grande.
- It's old and broken. ;; Está vieja y rota.
- His son doesn't like the color. ;; A su hijo no le gusta el color.
~ Take one tablet after breakfast and one after dinner. Don't drive after taking this medicine. ;; Tome una pastilla después del desayuno y otra después de la cena. No maneje después de tomar este medicamento.
? You should take this medicine ;; Debes tomar este medicamento
* twice a day, after eating. ;; dos veces al día, después de comer.
- twice a day, before eating. ;; dos veces al día, antes de comer.
- when you have to drive. ;; cuando tienes que manejar.
~ To all staff: Someone is repairing the elevator today. Please use the stairs behind the kitchen. ;; A todo el personal: hoy están reparando el elevador. Por favor, usen la escalera que está detrás de la cocina.
? What can't people do today? ;; ¿Qué no se puede hacer hoy?
* use the elevator ;; usar el elevador
- use the stairs ;; usar la escalera
- go into the kitchen ;; entrar a la cocina
~ Mom, I've gone to Ann's house to do my homework. There's soup in the fridge. I'll be back at nine. Mia ;; Mamá, me fui a casa de Ann a hacer la tarea. Hay sopa en el refrigerador. Vuelvo a las nueve. Mia
? Mia wants to tell her mother ;; Mia quiere decirle a su mamá
* where she is and when she will be home. ;; dónde está y cuándo va a volver.
- that Ann is coming for dinner. ;; que Ann viene a cenar.
- to make some soup. ;; que haga sopa.

= r match ;; Three people write about learning to cook. For each question, choose A, B or C. ;; Tres personas escriben sobre cómo aprendieron a cocinar. Para cada pregunta, elige A, B o C.
: Paula. When I was a child, I helped my grandmother in the kitchen every day. She never used a book. She just tasted the food and knew. Now she's old, so I cook for her. My mole is good, but hers was better. One day I want to write down all her recipes for my daughter. ;; Paula. De niña ayudaba a mi abuela en la cocina todos los días. Nunca usaba un libro. Solo probaba la comida y ya sabía. Ahora está viejita, así que yo cocino para ella. Mi mole es bueno, pero el suyo era mejor. Un día quiero escribir todas sus recetas para mi hija.
: Max. I couldn't cook at all before I moved to another city. Restaurants were expensive, so I started to watch videos on my phone. The first week I burned the rice three times! Now my friends come to eat at my place every Saturday, and they bring dessert. ;; Max. No sabía cocinar nada antes de mudarme a otra ciudad. Los restaurantes eran caros, así que empecé a ver videos en el teléfono. ¡La primera semana quemé el arroz tres veces! Ahora mis amigos vienen a comer a mi casa todos los sábados, y ellos traen el postre.
: Joe. My wife gave me a cooking class for my birthday. I was the only man there, and I was very shy at first. But the teacher was funny, and I learned to make six dishes in one day. I like to cook on my own now, with music on. My wife says it's the best present she ever bought. ;; Joe. Mi esposa me regaló una clase de cocina por mi cumpleaños. Yo era el único hombre, y al principio tenía mucha vergüenza. Pero la maestra era graciosa, y aprendí a hacer seis platos en un día. Ahora me gusta cocinar solo, con música. Mi esposa dice que es el mejor regalo que ha comprado.
? Who learned from someone in the family? ;; ¿Quién aprendió de alguien de la familia?
* A
? Who had problems at the beginning with rice? ;; ¿Quién tuvo problemas con el arroz al principio?
* B
? Who got a present? ;; ¿Quién recibió un regalo?
* C
? Who cooks for friends? ;; ¿Quién cocina para sus amigos?
* B
? Who likes to be alone in the kitchen? ;; ¿A quién le gusta estar solo en la cocina?
* C
? Who wants to write something for a child? ;; ¿Quién quiere escribir algo para una hija?
* A
? Who learned to cook to save money? ;; ¿Quién aprendió a cocinar para ahorrar dinero?
* B

= r mc ;; Read the text and answer the questions. ;; Lee el texto y contesta las preguntas.
# The phone on the bus ;; El teléfono en el autobús
| Last month I took the night bus to Monterrey to see my sister. The bus left at nine in the evening. I sat next to an old man who had a big box on his knees. He was very friendly, and he told me about his farm and his seven grandchildren. After an hour I fell asleep. ;; El mes pasado tomé el autobús de la noche a Monterrey para ver a mi hermana. El autobús salió a las nueve de la noche. Me senté al lado de un señor mayor que llevaba una caja grande en las rodillas. Era muy amable, y me habló de su granja y de sus siete nietos. Después de una hora me dormí.
| When I woke up, it was morning and the bus was at the station. The old man was not there. I got my bag and went to find my sister. We were already at her house when I wanted to show her a photo. My phone was not in my pocket. ;; Cuando desperté, ya era de mañana y el autobús estaba en la estación. El señor no estaba. Tomé mi bolsa y fui a buscar a mi hermana. Ya estábamos en su casa cuando quise enseñarle una foto. Mi teléfono no estaba en el bolsillo.
| I was sure that the old man had it. I was angry, and I did not want to eat anything. Then my sister's phone rang. It was the old man! He said that he had found my phone on the seat, and my sister's number was the last one I had called. ;; Yo estaba seguro de que lo tenía el señor. Estaba enojado y no quería comer nada. Entonces sonó el teléfono de mi hermana. ¡Era el señor! Dijo que había encontrado mi teléfono en el asiento, y que el número de mi hermana era el último al que yo había llamado.
| We drove to his farm that afternoon. He gave me my phone, and he gave my sister a big box. It was full of mangoes. I still feel bad about what I thought that morning. ;; Esa tarde fuimos en carro a su granja. Me dio mi teléfono, y a mi hermana le dio una caja grande. Estaba llena de mangos. Todavía me siento mal por lo que pensé esa mañana.
? Why did the writer go to Monterrey? ;; ¿Por qué fue a Monterrey el autor?
* to visit someone in his family ;; para visitar a alguien de su familia
- to work on a farm ;; para trabajar en una granja
- to buy fruit ;; para comprar fruta
? What did the old man talk about on the bus? ;; ¿De qué habló el señor en el autobús?
* his grandchildren ;; de sus nietos
- his box ;; de su caja
- his phone ;; de su teléfono
? When did the writer see that his phone was gone? ;; ¿Cuándo vio el autor que no tenía el teléfono?
* at his sister's house ;; en la casa de su hermana
- when he woke up ;; cuando despertó
- at the station ;; en la estación
? How did the old man find the writer? ;; ¿Cómo encontró el señor al autor?
* He called the last number in the phone. ;; Llamó al último número del teléfono.
- He waited at the bus station. ;; Esperó en la estación de autobuses.
- He knew the writer's sister. ;; Conocía a la hermana del autor.
? How does the writer feel at the end? ;; ¿Cómo se siente el autor al final?
* sorry that he thought the old man was a thief ;; arrepentido de haber pensado que el señor era un ladrón
- angry with the old man ;; enojado con el señor
- sad because the phone was broken ;; triste porque el teléfono estaba roto

= r mc ;; Read the text about elephants. Choose the best word for each gap. ;; Lee el texto sobre los elefantes. Elige la mejor palabra para cada espacio.
# Elephants ;; Los elefantes
| Elephants are the largest animals on land. An adult can (1) more than five thousand kilos. They live in families, and the oldest female is usually the (2). Elephants eat for most of the day and need a lot of (3) to drink. They use their long noses to pick up food, and also to (4) hello to each other. Baby elephants stay (5) to their mothers for many years. Today there are not many wild elephants left, so it is important to (6) the forests where they live. ;; Los elefantes son los animales más grandes de la tierra. Un adulto puede (1) más de cinco mil kilos. Viven en familias, y la hembra más vieja suele ser la (2). Los elefantes comen durante la mayor parte del día y necesitan mucha (3) para beber. Usan su larga trompa para recoger comida, y también para (4) hola a los demás. Los elefantes bebés se quedan (5) de su mamá durante muchos años. Hoy ya no quedan muchos elefantes salvajes, así que es importante (6) los bosques donde viven.
? (1)
* weigh
- carry
- grow
? (2)
* leader
- teacher
- owner
? (3)
* water
- air
- space
? (4)
* say
- tell
- speak
? (5)
* close
- next
- beside
? (6)
* protect
- build
- win

= r gap ;; Read the message. Write ONE word in each gap. ;; Lee el mensaje. Escribe UNA palabra en cada espacio.
# A message to Luis ;; Un mensaje para Luis
| Hi Luis! Thank you (1) your message. I'm very happy that you (2) coming to visit us next month. How long are you going (3) stay? Our house isn't big, (4) you can sleep in my brother's room. He is studying in another city. The weather here is hot in April, so don't forget (5) bring a hat. (6) you like, we can go to the islands together. See you soon! Gus ;; ¡Hola, Luis! Gracias (1) tu mensaje. Me alegra mucho que (2) a visitarnos el próximo mes. ¿Cuánto tiempo (3) a quedarte? Nuestra casa no es grande, (4) puedes dormir en el cuarto de mi hermano. Él está estudiando en otra ciudad. Aquí hace calor en abril, así que no olvides (5) un sombrero. (6) quieres, podemos ir juntos a las islas. ¡Nos vemos pronto! Gus
? (1)
+ for
? (2)
+ are
? (3)
+ to
? (4)
+ but / though
? (5)
+ to
? (6)
+ If

= w write 25 ;; Write 25 words or more. ;; Escribe 25 palabras o más.
? You want to go to a market with your friend Lin on Saturday. Write an email to Lin. ;; Quieres ir a un mercado con tu amiga Lin el sábado. Escríbele un correo a Lin.
. ask Lin to go with you ;; pídele a Lin que vaya contigo
. say where you will meet ;; di dónde se van a encontrar
. say what you want to buy ;; di qué quieres comprar
m Hi Lin, are you free on Saturday? Would you like to go to the night market with me? We can meet in front of the train station at six. I want to buy a present for my mother, maybe a bag or some tea. Let me know! Pat ;; Hola, Lin: ¿estás libre el sábado? ¿Te gustaría ir conmigo al mercado nocturno? Podemos encontrarnos delante de la estación de tren a las seis. Quiero comprar un regalo para mi mamá, quizás una bolsa o un té. ¡Avísame! Pat
= w write 35 ;; Look at the three pictures. Write the story they show, in 35 words or more. ;; Mira los tres dibujos. Escribe la historia que cuentan, en 35 palabras o más.
p Fruit at the market | A mountain bus on its way up | A kitchen with clay pots
? Write the story. ;; Escribe la historia.
m One morning Nora went to the market and bought a lot of fruit for her family. Then she took the bus to her village in the mountains. The road was bad, and her fruit fell on the floor! Everybody on the bus helped her. That evening she made a big soup in her grandmother's kitchen, and the whole family laughed about it. ;; Una mañana Nora fue al mercado y compró mucha fruta para su familia. Después tomó el autobús a su pueblo, en las montañas. El camino estaba malo, ¡y la fruta se cayó al piso! Todos en el autobús la ayudaron. Esa noche hizo una sopa grande en la cocina de su abuela, y toda la familia se rio de lo que pasó.

@ L 30
= l mc ;; You will hear five short conversations. Choose the right picture. ;; Vas a oír cinco conversaciones cortas. Elige el dibujo correcto.
> f: What did you buy your dad for his birthday? A hat again? ;; ¿Qué le compraste a tu papá por su cumpleaños? ¿Un sombrero otra vez?
> m: No, he has too many hats. I looked at some books, but in the end I got him a watch. ;; No, ya tiene demasiados sombreros. Miré unos libros, pero al final le compré un reloj.
? What did the man buy? ;; ¿Qué compró el hombre?
* ⌚
- 🧢
- 📚
> m2: How are we getting to the airport? The train is so slow. ;; ¿Cómo vamos al aeropuerto? El tren es muy lento.
> f2: And taxis are expensive. My brother says he can drive us. ;; Y los taxis son caros. Mi hermano dice que nos puede llevar.
> m2: Perfect. ;; Perfecto.
? How will they go to the airport? ;; ¿Cómo van a ir al aeropuerto?
* 🚗
- 🚆
- 🚕
> f: Can I take your order? ;; ¿Qué va a ordenar?
> m: I'll have the chicken noodles. No, wait. Is there any fried rice left? ;; Quiero los fideos con pollo. No, espere. ¿Queda arroz frito?
> f: Sorry, that's finished. ;; Lo siento, ya se acabó.
> m: Then the noodles, please. ;; Entonces los fideos, por favor.
? What will the man eat? ;; ¿Qué va a comer el hombre?
* 🍜
- 🍛
- 🥗
> f2: Did you have a good weekend? Did you go swimming? ;; ¿Pasaste un buen fin de semana? ¿Fuiste a nadar?
> m2: We wanted to, but the weather was bad. So we stayed at home and watched movies. ;; Queríamos ir, pero hacía mal tiempo. Así que nos quedamos en casa a ver películas.
? What did the man do on the weekend? ;; ¿Qué hizo el hombre el fin de semana?
* 🎬
- 🏊
- ⚽
> m: Where did I put my glasses? They're not on the table. ;; ¿Dónde puse mis lentes? No están en la mesa.
> f: Did you look in the car? You were driving this morning. ;; ¿Miraste en el carro? Esta mañana estabas manejando.
> m: Oh, here they are. In my bag! ;; Ah, aquí están. ¡En mi bolsa!
? Where were the glasses? ;; ¿Dónde estaban los lentes?
* 👜
- 🚗
- 🛏

= l gap ;; You will hear a woman talking about a boat trip. Write one word or a number in each gap. ;; Vas a oír a una mujer que habla de un paseo en barco. Escribe una palabra o un número en cada espacio.
# Boat trip ;; Paseo en barco
>> f2: Good morning, everyone. My name is Sonia, and I'd like to tell you about tomorrow's boat trip. ;; Buenos días a todos. Me llamo Sonia, y quisiera hablarles del paseo en barco de mañana.
>> f2: Please meet in front of the hotel at seven fifteen. The bus leaves at seven thirty, so don't be late. ;; Por favor, los espero delante del hotel a las siete y cuarto. El autobús sale a las siete y media, así que no lleguen tarde.
>> f2: We'll visit three islands. On the first one you can go swimming, and on the second one we'll have lunch. ;; Vamos a visitar tres islas. En la primera pueden nadar, y en la segunda vamos a almorzar.
>> f2: Lunch is seafood, but if you don't eat fish, please tell me today. We can make you some vegetables. ;; El almuerzo es de mariscos, pero si no comen pescado, díganmelo hoy, por favor. Les podemos preparar verduras.
>> f2: It'll be very sunny, so bring a hat. You don't need to bring a towel. We have towels on the boat. ;; Va a hacer mucho sol, así que traigan sombrero. No hace falta traer toalla. Tenemos toallas en el barco.
>> f2: The trip costs nine hundred for adults and four hundred fifty for children. You can pay me now. Thank you! ;; El paseo cuesta novecientos para adultos y cuatrocientos cincuenta para niños. Me pueden pagar ahora. ¡Gracias!
? The bus leaves at: ___ ;; El autobús sale a las: ___
+ 7:30 / 7.30 / 730 / seven thirty / half past seven ;; 7:30
? Number of islands: ___ ;; Número de islas: ___
+ 3 / three ;; 3 / tres
? People who don't eat fish can have: ___ ;; Quien no come pescado puede comer: ___
+ vegetables / vegetable / some vegetables ;; verduras
? Bring: a ___ ;; Traer: un ___
+ hat ;; sombrero
? Price for a child: ___ ;; Precio para un niño: ___
+ 450 / four hundred fifty / four hundred and fifty ;; 450

= l mc ;; You will hear Ann talking to her friend Bee about a new job. Choose the right answer. ;; Vas a oír a Ann hablar con su amiga Bee sobre un trabajo nuevo. Elige la respuesta correcta.
>> f: Bee! I heard you have a new job. Are you still at the bank? ;; ¡Bee! Me dijeron que tienes trabajo nuevo. ¿Sigues en el banco?
>> f2: No, I left the bank in March. I work in a hotel now, near the river. ;; No, dejé el banco en marzo. Ahora trabajo en un hotel, cerca del río.
>> f: Why did you leave? Was the money bad? ;; ¿Por qué lo dejaste? ¿Pagaban mal?
>> f2: No, the money was fine. But I sat in front of a computer all day. I wanted to talk to people. ;; No, el dinero estaba bien. Pero estaba sentada frente a una computadora todo el día. Quería hablar con gente.
>> f: So what do you do at the hotel? ;; ¿Y qué haces en el hotel?
>> f2: I help guests when they arrive. Sometimes I also plan trips for them. That's the part I like best. ;; Ayudo a los huéspedes cuando llegan. A veces también les organizo paseos. Es la parte que más me gusta.
>> f: It sounds great. Is there anything you don't like? ;; Suena muy bien. ¿Hay algo que no te guste?
>> f2: Well, I have to start at six in the morning. I go to bed at nine, like a child! ;; Bueno, tengo que empezar a las seis de la mañana. ¡Me acuesto a las nueve, como una niña!
>> f: Can you visit me this weekend? ;; ¿Me puedes visitar este fin de semana?
>> f2: I work on Saturday, but I'm free on Sunday. Let's have lunch. ;; El sábado trabajo, pero el domingo estoy libre. Vamos a almorzar.
? Where does Bee work now? ;; ¿Dónde trabaja Bee ahora?
* at a hotel ;; en un hotel
- at a bank ;; en un banco
- on a boat ;; en un barco
? Why did Bee leave her old job? ;; ¿Por qué dejó Bee su antiguo trabajo?
* She wanted to meet people. ;; Quería conocer gente.
- She didn't earn enough. ;; No ganaba suficiente.
- It was too far away. ;; Quedaba muy lejos.
? What does Bee like most? ;; ¿Qué le gusta más a Bee?
* planning trips for guests ;; organizar paseos para los huéspedes
- working with computers ;; trabajar con computadoras
- eating at the hotel ;; comer en el hotel
? What's the problem with the new job? ;; ¿Qué problema tiene el trabajo nuevo?
* It starts very early. ;; Empieza muy temprano.
- It finishes late at night. ;; Termina tarde en la noche.
- The guests aren't friendly. ;; Los huéspedes no son amables.
? When will Ann and Bee meet? ;; ¿Cuándo se van a ver Ann y Bee?
* on Sunday ;; el domingo
- on Saturday ;; el sábado
- on Friday ;; el viernes

= l mc ;; You will hear five short recordings. Choose the right answer. ;; Vas a oír cinco grabaciones cortas. Elige la respuesta correcta.
> m: Attention, please. The ten o'clock train to the north will leave from platform four, not platform two. We're sorry for the change. ;; Atención, por favor. El tren de las diez hacia el norte saldrá del andén cuatro, no del andén dos. Disculpen el cambio.
? What's different? ;; ¿Qué es diferente?
* the platform ;; el andén
- the time ;; la hora
- the city ;; la ciudad
> f: How was the movie? ;; ¿Qué tal la película?
> m: The actors were very good, but it was three hours long. I almost fell asleep. ;; Los actores eran muy buenos, pero duraba tres horas. Casi me duermo.
? What does the man think about the movie? ;; ¿Qué piensa el hombre de la película?
* It was too long. ;; Era demasiado larga.
- The actors were bad. ;; Los actores eran malos.
- It was very funny. ;; Era muy graciosa.
> f2: Hi, this is Mom. Don't cook tonight. Dad is bringing food home. But could you please feed the dog? ;; Hola, soy mamá. No cocines esta noche. Papá va a llevar comida a casa. Pero ¿podrías darle de comer al perro?
? What does the mother want her child to do? ;; ¿Qué quiere la mamá que haga su hijo?
* give the dog its food ;; darle su comida al perro
- make dinner ;; hacer la cena
- buy some food ;; comprar comida
> m2: Excuse me, I bought this shirt here yesterday, but there's a hole in it. ;; Disculpe, compré esta camisa aquí ayer, pero tiene un agujero.
> f: I'm so sorry. Would you like a new one, or your money back? ;; Cuánto lo siento. ¿Quiere una nueva, o que le devuelva el dinero?
> m2: A new one, please. ;; Una nueva, por favor.
? What does the man want? ;; ¿Qué quiere el hombre?
* a different shirt of the same kind ;; otra camisa del mismo tipo
- his money ;; su dinero
- a bigger size ;; una talla más grande
> f: Are you ready for the exam tomorrow? ;; ¿Estás listo para el examen de mañana?
> m: I studied every day this week. I'm just worried that I won't sleep tonight. ;; Estudié todos los días esta semana. Solo me preocupa no poder dormir esta noche.
? What's the man worried about? ;; ¿Qué le preocupa al hombre?
* not sleeping ;; no dormir
- not studying enough ;; no estudiar lo suficiente
- getting up late ;; levantarse tarde

= l match ;; You will hear two friends planning a party. What will each person bring? There are three things you don't need. ;; Vas a oír a dos amigos que planean una fiesta. ¿Qué va a llevar cada persona? Hay tres cosas que no necesitas.
: cake ;; pastel
: chairs ;; sillas
: drinks ;; bebidas
: flowers ;; flores
: fruit ;; fruta
: ice ;; hielo
: a guitar ;; una guitarra
: a camera ;; una cámara
>> m: So the party is on Friday. Who's bringing what? ;; Entonces la fiesta es el viernes. ¿Quién lleva qué?
>> f: Let's see. Lin wanted to make a cake, but she's too busy. She'll bring fruit from her garden. ;; A ver. Lin quería hacer un pastel, pero está muy ocupada. Va a llevar fruta de su jardín.
>> m: Good. And Tom? Is he playing the guitar again? ;; Bien. ¿Y Tom? ¿Va a tocar la guitarra otra vez?
>> f: No, his guitar is broken. But he has a car, so he'll bring the chairs. ;; No, su guitarra está rota. Pero tiene carro, así que va a llevar las sillas.
>> m: What about your sister May? ;; ¿Y tu hermana May?
>> f: May works in a bakery now. She'll bring the cake. ;; May ahora trabaja en una panadería. Va a llevar el pastel.
>> m: Great. Paul asked me what we need. I told him flowers. ;; Muy bien. Paul me preguntó qué necesitamos. Le dije que flores.
>> f: Flowers? We already have flowers. Ask him to bring his camera. He takes good pictures. ;; ¿Flores? Ya tenemos flores. Pídele que lleve su cámara. Toma buenas fotos.
>> m: Okay, I'll tell him. And I'll bring the drinks myself. ;; Está bien, se lo digo. Y yo mismo llevo las bebidas.
>> f: Thanks, Jim. You're wonderful. ;; Gracias, Jim. Eres maravilloso.
? Lin ;; Lin
* E
? Tom ;; Tom
* B
? May ;; May
* A
? Paul ;; Paul
* H
? Jim ;; Jim
* C

@ S 10
= s say ;; The examiner asks about you. ;; El examinador pregunta por ti.
t 0 20
> m: Good morning. What's your name, and where do you live? ;; Buenos días. ¿Cómo se llama y dónde vive?
m My name is Marco, and I live in Oaxaca, in the south of Mexico. ;; Me llamo Marco y vivo en Oaxaca, en el sur de México.
> m: Do you work, or are you a student? ;; ¿Trabaja o estudia?
m I work in an office. I usually start at eight and finish at five. ;; Trabajo en una oficina. Normalmente empiezo a las ocho y termino a las cinco.
> m: What did you do last weekend? ;; ¿Qué hizo el fin de semana pasado?
m I visited my parents. We cooked together, and on Sunday we went to church. ;; Visité a mis papás. Cocinamos juntos, y el domingo fuimos a la iglesia.
> m: Tell me something about your best friend. ;; Cuénteme algo de su mejor amigo o amiga.
m My best friend is Ann. She's tall and very funny. We've known each other since school, and we like to travel together. ;; Mi mejor amiga es Ann. Es alta y muy graciosa. Nos conocemos desde la escuela, y nos gusta viajar juntos.
= s say ;; Look at the pictures of things to do on vacation. Talk with the examiner, who plays your partner. ;; Mira los dibujos de cosas para hacer en las vacaciones. Habla con el examinador, que hace de tu compañero.
t 10 40
p Fruit at the market | A mountain bus on its way up | Wooden boats on a Caribbean beach
> f: Do you like these things to do on vacation? Say why, or why not. ;; ¿Le gustan estas cosas para las vacaciones? Diga por qué sí o por qué no.
m I like the market because the food is good and you can take nice photos. I also like the bus trip. But I don't like boats, because I can't swim and I feel sick. ;; Me gusta el mercado porque la comida es buena y se pueden tomar fotos bonitas. También me gusta el viaje en autobús. Pero no me gustan los barcos, porque no sé nadar y me mareo.
t 0 25
> f: I think the beach is the best. It's cheap and quiet. What do you think? ;; Yo creo que la playa es lo mejor. Es barata y tranquila. ¿Qué piensa usted?
m You're right, it's cheap. But I think the mountains are better, because it isn't so hot there and we can walk. ;; Tiene razón, es barata. Pero creo que las montañas son mejores, porque allí no hace tanto calor y podemos caminar.
> f: Which of these do you like best? ;; ¿Cuál de estas cosas le gusta más?
m I like the bus trip best, because you can see the country and talk to people. ;; El viaje en autobús me gusta más, porque se puede ver el país y hablar con la gente.
> f: Do you prefer to go on vacation with friends or with your family? Why? ;; ¿Prefiere ir de vacaciones con amigos o con su familia? ¿Por qué?
m With friends, because we like the same things. But once a year I go to the sea with my family. ;; Con amigos, porque nos gustan las mismas cosas. Pero una vez al año voy al mar con mi familia.
> f: Where would you like to go next year? ;; ¿Adónde le gustaría ir el próximo año?
m I'd like to go to the mountains in the north, because it's cool there and I've never seen them. ;; Me gustaría ir a las montañas del norte, porque allí hace fresco y nunca las he visto.
`;
})(typeof window !== "undefined" ? window : globalThis);
