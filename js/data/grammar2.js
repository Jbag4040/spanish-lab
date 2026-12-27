/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* The rest of the grammar of A1, and that of A2, which follows the official curriculum of the Instituto Cervantes: what happened, what
 * used to be, what has been, asking and telling. Written like the lessons in js/data/more.js. NEEDS A NATIVE SPEAKER'S CHECK. */
(function (g) {
  "use strict";
  g.GRAMMAR_A2 = `
= g-past | What happened | ⏪
* For something that happened and is over: -é, -aste, -ó for -ar verbs, and -í, -iste, -ió for the others. Hablé, comí, viví.
* The accent mark matters: hablo, I speak; habló, he spoke.
* Words that ask for it: ayer, anoche, el año pasado, hace dos días.
Ayer trabajé hasta las ocho.;Yesterday I worked until eight.
¿Qué comiste anoche?;What did you eat last night?
Mi hermano llegó tarde.;My brother arrived late.
Vivimos dos años en Lima.;We lived in Lima for two years.
Mis papás compraron un carro.;My parents bought a car.
Ella escribió una carta muy larga.;She wrote a very long letter.
= g-past2 | Went, had, did, said | ⏪
* The commonest verbs have a past of their own: fui, I went or I was; tuve, I had; hice, I did; dije, I said; estuve, I was.
* These carry no accent marks. Fue is both "went" and "was", and nobody is ever confused.
Ayer fui~ir al mercado.;Yesterday I went to the market.
¿Qué hiciste el sábado?;What did you do on Saturday?
No tuve tiempo.;I didn't have time.
La fiesta fue muy divertida.;The party was really fun.
Me dijo la verdad.;He told me the truth.
¿Dónde estuviste ayer?;Where were you yesterday?
= g-was | How things used to be | 🕰️
* For how things were, or what someone used to do: -aba for -ar verbs, -ía for the others. Trabajaba, vivía.
* Only three verbs are different: era, I was; iba, I went; veía, I saw.
* The two pasts side by side: dormía cuando llamaste, I was sleeping when you called.
Cuando era niño, vivía en el campo.;When I was a child, I lived in the countryside.
Antes trabajaba en una fábrica.;I used to work in a factory.
Los domingos íbamos a la playa.;On Sundays we used to go to the beach.
Dormía cuando llamaste.;I was sleeping when you called.
La casa tenía un jardín grande.;The house had a big yard.
Hacía mucho frío.;It was very cold.
= g-have | Have you ever…? | ✅
* He, has, ha, hemos, han + -ado or -ido: he comido, I've eaten. ¿Has ido…? asks about your whole life.
* A few are irregular: hecho, dicho, visto, escrito, abierto, vuelto.
* In Spain it's used for today as well, "hoy he comido", where Latin America says "hoy comí". You'll hear it on the exam.
¿Has ido a México?;Have you been to Mexico?
Nunca he visto la nieve.;I've never seen snow.
Todavía no hemos cenado.;We haven't had dinner yet.
¿Ha comido usted ceviche?;Have you ever eaten ceviche?
Mis amigos ya han llegado.;My friends have already arrived.
He perdido mis llaves.;I've lost my keys.
= g-ing | What's going on now | ▶️
* Estar + -ando or -iendo: estoy comiendo, I'm eating right now.
* Only for this moment. For plans use the present or voy a: mañana trabajo.
Estoy leyendo un libro.;I'm reading a book.
¿Qué estás haciendo?;What are you doing?
Los niños están jugando afuera.;The children are playing outside.
Está lloviendo.;It's raining.
Estamos buscando un hotel.;We're looking for a hotel.
Mi hija está durmiendo.;My daughter is sleeping.
= g-do | Do this, please | 👉
* To a friend, the "he" form: mira, come, abre. A few are short: ven, haz, di, pon, sal, ten.
* With usted the vowel switches: mire, coma, abra. Signs and doctors talk like this.
* Little words go on the end, dime, ayúdame; with no they go in front: no me digas.
Abre la ventana, por favor.;Open the window, please.
Ven~venir aquí un momento.;Come here a moment.
Dime la verdad.;Tell me the truth.
Tome la segunda calle a la derecha.;Take the second street on the right.
Haz la tarea antes de cenar.;Do your homework before dinner.
No hables tan rápido.;Don't talk so fast.
= g-selo | Give it to me | 🎁
* The person first, then the thing: me lo da, he gives it to me.
* Le and les turn into se before lo and la: se lo doy, I give it to him.
¿El libro? Te lo presto.;The book? I'll lend it to you.
Me lo dijo mi mamá.;My mom told me.
¿Las fotos? Se las mandé ayer.;The photos? I sent them to her yesterday.
Mi abuela nos la contó.;Our grandma told it to us.
¿Me lo puede repetir?;Could you repeat it for me?
Se lo voy a explicar.;I'm going to explain it to you.
= g-as | As big as, the biggest | 📊
* Tan + word + como: tan grande como. El más + word + de: el más grande de la ciudad, the biggest in the city.
* For very, very: -ísimo. Buenísimo, carísimo.
Mi carro es tan viejo como yo.;My car is as old as me.
Es el edificio más alto del país.;It's the tallest building in the country.
No tengo tanta suerte como tú.;I'm not as lucky as you.
Soy la menor de cinco hermanos.;I'm the youngest of five.
Este café es el peor del mundo.;This coffee is the worst in the world.
Trabaja tanto como su jefe.;She works as much as her boss.
= g-join | If, when, before, after | 🔗
* Si + present: si llueve, no voy. Antes de and después de take the plain form: antes de comer.
* Desde hace + time is "for", up to now: vivo aquí desde hace un año.
Si tienes tiempo, llámame.;If you have time, call me.
Antes de dormir leo un poco.;Before going to sleep I read a little.
Después de cenar vimos una película.;After dinner we watched a movie.
Vivo aquí desde hace~ago dos años.;I've lived here for two years.
Cuando llegué, no había nadie.;When I got there, there was nobody.
No fui~ir porque estaba enferma.;I didn't go because I was sick.
`;
  g.GRAMMAR.push(...g.grammarOf(`
= s-lo | It, him, her, them | 🧩
* You don't repeat the thing: ¿Quieres el café? Sí, lo quiero. Lo and la stand for one thing or person, los and las for several.
* They come before the verb, "lo veo", or on the end of the plain form: "quiero verlo".
¿El libro? Lo leo en la noche.;The book? I read it at night.
Mi hermana es simpática. La veo los domingos.;My sister is nice. I see her on Sundays.
Los zapatos son caros, pero los compro.;The shoes are expensive, but I'm buying them.
Las llaves no están. ¿Las tienes tú?;The keys aren't here. Do you have them?
¿La película? Quiero verla mañana.;The movie? I want to see it tomorrow.
No conozco a tu novio. ¿Puedo conocerlo?;I don't know your boyfriend. Can I meet him?
= s-rules | What you can and can't do | 🧩
* Hay que + verb is for everyone: hay que pagar, you have to pay. Tengo que is only about me.
* Se puede and no se puede are the polite way to ask and to say no.
Hay que llegar a tiempo.;You have to be on time.
No se puede comer en la biblioteca.;You can't eat in the library.
¿Se puede pagar con tarjeta?;Can you pay by card?
Hay que lavarse las manos.;You have to wash your hands.
Está prohibido fumar en el hospital.;Smoking is forbidden in the hospital.
Aquí se habla español.;Spanish is spoken here.
= s-que | The man who, the thing that | 🧩
* One word, que, does the work of who, which and that. English often leaves it out; Spanish never does.
* A person after que keeps the small a: el hombre que veo, but conozco a un hombre.
El hombre que trabaja aquí es mi tío.;The man who works here is my uncle.
La casa que quiero es muy cara.;The house I want is very expensive.
Tengo un amigo que habla japonés.;I have a friend who speaks Japanese.
El libro que leo es interesante.;The book I'm reading is interesting.
Los zapatos que llevas son bonitos.;The shoes you're wearing are pretty.
Es una comida que me gusta mucho.;It's a food I like a lot.
`), ...(g.GRAMMAR_A2 ? g.grammarOf(g.GRAMMAR_A2) : []));
})(typeof window !== "undefined" ? window : globalThis);
