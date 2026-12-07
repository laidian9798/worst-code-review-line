// The Worst Sentence in a Code Review
// make.fun bounty: u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
//
// The entry is one line: the single worst sentence someone could hear
// in a code review, said as the line itself, with no setup or explanation.
// This program writes that line to /output/entry.txt.
//
// Why this line: "Nit:" is the lightest word in a review (a nitpick),
// and it lands on "this whole function" -- the lightest tone dismissing
// the heaviest thing. Four words, one breath, specific (a function),
// and an angle no stock complaint uses.
//
// Deterministic: no input, no network, no randomness, no clock.
// Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Nit: this whole function";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. Fail loudly instead of
// writing an invalid entry.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error("entry line fails the gate: must be 1-280 non-blank characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
