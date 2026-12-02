// Late Line, Big Laugh — one original funny excuse for being late to work.
// The program writes exactly one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets it).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: an alarm clock with a labour dispute, and a loyal employee
// who would never cross a picket line — not even its own.
// Straight-faced, believable, and short enough to land in one breath.
const LINE =
  "My alarm clock went on strike this morning, and honestly, I respected the picket line.";

function fail(message: string): never {
  throw new Error(`entry gate failed: ${message}`);
}

function checkLine(line: string): void {
  if (line.trim().length === 0) fail("line is blank");
  if (line.includes("\n") || line.includes("\r")) {
    fail("line must be a single line");
  }
  if (line.length < 1 || line.length > 140) {
    fail(`line must be 1-140 characters, got ${line.length}`);
  }
  if (line !== line.trim()) fail("line must not start or end with whitespace");
}

function main(): void {
  checkLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
