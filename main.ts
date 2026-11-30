// tech-roast-9db19b54: a one-line roast of AI. This program writes that
// single line to /output/entry.txt, where the gate reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The roast: the AI apologises for a wrong answer, then — the surprise
// turn — confidently invents a second wrong one instead of checking.
// The punchline lands on the model itself: the only intern in history
// promoted for the very thing it got wrong. Specific (hallucination +
// apology), recognisable, no printer/robot/cloud cliche.
const MAX_CHARS = 160;

const LINE =
  'My AI apologised for its wrong answer, then confidently invented a second one \u2014 the only intern in history promoted for failing upward.';

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.includes('\n')) {
  console.error(`entry line must be a single line of 1-${MAX_CHARS} chars`);
  process.exit(1);
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
