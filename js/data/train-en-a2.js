/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The training for the exam of the English course, A2. Its shape follows the public description of the LanguageCert A2 exam; the texts were written
 * for Thai Lab's English course and turned to Spanish speakers here. English first, Spanish after ";;". How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest. */
(function (g) {
  "use strict";
  const own = (g.EXAM_OWN = g.EXAM_OWN || {}), en = (own.en = own.en || { sides: ["en", "es"], EXAM: {}, TRAIN: {} });
  en.TRAIN.A2 = `
@ l 0
= l mc ;; Listen and choose the right picture. ;; Escucha y elige el dibujo correcto.
i All three things are usually mentioned. Ask which one is true now, or which one they chose in the end. ;; Casi siempre se mencionan las tres cosas. Pregúntate cuál es verdad ahora, o cuál eligieron al final.
> f: Are we going camping this weekend? ;; ¿Vamos a acampar este fin de semana?
> m: There's going to be a storm. Let's see a movie instead. ;; Va a haber una tormenta. Mejor vamos a ver una película.
> f: Okay. I'll buy the tickets. ;; Está bien. Yo compro los boletos.
? What will they do? ;; ¿Qué van a hacer?
* 🎬
- ⛺
- 🏊
> m: Did you bring your camera? ;; ¿Trajiste la cámara?
> f: No, I forgot it. But I have my phone and an umbrella. ;; No, se me olvidó. Pero tengo el teléfono y un paraguas.
? What did the woman forget? ;; ¿Qué olvidó la mujer?
* 📷
- 📱
- ☂
= l gap ;; Listen to a message about a trip. Write one word or a number in each gap. ;; Escucha un mensaje sobre un paseo. Escribe una palabra o un número en cada espacio.
i Before you listen, decide what each gap needs: a time, a price, a place, a name. ;; Antes de escuchar, piensa qué necesita cada espacio: una hora, un precio, un lugar, un nombre.
i Write exactly the word you hear. One word is enough, and you may write numbers as digits. ;; Escribe exactamente la palabra que oyes. Basta una, y los números se pueden escribir con cifras.
# River trip ;; Paseo por el río
>> f: Hello, everyone. Our river trip is on Sunday. ;; Hola a todos. Nuestro paseo por el río es el domingo.
>> f: We meet in front of the bakery at seven fifteen in the morning. ;; Nos encontramos delante de la panadería a las siete y cuarto de la mañana.
>> f: The trip costs three hundred fifty for each person. Please bring a hat. ;; El paseo cuesta trescientos cincuenta por persona. Por favor, traigan sombrero.
? Meet in front of the ___ ;; Nos encontramos delante de la ___
+ bakery ;; panadería
? Price: ___ ;; Precio: ___
+ 350 / three hundred fifty ;; 350
? Bring a ___ ;; Traer un ___
+ hat ;; sombrero
= l mc ;; Listen to two friends talking about a party. Choose the right answer. ;; Escucha a dos amigos que hablan de una fiesta. Elige la respuesta correcta.
i The questions follow the order of the conversation. If you miss one, let it go and wait for the next. ;; Las preguntas siguen el orden de la conversación. Si pierdes una, déjala y espera la siguiente.
>> m: Why didn't you come to the party last night? ;; ¿Por qué no viniste a la fiesta anoche?
>> f: I wanted to, but my baby was sick, so I stayed at home. How was it? ;; Quería ir, pero mi bebé estaba enfermo, así que me quedé en casa. ¿Qué tal estuvo?
>> m: The music was wonderful, but there wasn't enough food. ;; La música fue maravillosa, pero no había suficiente comida.
>> f: Oh no! When is the next one? ;; ¡Ay, no! ¿Cuándo es la próxima?
>> m: Next month, at my office. Bring your husband too. ;; El mes que viene, en mi oficina. Trae también a tu esposo.
? Why did the woman stay at home? ;; ¿Por qué se quedó en casa la mujer?
* Her child was ill. ;; Su hijo estaba enfermo.
- She was tired. ;; Estaba cansada.
- She forgot about the party. ;; Se le olvidó la fiesta.
? What was the problem at the party? ;; ¿Qué problema hubo en la fiesta?
* the food ;; la comida
- the music ;; la música
- the guests ;; los invitados
? Where will the next party be? ;; ¿Dónde va a ser la próxima fiesta?
* at the man's office ;; en la oficina del hombre
- at the woman's house ;; en la casa de la mujer
- in a restaurant ;; en un restaurante
= l match ;; Listen to two people talking about their family. What does each person do in his or her free time? There are two you don't need. ;; Escucha a dos personas que hablan de su familia. ¿Qué hace cada uno en su tiempo libre? Hay dos que no necesitas.
i Cross out each choice as you use it. The people come in the same order as the questions. ;; Tacha cada opción cuando la uses. Las personas aparecen en el mismo orden que las preguntas.
: cooking ;; cocinar
: swimming ;; nadar
: playing the guitar ;; tocar la guitarra
: reading ;; leer
: taking photos ;; tomar fotos
>> f: What does your father do on weekends? ;; ¿Qué hace tu papá los fines de semana?
>> m: He used to swim, but now he's always in the kitchen. He tries a new recipe every week. ;; Antes nadaba, pero ahora siempre está en la cocina. Prueba una receta nueva cada semana.
>> f: And your sister? ;; ¿Y tu hermana?
>> m: She got a camera for her birthday, so she's always outside with it. ;; Le regalaron una cámara por su cumpleaños, así que siempre anda afuera con ella.
>> f: And your brother? He loves music, doesn't he? ;; ¿Y tu hermano? Le encanta la música, ¿no?
>> m: He likes to listen, but what he really does all day is read. ;; Le gusta escuchar, pero lo que de verdad hace todo el día es leer.
? Father ;; Papá
* A
? Sister ;; Hermana
* E
? Brother ;; Hermano
* D
@ r 0
= r mc ;; Read the short texts. What does each one say? ;; Lee los textos cortos. ¿Qué dice cada uno?
i The wrong choices use the same words as the text. Choose by meaning, not by the words you recognize. ;; Las opciones falsas usan las mismas palabras que el texto. Elige por el significado, no por las palabras que reconoces.
~ Ann, your sister called. She'll be an hour late. Can you start dinner without her? Dad ;; Ann: llamó tu hermana. Va a llegar una hora tarde. ¿Puedes empezar la cena sin ella? Papá
? What does Dad want Ann to do? ;; ¿Qué quiere papá que haga Ann?
* begin to cook ;; empezar a cocinar
- call her sister ;; llamar a su hermana
- wait for an hour ;; esperar una hora
~ FOR SALE: child's bicycle, one year old. My son is too tall for it now! Call Luis. ;; SE VENDE: bicicleta de niño, de un año. ¡Mi hijo ya está muy alto para ella! Llame a Luis.
? Why is Luis selling the bicycle? ;; ¿Por qué vende la bicicleta Luis?
* His son has grown. ;; Su hijo creció.
- It's broken. ;; Está rota.
- He wants a car. ;; Quiere un carro.
= r match ;; Three people write about a trip. For each question, choose A, B or C. ;; Tres personas escriben sobre un viaje. Para cada pregunta, elige A, B o C.
i Underline the key word in the question: "first", "alone", "money". Then look for it in all three texts. ;; Subraya la palabra clave de la pregunta: «first», «alone», «money». Después búscala en los tres textos.
: Nina. I went to the mountains by myself. At first I was afraid, but the people were kind. I spent almost nothing, because a family let me stay with them. ;; Nina. Fui sola a las montañas. Al principio tenía miedo, pero la gente era amable. No gasté casi nada, porque una familia me dejó quedarme con ellos.
: Paul. We took the night train to the beach. My little brother had never seen the sea, and he ran into it with his shoes on! ;; Paul. Tomamos el tren de la noche a la playa. Mi hermano menor nunca había visto el mar, ¡y se metió corriendo con los zapatos puestos!
: Marco. The hotel was wonderful, but the weather wasn't. It rained for five days. We played cards and ate too much. ;; Marco. El hotel era maravilloso, pero el tiempo no. Llovió cinco días. Jugamos cartas y comimos demasiado.
? Who had bad weather? ;; ¿A quién le tocó mal tiempo?
* C
? Who traveled alone? ;; ¿Quién viajó solo?
* A
? Who writes about somebody's first time? ;; ¿Quién escribe sobre la primera vez de alguien?
* B
= r mc ;; Read the text and choose the best word for each gap. ;; Lee el texto y elige la mejor palabra para cada espacio.
i Put each choice into the sentence and read it to yourself. Only one sounds right with the words around it. ;; Pon cada opción en la frase y léela en voz baja. Solo una suena bien con las palabras de al lado.
# The gecko ;; La lagartija
| Geckos are small animals that (1) in many Mexican houses. They come out at night to (2) insects, so most people are happy to have them. A gecko can walk (3) a wall and even across the ceiling. ;; Las lagartijas son animales pequeños que (1) en muchas casas mexicanas. Salen de noche a (2) insectos, así que casi todos están contentos de tenerlas. Una lagartija puede caminar (3) por una pared y hasta por el techo.
? (1)
* live
- sit down
- grow
? (2)
* catch
- drink
- keep
? (3)
* up
- in
- between
= r gap ;; Read the message. Write ONE word in each gap. ;; Lee el mensaje. Escribe UNA palabra en cada espacio.
i The missing words are the little ones: is, was, to, at, for, the, a, are, you, much. ;; Las palabras que faltan son las pequeñas: is, was, to, at, for, the, a, are, you, much.
| Hi Bee, thanks (1) your email. I'm sorry I didn't write sooner, but I (2) been very busy. Would you like (3) come to my house on Saturday? See you, Joy ;; Hola, Bee: gracias (1) tu correo. Perdona que no te escribiera antes, pero (2) estado muy ocupada. ¿Te gustaría (3) venir a mi casa el sábado? Nos vemos, Joy
? (1)
+ for
? (2)
+ have
? (3)
+ to
@ w 0
= w write 25 ;; Write 25 words or more. ;; Escribe 25 palabras o más.
i Answer every point, one after the other. A missing point costs more than a spelling mistake. ;; Contesta todos los puntos, uno por uno. Un punto olvidado cuesta más que una falta de ortografía.
? Your friend Pat wants to visit you next weekend. Write an email to Pat. ;; Tu amigo Pat quiere visitarte el próximo fin de semana. Escríbele un correo a Pat.
. say you're happy ;; di que estás contento
. say how to get to your house ;; di cómo llegar a tu casa
. suggest something to do ;; propón algo para hacer
m Hi Pat, I'm so happy that you're coming! Take the train to the last station and call me. My house is five minutes from there. On Saturday we can go to the night market and eat seafood. Do you like insects? Ha ha! See you soon, Ann ;; Hola, Pat: ¡qué alegría que vengas! Toma el tren hasta la última estación y llámame. Mi casa está a cinco minutos de allí. El sábado podemos ir al mercado nocturno y comer mariscos. ¿Te gustan los insectos? ¡Ja, ja! Nos vemos pronto, Ann
= w write 35 ;; Look at the three pictures. Write the story they show, in 35 words or more. ;; Mira los tres dibujos. Escribe la historia que cuentan, en 35 palabras o más.
i Write at least one sentence for each picture, all in the past, and join them: first, then, suddenly, in the end. ;; Escribe por lo menos una frase para cada dibujo, todas en pasado, y únelas: first, then, suddenly, in the end.
p A mountain bus on its way up | Fruit at the market | Wooden boats on a Caribbean beach
? Write the story. ;; Escribe la historia.
. one sentence or more for each picture ;; una frase o más para cada dibujo
. how it ended ;; cómo terminó
m Last month Tom and his sister went on a trip by bus. In the morning they visited a market and bought fruit. In the afternoon they went to the beach and got on a boat. Suddenly it started to rain, and the boat was full of water. In the end they walked back to the hotel with wet shoes! ;; El mes pasado Tom y su hermana se fueron de viaje en autobús. En la mañana visitaron un mercado y compraron fruta. En la tarde fueron a la playa y se subieron a un barco. De repente empezó a llover, y el barco se llenó de agua. ¡Al final volvieron al hotel caminando con los zapatos mojados!
@ s 0
= s say ;; Answer the questions about yourself. ;; Contesta las preguntas sobre ti.
i Answer, give a reason with "because", then add an example. That's three sentences. ;; Contesta, da una razón con «because» y añade un ejemplo. Ya son tres frases.
t 0 20
> m: What do you like to do on weekends? ;; ¿Qué le gusta hacer los fines de semana?
m I like to stay at home, because I'm busy all week. I cook something new, and in the evening I call my parents. ;; Me gusta quedarme en casa, porque estoy ocupado toda la semana. Cocino algo nuevo, y en la noche llamo a mis papás.
> m: Tell me about a trip you enjoyed. ;; Cuénteme de un viaje que le gustó.
m Last year I went to an island with my friends. We swam every day and ate seafood. The view from our room was wonderful. ;; El año pasado fui a una isla con mis amigos. Nadamos todos los días y comimos mariscos. La vista desde nuestro cuarto era maravillosa.
= s say ;; Look at the pictures. Talk with the examiner, who plays your partner. ;; Mira los dibujos. Habla con el examinador, que hace de tu compañero.
i Talk about every picture, not only your favorite. Compare: cheaper, more interesting, better for children. ;; Habla de todos los dibujos, no solo del que más te gusta. Compara: cheaper, more interesting, better for children.
i Ask your partner too: "What do you think?" It earns points for conversation. ;; Pregúntale también a tu compañero: «What do you think?» Da puntos por conversar.
t 10 40
p Coffee by the window | Wooden boats on a Caribbean beach | Fruit at the market
> f: Here are some things to do on a day off. Which do you like, and why? ;; Aquí hay unas cosas para hacer en un día libre. ¿Cuáles le gustan, y por qué?
m I like the beach, because it's good for you and it costs nothing. The café is quieter, but it's more expensive. The market is fun if you're hungry. What do you think? ;; Me gusta la playa, porque es buena para la salud y no cuesta nada. El café es más tranquilo, pero es más caro. El mercado es divertido si tienes hambre. ¿Qué piensa usted?
`;
})(typeof window !== "undefined" ? window : globalThis);
