/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The training for the exam of the English course, A1. Its shape follows the public description of the LanguageCert A1 exam; the texts were written
 * for Thai Lab's English course and turned to Spanish speakers here. English first, Spanish after ";;". How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest. */
(function (g) {
  "use strict";
  const own = (g.EXAM_OWN = g.EXAM_OWN || {}), en = (own.en = own.en || { sides: ["en", "es"], EXAM: {}, TRAIN: {} });
  en.TRAIN.A1 = `
@ l 0
= l mc ;; Listen and choose the picture, number or words. ;; Escucha y elige el dibujo, el número o las palabras.
i Look at the three choices before you listen. Ask yourself how they differ, and listen for that. ;; Mira las tres opciones antes de escuchar. Pregúntate en qué se diferencian, y espera justo eso.
i In the exam you hear everything twice. The first time, find the answer. The second time, check it. ;; En el examen oyes todo dos veces. La primera vez, busca la respuesta. La segunda, compruébala.
> f: My class starts at ten o'clock. ;; Mi clase empieza a las diez en punto.
? What time is the class? ;; ¿A qué hora es la clase?
* 10:00
- 2:00
- 10:30
> m: This umbrella costs one hundred thirty. ;; Este paraguas cuesta ciento treinta.
? How much is the umbrella? ;; ¿Cuánto cuesta el paraguas?
* 130
- 113
- 103
> f2: My brother plays the guitar. ;; Mi hermano toca la guitarra.
? What does her brother play? ;; ¿Qué toca su hermano?
* 🎸
- ⚽
- 🎹
= l mc ;; Listen and choose the best answer. ;; Escucha y elige la mejor respuesta.
i Listen to the first word of the question: who, where, when, how much. The right answer fits that word. ;; Fíjate en la primera palabra de la pregunta: who, where, when, how much. La respuesta correcta va con esa palabra.
> m: Where's the bathroom? ;; ¿Dónde está el baño?
? What do you say? ;; ¿Qué contestas?
* It's behind the stairs. ;; Está detrás de la escalera.
- It's half past two. ;; Son las dos y media.
- Yes, I do. ;; Sí, me gusta.
> f: Do you like seafood? ;; ¿Le gustan los mariscos?
? What do you say? ;; ¿Qué contestas?
* Yes, very much. ;; Sí, mucho.
- At the market. ;; En el mercado.
- She's thirsty. ;; Ella tiene sed.
> m2: How old is your sister? ;; ¿Cuántos años tiene tu hermana?
? What do you say? ;; ¿Qué contestas?
* She's sixteen. ;; Tiene dieciséis años.
- She's at school. ;; Está en la escuela.
- She's happy. ;; Está contenta.
= l mc ;; Listen to the conversations and choose the right answer. ;; Escucha las conversaciones y elige la respuesta correcta.
i People often say more than one of the choices. Wait for the end: words such as "no" and "but" change the answer. ;; Muchas veces se menciona más de una opción. Espera hasta el final: palabras como «no» y «but» cambian la respuesta.
> f: Do you go to work by car? ;; ¿Vas al trabajo en carro?
> m: No, by bus. My wife takes the car. ;; No, en autobús. Mi esposa se lleva el carro.
? How does the man go to work? ;; ¿Cómo va al trabajo el hombre?
* by bus ;; en autobús
- by car ;; en carro
- by train ;; en tren
> m: Is this your dog? ;; ¿Este es tu perro?
> f: No, it's my mother's. I have a cat. ;; No, es de mi mamá. Yo tengo un gato.
? What pet does the woman have? ;; ¿Qué mascota tiene la mujer?
* a cat ;; un gato
- a dog ;; un perro
- a bird ;; un pájaro
= l mc ;; Listen to a man at a hotel. Complete the form. ;; Escucha a un hombre en un hotel. Completa el formulario.
i Forms come in the same order as the conversation. Read the headings first, so that you know what comes next. ;; El formulario va en el mismo orden que la conversación. Lee primero los títulos, y así sabes qué viene después.
>> f: Welcome! What's your name, please? ;; ¡Bienvenido! ¿Cómo se llama, por favor?
>> m: Ben. I'd like a room for two nights. ;; Ben. Quisiera un cuarto para dos noches.
>> f: Okay. How many people? ;; Muy bien. ¿Cuántas personas?
>> m: Three. My wife, my son and me. ;; Tres. Mi esposa, mi hijo y yo.
>> f: Your room number is two hundred six. ;; Su cuarto es el número doscientos seis.
? How many nights? ;; ¿Cuántas noches?
* 2
- 3
- 6
? How many people? ;; ¿Cuántas personas?
* 3
- 2
- 4
? What's the room number? ;; ¿Cuál es el número del cuarto?
* 206
- 260
- 216
@ r 0
= r mc ;; Read the short texts. Choose the word that fits. ;; Lee los textos cortos. Elige la palabra que corresponde.
i Read the whole text before you choose. The word after the gap often tells you more than the word before it. ;; Lee todo el texto antes de elegir. La palabra que va después del espacio dice a menudo más que la de antes.
~ Hello! I'm at the ___. I'm buying fruit for dinner. ;; ¡Hola! Estoy en el ___. Estoy comprando fruta para la cena.
? Which word fits? ;; ¿Qué palabra va?
* market ;; mercado
- school ;; escuela
- pool ;; piscina
~ Please ___ quiet. The baby is sleeping. ;; Por favor, ___ silencio. El bebé está durmiendo.
? Which word fits? ;; ¿Qué palabra va?
* be
- is
- are
~ I like this bag, but it's too ___. I only have fifty. ;; Me gusta esta bolsa, pero es muy ___. Solo tengo cincuenta.
? Which word fits? ;; ¿Qué palabra va?
* expensive ;; cara
- small ;; pequeña
- blue ;; azul
= r match ;; Read the text. Choose the words (A to D) that fit each gap. There's one you don't need. ;; Lee el texto. Elige las palabras (A a D) que van en cada espacio. Sobra una.
i Do the easy gaps first. Every choice is used once, so the hard ones get easier. ;; Haz primero los espacios fáciles. Cada opción se usa una sola vez, así que los difíciles se vuelven más fáciles.
# My day ;; Mi día
| I get up at six. I have breakfast with (1). Then I go to school (2). In the evening I play (3) with my friends. ;; Me levanto a las seis. Desayuno con (1). Después voy a la escuela (2). En la tarde hago (3) con mis amigos.
: by bus ;; en autobús
: my mother ;; mi mamá
: under the table ;; debajo de la mesa
: sports ;; deportes
? (1)
* B
? (2)
* A
? (3)
* D
= r match ;; Three people write about their pets. For each question, choose A, B or C. ;; Tres personas escriben sobre sus mascotas. Para cada pregunta, elige A, B o C.
i Read the question first, then look for the same idea in other words: "old" may be "fifteen years". ;; Lee primero la pregunta, y después busca la misma idea con otras palabras: «old» puede ser «fifteen years».
: Tim. My dog is black and very big. He's fifteen, so he sleeps all day. ;; Tim. Mi perro es negro y muy grande. Tiene quince años, así que duerme todo el día.
: Mina. I have two birds. They sing in the morning and I'm never late for school. ;; Mina. Tengo dos pájaros. Cantan en la mañana y nunca llego tarde a la escuela.
: Joe. I want a cat, but my father says no. I look at cats on my phone. ;; Joe. Quiero un gato, pero mi papá dice que no. Miro gatos en el teléfono.
? Whose pet is old? ;; ¿La mascota de quién es vieja?
* A
? Who doesn't have a pet? ;; ¿Quién no tiene mascota?
* C
? Who gets up because of a pet? ;; ¿Quién se levanta gracias a una mascota?
* B
= r match ;; Read the notices (A to D) and the sentences. Which notice says the same thing? There's one you don't need. ;; Lee los avisos (A a D) y las frases. ¿Qué aviso dice lo mismo? Sobra uno.
i A notice is short, a sentence is long, and the meaning is the same. Look for "only", "no" and "please". ;; El aviso es corto, la frase es larga, y el significado es el mismo. Busca «only», «no» y «please».
: No food in the classroom ;; Prohibido comer en el salón
: Closed on Mondays ;; Cerrado los lunes
: Cash only ;; Solo efectivo
: Please wash your hands ;; Por favor, lávese las manos
? You can't pay by card. ;; No puedes pagar con tarjeta.
* C
? You can't come here every day. ;; No puedes venir aquí todos los días.
* B
? You can't eat here. ;; No puedes comer aquí.
* A
@ w 0
= w write 25 ;; Write about 25 words. ;; Escribe unas 25 palabras.
i Write short sentences that you're sure of. One idea, one sentence. ;; Escribe frases cortas de las que estés seguro. Una idea, una frase.
i Check three things at the end: a capital letter at the start, a period at the end, and -s after he and she. ;; Al final revisa tres cosas: la mayúscula al empezar, el punto al terminar y la -s con he y she.
? Write about a friend. ;; Escribe sobre un amigo o una amiga.
. name and age ;; su nombre y su edad
. what he or she looks like ;; cómo es
. what you do together ;; qué hacen juntos
m My friend is Leo's sister, Lucy. She's twenty years old. She's short and has long hair. We're in the same class. On Sundays we play sports and eat noodles. I like her because she's funny. ;; Mi amiga es Lucy, la hermana de Leo. Tiene veinte años. Es baja y tiene el pelo largo. Estamos en la misma clase. Los domingos hacemos deporte y comemos fideos. Me cae bien porque es graciosa.
= w write 25 ;; Write 20 to 30 words. ;; Escribe de 20 a 30 palabras.
i A message has a beginning (Hi Tom,) and an end (See you! Ann). They're easy points. ;; Un mensaje tiene principio (Hi Tom,) y final (See you! Ann). Son puntos fáciles.
? Write a message to a friend. You can't come to class today. ;; Escribe un mensaje a un amigo. Hoy no puedes ir a clase.
. say why ;; di por qué
. ask one question ;; haz una pregunta
m Hi Tom, I can't come to class today because I'm sick. I have a headache and I want to sleep. What's the homework? Please send me a message. See you on Monday! Ann ;; Hola, Tom: hoy no puedo ir a clase porque estoy enferma. Me duele la cabeza y quiero dormir. ¿Cuál es la tarea? Por favor, mándame un mensaje. ¡Nos vemos el lunes! Ann
@ s 0
= s say ;; Answer the questions about yourself. ;; Contesta las preguntas sobre ti.
i Never answer with one word. Say the answer and one thing more: "I'm from Puebla. It's near the capital." ;; Nunca contestes con una sola palabra. Di la respuesta y algo más: «I'm from Puebla. It's near the capital.»
i If you don't understand, ask. "Can you say that again, please?" costs you nothing. ;; Si no entiendes, pregunta. «Can you say that again, please?» no te cuesta nada.
t 0 15
> f: Where do you live? ;; ¿Dónde vive?
m I live in a small town. My house is next to a school. ;; Vivo en un pueblo pequeño. Mi casa está al lado de una escuela.
> f: What do you do in the evening? ;; ¿Qué hace en la noche?
m I cook dinner, and then I watch a movie with my sister. ;; Hago la cena, y después veo una película con mi hermana.
= s say ;; The examiner plays a person. Answer, or start. ;; El examinador hace un papel. Contesta, o empieza.
i Think of three polite phrases before you begin: "Excuse me", "please" and "thank you". They fit almost everywhere. ;; Antes de empezar, piensa en tres frases amables: «Excuse me», «please» y «thank you». Sirven casi en todas partes.
t 0 15
> f: I work in a restaurant. You want to order. You start. ;; Trabajo en un restaurante. Usted quiere pedir. Empiece usted.
m Hello. I'd like soup and rice, please. How much is it? ;; Hola. Quisiera sopa y arroz, por favor. ¿Cuánto cuesta?
> f: I'm your friend. I'm very tired today. ;; Soy su amiga. Hoy estoy muy cansada.
m Oh, I'm sorry. Why are you tired? Do you want some water? ;; Ay, lo siento. ¿Por qué estás cansada? ¿Quieres agua?
= s say ;; Look at the picture and talk about it. ;; Mira el dibujo y habla de él.
i Start with the place, then the people, then what they are doing. Three sentences are enough. ;; Empieza por el lugar, sigue con las cosas o las personas, y di cómo son. Con tres frases basta.
t 0 30
p A kitchen with clay pots
> f: What can you see in this picture? ;; ¿Qué ve en este dibujo?
m This is a kitchen. I can see big pots, and the walls are yellow and blue. There aren't any people, but I think someone is making soup. ;; Es una cocina. Veo ollas grandes, y las paredes son amarillas y azules. No hay gente, pero creo que alguien está haciendo sopa.
= s say ;; Get ready for 30 seconds. Then talk for 30 seconds. ;; Prepárate 30 segundos. Después habla 30 segundos.
i Plan with question words: who, where, when, why. One sentence for each fills thirty seconds. ;; Planea con las palabras de pregunta: who, where, when, why. Una frase para cada una llena treinta segundos.
t 30 30
> f: Tell me about your family. ;; Hábleme de su familia.
m There are four people in my family. My father is a taxi driver and my mother is a nurse. I have one brother. He's tall and likes music. On Sundays we eat together. ;; Somos cuatro en mi familia. Mi papá es taxista y mi mamá es enfermera. Tengo un hermano. Es alto y le gusta la música. Los domingos comemos juntos.
`;
})(typeof window !== "undefined" ? window : globalThis);
