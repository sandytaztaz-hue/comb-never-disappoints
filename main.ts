// Sell a Comb to a Bald Man in One Line — one-line entry.
//
// A tiny runner: it checks the sales pitch against the brief's
// limits, then drops it into entry.txt exactly as written, with no
// trailing newline and nothing else, and reads it back to be sure.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Only $5 — and for a man with no hair, that's the point: zero tangles, zero bad hair days, and it doubles as a back scratcher. Buy the comb that can never disappoint you."; // sharpened: price leads, two-sentence snap
const LIMIT = 199;

function die(why: string): never {
  throw new Error(why);
}

if (ENTRY.length === 0 || ENTRY.length > LIMIT) {
  die(`entry must be 1-${LIMIT} characters, got ${ENTRY.length}`);
}
if (/[\r\n]/.test(ENTRY)) {
  die("entry must stay on one line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(dir)) {
  mkdirSync(dir, { recursive: true });
}
const file = `${dir}/entry.txt`;
writeFileSync(file, ENTRY, "utf8");
if (readFileSync(file, "utf8") !== ENTRY) {
  die("entry.txt came back different from the line");
}
