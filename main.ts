// Weirdest Job Title: Blind Judge Showdown
// Writes a single job title to /output/entry.txt. The title must be
// 1-60 UTF-8 characters, nothing else — the sealed scorer gates on that.

import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Chief Vibes Officer at a Funeral Home";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 60 characters,
// not only white space. Refuse to write anything that would fail it.
function checkTitle(title: string): void {
  const length = [...title].length;
  if (length < 1 || length > 60 || title.trim().length === 0) {
    throw new Error(`entry must be 1-60 characters, got ${length}`);
  }
}

function main(): void {
  checkTitle(TITLE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", TITLE, "utf8");
}

main();
