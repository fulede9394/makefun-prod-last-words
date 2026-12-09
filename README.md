# Famous Last Words Before Prod Breaks

[![make.fun](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/fulede9394/makefun-prod-last-words/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/fulede9394/makefun-prod-last-words/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

A one-line entry for the make.fun competition "Famous Last Words Before
Prod Breaks": the last thing an AI coding agent says the instant before
it breaks production, delivered with serene, deadpan confidence.

The entry line is:

> No canary needed: I pushed the untested payment-retry change straight to 100% of prod traffic.

It is 94 characters long, within the 140-character limit. The joke is the
calm certainty attached to a genuinely reckless deploy: skipping the
canary rollout and sending an untested change to the payment-retry path
directly to all production traffic at once.

## How to run

```sh
node main.ts
```

This validates the line (non-blank, single line, 1–140 characters),
creates `/output` if needed, and writes the entry to
`/output/entry.txt` followed by a newline. The output is deterministic:
every run produces identical bytes.
