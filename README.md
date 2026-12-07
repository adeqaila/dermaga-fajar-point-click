# Dermaga Fajar

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/adeqaila/dermaga-fajar-point-click/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/adeqaila/dermaga-fajar-point-click/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Entry for make.fun bounty
`best-point-and-click-game-20261206-2000`
($100, 50 paid places, deadline 8 Dec 2026 03:00 WIB).

**Dermaga Fajar** — a painted point-and-click game. Mira, a fisherman's child,
must ring the tide bell three times before the water recedes. The bell rope is
snapped: the message bottle in the wooden boat tells her the order, the brass
hook tangled in the coiled net repairs the rope, and Pak Darma the pier keeper
remembers what she has tried and his hints change with it. One wrong order
costs the tide.

- `main.ts` — the entry point (Node 22, standard library only): copies `game/`
  and `screenshots/` to `/output` and writes `dossier.json` with the vendored
  make.fun library.
- `game/index.html` + `game/src/` — the game itself: plain static files, no
  library, no network request. All art is drawn on canvas (gouache dawn:
  indigo-to-coral sky, brush-stroke sea, wooden pier, brass bell).
  - `tide.js` — tuning, palette, layout.
  - `dermaga.js` — the world: rules, clicks, tide, the keeper's memory.
  - `paint.js` — the painter: every visible thing, drawn from the world state.
  - `shots.js` — the four screenshot scenes, staged from the real rules.
  - `input.js` — mouse, touch and keys (1/2/3 hotspots, Space start, R retry).
  - `main.js` — boot and the fixed-step loop; `?shot=` stages a scene.
- `shots.json` — the four screenshots and the query that stages each one.
- `screenshots/` — the four frames (cover first by name).
- `vendor/makefun-game.ts` — the kit's copy, unchanged.
- `LICENSE` — MIT.
