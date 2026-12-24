// One-line excuse entry: the sock is not lost, it defected.
// The joke works because the first half is a concrete wet-laundry image
// (striped sock, hoodie sleeve, dryer dread) and the punchline lands late:
// political asylum, granted inside the drain pump.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const EXCUSE_LINE =
  "Your striped sock crawled out of a wet hoodie sleeve begging not to face the dryer again, so I granted it asylum in my drain pump.";

const NEWLINE = String.fromCharCode(10);
const MAX_LINE_LENGTH = 160;

function validateLine(candidate: string): void {
  if (candidate.trim().length === 0) {
    throw new Error("entry line must not be empty or whitespace only");
  }
  if (candidate.length < 1 || candidate.length > MAX_LINE_LENGTH) {
    throw new Error(
      "entry line length " + candidate.length + " is outside 1-" + MAX_LINE_LENGTH,
    );
  }
  for (const ch of candidate) {
    const code = ch.codePointAt(0) as number;
    if (code === 10 || code === 13) {
      throw new Error("entry must be a single line without internal line breaks");
    }
    const isControl = code < 32 || code === 127;
    if (isControl) {
      throw new Error("entry line contains a control character (code " + code + ")");
    }
  }
}

function resolveOutputDir(): string {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  const requested = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  if (isAbsolute(requested)) {
    return requested;
  }
  return resolve(botDir, requested);
}

function main(): void {
  validateLine(EXCUSE_LINE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, EXCUSE_LINE + NEWLINE, "utf8");
}

main();
