/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The A1 practice exam. Its shape follows the public guide to the official Spanish exam at this level (DELE A1, Instituto
 * Cervantes); every text, question and recording was written for Spanish Lab. How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Spanish here. */
(function (g) {
  "use strict";
  g.EXAM_SIDES = ["es", "en"]; /* the order of the two languages in every exam file */
  (g.EXAM_TEXT = g.EXAM_TEXT || {}).A1 = `
@ R 45
= r mc ;; Lea el correo de Lucía y elija la respuesta correcta. ;; Read Lucía's email and choose the right answer.
~ Hola, Marta: ¿Cómo estás? Yo estoy muy bien. Ahora vivo en Cartagena, una ciudad al lado del mar. Mi apartamento es pequeño: tiene un cuarto, una cocina y un baño. No tiene jardín, pero desde la ventana veo la playa. Trabajo en una escuela de lunes a viernes. Soy maestra de inglés y tengo veinte estudiantes. Son muy simpáticos. Voy al trabajo en bicicleta, porque la escuela está cerca. En la tarde nado en el mar o leo un libro. Los sábados voy al mercado con mi vecina Rosa. Ella tiene setenta años y cocina muy bien. Hace una sopa de pescado muy rica. Aquí siempre hace calor, también en enero. ¿Quieres venir en julio? Mi hermano también viene, con su esposa y su bebé. Puedes dormir en la sala, en un sofá grande. Solo necesitas ropa de verano y un sombrero. Escribe pronto. Un abrazo, Lucía ;; Hi Marta, How are you? I'm very well. I live in Cartagena now, a city by the sea. My apartment is small: it has a bedroom, a kitchen and a bathroom. It has no yard, but I can see the beach from the window. I work at a school from Monday to Friday. I'm an English teacher and I have twenty students. They're really nice. I go to work by bike, because the school is close. In the afternoon I swim in the sea or read a book. On Saturdays I go to the market with my neighbor Rosa. She's seventy and cooks very well. She makes a delicious fish soup. It's always hot here, in January too. Do you want to come in July? My brother is coming too, with his wife and their baby. You can sleep in the living room, on a big sofa. You only need summer clothes and a hat. Write soon. A hug, Lucía
? ¿Dónde está el apartamento de Lucía? ;; Where is Lucía's apartment?
* cerca de la playa ;; near the beach
- en el campo ;; in the countryside
- en la montaña ;; in the mountains
? ¿Qué trabajo tiene Lucía? ;; What's Lucía's job?
* Es maestra. ;; She's a teacher.
- Es cocinera. ;; She's a cook.
- Es enfermera. ;; She's a nurse.
? ¿Quién es Rosa? ;; Who is Rosa?
* su vecina ;; her neighbor
- su hermana ;; her sister
- su estudiante ;; her student
? ¿Dónde puede dormir Marta? ;; Where can Marta sleep?
* en la sala ;; in the living room
- en un hotel ;; at a hotel
- en la casa de Rosa ;; at Rosa's house
? ¿Cómo va Lucía al trabajo? ;; How does Lucía go to work?
* 🚲
- 🚌
- 🚗

= r match ;; Lea los letreros y mensajes. ¿Qué texto corresponde a cada frase? Hay tres que no necesita. ;; Read the signs and messages. Which text goes with each sentence? There are three you don't need.
: BIBLIOTECA. Abierta de lunes a viernes, de nueve a seis. Los sábados, solo en la mañana. Domingos cerrada. ;; LIBRARY. Open Monday to Friday, nine to six. Saturdays, mornings only. Closed Sundays.
: Hola, Ana: no puedo ir al cine hoy. Estoy enfermo y tengo fiebre. ¿Vamos el domingo? Perdón. Luis ;; Hi Ana, I can't go to the movies today. I'm sick and have a fever. Shall we go on Sunday? Sorry. Luis
: PISCINA DEL HOTEL. Está prohibido correr y comer aquí. Los niños entran con su mamá o su papá. ;; HOTEL POOL. No running or eating here. Children come in with their mom or dad.
: Busco compañera de apartamento. Cuarto grande, con baño. Cerca de la universidad. Sin animales, por favor. ;; Looking for a roommate. Big room, with bathroom. Near the university. No animals, please.
: PANADERÍA LUNA. Pan fresco todos los días a las seis de la mañana. Pagas dos y llevas tres. ;; LUNA BAKERY. Fresh bread every day at six in the morning. Pay for two and take three.
: Mamá, estoy en la casa de Pablo. Hacemos la tarea y ceno aquí. Vuelvo a las nueve. Mateo ;; Mom, I'm at Pablo's house. We're doing homework and I'm having dinner here. I'll be back at nine. Mateo
: METRO. El elevador está cerrado esta semana. La entrada de la calle Sol está abierta. ;; SUBWAY. The elevator is closed this week. The Sol Street entrance is open.
: RESTAURANTE EL PUENTE. Desayuno y almuerzo. No se puede pagar con tarjeta. ;; EL PUENTE RESTAURANT. Breakfast and lunch. No cards.
: Se vende bicicleta azul, casi nueva, para niña de ocho años. Llamar en la tarde a Carlos. ;; For sale: blue bicycle, nearly new, for a girl of eight. Call Carlos in the afternoon.
? Hay que pagar en efectivo. ;; You have to pay in cash.
* H
? No está bien de salud y quiere ir otro día. ;; He isn't well and wants to go another day.
* B
? No abre los domingos. ;; It doesn't open on Sundays.
* A
? No vuelve a casa para cenar. ;; He isn't coming home for dinner.
* F
? Si compras más, pagas menos. ;; If you buy more, you pay less.
* E
? No puedes vivir aquí con tu gato. ;; You can't live here with your cat.
* D

= r match ;; Lea lo que quieren estas personas. ¿Qué anuncio es bueno para cada una? Hay tres que no necesita. ;; Read what these people want. Which notice is good for each one? There are three you don't need.
: CLASES DE GUITARRA para niños y grandes. Martes y jueves en la tarde. La primera clase no cuesta nada. ;; GUITAR LESSONS for children and grown-ups. Tuesday and Thursday afternoons. The first lesson costs nothing.
: VIAJE A LA MONTAÑA. Dos días, en autobús. Hotel con desayuno. Hay que llevar ropa de invierno. ;; TRIP TO THE MOUNTAINS. Two days, by bus. Hotel with breakfast. Bring winter clothes.
: APARTAMENTO en el centro. Tres cuartos, dos baños y cocina grande. Cerca del metro. ;; APARTMENT downtown. Three bedrooms, two bathrooms and a big kitchen. Near the subway.
: RESTAURANTE VERDE. Solo verduras y fruta. Abierto todos los días hasta las diez de la noche. ;; GREEN RESTAURANT. Only vegetables and fruit. Open every day until ten at night.
: TIENDA ELENA. Vestidos y zapatos para fiestas. Esta semana, descuento del treinta por ciento. ;; ELENA'S STORE. Dresses and shoes for parties. This week, thirty percent off.
: EQUIPO DE FÚTBOL busca jugadores de quince a dieciocho años. Partidos los domingos en la mañana. ;; SOCCER TEAM looking for players aged fifteen to eighteen. Games on Sunday mornings.
: TEATRO CENTRAL. «El gato rojo», para toda la familia. Sábados a las cinco. Niños: veinte pesos. ;; CENTRAL THEATER. "The Red Cat," for the whole family. Saturdays at five. Children: twenty pesos.
: PIZZERÍA ROMA busca mesero para los fines de semana. Es importante hablar inglés. ;; ROMA PIZZERIA looking for a waiter for weekends. English is important.
: HOTEL MAR. Al lado de la playa. Cuartos con ventana al mar y piscina. En junio, noventa dólares la noche. ;; HOTEL MAR. Next to the beach. Rooms with a sea view and a pool. In June, ninety dollars a night.
? DIEGO: Quiero trabajar los sábados y domingos. Hablo dos idiomas. ;; DIEGO: I want to work Saturdays and Sundays. I speak two languages.
* H
? SOFÍA: Me gusta la música y quiero aprender a tocar algo. ;; SOFÍA: I like music and I want to learn to play something.
* A
? PEDRO: No como carne. Quiero cenar con mi esposa el viernes. ;; PEDRO: I don't eat meat. I want to have dinner with my wife on Friday.
* D
? CLARA: Tengo dos hijos pequeños. El sábado queremos hacer algo juntos. ;; CLARA: I have two small children. On Saturday we want to do something together.
* G
? ELENA: Somos cinco en la familia y necesitamos una casa nueva en la ciudad. ;; ELENA: There are five of us and we need a new home in the city.
* C
? MARCO: Tengo dieciséis años. Me gusta correr y hacer deporte. ;; MARCO: I'm sixteen. I like running and doing sports.
* F

= r mc ;; Lea la información sobre el museo y elija la respuesta correcta. ;; Read the information about the museum and choose the right answer.
~ MUSEO DEL CHOCOLATE. ¡Bienvenidos! Nuestro museo está en el centro, enfrente de la plaza, en un edificio de doscientos años. Abrimos de martes a domingo, de diez de la mañana a seis de la tarde. Los lunes está cerrado. El boleto cuesta ochenta pesos. Los niños menores de seis años no pagan, y los estudiantes pagan cuarenta pesos. Los miércoles todos pagan la mitad. En el primer piso aprendes la historia del chocolate en México. En el segundo piso está la cocina: allí un cocinero hace chocolate y tú puedes probar. Las clases de cocina son los sábados a las once. Hay que reservar por teléfono o por internet. En la tienda vendemos chocolates, libros y tazas. Está prohibido comer o beber en el museo, pero hay un café muy bonito en el jardín. Se puede hacer fotos en todo el edificio, menos en la cocina. No hay estacionamiento. Es mejor venir en metro: la estación está a dos cuadras. ;; CHOCOLATE MUSEUM. Welcome! Our museum is downtown, across from the square, in a two-hundred-year-old building. We open Tuesday to Sunday, ten in the morning to six in the evening. Closed Mondays. A ticket costs eighty pesos. Children under six don't pay, and students pay forty pesos. On Wednesdays everyone pays half. On the first floor you learn the history of chocolate in Mexico. The kitchen is on the second floor: a cook makes chocolate there, and you can try it. Cooking classes are on Saturdays at eleven. You have to book by phone or online. In the store we sell chocolates, books and mugs. No eating or drinking in the museum, but there's a very pretty café in the garden. You can take photos all over the building, except in the kitchen. There's no parking. It's better to come by subway: the station is two blocks away.
? ¿Dónde está el museo? ;; Where is the museum?
* cerca de la plaza ;; near the square
- al lado de la estación ;; next to the station
- en una fábrica ;; in a factory
? ¿Qué día está cerrado? ;; What day is it closed?
* el lunes ;; Monday
- el martes ;; Tuesday
- el domingo ;; Sunday
? ¿Cuánto paga un estudiante el jueves? ;; How much does a student pay on Thursday?
* cuarenta pesos ;; forty pesos
- ochenta pesos ;; eighty pesos
- nada ;; nothing
? ¿Qué día es más barato para todos? ;; Which day is cheaper for everyone?
* el miércoles ;; Wednesday
- el sábado ;; Saturday
- el viernes ;; Friday
? ¿Qué hay en el segundo piso? ;; What's on the second floor?
* la cocina ;; the kitchen
- la tienda ;; the store
- el café ;; the café
? Para la clase de cocina hay que… ;; For the cooking class you have to…
* reservar. ;; book.
- llegar a las diez. ;; arrive at ten.
- comprar un libro. ;; buy a book.
? ¿Dónde se puede tomar un café? ;; Where can you have a coffee?
* en el jardín ;; in the garden
- en la cocina ;; in the kitchen
- en el primer piso ;; on the first floor
? ¿Cómo es mejor ir al museo? ;; What's the best way to get to the museum?
* en metro ;; by subway
- en carro ;; by car
- en taxi ;; by taxi

@ L 25
= l mc ;; Escuche cinco conversaciones cortas y elija la imagen correcta. ;; Listen to five short conversations and choose the right picture.
> f: Buenas tardes. ¿Qué quiere tomar? ;; Good afternoon. What would you like to drink?
> m: Un café, por favor. No, perdón. Hace mucho calor. Mejor un jugo de naranja. ;; A coffee, please. No, sorry. It's very hot. Better an orange juice.
> f: Muy bien. ¿Con hielo? ;; All right. With ice?
? ¿Qué toma el hombre? ;; What does the man have?
* 🧃
- ☕
- 🍺
> m2: ¿Cómo vas a la universidad, Ana? ¿En autobús? ;; How do you get to the university, Ana? By bus?
> f2: No, está cerca de mi casa. Voy en bicicleta. ;; No, it's close to my house. I go by bike.
> m2: ¿Y cuando llueve? ;; And when it rains?
> f2: Cuando llueve voy en metro. ;; When it rains I take the subway.
? ¿Cómo va Ana a la universidad cuando llueve? ;; How does Ana get to the university when it rains?
* 🚇
- 🚲
- 🚌
> f: ¿Tienes animales en casa? ;; Do you have animals at home?
> m: Sí, tengo un perro muy viejo. ;; Yes, I have a very old dog.
> f: Yo quiero un gato, pero mi esposo prefiere los perros. ;; I want a cat, but my husband prefers dogs.
? ¿Qué animal quiere la mujer? ;; What animal does the woman want?
* 🐈
- 🐕
- 🐎
> m2: Perdón, señora. ¿Dónde está el banco? ;; Excuse me, ma'am. Where's the bank?
> f2: ¿Ve la iglesia? El banco está al lado, enfrente del hospital. ;; Do you see the church? The bank is next to it, across from the hospital.
> m2: Muchas gracias. ;; Thank you very much.
? ¿Qué busca el hombre? ;; What is the man looking for?
* 🏦
- ⛪
- 🏥
> f: ¿Qué te gusta hacer los domingos? ;; What do you like to do on Sundays?
> m: Antes del almuerzo corro en el parque. Y en la tarde toco la guitarra. ;; Before lunch I run in the park. And in the afternoon I play the guitar.
> f: Yo prefiero dormir. ;; I prefer to sleep.
? ¿Qué hace el hombre en la tarde? ;; What does the man do in the afternoon?
* 🎸
- 🏃
- 😴

= l match ;; Escuche cinco mensajes. ¿Qué imagen corresponde a cada uno? Hay tres que no necesita. ;; Listen to five messages. Which picture goes with each one? There are three you don't need.
: ✈️
: 🎂
: 🏊
: 💊
: 🍕
: 🔑
: 🌧️
: 👗
> m: Hola, mamá. Estoy en la puerta de la casa y no puedo abrir. ¿A qué hora vuelves? ;; Hi, Mom. I'm at the front door and I can't open it. What time are you back?
? Mensaje 1 ;; Message 1
* F
> f2: Señoras y señores, el vuelo a Bogotá sale a las doce y media por la puerta quince. ;; Ladies and gentlemen, the flight to Bogotá leaves at twelve thirty from gate fifteen.
? Mensaje 2 ;; Message 2
* A
> f: Tienes que tomar una cada ocho horas, después de comer, y descansar mucho. ;; You have to take one every eight hours, after eating, and rest a lot.
? Mensaje 3 ;; Message 3
* D
> m2: ¡Felicidades, Sofía! Hoy cumples veinte años. Nos vemos en la fiesta. ;; Happy birthday, Sofía! You're twenty today. See you at the party.
? Mensaje 4 ;; Message 4
* B
> f: En el norte del país, mañana hay mucha lluvia y viento. Necesitan un paraguas. ;; In the north of the country, there's a lot of rain and wind tomorrow. You'll need an umbrella.
? Mensaje 5 ;; Message 5
* G

= l match ;; Carmen habla de su familia. Una cada persona con la frase correcta. Hay tres frases que no necesita. ;; Carmen talks about her family. Match each person with the right sentence. There are three you don't need.
: Trabaja en un hospital. ;; Works at a hospital.
: Tiene setenta años. ;; Is seventy.
: Vive en otro país. ;; Lives in another country.
: Toca la guitarra. ;; Plays the guitar.
: Es muy alegre. ;; Is very cheerful.
: Estudia para abogado. ;; Is studying to be a lawyer.
: Tiene tres años. ;; Is three years old.
: Duerme en el sofá. ;; Sleeps on the sofa.
: Cocina los domingos. ;; Cooks on Sundays.
: Juega al tenis. ;; Plays tennis.
: Tiene barba. ;; Has a beard.
>> f: Me llamo Carmen y tengo una familia muy grande. Mi esposo se llama Tomás. Es alto y tiene barba. ;; My name is Carmen and I have a very big family. My husband's name is Tomás. He's tall and has a beard.
>> f: Mi hija mayor, Laura, es doctora. Trabaja de noche en el hospital. ;; My older daughter, Laura, is a doctor. She works nights at the hospital.
>> f: Mi hijo Andrés vive en Francia con su novia. Habla francés muy bien. ;; My son Andrés lives in France with his girlfriend. He speaks French very well.
>> f: Mi hijo menor, Mateo, está en la universidad. Quiere ser abogado. ;; My youngest son, Mateo, is at the university. He wants to be a lawyer.
>> f: Mi mamá vive con nosotros. Tiene setenta años y camina todos los días. ;; My mom lives with us. She's seventy and walks every day.
>> f: Mi hermana Inés juega al tenis los sábados. ;; My sister Inés plays tennis on Saturdays.
>> f: Mi nieto Leo es el bebé de la familia. Tiene tres años. ;; My grandson Leo is the baby of the family. He's three.
>> f: Y también está Canela, nuestra gata. Duerme todo el día en el sofá. ;; And then there's Canela, our cat. She sleeps on the sofa all day.
? Tomás
* K
? Laura
* A
? Andrés
* C
? Mateo
* F
? La mamá de Carmen ;; Carmen's mom
* B
? Inés
* J
? Leo
* G
? Canela
* H

= l match ;; Pablo llama a un hotel. Escuche y complete las frases. Hay una palabra que no necesita. ;; Pablo calls a hotel. Listen and complete the sentences. There's one you don't need.
: el viernes ;; Friday
: la piscina ;; the pool
: dos ;; two
: noventa ;; ninety
: el mar ;; the sea
: a las siete ;; at seven
: Vega
: en tren ;; by train
>> f2: Hotel Isla, buenos días. ¿En qué le ayudo? ;; Hotel Isla, good morning. How can I help you?
>> m2: Buenos días. Quiero reservar un cuarto, por favor. ;; Good morning. I'd like to book a room, please.
>> f2: Claro. ¿Para qué día? ;; Of course. For what day?
>> m2: Llego el viernes, y salgo el domingo. ;; I'm arriving on Friday and leaving on Sunday.
>> f2: Entonces son dos noches. ¿Cuántas personas? ;; So that's two nights. How many people?
>> m2: Mi esposa y yo. No tenemos hijos. ;; My wife and I. We don't have children.
>> f2: Muy bien. Tengo un cuarto en el tercer piso. Desde la ventana se ve el mar. ;; Very good. I have a room on the third floor. You can see the sea from the window.
>> m2: ¡Qué bonito! ¿Y cuánto cuesta? ;; How nice! And how much is it?
>> f2: Son noventa dólares por noche, con desayuno. ;; It's ninety dollars a night, with breakfast.
>> m2: Está bien. ¿A qué hora es el desayuno? ;; That's fine. What time is breakfast?
>> f2: Empieza a las siete y termina a las diez. ;; It starts at seven and ends at ten.
>> m2: Perfecto. ¿Y está cerca de la estación? Vamos en tren. ;; Perfect. And is it near the station? We're coming by train.
>> f2: Sí, a diez minutos a pie. ¿Me dice su nombre, por favor? ;; Yes, ten minutes on foot. Your name, please?
>> m2: Pablo Vega. ;; Pablo Vega.
>> f2: Muy bien, señor Vega. Hasta el viernes. ;; Very good, Mr. Vega. See you on Friday.
? Pablo llega ___. ;; Pablo arrives on ___.
* A
? Se queda ___ noches. ;; He's staying ___ nights.
* C
? Desde la ventana se ve ___. ;; From the window you can see ___.
* E
? Una noche cuesta ___ dólares. ;; One night costs ___ dollars.
* D
? El desayuno empieza ___. ;; Breakfast starts ___.
* F
? Pablo y su esposa van ___. ;; Pablo and his wife are coming ___.
* H
? El apellido de Pablo es ___. ;; Pablo's last name is ___.
* G

@ W 25
= w write 20 ;; Usted quiere tomar clases en una escuela de español. Complete el formulario. ;; You want to take classes at a Spanish school. Fill in the form.
? Escriba sus datos y conteste las preguntas. ;; Write your details and answer the questions.
. nombre y apellido ;; first and last name
. nacionalidad, edad y dirección ;; nationality, age and address
. qué idiomas habla ;; what languages you speak
. por qué quiere aprender español ;; why you want to learn Spanish
m Nombre: Anna. Apellido: Smith. Nacionalidad: estadounidense. Edad: treinta años. Dirección: calle Luna, número doce. Idiomas: inglés y un poco de francés. Quiero aprender español porque mi novio es colombiano. ;; Name: Anna. Last name: Smith. Nationality: American. Age: thirty. Address: 12 Luna Street. Languages: English and a little French. I want to learn Spanish because my boyfriend is Colombian.
= w write 35 ;; Escriba un mensaje. ;; Write a message.
? Es su cumpleaños. Invite a un amigo a su fiesta. ;; It's your birthday. Invite a friend to your party.
. salude ;; say hello
. diga qué día es y a qué hora ;; say what day and what time
. diga dónde es ;; say where it is
. diga qué puede llevar su amigo ;; say what your friend can bring
m Hola, Luis: ¿Cómo estás? El sábado es mi cumpleaños y hago una fiesta en mi casa. Empieza a las ocho de la noche. Vivo en la calle Sol, número quince. Hay comida y música. ¿Puedes traer tu guitarra? Hasta el sábado. Ana ;; Hi Luis, How are you? Saturday is my birthday and I'm having a party at my house. It starts at eight in the evening. I live at 15 Sol Street. There's food and music. Can you bring your guitar? See you on Saturday. Ana

@ S 10
= s say ;; Hable de usted durante uno o dos minutos. ;; Talk about yourself for one or two minutes.
t 60 60
> f: Hable de usted: su nombre, su edad, su país, su trabajo y los idiomas que habla. ;; Talk about yourself: your name, age, country, work and the languages you speak.
m Me llamo David y tengo treinta años. Soy de Estados Unidos, pero ahora vivo en México. Soy enfermero y trabajo en un hospital grande. Hablo inglés y un poco de español. Soy alto y tengo el pelo negro. Me gusta mi trabajo, porque me gusta ayudar a la gente. ;; My name is David and I'm thirty. I'm from the United States, but I live in Mexico now. I'm a nurse and I work at a big hospital. I speak English and a little Spanish. I'm tall and I have black hair. I like my work, because I like helping people.
= s say ;; Hable de su familia o de su casa durante dos minutos. ;; Talk about your family or your home for two minutes.
t 60 60
> f: Hable de su familia: quiénes son, cómo son, qué hacen y qué hacen juntos. ;; Talk about your family: who they are, what they're like, what they do and what you do together.
m En mi familia somos cinco. Mi mamá es maestra y mi papá trabaja en una fábrica. Tengo un hermano mayor y una hermana menor. Mi hermano es alto y muy serio. Mi hermana es alegre y le gusta bailar. Los domingos comemos juntos en la casa de mi abuela. Ella cocina muy bien. Después jugamos al fútbol en el parque. ;; There are five of us in my family. My mom is a teacher and my dad works in a factory. I have an older brother and a younger sister. My brother is tall and very serious. My sister is cheerful and likes dancing. On Sundays we eat together at my grandma's house. She cooks very well. Then we play soccer in the park.
= s say ;; Converse con el entrevistador. ;; Talk with the examiner.
t 0 20
> f: ¿Dónde vive usted? ;; Where do you live?
m Vivo en una ciudad pequeña, cerca del mar. Mi apartamento está en el centro. ;; I live in a small city near the sea. My apartment is downtown.
> f: ¿Qué hace los fines de semana? ;; What do you do on weekends?
m Los sábados voy al mercado y cocino. Los domingos veo a mis amigos. ;; On Saturdays I go to the market and cook. On Sundays I see my friends.
> f: ¿Qué le gusta comer? ;; What do you like to eat?
m Me gusta mucho el pescado con arroz, pero no me gusta la comida picante. ;; I really like fish with rice, but I don't like spicy food.
> f: ¿A qué hora se levanta? ;; What time do you get up?
m Me levanto a las siete, me baño y desayuno. Salgo de casa a las ocho. ;; I get up at seven, take a shower and have breakfast. I leave home at eight.
> f: Ahora usted pregunta. Tiene dos preguntas para mí. ;; Now you ask. You have two questions for me.
m ¿De dónde es usted? ¿Le gusta esta ciudad? ;; Where are you from? Do you like this city?
`;
})(typeof window !== "undefined" ? window : globalThis);
