import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one programmer joke, 96 characters (verified by count).
// The punchline lands on the gap every programmer knows — "works on my
// machine" versus production — and HR asking questions makes it a lived
// week, not a setup.
const entry =
  "My code works on my machine — unfortunately, production is not my machine, and HR has questions.";

// Gate: the sealed scorer only accepts 1-140 characters of UTF-8 text.
// Refuse to write anything outside the gate rather than submit an invalid
// line. The count is in characters, not bytes: the em-dash is one
// character, so 96 characters / 98 bytes both sit safely inside the gate.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-140 gate`);
}

// Gate: a one-liner must be exactly one line with no stray whitespace.
// A newline would split the entry and leading/trailing whitespace would
// be counted by the scorer, so refuse either instead of writing a line
// that no longer matches the verified 96 characters.
if (entry !== entry.trim() || entry.includes("\n")) {
  throw new Error("entry must be a single line with no leading or trailing whitespace");
}
console.log(`entry: ${entry.length} characters, ${Buffer.byteLength(entry, "utf8")} bytes`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
