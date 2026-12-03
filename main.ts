// Entry 3 for "The Alarm Clock's Funniest Excuse".
// The clock writes the one excuse it gives its owner, nothing else.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this script's own directory the sanctioned way, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const LINE =
  "I rang at 7 a.m. sharp \u2014 unfortunately, that was yesterday's 7 a.m.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate wants 1–100 characters, one line, not only whitespace.
if (LINE.length < 1 || LINE.length > 100 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`excuse line is invalid (${LINE.length} chars)`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Readability is best-effort here; the file is written either way.
}
