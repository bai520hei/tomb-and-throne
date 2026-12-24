// Tomb & Throne — make.fun entry point (Node 22+, standard library only).
//
// The game itself is the static site under game/ (game/index.html, playable
// offline in a desktop browser). This program hands the entry in: it copies
// game/ and screenshots/ next to this file into the output directory
// (/output in the grader, or $MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json there using the vendored make.fun library.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps from the bounty gate: text_max_bytes shapes the dossier text; the rest
// refuse an entry the scorer would refuse (screenshot count/size, game tree
// file count, total bytes, and path length).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyInto(name: string): void {
  const from = join(root, name);
  if (!existsSync(from)) {
    throw new Error(`Tomb & Throne: missing ${name}/ beside main.ts`);
  }
  cpSync(from, join(outputDir, name), { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyInto("game");
copyInto("screenshots");

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(
    `Tomb & Throne: wrote ${join(outputDir, "dossier.json")} ` +
      `(${Buffer.byteLength(dossier)} bytes) with game/ and screenshots/.`,
  );
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`Tomb & Throne: dossier refused: ${err.message}`);
    console.error(
      "Check screenshots/ (3-4 PNG/JPEG, each <= 256 KiB, first is the cover) " +
        "and game/index.html, then run again locally to see the refusal.",
    );
    process.exitCode = 1;
  } else {
    throw err;
  }
}
