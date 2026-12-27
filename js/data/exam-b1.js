/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The B1 practice exam. Its shape follows the public specification of the official Spanish exam at this level (DELE B1, Instituto
 * Cervantes); every text, question and recording was written for Spanish Lab. How the lines work: js/exams.js.
 * NEEDS A NATIVE SPEAKER'S CHECK, like the rest of the Spanish here. */
(function (g) {
  "use strict";
  (g.EXAM_TEXT = g.EXAM_TEXT || {}).B1 = `
@ R 70
= r match ;; Seis personas buscan una actividad para el verano. ¿Qué anuncio es mejor para cada una? Hay tres que no necesita. ;; Six people are looking for something to do in the summer. Which ad is best for each? There are three you don't need.
: TALLER DE PAN. Aprenda a hacer pan como en los pueblos. Cinco lecciones, los sábados de nueve a doce. Grupos de ocho personas. No se necesita experiencia. Cada uno se lleva a casa lo que prepara. La cuota incluye todos los productos y un pequeño libro de recetas. ;; BREAD WORKSHOP. Learn to make bread as in the villages. Five lessons, Saturdays from nine to twelve. Groups of eight. No experience needed. Everyone takes home what they make. The fee includes all the ingredients and a small recipe book.
: VOLUNTARIOS PARA EL BOSQUE. Ayúdenos a plantar tres mil árboles donde hubo un incendio. Dos semanas en julio. Ofrecemos comida y alojamiento gratuito en casas del pueblo. Hay que ser mayor de dieciocho años y estar dispuesto a levantarse temprano. ;; VOLUNTEERS FOR THE FOREST. Help us plant three thousand trees where there was a fire. Two weeks in July. We offer food and free accommodation in village houses. You must be over eighteen and willing to get up early.
: CURSO DE BUCEO. Descubra los corales de nuestra costa con un entrenador experto. Tres días. El equipo está incluido. Es necesario saber nadar bien y traer un papel del médico. Salimos en barco cada mañana a las siete. ;; DIVING COURSE. Discover the corals of our coast with an expert coach. Three days. Equipment included. You must be a good swimmer and bring a doctor's note. We leave by boat every morning at seven.
: COMPAÑÍA PARA ANCIANOS. ¿Le sobra una hora a la semana? Muchas personas mayores de su barrio viven solas y agradecen una visita. Puede leerles, jugar o simplemente conversar. Usted elige el día. Una reunión de información cada lunes en la biblioteca. ;; COMPANY FOR THE ELDERLY. Do you have an hour a week to spare? Many older people in your neighborhood live alone and are grateful for a visit. You can read to them, play games or simply chat. You choose the day. An information meeting every Monday at the library.
: CLUB DE TEATRO. Buscamos actores y actrices sin experiencia para una obra divertida. Practicamos los martes y jueves de siete a nueve de la noche. En septiembre la presentamos en el teatro de la ciudad. También necesitamos gente para la ropa, la música y las luces. ;; THEATER CLUB. We're looking for actors with no experience for a funny play. We rehearse Tuesdays and Thursdays from seven to nine in the evening. In September we perform it at the city theater. We also need people for costumes, music and lights.
: CAMPAMENTO DE IDIOMAS. Para niños de ocho a doce años. Una semana en la montaña con juegos, excursiones y clases en inglés. Dos adultos por cada diez niños. Descuento para hermanos. Los padres pueden visitarlos el miércoles. ;; LANGUAGE CAMP. For children aged eight to twelve. A week in the mountains with games, excursions and classes in English. Two adults for every ten children. Discount for brothers and sisters. Parents can visit on Wednesday.
: CARRERA DE LAS TRES PLAYAS. Diez kilómetros junto al mar, el primer domingo de agosto. También hay una caminata de tres kilómetros para toda la familia. Inscríbase en línea antes del veinte de julio. El dinero es para el hospital infantil. ;; THREE BEACHES RACE. Ten kilometers by the sea, on the first Sunday in August. There's also a three-kilometer walk for the whole family. Sign up online before July twentieth. The money goes to the children's hospital.
: FOTOGRAFÍA NOCTURNA. Aprenda a fotografiar las estrellas en el desierto. Un fin de semana, con transporte y cena. Curso avanzado: usted ya debe conocer bien su cámara. Quedan pocos cupos. ;; NIGHT PHOTOGRAPHY. Learn to photograph the stars in the desert. One weekend, with transport and dinner. Advanced course: you should already know your camera well. Few places left.
: MÚSICA EN EL PARQUE. Conciertos gratuitos todos los viernes de julio al atardecer. Traiga su manta y su cena. Si llueve, el concierto se hace en la escuela de música. Este año, grupos de cinco países. ;; MUSIC IN THE PARK. Free concerts every Friday in July at sunset. Bring your blanket and your dinner. If it rains, the concert is held at the music school. This year, groups from five countries.
? PATRICIA: Quiero hacer algo por la naturaleza y no tengo dinero para un hotel. No me importa trabajar duro. ;; PATRICIA: I want to do something for nature and I have no money for a hotel. I don't mind working hard.
* B
? HUGO: Trabajo todo el día, pero tengo las noches libres. Me gustaría conocer gente y superar mi timidez. ;; HUGO: I work all day, but my evenings are free. I'd like to meet people and get over my shyness.
* E
? INÉS: Mis hijos tienen nueve y once años, y yo trabajo en julio. Quiero que mejoren su inglés y se diviertan. ;; INÉS: My children are nine and eleven, and I work in July. I want them to improve their English and have fun.
* F
? DON RAMÓN: Me jubilé en mayo. Me gusta conversar y quiero ser útil, pero no puedo hacer esfuerzos físicos. ;; DON RAMÓN: I retired in May. I like talking and I want to be useful, but I can't do anything physically hard.
* D
? CAROLINA: Hago fotos desde hace años y conozco mi cámara de memoria. Busco un desafío nuevo, lejos de la ciudad. ;; CAROLINA: I've been taking photos for years and I know my camera by heart. I'm looking for a new challenge, far from the city.
* H
? LUIS Y EVA: Queremos salir con nuestra hija de tres años sin gastar nada. Los viernes terminamos temprano. ;; LUIS AND EVA: We want to go out with our three-year-old daughter without spending anything. On Fridays we finish early.
* I

= r mc ;; Lea el texto y elija la respuesta correcta. ;; Read the text and choose the right answer.
~ EL PUEBLO QUE COMPRÓ SU CINE. Durante cuarenta años, el cine Aurora fue el corazón de Villanueva, un pueblo de cuatro mil habitantes. Allí se conocieron muchas parejas y allí vieron los niños su primera película. Pero en 2015 el dueño, don Emilio, se enfermó y tuvo que cerrarlo. «Mis hijos viven en la capital y tienen otros trabajos», explicó entonces. «Nadie quería seguir». Una empresa le ofreció mucho dinero por el edificio: quería construir un supermercado. Don Emilio pidió un mes para pensarlo. La noticia llegó a todas las casas. Una maestra, Teresa Luna, propuso una idea que al principio pareció una locura: comprar el cine entre todos. Organizó una reunión en la escuela. Esperaba a veinte personas y llegaron trescientas. Cada familia podía poner lo que quisiera, desde diez euros. En tres semanas reunieron la mitad del dinero. Entonces ocurrió algo que nadie esperaba: don Emilio bajó el precio. «El supermercado me pagaba el doble», dijo, «pero yo no quiero comprar leche donde vi mi primera película». El cine abrió otra vez en diciembre de 2016. Hoy tiene dos empleados y cuarenta voluntarios. Los vecinos votan cada mes qué películas quieren ver. Los lunes hay cine para la escuela y los jueves, para los mayores, que pagan la mitad. También se celebran bodas y conciertos. No gana mucho, pero tampoco pierde dinero. «Lo más difícil no fue comprar el edificio, sino aprender a decidir juntos», reconoce Teresa. «Las primeras reuniones duraban cuatro horas y terminaban en pelea. Ahora duran una, y terminan en el bar». Otros pueblos ya han llamado para pedir consejo. Ella siempre contesta lo mismo: no empiecen por el dinero, empiecen por preguntar a la gente qué recuerda. ;; THE TOWN THAT BOUGHT ITS MOVIE THEATER. For forty years the Aurora theater was the heart of Villanueva, a town of four thousand people. Many couples met there, and there the children saw their first movie. But in 2015 the owner, Don Emilio, fell ill and had to close it. "My children live in the capital and have other jobs," he explained at the time. "Nobody wanted to carry on." A company offered him a lot of money for the building: it wanted to build a supermarket. Don Emilio asked for a month to think about it. The news reached every home. A teacher, Teresa Luna, proposed an idea that at first seemed crazy: to buy the theater together. She organized a meeting at the school. She expected twenty people and three hundred came. Each family could put in what it liked, from ten euros. In three weeks they raised half the money. Then something happened that nobody expected: Don Emilio lowered the price. "The supermarket was paying me double," he said, "but I don't want to buy milk where I saw my first movie." The theater opened again in December 2016. Today it has two employees and forty volunteers. The neighbors vote every month on which movies they want to see. On Mondays there are showings for the school and on Thursdays for older people, who pay half. Weddings and concerts are held there too. It doesn't earn much, but it doesn't lose money either. "The hardest thing wasn't buying the building, but learning to decide together," Teresa admits. "The first meetings lasted four hours and ended in a fight. Now they last one, and end at the bar." Other towns have already called to ask for advice. She always gives the same answer: don't start with the money, start by asking people what they remember.
? ¿Por qué cerró don Emilio el cine en 2015? ;; Why did Don Emilio close the theater in 2015?
* por su salud ;; because of his health
- porque perdía dinero ;; because it was losing money
- porque sus hijos lo vendieron ;; because his children sold it
? ¿Qué pasó en la reunión de la escuela? ;; What happened at the meeting at the school?
* Fue mucha más gente de la que esperaban. ;; Many more people went than expected.
- La gente no aceptó la idea. ;; People didn't accept the idea.
- Reunieron todo el dinero. ;; They raised all the money.
? Don Emilio bajó el precio porque… ;; Don Emilio lowered the price because…
* no quería que el cine se convirtiera en un supermercado. ;; he didn't want the theater to turn into a supermarket.
- la empresa cambió de opinión. ;; the company changed its mind.
- el edificio estaba en malas condiciones. ;; the building was in bad condition.
? ¿Quién decide qué películas se ven? ;; Who decides which movies are shown?
* los vecinos ;; the neighbors
- Teresa
- los dos empleados ;; the two employees
? Según Teresa, lo más difícil fue… ;; According to Teresa, the hardest thing was…
* ponerse de acuerdo. ;; agreeing with each other.
- conseguir el dinero. ;; getting the money.
- encontrar voluntarios. ;; finding volunteers.
? ¿Qué consejo da Teresa a otros pueblos? ;; What advice does Teresa give other towns?
* empezar por los recuerdos de la gente ;; to start with people's memories
- pedir un préstamo ;; to ask for a loan
- contratar a un experto ;; to hire an expert

= r match ;; Tres personas cuentan cómo cambiaron de vida. ¿Quién dice cada cosa? ;; Three people tell how they changed their lives. Who says each thing?
: NURIA. Era abogada en una empresa grande y ganaba muy bien, pero dormía cuatro horas. Un día me desmayé en una reunión. El médico me dijo que tenía que parar. Pedí un mes de vacaciones y me fui a la casa de mi abuela, que tenía gallinas y un jardín. Empecé a cuidar las plantas para no pensar. Nunca volví a la oficina. Hoy vendo verduras a doce restaurantes. Gano la mitad y trabajo casi lo mismo, pero ahora, cuando estoy cansada, sé por qué. Mi madre todavía le dice a la gente que soy abogada. ;; NURIA. I was a lawyer at a big company and earned very well, but I slept four hours. One day I fainted in a meeting. The doctor told me I had to stop. I asked for a month's vacation and went to my grandmother's house, which had hens and a garden. I started looking after the plants so as not to think. I never went back to the office. Today I sell vegetables to twelve restaurants. I earn half and work almost as much, but now, when I'm tired, I know why. My mother still tells people I'm a lawyer.
: BRUNO. Tenía cincuenta y dos años cuando cerró la fábrica donde trabajé toda la vida. Mandé cien solicitudes y nadie me contestó. Mi hija me dijo: «Papá, tú siempre arreglas las bicicletas de todos». Me pareció una broma, pero con el dinero de la fábrica alquilé un garaje. El primer mes reparé seis bicicletas; ahora, seis al día. Lo que más me costó fue aprender a cobrar, porque antes lo hacía gratis. Mi hija lleva las cuentas y las redes sociales. Yo no entiendo ni una palabra, pero funciona. ;; BRUNO. I was fifty-two when the factory where I'd worked all my life closed. I sent a hundred applications and nobody answered. My daughter said to me, "Dad, you always fix everyone's bikes." I thought it was a joke, but with the money from the factory I rented a garage. The first month I repaired six bikes; now, six a day. What I found hardest was learning to charge, because before I did it for free. My daughter does the accounts and the social media. I don't understand a word, but it works.
: ALMA. De niña quería ser médica, pero en mi casa no había dinero. Me casé joven y crié a cuatro hijos. Cuando el último se fue a la universidad, me inscribí yo también. Tenía cuarenta y siete años y era mayor que algunos profesores. Los primeros exámenes los reprobé: no me acordaba de cómo se estudia. Mis compañeros me prestaban sus apuntes y yo les llevaba sopa. Me gradué el mismo año que mi hijo. No soy médica, sino enfermera, y trabajo de noche. Me encanta. ;; ALMA. As a child I wanted to be a doctor, but there was no money at home. I married young and raised four children. When the last one went off to college, I enrolled too. I was forty-seven and older than some of the professors. I failed the first exams: I didn't remember how to study. My classmates lent me their notes and I brought them soup. I graduated the same year as my son. I'm not a doctor but a nurse, and I work nights. I love it.
? Cambió de vida por un problema de salud. ;; Changed life because of a health problem.
* A
? Convirtió en trabajo algo que ya hacía por los demás. ;; Turned something already done for others into a job.
* B
? Cumplió, en parte, un sueño de la infancia. ;; Partly fulfilled a childhood dream.
* C
? Alguien de su familia no acepta el cambio. ;; Someone in the family doesn't accept the change.
* A
? Trabaja con su hija. ;; Works with a daughter.
* B
? Al principio tuvo malos resultados. ;; Had bad results at first.
* C

= r match ;; Lea el texto. ¿Qué frase va en cada espacio? Hay dos que no necesita. ;; Read the text. Which sentence goes in each gap? There are two you don't need.
# Dormir la siesta ;; Taking a nap
| En muchos países, la siesta tiene mala fama. Se piensa que es una costumbre de gente floja. (1) Varios investigadores han comprobado que un sueño corto después de comer mejora la memoria y el estado de ánimo. ;; In many countries the nap has a bad name. People think it's a habit of lazy people. (1) Several researchers have shown that a short sleep after eating improves memory and mood.
| El secreto está en la duración. Lo ideal son veinte minutos. (2) Entonces uno se despierta confundido y más cansado que antes. Por eso los expertos recomiendan poner una alarma. ;; The secret is in the length. The ideal is twenty minutes. (2) Then you wake up confused and more tired than before. That's why experts recommend setting an alarm.
| También importa la hora. El mejor momento es entre la una y las tres de la tarde. (3) Las personas que tienen insomnio deberían evitar la siesta por completo. ;; The time matters too. The best moment is between one and three in the afternoon. (3) People who have insomnia should avoid naps completely.
| Algunas empresas ya se han dado cuenta de sus ventajas. (4) Al principio, los jefes temían que la gente trabajara menos. Ocurrió lo contrario: hubo menos errores y menos discusiones. ;; Some companies have already noticed its advantages. (4) At first the bosses were afraid that people would work less. The opposite happened: there were fewer mistakes and fewer arguments.
| Curiosamente, en España y en América Latina cada vez se duerme menos la siesta. (5) Con una hora para comer y una para viajar, no queda tiempo para la cama. ;; Curiously, in Spain and Latin America people nap less and less. (5) With an hour to eat and an hour to travel, there's no time left for bed.
| Mi abuelo no necesitaba estudios científicos. Durmió la siesta todos los días de su vida, y vivió noventa y seis años. (6) «A dormir», decía él, «que el mundo puede esperar». ;; My grandfather didn't need scientific studies. He took a nap every day of his life, and lived to ninety-six. (6) "Off to sleep," he'd say. "The world can wait."
: Sin embargo, la ciencia dice otra cosa. ;; However, science says something else.
: Si dormimos más de una hora, entramos en un sueño profundo. ;; If we sleep more than an hour, we go into a deep sleep.
: Si la hacemos más tarde, será difícil dormir por la noche. ;; If we take it later, it will be hard to sleep at night.
: Una de ellas puso camas en una sala tranquila. ;; One of them put beds in a quiet room.
: La razón es que mucha gente vive lejos de su trabajo. ;; The reason is that many people live far from their work.
: Cuando le preguntaban por su secreto, cerraba los ojos. ;; When people asked him his secret, he closed his eyes.
: Por eso hay que beber mucha agua. ;; That's why you have to drink a lot of water.
: Los animales, en cambio, duermen de noche. ;; Animals, on the other hand, sleep at night.
? (1)
* A
? (2)
* B
? (3)
* C
? (4)
* D
? (5)
* E
? (6)
* F

= r mc ;; Lea la carta y elija la palabra correcta para cada espacio. ;; Read the letter and choose the right word for each gap.
# Una carta al hotel ;; A letter to the hotel
| Estimados señores: Me dirijo a ustedes (1) hacer una queja sobre mi última visita a su hotel. Mi esposa y yo (2) una habitación con vista al mar con dos meses de anticipación. Cuando llegamos, nos dijeron que ya no quedaba ninguna y nos dieron una que daba al estacionamiento. Además, el aire acondicionado no funcionaba y nadie vino a repararlo, aunque llamamos tres veces. Antes de esta visita siempre (3) muy contentos con su servicio. Por eso nos sorprendió que el gerente no nos (4) ninguna explicación. Creo que es justo que ustedes nos (5) la mitad del dinero. Les adjunto una copia de la reservación y de la factura. Espero su respuesta. Si no la recibo en dos semanas, me (6) con la oficina del consumidor. Atentamente, Julio Paz ;; Dear Sirs, I'm writing to you (1) make a complaint about my last visit to your hotel. My wife and I (2) a room with a sea view two months in advance. When we arrived, we were told there were none left and were given one facing the parking lot. Besides, the air conditioning didn't work and nobody came to fix it, although we called three times. Before this visit we had always (3) very happy with your service. That's why we were surprised that the manager didn't (4) us any explanation. I think it's fair that you (5) us half the money. I attach a copy of the reservation and of the bill. I await your reply. If I don't receive one in two weeks, I will (6) the consumer office. Sincerely, Julio Paz
? (1)
* para
- por
- de
? (2)
* habíamos reservado
- hemos reservado
- reservaríamos
? (3)
* habíamos estado
- estaremos
- estemos
? (4)
* diera
- dio
- daría
? (5)
* devuelvan
- devuelven
- devolvieron
? (6)
* comunicaré
- comunicaba
- comunique

@ L 40
= l mc ;; Escuche seis mensajes cortos y elija la respuesta correcta. ;; Listen to six short messages and choose the right answer.
> f: Hola, Marcos, soy Elena. Mira, sé que te prometí ayudarte con la mudanza el sábado, pero mi hermana tuvo su bebé anoche, un mes antes de lo esperado. Están bien los dos. Me voy ahora mismo al hospital, que está a tres horas. ¿Te sirve que vaya el domingo por la tarde? Avísame. ;; Hi Marcos, it's Elena. Look, I know I promised to help you with the move on Saturday, but my sister had her baby last night, a month earlier than expected. They're both fine. I'm off to the hospital right now, it's three hours away. Would it help if I came on Sunday afternoon? Let me know.
? Elena llama para… ;; Elena is calling to…
* cambiar el día en que va a ayudar. ;; change the day she's going to help.
- pedirle el carro a Marcos. ;; ask Marcos for his car.
- decir que no puede ayudar. ;; say she can't help.
> m: Señores clientes, les recordamos que la tienda cierra en quince minutos. Los que quieran probarse ropa pueden hacerlo mañana desde las diez. Hoy, si gastan más de cincuenta dólares, pueden llevarse una bolsa de algodón gratuita. Pídanla en cualquier caja antes de pagar. ;; Customers, we remind you that the store closes in fifteen minutes. If you'd like to try on clothes, you can do so tomorrow from ten. Today, if you spend more than fifty dollars, you can take home a free cotton bag. Ask for it at any register before paying.
? Para recibir el regalo hay que… ;; To get the gift you have to…
* pedirlo antes de pagar. ;; ask for it before paying.
- volver mañana. ;; come back tomorrow.
- probarse la ropa. ;; try on the clothes.
> f2: Buenos días. Le llamo de la escuela de su hijo Mateo. No se preocupe, no está enfermo. Es que olvidó el dinero y el permiso para la excursión de hoy, y el autobús sale a las diez. Si alguien nos envía una foto del permiso firmado, puede ir. El dinero nos lo da mañana. ;; Good morning. I'm calling from your son Mateo's school. Don't worry, he isn't sick. It's just that he forgot the money and the permission slip for today's excursion, and the bus leaves at ten. If someone sends us a photo of the signed slip, he can go. You can give us the money tomorrow.
? ¿Qué necesita la escuela antes de las diez? ;; What does the school need before ten?
* el permiso firmado ;; the signed permission slip
- el dinero ;; the money
- que alguien recoja a Mateo ;; someone to pick up Mateo
> m2: Me llamo Rubén y llevo seis años viviendo sin carro. La gente cree que lo hice por el medio ambiente, y me gustaría decir que sí. La verdad es que me lo robaron, y mientras esperaba el dinero del seguro, me di cuenta de que en bicicleta llegaba antes. Y de que dormía mejor. ;; My name is Rubén and I've been living without a car for six years. People think I did it for the environment, and I'd like to say yes. The truth is that it was stolen, and while I was waiting for the insurance money, I realized that by bike I got there sooner. And that I slept better.
? ¿Por qué dejó Rubén el carro? ;; Why did Rubén give up his car?
* Se quedó sin él y descubrió que no lo necesitaba. ;; He lost it and discovered he didn't need it.
- Quería proteger el medio ambiente. ;; He wanted to protect the environment.
- No podía pagar la gasolina. ;; He couldn't afford the gas.
> f: Atención, pasajeros del tren a Córdoba. Por un problema en la vía, el tren no saldrá del andén cuatro, sino del nueve. La hora de salida no cambia. Los pasajeros que necesiten ayuda con el equipaje pueden dirigirse al empleado de chaqueta amarilla. ;; Attention, passengers for Córdoba. Because of a problem on the track, the train will leave not from platform four but from platform nine. The departure time doesn't change. Passengers who need help with luggage can go to the employee in the yellow jacket.
? ¿Qué ha cambiado? ;; What has changed?
* el lugar de salida ;; the place of departure
- la hora ;; the time
- el destino ;; the destination
> m: Doctora, soy el señor Campos. Tomé las pastillas durante cinco días, como me dijo, y la tos se fue. Pero desde ayer tengo la piel roja y me pica todo el cuerpo. No tengo fiebre. ¿Será por la medicina? Tengo cita con usted el jueves, pero no sé si debo esperar. ;; Doctor, it's Mr. Campos. I took the pills for five days, as you told me, and the cough is gone. But since yesterday my skin has been red and my whole body itches. I don't have a fever. Could it be the medicine? I have an appointment with you on Thursday, but I don't know whether I should wait.
? El señor Campos quiere saber si… ;; Mr. Campos wants to know if…
* necesita ver a la doctora antes. ;; he needs to see the doctor sooner.
- puede dejar de tener tos. ;; he can stop having a cough.
- tiene que comprar más pastillas. ;; he has to buy more pills.

= l mc ;; Escuche a Irene, que habla de su trabajo en un faro. Elija la respuesta correcta. ;; Listen to Irene, who talks about her work at a lighthouse. Choose the right answer.
>> f2: Buenas tardes a todos y gracias por invitarme. Me llamo Irene, y durante once años viví y trabajé en un faro. ;; Good afternoon, everyone, and thank you for inviting me. My name is Irene, and for eleven years I lived and worked in a lighthouse.
>> f2: Todo empezó por casualidad. Yo era maestra de música en la capital. Un verano leí en el periódico un anuncio muy pequeño: «Se busca persona tranquila para un faro». Me reí, pero lo guardé. ;; It all began by chance. I was a music teacher in the capital. One summer I read a very small ad in the newspaper: "Quiet person wanted for a lighthouse." I laughed, but I kept it.
>> f2: Tres semanas después estaba en un barco con dos maletas y mi violín. Mis amigos decían que no aguantaría ni un mes. Mi madre fue más generosa: me dio un año. ;; Three weeks later I was on a boat with two suitcases and my violin. My friends said I wouldn't last a month. My mother was more generous: she gave me a year.
>> f2: El trabajo no era difícil. Tenía que revisar las luces, anotar el tiempo tres veces al día y hablar por radio con los barcos. Lo difícil era el silencio. Las primeras noches ponía la radio para oír una voz. ;; The work wasn't difficult. I had to check the lights, write down the weather three times a day and talk to the ships by radio. The hard part was the silence. The first few nights I turned on the radio to hear a voice.
>> f2: Después me acostumbré. Aprendí a distinguir los barcos por el sonido del motor, y a los pájaros por su canto. Escribí muchas canciones allí. Creo que son las mejores que he hecho. ;; Then I got used to it. I learned to tell the boats apart by the sound of their engines, and the birds by their song. I wrote many songs there. I think they're the best I've done.
>> f2: Me preguntan siempre si tuve miedo. Una sola vez, en el invierno del tercer año. Hubo una tormenta de cuatro días. Las olas rompieron la puerta de abajo y me quedé sin electricidad. ;; People always ask me if I was afraid. Only once, in the winter of the third year. There was a storm that lasted four days. The waves broke the door downstairs and I lost the electricity.
>> f2: Aquella noche un barco de pesca me llamó por radio. No encontraban la entrada al puerto. Yo no tenía luz para ayudarlos, así que subí con una lámpara de mano y la moví durante dos horas. ;; That night a fishing boat called me by radio. They couldn't find the entrance to the harbor. I had no light to help them with, so I went up with a hand lamp and moved it for two hours.
>> f2: Llegaron los seis. Uno de ellos, Tomás, volvió una semana después con una caja de pescado para darme las gracias. Hoy es mi marido, pero esa es otra historia. ;; All six made it. One of them, Tomás, came back a week later with a box of fish to thank me. Today he's my husband, but that's another story.
>> f2: El faro se cerró hace cuatro años. Ahora las luces funcionan solas, con una computadora. No estoy enojada, es lógico. Pero una máquina no sube con una lámpara. ;; The lighthouse closed four years ago. Now the lights work by themselves, with a computer. I'm not angry, it's logical. But a machine doesn't go up with a lamp.
>> f2: Vivimos en el pueblo, enfrente del mar. Doy clases de violín a los hijos de los pescadores. Y todas las noches, antes de dormir, miro hacia el faro para ver si está encendido. ;; We live in the village, facing the sea. I teach violin to the fishermen's children. And every night, before I go to sleep, I look toward the lighthouse to see if it's lit.
? Irene supo del trabajo… ;; Irene found out about the job…
* por un anuncio. ;; from an ad.
- por un amigo. ;; from a friend.
- por su madre. ;; from her mother.
? ¿Qué fue lo más difícil al principio? ;; What was hardest at first?
* no oír a nadie ;; not hearing anyone
- el trabajo con las luces ;; the work with the lights
- el frío ;; the cold
? En el faro, Irene… ;; At the lighthouse, Irene…
* escribió música. ;; wrote music.
- dio clases. ;; gave lessons.
- crió pájaros. ;; raised birds.
? Durante la tormenta, Irene… ;; During the storm, Irene…
* ayudó a un barco con una lámpara. ;; helped a boat with a lamp.
- llamó por radio para pedir ayuda. ;; radioed for help.
- salió del faro. ;; left the lighthouse.
? ¿Quién es Tomás? ;; Who is Tomás?
* uno de los hombres del barco ;; one of the men on the boat
- el jefe de Irene ;; Irene's boss
- su primer alumno ;; her first student
? ¿Qué piensa Irene del cierre del faro? ;; What does Irene think about the lighthouse closing?
* Lo entiende, pero le da pena. ;; She understands it, but it saddens her.
- Está muy enojada. ;; She's very angry.
- Está contenta de haberse ido. ;; She's glad she left.

= l mc ;; Escuche un programa de noticias y elija la respuesta correcta. ;; Listen to a news program and choose the right answer.
>> m: Buenas noches. Estas son las noticias más importantes de hoy. ;; Good evening. These are today's most important stories.
>> f: La ciudad tendrá diez nuevos kilómetros de ciclovía antes del verano. El alcalde explicó que el proyecto costará menos de lo previsto, porque usará calles que ya existen. Algunos comerciantes están en contra: temen perder clientes sin carro. ;; The city will have ten new kilometers of bike lane before the summer. The mayor explained that the project will cost less than planned, because it will use streets that already exist. Some shopkeepers are against it: they're afraid of losing customers without cars.
>> m: Los trabajadores del aeropuerto terminaron ayer su huelga después de nueve días. Consiguieron un aumento del cuatro por ciento, aunque pedían el doble. Los vuelos vuelven a la normalidad mañana. ;; The airport workers ended their strike yesterday after nine days. They got a raise of four percent, although they were asking for double. Flights return to normal tomorrow.
>> f: Una niña de once años ganó el premio nacional de ciencia con un invento sencillo: un vaso que cambia de color cuando el agua no se puede beber. Dijo que se le ocurrió durante un viaje a casa de sus abuelos. ;; An eleven-year-old girl won the national science prize with a simple invention: a glass that changes color when water isn't safe to drink. She said she thought of it on a trip to her grandparents' home.
>> m: En deportes, la selección femenina de básquetbol perdió la final por un solo punto. A pesar de la derrota, miles de personas las esperaron en la estación para darles las gracias. ;; In sports, the women's national basketball team lost the final by just one point. In spite of the defeat, thousands of people waited for them at the station to thank them.
>> f: La biblioteca central estará cerrada en agosto por reparaciones. Los usuarios podrán llevarse hasta quince libros en julio, en lugar de cinco, y devolverlos en septiembre. ;; The central library will be closed in August for repairs. Users can take out up to fifteen books in July, instead of five, and return them in September.
>> m: Y terminamos con el tiempo. Se acabó el calor: a partir del jueves bajan las temperaturas y llegan las lluvias, sobre todo al oeste. El fin de semana habrá tormentas en la montaña, así que los que piensen subir deberían esperar. ;; And we end with the weather. The heat is over: from Thursday temperatures will fall and the rains arrive, above all in the west. At the weekend there will be storms in the mountains, so anyone thinking of going up should wait.
? El proyecto de la ciclovía es más barato porque… ;; The bike lane project is cheaper because…
* no hay que construir calles nuevas. ;; no new streets have to be built.
- lo pagan los comerciantes. ;; the shopkeepers are paying for it.
- es más corto. ;; it's shorter.
? Los trabajadores del aeropuerto… ;; The airport workers…
* consiguieron menos de lo que querían. ;; got less than they wanted.
- siguen en huelga. ;; are still on strike.
- consiguieron todo lo que pedían. ;; got everything they asked for.
? El invento de la niña sirve para… ;; The girl's invention is for…
* saber si el agua es segura. ;; knowing whether water is safe.
- limpiar el agua. ;; cleaning water.
- beber en los viajes. ;; drinking on trips.
? ¿Qué pasó con el equipo de básquetbol? ;; What happened with the basketball team?
* Perdió, pero la gente la recibió con cariño. ;; It lost, but people gave it a warm welcome.
- Ganó por un punto. ;; It won by one point.
- Llegó tarde a la final. ;; It was late for the final.
? En julio, los usuarios de la biblioteca pueden… ;; In July, library users can…
* llevarse más libros de lo normal. ;; take out more books than usual.
- entrar solo por la mañana. ;; only go in the morning.
- devolver los libros en otra biblioteca. ;; return books at another library.
? El fin de semana es mejor… ;; On the weekend it's better…
* no ir a la montaña. ;; not to go to the mountains.
- ir al oeste. ;; to go west.
- llevar ropa de verano. ;; to wear summer clothes.

= l match ;; Seis personas hablan de su relación con el teléfono. ¿Qué frase corresponde a cada una? Hay tres que no necesita. ;; Six people talk about their relationship with their phone. Which sentence goes with each? There are three you don't need.
: Lo deja fuera del dormitorio. ;; Leaves it outside the bedroom.
: Lo usa para no perderse. ;; Uses it so as not to get lost.
: Le ayudó en una emergencia. ;; It helped in an emergency.
: No quiere tener uno. ;; Doesn't want to have one.
: Lo perdió y fue feliz. ;; Lost it and was happy.
: Habla con su familia que está lejos. ;; Talks to family far away.
: Trabaja con él. ;; Works with it.
: Cambia de teléfono cada año. ;; Changes phones every year.
: Se enoja cuando otros lo miran en la mesa. ;; Gets angry when others look at it at the table.
> f: Mi hija vive en Australia. Cuando allá es de noche, aquí es de día. Todos los domingos desayuno con ella, que cena, con el teléfono apoyado en el azucarero. Ayer mi nieta me enseñó a decir «buenas noches» en inglés. ;; My daughter lives in Australia. When it's night there, it's day here. Every Sunday I have breakfast with her while she has dinner, with the phone leaning on the sugar bowl. Yesterday my granddaughter taught me to say "good night" in English.
? Persona 1 ;; Person 1
* F
> m: Se me cayó al mar el segundo día de vacaciones. Al principio me puse muy nervioso. Pero después leí dos libros, conocí a los vecinos y dormí como un niño. Cuando volví, tardé una semana en comprar otro. ;; I dropped it in the sea on the second day of my vacation. At first I got very nervous. But then I read two books, met the neighbors and slept like a child. When I got back, it took me a week to buy another.
? Persona 2 ;; Person 2
* E
> f2: Antes, lo primero que veía por la mañana eran las malas noticias. Un día compré un despertador de los antiguos y ahora el teléfono duerme en la cocina. Mi marido dice que estoy de mejor humor. ;; Before, the first thing I saw in the morning was the bad news. One day I bought an old-fashioned alarm clock, and now the phone sleeps in the kitchen. My husband says I'm in a better mood.
? Persona 3 ;; Person 3
* A
> m2: Hago pasteles por encargo, y todos los pedidos me llegan por mensaje. También pongo las fotos en internet. Sin el teléfono tendría que cerrar el negocio. Eso sí, siempre está lleno de mantequilla. ;; I make cakes to order, and all the orders come to me by message. I also put the photos online. Without the phone I'd have to close the business. Mind you, it's always covered in butter.
? Persona 4 ;; Person 4
* G
> f: El año pasado me rompí una pierna caminando sola por la montaña. No había nadie. Por suerte, tenía un poco de señal, y pude mandar mi posición a los bomberos. Llegaron en cuarenta minutos. ;; Last year I broke a leg walking alone in the mountains. There was nobody around. Luckily I had a little signal, and I could send my position to the rescue services. They got there in forty minutes.
? Persona 5 ;; Person 5
* C
> m: En mi casa hay una regla: a la hora de cenar, todos los teléfonos en una caja. Si alguien lo saca, lava los platos. Mis hijos protestaron mucho al principio. Pero no soporto hablar con gente que mira hacia abajo. ;; In my home there's a rule: at dinner time, all phones in a box. If anyone takes theirs out, they wash the dishes. My children protested a lot at first. But I can't stand talking to people who are looking down.
? Persona 6 ;; Person 6
* I

= l match ;; Escuche a Rosa y a Julián, que hablan de su viaje. ¿A quién corresponde cada frase? ;; Listen to Rosa and Julián, who are talking about their trip. Who does each sentence fit?
: Rosa
: Julián
: ninguno de los dos ;; neither of them
>> m2: ¿Ya compraste los boletos para Colombia, Rosa? ;; Have you bought the tickets for Colombia yet, Rosa?
>> f2: Todavía no. Quería hablar contigo primero. ¿Seguro que quieres ir dos semanas a la selva? ;; Not yet. I wanted to talk to you first. Are you sure you want to go to the jungle for two weeks?
>> m2: Claro. Es lo que siempre he soñado. Desde niño, cuando mi tío me contaba sus viajes. ;; Of course. It's what I've always dreamed of. Since I was a child, when my uncle used to tell me about his trips.
>> f2: Ya, pero yo odio los mosquitos. Y no hay ni ducha caliente. ;; Yes, but I hate mosquitoes. And there isn't even a hot shower.
>> m2: El año pasado fuimos a tu hotel de la playa, y me aburrí muchísimo. ;; Last year we went to your beach hotel, and I got terribly bored.
>> f2: No te aburriste, te quemaste, que es diferente. ;; You didn't get bored, you got sunburned, which is different.
>> m2: ¿Y si hacemos una semana de cada cosa? ;; What if we do a week of each?
>> f2: Eso me gusta más. Primero la selva, y después descansamos en la costa. ;; I like that better. First the jungle, and then we rest on the coast.
>> m2: Perfecto. Pero hay que ponerse la vacuna un mes antes. Yo ya me la puse. ;; Perfect. But you have to get the vaccine a month before. I've already had mine.
>> f2: ¿Ya? ¡Entonces ya lo tenías decidido! ;; Already? So you'd already made up your mind!
>> m2: Bueno… tenía esperanza. ;; Well… I was hopeful.
>> f2: Pido cita mañana. ¿Y quién cuida a la perra? ;; I'll make an appointment tomorrow. And who'll look after the dog?
>> m2: Mi hermano no puede, ya le pregunté. Tiene alergia. ;; My brother can't, I've already asked him. He's allergic.
>> f2: Entonces hablo con mi madre. Le encanta esa perra, más que yo. ;; Then I'll talk to my mother. She loves that dog, more than me.
>> m2: Y yo busco un guía. Me han recomendado a una chica que trabaja con las comunidades de la zona. ;; And I'll look for a guide. I've been recommended a woman who works with the local communities.
>> f2: Bien. Pero si veo una araña más grande que mi mano, me voy a la playa ese mismo día. ;; Good. But if I see a spider bigger than my hand, I'm off to the beach that same day.
? Ya tiene la vacuna. ;; Has already had the vaccine.
* B
? Prefiere las vacaciones en la playa. ;; Prefers beach vacations.
* A
? Ha comprado los boletos. ;; Has bought the tickets.
* C
? Soñaba con este viaje desde la infancia. ;; Has dreamed of this trip since childhood.
* B
? Va a buscar a alguien para cuidar a la perra. ;; Is going to find someone to look after the dog.
* A
? Ya conoce la selva. ;; Already knows the jungle.
* C

@ W 60
= w write 100 ;; Lea el mensaje de un amigo y conteste. Escriba entre 100 y 120 palabras. ;; Read a friend's message and reply. Write 100 to 120 words.
~ Hola: ¿Cómo va todo? Tengo que contarte algo: me ofrecieron un trabajo en tu ciudad. Es un buen puesto, pero no conozco a nadie allí, excepto a ti. Además, tendría que mudarme en un mes. Mi familia está en contra, y yo no sé qué hacer. ¿Cómo es vivir allí? ¿Es caro? ¿Qué harías tú en mi lugar? ¿Podría quedarme en tu casa unos días mientras busco apartamento? Escríbeme pronto, por favor. Un abrazo, Diego ;; Hi! How's everything? I have something to tell you: I've been offered a job in your city. It's a good position, but I don't know anyone there except you. Besides, I'd have to move within a month. My family is against it, and I don't know what to do. What's it like living there? Is it expensive? What would you do in my place? Could I stay at your home for a few days while I look for an apartment? Write soon, please. A hug, Diego
? Escriba a Diego. ;; Write to Diego.
. salude y reaccione a la noticia ;; say hello and react to the news
. explique cómo es vivir en su ciudad ;; explain what it's like to live in your city
. dígale qué haría usted en su lugar ;; tell him what you would do in his place
. conteste si puede quedarse en su casa ;; answer whether he can stay at your home
. despídase ;; say goodbye
m Querido Diego: ¡Qué buena noticia! Me alegro mucho de que te hayan ofrecido ese trabajo. Vivir aquí es agradable: hay buenos parques, la gente es amable y se puede ir en bicicleta a casi todas partes. Lo malo es que los alquileres han subido mucho, sobre todo en el centro. Yo, en tu lugar, aceptaría. Es normal que tu familia esté preocupada, pero es tu vida, y siempre puedes volver si no te gusta. Claro que puedes quedarte en mi casa. Tengo un sofá muy cómodo y me encantaría que vinieras. Mientras buscas apartamento, te presento a mis amigos. Avísame cuándo llegas para que vaya a buscarte a la estación. Un abrazo muy fuerte, Ana ;; Dear Diego, What good news! I'm so glad they've offered you that job. Living here is pleasant: there are good parks, people are friendly and you can go almost everywhere by bike. The bad thing is that rents have gone up a lot, especially downtown. In your place I would accept. It's normal for your family to be worried, but it's your life, and you can always go back if you don't like it. Of course you can stay at my home. I have a very comfortable sofa and I'd love you to come. While you look for an apartment, I'll introduce you to my friends. Let me know when you're arriving so that I can pick you up at the station. A big hug, Ana
= w write 130 ;; Elija uno de los dos temas. Escriba entre 130 y 150 palabras. ;; Choose one of the two topics. Write 130 to 150 words.
? Escriba su texto. ;; Write your text.
o En un foro de internet leyó: «Las cosas importantes no se aprenden en la escuela». Cuente algo importante que aprendió fuera de la escuela: qué fue, quién se lo enseñó, cómo ocurrió y por qué todavía le sirve. Diga también si está de acuerdo con la frase. ;; On an internet forum you read: "The important things aren't learned at school." Tell about something important you learned outside school: what it was, who taught you, how it happened and why it's still useful. Say too whether you agree with the sentence.
o Su ciudad quiere cerrar el centro a los carros. Escriba al periódico: explique cómo es la situación ahora, qué ventajas y desventajas tiene la idea, y qué opina usted. ;; Your city wants to close downtown to cars. Write to the newspaper: explain what the situation is now, what advantages and disadvantages the idea has, and what you think.
m Cuando tenía doce años, mi abuela me enseñó a coser un botón. Parece poca cosa, pero aquella tarde aprendí mucho más. Yo quería terminar rápido, y el hilo se rompió tres veces. Cada vez, ella lo quitaba todo y decía con calma: «Otra vez». No se enojó nunca. A la cuarta, el botón quedó perfecto y yo estaba muy orgullosa. Desde entonces, cuando algo me sale mal, oigo su voz. Me ha ayudado en los exámenes, en el trabajo y hasta para aprender español. ¿Estoy de acuerdo con la frase? Solo en parte. En la escuela aprendí a leer, y sin eso no podría escribir esto. Es verdad que la paciencia no aparece en ningún examen, pero también tuve maestros que me la enseñaron. Creo que lo importante se aprende de las personas, no de los edificios. Algunas están en la escuela y otras, en la cocina de casa. ;; When I was twelve, my grandmother taught me to sew on a button. It seems like a small thing, but that afternoon I learned much more. I wanted to finish quickly, and the thread broke three times. Each time she took it all off and said calmly, "Again." She never got angry. The fourth time, the button was perfect and I was very proud. Since then, when something goes wrong, I hear her voice. It has helped me in exams, at work and even in learning Spanish. Do I agree with the sentence? Only in part. At school I learned to read, and without that I couldn't write this. It's true that patience isn't on any exam, but I also had teachers who taught it to me. I think important things are learned from people, not from buildings. Some are at school and others in the kitchen at home.

@ S 15
= s say ;; Hable del tema durante dos o tres minutos. ;; Talk about the topic for two to three minutes.
t 90 120
> f: Hable de un viaje que recuerde bien: adónde fue, con quién, qué pasó, qué fue lo mejor y lo peor, y si volvería. ;; Talk about a trip you remember well: where you went, who with, what happened, what was best and worst, and whether you'd go back.
m Hace cinco años fui a México con mi hermana. Era la primera vez que salíamos de nuestro país. Teníamos poco dinero, así que dormíamos en casas de familias. Lo mejor fue un pueblo en la montaña donde celebraban a su santo: nos invitaron a comer sin conocernos. Lo peor fue que perdí el pasaporte dos días antes de volver. Tuve que pasar un día entero en una oficina, pero un empleado muy amable me ayudó. Claro que volvería. Me gustaría ir en noviembre, para ver el Día de Muertos, y esta vez guardaría el pasaporte en otro lugar. ;; Five years ago I went to Mexico with my sister. It was the first time we'd left our country. We had little money, so we slept in family homes. The best part was a village in the mountains where they were celebrating their saint: they invited us to eat without knowing us. The worst was that I lost my passport two days before going home. I had to spend a whole day in an office, but a very kind employee helped me. Of course I'd go back. I'd like to go in November, to see the Day of the Dead, and this time I'd keep my passport somewhere else.
= s say ;; Conteste las preguntas sobre el mismo tema. ;; Answer the questions on the same topic.
t 0 30
> f: ¿Prefiere viajar solo o acompañado? ¿Por qué? ;; Do you prefer to travel alone or with others? Why?
m Prefiero viajar con otra persona, porque me gusta compartir lo que veo. Pero creo que viajar solo es bueno para conocerse mejor. ;; I prefer to travel with someone else, because I like sharing what I see. But I think traveling alone is good for getting to know yourself better.
> f: ¿Qué es lo primero que hace cuando llega a un lugar nuevo? ;; What's the first thing you do when you get to a new place?
m Dejo la maleta y salgo a caminar sin mapa. Después busco un mercado, porque allí se ve cómo vive la gente. ;; I leave my suitcase and go out walking without a map. Then I look for a market, because that's where you see how people live.
> f: ¿Cree que el turismo es bueno para los pueblos pequeños? ;; Do you think tourism is good for small villages?
m Depende. Da trabajo, pero si vienen demasiados turistas, suben los alquileres y los jóvenes tienen que irse. ;; It depends. It provides work, but if too many tourists come, rents go up and young people have to leave.
> f: Si pudiera viajar mañana a cualquier lugar, ¿adónde iría? ;; If you could travel anywhere tomorrow, where would you go?
m Iría a la Patagonia, porque me encantan los paisajes grandes y casi vacíos. ;; I'd go to Patagonia, because I love big, almost empty landscapes.
= s say ;; Describa la imagen y conteste. ;; Describe the picture and answer.
t 0 90
p A mountain bus on its way up
> f: ¿Qué ve en la imagen? Hable del lugar, de lo que pasa y de cómo se sienten las personas. ;; What do you see in the picture? Talk about the place, what's happening and how the people feel.
m En la imagen se ve un autobús que sube por una carretera de montaña. El paisaje es muy verde y el camino parece estrecho. Supongo que es un pueblo lejano y que este autobús es el único transporte. Quizás dentro van personas que vuelven del mercado con sus compras. Creo que están tranquilas, porque hacen este viaje a menudo, pero si hay algún turista, seguramente tiene un poco de miedo. A mí me daría miedo. ;; In the picture you can see a bus going up a mountain road. The landscape is very green and the road looks narrow. I suppose it's a remote village and this bus is the only transport. Maybe inside there are people coming back from the market with their shopping. I think they're calm, because they make this trip often, but if there's a tourist, they're surely a little scared. I would be.
t 0 30
> f: ¿Ha viajado alguna vez en un autobús así? ¿Cómo fue? ;; Have you ever traveled on a bus like that? How was it?
m Sí, una vez, en un viaje con amigos. Duró seis horas y me dolía la espalda, pero conversé con una señora que me regaló una naranja. ;; Yes, once, on a trip with friends. It lasted six hours and my back hurt, but I talked with a lady who gave me an orange.
= s say ;; Usted olvidó su mochila en ese autobús. Hable con la empleada de la empresa. ;; You left your backpack on that bus. Talk to the company's employee.
t 0 25
> f: Buenas tardes. ¿En qué puedo ayudarle? ;; Good afternoon. How can I help you?
m Buenas tardes. Olvidé mi mochila en el autobús que llegó a las dos, y dentro está mi computadora. ;; Good afternoon. I left my backpack on the bus that arrived at two, and my computer is inside.
> f: ¿Me la puede describir? ¿Dónde iba sentado? ;; Can you describe it? Where were you sitting?
m Es una mochila azul, no muy grande, con una bandera. Iba sentado al final, al lado de la ventana. ;; It's a blue backpack, not very big, with a flag. I was sitting at the back, next to the window.
> f: El autobús ya salió otra vez. No vuelve hasta mañana. ;; The bus has already left again. It won't be back until tomorrow.
m ¡Ay, no! ¿No podría usted llamar al conductor? Es muy importante, porque mañana tengo una reunión. ;; Oh no! Couldn't you call the driver? It's very important, because I have a meeting tomorrow.
> f: Está bien, lo llamo. Si la encuentra, ¿cómo le avisamos? ;; All right, I'll call him. If he finds it, how shall we let you know?
m Le dejo mi número de teléfono. Pueden llamarme a cualquier hora. Muchísimas gracias por su ayuda. ;; I'll leave you my phone number. You can call me at any time. Thank you very much for your help.
`;
})(typeof window !== "undefined" ? window : globalThis);
