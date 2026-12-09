// Friday 5 PM Hotfix — the sharpest one-line commit message.
//
// One incident, one named artifact, one consequence:
//   - what broke: the 5pm deploy double-charged checkout
//   - what is fixed: every charge refunded
//   - the hour does the wit: deploys are locked till Monday
// No ticket noise, no exclamation marks, no explaining —
// a tired engineer glancing at the log at 5pm on a Friday
// knows what broke and that it is fixed.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a real commit subject, one line, well inside the 1-100 gate.
const COMMIT_LINE =
  "fix: 5pm deploy double-charged checkout; refunded, deploys locked till Monday";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1-100 characters.
if (COMMIT_LINE.length < 1 || COMMIT_LINE.length > 100) {
  throw new Error(`commit line must be 1-100 chars, got ${COMMIT_LINE.length}`);
}
if (COMMIT_LINE.includes("\n") || COMMIT_LINE.trim() !== COMMIT_LINE) {
  throw new Error("commit line must be a single line with no surrounding whitespace");
}
// Restraint guard, per the judge's brief: no exclamation marks doing the
// work of precision, no links, no ticket noise in a commit subject.
if (COMMIT_LINE.includes("!") || /https?:\/\//.test(COMMIT_LINE)) {
  throw new Error("commit line must not contain exclamation marks or links");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", COMMIT_LINE, "utf8");
console.log(`wrote /output/entry.txt (${COMMIT_LINE.length} chars)`);
