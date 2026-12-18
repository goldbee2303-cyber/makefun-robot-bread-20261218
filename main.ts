// One Image: A Friendly Robot Trying to Bake Bread
// Entry program: writes the prepared 1024x1024 picture to /output/entry.png.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = "/output";
const target = join(outDir, "entry.png");

const bytes = statSync(source).size;
if (bytes > 1024 * 1024) throw new Error(`entry.png too large: ${bytes}`);
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target} (${statSync(target).size} bytes)`);
