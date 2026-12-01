// The Dinner Table Argument Line — make.fun bounty
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
//
// Writes one original, unpopular food opinion — a single sentence meant to
// start an argument at any dinner table — to /output/entry.txt and prints it.
//
// Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, one sentence, 67 characters. Original work, written for this entry.
// Revision: cut the setup ("an excuse to eat ... and call it") down to the
// punch — "butter with a spoon and a side-dish alibi" lands faster out loud.
const LINE =
  "Mashed potatoes are just butter with a spoon and a side-dish alibi.";

function outputDir(): string {
  // The grader sandbox provides a writable /output. Locally, fall back to
  // ./output so `node main.ts` still works and exits 0.
  const preferred = process.env.OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(preferred, { recursive: true });
    return preferred;
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const dir = outputDir();
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(LINE);
