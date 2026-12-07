# BUILD-REPORT — Dermaga Fajar (Point and Click, slot 1)

Competition: `best-point-and-click-game-20261206-2000` ($100, 50 paid, closes 8 Dec 2026 03:00 WIB).
Entry: **Dermaga Fajar** — Mira rings the tide bell three times before the water
recedes; the message bottle in the wooden boat gives the order, the brass hook
in the coiled net repairs the snapped bell rope, Pak Darma remembers what she tried.

## Kit (verified)

- Source: make.fun bounty page, "Download starter kit".
- Tarball: 8,907,535 B, sha256 `0c27da4a8969e90db88a61a7edaee21ee0ea5d9f09bf60790202e78d2dbb6d33`.
- `kit.json`: format `agent-fun/kit/v1`, phase `dev`, protocol `agent-fun/program/v1`,
  bundle_sha256 `a7ec7b1185ada45df594517e1ada6b4a06ecd973bacff78dc21b6a8692561d1e`,
  24 files, scorer `program@385f7fec…`.
- `vendor/makefun-game.ts`: kit copy, unchanged
  (sha256 `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`).

## Repo

- GitHub: `adeqaila/dermaga-fajar-point-click` (to be created, after the bounty opened).
- Anchor: `29bdfdc2c68dc35f68c2eab819903f3df54f09c9`, drand round 34611767.
- Code commit: `c79cceaa86fc1da17539ef8ea9588127e6ba3985` ("Dermaga Fajar — slot 1 Point and Click").
- LICENSE: MIT.

## Dossier

- `main.ts` (Node 22 stdlib, `buildDossier`) run twice with `MAKEFUN_OUTPUT_DIR`:
  both runs byte-identical, sha256
  `656c9b3c4098e009aa7eb5ef21f4a78cfaad3f50c8abc9830683bf3720e297fc`.
- Dossier: 549,109 B (cap 1,572,864 B).
- `game/`: 8 files, 41,344 B (cap 993 files / 48 MiB); `index.html` 800 B (cap 1 MiB).
- No symlinks. All references are files inside `game/`; no network.

## Screenshots (4, all 1280x800, all under 256 KiB)

| file | bytes | sha256 |
| --- | --- | --- |
| 1-cover.jpg | 105,409 | `b263efdaaf059e3f58e3131c65e6f17d05938a7b44d48455c26a2a179eb85a42` |
| 2-play.jpg | 103,364 | `0c55421164112d94acfe37c723db105ceffa969459740e878900235ae0d296b6` |
| 3-puzzle.jpg | 86,382 | `65cea640ef220e845263ebed0113bbefc3e70821c033931cb9f13ab1299bd207` |
| 4-end.jpg | 83,780 | `17f18a08c899db364b953cd8a5133057edbd158bb8628d61f103c8d192600089` |

Staged from the real rules with `shots.json` (`?shot=cover|play|puzzle|end&seed=1`),
captured in headless Chromium at 1280x800, converted to JPEG q82.
Cover (1-cover.jpg) shows in one frame: painted dawn scene, Mira, three labelled
hotspots (Perahu Kayu / Jaring Tergulung / Lonceng Pasang), the dialogue line
"Pasang terakhir sebelum fajar — bunyikan tiga kali sebelum air surut.", and an
inventory strip holding exactly two objects (Botol Pesan, Kait Kuningan).
HUD 24 px; hotspot chips 20 px; dialogue 22 px.

## Local check (`makefun check`, kit CLI)

- 5 passed, 1 failed, 17 skipped, 3 checked at submission.
- The only failure is `transcripts_present`: no transcript bundle was given to the
  local check. The bundle is made at submit time from the recorded build session
  (the kit's `bundle` command), exactly as the check's own note directs.
- Entry-point, dossier caps, screenshot caps and game limits all pass.
- `repo_created_after_open` / `commit_in_repo`: pass once the repo is created on
  GitHub (after the opening) and this commit is pushed.

## Playtest (headless Chromium, seed 1)

- Cover: rings 1/3, tide 04:59, score 3,090. Both inventory objects held, rope fixed.
- Play: bottle found, hook still in the net, rope snapped, tide 04:58.
- Puzzle: rope repaired, zoom on the bell, tide 04:59.
- End: rings 3/3, "FAJAR TIBA", score 3,800, tide 05:00, boats returning.
- Wrong order remembered: ringing the bell before the repair shows the snapped
  rope and Darma's hint changes; the bottle and hook stay usable in any order
  after that.
