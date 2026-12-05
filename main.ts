import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "My chess app filed my first win in 214 games under 'Known issues' and promised a fix in the next update.";

function assertEntryShape(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!text.includes("214 games") || !text.includes("Known issues")) {
    throw new Error("entry lost its load-bearing details");
  }
}

assertEntryShape(line);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "out");

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("entry.txt read-back mismatch");
}
