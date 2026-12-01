// Entry for u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334:
// writes one original excuse for skipping a meeting to /output/entry.txt.
// Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One short original excuse for skipping a meeting.
// Creative choice: the excuse escalates a mundane mishap (cat on keyboard)
// into a performance review — the cat did the job better, so the human
// concedes the seat. The humour comes from treating the absurd outcome as
// a reasonable, even gracious, decision.
const line =
  "Sorry — my cat sat on my keyboard, joined the last meeting as me, and frankly did a better job, so I'm letting her keep the seat.";

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 140, `entry.txt gate is 1-140 characters; this excuse is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Revision: read the file back and verify it holds exactly the line we
// intended, so a silent write failure can never reach the judge.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt does not match the intended line");
console.error(`wrote entry.txt: ${line.length} characters (gate 1-140)`);
