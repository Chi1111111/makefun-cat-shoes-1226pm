// The Funniest One-Line Excuse for Being Late Because Your Cat Sat on Your Shoes
// — make.fun entry generator. Writes the one-line excuse to entry.txt and prints JSON.
// No dependencies. Run with Node.js 22.6+ (type stripping handles .ts):
//   node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Revised with concrete detail: both shoes occupied, paws tucked, and the
// escalating hostage situation (she sat on the keys last time).
const entry =
  "Sorry I'm late: my cat is asleep across both shoes, paws tucked, unblinking; last time I moved her, she sat on my keys. Negotiations continue.";

const MAX_CHARACTERS = 159;
if (entry.length === 0 || entry.length > MAX_CHARACTERS) {
  throw new Error(`Entry must be 1-${MAX_CHARACTERS} characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (entry.trim() !== entry) {
  throw new Error("Entry must be trimmed");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(JSON.stringify({ entry, characters: entry.length }));
