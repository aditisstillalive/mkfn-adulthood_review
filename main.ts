// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes one store-review sentence about being an adult to /output/entry.txt.
// Gate: UTF-8, 1..160 characters, not only white space. Brief: at most 25 words, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Two stars: nobody can stop me having cake for dinner anymore, but nobody else buys the cake either. Would not recommend.";

const MAX_CHARS = 160;
const MAX_WORDS = 25;

function checkGate(text: string): void {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`review is ${chars} chars; gate allows 1..${MAX_CHARS}`);
  if (words > MAX_WORDS) throw new Error(`review is ${words} words; brief allows ${MAX_WORDS}`);
  if (text.trim().length === 0) throw new Error("review is only white space");
  if (/[\r\n]/.test(text)) throw new Error("review must be a single line");
}

checkGate(REVIEW);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`wrote ${[...REVIEW].length} chars, ${REVIEW.split(/\s+/).length} words to ${join(outDir, "entry.txt")}`);
