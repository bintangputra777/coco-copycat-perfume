// The Coco Mademoiselle Copycat Perfume Recipe Contest —
// u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186
// An original inspired-by blend from the public notes only (Sicilian
// orange, bergamot / May rose, jasmine, lychee / patchouli, vetiver,
// vanilla, white musk) — not the commercial formula. Judged on clarity,
// truth to the notes, ease for a beginner, and being its own idea.
// Gate: 1-800 characters. Winner of 12 recipe drafts tournament-tested
// for a beginner actually being able to mix it from the text alone.
const ENTRY = [
  "Citrus-Rose Musk (inspired-by, not the original) — makes 30 ml.",
  "You need: a 30 ml dark glass spray bottle, 24 ml perfumer's alcohol (or 190-proof vodka), a small funnel, fragrance oils.",
  "Add oils to the bottle, base first: patchouli 0.9 ml, vetiver 0.3, vanilla 0.4, white musk 0.2; then rose 0.9, jasmine 0.6, lychee 0.6; last bergamot 1.2, Sicilian orange 0.9 (6 ml oils = 20%).",
  "Top up with the alcohol, cap, shake 30 seconds. Rest somewhere dark and cool 14 days, shaking daily — the citrus softens and the rose-musk base blooms.",
  "Patch-test on skin first; keep away from flame. Bright orange opening, rosy heart, clean patchouli-musk dry-down.",
].join("\n");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Self-check against the sealed gate (UTF-8, 1-800 chars) so a future
// edit can never ship an invalid entry silently.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 800 || ENTRY.trim() === "") {
  throw new Error(`entry violates the 1-800 character gate (${chars} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
