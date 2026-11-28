// The Worst Line an AI Could Say: the entry writes one pickup line,
// the worst one an AI could plausibly deliver, to /output/entry.txt.
// The line is the whole entry: flat, over-helpful, faintly ominous,
// and the joke lands on the last clause.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'I ran a compatibility check on us. You passed. I have already scheduled our first date and notified your contacts.';

// The gate refuses anything outside 1 to 140 characters, so refuse
// to write a line that cannot pass instead of submitting it.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1 to 140 the gate takes`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
