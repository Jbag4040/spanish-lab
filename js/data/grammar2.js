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
  /* B1 and B2 follow the division of the same curriculum: the present subjunctive in B1, the past one in B2. */
  g.GRAMMAR_B = `
= g-will | What will happen | 🔮
* The whole verb plus an ending: hablaré, hablarás, hablará, hablaremos, hablarán. The same endings for every verb.
* A few shorten first: tendré, podré, haré, diré, vendré, saldré, pondré.
* In conversation voy a is more common. The future also guesses: ¿quién será?, who can that be?
Mañana lloverá en el norte.;Tomorrow it will rain in the north.
Te llamaré en cuanto llegue.;I'll call you as soon as I arrive.
¿Quién será a esta hora?;Who can that be at this hour?
Algún día tendremos una casa en el campo.;One day we'll have a house in the country.
No podré ir a la boda.;I won't be able to go to the wedding.
Harán todo lo posible.;They'll do everything they can.
= g-would | What you would do | 🌈
* The whole verb plus -ía: hablaría, comería, viviría. The short ones are the same as in the future: tendría, podría, haría, diría.
* It's how you give advice and ask nicely: yo que tú, hablaría con ella; ¿podría ayudarme?
Yo que tú, hablaría con ella.;If I were you, I'd talk to her.
¿Podría cerrar la ventana?;Could you close the window?
Me encantaría conocer Perú.;I'd love to see Peru.
Deberías dormir más.;You should sleep more.
¿Qué harías con un millón?;What would you do with a million?
Dijo que vendría temprano.;He said he would come early.
= g-had | What had happened before | ⏮️
* Había + -ado or -ido: when I arrived, the train had already left.
* It steps one further back than the past you're telling.
Cuando llegué, el tren ya había salido.;When I got there, the train had already left.
Nunca había visto tanta nieve.;I had never seen so much snow.
Me dijo que había perdido el pasaporte.;She told me she had lost her passport.
No comimos porque ya habíamos cenado.;We didn't eat because we'd already had dinner.
¿Habías estado aquí antes?;Had you been here before?
= g-want | I want you to… | 🎁
* When one person wants something of another, the second verb switches its vowel: hables, coma, venga. Quiero ir, I want to go; quiero que vayas, I want you to go.
* It starts from the yo form: tengo, tenga; digo, diga; hago, haga. Learn five by heart: sea, vaya, esté, haya, sepa.
* The same after espero que, ojalá, te pido que, es importante que.
Quiero que vengas conmigo.;I want you to come with me.
Espero que estés bien.;I hope you're well.
¡Ojalá no llueva!;I hope it doesn't rain!
Es importante que duermas ocho horas.;It's important that you sleep eight hours.
Mi mamá quiere que sea abogada.;My mom wants me to be a lawyer.
Te pido que tengas paciencia.;I'm asking you to be patient.
= g-feel | Glad that, sorry that, I don't think that | 💗
* A feeling about something also takes the switched form: me alegro de que, siento que, me molesta que, me sorprende que.
* So does what you don't believe: no creo que venga. But creo que viene.
Me alegro de que estés aquí.;I'm glad you're here.
Siento que no puedas venir.;I'm sorry you can't come.
Me molesta que fumen en la mesa.;It bothers me when people smoke at the table.
No creo que sea verdad.;I don't think it's true.
Es una lástima que se vayan tan pronto.;It's a shame you're leaving so soon.
Me sorprende que no lo sepas.;I'm surprised you don't know.
= g-until | When it happens, so that it happens | ⏳
* Something that hasn't happened yet takes the switched form after cuando, hasta que, en cuanto: cuando llegues, llámame. If it's a habit, the ordinary one: cuando llego, ceno.
* Para que always takes it.
Cuando seas mayor, lo entenderás.;When you're older, you'll understand.
Te espero hasta que termines.;I'll wait for you until you finish.
Habla más alto para que te oigan.;Speak up so that they can hear you.
En cuanto lo sepa, te aviso.;As soon as I know, I'll let you know.
Cuando voy a Lima, me quedo con mi tía.;When I go to Lima, I stay with my aunt.
= g-dont | Don't do that | ✋
* No + the switched form: no hables, no comas, no vengas, no te vayas.
* Little words go back in front: dímelo, but no me lo digas.
No me digas que lo olvidaste.;Don't tell me you forgot it.
No te preocupes.;Don't worry.
No toque nada, por favor.;Don't touch anything, please.
No salgas sin abrigo.;Don't go out without a coat.
No se lo digas a nadie.;Don't tell anyone.
No vayan por esa calle.;Don't go down that street.
= g-porpara | Por or para | 🔀
* Para looks ahead: who it's for, what it's for, where to, by when. Por looks back or around: why, thanks to whom, through where, in exchange for what.
* Trabajo para mi tío, he's my boss. Trabajo por mi tío, I'm standing in for him.
Este regalo es para ti.;This present is for you.
Lo hice por ti.;I did it because of you.
Pasamos por el parque.;We go through the park.
Lo necesito para el lunes.;I need it by Monday.
Pagué diez pesos por el café.;I paid ten pesos for the coffee.
Salimos para Lima mañana.;We leave for Lima tomorrow.
= g-se | It got lost: se me perdió | 🫢
* Se is how Spanish says that something is done, or happens, without saying who: se vende casa, se habla español.
* For accidents add the person it happened to: se me cayó el vaso, the glass fell and it's hardly my fault.
Se me cayó el teléfono al agua.;I dropped my phone in the water.
Se nos olvidó el pan.;We forgot the bread.
Se vende apartamento con vista al mar.;Apartment with sea view for sale.
¿Se te perdió algo?;Have you lost something?
Aquí se come muy bien.;The food is very good here.
Se le rompieron los lentes.;His glasses broke.
= g-passive | It was built, it was done | 🏗️
* Fue + -ado, -ido, matching the thing: el puente fue construido, la casa fue construida. It belongs to news and history.
* In conversation people turn it round: construyeron el puente, or se construyó en 1910.
El puente fue construido por ingenieros franceses.;The bridge was built by French engineers.
La novela fue escrita en la cárcel.;The novel was written in prison.
Los heridos fueron llevados al hospital.;The injured were taken to the hospital.
La iglesia se construyó en dos años.;The church was built in two years.
Fueron contratados mil empleados.;A thousand employees were hired.
= g-still | Still, about to, start to | ▶️
* Seguir + -ando: sigo trabajando, I'm still working. Llevar + time + -ando: llevo dos horas esperando, I've been waiting for two hours.
* Ponerse a is to start suddenly, estar a punto de to be about to, acabar -ando to end up.
Llevo dos horas esperando.;I've been waiting for two hours.
¿Sigues viviendo en Quito?;Are you still living in Quito?
Acabamos cenando en casa.;We ended up having dinner at home.
Se puso a cantar en la calle.;He started singing in the street.
Sigue lloviendo.;It's still raining.
¿Cuánto tiempo llevas estudiando español?;How long have you been studying Spanish?
= g-spain | How Spain says it | 🇪🇸
* This course speaks Latin American Spanish. In Spain friends are vosotros: vosotros habláis, ¿tenéis hambre?, vuestra casa. You only need to understand it.
* The c before e and i, and the z, sound like th in "think": gracias, "GRAH-thyahs".
* Other words too: coche for carro, móvil for celular, ordenador for computadora, zumo for jugo, piso for apartamento, billete for boleto, vale for okay, gafas for lentes, conducir for manejar.
¿Vosotros sois de Madrid?;Are you from Madrid?
¿Tenéis hambre? Vamos a comer algo.;Are you hungry? Let's get something to eat.
Vale, nos vemos en vuestro piso.;Okay, see you at your apartment.
¿Habéis visto mi móvil?;Have you seen my cell phone?
Os llamo cuando salga del trabajo.;I'll call you when I leave work.
= g-vos | You, in Argentina: vos | 🧉
* In Argentina, Uruguay, Paraguay and much of Central America, tú is vos: vos sos, vos tenés, vos querés. The strong part moves to the end.
* Commands lose their -r: vení, mirá, decime. Nobody expects you to use it, but you'll hear it.
¿Vos sos de acá?;Are you from here?
¿Querés tomar un café?;Do you want to have a coffee?
Vení, sentate con nosotros.;Come and sit with us.
¿Qué hacés, che?;What's up, man?
Decime la verdad.;Tell me the truth.
= g-if2 | If I had, I would | 🌉
* For what isn't so: si + tuviera, fuera, pudiera, and then the "would" form. Si tuviera tiempo, viajaría más.
* The form comes from ellos in the past: tuvieron, tuviera; fueron, fuera; hablaron, hablara.
* Never "si tendría": that mistake is heard in some places and corrected in all.
Si tuviera tiempo, viajaría más.;If I had time, I'd travel more.
Si fuera tú, no iría.;If I were you, I wouldn't go.
¿Qué harías si ganaras un millón?;What would you do if you won a million?
Si pudiera, cambiaría de trabajo.;If I could, I'd change jobs.
Si no lloviera tanto, saldríamos.;If it didn't rain so much, we'd go out.
Habla como si fuera mi jefe.;He talks as if he were my boss.
= g-if3 | If I had known | ⌛
* For what can't be changed any more: si + hubiera + -ado, -ido, and then habría or hubiera again.
* Hubiera sido mejor is "it would have been better"; ojalá lo hubiera sabido, I wish I'd known.
Si lo hubiera sabido, no habría venido.;If I had known, I wouldn't have come.
Si hubieras llamado, te habríamos esperado.;If you had called, we would have waited for you.
Ojalá hubiera estudiado más.;I wish I had studied more.
Habría sido un error.;It would have been a mistake.
De haberlo sabido, te lo habría dicho.;Had I known, I would have told you.
= g-wanted | I wanted you to… | 🎈
* When the first verb is in the past, the second one goes with it: quiero que vengas; quería que vinieras.
* The same after me pidió que, me gustaría que, no creía que, para que.
Quería que vinieras a la fiesta.;I wanted you to come to the party.
Me pidió que no dijera nada.;He asked me not to say anything.
Me gustaría que fueras más puntual.;I'd like you to be more punctual.
No creía que fuera tan difícil.;I didn't think it would be so hard.
Mis padres no permitían que saliera de noche.;My parents didn't allow me to go out at night.
Cerré la puerta para que no entrara el gato.;I closed the door so the cat wouldn't come in.
= g-told | What people said | 🗨️
* Moving someone's words into the past moves every verb a step back: "Tengo hambre", dijo que tenía hambre. "Voy a ir", dijo que iba a ir. "Comí", dijo que había comido.
* An order becomes que + the past switched form: "¡Ven!", me dijo que viniera.
* Yes-no questions take si: me preguntó si era verdad.
Dijo que estaba cansada.;She said she was tired.
Me preguntó si quería bailar.;He asked me if I wanted to dance.
Me dijeron que esperara afuera.;They told me to wait outside.
Prometió que lo haría.;He promised he would do it.
Le pregunté cuándo había llegado.;I asked her when she had arrived.
= g-although | Even if, no matter what | 🌦️
* Aunque + ordinary form states a fact: aunque llueve, salgo. Aunque + switched form shrugs: aunque llueva, salgo, even if it rains.
* The pairs pase lo que pase, sea como sea and cueste lo que cueste are the same shrug, ready made.
Aunque llueva, iremos.;Even if it rains, we'll go.
Aunque llovió, fuimos.;Although it rained, we went.
Pase lo que pase, te apoyo.;Whatever happens, I support you.
Lo haré, cueste lo que cueste.;I'll do it, whatever it takes.
Aunque no me creas, es verdad.;Even if you don't believe me, it's true.
= g-someone | Someone who speaks Spanish | 🔎
* If you know the person exists: conozco a alguien que habla ruso. If you're only looking, or there's nobody: busco a alguien que hable ruso, no hay nadie que hable ruso.
* With prepositions the article comes along: la casa en la que nací, el amigo con el que viajé.
Busco a alguien que hable japonés.;I'm looking for someone who speaks Japanese.
No hay nadie que me entienda.;There's nobody who understands me.
La casa en la que nací ya no existe.;The house I was born in no longer exists.
Los amigos con los que viajé son de Chile.;The friends I traveled with are from Chile.
Quiero un trabajo que me deje tiempo.;I want a job that leaves me time.
La mujer cuyo perro ladra es mi vecina.;The woman whose dog barks is my neighbor.
= g-become | Turning red, going crazy, becoming a doctor | 🦋
* English has become; Spanish chooses. Ponerse, for a moment: se puso rojo. Volverse, a deep change: se volvió loco. Hacerse, by choice or work: se hizo médica. Quedarse, what's left after: se quedó solo.
Se puso rojo cuando la vio.;He turned red when he saw her.
Mi tío se volvió muy religioso.;My uncle became very religious.
Se hizo rica vendiendo zapatos.;She got rich selling shoes.
Se quedó sordo de un oído.;He went deaf in one ear.
No te pongas nerviosa.;Don't get nervous.
Se hicieron amigos en el ejército.;They became friends in the army.
= g-by-then | It will have ended by then | 🏁
* Habré, habrás, habrá + -ado, -ido: para el lunes habré terminado, by Monday I'll have finished.
* It also guesses about the past: habrá perdido el tren, he must have missed the train.
Para el lunes habré terminado.;By Monday I'll have finished.
Ya se habrán ido.;They must have left already.
No contesta. Se habrá dormido.;She isn't answering. She must have fallen asleep.
En 2050 habrá cambiado todo.;By 2050 everything will have changed.
¿Dónde habré puesto las llaves?;Where can I have put my keys?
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
`), ...g.grammarOf(g.GRAMMAR_A2), ...g.grammarOf(g.GRAMMAR_B));
})(typeof window !== "undefined" ? window : globalThis);
