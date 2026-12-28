# From Thai Lab to a program of its own

Thai Lab's guide says of a program of its own: "Nobody has done this yet, so expect a surprise or two." This is what it took, from
the template as of commit `db31052` (December 26, 2026), so that improvements can be copied in both directions and the next language goes faster.

## Changes worth taking back to the template

| File | Change |
|---|---|
| `js/app.js` | `ONLY`: with a single language the first screen has one button, no choice of language, and the switch disappears |
| `js/app.js`, `ai.js`, `count.js` | `LabAI.on`: without a worker's address the AI tutor and the anonymous counts are not shown at all |
| `js/app.js` | Writing sheets and writing on the screen may be missing as files, not only as data |
| `js/voice.js` | Numbers are put together from clips by the pack's `numberWord` pattern; the device's voices are chosen by the pack's `voices` pattern. Before, both were English |
| `js/voice.js`, `voicekey.js` | Four voices take turns over words and sentences, instead of two |
| `js/quiz.js` | A typed answer that is nearly one of several right ones ("la casa / casa") now gets the hint "very close"; `¿¡«»` are ignored like other marks |
| `js/path.js` | `closeBy: true` in a pack: words such as *but*, *with* and *already* are taught just before the first sentences that use them, not in one long list |
| `js/path.js` | An extra sentence marked `light` is practiced in its lesson but does not join the memory schedule, so that many extra sentences do not make the daily review longer |
| `js/exams.js` | Pass marks by language tested. For Spanish those of DELE: 60%, in two pairs of papers |
| `js/drills.js` | The hands-free drill offers only the sets a language has. Before, it failed without the ladder of syllables or the clusters |
| `js/reader.js` | Only the measuring is left. Splitting a text into words belongs to the pack |
| `tools/check-pack.js` | Interface texts are compared with one set |

## Renamed

Everything the browser stores begins with `spanishlab.`, saved files are `spanishlab-shell` and `spanishlab-audio`, and the shared
account keeps the progress under `labs.spanish`. `tests/fixtest.js` fails if a Thai Lab name comes back. Both programs can stand at
the same address without touching each other.

## Written new

`js/spanish.js` (the counterpart of `thai.js`), `js/lang/es.js`, all of `js/data/`, `js/scenes.js`, `js/guide.js`, `js/voicekey.js`, the look in
`css/styles.css`, icons and launch pictures, `tools/voice/`, and the tests `spanishtest`, `readertest`, `pathtest`, `fixtest`, `scenetest`, `voicetest`.

## Writing by hand and the AI tutor

`hand.js`, `pad.js`, `sheets.js`, `sheetviews.js`, `writeviews.js` and `aiviews.js` are the template's, with the names changed. New are
`js/data/strokes.js` (the template's English letters plus the accents, ñ, ü, ¿ and ¡, whose strokes are worked out from the plain letters),
`js/data/sheets.js`, and the Spanish side of `js/data/missions.js` and `worker/src/worker.js`. `writeviews.js` puts "capital" and "small" before
the letter's name.

## The look

Made for adults, after the first version felt childish. Two inks, tile blue and marigold, on an evening-blue ground.

- `js/scenes.js` prints every drawing in those two inks (`ink`), always in the evening. The pictures of the speaking exams keep their own colors,
  because the learner has to say what is in them.
- Pictures beside words and buttons are line drawings in one color: Noto Emoji, cut down to the signs in use by `tools/make-icon-font.py`. Signs
  whose color is their meaning (a red circle for *rojo*) stay in color. Write new ones without the variation selector U+FE0F.
- The guide is off until somebody picks an animal under Me, Settings. The path is a list. Nothing falls from the sky after a lesson.
- Titles are set in Manuale.
- The icon is the parrot in the straw hat Jon chose on December 28, 2026, in its own full colors: `art/parrot.png`, cut to every size by
  `tools/make-icons.py`. The whole bird where there is room, its head where the icon is small. It is the program's sign, not a sixth guide.

## The second course: English for Spanish speakers

Built as in Thai Lab, where one body of themes, conversations and stories serves both directions.

- `js/english.js` makes the English dictionary from the shared word list: every meaning there becomes one English word with all the Spanish words
  it stands for (*fish*: el pescado, el pez, pescar). `js/data/words-en.js` holds what can't be made that way: the little words, better wording,
  words the English exams need sooner, and short meanings for words that are only explained when tapped. It also knows the forms (*went* is *go*,
  *children* is *child*), so sentences are linked to words as strictly as in the Spanish course.
- `js/data/es-side.js` is what a Spanish speaker reads in the shared parts: titles, goals, questions, and 80 notes on the United States.
- `js/data/again-en.js` has the sentences only this course needs, and turns round the few lines that talk about learning Spanish.
- `js/data/say-en.js` spells how each word sounds for eyes that read Spanish. `tools/say-en.js` makes it from the CMU Pronouncing Dictionary.
- `js/exams.js`: a language may bring exams of its own (`g.EXAM_OWN`), with its own pass marks. Spanish follows DELE; English follows
  LanguageCert and Cambridge, with the texts of Thai Lab's English exams turned to Spanish speakers.
- `js/app.js`: with two packs the first screen offers both, each in the learner's own language. Captions, guides, missions and the AI's texts go by `page`.
- `worker/src/worker.js` knows both courses.

**For the template:** newer versions of sherpa-onnx (1.12.26 and later were tried) ignore the English word lists that `make_voice_en.py` relies on, and
the voice then reads "the" as "cute". Thai Lab's clips are fine, but the next new ones would not be. The tool here talks to the voice model directly.

## Left out

`thai.js` and the drills only a tone language needs.
