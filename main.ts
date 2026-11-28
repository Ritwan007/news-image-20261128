import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for make.fun news-image-20261128: copy the pre-rendered front page
// (Saturday 28 November 2026, five verified stories) to the output path.
// The program is a pure copy, so two runs write byte-identical output.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);

// Verify the copy: same byte length and same content as the source.
const a = readFileSync(src);
const b = readFileSync(dst);
if (a.length !== b.length || !a.equals(b)) {
  throw new Error(`entry.png copy mismatch: src ${a.length} bytes, dst ${b.length} bytes`);
}
if (statSync(dst).size > 1048576) {
  throw new Error(`entry.png exceeds the 1 MiB limit: ${statSync(dst).size} bytes`);
}
