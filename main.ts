// dawn-patrol-spf5000 — make.fun entry for the
// "Sell Sunscreen to a Vampire" bounty
// (u-azazex-sell-sunscreen-to-a-vampire-77171bae).
//
// The whole entry is one line selling sunscreen to a vampire: a
// product pitch for the night shift, where one coat turns sunrise
// from a funeral into a mild inconvenience you can brunch through.
//
// The program writes that line to /output/entry.txt, where the sealed
// gate checks it is UTF-8 text of 1 to 199 characters. The pitch
// sells by reframing the vampire's fatal problem as a scheduling
// annoyance — and brunch is the benefit, not the burn.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Dawn Patrol SPF 5000: sunscreen brewed for the night shift \u2014 one coat turns sunrise from a funeral into a mild inconvenience you can brunch through.";

// Where the entry goes: /output in the grader, MAKEFUN_OUTPUT_DIR anywhere else.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
