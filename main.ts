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

copyFileSync(src, dst);
console.log(`wrote ${dst} (${statSync(dst).size} bytes)`);
