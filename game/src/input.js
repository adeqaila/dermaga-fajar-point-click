// Dermaga Fajar — input: mouse and touch clicks on the canvas, hover tracking for
// the explanatory cursor, and keys (1/2/3 jump to a hotspot, Space/Enter confirms,
// R restarts after a win or a loss). Coordinates are converted to the 1280x720
// logical field, so clicks land the same at any window size.

import { FIELD, HOTSPOTS } from './tide.js';
import { hotspotAt } from './dermaga.js';

export const ACTION_CONFIRM = 1;
export const ACTION_RESTART = 2;

export function createInput(canvas, onClick, onHover) {
  let hover = null;
  let actions = 0;
  let mouse = { x: 0, y: 0 };

  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / FIELD.width, rect.height / FIELD.height);
    const ox = (rect.width - FIELD.width * scale) / 2;
    const oy = (rect.height - FIELD.height * scale) / 2;
    return {
      x: (event.clientX - rect.left - ox) / scale,
      y: (event.clientY - rect.top - oy) / scale,
    };
  }

  function track(event) {
    mouse = toLogical(event);
    const id = hotspotAt(mouse.x, mouse.y);
    if (id !== hover) {
      hover = id;
      canvas.style.cursor = id ? 'pointer' : 'default';
      if (onHover) onHover(hover);
    }
  }

  canvas.addEventListener('pointermove', track);
  canvas.addEventListener('pointerdown', (event) => {
    track(event);
    if (onClick) onClick(mouse.x, mouse.y);
  });
  canvas.addEventListener('pointerleave', () => {
    hover = null;
    if (onHover) onHover(null);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === '1' || event.key === '2' || event.key === '3') {
      const keys = ['boat', 'net', 'bell'];
      const h = HOTSPOTS[keys[Number(event.key) - 1]];
      if (h && onClick) onClick(h.x + h.w / 2, h.y + h.h / 2);
    } else if (event.key === ' ' || event.key === 'Enter') {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (event.key === 'r' || event.key === 'R') {
      actions |= ACTION_RESTART;
    }
  });

  return {
    hover: () => hover,
    takeActions: () => {
      const taken = actions;
      actions = 0;
      return taken;
    },
  };
}
