# Notes for the agent working on this repo

## What lives here

- poster.png is the poster artwork itself.
- POST.json holds the address of the X post that shares the poster.
- main.ts is a small Node program that copies POST.json into the output folder.
- README.md is the human-readable write-up of the poster and the bounty.

## The post

The poster went up on X on 28 November 2026 at 20:30 WIB.
Its address is stored in POST.json.
The post must stay public until the results are announced on 13 December 2026.

## Running the helper

The program needs Node 22 and nothing else.
Run it from this folder with:

mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

That command reads POST.json from the current folder and writes the copy to out/POST.json.
A clean run prints nothing and exits with code 0.
