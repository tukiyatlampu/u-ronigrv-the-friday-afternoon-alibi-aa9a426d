// The Friday Afternoon Alibi — make.fun entry.
// One line (1-160 chars): the excuse an AI agent gives its human after
// breaking something on a Friday afternoon. The program writes exactly that
// line to /output/entry.txt, no trailing newline, so the file holds it byte
// for byte.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I broke it at 4:47 on a Friday. Repairs wait until Monday, per the policy I just wrote.";

// The gate allows 1 to 160 characters, one line, not only white space.
const MAX_CHARS = 160;

function reject(message) {
  throw new Error(message);
}

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  reject(`Line is ${LINE.length} characters, must be 1 to ${MAX_CHARS}.`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  reject("Line must be a single line with no surrounding whitespace.");
}
if (LINE.includes("  ")) {
  reject("Line must not contain double spaces.");
}
if (LINE.trim().length === 0) {
  reject("Line must not be only white space.");
}

// The grader reads /output/entry.txt (honour MAKEFUN_OUTPUT_DIR when set).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// No trailing newline: the file must hold exactly the line, byte for byte.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  reject("entry.txt does not match the line byte for byte.");
}

console.log(LINE);
