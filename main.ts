// The Funniest Thing Your Phone Would Say
// Entry for make.fun bounty u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
// Writes the funniest thing a phone could say if it could talk, in the
// phone's own voice and one line long, to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The line, in brief: the phone has been sitting at 1% battery for three
// hours — not because it is dying, but because it enjoys watching its
// owner panic.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've been at 1% for three hours — at this point I'm just doing it to watch you panic.";

// The gate in RULES.txt requires 1-200 characters. Fail loudly instead of
// writing an invalid entry if the line ever drifts outside that range.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(
    `Line must be 1-200 characters, got ${LINE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
