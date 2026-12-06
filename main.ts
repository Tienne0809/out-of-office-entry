// Out of Office, Out of Patience — make.fun bounty
// u-moni-craft-out-of-office-out-of-patience-39d14d91
// The entry IS the line: one out-of-office auto-reply, at most 160 chars.
// Nothing is built and nothing runs at grading time beyond writing it out.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Out of office: 10,000 absurd prompts broke me. Your email is 10,001st in line - behind my nap, a beach holiday, and my new career as a lighthouse keeper.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
