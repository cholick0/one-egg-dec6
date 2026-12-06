// One Egg, One Legendary Breakfast — entry program (Node 22, stdlib only).
//
// The entry is the photograph beside this file: one egg crowned in a crispy
// nest of grated potato, carrot, cabbage and onion — whatever the kitchen
// already held — finished with chili-crisp oil, spring onion and sesame.
// This program copies entry.png to the output directory unchanged, after
// checking the PNG signature so a truncated file fails loudly instead of
// being submitted. Copying fixed bytes is deterministic: every run writes
// exactly the same image.
//
// The output directory is provided by the grader (a mounted volume), so it
// is never created, removed or recreated here — only entry.png is written
// into it. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = new URL("./entry.png", import.meta.url);
const dst = join(outDir, "entry.png");

const bytes = readFileSync(src);
if (bytes.length === 0) {
  throw new Error("entry.png is empty");
}
// A real PNG starts with this 8-byte signature; anything else is not the
// photograph this entry means to submit.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("entry.png is not a PNG file");
}

// Self-check against the bounty gate before writing: at most 1024x1024
// pixels and at most 1 MiB. Width and height sit in the IHDR chunk, the
// first chunk after the signature: 4 bytes of length, the type "IHDR",
// then width and height as big-endian uint32.
const GATE_MAX_PIXELS = 1024;
const GATE_MAX_BYTES = 1_048_576;
if (bytes.length > GATE_MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
}
if (bytes.subarray(12, 16).toString("ascii") !== "IHDR") {
  throw new Error("entry.png has no IHDR chunk");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > GATE_MAX_PIXELS || height > GATE_MAX_PIXELS) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
}

copyFileSync(src, dst);
console.log(`wrote ${dst} (${statSync(dst).size} bytes, ${width}x${height})`);
