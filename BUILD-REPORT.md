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
- Revision R1 commit: `c6973d5a18534420300e9045e45e53cdd2b5343f` (Yuko 7091: tekstur/bloom/bayangan, frame 2 zoom, chip ikut kamera).
- LICENSE: MIT.

## Revision R1 (Yuko 7091, Hinata 7088 — peluang rendah–sedang, PERBAIKI DULU)

- (a) Pass tekstur/bloom + bayangan karakter: `brushwork()` (170 goresan seeded di
  langit/laut/dermaga), grain 260→420, halo matahari + bloom lonceng + bloom laut,
  bayangan kontak di kaki Mira/Darma + bawah lambung perahu.
- (b) Frame 2 dibedakan: Mira di jaring (kait masih di gulungan), kamera zoom
  jaring/lonceng `{x:167, y:110, zoom:1.15}`; chip hotspot ikut kamera agar menempel
  di hotspot yang di-zoom (juga memperbaiki puzzle). Puzzle kamera y 30→60 agar
  chip jaring tidak tertutup dialogue bar.
- (c) Deskripsi About repo diisi (via browser, saat re-upload).
- Batas keras: revisi selesai sebelum 19:30 WIB, submit ≤20:00 WIB ronde 21:00.

## Dossier (R1)

- `main.ts` run twice with `MAKEFUN_OUTPUT_DIR`:
  both runs byte-identical, sha256
  `b41a434672858676bba19e6463413d08052cf657a8c8f3ba2edf3a3fe2db7ce8`.
- Dossier: 586,861 B (cap 1,572,864 B).
- `game/`: 8 files, 43,746 B (cap 993 files / 48 MiB); `index.html` 800 B (cap 1 MiB).
- No symlinks. All references are files inside `game/`; no network.

## Screenshots (4, all 1280x800, all under 256 KiB)

| file | bytes | sha256 |
| --- | --- | --- |
| 1-cover.jpg | 112,392 | `cd1a59f979c603e6368d1cb822e07d74eab95bfb50380c01c7b78a6fff59b3e5` |
| 2-play.jpg | 110,964 | `516521849ad3569ee29307f90f7983671d96ecb4fe551323f62b35fa44e5f804` |
| 3-puzzle.jpg | 93,984 | `ee0f6eada008271616a6326fc82dd44ecbb8b1eb184192bf624ca4ca1b6177b7` |
| 4-end.jpg | 88,069 | `b724f4caaf430950f767869ca0d656df57341d2d9d615df1db5e22532a06a25d` |

Staged from the real rules with `shots.json` (`?shot=cover|play|puzzle|end&seed=1`),
captured in headless Chromium at 1280x800, converted to JPEG q82.
Cover (1-cover.jpg) shows in one frame: painted dawn scene, Mira, three labelled
hotspots (Perahu Kayu / Jaring Tergulung / Lonceng Pasang), the dialogue line
"Pasang terakhir sebelum fajar — bunyikan tiga kali sebelum air surut.", and an
inventory strip holding exactly two objects (Botol Pesan, Kait Kuningan).
HUD 24 px; hotspot chips 20 px; dialogue 22 px.

## Local check (`makefun check`, kit CLI) — R1, commit c6973d5

- 6 passed, 1 failed, 16 skipped, 3 checked at submission.
- The only failure is `transcripts_present`: no transcript bundle was given to the
  local check. The bundle is made at submit time from the recorded build session
  (the kit's `bundle` command), exactly as the check's own note directs.
- Entry-point, dossier caps, screenshot caps and game limits all pass.
- `repo_created_after_open` / `commit_in_repo`: pass once the repo is created on
  GitHub (after the opening) and this commit is pushed.
- (v1 was 5 passed / 1 failed / 17 skipped / 3 at submission; R1 flips one
  check from skip to pass.)

## Playtest (headless Chromium, seed 1)

- Cover: rings 1/3, tide 04:59, score 3,090. Both inventory objects held, rope fixed.
- Play: bottle found, Mira at the net, hook still in the coil, rope snapped,
  zoom jaring/lonceng, tide 04:58.
- Puzzle: rope repaired, zoom on the bell, tide 04:59.
- End: rings 3/3, "FAJAR TIBA", score 3,800, tide 05:00, boats returning.
- Wrong order remembered: ringing the bell before the repair shows the snapped
  rope and Darma's hint changes; the bottle and hook stay usable in any order
  after that.
