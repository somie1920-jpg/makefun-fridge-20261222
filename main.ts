import fs from "node:fs";
import path from "node:path";

// Exactly one funny line: the dating profile a fridge would write about
// its owner, based on what is inside it.
const entry =
  "About him: three mustards, no milk, a mystery container older than his last relationship, and spinach bought for the man he plans to become every Monday.";

export function validateEntry(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 180) {
    problems.push(`must be 1-180 characters, got ${line.length}`);
  }
  if (line.includes("\n")) problems.push("must be exactly one line");
  if (line !== line.trim()) problems.push("must not have surrounding whitespace");
  if (/ {2,}/.test(line)) problems.push("must not contain double spaces");
  if (line.includes("\t")) problems.push("must not contain tabs");
  if (!/[.!?]$/.test(line)) problems.push("must end with sentence punctuation");
  if (!/^About him:/.test(line)) problems.push("must read as a dating profile");
  if (!/mustards|spinach|container/.test(line)) {
    problems.push("must be based on what is inside the fridge");
  }
  if (/https?:|#/.test(line)) problems.push("must not contain URLs or hashtags");
  if (/^["']|["']$/.test(line)) problems.push("must not be wrapped in quotes");
  return problems;
}

const problems = validateEntry(entry);
if (problems.length > 0) {
  throw new Error(`Invalid entry: ${problems.join("; ")}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`Characters: ${entry.length} of 180`);
