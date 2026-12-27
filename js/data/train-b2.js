/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Training for the B2 practice exam: a short piece of every kind of task in it, with advice. One "@" paper is one lesson
 * (js/exam.js, train). Nothing here is taken from the exam itself. How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Spanish here. */
(function (g) {
  "use strict";
  (g.TRAIN_TEXT = g.TRAIN_TEXT || {}).B2 = `
@ r 0
= r mc ;; Lea el texto y elija la respuesta correcta. ;; Read the text and choose the right answer.
i — ;; At B2 they ask what the writer thinks. Look for the small words that give it away: por desgracia, resulta que, ya hay quien…
~ Dicen que las cartas han muerto. No lo creo. Mi vecina de noventa años recibe una cada mes, y la lee en voz alta en la escalera, como si fuera el noticiero. Nosotros recibimos cien mensajes al día y no recordamos ninguno. ;; They say letters are dead. I don't believe it. My ninety-year-old neighbor receives one every month, and reads it aloud on the stairs, as if it were the news. We get a hundred messages a day and don't remember a single one.
? El autor piensa que… ;; The writer thinks that…
* una carta vale más que muchos mensajes. ;; one letter is worth more than many messages.
- su vecina hace demasiado ruido. ;; his neighbor makes too much noise.
- hay que escribir más mensajes. ;; people should write more messages.
= r match ;; ¿Quién dice cada cosa? ;; Who says each thing?
i — ;; Two people may talk about the same thing and only one says exactly this. Check every word of the statement.
: ROSA. Aprendí a conducir a los cincuenta. Mi marido decía que era tarde; hoy lo llevo yo al médico. ;; ROSA. I learned to drive at fifty. My husband said it was too late; today I take him to the doctor.
: IVÁN. Tengo licencia desde los dieciocho, pero jamás he conducido. En mi ciudad no hace falta, y me da miedo. ;; IVÁN. I've had a license since I was eighteen, but I've never driven. In my city there's no need, and it scares me.
? Alguien dudó de que lo consiguiera. ;; Someone doubted it could be done.
* A
? No usa algo que tiene. ;; Doesn't use something owned.
* B
= r mc ;; Elija la palabra correcta para cada espacio. ;; Choose the right word for each gap.
i — ;; Ask what job the word does. Does it join two ideas (aunque, sino)? Follow a verb (depender de)? Or is it the verb's form that counts?
# Una noche en el tren ;; A night on the train
| El revisor me pidió que le (1) el boleto. No lo encontraba, (2) empecé a ponerme nervioso. Si (3) sabido que estaba en el libro, habría leído un poco más. ;; The inspector asked me to (1) him my ticket. I couldn't find it, (2) I started to get nervous. If I (3) known it was in the book, I would have read a little more.
? (1)
* mostrara
- mostraba
- mostraría
? (2)
* de modo que
- a pesar de que
- con tal de que
? (3)
* hubiera
- habría
- había
@ l 0
= l mc ;; Escuche y elija la respuesta correcta. ;; Listen and choose the right answer.
i — ;; People rarely say no directly. "Me encantaría, pero…", "ya veremos" and "tengo que mirarlo" are all a no.
> m: ¿Te apuntas al viaje de septiembre? ;; Are you joining the September trip?
> f: Me encantaría, de verdad. Pero acabo de comprar una lavadora. ;; I'd love to, really. But I've just bought a washing machine.
> m: Entiendo. El año que viene, entonces. ;; I see. Next year, then.
? La mujer no va porque… ;; The woman isn't going because…
* no tiene dinero ahora. ;; she has no money right now.
- no le gusta viajar. ;; she doesn't like traveling.
- tiene mucha ropa sucia. ;; she has a lot of dirty laundry.
= l match ;; ¿Quién piensa cada cosa? ;; Who thinks each thing?
i — ;; Admitting something ("reconozco que", "es verdad que") isn't the same as agreeing. What comes after pero is the opinion.
: la mujer ;; the woman
: el hombre ;; the man
: ninguno de los dos ;; neither of them
>> f2: Reconozco que el tren es más lento, pero llego descansada. ;; I admit the train is slower, but I arrive rested.
>> m2: Yo no puedo perder seis horas. En avión es una. ;; I can't lose six hours. By plane it's one.
>> f2: Una, más dos en el aeropuerto y otra en el taxi. ;; One, plus two at the airport and another in the taxi.
? Prefiere viajar en tren. ;; Prefers to travel by train.
* A
? Lo más importante es el tiempo. ;; The most important thing is time.
* B
? El tren es más barato. ;; The train is cheaper.
* C
@ w 0
= w write 80 ;; Escriba una carta formal corta. ;; Write a short formal letter.
i — ;; Say who you are and what you want in the first two sentences. An official reads fifty of these a day.
i — ;; Politeness lives in the verbs: quisiera, le agradecería que + -ara, -iera. Never start with quiero.
~ El autobús de su calle ya no pasa los domingos. ;; The bus on your street no longer runs on Sundays.
? Escriba a la empresa de transporte. ;; Write to the transport company.
. diga quién es y qué ocurre ;; say who you are and what's happening
. explique a quién afecta ;; explain who it affects
. pida algo concreto ;; ask for something specific
m Estimados señores: Me llamo Iván Soto y soy vecino de la calle Olmo. Les escribo porque, desde el mes pasado, el autobús número siete ya no pasa los domingos. Esto afecta sobre todo a las personas mayores, que ese día visitan a su familia o van al hospital. Entiendo que haya menos pasajeros, pero para ellos no existe otra opción. Les agradecería que mantuvieran al menos dos autobuses, uno por la mañana y otro por la tarde. Quedo a la espera de su respuesta. Atentamente, Iván Soto ;; Dear Sirs, My name is Iván Soto and I live on Olmo Street. I'm writing because since last month the number seven bus no longer runs on Sundays. This affects above all older people, who visit family or go to the hospital that day. I understand that there are fewer passengers, but for them there's no other option. I would be grateful if you would keep at least two buses, one in the morning and one in the afternoon. I look forward to your reply. Sincerely, Iván Soto
= w write 80 ;; Comente estas cifras y dé su opinión. ;; Comment on these figures and give your opinion.
i — ;; Don't list every number. Pick the most surprising one, say why it may be so, and what follows from it.
? En una encuesta, el 70 % de la gente dice que no conoce a sus vecinos. ;; In a survey, 70% of people say they don't know their neighbors.
. comente la cifra ;; comment on the figure
. explique una causa y una consecuencia ;; explain one cause and one consequence
. dé su opinión ;; give your opinion
m Siete de cada diez personas no conocen a sus vecinos. La cifra parece exagerada, pero, si lo pienso, yo tampoco sé cómo se llama el hombre del quinto. Una posible causa es que nos mudamos mucho y pasamos poco tiempo en casa. La consecuencia es más grave de lo que parece: cuando alguien necesita ayuda, llama a un número y no a una puerta. En mi opinión, bastaría con empezar por lo más sencillo. Esta tarde voy a llevarle un pedazo de pastel al señor del quinto. ;; Seven out of ten people don't know their neighbors. The figure seems exaggerated, but, come to think of it, I don't know the name of the man on the fifth floor either. One possible cause is that we move a lot and spend little time at home. The consequence is more serious than it seems: when someone needs help, they call a number and don't knock on a door. In my opinion, it would be enough to start with the simplest thing. This afternoon I'm going to take the man on the fifth floor a piece of cake.
@ s 0
= s say ;; Comente las propuestas. ;; Comment on the proposals.
i — ;; Go through them in order with a pattern: qué tiene de bueno, qué tiene de malo, para quién. Then choose, and say why.
i — ;; Use the conditional: "tendría", "habría que", "podría". You're imagining, not announcing.
t 60 90
> f: Para reducir el tráfico hay tres propuestas: autobuses gratuitos, más ciclovías y trabajar desde casa. ¿Cuál le parece mejor? ;; To reduce traffic there are three proposals: free buses, more bike lanes and working from home. Which do you think is best?
m Los autobuses gratuitos ayudarían a mucha gente, aunque alguien tendría que pagarlos con impuestos. Las ciclovías son más baratas y mejoran la salud, pero no sirven para quien vive lejos. Trabajar desde casa reduciría el tráfico de inmediato; sin embargo, solo es posible en algunos empleos. Yo empezaría por los autobuses, siempre que pasaran cada diez minutos. ;; Free buses would help a lot of people, although someone would have to pay for them through taxes. Bike lanes are cheaper and improve health, but they're no use to people who live far away. Working from home would cut traffic immediately; however, it's only possible in some jobs. I'd start with the buses, provided they ran every ten minutes.
= s say ;; Imagine la situación y conteste. ;; Imagine the situation and answer.
i — ;; Tell a story: antes, de repente, ahora, quizás. Guess with habrá, será, quizás + switched form.
t 30 90
p A quiet courtyard with a pool
> f: Dos personas acaban de tener una discusión en este lugar. ¿Qué habrá pasado? ;; Two people have just had an argument in this place. What can have happened?
m Quizás sean dos hermanos que han heredado la casa. Uno querrá venderla y el otro no soportará la idea. Habrán crecido jugando en este patio. Ahora están callados, mirando el agua. Ojalá encuentren una solución; por ejemplo, alquilarla durante un año y decidir después con calma. ;; Maybe they're two brothers who have inherited the house. One must want to sell it and the other can't stand the idea. They must have grown up playing in this courtyard. Now they're silent, looking at the water. I hope they find a solution; for example, renting it out for a year and deciding later, calmly.
`;
})(typeof window !== "undefined" ? window : globalThis);
