// The Easiest Bounty in the World — exactly one word.
//
// Entry: "gobsmacked" — struck dumb with amazement, mouth agape.
// Why this word: it lands in one breath as a bodily reaction the reader
// feels in their own face (humor + power + surprise), it carries a full
// charge of shock rather than filler, it is a fresh choice rather than
// the crowded beautiful-word shelf, and it stands alone — gob + smacked
// explains itself with no glossary. Ten bytes, one lowercase ASCII word.
// Coordinator swap (4 Dec 2026): two-judge proxy duels (60 verdicts)
// ranked gobsmacked above the builder's first pick moonbow (head-to-head
// 4-0; vs field references 14-2 against moonbow's 12-4); challenger
// words flummox/gardyloo/sundog all lost to gobsmacked and to the field
// leader defenestration. Moonbow is kept as the Force_Last reserve.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "gobsmacked";

// Gate self-check: 1-280 code points, exactly one word (no inner
// whitespace, trim equals entry), not whitespace-only.
const codePoints = [...entry].length;
if (codePoints < 1 || codePoints > 280) {
  throw new Error(`entry length out of gate: ${codePoints} code points`);
}
if (entry.trim() !== entry || /\s/.test(entry)) {
  throw new Error("entry must be exactly one word with no whitespace");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
// No trailing newline: the judged bytes are the word alone.
writeFileSync(outputPath, entry, "utf8");

// Read-back verify: bytes on disk must equal the entry exactly —
// any drift (newline, encoding) would change the judged word.
const written = readFileSync(outputPath, "utf8");
if (written !== entry) {
  throw new Error("read-back mismatch: entry.txt does not equal entry");
}

console.log(`entry: ${entry}`);
console.log(`code points: ${codePoints}`);
console.log(`bytes: ${Buffer.byteLength(entry, "utf8")}`);
console.log(`written to: ${outputPath}`);
