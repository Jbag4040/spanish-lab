# Spanish Lab

**Learn Spanish from zero, in English. Aprende inglés desde cero, en español.** Spanish Lab is a free website that also installs as an app on a phone or computer and
works without a connection once it has been saved. It is made for people who start with nothing and have five or ten minutes a day.

One button starts the day. The app brings back the words you are about to forget, teaches one short lesson, and then has you
listen, speak, talk or read by turns. What it teaches is what people say every day in Latin America and in the United States.

It holds two courses. The first screen asks which one, and from then on the whole program speaks the learner's own language. Both
share their themes, conversations and stories; the grammar, the sounds, the notes and the exams are written for each side apart.

Spanish Lab is the first program made from the [Thai Lab](https://github.com/Jbag4040/thai-lab) template: the same engine and the
same way of teaching, and two courses that share their sentences, with a new language, new pictures, new voices and a new look.

![The first page on a computer: today's session, the week, and how well each word is remembered](docs/screenshots/today.png)

| A new word | A conversation to act out | How a sound is made | Letters, by hand |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/word.png" width="200" alt="The word la guitarra with its strong syllable, how it sounds, and a note"> | <img src="docs/screenshots/conversation.png" width="200" alt="A conversation about food between a woman and a man, with a note on me gusta"> | <img src="docs/screenshots/sound.png" width="200" alt="A mouth from the side with the tongue in place for one sound"> | <img src="docs/screenshots/write.png" width="200" alt="The letter ñ with numbered arrows, to be written with a finger"> |

## What is in it

| | Spanish, in English | Inglés, en español |
|---|---|---|
| **Levels** | A1, A2, B1, B2 | A1, A2, B1, B2 |
| **Themes** | 80, in the template's order | the same 80 |
| **Words** | 2,195; 99 in 100 come back in at least three different sentences | 2,275; 96 in 100 |
| **Sentences** | about 4,600 | about 5,300 |
| **Conversations** | 160, each with a role to take | the same, with the questions in Spanish |
| **Grammar** | 47 short lessons, with notes where English speakers go wrong | 57, each starting from what a Spanish speaker is likely to get wrong |
| **Sounds** | Ten reading lessons, the r, the accents, 14 mouth positions | 13 reading lessons, *ship* and *sheep*, th, b and v, word endings, 19 mouth positions |
| **How a word sounds** | For eyes that read English: *guitarra*, ghee-TAH-rrah | For eyes that read Spanish: *water*, WOO-der |
| **Exams** | A practice exam at each level in the shape of DELE, each after its own training | In the shape of LanguageCert (A1, A2) and Cambridge (B1, B2) |
| **Reading** | 22 stories and 26 episodes of one long one | the same |
| **Writing by hand** | On the screen, 19 kinds of sheets to print, a workbook of 92 pages | the same, without the workbook |
| **Culture** | 80 notes on Latin America and Spain | 80 notes on English and life in the United States |
| **Voices** | 7,981 recordings in four voices, about 98 MB | 8,955 recordings in four voices, about 95 MB |
| **AI tutor** | Written and tested, switched off: [it needs a server](docs/ai-tutor.md) | the same |

### Does it cover the levels?

Measured, not guessed; `node tests/covertest.js 1` prints it again.

| | A1 | A2 | B1 | B2 |
|---|:---:|:---:|:---:|:---:|
| Spanish: words taught by the end of the level | 753 | 1,203 | 1,941 | 2,195 |
| Spanish: words of the practice exam that are taught before it | 98% | 98% | 97% | 98% |
| English: words taught by the end of the level | 946 | 1,419 | 2,062 | 2,275 |
| English: words of the practice exam that are taught before it | 98% | 98% | 98% | 97% |
| Kinds of task in the exam that are trained before it, both courses | all | all | all | all |

The practice exams were written for this course from the published exam guides, so this shows that the course teaches what they ask for. It is not proof
that a learner passes the real exam: nobody has tried that yet. For B2 in particular the course gives the grammar and the kinds of task, but
fewer words than people at that level usually know. Whoever wants to pass B2 should also read and listen to a lot outside it.

- **Strong syllables you can see.** Every word shows its beats, a big circle for the strong one, and how it sounds to someone who
  reads English: *guitarra*, ghee-TAH-rrah. Both are worked out from the spelling (`js/spanish.js`).
- **Nouns come with their article**, *la casa*, and verbs with their forms. The app knows that *rojas* is *rojo* and *me levanto* is
  *levantarse*, so any word in any story can be tapped.
- **Reading aloud in ten lessons**: five clean vowels, the silent h, ñ and ll, j and g, one r or two, where the strong part goes.
- **A sound gym** with pairs that change the word: *pero* and *perro*, *papa* and *papá*, in four voices.
- **"The blue key"**, one story in 26 episodes: Clara finds a key that opens nothing, and looks for its door with her neighbor and his cat.
- **24 scenes from across the Spanish-speaking world**, drawn in code and printed in two inks, tile blue and marigold, in four lights of the evening.
  Whoever wants company can choose an animal under Me; at first there is none.
- Everything the engine brings: a memory schedule for every word (FSRS), a hint and a second try, conversations with a role to take,
  hands-free listening, a voice studio, a phrasebook, a check-up at 0, 30 and 90 days, a level checkpoint and a certificate.

## What nobody has checked yet

- **No native speaker has reviewed either course.** The Spanish was written by an AI model (Claude) and checked by rules: every word is in the
  dictionary, is taught before it is used, and belongs to one variety. That finds errors, not awkward sentences. Start with the first
  three themes in `js/data/themes1.js`; what is corrected there will not be repeated in later ones. For the English course, the Spanish of the lessons is in `js/i18n-es.js`,
  `js/data/es-side.js`, `js/data/grammar-en.js` and `js/data/sounds-en.js`.
- **The voices are made by computer**: three open models, four voices. A Spanish speech recognizer listened to every recording: about 97% came back as written or nearly so. The other 216, mostly single
  syllables and very short words, are listed in `tools/voice/doubtful.csv` and are the first to check by ear. In the English course 77 of 8,955 are doubtful (`tools/voice/doubtful-en.txt`). The app has a page for marking clips by ear (`#/check`).
- **How much people learn with it has not been measured**, and it has not been tried on real phones.

## Working on it

    npm start        the program at http://localhost:8080
    npm test         all tests; the last one opens every page in Chrome or Edge
    node tools/check-pack.js      what each course has and what it lacks

No framework, no build step, no packages. A push to `main` runs the tests and publishes to GitHub Pages
(`.github/workflows/pages.yml`); in the repository's settings, Pages must be set to *GitHub Actions* once.

| Where | What |
|---|---|
| `js/lang/es.js` | The language pack: everything the engine asks about Spanish, and the order of the lessons |
| `js/spanish.js` | Syllables, stress, sounds, verb forms, numbers, and finding a word from any of its forms |
| `js/lang/en.js`, `js/english.js`, `js/i18n-es.js` | The same for the English course, and the whole interface in Spanish |
| `js/data/` | The courses: words, themes, grammar, stories, sounds. Files with `en` in their name belong to the English one |
| `js/scenes.js`, `js/guide.js`, `css/` | Pictures, guides, look |
| `tools/voice/` | Makes the recordings, and has a speech recognizer listen to them |
| `tools/letters/` | Puts the workbook together |
| `worker/` | The server of the AI tutor. [How to switch it on](docs/ai-tutor.md) |
| Everything else in `js/` | The engine, shared with Thai Lab. [What was changed in it](docs/engine-changes.md) |

Created by Jonathan Philip Mayo. The research behind the method is listed in
[Thai Lab's README](https://github.com/Jbag4040/thai-lab#the-research-behind-it).
