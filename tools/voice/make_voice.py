# Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Makes the voice clips in audio/es/ and the list of them in js/data/voices.js.

    pip install "sherpa-onnx<1.13" soundfile scipy      ffmpeg and Node must be there too
    MODELS=~/models python3 tools/voice/make_voice.py [--all] [1/2]     only what is missing, or everything again
    1/2 and 2/2 share the work between two processes; run it once more without, to write the lists

MODELS holds these folders, unpacked from github.com/k2-fsa/sherpa-onnx/releases (tts-models and asr-models):
    vits-piper-es_MX-claude-high       f    a woman, Mexican Spanish     Apache 2.0
    kokoro-multi-lang-v1_0             m    a man (em_alex)              Apache 2.0
                                       f2   a woman (ef_dora)
    vits-piper-es_MX-ald-medium        m2   a man, Mexican Spanish       public domain (Unlicense)
    sherpa-onnx-nemo-fast-conformer-transducer-es-1424-int8              the listener, NVIDIA NeMo, CC BY 4.0

Every text is said several times, a little slower or with other punctuation, and a speech recognizer writes down what it hears. The
take it understands best is kept. What it still gets wrong is written to tools/voice/doubtful.csv, for a person to listen to.
"""
import csv, glob, json, os, re, subprocess, sys, unicodedata
from concurrent.futures import ThreadPoolExecutor
import numpy as np, scipy.signal as sg, sherpa_onnx as so

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
M = os.path.expanduser(os.environ.get("MODELS", "~/models")) + "/"
RATE = 24000


def piper(name):
    d = M + name + "/"
    t = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(num_threads=1, vits=so.OfflineTtsVitsModelConfig(model=glob.glob(d + "*.onnx")[0], tokens=d + "tokens.txt", data_dir=d + "espeak-ng-data"))))
    return lambda text, speed: t.generate(text, sid=0, speed=speed)


d = M + "kokoro-multi-lang-v1_0/"
_k = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(num_threads=1, kokoro=so.OfflineTtsKokoroModelConfig(model=d + "model.onnx", voices=d + "voices.bin", tokens=d + "tokens.txt", data_dir=d + "espeak-ng-data", lexicon=d + "lexicon-us-en.txt", lang="es-419"))))
VOICE = {"f": piper("vits-piper-es_MX-claude-high"), "m": lambda t, s: _k.generate(t, sid=29, speed=s), "f2": lambda t, s: _k.generate(t, sid=28, speed=s), "m2": piper("vits-piper-es_MX-ald-medium")}
PACE = {"f": .86, "m": .92, "f2": .92, "m2": .92}  # a little slower than the models speak by themselves

a = M + "sherpa-onnx-nemo-fast-conformer-transducer-es-1424-int8/"
_r = so.OfflineRecognizer.from_transducer(encoder=a + "encoder.int8.onnx", decoder=a + "decoder.int8.onnx", joiner=a + "joiner.int8.onnx", tokens=a + "tokens.txt", model_type="nemo_transducer", num_threads=1)


def hear(clips):
    ss = []
    for x in clips:
        s = _r.create_stream(); q = np.zeros(int(16000 * .3), np.float32)
        s.accept_waveform(16000, np.concatenate([q, sg.resample_poly(x, 2, 3).astype(np.float32), q])); ss.append(s)
    _r.decode_streams(ss)
    return [s.result.text for s in ss]


ALIKE = [("v", "b"), ("ll", "y"), ("z", "s"), ("ce", "se"), ("ci", "si"), ("cé", "sé"), ("cí", "sí"), ("h", ""), ("ge", "je"), ("gi", "ji"), ("qu", "k"), ("c", "k"), ("x", "s"), (" ", "")]
DIGIT = "cero uno dos tres cuatro cinco seis siete ocho nueve diez".split()


def sound(text):
    """A text as it sounds: what is written differently and said alike becomes the same."""
    t = unicodedata.normalize("NFC", text.lower())
    t = re.sub(r"\b(\d)\b|\b(10)\b", lambda m: DIGIT[int(m[0])], t)
    t = re.sub(r"[^a-záéíóúüñ ]", "", t).replace("ch", "ĉ")
    for x, y in ALIKE:
        t = t.replace(x, y)
    return t


def far(x, y):
    p = list(range(len(y) + 1))
    for i, c in enumerate(x, 1):
        q = [i]
        for j, e in enumerate(y, 1):
            q.append(min(p[j] + 1, q[-1] + 1, p[j - 1] + (c != e)))
        p = q
    return p[-1] / max(1, len(x))


BAND = sg.butter(2, 70, "high", fs=RATE, output="sos")


def clean(r):
    """The sound at 24 kHz, without silence at the ends, at one loudness."""
    x = np.array(r.samples, np.float64)
    if r.sample_rate != RATE:
        x = sg.resample_poly(x, 160, 147)  # 22050 to 24000
    x = sg.sosfiltfilt(BAND, x)
    n = 240
    e = np.sqrt(np.convolve(x * x, np.ones(n) / n, "same")); on = np.where(e > e.max() * .02)[0]
    x = x[max(0, on[0] - int(.03 * RATE)):on[-1] + int(.07 * RATE)]
    f = int(.008 * RATE); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    loud = np.sqrt(np.mean(x[np.abs(x) > np.abs(x).max() * .05] ** 2))
    x = x * (.11 / loud)
    top = np.abs(x).max()
    return (x if top < .95 else np.tanh(x / top * 1.3) / np.tanh(1.3) * .95).astype(np.float32)


def takes(text, voice):
    p, short = PACE[voice], len(text.split()) < 3
    bare = text.strip()
    forms = [(bare, p), (bare + ".", p)] if re.search(r"\w$", bare) else [(bare, p)]
    out = [(t, s) for t, s in forms]
    more = [(forms[-1][0], p * .9), (forms[-1][0], p * 1.1)] + ([(f"¡{bare.strip('.')}!", p), (forms[-1][0], p * .8), (f"{bare.capitalize()}.", p * .85), (f"«{bare}»", p * .95)] if short else [(forms[-1][0], p * .82)])
    return out, more


def best(text, voice):
    want, done = sound(text), []
    for group in takes(text, voice):
        clips = [clean(VOICE[voice](t, s)) for t, s in group]
        for x, said in zip(clips, hear(clips)):
            done.append((far(want, sound(said)), len(done), x, said))
        if min(done)[0] == 0:
            break
    return min(done, key=lambda z: z[:2])


def save(path, x):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "48k", "-write_xing", "0", path], input=x.tobytes(), check=True)


def index():
    out = {}
    for v in sorted(os.listdir(os.path.join(ROOT, "audio/es"))):
        out[v] = "".join(sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, "audio/es", v)) if f.endswith(".mp3")))
    with open(os.path.join(ROOT, "js/data/voices.js"), "w") as f:
        f.write("/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */\n/* Which voice clips exist in audio/es/ (written by tools/voice/make_voice.py). Ten characters a clip. */\n(function (g) {\n  \"use strict\";\n  g.VOICES = " + json.dumps(out) + ";\n})(typeof window !== \"undefined\" ? window : globalThis);\n")


if __name__ == "__main__":
    items = json.loads(subprocess.check_output(["node", os.path.join(ROOT, "tools/voice/list.js")]))
    want = {(v, x["k"]) for x in items for v in x["v"]}
    for old in glob.glob(os.path.join(ROOT, "audio/es/*/*.mp3")):  # clips no text asks for any more
        if (old.split(os.sep)[-2], os.path.basename(old)[:-4]) not in want:
            os.remove(old)
    todo = [(x["t"], v, x["k"]) for x in items for v in x["v"] if "--all" in sys.argv or not os.path.exists(os.path.join(ROOT, f"audio/es/{v}/{x['k']}.mp3"))]
    part = next((x for x in sys.argv if re.fullmatch(r"\d+/\d+", x)), None)
    if part:
        a_, b_ = map(int, part.split("/")); todo = todo[a_ - 1::b_]
    print(len(items), "texts,", len(todo), "clips to make", flush=True)
    log = os.path.join(ROOT, "tools/voice/doubtful" + (part or "").replace("/", "of") + ".csv")
    old = {tuple(r[:2]): r for r in csv.reader(open(log, encoding="utf8"))} if os.path.exists(log) else {}
    right, skipped, others = 0, [], {x["k"]: x["v"] for x in items}
    with ThreadPoolExecutor(1) as pool:
        for i, (t, v, k) in enumerate(todo):
            d_, n_, x, said = best(t, v)
            if d_ >= .3 and v in ("f", "f2"):  # the other woman may say it more clearly
                other = best(t, "f2" if v == "f" else "f")
                if other[0] < d_:
                    d_, n_, x, said = other
            if d_ >= .3 and len(others[k]) > 2 and v != "f":  # better three clear voices than four with a doubtful one
                skipped.append(f"{v}/{k}")
                continue
            pool.submit(save, os.path.join(ROOT, f"audio/es/{v}/{k}.mp3"), x)
            right += d_ == 0
            old.pop((f"{v}/{k}", t), None)
            if d_ > .12:
                old[(f"{v}/{k}", t)] = [f"{v}/{k}", t, said, f"{d_:.2f}"]
            if i % 100 == 99:
                print(i + 1, "done,", right, "heard exactly", flush=True)
    keep = {f"{v}/{k}" for v, k in want}
    with open(log, "w", encoding="utf8", newline="") as f:
        w = csv.writer(f); w.writerows(sorted((r for r in old.values() if r[0] in keep), key=lambda r: -float(r[3])))
    if skipped:
        with open(os.path.join(ROOT, "tools/voice/skip.txt"), "a") as f:
            f.write("\n".join(skipped) + "\n")
    if not part:
        index()
    print("heard exactly:", right, "of", len(todo), " doubtful:", sum(r[0] in keep for r in old.values()))
