# Glacier Clash — Championship Curling

<!-- SUBMITTER: replace {owner} and {repo} in the three badge URLs below with
     the public GitHub repository's owner and name before submitting; the
     repo_readme check refuses badge URLs still holding a placeholder. -->

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/praynb/glacier-clash/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/praynb/glacier-clash/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

## Overview

Glacier Clash is an original, complete curling game that plays offline in a
desktop browser from its own static files: no network requests, no external
assets, no build step. **Crimson Comets** (red) vs **Azure Aces** (blue) on a
top-down championship sheet with hack, hog line, free guard zone, four-ring
house, tee line and back line. Play against the AI or a second player on the
same machine, over 2, 4, 6 or 8 ends (default 4).

Each end is 8 stones per team delivered alternately, hammer team last. Only
the team with the stone closest to the button scores, one point per stone
closer than the opponent's best; the hammer passes to the team that did not
score, and a blank end keeps it. Stones that fail to cross the hog line,
leave the side lines, or pass the back line are removed. Physics covers ice
friction, spin-driven curl that grows as the stone slows, equal-mass elastic
collisions with momentum exchange, and sweeping that lowers friction and
curl. The AI reads the house and plays draws, guards and takeouts, allowing
for curl, with a realistic error rate.

Stated simplifications: the free guard zone is marked but its official
guard-protection rule is not enforced, and sheet proportions are compressed
horizontally for a landscape screen, tuned for feel rather than surveyed to
regulation.

## How to play

1. Pick a mode on the title screen: **Play vs AI** or **2 Players**, and a
   match length.
2. Aim with the mouse over the sheet. The dotted line previews the
   trajectory including curl; the dashed ring shows the predicted resting
   spot.
3. Hold the mouse button (or SPACE) to charge the power meter, release to
   deliver the stone.
4. While your stone slides, hold the mouse button or SPACE with the brush
   near the stone to sweep: it leaves a visible frosted brush trail, travels
   farther, and curls less.
5. After 16 stones the end is scored (counting stones glow gold), the hammer
   is settled, and the next end begins. The scoreboard always shows the
   match total, per-end scores, current end, hammer holder, stones remaining
   and whose turn it is.

## Controls

- **Mouse move** — aim (angle and turn)
- **Mouse hold / release** — charge power, then deliver; hold again while
  the stone slides to sweep
- **SPACE** — charge/deliver, and sweep while sliding
- **↑ / ↓** — adjust aim angle
- **← / →** — turn (curl direction and amount)
- **+ / −** — adjust power
- **Enter** — deliver with the keyboard settings
- Sound is synthesised WebAudio (delivery, stone clicks, scoring) with an
  on/off toggle; there are no audio files.

## Run / Build

No build step. Either open `game/index.html` directly in a desktop browser
(double-click works), or serve the folder:

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

The make.fun entrypoint is `main.ts` at the repository root (Node 22.18 or
later, standard library only). It copies `game/` and `screenshots/` to the
output directory and writes `dossier.json` with `buildDossier` from
`vendor/makefun-game.ts` (the kit's library, unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Repository layout:

```
main.ts                  entrypoint: copies game/ + screenshots/, writes dossier.json
vendor/makefun-game.ts   make.fun kit library, unchanged
game/index.html          the whole game, one self-contained file (inline CSS/JS)
screenshots/             4 real captures (1280×800 JPEG), first by name is the cover
shots.json               screenshot names, preset-scene queries and captions
README.md                this file
LICENSE                  MIT
```

Preset scenes for screenshots/inspection (default load is the real game):
`game/index.html?demo=1&scene=title|aim|house|score`.

## Testing / Verification

Actually run, on the submitted files:

1. **Offline check** — `game/index.html` contains no external references
   (`https?://`, `src=`, `@import`, `url(`): zero network requests.
2. **In-page self-test** — open `game/index.html?test=1` (or evaluate
   `window.__curling.runTests().summary`). Run in headless Chrome and
   re-run against the submitted `game/index.html` in a Node harness with DOM
   stubs, no errors either time:

   ```
   PASS  scoring: closest team scores 2
   PASS  scoring: blank end when house empty
   PASS  scoring: single point vs two closer rivals
   PASS  physics: collision moves target stone
   PASS  physics: shooter slows after impact
   PASS  flow: turn settles and advances
   PASS  physics: spin curls stone sideways
   PASS  physics: draw-weight stone reaches house area
   PASS  flow: full end of 16 stones reaches scoring
   PASS  flow: end score recorded
   PASS  flow: hammer is a valid team after end
   RESULT: 11 passed, 0 failed
   ```

3. **Live AI flow** — headless Chrome: started a vs-AI match, delivered the
   player's first stone, the AI replied, and play returned to the player
   (throw index 2, aim phase), no console errors.
4. **Entrypoint** — `MAKEFUN_OUTPUT_DIR=out node main.ts` writes `game/`,
   `screenshots/` and a `dossier.json`; run twice, the outputs are
   byte-identical.
5. **Screenshots** — real captures of the game page in headless Chrome
   (1600×1000), resized to 1280×800 JPEG, each under 256 KiB; every shot
   shows the top-down sheet, the house, both teams' stones, the brush
   trail, current end, hammer holder and the scoreboard.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
