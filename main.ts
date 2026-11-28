// Little file carrier: lifts POST.json out of the bot folder and leaves a copy
// inside the output folder, so the grader can find the post link there.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botFolder = process.env.MAKEFUN_BOT_DIR || ".";
const outputFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const origin = join(botFolder, "POST.json");
const text = readFileSync(origin, "utf8");

if (!existsSync(outputFolder)) {
  mkdirSync(outputFolder, { recursive: true });
}

writeFileSync(join(outputFolder, "POST.json"), text, "utf8");
