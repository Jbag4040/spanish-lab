# Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Makes icons/ and splash/ from the parrot in art/parrot.png. Needs Pillow, NumPy and OpenCV.   python3 tools/make-icons.py
After a change, raise the ?v= numbers in index.html, manifest.webmanifest and js/guide.js, or browsers keep the old pictures."""
import os, re
import cv2, numpy as np
from PIL import Image, ImageDraw

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
SPLASH = re.findall(r'splash/(\d+)x(\d+)\.png', open("index.html", encoding="utf8").read())
ART = Image.open("art/parrot.png").convert("RGB")
WHOLE = ART.crop((50, 60, 686, 696))   # the whole bird, for big icons
HEAD = ART.crop((185, 95, 515, 425))   # hat and beak, still clear at 16 px


def wide(px=880):
    """The whole bird with more sky around it: a round mask on Android cuts off everything outside 80% of the width."""
    a = np.array(ART); h, w = a.shape[:2]; x, y = px // 2 - 360, px // 2 - 386
    big = cv2.copyMakeBorder(a, y, px - h - y, x, px - w - x, cv2.BORDER_REPLICATE)
    soft = cv2.GaussianBlur(big, (0, 0), 24)
    keep = np.zeros((px, px), np.float32); keep[y + 24:y + h - 24, x + 24:x + w - 24] = 1
    keep = cv2.GaussianBlur(keep, (0, 0), 8)[..., None]
    return Image.fromarray((big * keep + soft * (1 - keep)).astype(np.uint8))


def tile(im, n, round_=.19):
    """A square with round corners on nothing."""
    out = im.resize((n, n), Image.LANCZOS).convert("RGBA")
    m = Image.new("L", (n * 4, n * 4)); ImageDraw.Draw(m).rounded_rectangle((0, 0, n * 4 - 1, n * 4 - 1), int(n * 4 * round_), 255)
    out.putalpha(m.resize((n, n), Image.LANCZOS))
    return out


os.makedirs("icons", exist_ok=True); os.makedirs("splash", exist_ok=True)
for n in (32, 48): tile(HEAD, n).save(f"icons/tab-{n}.png")
tile(HEAD, 96).save("icons/icon-96.png")
for n in (192, 512): tile(WHOLE, n).save(f"icons/icon-{n}.png")
WHOLE.resize((180, 180), Image.LANCZOS).save("icons/icon-180.png")  # no transparent corners: an iPhone would turn them black
wide().resize((512, 512), Image.LANCZOS).save("icons/icon-mask-512.png")  # room for a round mask
for w, h in SPLASH:
    w, h = int(w), int(h); n = int(w * .3); t = tile(WHOLE, n); s = Image.new("RGB", (w, h), "#0c1525")
    s.paste(t, ((w - n) // 2, (h - n) // 2), t); s.save(f"splash/{w}x{h}.png")
