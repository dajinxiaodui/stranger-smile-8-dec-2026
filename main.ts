// Entry for u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083:
// writes one sentence meant to make a complete stranger smile to
// /output/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original sentence. The warmth is a compliment paid to a stranger's
// character; the wit is in the specificity — picturing them as the kind of
// person who waves at dogs from a car window, a small, harmless, charming
// habit that instantly paints them as kind. It flatters without being
// creepy, and the deadpan "I respect that deeply" lands the joke.
const line =
  "You have the exact energy of someone who waves at dogs from the car window, and I respect that deeply.";

// Gate: entry.txt must be UTF-8 text of 1 to 280 characters, not only
// whitespace, a single sentence, no links, no wallet addresses — an entry
// outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 280, `entry.txt gate is 1-280 characters; this sentence is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.ok(!/https?:\/\//.test(line), "entry must contain no links");
assert.ok(!/\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/.test(line), "entry must contain no wallet addresses");
assert.equal(line.trim().split(/[.!?]/).filter(Boolean).length, 1, "entry must be a single sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: confirm what was written is exactly the line
// we intended, still inside the gate, and a single line.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt read-back does not match the sentence");
assert.equal(written.trim().split("\n").length, 1, "entry.txt must be a single line");
assert.ok(written.trim().length >= 1 && written.trim().length <= 280, "entry.txt read-back outside the 1-280 character gate");
assert.ok(written.trim().endsWith("."), "a one-sentence entry must end with a full stop");
console.error(`wrote ${outPath}: ${written.trim().length} characters, 1 sentence`);
