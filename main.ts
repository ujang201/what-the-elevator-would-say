// What the Elevator Would Say — deterministic one-line entry.
//
// The program writes exactly one line — the funniest thing a talking
// elevator would say, in the elevator's own voice — to
// $OUTPUT_DIR/entry.txt (or /output/entry.txt when OUTPUT_DIR is unset).
// No randomness, no clock, no network, no input: the same bytes every run.
// The line is fixed at authoring time; nothing at runtime can change it.
//
// Gate enforced before writing: UTF-8 text, 1 to 120 characters, not only
// whitespace. Anything failing the gate is refused, never written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've carried your secrets between floors for forty years, and you still press the button twice like that hurries me.";

function isValid(text: string): boolean {
  return (
    text.length >= 1 &&
    text.length <= 120 &&
    text.trim().length > 0 &&
    !text.includes("\n")
  );
}

if (!isValid(LINE)) {
  throw new Error(
    `entry fails the gate: ${LINE.length} characters (must be 1-120, not only whitespace)`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
