# Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved.
"""Makes icons/ and splash/ from the logo in js/guide.js. Needs Node, Pillow and Chrome (python: playwright).   python3 tools/make-icons.py"""
import io, os, re, subprocess, sys
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
os.chdir(ROOT)
MARK = subprocess.check_output(["node", "-e", 'globalThis.document={};require("./js/guide.js");process.stdout.write(Guide.mark())']).decode()
FULL = MARK.replace('rx="12"', 'rx="0"')
SPLASH = re.findall(r'splash/(\d+)x(\d+)\.png', open("index.html", encoding="utf8").read())


def page(w, h, svg, size, back):
    return f'<body style="margin:0;width:{w}px;height:{h}px;display:grid;place-items:center;background:{back}"><div style="width:{size}px;height:{size}px;display:grid">{svg}</div></body>'


with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-sandbox"])
    tab = b.new_page()

    def shot(path, w, h, svg, size, back, clear=False):
        tab.set_viewport_size({"width": w, "height": h}); tab.set_content(page(w, h, svg, size, back))
        im = Image.open(io.BytesIO(tab.screenshot(omit_background=clear)))
        (im if clear else im.convert("RGB")).save(path)

    os.makedirs("icons", exist_ok=True); os.makedirs("splash", exist_ok=True)
    for n in (32, 48, 96, 192, 512):
        shot(f"icons/{'tab' if n < 90 else 'icon'}-{n}.png", n, n, MARK, n, "transparent", True)
    shot("icons/icon-180.png", 180, 180, FULL, 180, "#1d3f6e")      # no transparent corners: an iPhone would turn them black
    shot("icons/icon-mask-512.png", 512, 512, FULL, 400, "#1d3f6e")  # room for a round mask
    for w, h in SPLASH:
        shot(f"splash/{w}x{h}.png", int(w), int(h), MARK, int(int(w) * .3), "#0c1525")
    b.close()
