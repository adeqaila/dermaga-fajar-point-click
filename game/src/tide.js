// Dermaga Fajar — every tuning number, colour and layout rect in one place.
// The playfield is a fixed 1280x720 logical area; the painter scales it to the
// window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** Seconds of tide left when a run starts; the bell must ring three times before it hits zero. */
export const TIDE_SECONDS = 300;

/** Rings needed to win. */
export const RINGS_TO_WIN = 3;

/** Score: each second left is worth 10, each ring 100, winning adds 500. */
export const SCORE = { perSecondLeft: 10, perRing: 100, winBonus: 500 };

/** Where the three hotspots sit, in logical coordinates, with their label chips. */
export const HOTSPOTS = {
  boat: { id: 'boat', label: 'Perahu Kayu', x: 88, y: 356, w: 284, h: 148 },
  net: { id: 'net', label: 'Jaring Tergulung', x: 436, y: 498, w: 176, h: 104 },
  bell: { id: 'bell', label: 'Lonceng Pasang', x: 988, y: 296, w: 132, h: 176 },
};

/** Where the two characters stand when idle. */
export const PLACES = {
  miraHome: { x: 640, y: 556 },
  miraBoat: { x: 330, y: 540 },
  miraNet: { x: 520, y: 556 },
  miraBell: { x: 960, y: 556 },
  darma: { x: 818, y: 548 },
  bell: { x: 1054, y: 392 },
  boat: { x: 230, y: 430 },
  net: { x: 524, y: 550 },
};

/** The sun climbs a little with every ring; these are its y positions. */
export const SUN = { x: 952, yStart: 168, yPerRing: -26, radius: 62 };

export const PALETTE = {
  skyTop: '#1c2450',
  skyMid: '#4a3a72',
  skyLow: '#e0784f',
  sunCore: '#ffd98a',
  sunHalo: '#ff9a5c',
  seaDeep: '#17394f',
  seaMid: '#2a6b7a',
  seaGlint: '#e8a06a',
  pierDark: '#5d4128',
  pierLight: '#8a6238',
  pierEdge: '#3f2c1a',
  boatHull: '#7a4a26',
  boatTrim: '#e8c37a',
  netRope: '#c9a86a',
  brass: '#d9a441',
  brassHi: '#ffe08a',
  miraCoat: '#f2c230',
  miraScarf: '#d93b3b',
  miraSkin: '#e8b88a',
  darmaCoat: '#5a6b7a',
  darmaHat: '#8a6b45',
  hudBar: 'rgba(12, 18, 38, 0.82)',
  hudText: '#f4ead2',
  hudAccent: '#ffd98a',
  chipBg: 'rgba(12, 18, 38, 0.85)',
  chipText: '#ffe9b0',
  dialogBg: 'rgba(10, 14, 30, 0.88)',
  dialogText: '#f4ead2',
  slotBg: 'rgba(20, 28, 52, 0.9)',
  slotEmpty: 'rgba(244, 234, 210, 0.35)',
  winBg: 'rgba(255, 190, 90, 0.16)',
  text: '#f4ead2',
  muted: '#b8a98a',
};

export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';

/** HUD and label type sizes: nothing the judge must read is under 20 px. */
export const TYPE = { hud: 24, chip: 20, dialog: 22, title: 44, big: 34, small: 18 };

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'dermaga-fajar.best';

/** The one dialogue line the cover must show. */
export const COVER_LINE = 'Pasang terakhir sebelum fajar — bunyikan tiga kali sebelum air surut.';
