/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What a Spanish speaker reads in the English course: for each theme its title, what it lets you do, and a "Para saber" card about English and
 * life in the United States; and the questions about conversations, stories and episodes. The sentences themselves are shared by both courses.
 * themes: id | title | goal | note (~ starts a new paragraph). NEEDS A NATIVE SPEAKER'S CHECK. */
(function (g) {
  "use strict";
  const rows = (t) => t.trim().split("\n").map((l) => l.split("|").map((x) => x.trim()));
  g.CANS.en = {}; g.CULTURE.en = {}; g.LISTENQ.en = new Map(); g.TITLES_ES = {};
  rows(`
hello|Saludar|Puedo saludar, despedirme, ser amable y decir mi nombre.|«How are you?» casi siempre es solo un saludo. Contesta «Good, thanks. And you?» y sigue; nadie espera los detalles.~Al conocer a alguien se da la mano, o basta con sonreír y decir hola. El beso en la mejilla no se usa.
people|La gente y la familia|Puedo hablar de mi familia y decir quién es cada persona.|Parents son solo papá y mamá. Los demás de la familia son relatives.~En Estados Unidos se usa un solo apellido, casi siempre el del padre. Si tienes dos, únelos con un guion en los documentos para que no pierdas uno.
numbers|Números y precios|Puedo contar, preguntar cuánto cuesta algo y pagar.|El precio de la etiqueta no incluye el impuesto. Se suma en la caja, así que pagas un poco más de lo que leíste.~Los decimales llevan punto y los miles, coma: $1,250.50.
food|Comida y bebida|Puedo nombrar comidas y bebidas comunes y decir qué me gusta.|En inglés, tú haces la acción: I like coffee, «yo gusto café». No digas «Me like».~La cena es temprano, entre las cinco y media y las siete, y suele ser la comida más grande del día.
home|En casa|Puedo hablar de mi casa y decir dónde están las cosas.|El primer piso, first floor, es el de la calle. El second floor está justo encima.~Hay casas donde se quitan los zapatos y casas donde no. Mira los pies del dueño, o pregunta: «Should I take my shoes off?»
travel|Moverse por la ciudad|Puedo preguntar cómo llegar y tomar un autobús, un taxi o un tren.|Las distancias se miden en millas y en cuadras: una milla son 1.6 kilómetros.~Fuera de las ciudades grandes hay poco transporte público, y casi todo el mundo se mueve en carro.
time|La hora y el día|Puedo decir la hora y describir un día normal.|El día se divide en dos mitades de doce horas: a. m. antes del mediodía y p. m. después. Pocas personas usan las 24 horas.~Llegar a la hora en punto es lo normal. Para una cita de trabajo, llega cinco minutos antes.
small|Seguir una conversación|Puedo decir que no entiendo, pedir ayuda y mantener una charla corta.|A la gente le gusta hablar del tiempo, del deporte o del fin de semana mientras espera. Se llama small talk y no hay que decir mucho.~«Sorry?» con tono de pregunta es una forma amable de pedir que repitan.
about1|Sobre mí|Puedo decir de dónde soy, a qué me dedico y cuántos años tengo.|En inglés la edad va con el verbo to be: I'm thirty, «soy treinta». No digas «I have thirty years».~Preguntar la edad, el sueldo o por quién votas se considera muy personal.
describe|Describir gente y cosas|Puedo describir personas y cosas: tamaño, color y cómo son.|El adjetivo va delante y nunca cambia: a red car, two red cars.~Se evita decir que alguien es gordo o viejo, aunque sea con cariño. Lo que en casa es un apodo, aquí puede ofender.
health|Cómo me siento|Puedo decir cómo me siento, qué me duele y pedir algo en una farmacia.|El dolor se dice con have o con hurts: I have a headache, my back hurts.~En la farmacia hay muchos medicamentos sin receta, pero no antibióticos. Para una emergencia, en todo el país, el número es el 911.
clothes|Ropa y compras|Puedo hablar de ropa, pedir mi talla y decir si algo me queda.|Las tallas son distintas: pruébate todo. Pants, jeans, shorts y glasses van siempre en plural.~Casi todas las tiendas aceptan devoluciones si guardas el recibo.
town|Por la ciudad|Puedo nombrar lugares de la ciudad y decir dónde están.|Library es la biblioteca. La librería se llama bookstore.~En muchas ciudades se multa a quien cruza a mitad de la calle. Espera el semáforo en la esquina.
restaurant|En el restaurante|Puedo pedir la comida, preguntar por un plato y pagar la cuenta.|La propina no es opcional en la práctica: se deja entre el 18 y el 20 %, porque es la mayor parte del sueldo del mesero.~El agua con hielo es gratis, y la cuenta puede llegar sin que la pidas. Nadie te está echando.
weather|El tiempo y las estaciones|Puedo hablar del tiempo, de las estaciones y de fechas importantes.|El tiempo siempre lleva it: It's raining, it's cold. «Is raining» no existe.~La temperatura se mide en Fahrenheit: 32 es el punto en que se congela el agua, 70 es agradable y 100 es muchísimo calor.
free|Tiempo libre|Puedo hablar de pasatiempos, deportes y música, y decir qué me gusta hacer.|Football es el americano. El fútbol de siempre se llama soccer.~Para los deportes con pelota se usa play; para los demás, go: play tennis, go swimming.
market|En el mercado|Puedo comprar comida, pedir una cantidad y decir cómo la quiero.|El peso se da en libras, pounds: una libra es casi medio kilo.~En los supermercados no se regatea. En los mercados de granjeros y en las ventas de garaje, un poco sí.
plans|Hacer planes|Puedo invitar a alguien, decir sí o no y contar qué voy a hacer.|«We should get lunch sometime» suele ser cortesía, no una cita. Si hay día y hora, va en serio.~A una fiesta en casa se llega entre diez y veinte minutos después de la hora. A una cena, a tiempo.
numbers2|Números más grandes|Puedo contar más allá de diez, decir un año y usar primero, segundo y tercero.|Los años se leen de dos en dos: 1998 es nineteen ninety-eight.~Cuidado: a billion son mil millones, no un millón de millones.
dates|Días y meses|Puedo decir la fecha, los días y los meses, y cuándo es mi cumpleaños.|El mes va primero: 5/3 es el 3 de mayo, no el 5 de marzo. Es el error más caro en citas y vuelos.~Los días y los meses se escriben con mayúscula.
relatives|Parientes y rasgos|Puedo decir quién es quién en una familia grande y cómo es alguien.|El inglés no distingue entre hermano mayor y menor, y siblings sirve para hermanos y hermanas juntos.~In-law es la familia política: mother-in-law es la suegra.
routine|Mi día|Puedo describir mi día, de la mañana a la noche, con horas.|Los verbos de la rutina no llevan «me»: I get up, I shower, I get dressed.~El almuerzo es corto, de media hora, y mucha gente come en su escritorio.
kitchen|En la cocina|Puedo cocinar con alguien, pedir cosas y seguir una receta sencilla.|Las recetas usan tazas y cucharadas, y el horno va en Fahrenheit: 350 grados son unos 180 de los tuyos.~Kitchen es la cocina, el cuarto. La estufa es the stove, y cocinar es to cook.
countries|Países y gente|Puedo decir de qué país es alguien, qué habla y cómo es un lugar.|Los países, las nacionalidades y los idiomas llevan mayúscula: she's Mexican, she speaks Spanish.~American se usa solo para la gente de Estados Unidos. Discutirlo es posible, pero así lo entenderá todo el mundo.
signs1|Letreros y mensajes|Puedo entender letreros, avisos cortos y mensajes, y preguntar qué significan.|EXIT es la salida, no un éxito. PUSH es empujar y PULL es jalar: la trampa de todas las puertas.~Yield, en la calle, es ceder el paso.
school1|Mi clase y yo|Puedo seguir una clase, hablar de trabajos y deportes, y decir qué prefiero.|High school es la secundaria o preparatoria, de los 14 a los 18 años. College es la universidad, no el colegio.~A los maestros se les llama Mr. o Ms. y el apellido, nunca «teacher».
useful|Palabritas útiles|Puedo unir ideas con although, that's why y almost, y decir cuánto es demasiado.|Actually no es «actualmente», sino «en realidad». Actualmente se dice currently.~Too va delante y significa «demasiado»: too hot. Al final significa «también»: me too.
looks|Cómo se ve la gente|Puedo describir a alguien para que otra persona lo encuentre entre la gente.|Look like pregunta por el aspecto; be like, por el carácter: What does he look like? What is he like?~El pelo es singular: her hair is long.
personality|Cómo es la gente|Puedo decir cómo es alguien, llevarme bien con la gente y dar mi opinión.|Sympathetic no es simpático, sino comprensivo. Simpático es nice o friendly.~Sensible también engaña: en inglés es «sensato». Sensible se dice sensitive.
animals2|Animales|Puedo hablar de mascotas, animales de granja y salvajes, y advertir a alguien.|Las mascotas son de la familia: se dice he o she, no it.~En la mesa cambian de nombre: a cow se convierte en beef, y a pig, en pork.
housework|Tareas de la casa|Puedo repartir las tareas, decir qué no funciona y describir una casa en detalle.|Housework es limpiar; homework es la tarea de la escuela.~Do y make se reparten las tareas: do the dishes, do the laundry, pero make the bed, make dinner.
transport|En la carretera|Puedo viajar por carretera, entender indicaciones largas y explicar por qué llego tarde.|En casi todo el país se puede doblar a la derecha con el semáforo en rojo, después de parar y si no hay un letrero que lo prohíba. En la ciudad de Nueva York, no.~Si la policía te detiene, quédate en el carro con las manos en el volante.
food2|Platos de América Latina|Puedo explicar en inglés la comida de mi tierra, pedir con seguridad y devolver un plato.|Tus platos son un gran tema de conversación. No traduzcas el nombre: di mole, arepa o ceviche, y explica qué lleva: It's made with…~En un restaurante «mexicano» de aquí, muchas cosas serán nuevas también para ti.
jobs|Trabajos|Puedo decir qué hago y qué he hecho, y pasar una entrevista sencilla.|La profesión lleva a o an: I'm a nurse. «I'm nurse» suena incompleto.~El currículum se llama résumé, ocupa una página y no lleva foto, edad ni estado civil.
now2|Ahora, pronto y siempre|Puedo decir cuándo pasó algo, hace cuánto, y qué acabo de hacer.|Ago va al final: two days ago, «dos días hace».~«Now» es ahora mismo. «Ahorita», que puede ser nunca, no tiene traducción.
doing|Lo que hace la gente|Puedo decir qué está haciendo la gente y qué hizo, paso a paso.|Para lo que pasa en este momento se necesita -ing: I'm eating. «I eat» es costumbre, no ahora.~Con los planes también se usa: I'm working tomorrow.
describe3|Más formas de describir|Puedo comparar cosas en detalle y decir de qué son y qué defecto tienen.|Las palabras cortas llevan -er; las largas, more: cheaper, more expensive. Nunca las dos a la vez.~Las quejas se suavizan: «It's a little small» puede querer decir que no cabe nadie.
feel2|Esperanzas y preocupaciones|Puedo decir qué espero, qué me preocupa y cómo me hizo sentir algo.|Boring es lo que aburre; bored, quien se aburre. «I'm boring» significa «soy aburrido».~I hope es para lo posible; I wish, para lo que no es así.
help2|Ayudar y ponerse de acuerdo|Puedo pedir un favor, aceptar o decir que no con amabilidad y conseguir ayuda.|Se pide con una pregunta: Could you…? Can I…? «Give me…», aunque lleve please, suena a orden.~«I'd love to, but…» es un no.
speak3|Cómo habla la gente de verdad|Puedo llamar por teléfono, dejar un mensaje y seguir las noticias y la charla.|Al hablar se juntan palabras: going to suena gonna, y want to, wanna. Apréndelas de oído, pero no las escribas en una carta.~Al teléfono se dice «This is Ana», no «I am Ana».
move3|Acciones de cada día|Puedo hablar de lo que pasa a mi alrededor: lo que crece, vuela, falta o sobra.|«Me falta» y «me sobra» cambian de forma: I need two more, I have one left.~Fall es caerse, y también el otoño.
thing3|Tiendas y materiales|Puedo comprar ropa y regalos, decir de qué son y devolver algo.|Made of dice el material y made in, el lugar: made of leather, made in Mexico.~Al dar un regalo se incluye a veces un gift receipt, un recibo sin precio, para poder cambiarlo.
trip2|Planes y viajes|Puedo planear un viaje, reservar cuarto y vuelo, y entender los avisos.|Trip es el viaje; travel es la idea de viajar o el verbo. «A travel» no existe.~Para un vuelo dentro del país, llega dos horas antes; para uno internacional, tres.
past2|Contar lo que pasó|Puedo contar una historia de principio a fin.|El pasado regular acaba en -ed, pero casi nunca suena «ed»: worked termina en t, lived en d. Solo suena una sílaba más después de t o d: wanted.~Los más usados son irregulares: went, had, saw, said.
small2|Palabras que unen|Puedo unir lo que digo con as soon as, so y hardly, y contar a qué me había acostumbrado.|Después de as soon as y when no va el futuro: I'll call you when I arrive.~I used to work es «antes trabajaba»; I'm used to working, «estoy acostumbrado a trabajar».
school|Escuela y estudios|Puedo hablar de mis estudios, planes y exámenes, y pedir ayuda a un profesor.|Take an exam es presentarlo; pass es aprobarlo. Quien «passed an exam» ya puede celebrar.~Las notas son letras: la A es la mejor y con F se reprueba.
work|En el trabajo|Puedo solicitar un empleo, describir mis tareas y resolver asuntos diarios.|A casi todos los jefes se les llama por su nombre, y eso no quiere decir que haya más confianza.~Las vacaciones son pocas, a menudo diez días al año, y se piden con semanas de anticipación.
hotel|En un hotel|Puedo reservar, registrarme, quejarme con educación y conseguir que lo arreglen.|Al llegar piden una tarjeta y bloquean un depósito que devuelven después.~Se deja una propina para quien limpia el cuarto, de dos a cinco dólares por noche.
phone|Por teléfono|Puedo arreglármelas con mala señal, números equivocados, buzones y videollamadas.|Se contesta con «Hello?», y para despedirse basta «Talk to you later. Bye!»~Hang up es colgar; hang on, esperar un momento.
festival|Fiestas y tradiciones|Puedo explicar una fiesta o una tradición de mi familia, y participar en otra sin meter la pata.|El Día de Acción de Gracias, Thanksgiving, es el cuarto jueves de noviembre: pavo, familia y carreteras llenas.~La Nochebuena es tranquila; los regalos se abren en la mañana del 25.
tech|Teléfonos y computadoras|Puedo explicar un problema de computadora, seguir instrucciones y hablar de la vida en línea.|Muchas palabras ya las conoces, pero suenan distinto: wifi es «uái-fai», y app, «ap».~El arroba es at, el punto es dot y el guion bajo, underscore.
money|Dinero y bancos|Puedo abrir una cuenta, hablar de ahorros y deudas y corregir un error en una factura.|Checking es la cuenta para gastar y savings, la de ahorrar.~El credit score, tu historial de pagos, decide si te rentan un apartamento o te prestan dinero. Se construye pagando a tiempo.
beach|En la playa|Puedo planear un día junto al mar, preguntar por los peligros y reservar un paseo.|Cuidado con la vocal: beach es larga. Corta, es una grosería.~En muchas playas está prohibido beber alcohol, y hay que hacer caso al salvavidas, the lifeguard.
renting|Alquilar una casa|Puedo buscar casa, preguntar por gastos y reglas, y lograr que el dueño arregle algo.|Se firma un contrato, the lease, casi siempre por un año, y se deja un depósito de un mes.~Los apartamentos se cuentan por dormitorios: a two-bedroom. A studio es un solo cuarto.
fitness|Deporte y salud|Puedo hablar de entrenamientos, partidos y resultados, y de cuidarme.|El verbo es exercise o work out. «Do exercise» se entiende, pero suena raro.~Win es ganar un partido; beat, ganarle a alguien: We won. We beat them.
emergency|Emergencias|Puedo pedir ayuda, decir exactamente qué pasó y declarar como testigo.|Al llamar al 911, di primero dónde estás. Puedes pedir: «Spanish, please».~Injured es herido. Embarrassed no tiene nada que ver con un bebé: es avergonzado.
nature2|Estaciones y naturaleza|Puedo hablar del clima, los paisajes y el medio ambiente, y de lo que podríamos hacer.|Weather es el tiempo de hoy; climate, el clima de siempre.~En los parques nacionales no se da de comer a los animales, y con los osos se guarda distancia: cien yardas.
love|Amor y amistad|Puedo hablar de relaciones, hacer las paces y consolar a un amigo.|I love you es muy serio entre parejas y muy común en familia. Entre amigos basta «Love you!»~Date es una cita romántica; con el dentista es appointment.
opinions|Opiniones e ideas|Puedo dar mi opinión, estar de acuerdo en parte y en contra con educación, y decir por qué.|Agree es un verbo entero: I agree. «I am agree» es uno de los errores más comunes.~Antes de un desacuerdo se pone algo suave: I see your point, but…
society|La gente y la sociedad|Puedo hablar de leyes, elecciones, derechos y deberes sin tomar partido.|People es plural: people are, nunca «people is».~La política y la religión se evitan en el trabajo y con desconocidos.
learn2|Saber y estudiar|Puedo contar cómo aprendo un idioma, preguntar qué significa algo y explicar mis errores.|Know es saber y también conocer. Para la primera vez se usa meet: I met her in school.~To pretend no es pretender, sino fingir.
work2|Sacar cosas adelante|Puedo seguir un proyecto del plan al resultado y explicar qué salió bien y qué no.|Realize es darse cuenta. Realizar un proyecto es carry it out.~Las críticas empiezan con algo bueno. Escucha lo que viene después de but.
link2|Conectar lo que dices|Puedo unir ideas con however, instead of, thanks to e in fact, para que me sigan mejor.|However lleva una coma detrás y suele abrir la frase: However, it was closed.~Instead of va con -ing: instead of waiting.
world2|Noticias y mundo|Puedo entender las noticias en general y hablar de lo que pasa en el mundo.|Los titulares quitan palabras y usan el presente para el pasado: Fire destroys bakery.~News parece plural, pero es singular: the news is good.
people3|Personas y grupos|Puedo hablar de generaciones, de papeles en un grupo y de quienes me hicieron como soy.|Raise es criar: she raised three children. Educated solo se refiere a los estudios.~Es común ayudar como voluntario, y cuenta en el currículum.
think3|Pensarlo bien|Puedo comparar opciones, proponer algo y resumir una conversación.|Eventually no es «eventualmente», sino «al final, con el tiempo».~En una reunión se espera que hables aunque no seas el jefe. El silencio se toma como un sí.
place3|Lugares y alrededores|Puedo describir dónde está un lugar y cómo es vivir allí, en la ciudad o en el campo.|Suburbs no son barrios pobres: suelen ser zonas tranquilas de casas con jardín.~Downtown es el centro, y no siempre es donde vive la gente.
life3|Altibajos|Puedo hablar de épocas difíciles y de cómo se superan, y animar a alguien.|Fired es despedido por algo que hiciste; laid off, porque la empresa recortó puestos. Son dos historias distintas.~A quien pierde a alguien se le dice «I'm so sorry for your loss».
link3|Unir ideas más largas|Puedo armar frases más largas con so that, unless, in case y more and more.|Unless ya lleva la negación dentro: unless it rains es «si no llueve».~Cada vez más se dice repitiendo: more and more, better and better.
course4|Cursos y servicios|Puedo entender anuncios de cursos y clubes, preguntar las condiciones e inscribirme.|Free trial es una prueba gratis que después cobra sola. Anota la fecha para cancelar.~Muchas bibliotecas públicas dan clases de inglés sin costo.
mind4|Lo que piensa la gente|Puedo decir qué esperaba, de qué me arrepiento y si algo valió la pena.|Expect es contar con que pase; hope, desearlo; wait, dejar pasar el tiempo. Las tres son «esperar».~Worth va con -ing: it's worth seeing.
world4|Ciencia, lugares y viajes|Puedo seguir un texto sencillo de ciencia o exploración y contarlo.|Las palabras largas de la ciencia son tus amigas: exploration, temperature, investigation. Solo cambia el acento.~Investigar en un laboratorio es do research, que no lleva plural.
people5|Leer a la gente|Puedo describir cómo se comporta la gente y por qué, y entender lo que no se dice.|«Interesting…» dicho despacio puede ser una crítica, y «with all due respect», el principio de una pelea.~Must sirve para adivinar: she must be tired.
career5|Carreras y éxito|Puedo hablar de una carrera, sus momentos clave y su precio, y dar consejos.|Career es la vida profesional. La carrera universitaria es a degree o a major.~Hablar bien de uno mismo en una entrevista no es presumir. Se espera, y con ejemplos.
argue5|Dar tu opinión|Puedo armar un argumento con dos lados, apoyarlo con datos y llegar a una conclusión.|Un ensayo en inglés pone la idea principal al principio, no al final. Cada párrafo tiene una sola.~Assist es ayudar y attend, asistir a un lugar.
city5|Ciudad y campo|Puedo discutir sobre vivienda, transporte y campo, y pedir un cambio en mi zona.|En las reuniones del ayuntamiento, city council, cualquier vecino puede pedir la palabra dos o tres minutos.~Una casa vieja puede ser un orgullo y se protege: a historic home.
letter5|Cartas y reclamos|Puedo escribir una carta o un correo formal que tenga respuesta.|Un correo de trabajo es corto: qué pasa, qué quieres y para cuándo. Las frases de cortesía largas suenan antiguas.~Termina con Sincerely o Best regards. Si no sabes el nombre, empieza con To whom it may concern.
story5|Contar una historia larga|Puedo contar una historia con suspenso: lo que había pasado, lo que pasaba y lo que nadie esperaba.|Had + participio va un paso más atrás en el pasado: the train had left when I arrived.~Una buena historia deja una pausa antes del final. En inglés también.
health5|Salud, riesgo y descanso|Puedo hablar con un médico sobre tratamientos y riesgos, y sobre cómo vivimos y descansamos.|Antes de una cita pregunta si aceptan tu seguro: «Do you take my insurance?» En la mayoría de los hospitales puedes pedir un intérprete gratis.~Constipated no es tener gripe. Es estreñimiento.
links5|Palabras que dan forma|Puedo dar forma a un argumento largo con nevertheless, unless, as if y not only… but also.|Después de not only al principio, el verbo se da la vuelta: Not only did he come, he brought cake.~Whatever puede ser «lo que sea», y dicho solo, una falta de respeto.`).forEach(([id, title, can, note]) => { g.TITLES_ES[id] = title; g.CANS.en[title] = can; g.CULTURE.en[id] = note.replace(/~/g, "\n"); });
  for (const t of g.THEMES) { if (!g.TITLES_ES[t.id]) throw new Error("no Spanish title: " + t.id); t.title.es = g.TITLES_ES[t.id]; }

  rows(`
hello.0|¿Cómo está el hombre?|Muy bien|Mal|No lo dice
hello.1|¿Cómo está hoy la señora Rosa?|No muy bien|Muy bien|Está durmiendo
people.0|¿Quién es Mateo?|El hijo de su hermana|Su hermano|Su perro
people.1|¿Quién no está en la foto?|Su hermana|Su mamá|Su tía
numbers.0|¿Cómo paga el hombre?|En efectivo|Con tarjeta|No compra nada
numbers.1|¿Cuántos boletos quiere ella?|Tres|Diez|Treinta
food.0|¿Qué no come la mujer?|Carne|Huevos|Queso
food.1|¿Qué prefiere el hombre?|Té|Café|Jugo
home.0|¿Qué tiene el apartamento de Ana?|Una ventana grande|Un jardín|Tres dormitorios
home.1|¿Dónde están las llaves?|Con el gato|En la mesa|En la cama
travel.0|¿A qué distancia está la estación?|A tres cuadras|A diez cuadras|Muy lejos
travel.1|¿Adónde quiere ir la mujer?|A un hotel|Al aeropuerto|A la estación
time.0|¿Por qué se levanta temprano el hombre?|Trabaja lejos|Estudia|Tiene un bebé
time.1|¿Qué día es en realidad?|Domingo|Lunes|Viernes
small.0|¿De dónde es la mujer?|De México|De Estados Unidos|De España
small.1|¿Qué significa la primera palabra?|Salida|Ayuda|Pregunta
about1.0|¿A qué se dedica Diego?|Es estudiante|Es enfermero|Es cocinero
about1.1|¿Qué pide el hombre al final?|Su dirección|Su edad|Su teléfono
describe.0|¿Cómo es la maestra?|Simpática e inteligente|Baja y callada|Vieja y seria
describe.1|¿Dónde está el perro?|En el carro del hombre|En el parque|En la casa
health.0|¿Qué va a hacer la mujer?|Ir a la farmacia|Acostarse|Llamar a un médico
health.1|¿Cómo debe tomar las pastillas?|Con comida|Sin comida|Solo de noche
clothes.0|¿Qué quiere el hombre?|Una chaqueta|Un sombrero|Zapatos
clothes.1|¿Qué piensa la mujer del primer sombrero?|Es muy grande|Es muy caro|Es perfecto
town.0|¿Por qué no puede ir al banco el hombre?|Es domingo|Está muy lejos|No tiene tarjeta
town.1|¿Qué van a hacer después del museo?|Comer en el mercado|Ir al cine|Volver a casa
restaurant.0|¿Qué bebe la mujer?|Vino blanco|Cerveza|Agua
restaurant.1|¿Qué quiere el hombre al final?|Café|Helado|Más pan
weather.0|¿Por qué hace frío donde está Pablo?|Allí julio es invierno|Está en las montañas|Es de noche
weather.1|¿Adónde deciden ir?|Al cine|A las montañas|A la playa
free.0|¿Qué hace mal el hombre?|Cantar|Bailar|Tocar la guitarra
free.1|¿Qué va a llevar la mujer?|Comida|Una guitarra|A su hermano
market.0|¿Cuándo va a comer los aguacates el hombre?|Hoy|Mañana|El domingo
market.1|¿Cuánto paga por la sandía?|Treinta y cinco pesos|Cuarenta pesos|Diez pesos
plans.0|¿Qué debe llevar el hombre a la fiesta?|Su guitarra|Un pastel|A un amigo
plans.1|¿Por qué no puede salir Sofía esta noche?|Tiene que trabajar|Está enferma|Está en un concierto
numbers2.0|¿Cuánto paga el hombre?|60 pesos|18 pesos|15 pesos
numbers2.1|¿En qué piso vive el hombre?|En el segundo|En el tercero|En el primero
dates.0|¿Cuántos años cumple hoy el hijo del hombre?|Tres|Once|Diez
dates.1|¿Por qué nadie trabaja el jueves?|Es un día feriado|Es un cumpleaños|Es domingo
relatives.0|¿Quién es la niña rubia?|Su sobrina|Su hermana|Su hija
relatives.1|¿Cómo es la suegra?|Seria|Alegre|Rubia
routine.0|¿Cómo se siente siempre el hombre?|Con sueño|Con hambre|Con frío
routine.1|¿Cuándo vuelve la mujer?|A medianoche|A mediodía|A las siete
kitchen.0|¿Qué está cocinando el hombre?|Sopa de verduras|Huevos|Pescado
kitchen.1|¿Qué problema tiene la sartén?|Está sucia|Es muy pequeña|Está en el horno
countries.0|¿De dónde es el hombre?|De Brasil|De Argentina|De Francia
countries.1|¿Cuántos viajes ha hecho la mujer a este país, contando este?|Tres|Uno|Dos
signs1.0|¿Qué está prohibido?|Fumar|Nadar|Los animales
signs1.1|¿Dónde quiere sentarse el hombre?|Adentro|Afuera|Junto a la piscina
school1.0|¿Qué deporte prefiere el compañero?|El tenis|El fútbol|La natación
school1.1|¿Qué necesitan para el examen?|Un bolígrafo|Un lápiz|Un diccionario
useful.0|¿Por qué no quiere pastel ahora el hombre?|Comió demasiado|No le gusta|Tiene prisa
useful.1|¿Qué dice la mujer del primer libro?|Tiene uno casi igual|Es muy largo|Es muy caro
looks.0|¿Cuál es el hermano del hombre?|El del bigote|El de los lentes|El calvo
looks.1|¿Dónde está la niña?|Junto a los helados|En la entrada|En el carro
personality.0|¿Cómo es la jefa nueva?|Callada y paciente|Floja y habladora|Graciosa y tímida
personality.1|¿Cómo es la amiga cuando está con la mujer?|Habladora|Callada|Triste
animals2.0|¿Cuántas tortugas tiene el hombre?|Tres|Dos|Una
animals2.1|¿A qué le tiene miedo la mujer?|A las arañas|A los osos|A los mosquitos
housework.0|¿Dónde está la escoba?|En el armario|En la cocina|En el balcón
housework.1|¿Qué no tiene el apartamento?|Muebles|Lavadora|Balcón
transport.0|¿Por qué dura una hora el viaje?|Hay mucho tráfico|Está muy lejos|No hay gasolina
transport.1|¿Dónde debe doblar el hombre?|En el segundo semáforo|Antes del puente|En la primera esquina
food2.0|¿Qué va a probar el hombre?|El ceviche|Los tacos|La sopa
food2.1|¿Por qué pregunta la mujer por el jamón?|Es vegetariana|Es alérgica|No le gusta el sabor
jobs.0|¿Qué es difícil para la mujer?|Su horario|Su sueldo|Su jefe
jobs.1|¿Cuánta experiencia tiene el hombre?|Tres años|Dos semanas|Ninguna
now2.0|¿Cuándo compró los boletos la mujer?|Anoche|Hace diez minutos|La semana pasada
now2.1|¿Qué pasó con la cita?|La cancelaron|Él llegó tarde|Fue ayer
doing.0|¿Por qué lloraba Leo?|Se le rompió el globo|Tenía hambre|Perdió su helado
doing.1|¿Por qué no se mueve el mueble?|El gato está encima|No cabe por la puerta|Está roto
describe3.0|¿Qué problema tiene la segunda cama?|Cuesta más|Es muy dura|Es muy vieja
describe3.1|¿De qué es el mueble en realidad?|De plástico|De madera|De metal
feel2.0|¿Qué le preocupa a la mujer?|Un examen|Su trabajo|Su papá
feel2.1|¿Quién va a cuidar al gato?|El hombre|Un vecino|Nadie
help2.0|¿Dónde robaron el bolso?|En la estación|En un restaurante|En la playa
help2.1|¿Por qué le duele la espalda a la mujer?|Se cayó|Trabaja demasiado|Durmió mal
speak3.0|¿Dónde trabaja el hombre del teléfono?|En un banco|En un periódico|En un hospital
speak3.1|¿De qué trata la película?|De una reportera|De un dentista|De un perro perdido
move3.0|¿Dónde están las zanahorias?|En el refrigerador|En la estufa|En la tienda
move3.1|¿Qué era en realidad la estrella?|Un avión|La luna|Un pájaro
thing3.0|¿Qué problema tienen las botas?|Son muy grandes|Son muy caras|No son de cuero
thing3.1|¿Por qué devuelve la bufanda el hombre?|Su esposa tiene una igual|Está rota|Es muy corta
trip2.0|¿Dónde va a dormir el hombre?|En una tienda de campaña|En un hotel|En casa de un amigo
trip2.1|¿Qué cambió además de la hora?|La puerta|La ciudad|El asiento
past2.0|¿Qué hizo el hombre con el pastel?|Compró otro|Lo horneó otra vez|Canceló la fiesta
past2.1|¿Dónde se conoció la pareja?|En un curso de cocina|En un tren|En una fiesta
small2.0|¿Por qué está mojado el hombre?|Olvidó el paraguas|Se cayó al río|Estaba lavando el carro
small2.1|¿Qué decidieron en la reunión?|Nada|Un horario nuevo|Contratar a alguien
school.0|¿Qué necesita el hombre de la mujer?|Sus apuntes|Sus libros|Dinero
school.1|¿Cuánto tiempo más le dan?|Dos días|Una semana|Nada
work.0|¿Qué quiere el hombre de un trabajo nuevo?|Más responsabilidad|Más dinero|Menos horas
work.1|¿Qué pasó con Marta?|La ascendieron|Renunció|La despidieron
hotel.0|¿Cuánto tiempo se queda el señor Soto?|Dos noches|Una noche|Una semana
hotel.1|¿Qué problema tiene la mujer?|El cuarto está frío|Hay ruido en el cuarto|La cama está rota
phone.0|¿Cuándo va a llegar la mujer?|A las nueve|A las diez|Mañana
phone.1|¿Quién contesta la llamada del hombre?|Una panadería|Un consultorio|Una farmacia
festival.0|¿Qué hace la familia en Año Nuevo?|Se reúne|Viaja|Duerme temprano
festival.1|¿Por qué hay comida en el altar?|Al abuelo le gustaba|Es para los invitados|Es para la fiesta
tech.0|¿Qué espera el hombre?|Un correo|Una llamada|Un paquete
tech.1|¿Por qué está lento el teléfono?|Tiene demasiadas aplicaciones|Está roto|No tiene batería
money.0|¿Qué error cometió el banco?|Cobró dos veces|Perdió su tarjeta|Cerró su cuenta
money.1|¿Cómo ahorra la mujer?|Lleva un presupuesto|Tiene dos trabajos|Le pide prestado al banco
beach.0|¿Por qué no pueden nadar hoy?|Las olas son altas|Hay tiburones|Hace mucho frío
beach.1|¿Qué le pasó a la mujer?|Se quemó con el sol|Se perdió|Perdió el traje de baño
renting.0|¿Qué no incluye la renta?|El gas y la electricidad|El agua|El estacionamiento
renting.1|¿Qué problema tiene el inquilino?|Una fuga de agua|Un vecino ruidoso|Una cerradura rota
fitness.0|¿Por qué no quiere entrenar la mujer?|Es muy temprano|Está lesionada|Odia correr
fitness.1|¿Qué le pasó a su jugadora?|Se lesionó|Ganó|Llegó tarde
emergency.0|¿Dónde es el incendio?|En el segundo piso|En la calle|En el techo
emergency.1|¿Qué hizo el conductor del carro azul?|Se fue|Pidió ayuda|Se desmayó
nature2.0|¿Por qué no quiere ir a la cascada el hombre?|Es peligrosa en época de lluvias|Está muy lejos|Tiene que trabajar
nature2.1|¿Por qué dejó el carro la mujer?|Contamina|Se lo robaron|Era caro
love.0|¿Por qué terminó el hombre con Laura?|Le mintió|Se mudó|Era celosa
love.1|¿Qué hacen los abuelos antes de dormir?|Se perdonan|Discuten|Ven la tele
opinions.0|¿Por qué no está convencida la mujer?|Vende muebles|Le gusta el ruido|No tiene carro
opinions.1|¿En qué no están de acuerdo?|En pagar por el agua|En lavar los platos|En dónde comer
society.0|¿Qué consejo da el hombre?|Leer lo que hicieron|Votar por su amigo|No votar
society.1|¿Por qué dejaron su país los abuelos?|Por una guerra|Para estudiar|Por amor
learn2.0|¿Cómo aprendió gramática el hombre?|Con sus errores|Con un libro|En la escuela
learn2.1|¿Qué le cuesta al hombre?|La r americana|La ortografía|El significado
work2.0|¿Por qué bajaron las ventas?|Entregas tardías|Mala calidad|Precios altos
work2.1|¿Qué tuvo la señora Ramos antes de su éxito?|Tres fracasos|Una familia rica|Un préstamo grande
link2.0|¿Qué hizo el hombre durante la película?|Durmió|Se rió|Lloró
link2.1|¿Cuál es el trabajo nuevo del hombre?|Panadero|Médico|Conductor
world2.0|¿Por qué están en huelga los trabajadores del tren?|Por sus horarios|Por sus uniformes|Por sus vacaciones
world2.1|¿Qué quiere hacer la mujer?|Contar lo que pasa de verdad|Hacerse famosa|Ganar un premio
people3.0|¿Quién crió al hombre?|Su abuelo|Sus padres|Una tía
people3.1|¿Qué hacen sobre todo los voluntarios?|Acompañar a la gente|Limpiar casas|Cocinar
think3.0|¿Qué trabajo aceptará probablemente la mujer?|El que está cerca de casa|El que paga más|Ninguno
think3.1|¿Qué problema tiene el informe?|No dice nada claro|Es muy corto|Llegó tarde
place3.0|¿Por qué dejó su pueblo el hombre?|Era demasiado tranquilo|Era muy caro|Hacía mucho frío
place3.1|¿Cómo es de noche la zona del parque?|Animada|Peligrosa|Vacía
life3.0|¿Por qué despidieron al hombre?|La fábrica cerró|Cometió un error|Llegó tarde
life3.1|¿Por qué siguió subiendo el hombre?|Su hija estaba arriba|Estaba perdido|Por un premio
link3.0|¿Qué quiere el hombre?|Que le devuelvan el carro con gasolina|Dinero por el carro|Ir con ellos
link3.1|¿Para quién es el cuaderno?|Para sus nietos|Para su maestra|Para un periódico
course4.0|¿Cuánto sabe de fotografía la mujer?|Muy poco|Mucho|Es experta
course4.1|¿De qué se queja la mujer?|Le siguen cobrando|El gimnasio está sucio|Cancelaron la clase
mind4.0|¿Qué le gustó a la mujer en el restaurante?|El postre|El servicio|La música
mind4.1|¿Qué echa de menos el hombre?|Las visitas|El ruido|Su antiguo trabajo
world4.0|¿Qué estudia el hombre?|Cómo duermen los animales|Los colores|El mar
world4.1|¿Qué va a hacer la mujer en el barco?|Cocinar|Investigar|Tomar fotos
people5.0|¿Por qué puede estar molesto Andrés?|Ella olvidó su cumpleaños|Ella llegó tarde|Ella lo criticó
people5.1|¿Qué sabe la mujer de su jefe?|Es sensible|Se va|Es flojo
career5.0|¿Cuándo se arrepiente el hombre?|En las mañanas frías|Todos los días|Nunca
career5.1|¿Qué le preocupa al hombre del trabajo nuevo?|El horario|El sueldo|El jefe
argue5.0|¿Qué muestran las cifras?|Menos robos pero más peleas|Menos peleas|Nada
argue5.1|¿Qué le falta al ensayo?|Razones|Un título|Buena ortografía
city5.0|¿Qué harán mañana los vecinos?|Reunirse con el ayuntamiento|Mudarse|Parar el tráfico
city5.1|¿Qué echa de menos la mujer de la ciudad?|El teatro|El tráfico|Su trabajo
letter5.0|¿Qué hará primero la tienda?|Tratar de repararlo|Devolver el dinero|Nada
letter5.1|¿Qué cambia la mujer en la carta?|El tono|La dirección|La fecha
story5.0|¿Qué tiene de misterioso la casa?|Había una luz adentro|La puerta estaba abierta|Alguien gritó
story5.1|¿Qué confesó el abuelo?|No había perdido el tren|Robó el paraguas|Estaba casado
health5.0|¿Qué probará primero el médico?|Otro tratamiento|Una operación|Nada
health5.1|¿Qué no deja dormir a la mujer?|El teléfono|Los vecinos|El café
links5.0|¿Por qué no quiere vender la casa el hombre?|Por los recuerdos y el jardín|El precio es bajo|Su hermano vive allí
links5.1|¿Qué le gusta más ahora a la mujer?|El silencio|El mar|Las fiestas
tale.1|¿Quién es Canela?|Un gato|El hijo de Teo|La hermana de Clara
tale.2|¿Qué abre la llave en el apartamento?|Nada|El baño|El dormitorio
tale.3|¿Qué hay en el número ocho?|Una estación de autobuses|Un hotel|La casa de Teo
tale.4|¿Quién está en la cocina de noche?|El gato|Teo|Nadie
tale.5|¿Qué tiene en la mano la mujer de la foto?|Una llave|Un gato|Una flor
tale.6|¿Quién es la mujer de la foto?|La señora Vega|La abuela de Clara|La madre de Teo
tale.7|¿Cómo llama a la llave el panadero?|La llave del cielo|La llave de la panadería|La llave de la iglesia
tale.8|¿Qué tiene de raro el gato?|Está seco bajo la lluvia|Tiene mucha hambre|Tiene la llave
tale.9|¿Cómo encuentran la puerta?|Siguen al gato|Le preguntan a la señora Vega|Miran un mapa
tale.10|¿Qué hay detrás de la puerta azul?|Un jardín|Una biblioteca|Una cocina vieja
tale.11|¿Qué pide el señor Salas?|Un papel del jardín|Dinero para la fiesta|La llave azul
tale.12|¿Qué dice el loro?|¡Al faro!|Buenos días|¿Dónde está Tomás?
tale.13|¿Qué encuentran?|Media carta|Una foto|Dinero
tale.14|¿Quién está en la bolsa de Clara?|El gato|El loro|Nadie
tale.15|¿De quién es la receta de la sopa?|De Tomás|De la abuela de la cocinera|De la señora Vega
tale.16|¿Dónde está la caja?|En lo alto del faro|En el barco|En la cocina de Julio
tale.17|¿Qué está haciendo el señor Salas?|Midiendo el techo|Regando las plantas|Hablando por teléfono
tale.18|¿Qué hay en el collar del gato?|Algo que brilla|Una carta|Una flor
tale.19|¿De quién era Canela?|De Tomás|De Julio|De Clara
tale.20|¿Por qué escondió el papel Tomás?|Tenía miedo de perder el jardín|Olvidó dónde estaba|No confiaba en Rosa
tale.21|¿Qué quiere construir el señor Salas?|Un hotel|Un estacionamiento|Una escuela
tale.22|¿Quién contestó el teléfono?|El loro|El señor Salas|La señora Vega
tale.23|¿Qué piensa de la oferta la señora Vega?|Es muy poco|Es justa|Es una broma
tale.24|¿Quién vino a ayudar, para sorpresa de todos?|El señor Salas|El alcalde|Julio
tale.25|¿Cuándo se enamoró Clara?|La noche en que llamó a su puerta|En el faro|En la fiesta
tale.26|¿Qué le dice Clara a la niña?|Que lo descubra sola|Que le pregunte a la señora Vega|Que no toque la llave`).forEach(([k, q, ...a]) => g.LISTENQ.en.set(k, { q, a }));

  /* Stories: title, then two questions, each with its right answer first. */
  const TALES = Object.fromEntries(rows(`
st-cat|Cuento: una gata con tres casas|¿Quién le da pollo a la gata?~Pedro~Ana~Rosa|¿Dónde duerme la gata?~En casa de Rosa~En casa de Ana~En la calle
st-bus|Cuento: el autobús equivocado|¿Qué ve Luis por la ventana?~El mar~Su oficina~El aeropuerto|¿Qué dice en su oficina?~Que está enfermo~Que está en la playa~Que el autobús viene tarde
st-soup|Cuento: la sopa de la abuela|¿Cuándo come junta la familia?~Los domingos~Todas las noches~Los viernes|¿Qué le falta a la sopa, según la abuela?~Gente~Más sal~Más papas
st-market|Cuento: el pintor del mercado|¿Cómo paga la niña?~Con una canción~Con fruta~Con diez pesos|¿Cómo se ve en el cuadro?~Muy alta~Muy pequeña~Muy triste
st-game|Cuento: el peor equipo del pueblo|¿Qué tiempo hace?~Llueve~Hace calor~Nieva|¿Quién mete el gol?~Un perro~Mateo~Un hombre
st-letter|Cuento: un mensaje para nadie|¿Por qué recibe Andrés el mensaje?~El número está mal~Es amigo de Marta~Trabaja en la iglesia|¿Qué tienen hoy?~Dos hijos y un perro~Una tienda~Dos perros
st-keys|Cuento: las llaves de mi papá|¿Dónde estaban las llaves?~En la puerta~En el refrigerador~Debajo de la cama|¿Cómo salieron de la casa?~Por la ventana~Por el garaje~Se quedaron en casa
st-haircut|Cuento: un pequeño error|¿Por qué estaba nervioso el muchacho?~Era su primer día~Llegó tarde~La conocía|¿Qué piensan sus amigos del corte?~Les gusta~Se ríen~No se dan cuenta
st-train|Cuento: el asiento veintidós|¿En qué se equivocó el señor?~Subió al tren equivocado~No tenía boleto~Se sentó en otro asiento|¿Qué hizo al final?~Se quedó en el tren~Se bajó~Llamó a su familia
st-parrot|Cuento: el loro que contestaba|¿Por qué estaba preocupada la tía?~El loro dijo que la abuela no estaba~La abuela estaba enferma~Nadie abrió la puerta|¿Qué aprendió el loro?~A decir «un momento, por favor»~A hacer pan~A callarse
st-violin|Cuento: el violín de arriba|¿De quién era el violín?~De su esposa~De su hijo~De una vecina|¿Qué hizo quien cuenta la historia?~Dijo algo amable~Se quejó~Compró un violín
st-interview|Cuento: la entrevista en el elevador|¿Quién era la señora del elevador?~La directora~La secretaria~Una empleada de limpieza|¿Cómo la tranquilizó?~Con chistes malos~Con música~Pidió ayuda
st-map|Cuento: pregunta a tres personas|¿Por qué le dieron mal las indicaciones?~No querían decir «no sé»~Querían engañarlo~Tenían prisa|¿Qué le pareció el día?~El mejor de las vacaciones~Un día perdido~Un día de miedo
st-tree|Cuento: el árbol de la esquina|¿Cómo salvó el árbol doña Marta?~Se sentó debajo~Le escribió al alcalde~Plantó otro|¿Qué cambió en la calle?~Los vecinos comen juntos~Arreglaron la acera~Doña Marta se mudó
st-letter2|Cuento: una carta con cuarenta años de retraso|¿Por qué llegó tarde la carta?~Se perdió en el correo~Olvidó mandarla~La dirección estaba mal|¿Por qué se disculpaba el amigo?~Por romper una bicicleta~Por mudarse~Por decir una mentira
st-soupwar|Cuento: dos restaurantes|¿Para qué cruzó la plaza don Paco?~Para llevar sopa~Para quejarse~Para comprar el restaurante|¿Qué tienen hoy?~Un restaurante juntos~Dos restaurantes nuevos~Una tienda
st-lost|Cuento: perdidos en la montaña|¿A qué distancia estaba el pueblo?~A diez minutos~A un día de camino~Al otro lado de la montaña|¿Qué piensa de esa noche quien la cuenta?~Los unió~Fue una pérdida de tiempo~Fue peligrosa
st-map2|Cuento: la pintora que no veía el verde|¿Por qué eran azules los árboles?~La pintora no veía el verde~Estaba triste~Quería ser diferente|¿Qué hicieron al final los críticos?~Encontraron otra razón para elogiarla~Se disculparon~Dejaron de escribir sobre ella
st-translator|Cuento: la intérprete honesta|¿Qué hizo la intérprete?~Cambió los insultos por palabras amables~Se negó a traducir~Se equivocó sin darse cuenta|¿Por qué le ofreció más dinero?~Entendió lo útil que había sido~Ella quería irse~Él había perdido el contrato
st-clock|Cuento: el pueblo sin relojes|¿Qué paró el reloj?~Un rayo~El relojero~El panadero|¿Qué le pidieron al relojero?~Que dejara el reloj como estaba~Que lo arreglara pronto~Que trajera más relojes
st-inherit|Cuento: la herencia|¿Cuál era la condición?~Vivir juntos un mes~Vender la casa~Arreglar la casa|¿Qué quería dejarles de verdad la tía?~El uno al otro~Dinero~Sus diarios
st-bridge|Cuento: el puente|¿Por qué no hubo puente durante tanto tiempo?~Cada pueblo creía que le tocaba al otro~No tenían dinero~El río era muy ancho|¿De qué era el puente?~De puertas y cuerdas~De piedra~De barcos`).map(([id, title, ...q]) => [id, { title, q: q.map((x) => { const [ask, ...a] = x.split("~"); return [ask, a]; }) }]));
  for (const s of g.STORIES) { const x = TALES[s.id]; if (!x) throw new Error("no Spanish side: " + s.id); s.title.es = x.title; s.qEs = x.q; }

  const EPS = "La vecina nueva|La llave|El número ocho|Las tres de la mañana|Una foto vieja|El sombrero de la señora Vega|Lo que cuenta el panadero|Lluvia|Detrás de Canela|El jardín del cielo|Un hombre de traje gris|El loro|Debajo de la cama|Hacia la costa|Sopa de pescado|El guardián de la luz|Mientras tanto, en casa|La caja|Doscientos escalones abajo|Lo que escribió Tomás|Un plan con piscina|Sin señal|La oferta|La tormenta|Lo que Teo quería decir|La llave azul".split("|");
  g.SERIES.forEach((e, i) => { e.title.es = EPS[i]; });
})(typeof window !== "undefined" ? window : globalThis);
