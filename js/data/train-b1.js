/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Training for the B1 practice exam: a short piece of every kind of task in it, with advice. One "@" paper is one lesson
 * (js/exam.js, train). Nothing here is taken from the exam itself. How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Spanish here. */
(function (g) {
  "use strict";
  (g.TRAIN_TEXT = g.TRAIN_TEXT || {}).B1 = `
@ r 0
= r match ;; ¿Qué anuncio es mejor para cada persona? Hay uno que no necesita. ;; Which ad is best for each person? There's one you don't need.
i — ;; Each person has two or three conditions. The right ad meets all of them; the wrong ones meet only one.
: CLASES DE BAILE. Lunes y miércoles por la noche. Para principiantes. No hace falta pareja. ;; DANCE CLASSES. Monday and Wednesday evenings. For beginners. No partner needed.
: BAILE EN LA PLAZA. Domingos por la tarde, con música en vivo. Gratuito. ;; DANCING ON THE SQUARE. Sunday afternoons, with live music. Free.
: CURSO DE BAILE AVANZADO. Sábados por la mañana. Se necesita experiencia y pareja. ;; ADVANCED DANCE COURSE. Saturday mornings. Experience and a partner needed.
? OLGA: Nunca he bailado y trabajo los fines de semana. ;; OLGA: I've never danced and I work on weekends.
* A
? PACO: Me gusta bailar con mi mujer, pero no queremos pagar. ;; PACO: I like dancing with my wife, but we don't want to pay.
* B
= r mc ;; Lea el texto y elija la respuesta correcta. ;; Read the text and choose the right answer.
i — ;; The right answer says the same in other words. If an answer repeats a whole phrase of the text, be suspicious.
~ Cuando Lola abrió su librería, todos le dijeron que era una locura. «La gente ya no lee», repetían. Diez años después, la tienda sigue abierta. Su secreto es sencillo: también vende café, y nadie tiene prisa por irse. ;; When Lola opened her bookstore, everyone told her it was madness. "People don't read anymore," they kept saying. Ten years later, the store is still open. Her secret is simple: she also sells coffee, and nobody is in a hurry to leave.
? ¿Qué pensaba la gente al principio? ;; What did people think at first?
* que el negocio no tendría éxito ;; that the business wouldn't succeed
- que el café era malo ;; that the coffee was bad
- que Lola no leía ;; that Lola didn't read
? ¿Por qué funciona la librería? ;; Why does the bookstore work?
* La gente se queda allí un rato. ;; People stay there a while.
- Los libros son baratos. ;; The books are cheap.
- Está abierta toda la noche. ;; It's open all night.
= r match ;; ¿Qué frase va en cada espacio? Hay una que no necesita. ;; Which sentence goes in each gap? There's one you don't need.
i — ;; Look at the words right after the gap: él, eso, sin embargo, por eso. They point back to the missing sentence.
# El mercado de noche ;; The night market
| El mercado cerraba a las dos de la tarde. (1) Entonces los vendedores decidieron abrir también los viernes por la noche. (2) Ahora hay música, comida y casi tanta gente como en el centro. ;; The market used to close at two in the afternoon. (1) Then the sellers decided to open on Friday nights too. (2) Now there's music, food and almost as many people as downtown.
: Los que trabajaban no podían comprar allí. ;; People who worked couldn't shop there.
: Al principio no vino casi nadie, pero siguieron adelante. ;; At first hardly anyone came, but they kept going.
: El pescado era muy fresco. ;; The fish was very fresh.
? (1)
* A
? (2)
* B
= r mc ;; Elija la palabra correcta para cada espacio. ;; Choose the right word for each gap.
i — ;; First decide whether it has happened (vino), used to happen (venía) or is only wanted (venga). Then choose.
# Un correo ;; An email
| Hola, Eva: Te escribo (1) invitarte a mi graduación. Quiero que (2) con tu familia. ;; Hi Eva, I'm writing (1) invite you to my graduation. I want you (2) with your family.
? (1)
* para
- por
- a
? (2)
* vengas
- vienes
- vendrías
@ l 0
= l mc ;; Escuche y elija la respuesta correcta. ;; Listen and choose the right answer.
i — ;; At B1 the answer is rarely said in the same words. Listen for what the person wants, not for single words.
> f: Hola, soy Nora. Te llamo porque encontré tu cartera debajo de mi sofá. No te preocupes, está todo. Mañana paso cerca de tu oficina, así que te la puedo dejar en la recepción. ;; Hi, it's Nora. I'm calling because I found your wallet under my sofa. Don't worry, everything's there. Tomorrow I'll be near your office, so I can leave it at the front desk.
? Nora quiere… ;; Nora wants to…
* devolver algo. ;; give something back.
- pedir dinero. ;; ask for money.
- comprar un sofá. ;; buy a sofa.
> m2: Este restaurante lo abrió mi padre en 1980. Yo no pensaba quedarme; quería ser músico. Pero cuando se enfermó, entré a la cocina una semana para ayudar. Ya llevo veinte años. ;; My father opened this restaurant in 1980. I wasn't planning to stay; I wanted to be a musician. But when he got sick, I went into the kitchen for a week to help. I've been here twenty years.
? ¿Por qué empezó a trabajar allí? ;; Why did he start working there?
* porque su padre lo necesitaba ;; because his father needed him
- porque le gustaba cocinar ;; because he liked cooking
- porque no encontró otro trabajo ;; because he didn't find other work
= l match ;; ¿A quién corresponde cada frase? ;; Who does each sentence fit?
i — ;; Write F, M or nothing while you listen the first time. The second time, check only the ones you weren't sure of.
: la mujer ;; the woman
: el hombre ;; the man
: ninguno de los dos ;; neither of them
>> f: ¿Vendes el carro, entonces? ;; So you're selling the car?
>> m: Sí, casi no lo uso desde que trabajo en casa. ;; Yes, I've hardly used it since I started working from home.
>> f: Yo no podría. Llevo a los niños a la escuela y luego voy a la oficina. ;; I couldn't. I take the children to school and then go to the office.
? Tiene hijos en la escuela. ;; Has children at school.
* A
? Trabaja en casa. ;; Works from home.
* B
? Quiere comprar un carro. ;; Wants to buy a car.
* C
@ w 0
= w write 60 ;; Conteste el mensaje. ;; Reply to the message.
i — ;; React first ("¡Qué buena noticia!"), then answer every question, then say goodbye. Three short paragraphs.
i — ;; Give advice in at least two ways: yo que tú + -ía, te recomiendo que + venga, deberías + verb.
~ Hola: Mi jefa me ofreció un ascenso, pero tendría que trabajar los sábados. ¿Qué hago? Pepa ;; Hi! My boss offered me a promotion, but I'd have to work Saturdays. What do I do? Pepa
? Escriba a Pepa y dele un consejo. ;; Write to Pepa and give her some advice.
. reaccione a la noticia ;; react to the news
. dé un consejo y explique por qué ;; give advice and explain why
. pregunte algo ;; ask something
m Hola, Pepa: ¡Felicidades! Te lo mereces, porque trabajas muchísimo. Yo que tú, hablaría con tu jefa antes de decidir. Quizás puedas trabajar solo dos sábados al mes, o tener libre el lunes. Si te dice que no, piensa en qué es más importante para ti: el dinero o el tiempo. ¿Qué opina tu familia? Llámame cuando quieras y lo hablamos con calma. Un beso, Marta ;; Hi Pepa, Congratulations! You deserve it, because you work so hard. If I were you, I'd talk to your boss before deciding. Maybe you can work only two Saturdays a month, or have Mondays off. If she says no, think about what's more important to you: money or time. What does your family think? Call me whenever you like and we'll talk it over calmly. A kiss, Marta
= w write 70 ;; Escriba su opinión. ;; Write your opinion.
i — ;; Four sentences make a plan: what the question is, one reason for, one against, what you think. Then fill each one out.
? ¿Deberían los niños tener teléfono? ;; Should children have phones?
. una ventaja ;; one advantage
. una desventaja ;; one disadvantage
. su opinión ;; your opinion
m Cada vez más niños tienen teléfono, y muchos padres no saben si es buena idea. Por un lado, es útil en una emergencia y permite hablar con la familia. Por otro lado, algunos niños dejan de jugar y duermen peor. En mi opinión, no es necesario antes de los doce años. Después, creo que los padres deberían poner reglas claras; por ejemplo, no usarlo en la mesa ni en la cama. Y sería bueno que ellos también las cumplieran. ;; More and more children have phones, and many parents don't know if it's a good idea. On the one hand, it's useful in an emergency and lets them talk to family. On the other hand, some children stop playing and sleep worse. In my opinion, it isn't necessary before twelve. After that, I think parents should set clear rules; for example, not using it at the table or in bed. And it would be good if they followed them too.
@ s 0
= s say ;; Hable del tema. ;; Talk about the topic.
i — ;; Plan with time: antes, entonces, ahora, en el futuro. Four tenses in two minutes show what you can do.
t 60 90
> f: Hable de un trabajo que le gustaría hacer. ;; Talk about a job you'd like to do.
m Me gustaría ser guía en un parque nacional. De niño pasaba los veranos en el bosque con mi tío, que conocía cada pájaro. Ahora trabajo en una oficina y echo de menos estar afuera. Si pudiera cambiar, estudiaría biología. Sé que ganaría menos, pero creo que sería más feliz. ;; I'd like to be a guide in a national park. As a child I spent the summers in the forest with my uncle, who knew every bird. Now I work in an office and I miss being outside. If I could change, I'd study biology. I know I'd earn less, but I think I'd be happier.
= s say ;; Describa la imagen y conteste. ;; Describe the picture and answer.
i — ;; When you don't know a word, go around it: "una cosa que sirve para…", "es como un… pero más grande".
t 0 60
p A street dressed in papel picado
> f: ¿Qué ve en la imagen? ¿Qué cree que pasa? ;; What do you see in the picture? What do you think is happening?
m Es una calle con papeles de colores. Parece que se prepara una fiesta, quizás el santo del pueblo. Supongo que por la noche habrá música y que la gente bailará en la calle. ;; It's a street with colored paper. It looks like a festival is being prepared, maybe the village saint's day. I suppose there'll be music in the evening and people will dance in the street.
= s say ;; Converse. ;; Have the conversation.
i — ;; The other person will make it difficult on purpose. Stay polite and insist: "Lo entiendo, pero…", "¿No sería posible…?"
t 0 25
> f: Lo siento, sin el recibo no podemos cambiarle los zapatos. ;; I'm sorry, without the receipt we can't exchange your shoes.
m Lo entiendo, pero los compré aquí ayer con tarjeta. ¿No sería posible comprobarlo en la computadora? ;; I understand, but I bought them here yesterday by card. Wouldn't it be possible to check on the computer?
`;
})(typeof window !== "undefined" ? window : globalThis);
