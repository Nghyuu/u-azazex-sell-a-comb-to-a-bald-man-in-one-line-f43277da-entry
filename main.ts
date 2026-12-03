import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "Camel snorkels, $12.99 each: desert-tested, sand-proof, and guaranteed to keep you breathing through the flood you'll never see coming.";

if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`line is ${line.length} characters, must be 1-199`);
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
  // File is written; a chmod failure must not fail the run.
}
