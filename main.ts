import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The GPS's one-line excuse (133 chars, verified) — cross-checked winner,
// replacing ChatGPT's "Best Float" (Gemini blind score 94/100, 3W-0L).
const ENTRY =
  "You selected Avoid Tolls and the map never labeled the customs lane. I saved you four dollars; next time, bring a passport to Target.";

const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

// Fail loudly instead of writing an entry the gate would reject.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}

// Write exactly ENTRY, byte-for-byte: no trailing newline, no extra text.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
