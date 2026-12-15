// make.fun - The Honest Excuse
// One line to the boss: mini-story, specific numbers, twist at the end.
import fs from 'node:fs';
import path from 'node:path';

// Final: every day gets a number, the keyboard delivers the twist,
// and the last clause admits the report itself was finished on time.
const excuse =
  "Sorry it's late: 6 Monday meetings about this 2-hour report, " +
  '1 missing Finance number Tuesday, then at 11:47pm Wednesday I fell asleep ' +
  "cheek-down on the keyboard and woke at 7:12 to 214 pages of 'jjjjjj' " +
  '— the report was done; my face filed the extension.';

// The competition gate: UTF-8 text, 1-280 characters, not only whitespace.
if (!excuse.trim() || excuse.length < 1 || excuse.length > 280) {
  throw new Error(`Excuse must be 1-280 characters, got ${excuse.length}`);
}
if (excuse.includes('\n')) {
  throw new Error('Excuse must be one line');
}
const dir = process.env.OUTPUT_DIR || '/output';
fs.mkdirSync(dir, { recursive: true });
const out = path.join(dir, 'entry.txt');
fs.writeFileSync(out, excuse, 'utf8');
const written = fs.readFileSync(out, 'utf8');
if (written !== excuse) {
  throw new Error(`Wrote ${written.length} chars, expected ${excuse.length}`);
}
console.log(`Wrote excuse (${excuse.length} chars) to ${out}`);
console.log(excuse);
