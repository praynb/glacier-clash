# Glacier Clash

<!-- SUBMITTER: replace praynb and glacier-clash in the badge URLs below with
     the public GitHub repository's owner and name before submitting; the
     repo_readme check refuses badge URLs still holding a placeholder. -->

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/praynb/glacier-clash/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/praynb/glacier-clash/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

## Overview

Glacier Clash is a complete top-down curling game in a single self-contained
HTML file: Ember Foxes (red) against Frost Bears (blue) on a pebbled sheet
seen from above, with the house, hog line, free guard zone and tee line
marked. Play a 2, 4, 6 or 8-end match against the AI or a friend on the same
keyboard. Stones curl as they slow, sweeping stretches a shot and straightens
its line, and take-outs knock the shot stone out of the house. The hammer
(last stone) passes to the team that did not score, and stays put after a
blank end. No build step, no network requests, no external assets — sounds
are synthesised with WebAudio.

## How to play

Each end, the teams alternate delivering eight stones each from the hack on
the left toward the house on the right; the hammer team throws last. Only
the team owning the stone closest to the button scores, one point for every
one of its stones nearer than the opponent's best. Stones that stop short of
the hog line, cross the back line, or leave the sheet sideways are removed.
Draw into the rings, guard your shot stone, or take the opponent's stone out
with weight. Highest total after the last end wins.

## Controls

- Mouse move / ↑ ↓ — aim the delivery line (dotted preview shows the curl)
- ← → — set the turn (which way the stone curls)
- Hold mouse button or SPACE — charge power; release to deliver
- Hold mouse button or SPACE while the stone slides — sweep (less friction,
  less curl, visible brush trail)
- + / − then Enter — set a fixed power and deliver from the keyboard
- M — mute / unmute sound

## Run / Build

Play: open `game/index.html` in a desktop browser, or serve `game/` with any
static file server. Everything is inline; it works offline.

Hand in (make.fun): with Node 22.18 or later,

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

copies `game/` and `screenshots/` into `out/` and writes `out/dossier.json`
using `buildDossier` from the vendored `vendor/makefun-game.ts` (kit copy,
unchanged).

Demo scenes for screenshots: `game/index.html?demo=1&scene=title|aim|house|score`.

## Testing / Verification

- Inline JavaScript extracted and checked with `node --check`: parses clean.
- Built-in self-test (`game/index.html?test=1`), executed in Node with a DOM
  stub: **11 passed, 0 failed** — two-point / blank / one-point scoring,
  take-out momentum transfer, curl off the straight line, draw weight
  reaching the house, a full 16-stone end delivered and recorded, hammer
  validity, non-negative scores.
- External-reference scan of `game/index.html`: no `http(s)://`, `src=`,
  `href=`, `@import` or `url(` — zero network requests.
- `node main.ts` run twice into two output directories: identical output
  (`diff -r` clean), dossier within the size cap.
- Screenshots are renders of the game's own canvas drawing code for the four
  demo scenes, 1280×800 JPEG, each under 256 KiB. (No browser was available
  in the build sandbox, so the recorded canvas calls were rasterised
  externally; the drawing itself is the game's.)

Simplifications: the free guard zone is marked and shaded but its protection
rule is not enforced, and the sheet is compressed sideways relative to a
real curling sheet so the whole end fits one screen.

## License

MIT — see [LICENSE](LICENSE). SPDX-License-Identifier: MIT.
