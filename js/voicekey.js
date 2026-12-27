/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Names for the voice clips, shared by the app, tools/voice/ and tests. A clip is audio/es/<voice>/<key>.mp3, where the key is a
 * short hash of the text, so a clip can be replaced by a recording of a person under the same name. */
(function (g) {
  "use strict";
  /** What is spoken, in small letters. Accent marks stay, since papa and papá are two words, and so does the ? that changes the melody. */
  const clean = (t) => String(t).normalize("NFC").replace(/\(.*?\)/g, "").split(" / ")[0].toLowerCase().replace(/[^a-záéíóúüñ0-9? ]/g, " ").replace(/\s+/g, " ").trim();
  function key(t) {
    let a = 0x811c9dc5, b = 0x1000193;
    for (const ch of clean(t)) { const c = ch.codePointAt(0); a = Math.imul(a ^ c, 0x01000193) >>> 0; b = Math.imul(b ^ (c * 31), 0x85ebca6b) >>> 0; }
    return a.toString(36).padStart(7, "0") + (b % 46656).toString(36).padStart(3, "0");
  }
  /* Four voices take turns, the same text always in the same one: words in three of them, sentences in all four. */
  const voiceOf = (t) => { const n = clean(t).split(" ").length > 2 ? ["f", "m", "f2", "m2"] : ["f", "f2", "m"]; return n[parseInt(key(t).slice(5), 36) % n.length]; };
  /* A story in sentences, short enough to follow along with. */
  const parts = (text) => (String(text).match(/[^.!?…]+[.!?…]*[»"”]?/g) || []).map((x) => x.trim()).filter((x) => /\p{L}/u.test(x));
  g.VoiceKey = { clean, key, voiceOf, parts };
})(typeof window !== "undefined" ? window : globalThis);
