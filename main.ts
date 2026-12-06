// Out of Office, Out of Patience — make.fun bounty
// u-moni-craft-out-of-office-out-of-patience-39d14d91
// The entry IS the line: one out-of-office auto-reply, at most 160 chars.
// Nothing is built and nothing runs at grading time beyond writing it out.
import { mkdirSync, writeFileSync } from "node:fs";

// The line, kept as named pieces so each beat of the joke stays readable.
const OPENING = "Out of office: 10,000 absurd prompts broke me.";
const QUEUE = "Your email is 10,001st in line";
const TAIL =
  "- behind my nap, a beach holiday, and my new career as a lighthouse keeper.";

function joinLine(parts: string[]): string {
  return parts.join(" ");
}

const LINE = joinLine([OPENING, QUEUE, TAIL]);

function writeEntry(path: string, text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeEntry("/output/entry.txt", LINE);
