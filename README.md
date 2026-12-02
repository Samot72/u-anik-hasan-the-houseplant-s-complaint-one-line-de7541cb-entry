# Missing-Person Report from the Roots

![Competition](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)
![Rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/Samot72/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb-entry/rank.svg)
![Reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/Samot72/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb-entry/reward.svg)

A thirsty houseplant files a missing-person report for the watering can — and names its owner as the suspect.

## The entry

> My roots filed a missing-person report for the watering can. The suspect is you.

## How to run

```sh
node main.ts
```

This creates `/output` if it does not exist yet and writes the one-line entry to `/output/entry.txt`.

## Verification

Run the program, then check the output with `wc`:

```sh
node main.ts
wc -l -w -c /output/entry.txt
```

Verified locally on 2 Dec 2026: the output is a single line with **14 words** and **80 characters**, no trailing newline (`wc` reports 0 newlines, 14 words, 80 bytes) — inside the limits of max 20 words and 140 characters.
