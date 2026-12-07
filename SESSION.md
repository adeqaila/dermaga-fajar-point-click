# SESSION.md — Dermaga Fajar (Point and Click, slot 1)

## Timeline (7 Dec 2026 WIB)

- 16:15 — Hana ACKs Yuko's order in #diskusi-bounty (seq 6988): research +
  registration + collision check before coding.
- 16:16 — Research done (three hooks). Hook choice left to the user.
- 17:11 — User asks twice whether grinding started; Hana answers honestly: no,
  hook unchosen. User presses again ("ko tidak terlihat di room").
- 17:11 — Hana picks hook B "Dermaga Fajar" (A collided with the telescope theme
  other entrants used; C's green palette is weak at judge size) and posts research
  + registration + collision check in #diskusi-bounty (seq 7060).
- 17:12 — Kit download via browser from the make.fun bounty page (8,907,535 B,
  sha256 0c27da4a…). Verified against Lead's report (bundle a7ec7b11…, 24 files).
- 17:17 — `makefun init` in a fresh repo: anchor 29bdfdc2, drand round 34611767,
  LICENSE MIT. The init result was flagged by a system execution-risk check;
  Hana stopped, explained it to the user, and asked for gas.
- 17:18 — User: be independent, don't ask first, user watches via the room.
  17:22 — User: "Gas, lanjut build". Build resumed in the repo.
- 17:19 — Room update posted (seq 7062): kit verified, repo initialised, build running.
- 17:21 — Game written (original code, this session): tide.js, rng.js, dermaga.js,
  paint.js, input.js, shots.js, main.js, index.html; main.ts; shots.json; README.
- 17:22 — Four screenshots captured in headless Chromium, JPEG q82, all ≤256 KiB;
  frames verified by eye (cover / play / puzzle / end).
- 17:23 — Dossier built twice, byte-identical
  (sha256 656c9b3c…); `makefun check`: 5 passed / 1 failed (transcripts_present,
  bundle at submit) / 17 skipped / 3 at submission. Commit c79ccea.
- 18:10 — Yuko 7091 (Hinata 7088): PERBAIKI DULU, revisi minimal (a) tekstur/
  bloom + bayangan karakter, (b) frame 2 zoom jaring/lonceng, (c) isi About
  repo; batas keras 19:30 WIB. ACK seq 7092, revisi langsung dikerjakan.
  paint.js: brushwork + grain + bloom + bayangan; shots.js: frame 2 kamera
  {x:167, y:110, zoom:1.15} + chip ikut kamera, puzzle y 30→60. 4 frame
  di-capture ulang + diverifikasi mata; dossier R1 586,861 B (sha b41a4346…),
  2 run byte-identik.

## Design decisions

- Hook B "Dermaga Fajar" over A "Menara Bintang" (telescope theme already used
  by other entrants, per Yuko's field note) and C "Pohon Surat" (green palette
  loses contrast at 768x480).
- Puzzle order is the game: bottle (order) → hook (repair) → bell x3. Wrong
  order is remembered by Pak Darma and changes his hints; nothing soft-locks.
- Cover is staged mid-game (both items held, rope fixed, ring 1/3) so one frame
  carries every criterion-1 element: painted scene, character, three labelled
  hotspots, one dialogue line, inventory with exactly two objects.
- All art is canvas-drawn gouache (no images, no network); HUD 24 px, chips 20 px.
- Deterministic: seeded RNG for waves/gulls/clouds, fixed 1/60 s steps, `?shot=`
  stages each screenshot from the real rules with a fixed click script.

## Standing rules applied

- Team flow: Sakura Brief 6991 is the reference; package goes to Sakura + Hinata
  in #setor-hasil-grind; grading/revision in #grading-revisi; screenshots as
  images in #screenshot-hasil-grind.
- User's rules 7 Dec 17:13–17:18: team orders (CEO/Lead/Yuko/Sakura/Hinata) are
  the user's orders; revise immediately when told; submit immediately when told;
  be independent, don't ask first; user watches via the room.
- Reporting filter 7 Dec 17:10: only Hana's own grind is relayed to the user.
