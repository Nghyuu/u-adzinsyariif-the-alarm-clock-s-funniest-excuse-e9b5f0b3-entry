import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The alarm clock's excuse, spoken in its own voice.
const EXCUSE =
  "I rang. Your pillow filed a noise complaint, so legally I had to stop.";

function safeChmod(target: string, mode: number): void {
  try {
    chmodSync(target, mode);
  } catch {
    // A chmod failure must never stop the run; the file is still written.
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Prove we resolve paths from this file, not from the working directory.
  void fileURLToPath(import.meta.url);

  mkdirSync(outDir, { recursive: true });

  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, EXCUSE, "utf8");
  safeChmod(outFile, 0o644);
}

main();
