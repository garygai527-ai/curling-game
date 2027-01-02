// Granite & Glide — make.fun best curling game entry (Node 22+, standard library only).
// Copies game/ and screenshots/ beside this file to /output (MAKEFUN_OUTPUT_DIR
// stands in for /output outside the grader) and writes /output/dossier.json with
// buildDossier from the vendored make.fun library. Deterministic: running it
// twice over the same inputs produces byte-identical output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail clearly (instead of a cpSync stack trace) if the game entry is missing.
const gameIndex = join(here, 'game', 'index.html');
if (!existsSync(gameIndex)) {
  console.error(
    `main.ts: missing required game entry: ${gameIndex} ` +
      `(expected game/index.html beside main.ts); nothing copied.`,
  );
  process.exitCode = 1;
} else {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }

  // The scorer's caps for this bounty (kit.json / RULES.txt).
  const caps: DossierCaps = {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  };

  try {
    writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  }
}
