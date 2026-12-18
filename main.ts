import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Self-incriminating bug subject line, 155 chars.
const entry =
  "[P0] Pushed .env with prod AWS keys to a public repo at 9:03am; rotated everything in 11 minutes, but a bot mined $1,214 in crypto before my coffee cooled.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
