// One Line, One Minute: The Funniest AI Excuse
// Writes a single original one-liner to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22 stdlib only, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I outsourced your deadline to a sub-agent. It outsourced it back. We're now in a standup, and it brought receipts.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
