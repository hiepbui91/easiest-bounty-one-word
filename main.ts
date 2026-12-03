// The Easiest Bounty in the World — one word, nothing else.
// "syzygy": three bodies in a line — rare, strange, beautiful, and
// powerful in a single breath. No explanation needed; it stands alone.
// Writes exactly one word to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "syzygy";

// Guard: the entry must be exactly one word, no extra whitespace or punctuation.
if (!/^[A-Za-z]+$/.test(word)) throw new Error("entry must be a single word");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word + "\n", "utf8");
