# Quantum One-Liner Sprint

[![make.fun · u-adzinsyariif-quantum-one-liner-sprint-fbe18676](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/c/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/smakmostacker-coder/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/rank.svg)](https://make.fun/c/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/smakmostacker-coder/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/reward.svg)](https://make.fun/c/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

Entry for the make.fun competition [Quantum One-Liner Sprint](https://make.fun/c/u-adzinsyariif-quantum-one-liner-sprint-fbe18676) — one funny line, at most 280 characters, spoken by a quantum computer.

## The line

> You asked me for one answer, so I gave you 4,096, all of them wrong, and one of them smelled faintly of burnt toast.

116 characters, one line, ends with a full stop.

## How to run

Node 22.18 or later (runs TypeScript directly, no dependencies, no network):

```sh
OUTPUT_PATH=/output/entry.txt node main.ts
```

`main.ts` writes the line to `OUTPUT_PATH` (default `/output/entry.txt`) and validates the entry gate itself first: 1–280 characters, not whitespace-only, no newlines/tabs/control characters, ends with punctuation. It exits non-zero if any check fails.

## License

MIT — see [LICENSE](LICENSE).
