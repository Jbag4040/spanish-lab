# Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Makes fonts/noto-emoji-line.woff2: every picture sign the program uses, as a drawing in one color, and writes the list of them into
css/styles.css. Run it after a new picture is added to a word.
   pip install fonttools brotli; npm pack @fontsource/noto-emoji; python3 tools/make-icon-font.py path/to/noto-emoji-emoji-400-normal.woff2
Signs whose color is the point (a red circle for rojo) are left out, so the device draws them in color, as before."""
import glob, math, os, re, subprocess, sys
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
IN_COLOR = set("🔴🟠🟡🟢🔵🟣🟤⚫⚪🟥🟧🟨🟩🟦🟪🟫⬛⬜🌈")
TEXT = set("★☆✓✔✕✖✗✘☰▶◀⏸■□●○◆◇♪♫")  # plain signs that belong to the line of text they stand in
files = [f for f in glob.glob("js/*.js") + glob.glob("js/data/*.js") + glob.glob("js/lang/*.js") if "voices" not in f]
seen = {c for f in files for c in open(f, encoding="utf8").read() if ord(c) >= 0x231A and c not in IN_COLOR | TEXT and not 0x1F1E6 <= ord(c) <= 0x1F1FF}
have = TTFont(sys.argv[1]).getBestCmap()
use = sorted(ord(c) for c in seen if ord(c) in have)
print(len(use), "signs; not in the typeface:", "".join(c for c in seen if ord(c) > 0x1F000 and ord(c) not in have) or "none")
subprocess.run(["pyftsubset", sys.argv[1], "--unicodes=" + ",".join(f"{c:x}" for c in use + [0x200D]), "--flavor=woff2", "--layout-features=*", "--output-file=fonts/noto-emoji-line.woff2"], check=True)

# The loudspeaker stands on hundreds of buttons, often small: a plain one is drawn here, a box with a cone and two waves.
font = TTFont("fonts/noto-emoji-line.woff2"); name = font.getBestCmap()[0x1F50A]; wide = font["hmtx"][name][0]; k = wide / 24
def ring(x, y, r, w, a):
    n = 14; t = [math.radians(-a + 2 * a * i / n) for i in range(n + 1)]
    return [(x + (r + w) * math.cos(u), y + (r + w) * math.sin(u)) for u in t] + [(x + r * math.cos(u), y + r * math.sin(u)) for u in reversed(t)]
pen = TTGlyphPen(None); g = font["glyf"][name]; mid = (g.yMax + g.yMin) / 2
for shape in ([(3, 3.2), (7, 3.2), (12, 7.4), (12, -7.4), (7, -3.2), (3, -3.2)], ring(11, 0, 4.6, 1.7, 48), ring(11, 0, 8.6, 1.7, 48)):
    q = [(round(x * k), round(mid + y * k)) for x, y in shape]
    if sum((b[0] - a[0]) * (b[1] + a[1]) for a, b in zip(q, q[1:] + q[:1])) < 0: q.reverse()
    pen.moveTo(q[0]); [pen.lineTo(x) for x in q[1:]]; pen.closePath()
font["glyf"][name] = new = pen.glyph(); new.recalcBounds(font["glyf"]); font["hmtx"][name] = (wide, new.xMin); font.flavor = "woff2"; font.save("fonts/noto-emoji-line.woff2")
runs = []
for c in use:
    if runs and runs[-1][1] == c - 1: runs[-1][1] = c
    else: runs.append([c, c])
ranges = ",".join(f"U+{a:X}" + (f"-{b:X}" if b > a else "") for a, b in runs) + ",U+200D"
css = open("css/styles.css", encoding="utf8").read()
css, n = re.subn(r'(@font-face\{font-family:Pictures;[^}]*unicode-range:)[^}]*\}', lambda m: m[1] + ranges + "}", css)
assert n == 1, "css/styles.css has no @font-face for Pictures"
open("css/styles.css", "w", encoding="utf8").write(css)
print("".join(chr(c) for c in use if c < 0x2800))
