// Shadow Ledger: the make.fun hand-in entrypoint and local server for index.html
// (bounty "Make the best dungeon crawler game", best-dungeon-crawler-game-20261226-1200).
//
// index.html beside this file is the whole game: one page, system fonts only, no network
// request. Node 22.18 or later strips the types and runs this file with nothing installed.
//
//   node main.ts            stage the hand-in into /output (or MAKEFUN_OUTPUT_DIR) and write dossier.json
//   node main.ts --serve    serve index.html and screenshots/ on http://127.0.0.1:<PORT or a free port>/
//
// The hand-in writes:
//   game/index.html   a copy of the root index.html
//   screenshots/      copies of screenshots/*.jpg (the cover is 01-title.jpg)
//   dossier.json      built by ./vendor/makefun-game.ts, copied unchanged from the kit

import { copyFileSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync, readFileSync } from 'node:fs';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const page = join(here, 'index.html');

function handIn(): void {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  // The scorer's caps: only text_max_bytes shapes the dossier's bytes, the rest refuse
  // what the scorer would refuse (screenshots over 4 or 256 KiB, game/ over its caps).
  const caps = { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, game_max_files: 993, game_max_bytes: 50331648, game_path_max_bytes: 1000 };
  process.umask?.(0o022);
  if (!existsSync(page)) { console.error('main.ts: index.html is missing beside main.ts'); process.exit(1); }

  mkdirSync(out, { recursive: true });
  const gameDir = join(out, 'game');
  rmSync(gameDir, { recursive: true, force: true });
  mkdirSync(gameDir, { recursive: true });
  copyFileSync(page, join(gameDir, 'index.html'));

  const shotsSrc = join(here, 'screenshots');
  const shotsDst = join(out, 'screenshots');
  const shots: string[] = [];
  rmSync(shotsDst, { recursive: true, force: true });
  if (existsSync(shotsSrc)) {
    mkdirSync(shotsDst, { recursive: true });
    for (const name of readdirSync(shotsSrc).filter(n => !n.startsWith('.')).sort()) {
      if (!lstatSync(join(shotsSrc, name)).isFile()) continue;
      copyFileSync(join(shotsSrc, name), join(shotsDst, name));
      shots.push(name);
    }
  }
  console.log('hand-in:');
  console.log(`  game/       index.html (${statSync(page).size} bytes)`);
  console.log(`  screenshots ${shots.length} image(s): ${shots.join(', ') || 'none'}`);

  try {
    const dossier = buildDossier(out, caps);
    writeFileSync(join(out, 'dossier.json'), dossier);
    console.log(`dossier.json written (${dossier.length} bytes): ${join(out, 'dossier.json')}`);
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  }
}

function serve(): void {
  const port = Number(process.env.PORT ?? 0);
  const types: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png' };
  const server = createServer((req: IncomingMessage, res: ServerResponse) => {
    const raw = (req.url ?? '/').split('?')[0];
    const rel = raw === '/' ? 'index.html' : decodeURIComponent(raw).replace(/^\/+/, '');
    if (rel !== 'index.html' && !/^screenshots\/[A-Za-z0-9._-]+$/.test(rel)) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found\n');
      return;
    }
    try {
      const body = readFileSync(join(here, rel));
      res.writeHead(200, { 'content-type': types[extname(rel)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('Not found\n');
    }
  });
  server.listen(port, '127.0.0.1', () => {
    const addr = server.address();
    const p = typeof addr === 'object' && addr ? addr.port : port;
    console.log(`Shadow Ledger is served at http://127.0.0.1:${p}/`);
  });
}

if (process.argv.includes('--serve')) serve();
else handIn();
