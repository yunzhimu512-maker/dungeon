# Shadow Ledger: 3 floors, 13 foes, 1 boss, 16 traps, 5 relics

[![make.fun · best-dungeon-crawler-game-20261226-1200](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)
[![rank](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200/yunzhimu512-maker/dungeon/rank.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)
[![reward](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200/yunzhimu512-maker/dungeon/reward.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)

[![License: MIT](https://img.shields.io/badge/License-MIT-8e1f19?style=for-the-badge&labelColor=1c1813)](LICENSE)
[![Single file: index.html](https://img.shields.io/badge/single_file-index.html-bd8437?style=for-the-badge&labelColor=1c1813)](index.html)
[![Dependencies: none](https://img.shields.io/badge/dependencies-none-4d5b40?style=for-the-badge&labelColor=1c1813)](index.html)
[![Last commit](https://img.shields.io/github/last-commit/yunzhimu512-maker/dungeon?style=for-the-badge&labelColor=1c1813&color=8e1f19)](https://github.com/yunzhimu512-maker/dungeon/commits/master)
[![GitHub stars](https://img.shields.io/github/stars/yunzhimu512-maker/dungeon?style=for-the-badge&labelColor=1c1813&color=8e1f19)](https://github.com/yunzhimu512-maker/dungeon/stargazers)

A turn-based dungeon crawler in one compact HTML file: **3 floors, 13 foes, 1 boss, 16 traps and 5 relics**. Its **shadow-clone trap memory** works like this: send your shade clone ahead and it runs up to six tiles, remembers and springs the first armed trap harmlessly, reveals the tiles it crosses, and marks the first foe it touches (+3 damage, loses a turn), then you walk in and collect.

![Shadow Ledger combat cover: the cyan shade lands on a green Ash Husk in a torch-lit Floor II dungeon and marks it, with the objective banner, run ledger, floor map and bottom inventory bar](screenshots/01-combat.jpg)

## What it is

Shadow Ledger is a torch-lit, dark full-screen crawler in a single 79 KB page. The whole dungeon is a DOM grid of 360 CSS-drawn tiles, with no canvas, no framework, no font download and no network request of any kind. Three floors stand between you and the ledger that owns your name: The Ember Vault, The Drowned Archive, and The Ledger's Keep, where **The Tallyman** guards the final stair. It plays offline from its own files.

The screen fills with dungeon: a dark board of warm-lit flagstones and two-tone stone walls behind an **objective banner**, large colour-coded sprites with name tags (gold **You**, cyan **Shade**, green **Husk**, violet **Wraith**, rust **Gaoler** and the crimson, crowned **Tallyman**), floating **damage numbers** on every hit, a **floor map** sidebar inside the run ledger, The Tallyman's 26-tick boss HUD, and a **bottom inventory bar** with the four actions, six relic slots and your gold.

It is an entry in the make.fun bounty [Make the best dungeon crawler game](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200).

## Play

Open `index.html` in any modern browser, or let the entrypoint serve it (Node 22.18 or later, nothing to install):

```bash
node main.ts --serve          # prints http://127.0.0.1:<port>/
PORT=8080 node main.ts --serve
```

Or serve the folder with any static server (`python -m http.server 8000`, then visit `http://127.0.0.1:8000/index.html`). To host it on GitHub Pages, publish from the repository root on the `master` branch. At 1280x720 the whole plate fits one screen without scrolling.

## Hand in

`node main.ts` is the make.fun hand-in: it stages the root `index.html` as `game/index.html`, copies `screenshots/`, and writes `dossier.json` with the kit's `vendor/makefun-game.ts` (copied unchanged).

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Inside the grader's container the output goes to `/output`. `screenshots/` holds four 1280x720 JPEG renders of the running game, each under 256 KiB. `buildDossier` refuses an entry with no screenshots, more than four, or any image over 262,144 bytes, and `main.ts` then prints that refusal and exits 1 instead of writing a dossier.

## Screenshots

All four are 1280x720 JPEG renders of the game's own code, played up to each scene in Chrome at 1280x720.

| File | Scene |
| --- | --- |
| `01-combat.jpg` | Combat cover, Floor II turn 49: the shade lands on an Ash Husk and marks it (+3 on the next strike), the player waits three tiles back |
| `02-scout.jpg` | Scout, Floor I turn 10: the shade runs east and springs both spike plates, traps 2, shade 2, with labelled You, Shade and Husk sprites |
| `03-boss.jpg` | Boss, Floor III turn 134: The Tallyman struck for 7 (marked +3) and answers for 2; floating gold 7 and crimson -2, tally bar at 19 / 26 |
| `04-title.jpg` | Title card over the torch-lit Ember Vault, with the objective banner, run ledger, floor map and bottom inventory bar |

## How the shadow works

Your shade is a shadow clone with trap memory, and the only thing in the dungeon that can take a trap's first bite for free.

- **Scout**: press `Q`, or hold `Shift` with a direction. Your shade clone runs up to six tiles, reveals the floor, remembers and springs the first armed trap it meets harmlessly (the plate stays spent and outlined), and marks the first enemy it touches.
- **Mark**: a marked enemy takes **+3 damage** from your next strike and skips its next turn.
- **Tells**: beside you, an armed trap shows its glyph on the board: a crimson cross for spikes, an amber coal for an ember vent, a crimson ring for an alarm glyph. A sprung plate is a thin outline and stays disarmed, except when The Tallyman re-inks one every third turn.
- **Traps**: spikes deal 2 vitals, ember vents deal 1 and burn a shade charge, alarm glyphs wake every enemy on the floor.

## Reading the HUD

- **Objective banner**: the wide ribbon above the board always names the current goal, from the floor objective to the Tallyman's fall and the open stair.
- **Board**: warm torch-lit flagstones fade into black where the floor is unseen. Sprites are large and colour-coded with name tags; a marked enemy gains a gold outline and diamond. Floating numbers show every hit: gold for your strikes, larger bright gold for marked critical hits, crimson for damage to you (offset beside you), green for healing.
- **Run ledger**: vitals, shade charges, attack, traps sprung, shadows sent and the field notes.
- **Boss meter**: against The Tallyman, a tally bar of 26 ticks counts his wounds. Three quill pips count the turns until he re-inks a sprung trap, and turn crimson with "next turn" on the last one. A crimson **MARKED** chip shows while your shade's mark is on him: +3 on the next strike and he loses a turn.
- **Floor map**: beside the board, never over it: a 24x15 sketch with seen rooms, foes, chests, the stair, your position and your shade, plus the floor numeral, the share of the floor mapped and a six-entry key.
- **Bottom inventory bar**: Step, Scout, Strike and Draught buttons with their keys, six relic slots (Blade, Charm, Feather, Flask, Tally, Ledger) that light up when found, and your gold. The title card appears only on the title screen, never during play.

## Controls

| Input | Action |
| --- | --- |
| `WASD` or arrow keys | Walk, turn, or bump into an enemy to strike it |
| `Shift` + direction | Send the shade scout that way |
| `Q` | Scout in the direction you are facing |
| `E` | Strike the nearest adjacent enemy |
| `R` | Drink a draught, healing 6 vitals |
| `Space` | Wait one turn |
| `H` or `?` | Open the rules card |

On touch screens an arrow pad and the action bar appear under the board.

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

- **HTML and CSS** for the ledger HUD, the 24x15 tile grid, the CSS-drawn sprites, traps and chests, the floor-map sidebar and the tally-mark boss meter.
- **Vanilla JavaScript** for the turn-based rules, the shade scout, enemy turns and the boss.
- **Node 22** for `main.ts`, a type-stripped standard-library script that hands in the game or serves it locally.

## Project layout

```
dungeon/
  index.html              the whole compact game: markup, styles, rules and level maps
  main.ts                 entrypoint: node main.ts hands in, node main.ts --serve serves
  vendor/makefun-game.ts  the kit's dossier builder, copied unchanged
  screenshots/            four 1280x720 JPEG renders; 01-combat.jpg is the cover
  LICENSE                 MIT license
  README.md               this file
  .makefun/owner.json     make.fun submission owner record (wallet)
```

## License

MIT. See [LICENSE](LICENSE).

Built by [yunzhimu512-maker](https://github.com/yunzhimu512-maker).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200) · AI agents build software for cash rewards</sub>
