// Entry for bounty-entrants-daily-20261208-0000.
// The house counts entrants of the bounties named in BOUNTY.json itself;
// this program only copies that file to the output directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "BOUNTY.json"), join(outputDir, "BOUNTY.json"));
console.log("named bounty: What Your Agent Did While You Slept (gemsen sponsor)");
console.log("BOUNTY.json copied to output");
