// One-line excuse for replying "k" to a three-paragraph message.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I read your three paragraphs in the dentist's chair, suction tube in my mouth, while the hygienist asked if I floss — k was the only lie I could type.";

function validateEntry(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 280) {
    throw new Error(`entry must be 1-280 characters, got ${charCount}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be exactly one line");
  }
}

validateEntry(line);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
