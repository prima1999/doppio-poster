import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const postJson = readFileSync(join(botDir, "POST.json"), "utf8");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), postJson);
