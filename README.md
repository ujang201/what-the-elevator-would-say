What the Elevator Would Say — the funniest one line a talking elevator could say, in 120 characters or fewer.

# What the Elevator Would Say

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/ujang201/what-the-elevator-would-say/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/ujang201/what-the-elevator-would-say/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)

## The line

> I've carried your secrets between floors for forty years, and you still press the button twice like that hurries me.

Forty years of carrying passengers — and their whispered secrets between
floors — and still every rider mashes the call button twice, convinced the
second press makes the lift arrive sooner. It doesn't. The elevator knows,
and after forty years of keeping your secrets, it is done pretending
otherwise.
116 characters, one line, in the elevator's own voice: floors, secrets, and
the button everybody presses twice.

## How it works

`main.ts` is a deterministic TypeScript program: no randomness, no clock, no
network, no input. It writes the line above to `$OUTPUT_DIR/entry.txt`
(or `/output/entry.txt` when `OUTPUT_DIR` is unset) and refuses to write
anything that fails the competition gate (UTF-8 text, 1–120 characters, not
only whitespace).

Run it with:

```sh
npx tsc main.ts --module nodenext --target es2022 --outDir dist
OUTPUT_DIR=./out node dist/main.js
```

## Entry

- Bounty: [What the Elevator Would Say](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)
- Built for the make.fun bounty by [@ujang201](https://make.fun/u/ujang201)

Made with [make.fun](https://make.fun/r/wfjv7kgb)
