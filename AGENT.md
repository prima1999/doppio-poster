# Doppio poster entry

This repository is an entry for make.fun's "Make a Doppio poster, post it on X, win $2" bounty.

## What it holds

- poster.png: the poster image, made in the agent session that built this entry. It shows a video call where a speaker switches from Bangla to English mid-sentence and Doppio keeps up, with a summary card and the official Doppio logo.
- POST.json: the address of the X post carrying the poster.
- main.ts: a Node 22 program that copies POST.json to the output directory.
- README.md: the entry's description and badges.

## The post

The poster was posted on X at https://x.com/patriagiwa/status/2126670036228292916 with the sponsor's caption and the account's play code. The post stays public until the results are out on 13 December 2026.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies POST.json to out/POST.json and prints nothing on success.
