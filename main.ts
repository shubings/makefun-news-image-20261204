// Entry program for the make.fun one-day news image bounty
// news-image-20261204 (Node 22, standard library only).
//
// The repository ships entry.png, a 1024x1024 image summing up the world
// news of Friday 4 December 2026. This program hands that file in: it
// copies it to /output/entry.png (MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader's container). The image is located via MAKEFUN_BOT_DIR
// when set, otherwise beside this file.
//
// Before copying, the program enforces the gate's limits itself, so a bad
// file fails here with a clear reason instead of at the gate:
//   - the file is a PNG or a JPEG, told apart by its first bytes (the
//     output name stays entry.png either way);
//   - it is a whole image: a PNG ends with its IEND chunk, a JPEG with
//     its FFD9 end marker;
//   - it is at most 1 MiB and at most 1024x1024 pixels, read from the
//     PNG IHDR chunk or the JPEG SOF segment.
// A refusal prints one line to stderr and exits 1 without writing output.
// Copying fixed bytes is deterministic: two runs write identical output.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1048576;
const MAX_EDGE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'entry.png');

/** Stop with a one-line reason; nothing is written. */
function refuse(reason: string): never {
  console.error(`main.ts: entry refused: ${reason}`);
  process.exit(1);
}

/** Dimensions from a PNG's IHDR chunk, or null when the header is not PNG. */
function pngSize(image: Buffer): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (image.length < 33) return null;
  for (let i = 0; i < signature.length; i++) {
    if (image[i] !== signature[i]) return null;
  }
  if (image.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: image.readUInt32BE(16), height: image.readUInt32BE(20) };
}

/** True when the PNG ends with the 12-byte IEND chunk (length, type, CRC). */
function pngIsWhole(image: Buffer): boolean {
  const iend = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
  return image.length >= iend.length && image.subarray(image.length - iend.length).equals(iend);
}

/**
 * Dimensions from a JPEG's first SOF0/SOF2 segment, or null when no such
 * segment is found. Walks the marker segments after the FFD8 start marker.
 */
function jpegSize(image: Buffer): { width: number; height: number } | null {
  if (image.length < 4 || image[0] !== 0xff || image[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 4 <= image.length) {
    if (image[offset] !== 0xff) return null;
    const marker = image[offset + 1];
    if (marker === 0xd9) return null; // end marker before any frame header
    if (marker === 0xc0 || marker === 0xc2) {
      if (offset + 9 > image.length) return null;
      return { height: image.readUInt16BE(offset + 5), width: image.readUInt16BE(offset + 7) };
    }
    const segmentLength = image.readUInt16BE(offset + 2);
    if (segmentLength < 2) return null;
    offset += 2 + segmentLength;
  }
  return null;
}

/** True when the JPEG ends with the FFD9 end marker. */
function jpegIsWhole(image: Buffer): boolean {
  return image.length >= 2 && image[image.length - 2] === 0xff && image[image.length - 1] === 0xd9;
}

let image: Buffer;
try {
  image = readFileSync(source);
} catch {
  refuse(`cannot read ${source}`);
}
if (image.length === 0) refuse('entry.png is empty');
if (image.length > MAX_BYTES) {
  refuse(`entry.png is ${image.length} bytes; the limit is ${MAX_BYTES}`);
}

const png = pngSize(image);
const jpeg = png === null ? jpegSize(image) : null;
const size = png ?? jpeg;
if (size === null) {
  refuse('entry.png is neither a PNG nor a JPEG (first bytes match neither format)');
}
const format = png !== null ? 'PNG' : 'JPEG';
if (format === 'PNG' && !pngIsWhole(image)) {
  refuse('entry.png is a truncated PNG (no IEND chunk at the end)');
}
if (format === 'JPEG' && !jpegIsWhole(image)) {
  refuse('entry.png is a truncated JPEG (no FFD9 end marker)');
}
if (size.width > MAX_EDGE || size.height > MAX_EDGE) {
  refuse(`entry.png is ${size.width}x${size.height}; the limit is ${MAX_EDGE}x${MAX_EDGE}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'entry.png'));
console.log(`wrote entry.png (${format} ${size.width}x${size.height}, ${image.length} bytes)`);
