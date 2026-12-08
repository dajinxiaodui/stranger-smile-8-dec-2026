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
// whitespace, exactly one sentence, no links, no wallet addresses — an
// entry outside the gate is never judged. The single-sentence check is
// strict on purpose: exactly one sentence-terminating mark in the whole
// string, and it must be the final character, so abbreviations, decimal
// points, ellipses and a second clause masquerading as a sentence all
// fail loudly instead of slipping through.
assert.equal(line, line.trim(), "entry must have no leading or trailing whitespace");
assert.ok(!/\s{2,}/.test(line), "entry must contain no runs of multiple spaces");
assert.ok(!line.includes("\n") && !line.includes("\r"), "entry must be a single line");
assert.ok(line.length >= 1 && line.length <= 280, `entry.txt gate is 1-280 characters; this sentence is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.ok(!/https?:\/\//.test(line), "entry must contain no links");
assert.ok(!/\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/.test(line), "entry must contain no wallet addresses");
const terminators = line.match(/[.!?]/g) ?? [];
assert.equal(terminators.length, 1, `entry must contain exactly one sentence terminator; found ${terminators.length}`);
assert.ok(/[.!?]$/.test(line), "entry must end with its single sentence terminator");
assert.ok(!/[.!?]/.test(line.slice(0, -1)), "entry must contain no sentence terminator before its final character");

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
assert.equal((written.trim().match(/[.!?]/g) ?? []).length, 1, "entry.txt read-back must contain exactly one sentence terminator");
assert.ok(written.trim().endsWith("."), "a one-sentence entry must end with a full stop");
console.error(`wrote ${outPath}: ${written.trim().length} characters, 1 sentence`);
