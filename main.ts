// Shadow Ledger — make.fun hand-in entrypoint for index.html
// (bounty "Make the best dungeon crawler game", best-dungeon-crawler-game-20261226-1200).
//
// The game is index.html beside this file: one page that carries its styles, Canvas 2D
// renderer, rules and three floor maps inline. The grader runs `node /bot/main.ts` on
// Node 22.18 or later, which strips the types as-is: nothing is installed or built.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// What this program writes into the output directory:
//   game/index.html    a copy of the root index.html, the playable game
//   screenshots/       a copy of the repository's screenshots/ when it has one
//   dossier.json       built by ./vendor/makefun-game.ts (the kit's file, unchanged)
//
// It prints what it handed in, and prints every refusal and exits non-zero instead of
// writing a dossier the scorer would refuse.

import { copyFileSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: only text_max_bytes shapes the dossier's bytes, the rest refuse
// what the scorer would refuse (screenshots over 4 or 256 KiB, game/ over its caps).
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Give the scorer readable files regardless of this process's umask.
process.umask?.(0o022);

const page = join(here, 'index.html');
if (!existsSync(page)) {
  console.error('main.ts: index.html is missing beside main.ts; nothing was handed in');
  process.exit(1);
}

mkdirSync(out, { recursive: true });

// 1. Stage game/index.html from the root index.html (the single-file game).
const gameDir = join(out, 'game');
rmSync(gameDir, { recursive: true, force: true });
mkdirSync(gameDir, { recursive: true });
copyFileSync(page, join(gameDir, 'index.html'));

// 2. Stage screenshots/ when the repository has one.
const shotsSrc = join(here, 'screenshots');
const shotsDst = join(out, 'screenshots');
const shots: string[] = [];
rmSync(shotsDst, { recursive: true, force: true });
if (existsSync(shotsSrc)) {
  mkdirSync(shotsDst, { recursive: true });
  for (const name of readdirSync(shotsSrc).filter((n) => !n.startsWith('.')).sort()) {
    const src = join(shotsSrc, name);
    if (!lstatSync(src).isFile()) continue;
    copyFileSync(src, join(shotsDst, name));
    shots.push(name);
  }
}

console.log('hand-in:');
console.log(`  game/       index.html (${statSync(page).size} bytes)`);
console.log(shots.length > 0
  ? `  screenshots ${shots.length} image${shots.length === 1 ? '' : 's'}: ${shots.join(', ')}`
  : '  screenshots none (screenshots/ holds no PNG or JPEG render yet)');

// 3. Write dossier.json exactly as the scorer's buildDossier would.
try {
  const dossier = buildDossier(out, caps);
  const target = join(out, 'dossier.json');
  writeFileSync(target, dossier);
  console.log(`dossier.json written (${dossier.length} bytes): ${target}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
