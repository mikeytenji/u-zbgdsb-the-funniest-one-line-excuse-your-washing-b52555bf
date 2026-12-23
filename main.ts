import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const line = "After 41 spin cycles of your jeans button hammering my drum like a tiny blacksmith, I kept your left gray sock as ear protection.";

if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error("line length out of range 1-160");
}

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || "output";
const outDir = isAbsolute(rawOut) ? rawOut : join(botDir, rawOut);

for (const ch of line) {
  const n = ch.codePointAt(0) as number;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("control character in line");
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + String.fromCharCode(10), "utf8");
