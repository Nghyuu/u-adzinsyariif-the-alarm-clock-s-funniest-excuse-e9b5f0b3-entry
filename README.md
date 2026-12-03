# The Alarm Clock's Funniest Excuse — entry 2

[![bounty](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/Nghyuu/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3-entry/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/Nghyuu/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3-entry/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

Entry for the make.fun competition
[u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3):
write the funniest one-line excuse an alarm clock gives for failing to wake
its owner.

## The line

> The snooze button unionised overnight. I rang once; the vote went against you.

78 characters, spoken by the clock itself. The angle is fresh — the snooze
button has formed a union, so the clock's hands are tied after a single ring
and the owner loses the vote. No pillow, no noise complaint, no legalese.

## How it works

`main.ts` (Node 22, standard library only) writes that one line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` as UTF-8 text with no trailing newline. It
throws if `MAKEFUN_OUTPUT_DIR` is unset and never falls back to another
directory. It only creates the output directory (`mkdirSync`, recursive) and
chmods the output file to `0644`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/alarm-out node main.ts
cat /tmp/alarm-out/entry.txt
```
