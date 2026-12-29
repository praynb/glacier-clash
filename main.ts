// Glacier Clash — entrypoint for make.fun's "Make the best curling game" bounty.
//
// The game itself is the static site under game/ (game/index.html, one
// self-contained file, no network requests, no build step). This program
// hands the entry in: it copies game/ and screenshots/ from beside this file
// into the output directory (/output in the grader, or $MAKEFUN_OUTPUT_DIR
// locally) and writes dossier.json there with buildDossier from the kit's
// vendored library, vendor/makefun-game.ts, unchanged.
//
// Run locally (Node 22.18 or later, standard library only):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally by opening game/index.html in a desktop browser, or serve
// game/ with any static file server.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps: dossier text, screenshot count/size, and the game/ tree.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('main.ts: wrote game/, screenshots/ and dossier.json to ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('main.ts: no dossier.json written: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
