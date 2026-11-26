// A warm, funny family scene, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. The output is byte-identical on every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Dad finally fixed the Wi-Fi by unplugging it, waiting ten seconds, and plugging it back in — the exact thing he yelled at us for suggesting. Mom pretended not to notice. We all pretended he was a genius.';

// The competition gate for this entry: one or two lines, 1 to 280 characters.
const LIMIT = 280;

function checkEntry(line: string, limit: number): void {
  if (line.length < 1 || line.length > limit) {
    console.error(`entry is ${line.length} characters, outside the 1-${limit} range`);
    process.exit(1);
  }
}

checkEntry(LINE, LIMIT);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// No trailing newline: entry.txt holds exactly the scene, byte for byte.
