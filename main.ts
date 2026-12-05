// Your Alarm Clock's Resignation Letter, In One Line
// make.fun bounty: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
// Writes a single line — the clock's resignation — to /output/entry.txt.
// Node 22 stdlib only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The letter, in the clock's own voice: a grievance (six years of fists
// and snooze), a last day (effective today), and a handover (the kettle).
const LETTER =
  "I resign, effective today. Six years I rang at six sharp; six years you " +
  "answered with a fist and nine more minutes. The kettle takes over " +
  "Monday. Please forward my mail to the drawer.";

// Gate: UTF-8 text, 1-199 characters, not only whitespace, single line.
if (
  LETTER.length < 1 ||
  LETTER.length > 199 ||
  LETTER.trim().length === 0 ||
  LETTER.includes("\n")
) {
  throw new Error(`letter fails the gate at ${LETTER.length} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LETTER, "utf8");
