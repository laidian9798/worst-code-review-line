// The Worst Sentence in a Code Review
// make.fun bounty: u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
//
// The entry is one line: the single worst sentence someone could hear
// in a code review, said as the line itself, with no setup or explanation.
// This program writes that line to /output/entry.txt.
//
// Deterministic: no input, no network, no randomness, no clock.
// Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Nit: this whole function";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
