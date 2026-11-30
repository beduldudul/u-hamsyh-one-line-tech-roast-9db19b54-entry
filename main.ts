import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Tech Roast: a single line roasting technology / AI.
// Winner of the 8-candidate quality gate (9.5/10): the phone invents a person
// who does not exist — concrete quoted text, genuine surprise, clean final beat.
const LINE =
  "My phone autocorrected 'see you soon' to 'see you, Susan' — I've never met a Susan.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
