// The Alarm Clock's Funniest Excuse — entry 2
//
// A one-liner spoken by the clock itself: the snooze button has unionised,
// so the clock could only ring once before the vote went against its owner.
// The program writes that single line to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, exactly as the clock would say it. One line, no trailing
// newline, well inside the 100-character cap.
const LINE =
  "The snooze button unionised overnight. I rang once; the vote went against you.";

// The grader hands us the output directory through the environment.
// Refuse to guess a location: without it, there is nowhere safe to write.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Make sure the output directory exists, creating parents as needed.
// The directory itself is never removed, moved, or re-permissioned.
mkdirSync(outDir, { recursive: true });

// Write the line as UTF-8 text with no trailing newline, so the file
// holds exactly the excuse and nothing else.
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");

// Make the file readable; a failure here is not fatal to the entry.
try {
  chmodSync(outFile, 0o644);
} catch {
  // Leave the file as written if its permissions cannot be adjusted.
}
