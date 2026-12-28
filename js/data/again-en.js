/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Only for the English course.
 * SWAP: lines of the shared conversations that talk about learning Spanish, turned round for somebody learning English.
 * AGAIN: more sentences for the English words the shared ones hardly repeat, by theme:  = theme id,  English;Spanish
 * NEEDS A NATIVE SPEAKER'S CHECK. */
(function (g) {
  "use strict";
  const SWAP = `
Do you speak English?;Do you speak Spanish?;¿Habla español?
I speak a little Spanish.;I speak a little English.;Hablo un poco de inglés.
How do you say this in Spanish?;How do you say this in English?;¿Cómo se dice esto en inglés?
Do you speak Spanish?;Do you speak English?;¿Habla inglés?
And how do you say "help"?;And how do you say "ayuda"?;¿Y cómo se dice «ayuda»?
You say "ayuda".;You say "help".;Se dice «help».
I'm learning Spanish because of my family.;I'm learning English because of my job.;Aprendo inglés por mi trabajo.
Spanish isn't hard.;English isn't hard.;El inglés no es difícil.
I study Spanish on Wednesdays.;I study English on Wednesdays.;Estudio inglés los miércoles.
My Spanish level is intermediate.;My English level is intermediate.;Mi nivel de inglés es intermedio.
Oh! I'm from the United States.;Oh! I'm from Mexico.;¡Ah! Soy de México.
It means "exit".;It means "salida".;Significa «salida».
"Desarrollo." With a strong r.;"Squirrel." With an American r.;«Squirrel». Con la r americana.
Desa… I can't.;Squi… I can't.;Squi… No puedo.
De-sa-rro-llo.;Squir-rel.;Squir-rel.
You speak Spanish fluently. How did you do it?;You speak English fluently. How did you do it?;Hablas inglés con fluidez. ¿Cómo lo hiciste?`;

  const AGAIN = `
= hello
Good morning, Ms. Vega.;Buenos días, señora Vega.
Hi, Ms. Ruiz! How are you?;¡Hola, señorita Ruiz! ¿Cómo está?
Mr. Soto is a real gentleman.;El señor Soto es todo un caballero.
Ladies and gentlemen, welcome!;Señoras y señores, ¡bienvenidos!
OK, see you on Friday.;OK, nos vemos el viernes.
Is everything OK?;¿Todo bien?
= people
My grandfather is a quiet guy.;Mi abuelo es un tipo callado.
Those guys are my cousins.;Esos muchachos son mis primos.
Her grandfather has two little boys now.;Su abuelo ahora tiene dos niños pequeños.
The kids are with their grandfather.;Los niños están con su abuelo.
How many kids do you have?;¿Cuántos hijos tienes?
That kid is my nephew.;Ese niño es mi sobrino.
= numbers
It costs zero dollars. It's free!;Cuesta cero dólares. ¡Es gratis!
The temperature is zero.;La temperatura es de cero grados.
My number ends in two zeros.;Mi número termina en dos ceros.
It's only fifty cents.;Son solo cincuenta centavos.
A pound of rice, please.;Una libra de arroz, por favor.
This costs ninety cents a pound.;Esto cuesta noventa centavos la libra.
I need two pounds of meat and ten cents more.;Necesito dos libras de carne y diez centavos más.
= food
Add a little salt to the pan.;Agrega un poco de sal a la sartén.
Water is good for thirst.;El agua es buena para la sed.
I add hot chili peppers to every meal.;Le agrego chile picante a toda la comida.
Hunger is a problem in many countries.;El hambre es un problema en muchos países.
He died of thirst in the movie.;En la película murió de sed.
This meal has a wonderful flavor.;Esta comida tiene un sabor maravilloso.
= home
The cat sleeps by itself in the yard.;El gato duerme solo en el jardín.
We painted the ceiling ourselves.;Nosotros mismos pintamos el techo.
There's a lamp on the bedroom ceiling.;Hay una lámpara en el techo del dormitorio.
My roommate isn't home yet.;Mi compañero de casa todavía no llega.
= travel
The hotel is a mile from here.;El hotel está a una milla de aquí.
It's ten miles to the airport.;Hay diez millas al aeropuerto.
Take the second street on the left.;Tome la segunda calle a la izquierda.
We walked a mile in the heat.;Caminamos una milla con el calor.
My bicycle is in the yard.;Mi bicicleta está en el jardín.
= time
Not yet. Give me five minutes.;Todavía no. Dame cinco minutos.
We have lunch and rest afterward.;Almorzamos y después descansamos.
He gets on the bus at seven and gets off at eight.;Se sube al autobús a las siete y se baja a las ocho.
= small
What does it mean? I don't understand.;¿Qué significa? No entiendo.
I repeat the word to myself.;Me repito la palabra a mí mismo.
What does it mean in Spanish?;¿Qué significa en español?
= about1
Write your age and your last name here.;Escriba aquí su edad y su apellido.
Is the mail here yet?;¿Ya llegó el correo?
At my age, I need my coffee.;A mi edad, necesito mi café.
= describe
The sea is cool and beautiful in the morning.;El mar está fresco y hermoso en la mañana.
The music is too loud for me.;La música está muy fuerte para mí.
= health
It hurts when I touch it.;Me duele cuando lo toco.
I have a toothache. The pain is horrible.;Tengo dolor de muelas. El dolor es horrible.
Do you take my insurance?;¿Aceptan mi seguro?
My insurance doesn't pay for the dentist.;Mi seguro no paga el dentista.
Where's the pain, in your back?;¿Dónde tiene el dolor, en la espalda?
= clothes
These pants are too tight.;Estos pantalones están muy apretados.
Take off your jacket if you're hot.;Quítate la chaqueta si tienes calor.
Wear something warm. It's cool tonight.;Ponte algo abrigado. Está fresco esta noche.
= town
The bank is in the center of the city.;El banco está en el centro de la ciudad.
The laundromat is next to the parking lot.;La lavandería está al lado del estacionamiento.
Is there an ATM in the shopping center?;¿Hay un cajero en el centro comercial?
= restaurant
The waitress is very friendly.;La mesera es muy amable.
Excuse me, are you our waitress?;Disculpe, ¿usted es nuestra mesera?
The grilled fish is quite good.;El pescado asado está bastante bueno.
Enjoy your meal! Be careful, it's hot.;¡Buen provecho! Cuidado, está caliente.
= weather
It's a rainy day. Take an umbrella.;Es un día lluvioso. Lleva paraguas.
It's cool and windy today.;Hoy está fresco y hay viento.
April is a rainy month here.;Abril es un mes lluvioso aquí.
Large clouds bring rain.;Las nubes grandes traen lluvia.
= free
I'm bored. Let's do something fun.;Estoy aburrido. Hagamos algo divertido.
We enjoyed ourselves at the concert.;Nos divertimos en el concierto.
= market
Do you sell chili peppers?;¿Venden chiles?
Large tomatoes are two dollars a pound.;Los tomates grandes están a dos dólares la libra.
= plans
Congratulations! You passed!;¡Felicidades! ¡Aprobaste!
Congratulations on your new house!;¡Felicidades por la casa nueva!
I'm free at noon, so I hope so.;Estoy libre a mediodía, así que ojalá.
= dates
Monday is a public holiday, so the bank is closed.;El lunes es feriado, así que el banco está cerrado.
= relatives
My grandchildren are wonderful.;Mis nietos son maravillosos.
Fat or thin, my dog is beautiful.;Gordo o flaco, mi perro es hermoso.
= routine
I wash my face and brush my teeth.;Me lavo la cara y me cepillo los dientes.
He got dressed by himself.;Se vistió solo.
= kitchen
Put the frying pan on the stove.;Pon la sartén en la estufa.
Add the onion and cook it in a pan.;Agrega la cebolla y cocínala en una sartén.
Add butter to the pan.;Agrega mantequilla a la sartén.
= countries
He's Argentinian, and his roommate is Chinese.;Él es argentino y su compañero de casa es chino.
= signs1
Watch out! The floor is wet.;¡Cuidado! El piso está mojado.
Watch out for the dog!;¡Cuidado con el perro!
= school1
My professor gave us a difficult exam.;Mi profesor nos dio un examen difícil.
My coworker is studying for an exam.;Mi compañero de trabajo estudia para un examen.
= useful
I love music, especially the piano.;Me encanta la música, sobre todo el piano.
It's cold here, especially at night.;Hace frío aquí, sobre todo de noche.
Unfortunately, there's nothing else.;Por desgracia, no hay nada más.
Everybody was there. Who else?;Todos estaban allí. ¿Quién más?
= looks
The twins look similar, but their faces are different.;Los gemelos se parecen, pero sus caras son diferentes.
She has a scarf, and hers is red.;Ella tiene una bufanda, y la suya es roja.
= personality
He's optimistic, but he has a bad temper.;Es optimista, pero tiene mal genio.
She has a strong character.;Tiene un carácter fuerte.
She talks to herself when she's nervous.;Habla sola cuando está nerviosa.
My mother has a kind character.;Mi mamá tiene un carácter amable.
= animals2
The dog barks and moves its tail.;El perro ladra y mueve la cola.
A horse has a long tail.;El caballo tiene la cola larga.
The farmer bought land near the lake.;El campesino compró tierra cerca del lago.
Good land is expensive.;La tierra buena es cara.
= housework
Don't throw away the boxes.;No tires las cajas.
I throw away the trash every night.;Tiro la basura todas las noches.
The laundry room door doesn't lock.;La puerta de la lavandería no cierra con llave.
= transport
The car hit a tree in the parking lot.;El carro chocó con un árbol en el estacionamiento.
A truck hit the traffic light.;Un camión chocó con el semáforo.
Hold on and get off slowly.;Agárrate y bájate despacio.
= food2
A loaf of bread and some roast chicken, please.;Una barra de pan y pollo asado, por favor.
I'm allergic to seafood.;Soy alérgico a los mariscos.
= jobs
The cashier is also a coworker of mine.;La cajera también es compañera mía.
We hire people with experience.;Contratamos gente con experiencia.
Why did they hire him?;¿Por qué lo contrataron?
= now2
I have just seen her go in.;Acabo de verla entrar.
We have just arrived.;Acabamos de llegar.
= doing
Please stand up and go in.;Por favor, pónganse de pie y entren.
He was sitting by himself.;Estaba sentado solo.
= describe3
The table is made of wood, and it's quite heavy.;La mesa es de madera y pesa bastante.
The house has thick wood doors that lock.;La casa tiene puertas gruesas de madera que se cierran con llave.
= feel2
With a little luck, we'll be glad we came.;Con un poco de suerte, nos alegraremos de haber venido.
She was ashamed of herself.;Tenía vergüenza de sí misma.
Will it stop raining? I hope so.;¿Va a dejar de llover? Ojalá.
= help2
The wound is small, but clean it well.;La herida es pequeña, pero límpiala bien.
Can I see your ID?;¿Me muestra su identificación?
The nurse washed his wound.;La enfermera le lavó la herida.
Someone tried to steal my ID.;Alguien intentó robarme la identificación.
= speak3
What does this have to do with me?;¿Qué tiene que ver esto conmigo?
The site doesn't work on my phone.;El sitio no funciona en mi teléfono.
Did you receive my note?;¿Recibiste mi nota?
You'll receive a message from the bank.;Recibirá un mensaje del banco.
= move3
Blow on the soup. It's hot.;Sóplale a la sopa. Está caliente.
The wind blows from the north.;El viento sopla del norte.
Don't point at people.;No señales a la gente.
He pointed at the moon.;Señaló la luna.
Is anything missing? Two spoons are missing.;¿Falta algo? Faltan dos cucharas.
She blew out the candles.;Sopló las velas.
= thing3
I need cash. Where's the ATM?;Necesito efectivo. ¿Dónde está el cajero?
The cashier didn't give me a receipt.;La cajera no me dio recibo.
= trip2
A simple room is enough for us.;Un cuarto sencillo nos basta.
Holiday flights are quite expensive.;Los vuelos en días de fiesta son bastante caros.
What's the currency in Peru?;¿Cuál es la moneda de Perú?
Can I pay in another currency?;¿Puedo pagar en otra moneda?
= past2
It's an old tale with a good title.;Es un cuento viejo con un buen título.
What's the title of the movie?;¿Cuál es el título de la película?
My grandmother told us tales at night.;Mi abuela nos contaba cuentos de noche.
Afterward, everybody danced.;Después, todos bailaron.
Afterward, he wrote her a note.;Después, él le escribió una nota.
= small2
Come closer. I can't hear you.;Acércate. No te oigo.
Call me as soon as you land.;Llámame en cuanto aterrices.
= school
I signed up for a public speaking class.;Me inscribí en una clase de oratoria.
She achieved a lot at college.;Logró mucho en la universidad.
You can achieve it with practice.;Lo puedes lograr con práctica.
= work
She's in charge of the kitchen.;Está a cargo de la cocina.
Who is in charge of deliveries?;¿Quién está a cargo de las entregas?
I get paid every two weeks.;Me pagan cada dos semanas.
When do we get paid?;¿Cuándo nos pagan?
= hotel
We checked in at three.;Nos registramos a las tres.
You can check in online.;Puede registrarse en línea.
= phone
Dial zero for the front desk.;Marque cero para la recepción.
I think you're mistaken. Dial again.;Creo que se equivoca. Marque otra vez.
If I'm not mistaken, she's Ana's coworker.;Si no me equivoco, es compañera de Ana.
How can I get in touch with him?;¿Cómo me comunico con él?
= festival
It's a custom in my country.;Es una costumbre en mi país.
Every family has its customs.;Cada familia tiene sus costumbres.
We all get together and make a toast.;Nos reunimos todos y hacemos un brindis.
= tech
Attach the document and send it to every user.;Adjunta el documento y mándalo a todos los usuarios.
Attach a photo of your ID.;Adjunte una foto de su identificación.
= money
I'd like to transfer fifty dollars.;Quisiera transferir cincuenta dólares.
What amount do you want to withdraw?;¿Qué cantidad quiere retirar?
I owe the same amount as last month.;Debo la misma cantidad que el mes pasado.
Can you transfer it today?;¿Lo puede transferir hoy?
= beach
Sit in the shade or you'll get sunburned.;Siéntate en la sombra o te vas a quemar.
I always get sunburned at the beach.;Siempre me quemo en la playa.
Our shadows are long in the evening.;Nuestras sombras son largas al atardecer.
A shadow moved across the sand.;Una sombra se movió por la arena.
= renting
Is electricity included?;¿Está incluida la electricidad?
The laundry room is on the first floor.;La lavandería está en el primer piso.
= fitness
He scored twice, and we won.;Marcó dos veces y ganamos.
What's the score?;¿Cómo va el marcador?
She's losing weight after her injury.;Está bajando de peso después de su lesión.
= emergency
Is there a fire extinguisher in the car?;¿Hay un extintor en el carro?
I heard a crash and a scream.;Oí un choque y un grito.
Don't scream! It's only a mouse.;¡No grites! Es solo un ratón.
Nobody was hurt in the crash.;Nadie salió herido en el choque.
= nature2
The beauty of nature surprised us.;Nos sorprendió la belleza de la naturaleza.
What a wonderful surprise!;¡Qué maravillosa sorpresa!
= love
Your story doesn't make sense.;Tu historia no tiene sentido.
I don't like surprises.;No me gustan las sorpresas.
= opinions
I'm against the new rules.;Estoy en contra de las reglas nuevas.
Are you for it or against it?;¿Estás a favor o en contra?
It seems to me that it's a good idea.;Me parece que es buena idea.
It seems to me that they don't agree.;Me parece que no están de acuerdo.
It depends. The majority prefer the bus.;Depende. La mayoría prefiere el autobús.
We depend on our families.;Dependemos de nuestras familias.
= learn2
How do you pronounce this word?;¿Cómo se pronuncia esta palabra?
They taught themselves to read.;Aprendieron solos a leer.
The kids can wash themselves now.;Los niños ya se lavan solos.
= work2
We carried out the plan and reduced costs.;Realizamos el plan y redujimos los costos.
The phone has a two-year guarantee.;El teléfono tiene una garantía de dos años.
I can't guarantee anything.;No puedo garantizar nada.
There's no guarantee of success.;No hay garantía de éxito.
= link2
This movie isn't suitable for children.;Esta película no es apta para niños.
We're looking for a suitable place.;Buscamos un lugar adecuado.
Nowadays, everybody has a cell phone.;Actualmente todos tienen celular.
= world2
The illness spread in winter.;La enfermedad se extendió en invierno.
He had a serious illness as a child.;Tuvo una enfermedad grave de niño.
Two events caused the illness to spread.;Dos sucesos hicieron que la enfermedad se extendiera.
= people3
Our nearby friends play an important role.;Los amigos que viven cerca tienen un papel importante.
= think3
They rejected my idea.;Rechazaron mi idea.
Why did the bank reject the application?;¿Por qué rechazó el banco la solicitud?
Can you summarize the article?;¿Puedes resumir el artículo?
Summarize it in two sentences.;Resúmelo en dos oraciones.
Take into account that it's a holiday.;Ten en cuenta que es día feriado.
We took the weather into account.;Tuvimos en cuenta el tiempo.
= place3
I love the hotel and its surroundings.;Me encanta el hotel y sus alrededores.
Urban surroundings can be noisy.;Los entornos urbanos pueden ser ruidosos.
How many inhabitants does the island have?;¿Cuántos habitantes tiene la isla?
= life3
Life was a struggle, but we overcame it.;La vida era una lucha, pero la superamos.
Many families struggle to pay the rent.;Muchas familias luchan para pagar la renta.
We reached our destination at night.;Llegamos a nuestro destino de noche.
What's your final destination?;¿Cuál es su destino final?
He blames himself, and he suffers.;Se echa la culpa y sufre.
= link3
It costs twice as much here.;Aquí cuesta el doble.
She earns twice as much as I do.;Gana el doble que yo.
Not even the others knew.;Ni siquiera los demás lo sabían.
= mind4
I don't want to disappoint you.;No quiero decepcionarte.
The ending disappointed us.;El final nos decepcionó.
It's a long trip, but it will be worth it.;Es un viaje largo, pero valdrá la pena.
Would it be worth it?;¿Valdría la pena?
You have to be willing to learn.;Hay que estar dispuesto a aprender.
Would you be willing to work on Sundays?;¿Estaría dispuesto a trabajar los domingos?
= world4
Nobody knows the origin of the custom.;Nadie sabe el origen de la costumbre.
The researcher studies the origin of life.;El investigador estudia el origen de la vida.
= people5
That noise is annoying.;Ese ruido es molesto.
She's annoyed with me.;Está molesta conmigo.
He has an annoying habit.;Tiene una costumbre molesta.
I was annoyed because he didn't respond.;Estaba molesto porque no respondió.
= career5
My grandmother has a good pension.;Mi abuela tiene una buena pensión.
You can't live on that pension.;No se puede vivir con esa pensión.
The tickets are sold out.;Los boletos están agotados.
Sorry, that size is sold out.;Lo siento, esa talla está agotada.
= argue5
The issue is how to prove it.;La cuestión es cómo demostrarlo.
= city5
Housing is too expensive here.;La vivienda es demasiado cara aquí.
The city needs more housing.;La ciudad necesita más vivienda.
The river is the main source of water.;El río es la principal fuente de agua.
= letter5
I'd be grateful for a reply.;Le agradecería una respuesta.
We're grateful for your help.;Le agradecemos su ayuda.
I'm sorry for the trouble.;Perdone la molestia.
Thank you. I don't want to cause trouble.;Gracias. No quiero causar molestias.
Start with a short greeting.;Empieza con un saludo corto.
Every letter needs a greeting and an apology.;Toda carta necesita un saludo y una disculpa.
= story5
It turns out that he was her brother.;Resulta que era su hermano.
It turned out that nobody was home.;Resultó que no había nadie en casa.
Her voice trembled, and her hands shook.;Le tembló la voz y le temblaron las manos.
= health5
I have a doctor's appointment at noon.;Tengo cita con el médico a mediodía.
= links5
The more I read, the more I learn.;Cuanto más leo, más aprendo.
= extra
We have the same name.;Tenemos el mismo nombre.
It's always the same.;Siempre es lo mismo.
I'm sure they work together.;Estoy seguro de que trabajan juntos.
= again
I'm pleased with the result.;Estoy contento con el resultado.
Pleased to meet you.;Encantado de conocerlo.
The report has all the data.;El informe tiene todos los datos.
= again2
The law forbids it.;La ley lo prohíbe.
My parents forbid me to go out.;Mis papás me prohíben salir.
Every person is unique.;Cada persona es única.
It's a unique opportunity.;Es una oportunidad única.
My email is ana dot vega.;Mi correo es ana punto vega.
There's a red dot on the map.;Hay un punto rojo en el mapa.
Long meetings bore me.;Las reuniones largas me aburren.
Does this movie bore you?;¿Te aburre esta película?
My clothes are still damp.;Mi ropa todavía está húmeda.
The walls are cold and damp.;Las paredes están frías y húmedas.
They're very religious.;Son muy religiosos.
Christmas is a religious holiday.;La Navidad es una fiesta religiosa.
My brother is in the army.;Mi hermano está en el ejército.
Be punctual at the beginning.;Sé puntual al principio.
= again4
She didn't respond to my message.;No respondió a mi mensaje.
Please respond by Friday.;Por favor, responda antes del viernes.
Whoever comes first gets the seat.;Quien llegue primero se queda con el asiento.
Whoever broke it has to pay.;Quien lo rompió tiene que pagar.
Be quiet! The baby is asleep.;¡Cállate! El bebé está dormido.
Could you be quiet for a moment?;¿Se pueden callar un momento?
What's the height of the building?;¿Cuál es la altura del edificio?
I'm afraid of heights.;Me dan miedo las alturas.
Cleanliness is important in a kitchen.;La limpieza es importante en una cocina.
The hotel is famous for its cleanliness.;El hotel es famoso por su limpieza.
I'm sorry for your loss.;Lo siento mucho, mi pésame.
It was a great loss for everybody.;Fue una gran pérdida para todos.
It's the most difficult aspect of the job.;Es el aspecto más difícil del trabajo.
We discussed every aspect of the plan.;Discutimos cada aspecto del plan.
It was a pleasure to meet you.;Fue un placer conocerlo.
Reading is my greatest pleasure.;Leer es mi mayor placer.
That bag is fake.;Esa bolsa es falsa.
He gave them a fake name.;Les dio un nombre falso.
One pizza won't be enough.;Una pizza no va a bastar.
Will ten dollars be enough?;¿Bastarán diez dólares?
Don't laugh at their misfortune.;No te rías de su desgracia.
It was a day of misfortunes.;Fue un día de desgracias.
I draw daily.;Dibujo a diario.
It's likely that he's guilty.;Es probable que sea culpable.
The story is exaggerated, but pleasant.;La historia es exagerada, pero agradable.
The job requires a complete report.;El trabajo exige un informe completo.
Fireworks light up the sky.;Los fuegos artificiales iluminan el cielo.
This table takes up the whole room.;Esta mesa ocupa todo el cuarto.
We chatted about nothing for an hour.;Charlamos de nada durante una hora.
I had a pleasant chat with my neighbor.;Tuve una charla agradable con mi vecina.
Let's have a chat after class.;Vamos a charlar después de la clase.
= hello
I'm sorry, I don't speak Spanish well.;Lo siento, no hablo bien español.
= people
My father and mother are both teachers.;Mi papá y mi mamá son maestros.
Adults pay ten dollars.;Los adultos pagan diez dólares.
= home
The cat is under the bed.;El gato está debajo de la cama.
There's a picture on the wall.;Hay un cuadro en la pared.
Which key opens this door?;¿Qué llave abre esta puerta?
Look at the picture under the stairs.;Mira el cuadro debajo de la escalera.
= food
I like noodles with chicken.;Me gustan los fideos con pollo.
Two mangoes and an orange, please.;Dos mangos y una naranja, por favor.
Do you like seafood?;¿Te gustan los mariscos?
This noodle soup is delicious.;Esta sopa de fideos está deliciosa.
Mangoes are cheap in June.;Los mangos están baratos en junio.
I want some noodles, not rice.;Quiero fideos, no arroz.
= small
How do you spell your name?;¿Cómo se escribe su nombre?
Can you spell that, please?;¿Me lo puede deletrear, por favor?
I can't spell this word.;No sé escribir esta palabra.
= time
I study in the evening.;Estudio en la noche.
Good evening! Are you open?;¡Buenas noches! ¿Está abierto?
We often eat late.;A menudo comemos tarde.
How often do you work at night?;¿Con qué frecuencia trabajas de noche?
The evening class starts at seven.;La clase de la noche empieza a las siete.
= town
There's a small shop on the corner.;Hay una tienda pequeña en la esquina.
Let's meet at the café.;Nos vemos en el café.
The shop is in front of the church.;La tienda está enfrente de la iglesia.
The café is closed on Mondays.;El café cierra los lunes.
The local market is cheaper.;El mercado local es más barato.
There's a pool behind the hotel.;Hay una piscina detrás del hotel.
This shop sells local fruit.;Esta tienda vende fruta local.
I had lunch in a café.;Almorcé en un café.
= describe
Do you have a pet?;¿Tienes mascota?
My bird is small and very funny.;Mi pájaro es pequeño y muy gracioso.
Both dogs are friendly.;Los dos perros son amistosos.
= clothes
Do you have this in a different color?;¿Tiene esto en otro color?
There's a hole in my shirt.;Mi camisa tiene un agujero.
= weather
What a lovely evening!;¡Qué noche tan bonita!
It was a lovely day at the lake.;Fue un día precioso en el lago.
Thank you for the lovely flowers.;Gracias por las flores tan bonitas.
= free
What kind of films do you like?;¿Qué tipo de películas te gustan?
It's a French film about music.;Es una película francesa sobre música.
We saw a film in the evening.;Vimos una película en la noche.
= plans
Would you like to join us?;¿Quieres venir con nosotros?
I bought a present for my father.;Compré un regalo para mi papá.
We're planning a party. Do you want to join?;Estamos planeando una fiesta. ¿Quieres participar?
Every guest brought a present.;Cada invitado trajo un regalo.
She joined our team last week.;Se unió a nuestro equipo la semana pasada.
= kitchen
Put the milk in the fridge.;Pon la leche en el refrigerador.
I'd like a bowl of soup.;Quisiera un tazón de sopa.
The fridge is empty.;El refrigerador está vacío.
Add the fruit to the bowl.;Agrega la fruta al tazón.
There are two bowls in the fridge.;Hay dos tazones en el refrigerador.
= useful
We didn't go out. We watched a movie instead.;No salimos. En lugar de eso vimos una película.
I've looked everywhere.;He buscado por todas partes.
It must be somewhere.;Tiene que estar en algún lugar.
It's nearly ten o'clock.;Son casi las diez.
Somebody is at the door.;Hay alguien en la puerta.
I can't find it anywhere.;No lo encuentro en ninguna parte.
I nearly forgot your birthday.;Casi olvido tu cumpleaños.
Is there a bank anywhere near here?;¿Hay un banco en algún lugar cerca de aquí?
There were people everywhere.;Había gente por todas partes.
Somebody left this bag. Did you see anybody?;Alguien dejó esta bolsa. ¿Viste a alguien?
Let's have tea instead.;Mejor tomemos té.
She lives somewhere in the north.;Vive en algún lugar del norte.
= health
She's ill, so she can't come.;Está enferma, así que no puede venir.
My father was ill for a month.;Mi papá estuvo enfermo un mes.
If you feel ill, go home.;Si te sientes mal, vete a casa.
= animals2
My uncle has a farm with twenty cows.;Mi tío tiene una granja con veinte vacas.
Elephants are the largest animals on land.;Los elefantes son los animales más grandes de la tierra.
They work on a farm.;Trabajan en una granja.
A baby elephant drinks a lot of milk.;Un elefante bebé toma mucha leche.
We must protect elephants.;Debemos proteger a los elefantes.
We visited a farm near the lake.;Visitamos una granja cerca del lago.
= transport
We have to catch the last bus.;Tenemos que tomar el último autobús.
The cat caught a mouse.;El gato atrapó un ratón.
Where can I catch a taxi?;¿Dónde puedo tomar un taxi?
= doing
She's sitting next to the window.;Está sentada junto a la ventana.
He sat there for an hour.;Estuvo sentado allí una hora.
The children are playing with their toys.;Los niños están jugando con sus juguetes.
Pick up your toys, please.;Recoge tus juguetes, por favor.
Can I sit here?;¿Me puedo sentar aquí?
This toy is broken.;Este juguete está roto.
= describe3
It's an old wooden box.;Es una caja vieja de madera.
What's this strange object?;¿Qué es este objeto tan raro?
Is this real gold?;¿Es oro de verdad?
The museum has objects from Mexico.;El museo tiene objetos de México.
The wooden bridge isn't safe.;El puente de madera no es seguro.
That isn't his real name.;Ese no es su nombre verdadero.
= help2
What do you suggest?;¿Qué me propones?
I suggest we wait.;Propongo que esperemos.
The doctor suggested more rest.;El médico sugirió más descanso.
= speak3
We had a long conversation.;Tuvimos una larga conversación.
I heard their conversation by chance.;Oí su conversación por casualidad.
Conversations in English are easier now.;Las conversaciones en inglés son más fáciles ahora.
= thing3
I'd like to return this jacket.;Quisiera devolver esta chaqueta.
When does she return from her trip?;¿Cuándo vuelve de su viaje?
He returned the book to the library.;Devolvió el libro a la biblioteca.
= past2
She became a doctor.;Se hizo doctora.
The weather was terrible.;Hizo un tiempo terrible.
It was a long journey by train.;Fue un viaje largo en tren.
It's becoming a problem.;Se está volviendo un problema.
The food was terrible, but the journey was fun.;La comida era terrible, pero el viaje fue divertido.
After a terrible day, he went to bed early.;Después de un día terrible, se acostó temprano.
They became good friends on the journey.;Se hicieron buenos amigos en el viaje.
= work
The staff are very friendly.;El personal es muy amable.
She designs websites.;Diseña sitios web.
We'll continue after lunch.;Continuamos después del almuerzo.
The design is simple and modern.;El diseño es sencillo y moderno.
All staff must wear a helmet.;Todo el personal debe usar casco.
The meeting continued until seven.;La reunión continuó hasta las siete.
Who designed this building?;¿Quién diseñó este edificio?
We need more staff in summer.;Necesitamos más personal en verano.
Do you want to continue?;¿Quieres continuar?
= tech
The website isn't working.;El sitio web no funciona.
You can sign up on our website.;Puede registrarse en nuestro sitio web.
= nature2
The air is cleaner in the mountains.;El aire es más limpio en las montañas.
The cows are in the field.;Las vacas están en el campo.
I need some fresh air.;Necesito aire fresco.
We walked through a field of flowers.;Caminamos por un campo de flores.
The air was cold and dry.;El aire estaba frío y seco.
There's a farm beyond the fields.;Hay una granja más allá de los campos.
= think3
I had no choice.;No tuve otra opción.
It's a difficult choice.;Es una elección difícil.
Everybody understands the importance of sleep.;Todos entienden la importancia de dormir.
You made the right choice.;Hiciste la elección correcta.
We talked about the importance of saving.;Hablamos de la importancia de ahorrar.
This is a question of great importance.;Es una cuestión de gran importancia.
= place3
The concert is in the main hall.;El concierto es en el salón principal.
The bathroom is at the end of the hall.;El baño está al final del pasillo.
The hall was full of people.;El salón estaba lleno de gente.
= people5
Don't ignore the signs.;No ignores las señales.
I assumed you knew.;Supuse que lo sabías.
Perhaps he's just tired.;Quizás solo está cansado.
Please remind me to call her.;Recuérdame llamarla, por favor.
This song reminds me of my mother.;Esta canción me recuerda a mi madre.
He was silent for a long time.;Estuvo callado mucho tiempo.
It's rude to ignore people.;Es grosero no hacer caso a la gente.
Never assume that everybody agrees.;Nunca supongas que todos están de acuerdo.
The waiter was rude to us.;El mesero fue grosero con nosotros.
Perhaps you're right.;Quizás tengas razón.
She ignored my advice.;No hizo caso de mi consejo.
The house was dark and silent.;La casa estaba oscura y silenciosa.
Remind him that it's rude to be late.;Recuérdale que es grosero llegar tarde.
They sat in silent rows.;Estaban sentados en filas silenciosas.
We can't assume that. Perhaps she forgot.;No podemos suponer eso. Quizás se le olvidó.
= argue5
Are you looking for anything in particular?;¿Busca algo en particular?
That's a personal question.;Esa es una pregunta personal.
I like this example in particular.;Me gusta este ejemplo en particular.
In my personal opinion, it's too expensive.;En mi opinión personal, es demasiado caro.
This particular case is different.;Este caso concreto es distinto.
Don't take it as a personal attack.;No lo tomes como un ataque personal.
= city5
The city council voted against the plan.;El consejo municipal votó en contra del plan.
We wrote to the council about the noise.;Le escribimos al consejo municipal por el ruido.
The council will build more bike lanes.;El consejo municipal hará más ciclovías.
= letter5
I'm grateful for everything you've done.;Agradezco todo lo que ha hecho.
= story5
He felt guilty about the lie.;Se sentía culpable por la mentira.
The key got stuck in the door.;La llave se atascó en la puerta.
We were stuck in traffic for an hour.;Estuvimos atascados en el tráfico una hora.
Everybody knew who was guilty.;Todos sabían quién era culpable.
The elevator is stuck again.;El elevador se volvió a atascar.
= health5
Pay attention to the symptoms.;Preste atención a los síntomas.
There has been a big improvement.;Ha habido una gran mejora.
He wasn't paying attention.;No estaba prestando atención.
The doctor sees an improvement.;El médico ve una mejora.
Thank you for your attention.;Gracias por su atención.
Any improvement is good news.;Cualquier mejora es buena noticia.
`;
  g.SWAP_EN = new Map(SWAP.trim().split("\n").map((l) => { const [was, en, es] = l.split(";").map((x) => x.trim()); return [was, { en, es }]; }));
  g.AGAIN_EN = {};
  let id = null;
  for (const l of AGAIN.trim().split("\n")) {
    if (l.startsWith("= ")) { id = l.slice(2).trim(); g.AGAIN_EN[id] = g.AGAIN_EN[id] || []; continue; }
    const i = l.indexOf(";");
    g.AGAIN_EN[id].push({ en: l.slice(0, i).trim(), es: l.slice(i + 1).trim() });
  }
})(typeof window !== "undefined" ? window : globalThis);
