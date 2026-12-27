# Spanish Lab

**Learn Spanish from zero, in English.** Spanish Lab is a free website that also installs as an app on a phone or computer and
works without a connection once it has been saved. It is made for people who start with nothing and have five or ten minutes a day.

One button starts the day. The app brings back the words you are about to forget, teaches one short lesson, and then has you
listen, speak, talk or read by turns. What it teaches is what people say every day in Latin America.

Spanish Lab is the first program made from the [Thai Lab](https://github.com/Jbag4040/thai-lab) template: the same engine and the
same way of teaching, with a new language, new pictures, new guides, new voices and a new look.

![The first page on a computer: today's session, the week, and how well each word is remembered](docs/screenshots/today.png)

| A new word | A conversation to act out | How a sound is made | Ten episodes of one story |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/word.png" width="200" alt="The word la guitarra with its strong syllable, how it sounds, and a note"> | <img src="docs/screenshots/conversation.png" width="200" alt="A conversation about food between a woman and a man, with a note on me gusta"> | <img src="docs/screenshots/sound.png" width="200" alt="A mouth from the side with the tongue in place for one sound"> | <img src="docs/screenshots/story.png" width="200" alt="Episode 2 of The blue key"> |

## What is in it

| | |
|---|---|
| **Path** | 821 lessons and 559 short practice lessons in 71 sections, from zero to the end of A2, in the order of the template |
| **Words** | 1,199; 95 in 100 come back in at least three different sentences |
| **Conversations** | 88, each with a role to take |
| **Exams** | A full practice exam for A1 and for A2, in the shape of DELE, the official exam, each after its own training |
| **Reading** | 6 short stories and 10 episodes of one long one |
| **Grammar** | 26 short lessons, plus notes where English speakers go wrong |
| **Culture** | 44 notes |
| **Voices** | 4,282 recordings in four voices, about 45 MB |

### Does it cover A1 and A2?

Measured, not guessed; `node tests/covertest.js 1` prints it again.

| | A1 | A2 |
|---|:---:|:---:|
| Words of the practice exam that are taught before it | 98% | 98% |
| Kinds of task in the exam that are trained before it | all | all |

The practice exams were written for this course from the published exam guides, so this shows that the course teaches what they ask for. It is not proof
that a learner passes the real exam: nobody has tried that yet.

- **Strong syllables you can see.** Every word shows its beats, a big circle for the strong one, and how it sounds to someone who
  reads English: *guitarra*, ghee-TAH-rrah. Both are worked out from the spelling (`js/spanish.js`).
- **Nouns come with their article**, *la casa*, and verbs with their forms. The app knows that *rojas* is *rojo* and *me levanto* is
  *levantarse*, so any word in any story can be tapped.
- **Reading aloud in ten lessons**: five clean vowels, the silent h, ñ and ll, j and g, one r or two, where the strong part goes.
- **A sound gym** with pairs that change the word: *pero* and *perro*, *papa* and *papá*, in four voices.
- **"The blue key"**, one long story: Clara finds a key that opens nothing, and looks for its door with her neighbor and his cat.
- **24 scenes from across the Spanish-speaking world**, drawn in code in four lights, and five guides: Lola the llama, Coco the coquí,
  Lupe the axolotl, Quique the quetzal and Lino the lynx.
- Everything the engine brings: a memory schedule for every word (FSRS), a hint and a second try, conversations with a role to take,
  hands-free listening, a voice studio, a phrasebook, a check-up at 0, 30 and 90 days, a level checkpoint and a certificate.

## What nobody has checked yet

- **No native speaker has reviewed the Spanish.** It was written by an AI model (Claude) and checked by rules: every word is in the
  dictionary, is taught before it is used, and belongs to one variety. That finds errors, not awkward sentences. Start with the first
  three themes in `js/data/themes1.js`; what is corrected there will not be repeated in later ones.
- **The voices are made by computer**: three open models, four voices. A Spanish speech recognizer listened to every recording: about 96% came back as written or nearly so. The other 168, mostly single
  syllables and very short words, are listed in `tools/voice/doubtful.csv` and are the first to check by ear. The app has a page for marking clips by ear (`#/check`).
- **How much people learn with it has not been measured**, and it has not been tried on real phones.
- It ends at A2. The template goes on to B2.

## Not here yet

| Part | Why |
|---|---|
| Levels B1 and B2 | The next 45 themes of the template. `docs/adding-content.md` says how to write one |
| AI tutor | Its worker speaks only Thai and English. With a Spanish worker's address in `js/ai.js` and in the content policy in `index.html`, and `js/aiviews.js` and `js/data/missions.js` from Thai Lab, it comes back |
| Handwriting | Left out on purpose: these are the letters the learner already writes |

## Working on it

    npm start        the program at http://localhost:8080
    npm test         all tests; the last one opens every page in Chrome or Edge
    node tools/check-pack.js      what the Spanish pack has and what it lacks

No framework, no build step, no packages. A push to `main` runs the tests and publishes to GitHub Pages
(`.github/workflows/pages.yml`); in the repository's settings, Pages must be set to *GitHub Actions* once.

| Where | What |
|---|---|
| `js/lang/es.js` | The language pack: everything the engine asks about Spanish, and the order of the lessons |
| `js/spanish.js` | Syllables, stress, sounds, verb forms, numbers, and finding a word from any of its forms |
| `js/data/` | The course: words, themes, grammar, stories, sounds |
| `js/scenes.js`, `js/guide.js`, `css/` | Pictures, guides, look |
| `tools/voice/` | Makes the recordings, and has a speech recognizer listen to them |
| Everything else in `js/` | The engine, shared with Thai Lab. [What was changed in it](docs/engine-changes.md) |

Created by Jonathan Philip Mayo. The research behind the method is listed in
[Thai Lab's README](https://github.com/Jbag4040/thai-lab#the-research-behind-it).
