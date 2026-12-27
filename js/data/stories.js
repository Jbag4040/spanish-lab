/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Short stories to read, and "The blue key", one story in 26 episodes (from the eleventh on in stories2.js): Clara moves into an old building, finds a key that opens
 * nothing, and looks for its door with her neighbor Teo and a cat. The episodes use words the course has taught by then.
 *   = id | the theme it follows | title in English       who | Spanish | English      who: n the storyteller, f Clara, m Teo
 *   ? question | right | wrong | wrong
 * NEEDS A NATIVE SPEAKER'S CHECK. */
(function (g) {
  "use strict";
  const S = g.Spanish;
  g.STORIES = [
    ["st-cat", "Story: a cat with three houses", "Hay una gata pequeña y muy bonita. En la mañana está en la casa de Ana. Ana dice: «Buenos días, Sol», y le da leche. En la tarde está en la casa de Pedro. Pedro dice: «Hola, Reina», y le da pollo. En la noche duerme en la cama de la señora Rosa. Rosa dice: «Buenas noches, Luna». ¿Cómo se llama la gata? Ella tiene tres nombres, tres casas y nunca tiene hambre.",
      "There's a small and very pretty cat. In the morning she's at Ana's house. Ana says, \"Good morning, Sol,\" and gives her milk. In the afternoon she's at Pedro's house. Pedro says, \"Hi, Reina,\" and gives her chicken. At night she sleeps on Mrs. Rosa's bed. Rosa says, \"Good night, Luna.\" What's the cat's name? She has three names, three houses, and she's never hungry.",
      [["Who gives the cat chicken?", ["Pedro", "Ana", "Rosa"]], ["Where does the cat sleep?", ["At Rosa's", "At Ana's", "On the street"]]]],
    ["st-bus", "Story: the wrong bus", "Hoy es lunes. Luis se levanta tarde y sale de su casa sin desayunar. Toma el autobús y duerme un poco. Cuando mira por la ventana, no ve la ciudad. ¡Ve el mar! «Perdón, señora, ¿dónde estamos?» «En la playa», dice ella. Luis llama a su oficina: «Hoy no puedo ir. Estoy un poco enfermo». Después compra un helado. El sol está muy bonito.",
      "Today is Monday. Luis gets up late and leaves home without breakfast. He takes the bus and sleeps a little. When he looks out the window, he doesn't see the city. He sees the sea! \"Excuse me, ma'am, where are we?\" \"At the beach,\" she says. Luis calls his office: \"I can't come in today. I'm a little sick.\" Then he buys an ice cream. The sun is lovely.",
      [["What does Luis see out the window?", ["The sea", "His office", "The airport"]], ["What does he tell his office?", ["That he's sick", "That he's at the beach", "That the bus is late"]]]],
    ["st-soup", "Story: Grandma's soup", "Los domingos toda la familia come en la casa de la abuela. Ella hace una sopa muy rica. Mi hermana quiere aprender. «Abuela, ¿cuánta sal?» «Un poco.» «¿Y cuántas papas?» «Bastantes.» «¿Y cuánto tiempo?» «Hasta que esté lista.» Mi hermana escribe todo en un papel. En su casa hace la sopa, pero no es igual. Llama a la abuela. «Claro», dice ella, «porque tú estás sola. La sopa necesita gente».",
      "On Sundays the whole family eats at Grandma's house. She makes a delicious soup. My sister wants to learn. \"Grandma, how much salt?\" \"A little.\" \"And how many potatoes?\" \"Enough.\" \"And how long?\" \"Until it's ready.\" My sister writes it all on a piece of paper. At home she makes the soup, but it isn't the same. She calls Grandma. \"Of course,\" she says, \"because you're alone. The soup needs people.\"",
      [["When does the family eat together?", ["On Sundays", "Every night", "On Fridays"]], ["What does the soup need, according to Grandma?", ["People", "More salt", "More potatoes"]]]],
    ["st-market", "Story: the painter at the market", "En el mercado hay un señor viejo con un sombrero verde. No vende fruta ni pan. Pinta a la gente. Una niña le pregunta: «¿Cuánto cuesta?» «Una canción», dice él. La niña canta una canción pequeña. Todos escuchan. El señor pinta y pinta. En la pintura, la niña es muy alta y tiene el mercado en las manos. «Pero yo no soy así», dice ella. «Todavía no», dice el señor.",
      "At the market there's an old man with a green hat. He doesn't sell fruit or bread. He paints people. A little girl asks him, \"How much is it?\" \"A song,\" he says. The girl sings a little song. Everyone listens. The man paints and paints. In the painting, the girl is very tall and holds the market in her hands. \"But I'm not like that,\" she says. \"Not yet,\" says the man.",
      [["How does the girl pay?", ["With a song", "With fruit", "With ten pesos"]], ["What is she like in the painting?", ["Very tall", "Very small", "Very sad"]]]],
    ["st-game", "Story: the worst team in town", "Mi equipo de fútbol se llama Los Rápidos, pero somos muy lentos. Nunca ganamos. Hoy jugamos contra el mejor equipo de la ciudad. Llueve mucho. Ellos corren, pero no ven nada. Nosotros caminamos, como siempre. En el último minuto, el perro de Mateo entra y toca la pelota. ¡Gol! «¿El perro es de su equipo?», pregunta un señor. «Claro», dice Mateo. «Es el más rápido.»",
      "My soccer team is called The Fast Ones, but we're very slow. We never win. Today we're playing the best team in town. It's raining hard. They run, but they can't see anything. We walk, like always. In the last minute, Mateo's dog runs in and touches the ball. Goal! \"Is the dog on your team?\" a man asks. \"Of course,\" says Mateo. \"He's the fastest.\"",
      [["What's the weather like?", ["It's raining", "It's hot", "It's snowing"]], ["Who scores the goal?", ["A dog", "Mateo", "A man"]]]],
    ["st-letter", "Story: a message for nobody", "Marta escribe un mensaje: «Te espero en la plaza a las seis». Pero el número no es correcto, y el mensaje llega a Andrés. Andrés no conoce a Marta. Piensa un poco, se pone una camisa azul y va a la plaza. A las seis hay una mujer al lado de la iglesia. Mira su teléfono. «¿Marta?» «Sí. ¿Y usted quién es?» «Soy el número equivocado», dice Andrés. Ella está muy seria. Después se ríe. Hoy tienen dos hijos y un perro.",
      "Marta writes a message: \"I'll wait for you on the square at six.\" But the number isn't right, and the message goes to Andrés. Andrés doesn't know Marta. He thinks for a moment, puts on a blue shirt and goes to the square. At six there's a woman next to the church. She's looking at her phone. \"Marta?\" \"Yes. And who are you?\" \"I'm the wrong number,\" says Andrés. She's very serious. Then she laughs. Today they have two children and a dog.",
      [["Why does Andrés get the message?", ["The number is wrong", "He's Marta's friend", "He works at the church"]], ["What do they have today?", ["Two children and a dog", "A store", "Two dogs"]]]],
  ].map(([id, title, es, en, q]) => ({ id, level: 1, title: { en: title }, es, en, q })).concat(g.STORIES_MORE || []);
  /* Words the stories use and no lesson teaches: a tap still gives their meaning. */
  g.GLOSS = `reina|queen
papel|paper
sola|alone
pinta|he paints / she paints
pintura|painting
pregunta|he asks / she asks
ni|nor
último|last
entra|comes in
pelota|ball
gol|goal
correcto|right / correct
equivocado|wrong
seria|serious
ríe|laughs
gata|female cat
rápidos|fast ones
nombres|names
cuánta|how much
bastantes|enough
esté|is (after "until")
desayunar|have breakfast
contra|against`.split("\n").map((l) => l.split("|")).concat(g.GLOSS_MORE || []);

  S.add("series", `
el vecino;neighbor;🏘️;+ vecina, vecinos
seco;dry;🏜️;adj
la caja;box;📦
el secreto;secret;🤫`);
  g.SERIES = `
= 1 | people | A new neighbor
n | Ella es Clara. | This is Clara.
n | Clara tiene una familia grande, pero no están aquí. | Clara has a big family, but they aren't here.
n | Hoy es su primer día en el edificio. | Today is her first day in the building.
n | En la puerta hay un hombre. | There's a man at the door.
m | Hola, buenas tardes. Me llamo Teo. | Hello, good afternoon. My name is Teo.
f | Mucho gusto, Teo. Me llamo Clara. | Nice to meet you, Teo. My name is Clara.
m | ¿Tienes hijos, Clara? | Do you have children, Clara?
f | No, no tengo hijos. ¿Y tú? | No, I don't have children. And you?
m | Yo tengo un gato. Se llama Canela. | I have a cat. His name is Canela.
f | ¿Dónde está? | Where is he?
m | No sé. ¡Canela! ¡Canela! | I don't know. Canela! Canela!
n | El gato está en los brazos de Clara. | The cat is in Clara's arms.
? Who is Canela? | A cat | Teo's son | Clara's sister
= 2 | home | The key
n | El apartamento de Clara es pequeño y viejo. | Clara's apartment is small and old.
n | Tiene un cuarto, una cocina y una ventana grande. | It has a bedroom, a kitchen and a big window.
n | Clara abre la puerta de la cocina. | Clara opens the kitchen door.
n | En el piso hay una caja pequeña. | On the floor there's a small box.
f | ¿Qué es esto? | What's this?
n | En la caja hay una llave azul. | In the box there's a blue key.
f | ¿Es la llave del baño? No. | Is it the key to the bathroom? No.
f | ¿Es la llave de mi cuarto? Tampoco. | Is it the key to my room? Not that either.
n | La llave no abre nada en la casa. | The key doesn't open anything in the house.
f | ¡Teo! ¿Es tu llave? | Teo! Is this your key?
m | No, mi llave es nueva. Esa es muy vieja. | No, my key is new. That one is very old.
n | Canela mira la llave azul. | Canela looks at the blue key.
? What does the key open in the apartment? | Nothing | The bathroom | The bedroom
= 3 | travel | Number eight
n | La llave tiene un número: ocho. | The key has a number on it: eight.
f | ¿Hay un apartamento ocho en el edificio? | Is there an apartment eight in the building?
m | No, solo hay siete. | No, there are only seven.
f | ¿Y en la calle? ¿Hay una casa número ocho? | And on the street? Is there a house number eight?
m | Sí, a dos cuadras de aquí. ¿Vamos? | Yes, two blocks from here. Shall we go?
n | Clara y Teo caminan a la derecha, y luego a la izquierda. | Clara and Teo walk to the right, and then to the left.
n | El número ocho es una estación de autobuses. | Number eight is a bus station.
f | Perdón, señor. ¿Es su llave? | Excuse me, sir. Is this your key?
n | El señor mira la llave y dice que no. | The man looks at the key and says no.
m | Está bien. ¿Un café? | That's all right. A coffee?
f | Sí, por favor. Muy grande. | Yes, please. A really big one.
? What is at number eight? | A bus station | A hotel | Teo's house
= 4 | time | Three in the morning
n | Son las tres de la mañana y Clara no duerme. | It's three in the morning and Clara isn't sleeping.
n | Hay alguien en la cocina. | There's someone in the kitchen.
f | ¿Quién es? | Who is it?
n | Nada. Clara se levanta y abre la puerta. | Nothing. Clara gets up and opens the door.
n | Es Canela. Está en la mesa con la llave. | It's Canela. He's on the table with the key.
f | ¡Canela! Es muy tarde. Yo trabajo~trabajar mañana. | Canela! It's really late. I work tomorrow.
n | El gato toma la llave y sale por la ventana. | The cat takes the key and goes out the window.
f | ¡No, no! ¡Mi llave! | No, no! My key!
n | Clara llama a la puerta de Teo. | Clara knocks on Teo's door.
m | ¿Clara? ¿Qué hora es? | Clara? What time is it?
f | Son las tres y tu gato tiene mi llave. | It's three o'clock and your cat has my key.
m | Canela siempre trabaja en la noche. | Canela always works at night.
? Who is in the kitchen at night? | The cat | Teo | Nobody
= 5 | describe | An old photo
n | En la mañana, la llave está otra vez en la mesa. | In the morning, the key is on the table again.
n | Y con la llave hay una foto. | And with the key there's a photo.
f | Teo, mira. Es una foto muy vieja. | Teo, look. It's a very old photo.
m | Es en blanco y negro. ¿Quién es la mujer? | It's in black and white. Who's the woman?
f | No sé. Es alta y tiene el pelo largo. | I don't know. She's tall and has long hair.
m | Tiene un vestido bonito y una llave en la mano. | She has a pretty dress and a key in her hand.
f | ¡Es la llave azul! | It's the blue key!
m | Pero la foto no tiene color. | But the photo has no color.
f | Creo que es la misma llave. Es igual. | I think it's the same key. It's just like it.
m | ¿Y dónde encuentra Canela estas cosas? | And where does Canela find these things?
f | Es una muy buena pregunta. | That's a very good question.
? What is the woman in the photo holding? | A key | A cat | A flower
= 6 | clothes | Mrs. Vega's hat
n | En el edificio vive una señora de ochenta años. | An eighty-year-old lady lives in the building.
n | Se llama Rosa Vega y siempre lleva un sombrero rojo. | Her name is Rosa Vega and she always wears a red hat.
f | Buenas tardes, señora Vega. ¿Conoce a esta mujer? | Good afternoon, Mrs. Vega. Do you know this woman?
n | La señora se pone los lentes y mira la foto. | The lady puts on her glasses and looks at the photo.
n | No dice nada. Está un poco triste. | She says nothing. She's a little sad.
m | ¿Se siente bien, señora? | Are you feeling all right, ma'am?
n | La señora abre una bolsa vieja. | The lady opens an old bag.
n | En la bolsa hay un vestido, el vestido de la foto. | In the bag there's a dress, the dress in the photo.
f | ¿Es usted? | Is it you?
n | La señora dice que sí. | The lady says yes.
m | ¡Qué bonita! | How pretty!
n | Y ella dice: «Todavía me queda bien». | And she says, "It still fits me."
? Who is the woman in the photo? | Mrs. Vega | Clara's grandma | Teo's mother
= 7 | health | The baker's story
n | La señora Vega habla despacio. | Mrs. Vega speaks slowly.
n | La llave es de su esposo, Tomás. | The key belongs to her husband, Tomás.
f | ¿Y qué abre? | And what does it open?
n | Ella no sabe. Es el secreto de Tomás. | She doesn't know. It's Tomás's secret.
m | ¿Quién puede ayudar? | Who can help?
n | En la esquina hay una panadería muy vieja. | On the corner there's a very old bakery.
n | El señor de la panadería es amigo de Tomás. | The man at the bakery is a friend of Tomás's.
f | Buenos días. ¿Conoce esta llave azul? | Good morning. Do you know this blue key?
n | Él mira la llave y dice: «Claro. Es la llave del cielo». | He looks at the key and says, "Of course. It's the key to the sky."
m | ¿Del cielo? No entiendo. | To the sky? I don't understand.
n | «Sí», dice él, y les da pan caliente. | "Yes," he says, and gives them hot bread.
f | El pan está muy rico, pero yo tampoco entiendo. | The bread is delicious, but I don't understand either.
? What does the baker call the key? | The key to the sky | The key to the bakery | The key to the church
= 8 | weather | Rain
n | Llueve todo el día. | It rains all day.
n | Clara y Teo están en la cocina con un café. | Clara and Teo are in the kitchen with a coffee.
m | La llave del cielo… ¿Qué significa? | The key to the sky… What does it mean?
f | No sé. Hoy el cielo solo tiene agua. | I don't know. Today the sky has nothing but water.
n | Hace frío y hay mucho viento. | It's cold and very windy.
f | ¿Dónde está Canela? | Where's Canela?
m | No le gusta la lluvia. Siempre está en casa. | He doesn't like the rain. He's always at home.
n | Pero Canela no está en casa. | But Canela isn't at home.
n | A las seis llega el gato. ¡Está seco! | At six the cat comes in. He's dry!
f | ¡Teo! Llueve, y tu gato está seco. | Teo! It's raining, and your cat is dry.
m | Entonces no viene de la calle. | Then he hasn't been on the street.
f | Viene de arriba. | He's been upstairs.
? What is strange about the cat? | He's dry in the rain | He's very hungry | He has the key
= 9 | restaurant | Following Canela
n | Clara compra pescado en el mercado. | Clara buys fish at the market.
f | Medio kilo, por favor. Es para un gato muy inteligente. | Half a kilo, please. It's for a very smart cat.
n | En el edificio, Canela come todo el pescado. | In the building, Canela eats all the fish.
n | Después camina despacio y mira a Clara. | Then he walks slowly and looks at Clara.
m | Creo que quiere decir algo. | I think he's trying to say something.
n | Canela sale, y Clara y Teo van detrás de él. | Canela goes out, and Clara and Teo go after him.
n | Llegan al piso siete. | They get to the seventh floor.
m | Aquí no hay más apartamentos. | There are no more apartments here.
f | No, pero hay una puerta pequeña. | No, but there's a little door.
n | La puerta es vieja y azul, y tiene un número. | The door is old and blue, and it has a number.
f | ¡El ocho! | Eight!
m | Clara, la llave. | Clara, the key.
? How do they find the door? | They follow the cat | They ask Mrs. Vega | They look at a map
= 10 | plans | The garden in the sky
n | Clara abre la puerta azul. | Clara opens the blue door.
n | Detrás de la puerta está el cielo. | Behind the door is the sky.
n | Hay flores, una mesa, dos sillas y un limonero. | There are flowers, a table, two chairs and a lemon tree.
f | ¡Es un jardín! ¡Un jardín en el piso ocho! | It's a garden! A garden on the eighth floor!
n | En la mesa hay un mensaje de Tomás para Rosa. | On the table there's a message from Tomás to Rosa.
n | «Es tu regalo de cumpleaños. Te quiero.» | "It's your birthday gift. I love you."
m | Vamos a llamar a la señora Vega. | Let's call Mrs. Vega.
n | Ella llega con su sombrero rojo y su vestido de la foto. | She comes in her red hat and her dress from the photo.
n | No dice nada. Toca las flores. | She says nothing. She touches the flowers.
n | Después dice: «Mañana hacemos una fiesta aquí». | Then she says, "Tomorrow we're having a party here."
f | Me encanta la idea. Yo llevo el pan. | I love the idea. I'll bring the bread.
m | Yo llevo la guitarra. | I'll bring my guitar.
n | Y Canela duerme al sol. | And Canela sleeps in the sun.
? What is behind the blue door? | A garden | A library | An old kitchen`.concat(g.SERIES_MORE || "").trim().split(/^= /m).filter(Boolean).map((b) => {
    const [head, ...rows] = b.trim().split("\n"), [id, after, en] = head.split(" | "), lines = [];
    for (const r of rows) {
      const p = r.split(" | ").map((x) => x.trim());
      if (r.startsWith("? ")) g.LISTENQ.es.set("tale." + id, { q: p[0].slice(2), a: p.slice(1) }); else lines.push({ who: p[0], es: p[1], en: p[2] });
    }
    return { id, after, title: { en }, lines };
  });
  S.add("tail", `
primero;first;🥇;adj + primer
el brazo;arm;💪
arriba;up / upstairs;⬆️;
ochenta;eighty;;
el limonero;lemon tree;🍋;
te quiero;I love you;❤️;`);
  S.names("Vega Tomás Los Salas Capitán Julio Mendoza Rosario Elvira Sanz Amparo Cielo Azul");
  S.index();
})(typeof window !== "undefined" ? window : globalThis);
