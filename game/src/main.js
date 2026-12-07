// Boot and the one loop: input is read every frame, the world advances in fixed 1/60 s
// steps (several in a slow frame, none in a fast one), and the painter paints what is
// there. The game moves between four screens: title, play, win and lose.
//
// ?seed=N fixes the waves, gulls and clouds. ?shot=cover|play|puzzle|end (with &seed=N)
// stages that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY, STEP } from './tide.js';
import { createRandom } from './rng.js';
import { clickDermaga, createDermaga, resetDermaga, screenOf, stepDermaga } from './dermaga.js';
import { ACTION_CONFIRM, ACTION_RESTART, createInput } from './input.js';
import { createPainter } from './paint.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const state = createDermaga(seed);
const painter = createPainter(canvas);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, state);
  let painted = 0;
  function paint() {
    painter.draw(state, scene.screen, { camera: scene.camera, best: 0 });
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let screen = 'title';
  let best = readBest();
  let hover = null;
  let paused = false;
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen changes.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    resetDermaga(state);
    accumulator = 0;
    screen = 'play';
    announce('Playing. Ring the tide bell three times before the water recedes.');
  }

  function endGame() {
    screen = screenOf(state);
    const score = state.rings * 100 + Math.max(0, Math.floor(state.tideLeft)) * 10 + (state.won ? 500 : 0);
    if (score > best) {
      best = score;
      saveBest(best);
    }
    announce(screen === 'win' ? `Dawn breaks. Score ${score}. Best ${best}.` : `The water receded. Score ${score}. Best ${best}.`);
  }

  const input = createInput(canvas, (x, y) => {
    if (screen === 'title') {
      startGame();
      return;
    }
    if (screen === 'win' || screen === 'lose') {
      startGame();
      return;
    }
    const event = clickDermaga(state, x, y);
    announce(`${state.speaker}: ${state.dialogue}`);
    if (event === 'win' || event === 'lose') endGame();
  }, (h) => {
    hover = h;
  });

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    const actions = input.takeActions();
    if (actions & ACTION_CONFIRM && screen !== 'play') startGame();
    else if (actions & ACTION_RESTART && (screen === 'win' || screen === 'lose')) startGame();
    if (screen === 'play' && !paused) {
      while (accumulator >= STEP) {
        stepDermaga(state, STEP);
        accumulator -= STEP;
        if (state.won || state.lost) {
          endGame();
          break;
        }
      }
    } else {
      accumulator = 0;
      // The title screen still lets the sea breathe behind the card (no tide drain).
      if (screen === 'title') stepDermaga(state, STEP, true);
    }
    painter.draw(state, screen, { hover, best });
  }

  // Leaving the tab pauses a running game rather than letting the tide run unseen.
  document.addEventListener('visibilitychange', () => {
    paused = document.hidden && screen === 'play';
    if (paused) announce('Paused. The tide waits.');
  });

  announce('Dermaga Fajar. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
