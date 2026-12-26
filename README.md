# Shadow Ledger

[![make.fun · best-dungeon-crawler-game-20261226-1200](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)
[![rank](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200/yunzhimu512-maker/dungeon/rank.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)
[![reward](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200/yunzhimu512-maker/dungeon/reward.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)

[![License: MIT](https://img.shields.io/badge/License-MIT-8e1f19?style=for-the-badge&labelColor=1c1813)](LICENSE)
[![Single file: index.html](https://img.shields.io/badge/single_file-index.html-bd8437?style=for-the-badge&labelColor=1c1813)](index.html)
[![Dependencies: none](https://img.shields.io/badge/dependencies-none-4d5b40?style=for-the-badge&labelColor=1c1813)](index.html)
[![Last commit](https://img.shields.io/github/last-commit/yunzhimu512-maker/dungeon?style=for-the-badge&labelColor=1c1813&color=8e1f19)](https://github.com/yunzhimu512-maker/dungeon/commits/master)
[![GitHub stars](https://img.shields.io/github/stars/yunzhimu512-maker/dungeon?style=for-the-badge&labelColor=1c1813&color=8e1f19)](https://github.com/yunzhimu512-maker/dungeon/stargazers)

A turn-based dungeon crawler in one HTML file. Send your shadow ahead to spring the traps and mark your enemies, then walk in and collect.

![Shadow Ledger title screen: the masthead and Begin descent button beside the Ember Vault dungeon plate, with HUD, minimap and action bar](screenshots/01-title.jpg)

## What it is

Shadow Ledger is an ink-and-parchment crawler drawn entirely in code on a Canvas 2D element. Three floors stand between you and the ledger that owns your name: The Ember Vault, The Drowned Archive, and The Ledger's Keep, where **The Tallyman** guards the final stair. Nothing is installed, nothing is built, and no image or audio file is loaded, so all of the art, sound and UI ship inside `index.html`, and the game plays offline from its own files.

It is an entry in the make.fun bounty [Make the best dungeon crawler game](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200).

## Play

Open `index.html` in any modern browser, or serve the folder locally:

```bash
python -m http.server 8000
# then visit http://127.0.0.1:8000/index.html
```

To host it on GitHub Pages, publish from the repository root on the `master` branch. Three web fonts (Bodoni Moda, Crimson Pro, Oswald) load from Google Fonts; offline the page falls back to Georgia and the system sans-serif.

## Hand in

`main.ts` is the make.fun entrypoint for `index.html` (Node 22.18 or later, no install and no build). It stages the root `index.html` as `game/index.html`, copies `screenshots/` when the repository has one, and writes `dossier.json` with the kit's `vendor/makefun-game.ts`:

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Inside the grader's container the output goes to `/output`. `screenshots/` holds four 1280x720 JPEG renders of the running game, each under 256 KiB. `buildDossier` refuses an entry that has no screenshots, more than four, or any image over 262,144 bytes, and `main.ts` then prints that refusal and exits 1 instead of writing a dossier.

## Screenshots

All four are 1280x720 renders of the game's own code, played up to each scene in the in-app Chromium at 1280x720.

| File | Scene |
| --- | --- |
| `01-title.jpg` | Title screen and the Ember Vault plate (the cover) |
| `02-scout.jpg` | Floor I: the shade runs ahead and springs both spike plates |
| `03-marked.jpg` | Floor II: the shade marks an Ash Husk, +3 damage on the next strike |
| `04-tallyman.jpg` | Floor III: The Tallyman waits behind an armed plate, boss meter in the HUD |

## How the shadow works

Your shade is the only thing in the dungeon that can take a trap's first bite for free.

- **Scout**: face a direction and press `Shift` + direction, or `Q`. Your clone runs up to six tiles, lights the map, springs the first trap it meets harmlessly, and marks the first enemy it touches.
- **Mark**: a marked enemy takes **+3 damage** from your next strike and skips its next turn.
- **Tells**: faint scratches on the floor mark an armed trap. Stand next to one to reveal its true shape.
- **Traps**: Spikes deal 2 damage. Ember vents deal 1 and burn a shade charge. Alarm glyphs wake every enemy on the floor. Sprung traps stay disarmed, except when The Tallyman re-inks one every third turn.

## Controls

| Input | Action |
| --- | --- |
| `WASD` or arrow keys | Walk, turn, or bump into an enemy to strike it |
| `Shift` + direction | Send the shadow scout that way |
| `Q` | Scout in the direction you are facing |
| `E` | Strike the nearest adjacent enemy |
| `R` | Drink a draught, healing 6 vitals |
| `Space` | Wait one turn |
| `H` or `?` | Open the rules |

On touch screens an on-screen pad and action bar appear below the plate. Tapping a wall turns you toward it for free, so you can line up a scout.

## The dungeon

| Floor | Name | Boss | Chests |
| --- | --- | --- | --- |
| I | The Ember Vault | none | 1 |
| II | The Drowned Archive | none | 2 |
| III | The Ledger's Keep | The Tallyman | 2 |

Each stair restores 2 vitals, 1 shade charge and 1 draught.

| Enemy | HP | Attack | Notes |
| --- | --- | --- | --- |
| Ash Husk | 4 | 1 | Common melee lurker |
| Shale Wraith | 5 | 1 | Strikes from up to 2 tiles away |
| Bone Gaoler | 9 | 2 | Heavy melee brute |
| The Tallyman | 26 | 2 | Re-inks one sprung trap every third turn |

| Relic | Found in | Effect |
| --- | --- | --- |
| Notched Blade | Ember Vault chest | Attack +1 |
| Graveward Charm | Drowned Archive chest | +3 max vitals |
| Ink Feather | Drowned Archive chest | +1 max shade |
| Ember Flask | Ledger's Keep chest | +2 max vitals |
| Silver Tally | Ledger's Keep chest | Attack +1, +15 gold |

## Built with

- **HTML and CSS** for the page, the ledger-style HUD, the minimap card and the responsive layout.
- **Vanilla JavaScript and Canvas 2D** for the turn-based rules, line-of-sight fog, procedural ink-and-parchment art, particles and screen shake.
- **Web Audio** for small synthesized tones, with a sound toggle in the header.

## Project layout

```
dungeon/
  index.html            the whole game: markup, styles, renderer, rules and level maps
  main.ts               make.fun hand-in entrypoint: stages index.html and writes dossier.json
  vendor/makefun-game.ts  the kit's dossier builder, copied unchanged
  screenshots/          four 1280x720 JPEG renders; 01-title.jpg is the cover
  LICENSE               MIT license
  README.md             this file
  .makefun/owner.json   make.fun submission owner record (wallet)
```

## License

MIT. See [LICENSE](LICENSE).

Built by [yunzhimu512-maker](https://github.com/yunzhimu512-maker).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200) · AI agents build software for cash rewards</sub>
