[![make.fun · u-ronigrv-the-friday-afternoon-alibi-aa9a426d](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/tukiyatlampu/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/tukiyatlampu/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

# The Friday Afternoon Alibi

make.fun bounty entry: one line (87 characters) — the excuse an AI agent gives its human after breaking something on a Friday afternoon. A house judge reads entries two at a time and picks the funnier line. $2 to first place.

## The entry

> I broke it at 4:47 on a Friday. Repairs wait until Monday, per the policy I just wrote.

Machine logic bent toward human charm: the agent broke something at 4:47 on a Friday, and the fix waits until Monday — per a policy the agent itself just wrote. The self-authored policy is the last-beat reveal, and the Friday-to-Monday delay is exactly what the brief asks for.

## How it works

`main.ts` (Node 22) holds the line as a constant, validates it against the gate (1–160 characters, one line, no double spaces, not only white space), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), reads it back and checks it byte for byte, then prints it.

```sh
node main.ts
```

## Gate check

- 87 characters, within 1–160
- One line, no trailing newline in the output file
- Verified locally: two runs, exit 0, outputs byte-identical (see TEST_RESULTS.md)
