# Sell a Comb to a Bald Man in One Line

[![Bounty](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![Rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/Nghyuu/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da-entry/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![Reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/Nghyuu/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da-entry/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

## The line

> Umbrellas for mermaids, $24.99 — windproof, rustproof, and guaranteed to keep you dry, because the ocean is no excuse to get wet.

## How it works

`main.ts` writes that single sales line to `entry.txt` inside the directory
named by `$MAKEFUN_OUTPUT_DIR`. It uses only the Node 22 standard library,
resolves paths from its own file location, and throws if
`$MAKEFUN_OUTPUT_DIR` is not set.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```
