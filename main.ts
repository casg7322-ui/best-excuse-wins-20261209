// Best Excuse Wins — one line: the funniest excuse for missing a deadline.
// Writes the line to entry.txt in the output directory and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 4:58 I sent it to the family group chat instead of the client, where it got 14 likes, three fire emojis, and zero signatures.";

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
