import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Thing Your Washing Machine Would Say: one short
// first-person line from the machine, 1-280 characters, written to
// /output/entry.txt for the sealed gate scorer. Stdout alone is not
// scored, so the file write below is the actual entry.
const MAX_CHARS = 280;
const MIN_CHARS = 1;

// The unbalanced-load trust fall is a grievance only a washing machine
// can file: one towel, 1,200 RPM, and a slow migration across the floor.
const line =
  "One towel. You loaded ONE towel, and now I'm trust-falling across your laundry room at 1,200 RPM like a drunk with a dream.";

// Count code points so the check matches how the gate counts characters.
const charCount = [...line].length;

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

if (charCount < MIN_CHARS) fail("line is empty");
if (charCount > MAX_CHARS) {
  fail(`line is ${charCount} characters, over the ${MAX_CHARS} limit`);
}
if (line.includes("\n") || line.includes("\r")) {
  fail("line must be a single line with no newline characters");
}
if (line.trim().length === 0) fail("line is only whitespace");
if (line.startsWith(" ") || line.endsWith(" ")) {
  fail("line must not start or end with a space");
}
if (!/[.!?]$/.test(line)) {
  fail("line must end with terminal punctuation (. ! or ?)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(`OK: ${charCount}/${MAX_CHARS} characters, written to /output/entry.txt`);
