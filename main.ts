// Your Umbrella Broke in the Rain: the umbrella's own one-sentence excuse.
// Revision: end on the meeting it was hurrying to, not on the puddle.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "I did not quit in the rain; I resigned after six years without a day off, and the puddle outside your office accepted my notice before your nine o'clock meeting.";

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("line must be one line of 1-200 characters");
}
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
