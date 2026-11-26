// The Worst Line an AI Could Say — entry v2
// One pickup line (107 characters) written to /output/entry.txt.
// The gate requires UTF-8 text of 1-140 characters, not only whitespace,
// so the program refuses to write anything outside that range.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have sent you a calendar invite for our date. It repeats weekly until you decline or I am decommissioned.";

// Count code points, not UTF-16 units, so the check matches the gate.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`pickup line must be 1-140 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("pickup line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
