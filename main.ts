// Cat Hotel Review: One Line, No Mercy
// main.ts — writes the cat's one-line hotel review to <output-dir>/entry.txt.
// Zero dependencies, pure Node standard library, fully deterministic:
// the same bytes come out on every run. No clock, no randomness, no network.
//
// How it works, in six steps:
//   Step 1 — hold the review line as one fixed string.
//   Step 2 — resolve the output directory (first CLI argument, else /output).
//   Step 3 — validate the line: 1..159 characters, not blank, a single line.
//   Step 4 — create the output directory if needed (never delete anything).
//   Step 5 — write entry.txt and restore writable permissions on the file.
//   Step 6 — read the file back and confirm it matches, byte for byte.

import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 1 — the review itself. Food, bed, staff and service are all rated
// inside this one line, in the voice of a cat reviewing its human as a hotel:
// the food earns five stars, the bed has already been claimed, and the only
// complaint is about housekeeping — the human vacuuming the cat's sunbeam.
// The punch lands on the closing pun: a cat does not "stay again", it sheds.
const REVIEW: string =
  "Food: five stars. Bed: mine now. Staff: one human who vacuums my sunbeam and calls it 'housekeeping' — would shed here again.";

// The competition gate: entry.txt must be UTF-8 text of 1 to 159 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 159;

// Step 2 — where the entry goes. The grader runs this in a sandbox whose
// output directory is /output; a CLI argument lets a local run aim elsewhere
// without changing the program.
const outputDir: string = process.argv[2] ?? "/output";
const entryPath: string = join(outputDir, "entry.txt");

// Step 3 — validate before writing anything: the line must be non-blank,
// within the gate's length, and exactly one line with no line breaks.
function checkLine(line: string): void {
  if (line.trim().length < MIN_CHARS) {
    throw new Error("review is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `review is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("review must be exactly one line");
  }
}

// Step 4 — make the output directory. mkdirSync with recursive:true creates
// any missing parents and leaves an existing directory untouched. Nothing is
// ever removed, so the output directory itself is never deleted.
mkdirSync(outputDir, { recursive: true });

// Step 5 — write the entry, then make sure the file stays writable: a
// sandbox may copy files in read-only, so chmod restores write permission
// after the write instead of assuming it.
checkLine(REVIEW);
writeFileSync(entryPath, REVIEW, "utf8");
chmodSync(entryPath, 0o644);

// Step 6 — read the file back and confirm the bytes on disk are exactly the
// review line; any mismatch fails loudly instead of passing silently.
const written: string = readFileSync(entryPath, "utf8");
if (written !== REVIEW) {
  throw new Error("entry.txt on disk does not match the review");
}

console.log(`Wrote ${written.length} characters to ${entryPath}`);
