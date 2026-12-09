// Best Excuse Wins — one line: the funniest excuse for missing a deadline.
// Writes the line to entry.txt in the output directory and nothing else.
//
// v2 mechanism: the workbook went out at 4:59 with the salary tab still in
// it — a hidden-tab exposure nobody can unsend. The consequence escalates
// in three beats (the report, everyone's pay, and mine), and the last two
// words turn a workplace disaster into a confession.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I sent the workbook at 4:59 with the salary tab still in it. The client got the report, everyone's pay, and mine.";

function validate(line: string): void {
  const total = line.length + 1; // trailing newline counts toward the gate
  if (total < 1 || total > 140) {
    throw new Error(`entry.txt must be 1-140 characters, got ${total}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry.txt must be a single line");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length + 1} chars incl. newline)`);
