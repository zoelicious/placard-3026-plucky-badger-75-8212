import { writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Toilet plunger, 2026: a rubber cup on a stick kept beside the toilet, worked with an up-and-down motion, and never once mentioned in polite conversation.";

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
  throw new Error(
    `entry text must be 1-280 characters, got ${ENTRY_TEXT.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY_TEXT, "utf8");
