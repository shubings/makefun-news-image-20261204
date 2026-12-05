// Entry program for the make.fun one-day news image bounty
// news-image-20261204 (Node 22, standard library only).
//
// The repository ships entry.png, a 1024x1024 image summing up the world
// news of Friday 4 December 2026. This program copies that file to
// /output/entry.png (MAKEFUN_OUTPUT_DIR stands in for /output outside the
// grader's container). The image is located via MAKEFUN_BOT_DIR when set,
// otherwise beside this file. Before copying, the program checks the gate's
// limits (PNG by first bytes, at most 1 MiB, at most 1024x1024) so a bad
// file fails here rather than at the gate. Copying fixed bytes is
// deterministic: two runs write identical output.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1048576;
const MAX_EDGE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'entry.png');

const image = readFileSync(source);
if (image.length === 0 || image.length > MAX_BYTES) {
  throw new Error(`entry.png is ${image.length} bytes; the limit is ${MAX_BYTES}`);
}
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < signature.length; i++) {
  if (image[i] !== signature[i]) {
    throw new Error('entry.png does not start with the PNG signature');
  }
}
if (image.toString('ascii', 12, 16) !== 'IHDR') {
  throw new Error('entry.png has no IHDR chunk');
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width > MAX_EDGE || height > MAX_EDGE) {
  throw new Error(`entry.png is ${width}x${height}; the limit is ${MAX_EDGE}x${MAX_EDGE}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'entry.png'));
console.log(`wrote entry.png (${width}x${height}, ${image.length} bytes)`);
