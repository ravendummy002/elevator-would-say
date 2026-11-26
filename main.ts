// What the Elevator Would Say — one line in the voice of an
// elevator that has had enough. make.fun entry for
// u-eager-stork-81-9647-what-the-elevator-would-say-90844958.
// Writes the line, one line, to /output/entry.txt.
//
// The line is funny because the elevator's complaint is about
// manners: 14 years of going up and down, and nobody has ever
// asked how it is. "The doors close. So do I." is the elevator
// closing itself off — the machine version of giving up.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Going up? I have gone up and down for 14 years and nobody has ever asked how I am. The doors close. So do I.";

const MAX = 120;

if (line.length < 1 || line.length > MAX) {
  throw new Error(`line must be 1-${MAX} characters; got ${line.length}`);
}
if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
