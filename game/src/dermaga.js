// Dermaga Fajar — the world: what is true, what a click does, and how the tide runs.
// Mira must ring the tide bell three times before the water recedes. The bell rope is
// snapped at the start: the brass hook, tangled in the coiled net, repairs it, and the
// message bottle in the wooden boat tells her the order. Pak Darma, the pier keeper,
// remembers what she has tried, and his hints change with it.
//
// Screens: title, play, win, lose. The world advances in fixed STEP steps; nothing in
// it reads the wall clock or Math.random, so a seed plus a script of clicks always
// replays to the same frame.

import { FIELD, HOTSPOTS, PLACES, RINGS_TO_WIN, SCORE, STEP, SUN, TIDE_SECONDS } from './tide.js';
import { createRandom, rangeFloat, rangeInt } from './rng.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_WIN = 'win';
export const SCREEN_LOSE = 'lose';

/** Dialogue the characters speak; Darma's lines change with what Mira has tried. */
export const LINES = {
  intro: 'Pasang terakhir sebelum fajar — bunyikan tiga kali sebelum air surut.',
  bottleFound: 'Ada botol pesan di dalam perahu!',
  bottleRead: 'Bunyikan lonceng tiga kali — tapi kaitkan dulu tali lonceng yang putus.',
  hookFound: 'Kait kuningan! Ini bisa menyambung tali lonceng.',
  bellSnapped: 'Talinya putus — loncengnya tidak berbunyi.',
  darmaNoHook: 'Cari kaitnya dulu, Nak. Pasti nyangkut di jaring.',
  ropeFixed: 'Kait terpasang — talinya tersambung lagi!',
  ring1: 'Dentang pertama! Dua kali lagi.',
  ring2: 'Dentang kedua! Sekali lagi.',
  ring3: 'Dentang ketiga — fajar tiba!',
  boatEmpty: 'Perahunya sudah kosong — tinggal bau ikan.',
  netEmpty: 'Jaringnya sudah terurai.',
  darmaHintNet: 'Kaitnya pasti nyangkut di jaring, Nak.',
  darmaHintBell: 'Talinya sudah tersambung — bunyikan, Nak!',
  win: 'Tiga lonceng sudah berbunyi — perahu-perahu pulang.',
  lose: 'Air sudah surut. Lonceng tak sempat berbunyi tiga kali.',
};

/** Which hotspot, if any, a logical point falls inside. */
export function hotspotAt(x, y) {
  for (const key of Object.keys(HOTSPOTS)) {
    const h = HOTSPOTS[key];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h.id;
  }
  return null;
}

export function createDermaga(seed) {
  const rnd = createRandom(seed);
  // Seeded dressing: wave crest positions, gull starting points, cloud puffs.
  const waves = [];
  for (let i = 0; i < 26; i += 1) {
    waves.push({ x: rangeFloat(rnd, 0, FIELD.width), y: rangeFloat(rnd, 312, 512), len: rangeFloat(rnd, 40, 130), speed: rangeFloat(rnd, 6, 18), phase: rangeFloat(rnd, 0, 6.28) });
  }
  const gulls = [];
  for (let i = 0; i < 5; i += 1) {
    gulls.push({ x: rangeFloat(rnd, 0, FIELD.width), y: rangeFloat(rnd, 40, 190), speed: rangeFloat(rnd, 9, 22), size: rangeFloat(rnd, 7, 13) });
  }
  const clouds = [];
  for (let i = 0; i < 6; i += 1) {
    clouds.push({ x: rangeFloat(rnd, 0, FIELD.width), y: rangeFloat(rnd, 30, 150), w: rangeFloat(rnd, 120, 260), h: rangeFloat(rnd, 22, 44) });
  }
  const state = {
    seed,
    time: 0,
    tideLeft: TIDE_SECONDS,
    rings: 0,
    hasBottle: false,
    bottleRead: false,
    hasHook: false,
    ropeFixed: false,
    won: false,
    lost: false,
    triedBellBroken: false,
    mira: { x: PLACES.miraHome.x, y: PLACES.miraHome.y, walkTo: null },
    bellSwing: 0,
    bellGlow: 0,
    dialogue: LINES.intro,
    speaker: 'Mira',
    lastEvent: 'start',
    waves,
    gulls,
    clouds,
    boatsHome: 0,
  };
  return state;
}

/** Put the world back to its opening: bottle in the boat, hook in the net, rope snapped. */
export function resetDermaga(state) {
  const fresh = createDermaga(state.seed);
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}

function moveMira(state, place) {
  state.mira.walkTo = { x: place.x, y: place.y };
}

function scoreOf(state) {
  return Math.max(0, Math.floor(state.tideLeft)) * SCORE.perSecondLeft + state.rings * SCORE.perRing + (state.won ? SCORE.winBonus : 0);
}

/**
 * One click at logical (x, y). Returns the event name for the announcer.
 * Walking is instant for the rules (Mira is drawn mid-walk by the painter from
 * walkTo), so a click resolves at once; the painter animates her over to it.
 */
export function clickDermaga(state, x, y) {
  if (state.won || state.lost) return 'again';
  const id = hotspotAt(x, y);
  if (id === null) {
    state.dialogue = state.triedBellBroken && !state.ropeFixed ? LINES.darmaHintNet : LINES.intro;
    state.speaker = state.triedBellBroken && !state.ropeFixed ? 'Pak Darma' : 'Mira';
    state.lastEvent = 'idle';
    return 'idle';
  }
  if (id === 'boat') {
    moveMira(state, PLACES.miraBoat);
    if (!state.hasBottle) {
      state.hasBottle = true;
      state.bottleRead = true;
      state.dialogue = LINES.bottleRead;
      state.speaker = 'Mira';
      state.lastEvent = 'bottle';
      return 'bottle';
    }
    state.dialogue = LINES.boatEmpty;
    state.speaker = 'Mira';
    state.lastEvent = 'boat-empty';
    return 'boat-empty';
  }
  if (id === 'net') {
    moveMira(state, PLACES.miraNet);
    if (!state.hasHook) {
      state.hasHook = true;
      state.dialogue = LINES.hookFound;
      state.speaker = 'Mira';
      state.lastEvent = 'hook';
      return 'hook';
    }
    state.dialogue = LINES.netEmpty;
    state.speaker = 'Mira';
    state.lastEvent = 'net-empty';
    return 'net-empty';
  }
  // The bell.
  moveMira(state, PLACES.miraBell);
  if (!state.ropeFixed) {
    if (state.hasHook) {
      state.ropeFixed = true;
      state.dialogue = LINES.ropeFixed;
      state.speaker = 'Mira';
      state.lastEvent = 'fix';
      return 'fix';
    }
    state.triedBellBroken = true;
    state.dialogue = LINES.bellSnapped;
    state.speaker = 'Mira';
    state.lastEvent = 'broken';
    return 'broken';
  }
  state.rings += 1;
  state.bellSwing = 1;
  state.bellGlow = 1;
  if (state.rings >= RINGS_TO_WIN) {
    state.won = true;
    state.boatsHome = 3;
    state.dialogue = LINES.ring3;
    state.speaker = 'Mira';
    state.lastEvent = 'win';
    return 'win';
  }
  state.dialogue = state.rings === 1 ? LINES.ring1 : LINES.ring2;
  state.speaker = 'Mira';
  state.lastEvent = 'ring';
  return 'ring';
}

/** Advance the world one fixed step: tide, bell swing, gulls, Mira's walk.
 *  `ambient` skips the tide countdown (the title screen's breathing sea). */
export function stepDermaga(state, dt, ambient) {
  state.time += dt;
  if (!ambient && !state.won && !state.lost) {
    state.tideLeft -= dt;
    if (state.tideLeft <= 0) {
      state.tideLeft = 0;
      state.lost = true;
      state.dialogue = LINES.lose;
      state.speaker = 'Mira';
      state.lastEvent = 'lose';
    }
  }
  if (state.bellSwing > 0) state.bellSwing = Math.max(0, state.bellSwing - dt * 1.4);
  if (state.bellGlow > 0) state.bellGlow = Math.max(0, state.bellGlow - dt * 0.8);
  const m = state.mira;
  if (m.walkTo !== null) {
    const dx = m.walkTo.x - m.x;
    const dy = m.walkTo.y - m.y;
    const dist = Math.hypot(dx, dy);
    const speed = 260 * dt;
    if (dist <= speed) {
      m.x = m.walkTo.x;
      m.y = m.walkTo.y;
      m.walkTo = null;
    } else {
      m.x += (dx / dist) * speed;
      m.y += (dy / dist) * speed;
    }
  }
  for (const g of state.gulls) {
    g.x += g.speed * dt;
    if (g.x > FIELD.width + 30) g.x = -30;
  }
  for (const w of state.waves) {
    w.x += w.speed * dt;
    if (w.x - w.len > FIELD.width) w.x = -w.len;
  }
}

/** The sun's height follows the rings: it climbs as the bell is rung. */
export function sunY(state) {
  return SUN.yStart + SUN.yPerRing * state.rings;
}

/** The screen a state draws as, for the painter and the announcer. */
export function screenOf(state) {
  if (state.won) return SCREEN_WIN;
  if (state.lost) return SCREEN_LOSE;
  return SCREEN_PLAY;
}

export { scoreOf };
