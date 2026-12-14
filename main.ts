import { mkdirSync, writeFileSync } from "node:fs";

// Believable lateness, escalated: one hidden shoe, three left ones, three different years.
const line =
  "Sorry, my toddler hid one shoe, then helpfully brought me three left ones from three different years.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
