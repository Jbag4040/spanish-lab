# Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Makes the American English clips in audio/en/ from the texts listed by list-en.js.

    pip install sherpa-onnx onnxruntime numpy scipy cmudict      (and ffmpeg)
    python tools/voice/make_voice_en.py MODEL_DIR [WHISPER_DIR] [--shard 0/2] [--all]
    python tools/voice/make_voice_en.py MODEL_DIR WHISPER_DIR --again      # a second round, with more takes, for those in doubtful-en.txt
    python tools/voice/make_voice_en.py MODEL_DIR WHISPER_DIR --check      # listen to every clip again, remake the wrong ones
    python tools/voice/make_voice_en.py --index      # only rewrite js/data/voices-en.js

MODEL_DIR is kokoro-multi-lang-v1_0 (Kokoro-82M, Apache-2.0), from the tts-models release of k2-fsa/sherpa-onnx.
WHISPER_DIR is sherpa-onnx-whisper-base.en from its asr-models release. With it, every clip is listened to, and one
that is not heard as its text is made again in other ways; what is still doubtful is listed in doubtful-en.txt.
The voice skips words it has no pronunciation for, without a word of warning except in its log. The run stops when
it meets one: add it to lexicon-extra.txt in the same sound alphabet as the model's own lexicon.
The same four voices speak in Thai Lab's English course, which this tool comes from. With REUSE=<its folder>, texts that both
courses have are copied from there instead of made again.
"""
import difflib, json, os, re, shutil, subprocess, sys
import numpy as np
import onnxruntime as ort
from clear import clear

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
OUT = os.path.join(ROOT, "audio", "en")
RATE = 24000
YEAR, TENS, ONES = {"19": "nineteen", "20": "twenty"}, "  twenty thirty forty fifty sixty seventy eighty ninety".split(" "), " one two three four five six seven eight nine".split(" ")
TEENS = "ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
VOICES = {"f": 3, "m": 16, "f2": 2, "m2": 18}  # af_heart, am_michael, af_bella, am_puck


def items():
    out = subprocess.run(["node", os.path.join(HERE, "list-en.js")], capture_output=True, check=True).stdout.decode("utf8")
    return [json.loads(l) for l in out.splitlines()]


def index(L):
    have = {v: sorted(x["k"] for x in L if v in x["v"] and os.path.exists(os.path.join(OUT, v, x["k"] + ".mp3"))) for v in VOICES}
    with open(os.path.join(ROOT, "js", "data", "voices-en.js"), "w", encoding="utf8", newline="\n") as f:
        f.write("/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */\n/* Which English clips exist in audio/en/ (written by tools/voice/make_voice_en.py). Ten characters a clip. */\n(function (g) {\n  \"use strict\";\n  g.VOICES_EN = {\n")
        for v in VOICES: f.write(f'    {v}: "{"".join(have[v])}",\n')
        f.write('  };\n})(typeof window !== "undefined" ? window : globalThis);\n')
    print({v: len(k) for v, k in have.items()})


class Kokoro:
    """The voice model, given the sounds of each word from the two word lists. Newer versions of sherpa-onnx leave the lists out for
    English and guess the sounds instead: "the" under its made-up name came out as "cute". Hence this direct way."""
    def __init__(self, d, extra):
        o = ort.SessionOptions(); o.intra_op_num_threads = 1
        self.model = ort.InferenceSession(d + "/model.onnx", o, providers=["CPUExecutionProvider"])
        self.styles = np.fromfile(d + "/voices.bin", np.float32).reshape(-1, 510, 1, 256)
        self.tok = {l.rstrip("\n").rsplit(" ", 1)[0]: int(l.rsplit(" ", 1)[1]) for l in open(d + "/tokens.txt", encoding="utf8")}
        self.words = {}
        for f in (extra, d + "/lexicon-us-en.txt"):  # what stands in ours comes first
            for l in open(f, encoding="utf8"):
                w = l.split()
                if w: self.words.setdefault(w[0], [self.tok[x] for x in w[1:]])

    def ids(self, t):
        out, space = [], self.tok[" "]
        for w in re.findall(r"[^\W\d_]+(?:'[^\W\d_]+)*'?|[.,!?;:]", t.replace("\u2019", "'")):
            if w in ".,!?;:":
                if out: out.pop()
                out += [self.tok[w], space]
            else: out += (self.words.get(w.lower()) or self.words[w]) + [space]
        return out[:-1]

    def say(self, t, voice, speed):
        i = self.ids(t)
        return self.model.run(None, {"tokens": np.array([[0, *i, 0]], np.int64), "style": self.styles[voice][min(len(i), 509)], "speed": np.array([speed], np.float32)})[0].reshape(-1)


def main():
    L = items()
    if "--index" in sys.argv: return index(L)
    import sherpa_onnx, cmudict
    pron = cmudict.dict()
    args = [a for a in sys.argv[1:] if not a.startswith("--") and "/" in a and os.path.isdir(a)]
    shard = (0, 1)
    if "--shard" in sys.argv: shard = tuple(int(x) for x in sys.argv[sys.argv.index("--shard") + 1].split("/"))
    d = args[0]
    tts = Kokoro(d, f"{HERE}/lexicon-extra.txt")
    known = {l.split(" ", 1)[0] for f in (f"{d}/lexicon-us-en.txt", f"{HERE}/lexicon-extra.txt") for l in open(f, encoding="utf8")}
    def spoken(t): return re.sub(r"\b(19|20)(\d\d)\b", lambda m: f"{YEAR[m[1]]} {TEENS[int(m[2]) - 10] if m[2][0] == '1' else (TENS[int(m[2][0])] + ' ' + ONES[int(m[2][1])]).strip()}", re.sub(r"\b[2-9]0\b", lambda m: TENS[int(m[0][0])], re.sub("[\"\u201c\u201d]", "", t))).strip()
    lost = sorted({x["t"] for x in L if re.search(r"[^A-Za-z\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1.,?!:;' \u2019-]", spoken(x["t"]))})
    if lost: sys.exit("Characters the voice would skip: " + " | ".join(lost))
    lost = sorted({w for x in L for w in re.findall(r"[A-Za-z\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1']+", spoken(x["t"]).replace("\u2019", "'")) if w not in known and w.lower() not in known})
    if lost: sys.exit("No pronunciation for: " + ", ".join(lost))
    first = {}
    for f in (f"{d}/lexicon-us-en.txt", f"{HERE}/lexicon-extra.txt"):
        for l in open(f, encoding="utf8"):
            w = l.split(); first.setdefault(w[0], next((x for x in w[1:] if x not in "ˈˌ"), ""))

    def in_context(t):
        """The model's word list has one sound for each word: "a" as in ABC, "the" as thee, "live" as in live music.
        Swap in the everyday ones, under made-up names that begin with q (lexicon-extra.txt)."""
        if re.fullmatch(r"[A-Z](\. .*)?", t): return t  # the alphabet
        t = re.sub(r"\bused to\b", "qused to", re.sub(r"\buse to\b", "quse to", t))
        t = re.sub(r"\bnew use\b", "new quse", t)
        t = re.sub(r"(?<!'s )(?<!is )(?<!very )\bclose\b(?! to| friend)", "qclose", re.sub(r"\blive\b", "qlive", re.sub(r"(?<!our )(?<!their )(?<!of )\blives\b", "qlives", t)))
        t = re.sub(r"\b([Hh]ave you|has|have|had|already|[Ss]he|[Hh]e|You've|glasses and|diaries and) read\b", r"\1 qread", t)
        t = re.sub(r"\bread (?=(a very sad|the whole|your application|the headline|an article|all the books|the last)\b)", "qread ", t)
        # The list has the noun of these where the course has the verb, or the other way round.
        t = re.sub(r"\b([Rr]ecord|[Ss]eparate|[Gg]raduate|[Cc]ontents?|[Ss]uspect|[Aa]ffects?|[Rr]efund|[Tt]ransfer(?:red)?)\b", lambda m: "q" + m[0].lower(), t)
        out = t.split(" ")
        for i, w in enumerate(out[:-1]):
            after = re.sub(r"[^a-z']", "", out[i + 1].lower()); vowel = first.get(after, after[:1]) in "AIOWYæɑɔəɛɜɪʊʌiuᵊɐ"
            w2 = w.lower()
            if w2 in ("a", "an"): out[i] = "q" + w2
            elif w2 == "the" and not vowel: out[i] = "qthe"
            elif w2 == "to": out[i] = "qtoo" if vowel else "qto"
        return " ".join(out)
    if "--context" in sys.argv:  # show how the texts are changed
        for x in L:
            if in_context(spoken(x["t"])) != spoken(x["t"]): print(x["t"], "->", in_context(spoken(x["t"])))
        return
    lost = {}
    for x in L:
        try: tts.ids(in_context(spoken(x["t"])))
        except KeyError as e: lost[str(e)] = x["t"]
    if lost: sys.exit(f"No pronunciation for: {lost}")
    if "--words" in sys.argv: return print("Every word has its sounds")
    ear = None
    if len(args) > 1:
        w = args[1] + "/base.en-"
        ear = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=w + "encoder.int8.onnx", decoder=w + "decoder.int8.onnx", tokens=w + "tokens.txt", num_threads=1)

    quick = None  # a faster listener, asked first: NEMO=<sherpa-onnx-nemo-fast-conformer-transducer-be-de-en-…-int8>, NVIDIA NeMo, CC BY 4.0
    if os.environ.get("NEMO"):
        a = os.environ["NEMO"] + "/"
        quick = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=a + "encoder.int8.onnx", decoder=a + "decoder.int8.onnx", joiner=a + "joiner.int8.onnx", tokens=a + "tokens.txt", model_type="nemo_transducer", num_threads=1)

    def soon(x):
        s = quick.create_stream(); s.accept_waveform(RATE, np.concatenate([np.zeros(RATE // 3, np.float32), x, np.zeros(RATE // 3, np.float32)]))
        quick.decode_stream(s); return s.result.text

    def heard(x):
        s = ear.create_stream(); s.accept_waveform(RATE, np.concatenate([np.zeros(RATE // 3, np.float32), x, np.zeros(RATE // 2, np.float32)]))
        ear.decode_stream(s); return s.result.text

    names = {w.lower() for x in L for w in re.findall(r"(?<=[a-z,] )[A-Z\u00c0-\u00dd][a-z\u00df-\u00ff]+", x["t"])}

    def number(n):
        ones = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
        if n < 20: return ones[n]
        if n < 100: return TENS[n // 10] + (" " + ones[n % 10] if n % 10 else "")
        if n < 1000: return ones[n // 100] + " hundred" + (" " + number(n % 100) if n % 100 else "")
        return number(n // 1000) + " thousand" + (" " + number(n % 1000) if n % 1000 else "") if n < 10 ** 6 else str(n)

    def sounds(t):
        """A text as sounds, so that "their" and "there", "$8" and "eight dollars" count as the same."""
        t = re.sub(r"[\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1]", lambda m: dict(zip("\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1", "aeioun"))[m[0]], t.lower().replace("\u2019", "'").replace("wi-fi", "wifi").replace("dr.", "doctor").replace("mr.", "mister").replace("mrs.", "missus"))
        t = re.sub(r"\$(\d+)", r"\1 dollars", re.sub(r"(?<=\d),(?=\d{3})", "", t))
        t = re.sub(r"\b(\d+)(?:st|nd|rd|th)\b", lambda m: re.sub(r"\w+$", lambda w: {"one": "first", "two": "second", "three": "third", "five": "fifth", "eight": "eighth", "nine": "ninth", "twelve": "twelfth"}.get(w[0], re.sub("y$", "ie", w[0]) + "th"), number(int(m[1]))), t)
        t = re.sub(r"\d+", lambda m: " " + number(int(m[0])) + " ", t).replace("one hundred", "a hundred").replace("one thousand", "a thousand")
        return " ".join(re.sub(r"\d", "", " ".join(pron[w][0])) if w in pron else w for w in re.findall(r"[a-z']+", t))

    def same(h, t):
        if sounds(h) == sounds(t): return True
        a, b = ([w for w in re.findall(r"[^\W_]+(?:'[^\W_]+)*", x.replace("\u2019", "'").lower())] for x in (t, h))
        diff = [o for o in difflib.SequenceMatcher(None, a, b, False).get_opcodes() if o[0] != "equal"]
        return bool(diff) and all(o[0] == "replace" and set(a[o[1]:o[2]]) <= names and o[4] - o[3] <= 2 for o in diff)  # only a name was heard otherwise

    def cut(x, gently=False):
        env = np.convolve(np.abs(x), np.ones(240) / 240, "same"); on = np.where(env > (max(0.0015, env.max() * 0.006) if gently else max(0.004, env.max() * 0.02)))[0]
        if not len(on): return x
        x = x[max(0, on[0] - int((.06 if gently else .03) * RATE)):min(len(x), on[-1] + int(.09 * RATE))].copy()
        n = int(.01 * RATE); x[:n] *= np.linspace(0, 1, n); x[-3 * n:] *= np.linspace(1, 0, 3 * n)
        loud = np.abs(x)[np.abs(x) > 0.02]; r = np.sqrt(np.mean(loud ** 2)) if len(loud) else 1
        x = x * min(0.16 / max(r, 1e-6), 0.95 / max(np.abs(x).max(), 1e-6))
        return np.concatenate([np.zeros(int(.03 * RATE), np.float32), x, np.zeros(int(.05 * RATE), np.float32)]).astype(np.float32)

    want = {(v, x["k"]) for x in L for v in x["v"]}
    for v in VOICES:  # clips no text asks for any more
        for f in (os.listdir(os.path.join(OUT, v)) if os.path.isdir(os.path.join(OUT, v)) else []):
            if f.endswith(".mp3") and (v, f[:-4]) not in want and shard == (0, 1): os.remove(os.path.join(OUT, v, f))
    for v in VOICES: os.makedirs(os.path.join(OUT, v), exist_ok=True)
    jobs = [(x, v) for x in L for v in x["v"]]
    again = "--again" in sys.argv; listed = os.path.join(HERE, "doubtful-en.txt")
    if again: old = {l.split("\t")[0] for l in open(listed, encoding="utf8")}; jobs = [(x, v) for x, v in jobs if f"{v}/{x['k']}" in old]
    jobs = jobs[shard[0]::shard[1]]
    doubt, n, seen, copied, reuse = [], 0, 0, 0, {}
    if os.environ.get("REUSE"):
        code = 'const fs=require("fs"),v={};new Function("window",fs.readFileSync(process.argv[1]+"/js/voicekey.js","utf8")).call(null,v);const K=v.VoiceKey;console.log(JSON.stringify(Object.fromEntries(JSON.parse(fs.readFileSync(0)).map(t=>[t,K.key(t)]))))'
        reuse = json.loads(subprocess.run(["node", "-e", code, os.environ["REUSE"]], input=json.dumps([x["t"] for x in L]).encode(), capture_output=True, check=True).stdout)
    for x, v in jobs:
        path = os.path.join(OUT, v, x["k"] + ".mp3")
        if reuse.get(x["t"]) and not os.path.exists(path) and not re.search(r"\bq(record|separate|graduate|content|suspect|affect|refund|transfer|read)|\bclose\b|of lives", in_context(spoken(x["t"]))):
            old = os.path.join(os.environ["REUSE"], "audio", "en", v, reuse[x["t"]] + ".mp3")
            if os.path.exists(old): shutil.copyfile(old, path); copied += 1
        t, long, say = spoken(x["t"]), len(x["t"].split()) > 2, in_context(spoken(x["t"]))
        if os.path.exists(path) and "--all" not in sys.argv and not again:
            if "--check" not in sys.argv: continue
            old = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-"], capture_output=True, check=True).stdout, "<f4")
            seen += 1
            if seen % 200 == 0: print(seen, "listened to,", n, "made again,", len(doubt), "doubtful", flush=True)
            if same(heard(old), t): continue
        end = "" if t[-1] in ".?!" else "."
        best, got, made = None, [], []
        # Always at normal speed: slower than that, this voice starts single words with an "uh". Sentences are slowed after.
        takes = [(say + end, 1)] if long else [(say + end, 1), (say, 1), (say + "!", 1)]
        if again: takes = [(t, s) for s in (1, .92, 1.08, .97) for t, _ in takes]
        for text, speed in takes:
            y = cut(tts.say(text, VOICES[v], speed), again); made.append(y)
            if quick and same(soon(y), t): best = y; break
        if best is None and ear is not None:  # the slower listener has the last word
            for y in made:
                h = heard(y); got.append(h.strip())
                if same(h, t): best = y; got = None; break
        if best is None: best = made[0]
        if got: doubt.append(f"{v}/{x['k']}\t{t}\t{' | '.join(got)}")
        man = v[0] == "m"
        best = clear(best, "en-" + v, .2 if man else .1, 5 if man else 3)
        best = best * min(1, 0.95 / max(np.abs(best).max(), 1e-6))
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", *(["-af", "atempo=0.93"] if long else []), "-c:a", "libmp3lame", "-b:a", "48k", "-map_metadata", "-1", path], input=best.astype("<f4").tobytes(), check=True)
        n += 1
        if n % 50 == 0: print(n, "of", len(jobs), len(doubt), "doubtful", flush=True)
    with open(os.path.join(HERE, f"doubtful-en-{shard[0]}.txt"), "w", encoding="utf8") as f: f.write("\n".join(doubt))
    print("done", n, "copied", copied, "doubtful", len(doubt), flush=True)


if __name__ == "__main__":
    main()
