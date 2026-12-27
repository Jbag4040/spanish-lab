# Adding to the course

## A theme

A theme is one block of text in `js/data/themes*.js`; the top of `themes1.js` explains its parts. For a new one:

1. Write about 22 words, 12 sentences and two conversations of six or seven lines, with a note, a goal and two questions.
2. Name it in `sections` in `js/lang/es.js`, where it belongs in the order.
3. Add four or more sentences under its name in `EXTRA` in `js/data/more.js`, around the words that come up only once.
   `node tests/seriestest.js 1` lists them.
4. `npm test`. It says which word is missing from the dictionary, which is used before it is taught, and what is not Latin American.
5. `python3 tools/voice/make_voice.py` makes only the recordings that are missing, and lists the doubtful ones in `tools/voice/doubtful.csv`.

For level B1, add the level in `js/data/goals.js` with the title of its last section, and its themes after the A2 exam, in the order of the template's
`js/lang/th.js`.

## How words are written

    la casa;house;🏠                         a noun, with its article
    rojo;red;🔴;adj                          also finds roja, rojos, rojas
    hablar;speak;🗣️;v                        a regular verb; v:ue, v:ie and v:i when the vowel changes
    ir;go;🚶;v voy vas va vamos van          an irregular one: its five forms
    el hotel;hotel;🏨;+ hoteles              more forms after a plus
    la mañana~morning;morning;🌅;+ la mañana    a second word with the same spelling

## Rules

- **Write what people say**, in both languages. Translate the situation, not the words.
- **One variety**: Latin American Spanish. *Tú* among friends and family, *usted* with strangers. *Carro, jugo, celular, computadora, boleto.* Words
  of Spain appear in notes only; `tests/spanishtest.js` holds the list.
- **Names are forever** once people use the course: progress is stored by a word's key and a sentence's place in its list. Reword freely, add
  at the end, take nothing out. Then run `node tests/keeptest.js --save`, and the test will hold you to it.
- **A native speaker reads everything** before anyone learns from it.
