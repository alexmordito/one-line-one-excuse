// One Line, One Excuse — entry program (Node 22, standard library only).
// Writes one funny sentence — an excuse for a game studio delaying its
// biggest game yet again — to /output/entry.txt. Deterministic: the same
// text on every run, no network, no randomness.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "We've delayed the game again because the final boss unionised, and after reading his contract, management agrees he has a point.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");

// Local early warning only; the sealed gate decides.
if (ENTRY.length > 200) console.error(`gate: entry is ${ENTRY.length} chars (max 200)`);
