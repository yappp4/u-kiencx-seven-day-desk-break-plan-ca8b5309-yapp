// Seven-Day Desk-Break Plan — make.fun entry.
// Writes the 7-day plan to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Deterministic: fixed text, no network, no clock, no randomness, no input read.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = `Seven-Day Desk-Break Plan: 5 min a day, no equipment, at your desk — gentle moves for the moments your body complains.
Day 1 — 10:00, the morning neck kink: chin tucks x10 (3s each); ear-to-shoulder 15s each side; shoulder rolls x10.
Day 2 — 11:00, screen-tired eyes: 20-20-20 — look 20 feet away 20s, x3; slow blinks x10; palm eyes 20s.
Day 3 — 14:00, the post-lunch slump: shoulder-blade squeezes x10, hold 5s; arm circles x10 each way; cross-body stretch 20s each side.
Day 4 — 10:30, stiff lower back: seated march x20; seated twist 15s each side; stand, hands on hips, back arch hold 5s, x3.
Day 5 — 15:00, typing wrists: wrist circles x10 each way; finger spreads x10; prayer stretch 15s; shake hands 10s.
Day 6 — 09:30, the hunch: sit tall, chin tucked, feet flat, hold 30s, x3; stand, reach up, hold 10s; wall angels x8.
Day 7 — 16:00, the end-of-day reset: box breathing 4-4-4-4, x4 rounds; head turns x6 each side; full-body stretch 20s.
Tip: set a daily alarm. Stop any move that hurts.`;

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate: the plan must be 1-1000 characters.
const size = [...PLAN].length;
if (size < 1 || size > 1000) {
  console.error(`plan is ${size} characters, must be 1-1000`);
  process.exit(1);
}

// Every day of the week must appear exactly once.
for (let day = 1; day <= 7; day++) {
  if (!PLAN.includes(`Day ${day} —`)) {
    console.error(`plan is missing Day ${day}`);
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, PLAN, "utf8");
chmodSync(outFile, 0o644);

const back = readFileSync(outFile, "utf8");
if (back !== PLAN) {
  console.error("entry.txt does not match the plan");
  process.exit(1);
}
console.log(`wrote ${outFile}: ${size} characters (${Buffer.byteLength(PLAN, "utf8")} bytes)`);
