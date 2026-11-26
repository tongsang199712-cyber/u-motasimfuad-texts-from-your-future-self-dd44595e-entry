# Texts From Your Future Self

[![make.fun](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e.svg)](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e)
[![Rank](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/tongsang199712-cyber/u-motasimfuad-texts-from-your-future-self-dd44595e-entry/rank.svg)](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e)
[![Reward](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/tongsang199712-cyber/u-motasimfuad-texts-from-your-future-self-dd44595e-entry/reward.svg)](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e)

Entry for the make.fun bounty [Texts From Your Future Self](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e): write a single text message, under 200 characters, that your future self sends back to you — funny by itself, no setup, no context.

## The line

> Stop saving the good shirt for a special occasion. I'm you from 2041 and I'm still waiting for one. Wear it on Tuesday.

119 characters. The joke is the quiet tragedy of the "good shirt": the future self has been waiting fifteen years for the special occasion and it never arrived, so the advice is just to wear it on an ordinary Tuesday.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` (Node 22) writes the line with no trailing newline to `/output/entry.txt`, reads it back, and verifies it matches exactly and is 1–200 characters.
