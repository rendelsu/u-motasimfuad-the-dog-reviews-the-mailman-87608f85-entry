import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, "★★★★☆ Six years, zero bacon, and he still walks up to my fence like I'm not the entire security department.", "utf8");
chmodSync(outPath, 0o644);
