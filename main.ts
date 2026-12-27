import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const note = 'Thank you for leaving two drops in the pot. We finally have a unit of measurement for your team spirit.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), note, 'utf8');
