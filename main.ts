// Alarm clock, one line only.
// The clock rang, the pillow filed a noise complaint, and the law said stop.
// This program writes that line — exactly, with no trailing newline —
// to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// All paths anchor to this file's folder; the working directory is irrelevant.
const scriptDir = dirname(fileURLToPath(import.meta.url));

const configuredDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!configuredDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
const outDir = resolve(scriptDir, configuredDir);

const punchline =
  "I rang. Your pillow filed a noise complaint, so legally I had to stop.";

function publishLine(text: string): void {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // File permissions are best-effort; the entry is already on disk.
  }
}

publishLine(punchline);
