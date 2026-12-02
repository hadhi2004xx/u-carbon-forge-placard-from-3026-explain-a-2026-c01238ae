// Placard from 3026: a museum wall card explaining a 2026 household
// object to future archaeologists. The object is the phone charging
// cable: plugged into the wall each night so the pocket telephone could
// survive until morning, and replaced twice a year after being sat on.
// Gate: UTF-8, 1 to 280 characters, one sentence, one line.
// Verified this session: writes exactly 207 characters, byte-identical
// across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "Object 12: the charging cable, a white cord 2026 humans plugged into ",
  "the wall each night so their pocket telephones could survive until ",
  "morning, which they replaced twice a year, usually after sitting on it.",
];
const line = parts.join("");
const MAX = 280;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
