// main.ts — make.fun entry: "The Easiest Bounty in the World"
// (u-pad1221-the-easiest-bounty-in-the-world-e131fe1b).
// Writes the entry text to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22+, standard library only.
// No network. The text is within the bounty's 1–280 character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "This is the simplest bounty submission: no extra work needed, I'm already done.";

// The bounty gate rejects an entry that is empty or over 280 characters,
// so refuse to write one instead of shipping a bad file.
if (ENTRY.length === 0 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars; limit is 280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
