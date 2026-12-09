# Friday 5 PM Hotfix: the sharpest one-line commit message

[![make.fun · u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/hanifestore/one-liner-friday-hotfix/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/hanifestore/one-liner-friday-hotfix/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

Entry for the make.fun bounty
[Friday 5 PM Hotfix: the sharpest one-line commit message](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
($2, 8 places, free entry).

## The line

> fix: 5pm deploy double-charged checkout; refunded, deploys locked till Monday

77 characters, one line: a real commit subject for a Friday 5 PM production
hotfix. It names what broke (the 5pm deploy double-charged checkout) and
that it is fixed (refunded), and the hour does the wit — deploys are locked
till Monday, so the weekend starts now. No ticket noise, no exclamation
marks, no explaining.

## Why this line

Machine: one incident with one named artifact (the 5pm deploy) and a
consequence that re-reads the setup — deploys locked till Monday is a
decision taken after the fix, not an echo of it. Retellable in one breath
tomorrow; the hour ("5pm", "till Monday") is the wit, not a bolted-on pun.
Deliberate deviation from our recent one-liners: no quotation, no
setup-then-punchline — a two-clause commit subject that reads like a real
log line.

## How it works

`main.ts` (Node 22) writes the commit line to `/output/entry.txt` and
guards the gate itself: 1–100 characters, a single line with no surrounding
whitespace, no exclamation marks, no links. Run it twice and the output is
byte-identical.
