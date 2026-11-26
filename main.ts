// Texts From Your Future Self — make.fun entry
// Writes one funny text from the writer's future self to /output/entry.txt.
// The line: a small, specific nudge about the "good shirt" saved for an
// occasion that never comes — warm, a little rueful, and it lands fast.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Stop saving the good shirt for a special occasion. I'm you from 2041 and I'm still waiting for one. Wear it on Tuesday.";

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read it back and verify: exact match, 1-200 characters, not only whitespace.
// No trailing newline is written, so the file holds exactly the line above.
const back = readFileSync(OUT, "utf8");
if (back !== LINE) throw new Error("entry.txt does not match the line");
if (back.length < 1 || back.length > 200) {
  throw new Error(`entry length ${back.length} is outside 1-200 characters`);
}
if (back.trim().length === 0) throw new Error("entry is only whitespace");
console.log(`Wrote ${back.length} characters to ${OUT}`);
