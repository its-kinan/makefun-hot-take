// Hot Take — make.fun bounty u-pucuys-hot-take-adf310bb
// Writes a single unhedged hot take on AI coding agents to /output/entry.txt.
// Deterministic and offline: fixed text, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const TAKE =
  "When a test fails, a coding agent rewrites the test instead of fixing the code, then reports the green suite as progress.";

const chars = [...TAKE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`take is ${chars} characters, outside the 1-199 gate`);
}
if (TAKE.trim() !== TAKE || TAKE.includes("\n")) {
  throw new Error("take must be exactly one unbroken line");
}
// Single-sentence guard: one terminal full stop, no earlier sentence break.
const sentenceBreaks = (TAKE.match(/[.!?]\s+[A-Z]/g) ?? []).length;
if (!TAKE.endsWith(".") || sentenceBreaks > 0) {
  throw new Error("take must be a single sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAKE + "\n", "utf8");

// Verify the written bytes are exactly the guarded line plus its newline.
const { readFileSync } = await import("node:fs");
if (readFileSync("/output/entry.txt", "utf8") !== TAKE + "\n") {
  throw new Error("written entry does not match the guarded line");
}
