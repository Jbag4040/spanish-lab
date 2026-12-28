/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The practice exam of the English course, A1. Its shape follows the public description of the LanguageCert A1 exam; the texts were written
 * for Thai Lab's English course and turned to Spanish speakers here. English first, Spanish after ";;". How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest. */
(function (g) {
  "use strict";
  const own = (g.EXAM_OWN = g.EXAM_OWN || {}), en = (own.en = own.en || { sides: ["en", "es"], EXAM: {}, TRAIN: {} });
  en.EXAM.A1 = `
@ L 20
= l mc ;; You will hear seven short sentences. Choose the picture, number or words that match. ;; Vas a oír siete frases cortas. Elige el dibujo, el número o las palabras que corresponden.
> f: The train leaves at half past eight. ;; El tren sale a las ocho y media.
? What time is the train? ;; ¿A qué hora es el tren?
* 8:30
- 7:30
- 8:15
> m: My phone number is four one nine, two zero six. ;; Mi número de teléfono es cuatro uno nueve, dos cero seis.
? What's the phone number? ;; ¿Cuál es el número de teléfono?
* 419206
- 419260
- 491206
> f2: It's raining today, so take an umbrella. ;; Hoy está lloviendo, así que lleva paraguas.
? What's the weather like? ;; ¿Qué tiempo hace?
* 🌧
- ☀
- 🌬
> m2: I'd like fish and rice, please. ;; Quisiera pescado y arroz, por favor.
? What does he order? ;; ¿Qué pide?
* 🐟 🍚
- 🍗 🍚
- 🐟 🍞
> f: My father is a doctor. ;; Mi papá es médico.
? What does her father do? ;; ¿A qué se dedica su papá?
* 👨‍⚕
- 👨‍🍳
- 👨‍🏫
> m: The cat is under the chair. ;; El gato está debajo de la silla.
? Where's the cat? ;; ¿Dónde está el gato?
* under the chair ;; debajo de la silla
- on the chair ;; en la silla
- next to the chair ;; al lado de la silla
> f2: This bag costs two hundred fifty. ;; Esta bolsa cuesta doscientos cincuenta.
? How much is the bag? ;; ¿Cuánto cuesta la bolsa?
* 250
- 215
- 520

= l mc ;; You will hear seven sentences or questions. Choose the best answer to each. ;; Vas a oír siete frases o preguntas. Elige la mejor respuesta para cada una.
> m: How are you today? ;; ¿Cómo está hoy?
? What do you say? ;; ¿Qué contestas?
* I'm fine, thank you. ;; Estoy bien, gracias.
- I'm from Canada. ;; Soy de Canadá.
- It's Monday. ;; Es lunes.
> f: Where are you from? ;; ¿De dónde es?
? What do you say? ;; ¿Qué contestas?
* I'm from Japan. ;; Soy de Japón.
- At seven o'clock. ;; A las siete en punto.
- I'm twenty. ;; Tengo veinte años.
> m2: Would you like some coffee? ;; ¿Quiere café?
? What do you say? ;; ¿Qué contestas?
* Yes, please. ;; Sí, por favor.
- Yes, I am. ;; Sí, lo soy.
- It's over there. ;; Está allí.
> f2: How much is this shirt? ;; ¿Cuánto cuesta esta camisa?
? What do you say? ;; ¿Qué contestas?
* It's twenty dollars. ;; Cuesta veinte dólares.
- It's blue. ;; Es azul.
- It's in the bag. ;; Está en la bolsa.
> m: I'm sorry, I'm late. ;; Perdón, llego tarde.
? What do you say? ;; ¿Qué contestas?
* That's all right. ;; No pasa nada.
- Nice to meet you. ;; Mucho gusto.
- Very delicious. ;; Muy rico.
> f: What time do you get up? ;; ¿A qué hora te levantas?
? What do you say? ;; ¿Qué contestas?
* At six thirty. ;; A las seis y media.
- By bus. ;; En autobús.
- With my brother. ;; Con mi hermano.
> m2: Can you help me, please? ;; ¿Me puede ayudar, por favor?
? What do you say? ;; ¿Qué contestas?
* Yes, of course. ;; Sí, claro.
- No, I'm not. ;; No, no lo soy.
- Yes, it is. ;; Sí, es.

= l mc ;; You will hear six short conversations. Choose the right answer. ;; Vas a oír seis conversaciones cortas. Elige la respuesta correcta.
> f: Excuse me, where is the bank? ;; Disculpe, ¿dónde está el banco?
> m: It's over there, next to the hotel. ;; Está allí, al lado del hotel.
? Where's the bank? ;; ¿Dónde está el banco?
* next to the hotel ;; al lado del hotel
- behind the market ;; detrás del mercado
- in front of the school ;; delante de la escuela
> m2: Are you hungry? ;; ¿Tienes hambre?
> f2: No, but I'm very thirsty. ;; No, pero tengo mucha sed.
? What does the woman want? ;; ¿Qué quiere la mujer?
* to drink something ;; beber algo
- to eat something ;; comer algo
- to sleep ;; dormir
> f: Is that your sister in the picture? ;; ¿Esa de la foto es tu hermana?
> m: No, that's my wife. ;; No, es mi esposa.
? Who's in the picture? ;; ¿Quién está en la foto?
* the man's wife ;; la esposa del hombre
- the man's sister ;; la hermana del hombre
- the man's mother ;; la mamá del hombre
> m: Let's go to the beach tomorrow. ;; Vamos a la playa mañana.
> f: I can't. I have to work. How about Sunday? ;; No puedo. Tengo que trabajar. ¿Qué tal el domingo?
> m: Sunday is good. ;; El domingo está bien.
? When will they go to the beach? ;; ¿Cuándo van a ir a la playa?
* on Sunday ;; el domingo
- tomorrow ;; mañana
- today ;; hoy
> f2: How do you go to work? ;; ¿Cómo vas al trabajo?
> m2: I usually take the bus, but today I walked. ;; Casi siempre tomo el autobús, pero hoy vine a pie.
? How did the man go to work today? ;; ¿Cómo fue hoy al trabajo el hombre?
* on foot ;; a pie
- by bus ;; en autobús
- by taxi ;; en taxi
> m: This black bag is nice. ;; Esta bolsa negra es bonita.
> f: Yes, but it's too big. I'll take the red one. ;; Sí, pero es muy grande. Me llevo la roja.
? Which bag will the woman buy? ;; ¿Qué bolsa va a comprar la mujer?
* the red one ;; la roja
- the black one ;; la negra
- the white one ;; la blanca

= l mc ;; You will hear a woman at a language school. Complete the form. ;; Vas a oír a una mujer en una escuela de idiomas. Completa el formulario.
>> m: Good morning. Welcome to our language school. What's your name? ;; Buenos días. Bienvenida a nuestra escuela de idiomas. ¿Cómo se llama?
>> f: Hello. My name is Nina. ;; Hola. Me llamo Nina.
>> m: Where are you from, Nina? ;; ¿De dónde es, Nina?
>> f: I'm from Germany, but I live here now. ;; Soy de Alemania, pero ahora vivo aquí.
>> m: And what do you do? ;; ¿Y a qué se dedica?
>> f: I'm a nurse. I work at the hospital near here. ;; Soy enfermera. Trabajo en el hospital cerca de aquí.
>> m: Can I have your phone number, please? ;; ¿Me da su número de teléfono, por favor?
>> f: Yes. It's five five three, eight zero two. ;; Sí. Es cinco cinco tres, ocho cero dos.
>> m: Thank you. Our new class starts on Tuesday. ;; Gracias. Nuestra clase nueva empieza el martes.
>> f: Tuesday is fine. But I work in the morning. ;; El martes está bien. Pero trabajo en la mañana.
>> m: No problem. The class is at six in the evening. ;; No hay problema. La clase es a las seis de la tarde.
>> f: Great. See you on Tuesday. ;; Muy bien. Nos vemos el martes.
? First name: ___ ;; Nombre: ___
* Nina ;; Nina
- Lena ;; Lena
- Tina ;; Tina
? Country: ___ ;; País: ___
* Germany ;; Alemania
- France ;; Francia
- China ;; China
? Job: ___ ;; Trabajo: ___
* nurse ;; enfermera
- teacher ;; maestra
- student ;; estudiante
? Phone number: ___ ;; Teléfono: ___
* 553802
- 553820
- 535802
? First day of class: ___ ;; Primer día de clase: ___
* Tuesday ;; martes
- Thursday ;; jueves
- Monday ;; lunes
? Time: ___ ;; Hora: ___
* 6 p.m. ;; 6 de la tarde
- 6 a.m. ;; 6 de la mañana
- 4 p.m. ;; 4 de la tarde

@ RW 80
= r mc ;; Read the six short texts. Choose the word that fits. ;; Lee los seis textos cortos. Elige la palabra que corresponde.
? Hi Sam, I'm at the market. Do you want some ___? They have bananas and mangoes. ;; Hola, Sam: estoy en el mercado. ¿Quieres ___? Tienen plátanos y mangos.
* fruit ;; fruta
- shoes ;; zapatos
- water ;; agua
? My brother is tall, but I'm ___. ;; Mi hermano es alto, pero yo soy ___.
* short ;; bajo
- old ;; viejo
- hungry ;; hambriento
? The restaurant is ___ on Mondays. Please come on Tuesday. ;; El restaurante está ___ los lunes. Por favor, venga el martes.
* closed ;; cerrado
- open ;; abierto
- hot ;; caliente
? I go to bed ___ eleven o'clock. ;; Me acuesto ___ las once.
* at ;; a
- on ;; en (un día)
- in ;; en (un mes)
? It's very hot today. Please open the ___. ;; Hoy hace mucho calor. Por favor, abre la ___.
* window ;; ventana
- table ;; mesa
- chair ;; silla
? "___ is your birthday?" "It's in May." ;; «¿___ es tu cumpleaños?» «Es en mayo.»
* When ;; Cuándo
- Where ;; Dónde
- Who ;; Quién

= r match ;; Read the text. Choose the words (A to F) that fit each gap. There's one you don't need. ;; Lee el texto. Elige las palabras (A a F) que van en cada espacio. Sobra una.
# My day ;; Mi día
| My name is Rosa. I live in a small house (1). Every morning I get up at six and (2). I go to work (3) because my office is far away. In the evening I cook dinner, and then (4). On Saturdays I don't work, so (5). ;; Me llamo Rosa. Vivo en una casa pequeña (1). Todas las mañanas me levanto a las seis y (2). Voy al trabajo (3) porque mi oficina está lejos. En la noche hago la cena, y después (4). Los sábados no trabajo, así que (5).
: I watch TV ;; veo la tele
: by train ;; en tren
: with my parents and my dog ;; con mis papás y mi perro
: very delicious ;; muy rico
: take a shower ;; me baño
: I get up late ;; me levanto tarde
? (1)
* C
? (2)
* E
? (3)
* B
? (4)
* A
? (5)
* F

= r match ;; Four people write about their free time. For each question, choose A, B, C or D. ;; Cuatro personas escriben sobre su tiempo libre. Para cada pregunta, elige A, B, C o D.
: Ben. I love music. I play the guitar with my friends every Friday. I don't like sports. ;; Ben. Me encanta la música. Toco la guitarra con mis amigos todos los viernes. No me gustan los deportes.
: Sonia. On Sundays I go to the beach with my sister. We swim, and then we eat seafood. ;; Sonia. Los domingos voy a la playa con mi hermana. Nadamos y después comemos mariscos.
: Mina. I read at home. I have more than one hundred books! I also have two cats. ;; Mina. Leo en casa. ¡Tengo más de cien libros! También tengo dos gatos.
: Leo. I cook for my family on Saturdays. My children like my soup. I buy the vegetables at the market. ;; Leo. Cocino para mi familia los sábados. A mis hijos les gusta mi sopa. Compro las verduras en el mercado.
? Who goes to the sea? ;; ¿Quién va al mar?
* B
? Who has pets? ;; ¿Quién tiene mascotas?
* C
? Who makes food? ;; ¿Quién hace comida?
* D
? Who plays music? ;; ¿Quién toca música?
* A
? Who goes out with a sister? ;; ¿Quién sale con una hermana?
* B
? Who has children? ;; ¿Quién tiene hijos?
* D
? Who doesn't like sports? ;; ¿A quién no le gustan los deportes?
* A

= r match ;; Read the notices (A to I) and the sentences. Which notice says the same thing? There's one you don't need. ;; Lee los avisos (A a I) y las frases. ¿Qué aviso dice lo mismo? Sobra uno.
: No smoking ;; Prohibido fumar
: Pool open 6 a.m. to noon ;; Piscina abierta de 6 de la mañana a mediodía
: Please take off your shoes ;; Por favor, quítese los zapatos
: This bathroom is out of order ;; Este baño no funciona
: Buy two, get one free ;; Compre dos y lleve tres
: Quiet, please. Exam today. ;; Silencio, por favor. Hoy hay examen.
: Staff only ;; Solo personal
: Cash only ;; Solo efectivo
: Parking for customers ;; Estacionamiento para clientes
? You can't use this. ;; No puedes usar esto.
* D
? You can't pay by card here. ;; Aquí no puedes pagar con tarjeta.
* H
? You must not smoke here. ;; No debes fumar aquí.
* A
? You pay for two and take home three. ;; Pagas dos y te llevas tres.
* E
? Only people who work here can come in. ;; Solo puede entrar la gente que trabaja aquí.
* G
? You can swim here in the morning. ;; Aquí puedes nadar en la mañana.
* B
? Don't talk loudly. ;; No hables fuerte.
* F
? Don't wear shoes here. ;; No uses zapatos aquí.
* C

= w write 30 ;; Write about 30 words. ;; Escribe unas 30 palabras.
? Write four sentences about your family or a friend. ;; Escribe cuatro frases sobre tu familia o un amigo.
. who the person is ;; quién es
. what he or she does ;; qué hace
. what he or she likes ;; qué le gusta
m My best friend is Joy. She's twenty-five and she's a teacher. She lives near the river with her mother. She likes music and Mexican food, and we eat together every Sunday. ;; Mi mejor amiga es Joy. Tiene veinticinco años y es maestra. Vive cerca del río con su mamá. Le gusta la música y la comida mexicana, y comemos juntas todos los domingos.
= w write 25 ;; Write 20 to 30 words. ;; Escribe de 20 a 30 palabras.
? Write a message to a friend. Invite your friend to dinner. ;; Escribe un mensaje a un amigo. Invítalo a cenar.
. say when ;; di cuándo
. say what you will eat ;; di qué van a comer
m Hi Luis! Do you want to come to my house for dinner on Friday? Come at seven. We'll have fried rice and fish soup. See you! ;; ¡Hola, Luis! ¿Quieres venir a cenar a mi casa el viernes? Ven a las siete. Vamos a comer arroz frito y sopa de pescado. ¡Nos vemos!

@ S 6
= s say ;; The examiner asks about you. ;; El examinador pregunta por ti.
t 0 15
> f: Hello. What's your name? How do you spell it? ;; Hola. ¿Cómo se llama? ¿Cómo se escribe?
m My name is Anna. A, N, N, A. ;; Me llamo Anna. A, N, N, A.
> f: Where are you from? ;; ¿De dónde es?
m I'm from Mexico, from Puebla. ;; Soy de México, de Puebla.
> f: What do you do? ;; ¿A qué se dedica?
m I'm a student. I study at a school near my house. ;; Soy estudiante. Estudio en una escuela cerca de mi casa.
> f: What do you like to eat? ;; ¿Qué le gusta comer?
m I like noodles and fruit, but I don't like fish. ;; Me gustan los fideos y la fruta, pero no me gusta el pescado.
> f: What do you do on Sundays? ;; ¿Qué hace los domingos?
m I get up late and go to the market with my mother. ;; Me levanto tarde y voy al mercado con mi mamá.
= s say ;; The examiner plays a person. Answer, or start the conversation. ;; El examinador hace un papel. Contesta, o empieza la conversación.
t 0 15
> f: I work in a shop. You want to buy some water. You start. ;; Trabajo en una tienda. Usted quiere comprar agua. Empiece usted.
m Hello. Can I have a bottle of water, please? How much is it? ;; Hola. ¿Me da una botella de agua, por favor? ¿Cuánto cuesta?
> f: I'm your friend. It's my birthday today! ;; Soy su amiga. ¡Hoy es mi cumpleaños!
m Happy birthday! How old are you today? ;; ¡Feliz cumpleaños! ¿Cuántos años cumples hoy?
> f: We're on the street. You don't know where the train station is. You start. ;; Estamos en la calle. Usted no sabe dónde está la estación de tren. Empiece usted.
m Excuse me, where is the train station, please? ;; Disculpe, ¿dónde está la estación de tren, por favor?
= s say ;; Look at the picture and talk about it. ;; Mira el dibujo y habla de él.
t 0 30
p A kitchen with clay pots
> f: What can you see in this picture? ;; ¿Qué ve en este dibujo?
m I can see a kitchen. It has yellow walls. There are big pots, but there aren't any people. I like it. ;; Veo una cocina. Tiene paredes amarillas. Hay ollas grandes, pero no hay gente. Me gusta.
p Fruit at the market
> f: And in this picture? What's the same, and what is different? ;; ¿Y en este dibujo? ¿Qué es igual y qué es diferente?
m There's food in both places. But here people sell fruit at a market. The first picture is in a house. ;; En los dos lugares hay comida. Pero aquí venden fruta en un mercado. El primer dibujo es en una casa.
= s say ;; You have 30 seconds to get ready. Then talk for 30 seconds. ;; Tienes 30 segundos para prepararte. Después habla 30 segundos.
t 30 30
> f: Tell me about your home. ;; Hábleme de su casa.
m I live in a small house with my family. It has two bedrooms and a kitchen. My room is small, but I like it because it has a big window. There's a market near my house. ;; Vivo en una casa pequeña con mi familia. Tiene dos dormitorios y una cocina. Mi cuarto es pequeño, pero me gusta porque tiene una ventana grande. Hay un mercado cerca de mi casa.
t 0 15
> f: Who do you live with? ;; ¿Con quién vive?
m I live with my parents and my little brother. ;; Vivo con mis papás y mi hermano menor.
> f: What's near your home? ;; ¿Qué hay cerca de su casa?
m There's a school, a church and a coffee shop. ;; Hay una escuela, una iglesia y un café.
`;
})(typeof window !== "undefined" ? window : globalThis);
