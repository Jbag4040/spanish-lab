# Adding to the course

## A theme

A theme is one block of text in `js/data/themes*.js`; the top of `themes1.js` explains its parts. For a new one:

1. Write about 22 words, 12 sentences and two conversations of six or seven lines, with a note, a goal and two questions.
2. Name it in `sections` in `js/lang/es.js`, where it belongs in the order.
3. Add four or more sentences under its name in `EXTRA` in `js/data/more.js`, around the words that come up only once.
   `node tests/seriestest.js 1` lists them.
4. `npm test`. It says which word is missing from the dictionary, which is used before it is taught, and what is not Latin American.
5. `python3 tools/voice/make_voice.py` makes only the recordings that are missing, and lists the doubtful ones in `tools/voice/doubtful.csv`.

Words that no theme should hold go into a list like `js/data/again4.js`: the course teaches them just before the first sentence that uses them. Rare
words of a story get only a meaning, in `GLOSS_MORE`.

After a change to the letters or the first themes, `python3 tools/letters/make_workbooks.py` makes the workbook again.

A word with a new picture: run `tools/make-icon-font.py` (its first lines say how), or `tests/scenetest.js` will name the sign that is missing.

## How words are written

    la casa;house;🏠                         a noun, with its article
    rojo;red;🔴;adj                          also finds roja, rojos, rojas
    hablar;speak;🗣️;v                        a regular verb; v:ue, v:ie and v:i when the vowel changes
    ir;go;🚶;v voy vas va vamos van          an irregular one: its five forms
    el hotel;hotel;🏨;+ hoteles              more forms after a plus
    la mañana~morning;morning;🌅;+ la mañana    a second word with the same spelling

## The English course

Both courses share the themes, so a new theme is a new theme in both. What the English side needs besides:

1. `js/data/words-en.js`: only what the shared word list cannot give, such as odd forms, a better meaning, or a word to leave out.
2. `js/data/es-side.js`: the theme's name, goal, note about life in the United States and questions, in Spanish.
3. `js/data/again-en.js`: a sentence that makes no sense the other way round ("I am learning Spanish") gets its English twin here.
4. `node tools/say-en.js FOLDER-OF-THE-CMU-DICTIONARY` spells every new word for Spanish eyes. Run it after any change to an English word.
5. `python3 tools/voice/make_voice_en.py` makes the missing recordings and lists the doubtful ones in `tools/voice/doubtful-en.txt`.
6. `npm test`. `tests/englishtest.js` says which word has no meaning, no spelling or no sentence.

American English throughout: *apartment, elevator, cell phone*, and the contractions people use.

## Rules

- **Write what people say**, in both languages. Translate the situation, not the words.
- **One variety**: Latin American Spanish. *Tú* among friends and family, *usted* with strangers. *Carro, jugo, celular, computadora, boleto.* Words
  of Spain appear in notes only; `tests/spanishtest.js` holds the list.
- **Names are forever** once people use the course: progress is stored by a word's key and a sentence's place in its list. Reword freely, add
  at the end, take nothing out. Then run `node tests/keeptest.js --save`, and the test will hold you to it.
- **A native speaker reads everything** before anyone learns from it.
