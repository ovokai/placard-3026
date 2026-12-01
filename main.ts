// Placard from 3026 — museum wall card for a 2026 microwave oven.
// Writes one single-sentence wall card to /output/entry.txt (or ./output/entry.txt
// when run locally). Zero dependencies, pure Node standard library.

import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";

const PLACARD =
  "Microwave oven, 2026: a countertop box with a rotating glass plate that warmed leftovers by bathing them in invisible waves for a duration its owner always guessed, then announced the result with three beeps and a centre that stayed cold.";

function main(): void {
  const text = PLACARD.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`placard length ${text.length} outside 1-280 characters`);
  }
  // One sentence only: exactly one terminal full stop.
  if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
    throw new Error("placard must be exactly one sentence");
  }
  const candidates = [
    resolve(process.env.OUTPUT_DIR ?? "/output"),
    resolve("output"),
    resolve(tmpdir(), "placard-3026-output"),
  ];
  let outDir: string | null = null;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      outDir = dir;
      break;
    } catch {
      // fall through to the next candidate
    }
  }
  if (outDir === null) {
    throw new Error("no writable output directory found");
  }
  const outPath = resolve(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} characters to ${outPath}`);
}

main();
