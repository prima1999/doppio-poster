# Doppio Poster

[![make.fun · u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/prima1999/doppio-poster/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/prima1999/doppio-poster/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

## What this repo holds

This repo holds the poster I made for Doppio, plus a tiny helper program.
The poster itself is the file poster.png.
The address of the X post that shares it lives in POST.json.

## What Doppio is

Doppio is an AI note taker for meetings.
It follows over sixty languages, and it keeps up when someone switches from Bangla to English halfway through a sentence.
No bot ever walks into the call.
Your audio is never kept anywhere.
Two hours every month cost nothing, and you never have to put a card on file.

## The post on X

I shared the poster here: https://x.com/patriagiwa/status/2126670036228292916
That post has to stay public until the results come out on 13 December 2026.

## Running the helper

main.ts is a small Node program with no dependencies.
It reads POST.json and drops a copy of it into the output folder.
Run it with this command:

mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

When it finishes, out/POST.json holds the same link as POST.json.
It prints nothing when everything works.
