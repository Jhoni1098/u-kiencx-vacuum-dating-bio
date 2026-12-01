// Funniest Robot Vacuum Dating Bio — make.fun entry
// u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
// Node 22+, no dependencies, no network.
// Writes one line to /output/entry.txt (no trailing newline) and prints it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a vacuum that has mapped the whole home still loses the
// remote — the machine's superpower (perfect floor plan) fails at the
// one thing a partner would actually care about, and the punchline
// turns losing things into a proposal.

const BIO =
  "I mapped every inch of your flat and I still can't find the remote. Marry me and we'll lose it together.";

// Gate self-check (competition gate: UTF-8, 1-160 chars, one line,
// not only white space). Fail loudly rather than write an invalid entry.
const chars = [...BIO];
if (
  BIO.length < 1 ||
  BIO.length > 160 ||
  BIO.includes("\n") ||
  BIO.trim().length === 0
) {
  throw new Error(
    `Bio fails the gate: ${BIO.length} chars, single-line=${!BIO.includes("\n")}`,
  );
}
void chars;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BIO, "utf8");
console.log(BIO);
