// The screenshot scenes behind ?shot=cover|play|puzzle|end. Each one plays the real
// rules forward from a fresh world with a fixed script of clicks, so the frame is what
// a short game really looks like and the same seed always gives the same frame.
// The cover is staged after both inventory objects are held and the rope is fixed,
// so one frame shows the painted scene, Mira, all three labelled hotspots, the
// dialogue line and an inventory strip holding exactly two objects.

import { HOTSPOTS, PLACES, STEP } from './tide.js';
import { clickDermaga, resetDermaga, screenOf, stepDermaga } from './dermaga.js';

function at(state, id) {
  const h = HOTSPOTS[id];
  clickDermaga(state, h.x + h.w / 2, h.y + h.h / 2);
}

function settle(state, seconds) {
  for (let i = 0; i < seconds / STEP; i += 1) stepDermaga(state, STEP);
}

/**
 * Set `world` to the named scene and return the screen to draw and the camera to use.
 * cover: both items held, rope fixed, first ring rung, Mira at the bell.
 * play: bottle found, hook still in the net, Mira at the boat.
 * puzzle: hook in hand, Mira at the bell repairing the rope, camera zoomed on the bell.
 * end: three rings rung, dawn broken, boats returning.
 */
export function stageShot(name, world) {
  resetDermaga(world);
  const state = world;
  if (name === 'play') {
    at(state, 'boat');
    // Mira steps to the net: the hook is still in the coil, the bell rope snapped.
    state.mira.x = PLACES.miraNet.x;
    state.mira.y = PLACES.miraNet.y;
    state.mira.walkTo = null;
    settle(state, 1.2);
    return { screen: screenOf(state), camera: { x: 167, y: 110, zoom: 1.15 } };
  }
  if (name === 'puzzle') {
    at(state, 'boat');
    at(state, 'net');
    at(state, 'bell');
    state.mira.x = PLACES.miraBell.x;
    state.mira.y = PLACES.miraBell.y;
    state.mira.walkTo = null;
    settle(state, 0.4);
    return { screen: screenOf(state), camera: { x: 320, y: 60, zoom: 1.35 } };
  }
  if (name === 'end') {
    at(state, 'boat');
    at(state, 'net');
    at(state, 'bell');
    at(state, 'bell');
    at(state, 'bell');
    at(state, 'bell');
    settle(state, 2.5);
    return { screen: screenOf(state), camera: { x: 0, y: 0, zoom: 1 } };
  }
  // cover (and any unknown name)
  at(state, 'boat');
  at(state, 'net');
  at(state, 'bell');
  at(state, 'bell');
  state.dialogue = 'Pasang terakhir sebelum fajar — bunyikan tiga kali sebelum air surut.';
  state.speaker = 'Mira';
  state.rings = 1;
  settle(state, 1.0);
  return { screen: screenOf(state), camera: { x: 0, y: 0, zoom: 1 } };
}
