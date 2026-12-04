// news-image-20261204 — sum up Friday 4 December 2026 in one image.
// Node 22, standard library only, no network. The entry image is the
// entry.png beside this file (a front page rendered in this session from
// the day's verified news); this program copies it to /output/entry.png.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Self-check: the gate takes a whole PNG of at most 1 MiB and 1024x1024.
// Report any breach on stderr so a local run shows it before submitting.
// The copy is byte-for-byte, so both grader runs write identical bytes.
const bytes = readFileSync(target);
const size = statSync(target).size;
const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngSig.every((v, i) => bytes[i] === v);
const width = isPng ? bytes.readUInt32BE(16) : 0;
const height = isPng ? bytes.readUInt32BE(20) : 0;
if (!isPng) console.error('main.ts: entry.png is not a PNG');
if (size > 1048576) console.error(`main.ts: entry.png is ${size} bytes (max 1048576)`);
if (width > 1024 || height > 1024) console.error(`main.ts: entry.png is ${width}x${height} pixels (max 1024x1024)`);
