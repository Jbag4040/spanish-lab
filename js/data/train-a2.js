/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Training for the A2 practice exam: a short piece of every kind of task in it, with advice. One "@" paper is one lesson
 * (js/exam.js, train). Nothing here is taken from the exam itself. How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Spanish here. */
(function (g) {
  "use strict";
  (g.TRAIN_TEXT = g.TRAIN_TEXT || {}).A2 = `
@ r 0
= r mc ;; Lea el texto y elija la respuesta correcta. ;; Read the text and choose the right answer.
i — ;; All three answers use words from the text, so a word you recognize proves nothing. Find the sentence and read all of it.
i — ;; Watch the tense: "vivía" is before, "vive" is now. Wrong answers are often true of the other time.
~ Hola, Marta: Ya estoy en Bogotá. El viaje fue largo, porque el avión salió con tres horas de retraso. Al principio extrañaba mucho a mi familia, pero ahora estoy mejor. Trabajo en una librería, aunque estudié para periodista. Un abrazo, Luis ;; Hi Marta, I'm in Bogotá now. The trip was long, because the plane left three hours late. At first I missed my family a lot, but I'm better now. I work at a bookstore, although I studied to be a reporter. A hug, Luis
? ¿Por qué fue largo el viaje? ;; Why was the trip long?
* por un retraso ;; because of a delay
- porque se perdió ;; because he got lost
- porque fue en autobús ;; because he went by bus
? ¿Dónde trabaja Luis ahora? ;; Where does Luis work now?
* en una tienda de libros ;; in a book shop
- en un periódico ;; at a newspaper
- en un aeropuerto ;; at an airport
~ OFERTA. Todos los zapatos de invierno, a mitad de precio hasta el domingo. No se cambian ni se devuelven. ;; SALE. All winter shoes, half price until Sunday. No exchanges or returns.
? Si compras estos zapatos… ;; If you buy these shoes…
* no puedes devolverlos. ;; you can't return them.
- pagas más el domingo. ;; you pay more on Sunday.
- puedes cambiarlos en verano. ;; you can exchange them in summer.
= r match ;; Lea los textos. ¿Quién dice cada cosa? ;; Read the texts. Who says each thing?
i — ;; Read the statements first and mark one word in each. Then read each text once, looking only for those ideas.
: INÉS. De niña odiaba el deporte. Ahora corro cada mañana, porque mi doctora me lo recomendó. ;; INÉS. As a child I hated sports. Now I run every morning, because my doctor recommended it.
: PABLO. Jugaba al básquetbol en la escuela, pero me rompí una pierna y lo dejé. ;; PABLO. I played basketball at school, but I broke a leg and gave it up.
: SARA. Nado desde los cuatro años. Mi papá era profesor de natación y me enseñó. ;; SARA. I've been swimming since I was four. My dad was a swimming teacher and taught me.
? Ya no hace deporte. ;; Doesn't do sports anymore.
* B
? Hace deporte por su salud. ;; Does sports for health reasons.
* A
? Aprendió con alguien de su familia. ;; Learned with someone in the family.
* C
@ l 0
= l mc ;; Escuche y elija la respuesta correcta. ;; Listen and choose the right answer.
i — ;; People change their minds: "quería… pero", "al final", "mejor". What counts is the last thing they decide.
i — ;; You hear it twice, with a pause. Use the pause to cross out one answer.
> f: ¿Vamos al cine esta noche? ;; Shall we go to the movies tonight?
> m: Quería ir, pero estoy muy cansado. ¿Vemos algo en casa? ;; I wanted to, but I'm really tired. Shall we watch something at home?
> f: De acuerdo. Yo preparo la cena. ;; All right. I'll make dinner.
? ¿Dónde van a pasar la noche? ;; Where are they going to spend the evening?
* 🏠
- 🎬
- 🍽️
> m2: La biblioteca de la calle Mayor está cerrada hasta el lunes, porque están pintando las paredes. Los libros se pueden devolver en la recepción del museo. ;; The library on Mayor Street is closed until Monday, because the walls are being painted. Books can be returned at the front desk of the museum.
? ¿Por qué está cerrada la biblioteca? ;; Why is the library closed?
* porque la están pintando ;; because it's being painted
- porque es feriado ;; because it's a holiday
- porque se mudó ;; because it moved
= l match ;; Escuche. ¿A quién corresponde cada frase? ;; Listen. Who does each sentence fit?
i — ;; "Neither" is a real answer. If you didn't hear it from either person, it's C.
: la mujer ;; the woman
: el hombre ;; the man
: ninguno de los dos ;; neither of them
>> f: ¿Qué tal el fin de semana? ;; How was your weekend?
>> m: Muy tranquilo. Me quedé en casa y arreglé la ducha. ¿Y tú? ;; Very quiet. I stayed home and fixed the shower. And you?
>> f: Yo fui a la boda de una amiga. ¡Bailé hasta la madrugada! ;; I went to a friend's wedding. I danced until the small hours!
? Trabajó en su casa. ;; Did some work at home.
* B
? Fue a una fiesta. ;; Went to a party.
* A
? Viajó a otro país. ;; Traveled to another country.
* C
@ w 0
= w write 40 ;; Lea el mensaje y conteste. ;; Read the message and reply.
i — ;; Answer every question in the message, in its order. A missing point costs more than a missing accent.
i — ;; Join your sentences: porque, pero, por eso, después, cuando. That's what lifts a text from A1 to A2.
~ Hola: El sábado es la fiesta de Ana. ¿Vas a ir? ¿Qué le compramos? ¿Cómo vamos? Leo ;; Hi! Ana's party is on Saturday. Are you going? What shall we buy her? How shall we get there? Leo
? Escriba a Leo. ;; Write to Leo.
. diga si va ;; say if you're going
. proponga un regalo ;; suggest a present
. diga cómo pueden ir ;; say how you can get there
m Hola, Leo: Claro que voy, porque Ana es mi mejor amiga. Podemos comprarle un libro o una bufanda. Creo que la bufanda es mejor, porque ella siempre tiene frío. Mi hermano nos puede llevar en su carro. Salimos a las siete, ¿de acuerdo? Hasta el sábado. Sofía ;; Hi Leo, Of course I'm going, because Ana is my best friend. We can buy her a book or a scarf. I think the scarf is better, because she's always cold. My brother can take us in his car. We'll leave at seven, okay? See you on Saturday. Sofía
= w write 40 ;; Escriba un texto corto. ;; Write a short text.
i — ;; For a story: how things were (hacía sol, éramos tres), what happened (llegó, perdimos), how you felt (fue increíble).
? Hable de un día especial. ;; Write about a special day.
. cuándo y dónde fue ;; when and where it was
. qué hizo ;; what you did
. cómo se sintió ;; how you felt
m El mes pasado celebramos los ochenta años de mi abuela. Hacía mucho sol y éramos treinta personas en el jardín. Mi tío cocinó y mi prima tocó la guitarra. Al final mi abuela lloró de alegría. Fue un día increíble y yo estaba muy feliz. ;; Last month we celebrated my grandma's eightieth birthday. It was very sunny and there were thirty of us in the yard. My uncle cooked and my cousin played the guitar. At the end my grandma cried with joy. It was an incredible day and I was very happy.
@ s 0
= s say ;; Hable del tema. ;; Talk about the topic.
i — ;; Two minutes is long. Plan four parts: now, before, why, and what you'd like in the future.
i — ;; Stuck? Say "bueno…", "creo que…", "por ejemplo…", and go on. Silence costs more than a small mistake.
t 60 60
> f: Hable de su trabajo o de sus estudios. ;; Talk about your work or your studies.
m Soy enfermero desde hace tres años. Trabajo en un hospital grande y me gusta, porque ayudo a la gente. Antes trabajaba en una tienda, pero era muy aburrido. Lo malo es el horario: a veces trabajo de noche. En el futuro me gustaría trabajar con niños. ;; I've been a nurse for three years. I work at a big hospital and I like it, because I help people. Before, I worked in a store, but it was very boring. The bad thing is the schedule: sometimes I work nights. In the future I'd like to work with children.
= s say ;; Describa la imagen. ;; Describe the picture.
i — ;; Where, who, what they're doing (está comprando…), and what you think: "creo que", "quizás", "parece". Then add something of your own.
t 30 60
p A kitchen with clay pots
> f: ¿Qué ve en esta imagen? ;; What do you see in this picture?
m Es una cocina antigua. Hay muchas ollas y una mesa de madera. No hay nadie, pero parece que alguien está preparando la comida. Creo que es una casa en el campo. Mi abuela tenía una cocina parecida, y allí siempre hacía calor. ;; It's an old kitchen. There are lots of pots and a wooden table. There's nobody there, but it looks like someone is making food. I think it's a house in the countryside. My grandma had a similar kitchen, and it was always hot in there.
= s say ;; Converse. ;; Have the conversation.
i — ;; Listen for the problem and solve it: ask, suggest, say no kindly. "Lo siento, pero…", "¿Qué tal si…?", "Me gustaría…".
t 0 25
> f: Hola, compré esta lámpara aquí ayer y no funciona. ¿Qué hacemos? ;; Hi, I bought this lamp here yesterday and it doesn't work. What shall we do?
m Lo siento mucho. ¿Tiene el recibo? Le puedo dar otra lámpara o devolverle el dinero. ;; I'm very sorry. Do you have the receipt? I can give you another lamp or give you your money back.
> f: Prefiero otra lámpara, pero de otro color. ;; I'd rather have another lamp, but in another color.
m Claro. Tenemos una azul y una blanca. ¿Cuál le gusta más? ;; Of course. We have a blue one and a white one. Which do you like better?
`;
})(typeof window !== "undefined" ? window : globalThis);
