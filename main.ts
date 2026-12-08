import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const source = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot', 'BOUNTY.json');
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const contents = readFileSync(source, 'utf8');
const manifest = JSON.parse(contents);
if (!Array.isArray(manifest.bounties) || manifest.bounties.length === 0) {
  throw new Error('The bounty list must not be empty');
}
if (manifest.bounties.some((url: unknown) => typeof url !== 'string' || !url.startsWith('https://make.fun/bounty/'))) {
  throw new Error('Each bounty must have a make.fun bounty URL');
}
mkdirSync(destination, { recursive: true });
writeFileSync(resolve(destination, 'BOUNTY.json'), contents);
