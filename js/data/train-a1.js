/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Training for the A1 practice exam: a short piece of every kind of task in it, with advice, and the answers after each part. One "@"
 * paper is one lesson (js/exam.js, train). Nothing here is taken from the exam itself, or it would no longer measure anything.
 * How the lines work: js/exams.js. NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Spanish here. */
(function (g) {
  "use strict";
  (g.TRAIN_TEXT = g.TRAIN_TEXT || {}).A1 = `
@ r 0
= r mc ;; Lea el correo y elija la respuesta correcta. ;; Read the email and choose the right answer.
i — ;; Read the questions first. Then you know what to look for, and you can skip the words you don't know.
i — ;; The answers come in the same order as the text.
~ Hola, Diego: Te escribo desde Lima. Estoy en la casa de mis tíos. Mi tío es policía y mi tía trabaja en una panadería. Todos los días desayunamos pan fresco. En la mañana visito la ciudad, y en la tarde juego con mis primos. El viernes vamos a la playa en autobús. Vuelvo el domingo. Un abrazo, Marta ;; Hi Diego, I'm writing to you from Lima. I'm at my aunt and uncle's house. My uncle is a police officer and my aunt works at a bakery. We have fresh bread for breakfast every day. In the morning I visit the city, and in the afternoon I play with my cousins. On Friday we're going to the beach by bus. I'm coming back on Sunday. A hug, Marta
? ¿Con quién está Marta? ;; Who is Marta with?
* con su familia ;; with her family
- con Diego ;; with Diego
- con su clase ;; with her class
? ¿Dónde trabaja su tía? ;; Where does her aunt work?
* 🥖
- 🚓
- 🏖️
? ¿Qué día vuelve Marta? ;; What day is Marta coming back?
* el domingo ;; Sunday
- el viernes ;; Friday
- hoy ;; today
= r match ;; ¿Qué texto corresponde a cada frase? Hay uno que no necesita. ;; Which text goes with each sentence? There's one you don't need.
i — ;; The sentence says the same thing in other words. "Solo efectivo" is "no puedes pagar con tarjeta".
i — ;; Do the easy ones first and cross them out.
: FARMACIA. Abierta todo el día, también los domingos. ;; PHARMACY. Open all day, Sundays too.
: Hoy no hay clase. El profesor está enfermo. ;; No class today. The teacher is sick.
: Está prohibido fumar en el edificio. ;; No smoking in the building.
: Se vende sofá gris. Muy barato. ;; Gray sofa for sale. Very cheap.
? Aquí puedes comprar medicina el fin de semana. ;; You can buy medicine here on the weekend.
* A
? Los estudiantes pueden volver a casa. ;; The students can go home.
* B
? Solo puedes hacer esto afuera. ;; You can only do this outside.
* C
= r match ;; ¿Qué anuncio es bueno para cada persona? Hay uno que no necesita. ;; Which notice is good for each person? There's one you don't need.
i — ;; Find what the person needs, then look for that one thing: a day, a price, an age.
: CLASES DE TENIS para niños de seis a diez años. ;; TENNIS LESSONS for children aged six to ten.
: HOTEL SOL. Aceptamos perros y gatos. ;; HOTEL SOL. We accept dogs and cats.
: CINE: película en inglés, sábado a las ocho. ;; MOVIES: film in English, Saturday at eight.
: Busco cocinero para restaurante italiano. ;; Looking for a cook for an Italian restaurant.
? ANA: Voy de viaje con mi perro. ;; ANA: I'm going on a trip with my dog.
* B
? LUIS: Quiero escuchar inglés el fin de semana. ;; LUIS: I want to hear English on the weekend.
* C
? ROSA: Mi hijo tiene ocho años y le gusta el deporte. ;; ROSA: My son is eight and likes sports.
* A
@ l 0
= l mc ;; Escuche y elija la imagen correcta. ;; Listen and choose the right picture.
i — ;; You hear everything twice. The first time, find the answer. The second time, check it.
i — ;; Often you hear two of the three pictures. Listen for no, pero, mejor and prefiero: the answer comes after them.
> f: ¿Quieres helado de postre? ;; Do you want ice cream for dessert?
> m: No, gracias. Prefiero fruta. ;; No, thanks. I prefer fruit.
? ¿Qué quiere el hombre? ;; What does the man want?
* 🍎
- 🍦
- 🍰
> m2: ¿Tu hermana es enfermera? ;; Is your sister a nurse?
> f2: No, es maestra. Mi mamá es enfermera. ;; No, she's a teacher. My mom's a nurse.
? ¿Qué es la hermana? ;; What does the sister do?
* 👩‍🏫
- 👩‍⚕️
- 👩‍🍳
= l match ;; Escuche los mensajes. ¿Qué imagen corresponde a cada uno? Hay una que no necesita. ;; Listen to the messages. Which picture goes with each one? There's one you don't need.
i — ;; Look at the pictures before you listen, and say each one in Spanish to yourself.
: 🚕
: 🎬
: ☀️
> f: Hoy hace mucho calor. Vamos a la playa. ;; It's really hot today. Let's go to the beach.
? Mensaje 1 ;; Message 1
* C
> m: La película empieza a las nueve. Tengo tu boleto. ;; The movie starts at nine. I have your ticket.
? Mensaje 2 ;; Message 2
* B
= l match ;; Escuche a Elena y una cada persona con la frase correcta. Hay una que no necesita. ;; Listen to Elena and match each person with the right sentence. There's one you don't need.
i — ;; The sentences use other words than the recording. "Es doctora" can be "trabaja en un hospital".
: Vive en el campo. ;; Lives in the countryside.
: Está casado. ;; Is married.
: Estudia en la noche. ;; Studies at night.
>> f2: Mi hermano Pablo tiene esposa y dos hijos. ;; My brother Pablo has a wife and two children.
>> f2: Mi amiga Rosa trabaja en el día, y a las siete va a la universidad. ;; My friend Rosa works during the day, and at seven she goes to the university.
? Pablo
* B
? Rosa
* C
= l match ;; Escuche la conversación y complete las frases. Hay una que no necesita. ;; Listen to the conversation and complete the sentences. There's one you don't need.
i — ;; Read the sentences first. A gap before "pesos" needs a number, a gap after "a las" needs a time.
: cuatro ;; four
: una sopa ;; a soup
: el agua ;; the water
>> m: Buenas noches. Una mesa para cuatro personas, por favor. ;; Good evening. A table for four people, please.
>> f: Claro. ¿Qué van a pedir? ;; Of course. What will you have?
>> m: Para mí, la sopa de tomate. ;; For me, the tomato soup.
? Son ___ personas. ;; There are ___ of them.
* A
? El hombre pide ___. ;; The man orders ___.
* B
@ w 0
= w write 20 ;; Complete el formulario. ;; Fill in the form.
i — ;; In a form, short answers are right: "Edad: veinte años". Write numbers in words if you know them; it counts as Spanish.
i — ;; Nombre is your first name, apellido your last name.
? Quiere una tarjeta de la biblioteca. Escriba sus datos. ;; You want a library card. Write your details.
. nombre y apellido ;; first and last name
. dirección y teléfono ;; address and phone
. qué libros le gustan ;; what books you like
m Nombre: Tom. Apellido: Brown. Dirección: calle Mayor, número siete. Teléfono: cinco, cinco, tres, ocho. Me gustan los libros de historia y las revistas de viajes. ;; Name: Tom. Last name: Brown. Address: 7 Mayor Street. Phone: five, five, three, eight. I like history books and travel magazines.
= w write 30 ;; Escriba un mensaje. ;; Write a message.
i — ;; A message has a hello, "Hola, Ana:", and a goodbye, "Un abrazo" or "Hasta luego". They're easy points.
i — ;; Write one short sentence for each point in the list, and check: el or la? one or many?
? No puede ir a clase hoy. Escriba a un compañero. ;; You can't go to class today. Write to a classmate.
. diga por qué ;; say why
. pregunte algo sobre la clase ;; ask something about the class
. diga cuándo vuelve ;; say when you'll be back
m Hola, Marco: Hoy no puedo ir a clase, porque estoy enferma. Me duele la cabeza y tengo fiebre. ¿Cuál es la tarea? ¿Me mandas un mensaje, por favor? Vuelvo el lunes. Gracias y hasta luego. Ana ;; Hi Marco, I can't come to class today, because I'm sick. My head hurts and I have a fever. What's the homework? Could you send me a message, please? I'll be back on Monday. Thanks, and see you later. Ana
@ s 0
= s say ;; Hable de usted. ;; Talk about yourself.
i — ;; Always the same order: name, age, where from, where you live, work, languages, what you like. Learn it like a song.
i — ;; One idea, one short sentence. Short and right is better than long and wrong.
t 30 40
> f: Hable de usted. ;; Talk about yourself.
m Me llamo Kim. Tengo veintiún años. Soy de Canadá y vivo en Lima. Soy estudiante. Hablo inglés y francés, y ahora aprendo español. Me gusta leer y nadar. ;; My name is Kim. I'm twenty-one. I'm from Canada and I live in Lima. I'm a student. I speak English and French, and now I'm learning Spanish. I like reading and swimming.
= s say ;; Hable de su ciudad. ;; Talk about your city.
i — ;; Plan with question words: ¿dónde?, ¿cómo?, ¿qué hay?, ¿qué te gusta? One sentence for each is enough.
t 30 40
> f: Hable de su ciudad. ;; Talk about your city.
m Vivo en una ciudad grande, en el sur del país. Hay un río, muchos parques y un museo famoso. En verano hace mucho calor. Me gusta el centro, porque hay música en la calle. ;; I live in a big city in the south of the country. There's a river, lots of parks and a famous museum. It's very hot in summer. I like downtown, because there's music in the street.
= s say ;; Converse. ;; Talk with the examiner.
i — ;; Didn't understand? "¿Puede repetir, por favor?" costs you nothing.
i — ;; The examiner says usted, so ask back with usted: ¿De dónde es usted?
t 0 20
> f: ¿Tiene usted hermanos? ;; Do you have brothers and sisters?
m Sí, tengo un hermano. Es mayor que yo y vive en otra ciudad. ;; Yes, I have a brother. He's older than me and lives in another city.
> f: ¿Qué hace en la noche? ;; What do you do in the evening?
m Ceno con mi familia, veo televisión y me acuesto a las once. ;; I have dinner with my family, watch TV and go to bed at eleven.
`;
})(typeof window !== "undefined" ? window : globalThis);
