import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The entry lives next to this file; resolve paths from here, never cwd.
const here = dirname(fileURLToPath(import.meta.url));
void here;

// Output contract: exactly one sales line, 1-199 UTF-8 characters,
// written with no trailing newline to entry.txt in $MAKEFUN_OUTPUT_DIR.
// The pitch names the product, states a price, and plays the absurdity
// dead straight, with the joke landing in the final few words.
const LINE =
  "Umbrellas for mermaids, $24.99 \u2014 windproof, rustproof, and guaranteed to keep you dry, because the ocean is no excuse to get wet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // File permissions are best-effort; the written bytes are what matter.
}
