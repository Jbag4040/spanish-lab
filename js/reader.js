/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* How much of a story a learner knows, for the reading room. Splitting a text into words is the pack's work (`split`).
 * Pure functions; tests/readertest.js runs them. */
(function (g) {
  "use strict";
  /** Share of the counted words the learner knows. `counts(token)` says whether a word is counted at all. */
  function coverage(tokens, known, counts) {
    let all = 0, have = 0;
    for (const x of tokens) {
      if (x.sep || (counts && !counts(x))) continue;
      all++;
      if (known.has(x.k || x.t)) have++;
    }
    return all ? have / all : 1;
  }
  g.Reader = { coverage };
})(typeof window !== "undefined" ? window : globalThis);
