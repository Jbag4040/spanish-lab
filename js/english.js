/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* What is true of English and of no other language: the forms of verbs, nouns and adjectives, numbers, which dictionary word a word in a
 * sentence is a form of, and how a word sounds to somebody who reads Spanish. Pure functions; tests/englishtest.js runs them.
 * One variety throughout: everyday American English.
 * The English words are made from the same list as the Spanish ones (js/data/themes*.js): each meaning there becomes a word here, once,
 * with every Spanish word it stands for. What can't be made that way is written in js/data/words-en.js. */
(function (g) {
  "use strict";
  const V = "aeiou";
  /* ── forms ── */
  const IRR = {}; /* base: past participle [third person] [-ing] */
  `be was,were been;have had had;do did done;go went gone;say said said;make made made;get got gotten,got;know knew known;take took taken;see saw seen;come came come;think thought thought;give gave given;find found found;tell told told;become became become;leave left left;feel felt felt;put put put;bring brought brought;begin began begun;keep kept kept;hold held held;write wrote written;stand stood stood;hear heard heard;let let let;mean meant meant;set set set;meet met met;run ran run;pay paid paid;sit sat sat;speak spoke spoken;lie lied lied;lead led led;read read read;grow grew grown;lose lost lost;fall fell fallen;send sent sent;build built built;understand understood understood;draw drew drawn;break broke broken;spend spent spent;cut cut cut;rise rose risen;drive drove driven;buy bought bought;wear wore worn;choose chose chosen;eat ate eaten;drink drank drunk;sleep slept slept;sing sang sung;swim swam swum;fly flew flown;throw threw thrown;catch caught caught;teach taught taught;sell sold sold;win won won;wake woke woken;forget forgot forgotten;forgive forgave forgiven;hide hid hidden;steal stole stolen;shake shook shaken;blow blew blown;bite bit bitten;hit hit hit;hurt hurt hurt;cost cost cost;shut shut shut;quit quit quit;bend bent bent;lend lent lent;dig dug dug;stick stuck stuck;swear swore sworn;tear tore torn;freeze froze frozen;sweep swept swept;bear bore born;arise arose arisen;shine shone shone;ring rang rung;sink sank sunk;light lit lit;fight fought fought;seek sought sought;feed fed fed;lay laid laid;hang hung hung;shoot shot shot;spread spread spread;split split split;sew sewed sewn;show showed shown;flee fled fled;forbid forbade forbidden;overcome overcame overcome;withdraw withdrew withdrawn;sweat sweat sweat;bet bet bet;burst burst burst;deal dealt dealt;ride rode ridden;weep wept wept;wind wound wound;beat beat beaten;creep crept crept;strike struck struck;wet wet wet;upset upset upset;undo undid undone;rebuild rebuilt rebuilt;mislead misled misled;misunderstand misunderstood misunderstood`.split(";").forEach((l) => { const [b, p, d] = l.split(" "); IRR[b] = [p.split(","), d.split(",")]; });
  const DOUBLE = new Set("begin forget forbid prefer occur refer admit control regret permit commit equip upset withdraw".split(" "));
  const doubles = (w) => DOUBLE.has(w) || (/^[^aeiou]*(?:qu)?[aeiou][^aeiouwxy]$/.test(w) && w.length > 2);
  const sForm = (w) => (w === "be" ? "is" : w === "have" ? "has" : w === "do" ? "does" : w === "go" ? "goes" : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + "ies" : /(s|x|z|ch|sh|o)$/.test(w) ? w + "es" : w + "s");
  const ing = (w) => (w === "be" ? "being" : /ie$/.test(w) ? w.slice(0, -2) + "ying" : /[^eoy]e$/.test(w) ? w.slice(0, -1) + "ing" : doubles(w) ? w + w.slice(-1) + "ing" : w + "ing");
  const ed = (w) => (/e$/.test(w) ? w + "d" : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + "ied" : doubles(w) ? w + w.slice(-1) + "ed" : w + "ed");
  /** What a verb can look like: goes, going, went, gone. */
  const verb = (w) => { const x = IRR[w]; return [...new Set([sForm(w), ing(w), ...(x ? [...x[0], ...x[1]] : [ed(w)])])]; };
  const MANY = { man: "men", woman: "women", child: "children", foot: "feet", tooth: "teeth", person: "people", mouse: "mice", goose: "geese", leaf: "leaves", loaf: "loaves", knife: "knives", life: "lives", wife: "wives", half: "halves", shelf: "shelves", wolf: "wolves", thief: "thieves", scarf: "scarves", self: "selves", potato: "potatoes", tomato: "tomatoes", mango: "mangoes", hero: "heroes", echo: "echoes", mosquito: "mosquitoes", volcano: "volcanoes", fish: "fish", sheep: "sheep", crisis: "crises", diagnosis: "diagnoses", series: "series", species: "species" };
  const plural = (w) => { const last = w.split(" ").pop(), m = Object.keys(MANY).find((k) => last === k || (/man$|child/.test(k) && last.endsWith(k) && last !== "human")); if (m) return w.slice(0, w.length - m.length) + MANY[m]; return /[^aeiou]y$/.test(w) ? w.slice(0, -1) + "ies" : /(s|x|z|ch|sh)$/.test(w) ? w + "es" : w + "s"; };
  const MORE = { good: ["better", "best"], bad: ["worse", "worst"], far: ["farther", "farthest", "further"], little: ["less", "least"] };
  const beatsIn = (w) => (w.replace(/e$/, "").match(/[aeiouy]+/g) || []).length;
  const adjective = (w) => {
    const ly = /[^aeiou]y$/.test(w) ? w.slice(0, -1) + "ily" : /[^aeiou]le$/.test(w) ? w.slice(0, -1) + "y" : /ic$/.test(w) ? w + "ally" : w + "ly";
    if (MORE[w]) return [...MORE[w]];
    if (beatsIn(w) > 2 || (beatsIn(w) === 2 && !/(y|ow|le)$/.test(w))) return [ly];
    const s = /[^aeiou]y$/.test(w) ? w.slice(0, -1) + "i" : /e$/.test(w) ? w.slice(0, -1) : doubles(w) ? w + w.slice(-1) : w;
    return [s + "er", s + "est", ly];
  };

  /* ── numbers ── */
  const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "), TENS = "  twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
  /** A number up to a million, as it is said. */
  function number(n) {
    if (n < 20) return ONES[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
    const [unit, name] = n < 1000 ? [100, "hundred"] : n < 1e6 ? [1000, "thousand"] : [1e6, "million"];
    return `${number(Math.floor(n / unit))} ${name}${n % unit ? " " + number(n % unit) : ""}`;
  }

  /* ── the dictionary ── */
  const WORDS = new Map(), TOPICS = {}, FORMS = new Map(), NAMES = new Set(), GLOSS = new Map();
  const speak = (s) => s.replace(/\(.*?\)/g, "").replace(/…/g, "").replace(/!/g, "").replace(/\s+/g, " ").trim();
  const low = (s) => s.toLowerCase().replace(/’/g, "'");
  let longest = 1;
  const card = (w) => (w.art ? w.art + " " : "") + w.es;
  const put = (topic, en, es, from, extra) => {
    const key = low(en), had = WORDS.get(key);
    if (had) { if (es && !had.es.includes(es)) had.es.push(es); if (from) had.from.push(from); return had; }
    const w = Object.assign({ key, word: en, es: es ? [es] : [], from: from ? [from] : [], topic, fn: false, forms: [] }, extra);
    WORDS.set(key, w); (TOPICS[topic] = TOPICS[topic] || []).push(w);
    return w;
  };
  /** Makes the English dictionary. o: { core: the little words, line by line "english ; español ; fn", put: { Spanish key: English instead of
   * what the Spanish list says, "a / b" or "" for none }, only: { english: Spanish shown on its card }, forms: { english: "more, forms" } } */
  function build(o) {
    const S = g.Spanish, skip = new Set(o.skip.split("|").map((x) => x.trim()));
    for (const l of o.core.trim().split("\n")) { const part = l.split(";").map((x) => x.trim()), en = part[0], kind = /^fn\b/.test(part[part.length - 1]) || /^\+/.test(part[part.length - 1]) ? part.pop() : "", es = part.slice(1).join("; "), more = kind.split("+")[1]; put("core", en, es, null, { fn: /\bfn\b/.test(kind), told: true, forms: more ? more.split(",").map((x) => x.trim()) : [] }); }
    for (const topic in S.TOPICS) {
      TOPICS[topic] = TOPICS[topic] || [];
      for (const w of S.TOPICS[topic]) {
        const text = w.key in o.put ? o.put[w.key] : w.en;
        for (const part of text ? text.split(" / ") : []) {
          const en = speak(part); if (!en || skip.has(low(en))) continue;
          const x = put(topic, en, null, w);
          if (!x.told) { const c = card(w); if (!x.es.includes(c)) x.es.push(c); }
        }
      }
    }
    for (const [en, es] of Object.entries(o.only)) { const w = WORDS.get(low(en)); if (!w) throw new Error("no such English word: " + en); w.es = [es]; }
    for (const l of o.extra.trim().split("\n").filter(Boolean)) { const part = l.split(";").map((x) => x.trim()), kind = /^[vna]( [vna])*$/.test(part[part.length - 1]) ? part.pop() : "", [topic, en, ...es] = part, w = put(topic, en, es.filter(Boolean).join("; "), null, { kind }); if (!w.kind) w.kind = kind; }
    for (const l of o.move.split("|")) {
      const [, en, to] = l.trim().match(/^(.+) (\S+)$/), w = WORDS.get(low(en)); if (!w || !TOPICS[to]) continue;
      TOPICS[w.topic] = TOPICS[w.topic].filter((x) => x !== w); w.topic = to; TOPICS[to].push(w);
    }
    for (const l of o.gloss.trim().split("\n").filter(Boolean)) { const [en, es] = l.split(";").map((x) => x.trim()); if (!WORDS.has(low(en))) GLOSS.set(low(en), es); }
    for (const w of WORDS.values()) w.en = w.from.length ? w.from[0].en : w.word; /* pictures go by the English of the shared list (g.PICS) */
    index(o.forms);
    return WORDS;
  }
  const form = (f, key) => { const k = low(f); if (!FORMS.has(k)) FORMS.set(k, key); longest = Math.max(longest, k.split(" ").length); };
  const ACT = /^\S+(ar|er|ir|ír)(se)?( |$)/, NOT_ACT = new Set(["solar", "cualquier", "ayer"]);
  /** A verb of several words changes its first one: get up, got up. */
  const verbs = (w) => { const [a, ...rest] = w.split(" "); return verb(a).map((f) => [f, ...rest].join(" ")); };
  function index(more) {
    FORMS.clear(); longest = 1;
    for (const w of WORDS.values()) { FORMS.set(w.key, w.key); if (/\.$/.test(w.key)) FORMS.set(w.key.slice(0, -1), w.key); longest = Math.max(longest, w.key.split(" ").length); }
    for (const w of WORDS.values()) for (const f of w.forms) form(f, w.key);
    for (const [k, list] of Object.entries(more)) { if (!WORDS.has(low(k))) throw new Error("no such English word: " + k); for (const f of list.split(",")) form(f.trim(), low(k)); }
    for (const w of WORDS.values()) {
      const kinds = w.from, is = (x) => (w.kind || "").includes(x);
      if (/^(be|get|have|do|make|go|take|put|come|give|turn|look|run|sit|stand|wake|write|throw|pick|work|break|keep|catch|carry|check|sign|find|hang|find|set|try|fall|change|start|point|dream|miss) /.test(w.key) || kinds.some((x) => x.verb || (!x.art && ACT.test(x.es) && !NOT_ACT.has(x.es))) || is("v")) for (const f of verbs(w.key)) form(f, w.key);
      if (kinds.some((x) => x.art) || is("n")) form(plural(w.key), w.key);
      if (/^[a-z]+$/.test(w.key) && (kinds.some((x) => x.forms && x.forms.length && !x.art && !x.verb) || is("a"))) for (const f of adjective(w.key)) form(f, w.key);
    }
  }

  const RUN = /[A-Za-zñáéíóúü]+(?:['’][A-Za-z]+)*(?:-[A-Za-zñáéíóúü]+)*/g;
  const keyOf = (raw) => {
    const k = low(raw); if (FORMS.has(k)) return FORMS.get(k);
    const own = k.replace(/(s)'$|'s$/, "$1"); if (own !== k && FORMS.has(own)) return FORMS.get(own);
    return null;
  };
  /** A text in pieces: { t, k, known } for a word, k being the dictionary word it is a form of, and { t, sep: true } between words. */
  function split(t) {
    const text = String(t), out = [], runs = [];
    for (const m of text.matchAll(RUN)) { if (m[0].includes("-") && !keyOf(m[0])) { let at = m.index; for (const p of m[0].split("-")) { runs.push({ t: p, at }); at += p.length + 1; } } else runs.push({ t: m[0], at: m.index }); }
    let end = 0;
    for (let i = 0; i < runs.length;) {
      let n = Math.min(longest, runs.length - i), key = null;
      for (; n > 0; n--) {
        const last = runs[i + n - 1], raw = text.slice(runs[i].at, last.at + last.t.length);
        if (n > 1 && /[^\p{L}' ’-]/u.test(raw)) continue;
        key = keyOf(raw); if (key || n === 1) break;
      }
      const last = runs[i + n - 1], from = runs[i].at, to = last.at + last.t.length;
      if (from > end) out.push({ t: text.slice(end, from), sep: true });
      const shown = text.slice(from, to);
      out.push({ t: shown, k: key || low(shown).replace(/'s$/, ""), known: !!key }); end = to; i += n;
    }
    if (end < text.length) out.push({ t: text.slice(end), sep: true });
    return out;
  }
  const wordsOf = (t) => [...new Set(split(t).filter((x) => x.known).map((x) => x.k))];
  const isName = (x) => NAMES.has(x.t) || NAMES.has(x.t.replace(/['’]s$/, ""));
  /** The meaning of a word that isn't taught: from the short list, also when it is a form of a word there. */
  const roots = new Map();
  function gloss(k) {
    if (GLOSS.has(k)) return GLOSS.get(k);
    if (!roots.size) for (const w of GLOSS.keys()) if (/^[a-z]+$/.test(w)) for (const f of [...verb(w), plural(w), ...adjective(w)]) if (!roots.has(f)) roots.set(f, w);
    return roots.has(k) ? GLOSS.get(roots.get(k)) : null;
  }
  /** Words of a sentence with no meaning anywhere and that are not names: the tests want none. */
  const strangers = (t) => split(t).filter((x) => !x.sep && !x.known && !gloss(x.k) && !isName(x)).map((x) => x.t);

  /* ── how it sounds, for eyes that read Spanish ── */
  const say = (w) => (g.SAY_EN || {})[low(w).replace(/[^a-zñéáíóú'-]/g, "")] || null;
  /** "get up" → "guet ap": every word on its own; a strong syllable is in capitals. */
  const sounds = (t) => { const out = String(t).split(/[\s-]+/).map((w) => w.replace(/^[^A-Za-z]+|[^A-Za-z']+$/g, "")).filter(Boolean).map((w) => say(w) || say(w.replace(/['’]s$/, ""))); return out.every(Boolean) ? out.join(" ") : out.filter(Boolean).join(" "); };
  /** "010" for tomorrow: 1 is the strong one. null for a word of one syllable or for several words. */
  function beats(w) {
    const s = /^[a-z]+$/i.test(w) && say(w); if (!s) return null;
    const parts = s.split("-"); return parts.length < 2 || parts.length > 5 ? null : parts.map((p) => (p === p.toUpperCase() ? "1" : "0")).join("");
  }

  g.English = { verb, plural, adjective, number, build, split, wordsOf, strangers, gloss, isName, sounds, beats, names: (s) => s.split(" ").forEach((n) => NAMES.add(n)), WORDS, TOPICS, FORMS, NAMES, GLOSS };
})(typeof window !== "undefined" ? window : globalThis);
