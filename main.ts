// SPDX-License-Identifier: MIT
// Quantum One-Liner Sprint — make.fun entry.
// Writes exactly one funny line, spoken by a quantum computer,
// to the path in OUTPUT_PATH (default /output/entry.txt),
// then validates the gate itself before exiting.
//
// Gate (from competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text of 1 to 280 characters
//   - not only white space
//   - a single line (the scorer reads one text; we enforce no
//     newlines, tabs or control characters and a punctuation ending)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "You asked me for one answer, so I gave you 4,096, all of them wrong, and one of them smelled faintly of burnt toast.";

const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`gate: ${message}`);
  process.exit(1);
}

// Self-check the line against the gate before writing anything.
// Count characters as Unicode code points, not UTF-16 code units,
// so the 280-character gate matches what the scorer measures.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  fail(`line is ${charCount} characters, must be 1-${MAX_CHARS}`);
}
if (LINE.trim().length === 0) {
  fail("line is only white space");
}
if (/[\n\r\t]/.test(LINE) || /[\u0000-\u001F\u007F]/.test(LINE)) {
  fail("line contains a newline, tab or control character");
}
if (!/[.!?]$/.test(LINE)) {
  fail("line does not end with punctuation");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${outPath}`);
