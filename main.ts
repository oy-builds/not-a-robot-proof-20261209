import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Final line: sharper turn of phrase — I moved the chair to stop
// stubbing my toe on it, stubbed my toe on it anyway, and blamed the
// chair. Self-defeating logic plus a bodily memory an AI cannot own.
const entry =
  "I stubbed my toe on the same chair leg I moved yesterday to stop stubbing my toe on, and I still blamed the chair.";

const words = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 250 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1-250 gate`);
}
if (words > 25) {
  throw new Error(`entry has ${words} words, over the 25-word limit`);
}
if (entry.trim().split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("entry must be a single sentence");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars (${words} words) to ${outPath}`);
