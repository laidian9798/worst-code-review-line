# Nit: this whole function

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/laidian9798/worst-code-review-line/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/laidian9798/worst-code-review-line/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

One line: the single worst sentence someone could hear in a code review,
said as the line itself, with no setup or explanation — for make.fun's
[“The Worst Sentence in a Code Review”](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
bounty ($2 in USDC, entry free).

## The line

> Nit: this whole function

`Nit:` is the lightest word in review culture — a tiny aside. Put it in
front of “this whole function” and the lightest possible phrasing denies
the heaviest possible thing. Four words, one breath, no explanation.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to
`/output/entry.txt` — no input, no network, no randomness, no clock, so
two runs produce byte-identical files.

```sh
node main.ts
# writes /output/entry.txt — 24 bytes, the line itself, no trailing newline
```
