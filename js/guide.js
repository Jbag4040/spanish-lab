/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* An animal for company, for those who want one: nobody is chosen at first, and "Me" offers five. All drawn here and animated with CSS: Lola the llama,
 * Coco the coquí, Lupe the axolotl, Quique the quetzal and Lino the lynx. The choice is kept in this browser. Also the logo. */
(function (g) {
  "use strict";
  const WHO = [
    { id: "lola", name: { en: "Lola", es: "Lola" }, what: { en: "llama, the Andes", es: "llama, los Andes" } },
    { id: "coco", name: { en: "Coco", es: "Coco" }, what: { en: "coquí, Puerto Rico", es: "coquí, Puerto Rico" } },
    { id: "lupe", name: { en: "Lupe", es: "Lupe" }, what: { en: "axolotl, Mexico", es: "ajolote, México" } },
    { id: "quique", name: { en: "Quique", es: "Quique" }, what: { en: "quetzal, Guatemala", es: "quetzal, Guatemala" } },
    { id: "lino", name: { en: "Lino", es: "Lino" }, what: { en: "lynx, Spain", es: "lince, España" } },
  ];
  const NONE = { id: "none", name: { en: "None", es: "Nadie" }, what: { en: "just the lessons", es: "solo las lecciones" } };
  const current = () => { let id = null; try { id = localStorage.getItem("spanishlab.guide"); } catch (e) { /* private mode */ } return WHO.find((w) => w.id === id) || NONE; };
  const set = (id) => { try { localStorage.setItem("spanishlab.guide", id); } catch (e) { /* private mode */ } };
  /* Keyed by the language of the interface. */
  const SAY = {
    en: { choose: "Company while you learn", yours: "Company while you learn", get name() { return current().name.en; }, get welcome() { return `¡Hola! I'm ${current().name.en}. Shall we learn some Spanish?`; },
      tap: ["Five minutes today beats an hour on Sunday.", "Say it out loud. Your mouth is learning too.", "¿Listo? One more lesson.", "Mistakes are how your ear finds the edges.", "Try a word on somebody today."],
      intro: (l, c) => (c ? `${c}. Today: ${l}` : `Today: ${l}`), good: ["¡Muy bien!", "¡Eso es!", "¡Perfecto!", "¡Así se hace!", "¡Exacto!"], bad: ["Casi…", "Not quite.", "Otra vez."], done: "¡Lo lograste! You did it!" },
    es: { choose: "Compañía mientras aprendes", yours: "Compañía mientras aprendes", get name() { return current().name.es; }, get welcome() { return `Hi! Soy ${current().name.es}. ¿Aprendemos inglés?`; },
      tap: ["Cinco minutos hoy valen más que una hora el domingo.", "Dilo en voz alta. Tu boca también está aprendiendo.", "Ready? Una lección más.", "Con los errores tu oído encuentra los límites.", "Hoy usa una palabra con alguien."],
      intro: (l, c) => (c ? `${c}. Hoy: ${l}` : `Hoy: ${l}`), good: ["Very good!", "That's it!", "Perfect!", "Well done!", "Exactly!"], bad: ["Almost…", "Casi.", "Otra vez."], done: "You did it! ¡Lo lograste!" },
  };
  const p = (d, f, a = "") => `<path d="${d}" fill="${f}" ${a}/>`, l = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const c = (x, y, r, f, a = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`, e = (x, y, rx, ry, f, a = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${a}/>`;
  const part = (cls, x, y, body) => `<g class="${cls}" style="transform-origin:${x}px ${y}px">${body}</g>`;
  const INK = "#1a2350", PINK = "#e4007c", SUN = "#ffb81c", BLUE = "#1f4fa3", SH = 'opacity=".16"';
  /* Eyes: open, closed when pleased, lowered when an answer was wrong. */
  const eye = (x, y, r, mood, white) => part("eyes", x, y, mood === "happy" ? l(`M${x - r * 1.2} ${y + 1}q${r * 1.2} ${-r * 1.7} ${r * 2.4} 0`, INK, 2.6)
    : (white ? c(x, y, r * 1.6, white) : "") + c(x, y + (mood === "sad" ? r * 0.3 : 0), r, INK) + c(x + r * 0.35, y - r * 0.35, r * 0.32, "#fff") + (mood === "sad" ? l(`M${x - r * 1.5} ${y - r * 1.5}h${r * 3}`, INK, 2.2) : ""));
  const smile = (x, y, w, mood, col = INK) => l(mood === "sad" ? `M${x - w} ${y + w * 0.4}q${w} ${-w * 0.8} ${w * 2} 0` : `M${x - w} ${y}q${w} ${w * 1.1} ${w * 2} 0`, col, 2.4);
  const ART = {
    lola: (m) => p("M26 100v24h9v-24zM40 102v22h9v-22zM66 102v22h9v-22zM79 98v26h9v-26z", "#dcc7a4") + e(56, 88, 38, 25, "#f7ead3") + p("M18 80q-12 -4 -11 14q9 2 15 -6z", "#f7ead3") + p("M56 63A38 25 0 0 1 56 113A50 30 0 0 0 56 63z", INK, 'opacity=".07"')
      + p("M30 70Q56 60 80 70L77 96Q56 104 33 96z", PINK) + l("M31 78Q56 69 79 78M32 88Q56 80 78 88", SUN, 3.4) + l("M38 83l4-4l4 4l4-4l4 4l4-4l4 4l4-4l4 4", "#fff", 1.6) + c(33, 101, 3.4, BLUE) + c(45, 104, 3.4, SUN) + c(66, 104, 3.4, SUN) + c(77, 101, 3.4, BLUE)
      + part("trunk", 82, 84, p("M66 84Q74 60 74 38H98Q100 66 90 92Q76 98 66 84z", "#f7ead3") + part("ear left", 76, 22, p("M74 24Q66 6 72 2Q80 8 82 22z", "#e9d5b3")) + part("ear right", 95, 22, p("M92 22Q94 6 101 3Q104 12 98 25z", "#e9d5b3")) + p("M70 38Q68 18 87 18Q106 18 106 34Q108 46 98 48Q84 50 76 48Q71 46 70 38z", "#f7ead3") + c(77, 19, 7, "#fffaf0") + c(86, 15, 8, "#fffaf0") + c(95, 18, 6.5, "#fffaf0")
        + e(101, 40, 9, 7, "#ecd8b8") + e(104, 37, 2.2, 1.6, INK) + smile(101, 43, 4, m) + eye(88, 32, 3.6, m) + l("M69 54Q82 62 98 54", BLUE, 5) + c(83, 60, 3.6, SUN)),
    coco: (m) => e(30, 118, 18, 6, "#5b8f2e") + e(90, 118, 18, 6, "#5b8f2e") + p("M20 114Q10 82 34 78Q46 92 40 118z", "#7ab648") + p("M100 114Q110 82 86 78Q74 92 80 118z", "#7ab648") + p("M28 100Q24 58 60 58T92 100Q92 122 60 122T28 100z", "#8fcb58") + p("M40 104Q42 82 60 82T80 104Q78 120 60 120T40 104z", "#f4f3c4")
      + part("trunk", 60, 74, p("M24 56Q22 30 60 30T96 56Q96 78 60 78T24 56z", "#8fcb58") + p("M24 56Q22 78 60 78T96 56Q84 66 60 66T24 56z", "#7ab648") + c(40, 28, 13, "#8fcb58") + c(80, 28, 13, "#8fcb58") + eye(40, 27, 5.4, m, "#fff8dc") + eye(80, 27, 5.4, m, "#fff8dc") + l(m === "sad" ? "M42 64Q60 54 78 64" : "M36 56Q60 76 84 56", INK, 2.8) + (m === "sad" ? "" : c(33, 54, 4, "#ff8fb8", 'opacity=".7"') + c(87, 54, 4, "#ff8fb8", 'opacity=".7"')) + c(56, 48, 1.4, INK) + c(64, 48, 1.4, INK))
      + part("ear left", 32, 92, l("M34 92Q22 100 22 112", "#7ab648", 8) + [16, 22, 28].map((x) => c(x, 114, 3.4, "#a9dc77")).join("")) + part("ear right", 88, 92, l("M86 92Q98 100 98 112", "#7ab648", 8) + [92, 98, 104].map((x) => c(x, 114, 3.4, "#a9dc77")).join("")) + p("M34 44Q60 34 86 44L84 34Q60 24 36 34z", PINK, 'opacity="0"') + p("M40 78Q60 88 80 78L76 88Q60 96 44 88z", SUN) + c(60, 90, 4, PINK),
    lupe: (m) => part("trunk", 40, 108, p("M44 96Q10 92 6 116Q20 128 50 118z", "#ffa9c6") + p("M8 114Q14 98 40 98Q22 104 8 114z", "#ff86ae")) + p("M36 80Q30 122 60 124T86 80z", "#ffb9d1") + p("M46 86Q44 118 60 119T76 86z", "#ffdbe7") + l("M40 98q-12 4 -14 14M82 98q12 4 14 14", "#ffa9c6", 8) + e(44, 123, 9, 4.6, "#ff9dbf") + e(76, 123, 9, 4.6, "#ff9dbf")
      + part("ear left", 32, 54, [[-34, -20], [-6, -26], [20, -24]].map(([t, n]) => `<g transform="rotate(${t} 32 54)">${l(`M32 54H${32 + n}`, PINK, 6) + [6, 12, 18].map((k) => l(`M${32 - k} 54l-4 -6M${32 - k} 54l-4 6`, "#ff5aa5", 3)).join("")}</g>`).join("")) + part("ear right", 90, 54, [[34, 20], [6, 26], [-20, 24]].map(([t, n]) => `<g transform="rotate(${t} 90 54)">${l(`M90 54H${90 + n}`, PINK, 6) + [6, 12, 18].map((k) => l(`M${90 + k} 54l4 -6M${90 + k} 54l4 6`, "#ff5aa5", 3)).join("")}</g>`).join(""))
      + p("M24 56Q22 26 61 26T98 56Q98 84 61 84T24 56z", "#ffc4d8") + p("M24 56Q24 84 61 84T98 56Q92 74 61 74T24 56z", "#ffa9c6", 'opacity=".6"') + eye(42, 54, 4.6, m) + eye(80, 54, 4.6, m) + smile(61, 60, 9, m) + c(34, 64, 4.4, "#ff86ae", 'opacity=".7"') + c(88, 64, 4.4, "#ff86ae", 'opacity=".7"') + [[52, 36], [61, 33], [70, 36]].map(([x, y], i) => c(x, y, 6, [SUN, "#fff", SUN][i])).join("") + c(61, 38, 5, "#f2583e") + p("M46 34q-8 -8 -12 0q4 6 12 4zM76 34q8 -8 12 0q-4 6 -12 4z", "#2f8f5b"),
    quique: (m) => l("M14 118H106", "#7a4b2a", 7) + part("trunk", 58, 96, p("M50 90Q40 128 30 131Q46 131 58 100zM62 92Q64 126 56 131Q74 128 72 96z", "#00a37c") + p("M56 92Q50 124 42 131Q60 126 64 96z", "#1f8fb3")) + p("M34 74Q32 40 60 40T88 74Q88 112 62 114Q36 112 34 74z", "#00937a") + p("M46 82Q50 70 62 70T80 82Q80 110 62 113Q46 110 46 82z", "#e2342d") + p("M48 112Q60 118 74 111L70 119H54z", "#fff")
      + part("ear left", 40, 72, p("M38 62Q22 78 30 106Q46 102 50 80Q50 64 38 62z", "#007a66") + l("M31 92q8 0 14 -8M34 101q8 -2 13 -10", "#36c9a4", 3)) + part("ear right", 84, 72, p("M84 62Q98 78 92 104Q78 100 76 80Q76 64 84 62z", "#007a66") + l("M92 92q-8 0 -13 -8", "#36c9a4", 3))
      + p("M36 40Q36 14 61 14T86 40Q86 62 61 62T36 40z", "#00a37c") + p("M42 20Q40 4 52 10Q56 0 62 9Q72 2 74 12Q86 10 80 24Q60 12 42 20z", "#36c9a4") + eye(49, 38, 4.8, m, "#c9f5e6") + eye(74, 38, 4.8, m, "#c9f5e6") + p("M54 44Q61 38 69 44L62 56z", SUN) + l("M55 46Q61 50 68 46", "#c98500", 1.8) + (m === "happy" ? p("M57 53h10l-5 7z", "#c98500") : "") + l("M52 117v5M58 118v5M68 118v5M74 117v5", "#5a6b8f", 4) + p("M40 60Q61 74 84 60L82 68Q61 80 42 68z", PINK),
    lino: (m) => part("trunk", 88, 112, l("M84 114Q104 112 100 94", "#d99a4e", 10) + l("M100 97v-4", "#6b4420", 10)) + p("M30 124Q24 80 48 72H72Q96 80 92 124z", "#e8ad5f") + p("M46 124Q44 92 60 90T76 124z", "#fff3dc") + l("M44 122v-14M78 122v-14", "#d99a4e", 2) + e(42, 123, 10, 5, "#f2c07a") + e(80, 123, 10, 5, "#f2c07a") + [[34, 98], [38, 108], [86, 98], [84, 108], [36, 88], [86, 88]].map(([x, y]) => e(x, y, 2.6, 3.4, "#6b4420")).join("")
      + part("ear left", 38, 30, p("M28 42L24 10L54 28z", "#e8ad5f") + p("M31 36L28 18L46 29z", "#ffd9b0") + l("M24 11L21 0M24 11L27 0", "#8a5a30", 3)) + part("ear right", 84, 30, p("M94 42L98 10L68 28z", "#e8ad5f") + p("M91 36L94 18L76 29z", "#ffd9b0") + l("M98 11L95 0M98 11L101 0", "#8a5a30", 3))
      + p("M26 46Q26 22 61 22T96 46Q96 60 88 66L94 82L78 74Q61 82 44 74L28 82L34 66Q26 60 26 46z", "#e8ad5f") + p("M40 60Q44 50 61 52T82 60Q80 76 61 77T40 60z", "#fff3dc") + p("M28 82L36 62L44 74zM94 82L86 62L78 74z", "#fff3dc") + l("M52 28v7M61 26v9M70 28v7", "#6b4420", 3) + l("M30 52l8 1M31 60l8 -2M92 52l-8 1M91 60l-8 -2", "#6b4420", 2.4) + eye(46, 48, 4.6, m, "#f4e27a") + eye(76, 48, 4.6, m, "#f4e27a") + p("M55 57h12l-6 7z", "#7a3b2a") + smile(61, 67, 6, m) + p("M42 78Q61 90 80 78L78 88Q61 98 44 88z", BLUE) + c(61, 91, 4.4, SUN),
  };
  function draw(mood, who) {
    const id = who || current().id, box = document.createElement("div");
    if (id === "none") { box.className = "guia none"; box.hidden = true; return box; }
    box.className = "guia " + id + " " + (mood || "idle");
    box.setAttribute("aria-hidden", "true");
    box.innerHTML = svg(id, mood);
    return box;
  }
  const svg = (id, mood) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 132"><ellipse class="shadow" cx="60" cy="126" rx="44" ry="4.5" fill="#000" opacity=".3"/><g class="body">${ART[id](mood)}</g></svg>`;
  /* The logo: the question mark that opens a Spanish question, standing on its head, with the sun for its dot. */
  const mark = (size = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" ${size} aria-hidden="true"><rect width="64" height="64" rx="12" fill="#1d3f6e"/><path d="M33 27V31C33 38 21.500 38 21.500 46.500A10.500 10 0 0 0 42 48.500" fill="none" stroke="#eef2f7" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="33" cy="15" r="4.800" fill="#e3ab4e"/></svg>`;
  /* The guide with a speech bubble. */
  function says(text, mood, cls) {
    const el = document.createElement("div"), b = document.createElement("div");
    el.className = "guide " + (cls || "") + (current().id === "none" ? " plain" : "");
    b.className = "speech"; b.setAttribute("role", "status"); b.textContent = text;
    el.append(draw(mood), b);
    return el;
  }
  /* Leap from one spot to another in a smooth arc (offsets are relative to where it now sits). */
  function hop(el, dx, dy) {
    if (!el.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.animate([
      { transform: `translate(${dx}px, ${dy}px)`, easing: "cubic-bezier(.4,0,.7,1)" },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 46}px) rotate(${dx > 0 ? -5 : 5}deg)`, offset: 0.5, easing: "cubic-bezier(.3,0,.3,1)" },
      { transform: "translate(0, 0)" },
    ], { duration: 1000 });
  }
  const one = (list) => list[Math.floor(Math.random() * list.length)];
  g.Guide = { draw, svg, mark, says, hop, one, SAY, WHO, NONE, current, set };
})(typeof window !== "undefined" ? window : globalThis);
