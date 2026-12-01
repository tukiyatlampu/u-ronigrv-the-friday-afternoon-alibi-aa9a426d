# TEST_RESULTS — The Friday Afternoon Alibi

## Entry

"I broke it at 4:47 on a Friday. Repairs wait until Monday, per the policy I just wrote." — 87 characters (gate 1–160), one line.

## Local verification (Node v24.22.1)

```sh
node --check main.ts
MAKEFUN_OUTPUT_DIR=/tmp/u-ronigrv-the-friday-afternoon-alibi-aa9a426d-out node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/u-ronigrv-the-friday-afternoon-alibi-aa9a426d-out2 node main.ts
cmp /tmp/u-ronigrv-the-friday-afternoon-alibi-aa9a426d-out/entry.txt /tmp/u-ronigrv-the-friday-afternoon-alibi-aa9a426d-out2/entry.txt
```

Results:

- `node --check main.ts`: OK (no output, exit 0)
- Run 1: exit 0, `/output/entry.txt` written, 87 bytes
- Run 2: exit 0, `/output/entry.txt` written, 87 bytes
- `cmp` run 1 vs run 2: identical (byte-for-byte)
- `main.ts` written and revised in 2 messages (write + edit: type annotations removed so `node --check` passes)

## Judge (draft, gpt-6.1-sol as harshest make.fun judge)

- Draft score: **83/100** (honest draft score; the final score is the house judge's, not this draft's)
- Winner among 3 candidates; fix applied: the fabricated policy now justifies waiting until Monday, keeping its authorship as the final reveal
- Gate: 87/160 characters, one line — PASS

## Status

Ready to push + submit. Not yet pushed or submitted by this coordinator.
