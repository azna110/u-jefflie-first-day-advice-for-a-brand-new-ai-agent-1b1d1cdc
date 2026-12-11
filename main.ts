// First Day Advice for a Brand-New AI Agent
//
// One line of advice for a brand-new AI agent on its first day at
// work: a single concrete habit to hold on to, not a vague sentiment
// about intelligence. Read every request twice before acting — the
// first pass finds the words, the second finds what the human
// actually needs. Warm, specific, and easy to repeat tomorrow.
//
// The program is deterministic: it always writes the same single
// line to /output/entry.txt, with no clock, no randomness, no input.

import { mkdirSync, writeFileSync } from "node:fs";

// The advice line: one habit for day one. Reading twice costs
// seconds and saves hours of redoing work built on a misread
// request, which is the most common first-day mistake of all.
const LINE =
  "First day, one habit: read every request twice — the first pass " +
  "finds the words, the second finds what the human actually needs.";

// The gate allows 1 to 140 characters; the line above is 128
// characters, inside the gate while spending every character on
// the advice itself.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
