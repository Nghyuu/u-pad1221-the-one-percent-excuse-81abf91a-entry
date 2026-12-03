import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One Percent Excuse — "The Resignation Letter"
// A laptop hands in its notice as its battery dies at one percent.

const line =
  "This laptop hereby resigns \u2014 my battery has been dying at one percent since lunch, and your 'one more tab' was the last straw.";

// The gate: one line, 1–200 characters, not only whitespace.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error("entry must be 1 to 200 non-blank characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort; the entry text is what matters.
}
