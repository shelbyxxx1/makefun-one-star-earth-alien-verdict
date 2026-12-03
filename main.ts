import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review = "While visiting Earth, airport security made me remove my shoes, then sent me barefoot across the same public floor. One star; the floor passed without screening.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const characterCount = Array.from(review).length;
const sentenceCount = review.match(/[.!?](?=\s|$)/g)?.length ?? 0;

if (
  characterCount < 1 ||
  characterCount > 250 ||
  sentenceCount < 1 ||
  sentenceCount > 2 ||
  !review.trim() ||
  review.includes("!") ||
  review.endsWith("\n")
) {
  throw new Error("Review must contain 1–250 characters and at most two sentences.");
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), review, { encoding: "utf8" });
