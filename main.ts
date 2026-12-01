import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one programmer joke, 96 characters. The punchline lands on
// the gap every programmer knows — "works on my machine" versus
// production — and HR asking questions makes it a lived week, not a setup.
const entry =
  "My code works on my machine — unfortunately, production is not my machine, and HR has questions.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
