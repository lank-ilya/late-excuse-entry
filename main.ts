// The Late-for-Work Excuse Contest, one line only
// A smart fridge that will not let its owner out of the kitchen until the
// meal-prep is agreed to — and it drives a harder bargain than the clients.
// One line, at most 120 characters, written to /output/entry.txt.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The excuse has to sound like something said straight-faced at the office
// door, with one concrete detail that sells it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function flag(name: string, fallback: string): string {
  const i = process.argv.indexOf(`--${name}`);
  if (i >= 0 && i + 1 < process.argv.length) return process.argv[i + 1]!;
  const eq = process.argv.find((a) => a.startsWith(`--${name}=`));
  return eq === undefined ? fallback : eq.slice(name.length + 3);
}

const excuse =
  "My smart fridge wouldn't let me out until I agreed to meal-prep — it drives a harder bargain than our clients.";

if (excuse.length < 1 || excuse.length > 120) {
  process.stderr.write(`line: line is ${excuse.length} characters, outside the 1-120 cap\n`);
  process.exit(1);
}

const outDir = flag('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), excuse);
process.stdout.write(`line: wrote ${join(outDir, 'entry.txt')} (${excuse.length} characters)\n`);
