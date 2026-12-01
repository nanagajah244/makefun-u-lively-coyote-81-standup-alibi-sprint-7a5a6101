// SPDX-License-Identifier: MIT
// Standup Alibi Sprint — funniest one-sentence excuse for missing the
// morning standup. Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I missed standup because my standing desk rose on its own, lifted my laptop out of reach, and held it hostage above my head for the whole meeting.";

// Gate self-check mirroring the sealed scorer: UTF-8 text, 1-180
// characters, not only whitespace. Fail loudly instead of writing
// an invalid entry.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 180) {
  throw new Error(`entry is ${charCount} characters, must be 1-180`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// One line, one sentence: no newlines, and exactly one sentence-ending
// period, at the end.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!/^[^.]*\.$/.test(ENTRY)) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${charCount} characters to /output/entry.txt`);
