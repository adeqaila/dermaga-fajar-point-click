// Dermaga Fajar — the painter: a gouache dawn on canvas. Every visible thing is drawn
// here from the world state, so a screenshot staged from a seed is the game itself.
// Brush texture comes from short overlapping strokes laid down in seeded order;
// nothing is an image, so the whole scene is original art and loads with no network.

import { FIELD, FONT, HOTSPOTS, PALETTE, PLACES, SUN, TYPE } from './tide.js';
import { createRandom, rangeFloat } from './rng.js';
import { LINES, SCREEN_LOSE, SCREEN_TITLE, SCREEN_WIN, scoreOf, sunY } from './dermaga.js';

function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function stroke(ctx, x, y, len, color, width, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + len, y + (len * 0.06));
  ctx.stroke();
  ctx.restore();
}

export function createPainter(canvas) {
  const ctx = canvas.getContext('2d');

  function fit() {
    const w = canvas.clientWidth || canvas.width;
    const h = canvas.clientHeight || canvas.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
    const ox = (canvas.width - FIELD.width * scale) / 2;
    const oy = (canvas.height - FIELD.height * scale) / 2;
    return { scale, ox, oy };
  }

  function brushwork(state) {
    // Short visible strokes so the scene reads as gouache, not flat vector.
    // Seeded, so the same seed always paints the same strokes.
    const rnd = createRandom(state.seed + 101);
    for (let i = 0; i < 70; i += 1) {
      const y = 70 + rnd() * 220;
      const x = rnd() * FIELD.width - 40;
      stroke(ctx, x, y, 24 + rnd() * 56, rnd() > 0.5 ? 'rgba(232, 120, 79, 0.14)' : 'rgba(244, 214, 160, 0.12)', 4 + rnd() * 4, 1);
    }
    for (let i = 0; i < 60; i += 1) {
      const y = 310 + rnd() * 210;
      const x = rnd() * FIELD.width - 40;
      stroke(ctx, x, y, 24 + rnd() * 56, rnd() > 0.5 ? 'rgba(120, 190, 205, 0.16)' : 'rgba(232, 225, 200, 0.12)', 4 + rnd() * 4, 1);
    }
    for (let i = 0; i < 40; i += 1) {
      const y = 530 + rnd() * 180;
      const x = rnd() * 500 - 200;
      stroke(ctx, x, y, 120 + rnd() * 200, 'rgba(190, 140, 80, 0.12)', 5 + rnd() * 3, 1);
    }
  }

  function sky(state) {
    const g = ctx.createLinearGradient(0, 0, 0, 320);
    g.addColorStop(0, PALETTE.skyTop);
    g.addColorStop(0.55, PALETTE.skyMid);
    g.addColorStop(1, PALETTE.skyLow);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, FIELD.width, 320);
    // Gouache clouds: soft overlapping ellipses.
    for (const c of state.clouds) {
      ctx.fillStyle = 'rgba(232, 160, 106, 0.28)';
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, c.w / 2, c.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(244, 234, 210, 0.16)';
      ctx.beginPath();
      ctx.ellipse(c.x - c.w * 0.2, c.y - 6, c.w / 3, c.h / 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // Gulls.
    ctx.strokeStyle = 'rgba(20, 24, 44, 0.8)';
    ctx.lineWidth = 2.5;
    for (const gu of state.gulls) {
      ctx.beginPath();
      ctx.moveTo(gu.x - gu.size, gu.y);
      ctx.quadraticCurveTo(gu.x - gu.size / 2, gu.y - gu.size * 0.7, gu.x, gu.y);
      ctx.quadraticCurveTo(gu.x + gu.size / 2, gu.y - gu.size * 0.7, gu.x + gu.size, gu.y);
      ctx.stroke();
    }
    // The sun, low and large, with a strong halo (bloom).
    const sy = sunY(state);
    const halo = ctx.createRadialGradient(SUN.x, sy, 10, SUN.x, sy, SUN.radius * 2.8);
    halo.addColorStop(0, 'rgba(255, 154, 92, 0.7)');
    halo.addColorStop(1, 'rgba(255, 154, 92, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(SUN.x - SUN.radius * 2.8, sy - SUN.radius * 2.8, SUN.radius * 5.6, SUN.radius * 5.6);
    ctx.fillStyle = PALETTE.sunCore;
    ctx.beginPath();
    ctx.arc(SUN.x, sy, SUN.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 214, 138, 0.5)';
    ctx.beginPath();
    ctx.arc(SUN.x - 14, sy - 12, SUN.radius * 0.55, 0, Math.PI * 2);
    ctx.fill();
  }

  function sea(state) {
    const g = ctx.createLinearGradient(0, 300, 0, 540);
    g.addColorStop(0, PALETTE.seaMid);
    g.addColorStop(1, PALETTE.seaDeep);
    ctx.fillStyle = g;
    ctx.fillRect(0, 300, FIELD.width, 240);
    // Sun glitter: a column of coral strokes under the sun.
    const rnd = createRandom(state.seed + 77);
    for (let i = 0; i < 46; i += 1) {
      const y = 310 + rnd() * 200;
      const spread = 30 + (y - 300) * 0.9;
      const x = SUN.x - spread / 2 + rnd() * spread;
      stroke(ctx, x, y, 26 + rnd() * 60, PALETTE.seaGlint, 3 + rnd() * 3, 0.25 + rnd() * 0.4);
    }
    // Wave crests, drifting with the seeded set.
    for (const w of state.waves) {
      const bob = Math.sin(state.time * 1.3 + w.phase) * 3;
      stroke(ctx, w.x, w.y + bob, w.len, 'rgba(190, 225, 235, 0.5)', 3, 0.5);
    }
    // Bloom: a soft pool of dawn light on the water under the sun.
    ctx.fillStyle = 'rgba(232, 160, 106, 0.10)';
    ctx.beginPath();
    ctx.ellipse(SUN.x, 420, 190, 60, 0, 0, Math.PI * 2);
    ctx.fill();
    // Returning boats after the win.
    if (state.boatsHome > 0) {
      for (let i = 0; i < state.boatsHome; i += 1) {
        const bx = 180 + i * 300;
        const by = 330 + (i % 2) * 26;
        ctx.fillStyle = PALETTE.boatHull;
        ctx.beginPath();
        ctx.moveTo(bx - 42, by);
        ctx.lineTo(bx + 42, by);
        ctx.lineTo(bx + 28, by + 18);
        ctx.lineTo(bx - 28, by + 18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = PALETTE.boatTrim;
        ctx.fillRect(bx - 2, by - 44, 4, 44);
        ctx.beginPath();
        ctx.moveTo(bx + 2, by - 44);
        ctx.lineTo(bx + 34, by - 22);
        ctx.lineTo(bx + 2, by - 18);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  function pier(state) {
    // Planks run diagonally toward the horizon; grain strokes make them read as wood.
    ctx.fillStyle = PALETTE.pierDark;
    ctx.beginPath();
    ctx.moveTo(0, 720);
    ctx.lineTo(0, 560);
    ctx.lineTo(1280, 500);
    ctx.lineTo(1280, 720);
    ctx.closePath();
    ctx.fill();
    const rnd = createRandom(state.seed + 31);
    for (let i = 0; i < 26; i += 1) {
      const y = 520 + rnd() * 190;
      const x0 = rnd() * 500 - 200;
      stroke(ctx, x0, y, 700 + rnd() * 700, i % 2 ? PALETTE.pierLight : '#6b4c2c', 5 + rnd() * 4, 0.5);
    }
    // Plank seams.
    ctx.strokeStyle = 'rgba(30, 18, 8, 0.55)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 9; i += 1) {
      const y = 528 + i * 22;
      ctx.beginPath();
      ctx.moveTo(0, y + 40);
      ctx.lineTo(1280, y - 30);
      ctx.stroke();
    }
    // Pier edge highlight.
    ctx.strokeStyle = PALETTE.pierEdge;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 560);
    ctx.lineTo(1280, 500);
    ctx.stroke();
  }

  function boat(state) {
    const { x, y } = PLACES.boat;
    ctx.save();
    ctx.translate(x, y);
    // Hull, deeper and with a dark inside so it reads as a boat, not a bowl.
    ctx.fillStyle = PALETTE.boatHull;
    ctx.beginPath();
    ctx.moveTo(-120, -6);
    ctx.quadraticCurveTo(-116, 40, -58, 48);
    ctx.lineTo(68, 48);
    ctx.quadraticCurveTo(118, 36, 122, -6);
    ctx.lineTo(96, -6);
    ctx.lineTo(88, 18);
    ctx.lineTo(-92, 18);
    ctx.lineTo(-100, -6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#4a2c14';
    ctx.beginPath();
    ctx.moveTo(-92, -2);
    ctx.lineTo(88, -2);
    ctx.lineTo(80, 14);
    ctx.lineTo(-84, 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.boatTrim;
    ctx.fillRect(-120, -10, 242, 8);
    // Contact shadow of the hull on the water, under the warm reflection.
    ctx.fillStyle = 'rgba(10, 12, 30, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 58, 118, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Soft reflection under the hull.
    ctx.fillStyle = 'rgba(232, 195, 122, 0.18)';
    ctx.beginPath();
    ctx.ellipse(0, 56, 110, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    // Mast and flag.
    ctx.fillStyle = '#4a3220';
    ctx.fillRect(-4, -96, 7, 92);
    ctx.fillStyle = PALETTE.miraScarf;
    ctx.beginPath();
    ctx.moveTo(3, -96);
    ctx.lineTo(44, -84);
    ctx.lineTo(3, -70);
    ctx.closePath();
    ctx.fill();
    // The message bottle, still in the boat until taken.
    if (!state.hasBottle) {
      ctx.fillStyle = '#7fb069';
      rounded(ctx, -58, -34, 30, 16, 7);
      ctx.fill();
      ctx.fillStyle = '#c9e4a8';
      ctx.fillRect(-34, -31, 8, 10);
      ctx.fillStyle = '#f4ead2';
      ctx.fillRect(-52, -30, 12, 8);
    }
    ctx.restore();
  }

  function net(state) {
    const { x, y } = PLACES.net;
    ctx.save();
    ctx.translate(x, y);
    // Coiled rope: concentric arcs.
    ctx.strokeStyle = PALETTE.netRope;
    for (let r = 52; r > 8; r -= 11) {
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0.3, Math.PI * 2 - 0.4);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(90, 60, 25, 0.6)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 7; i += 1) {
      ctx.beginPath();
      ctx.moveTo(-46 + i * 15, -30);
      ctx.lineTo(-40 + i * 15, 30);
      ctx.stroke();
    }
    // The brass hook, tangled in the coil until taken.
    if (!state.hasHook) {
      ctx.strokeStyle = PALETTE.brassHi;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(18, -18, 14, -0.4, Math.PI * 0.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(18, -32);
      ctx.lineTo(18, -52);
      ctx.stroke();
    }
    ctx.restore();
  }

  function bellPost(state) {
    const { x, y } = PLACES.bell;
    ctx.save();
    ctx.translate(x, y);
    // Bloom: warm light pooled behind the post and bell so the brass pops.
    const bloom = ctx.createRadialGradient(0, -10, 6, 0, -10, 120);
    bloom.addColorStop(0, 'rgba(255, 214, 138, 0.30)');
    bloom.addColorStop(1, 'rgba(255, 214, 138, 0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(-120, -130, 240, 240);
    // Post, thick and warm so it stands off the sea.
    ctx.fillStyle = '#6b4c2c';
    ctx.fillRect(-18, -96, 36, 172);
    ctx.fillStyle = '#8a6238';
    ctx.fillRect(-18, -96, 10, 172);
    ctx.fillStyle = '#3f2c1a';
    ctx.fillRect(-26, -104, 52, 12);
    // Rope: snapped ends hang loose until the hook fixes them.
    ctx.strokeStyle = '#d9c9a0';
    ctx.lineWidth = 5;
    if (state.ropeFixed) {
      ctx.beginPath();
      ctx.moveTo(0, 66);
      ctx.lineTo(0, 96);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 104, 8, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-8, 66);
      ctx.quadraticCurveTo(-22, 84, -14, 100);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(10, 66);
      ctx.quadraticCurveTo(24, 82, 16, 98);
      ctx.stroke();
    }
    // The bell, swinging after a ring; glow ring while it sings.
    const swing = Math.sin(state.time * 7) * state.bellSwing * 0.35;
    ctx.save();
    ctx.translate(0, 0);
    ctx.rotate(swing);
    if (state.bellGlow > 0) {
      ctx.strokeStyle = `rgba(255, 224, 138, ${0.7 * state.bellGlow})`;
      ctx.lineWidth = 4;
      for (let r = 1; r <= 3; r += 1) {
        ctx.beginPath();
        ctx.arc(0, 10, 52 + r * 16 + (1 - state.bellGlow) * 30, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    const bg = ctx.createLinearGradient(-34, -58, 34, 30);
    bg.addColorStop(0, PALETTE.brassHi);
    bg.addColorStop(0.5, PALETTE.brass);
    bg.addColorStop(1, '#8a6420');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(-12, -58);
    ctx.lineTo(12, -58);
    ctx.quadraticCurveTo(26, -34, 32, -2);
    ctx.quadraticCurveTo(36, 16, 40, 20);
    ctx.lineTo(-40, 20);
    ctx.quadraticCurveTo(-36, 16, -32, -2);
    ctx.quadraticCurveTo(-26, -34, -12, -58);
    ctx.closePath();
    ctx.fill();
    // Flared lip and a vertical highlight so the bell reads as brass, not a vase.
    ctx.fillStyle = '#6b4c14';
    ctx.fillRect(-42, 18, 84, 7);
    ctx.fillStyle = 'rgba(255, 240, 200, 0.55)';
    ctx.fillRect(-22, -52, 8, 62);
    ctx.fillStyle = '#6b4c14';
    ctx.beginPath();
    ctx.arc(0, 34, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  function personMira(state) {
    const m = state.mira;
    const bob = m.walkTo !== null ? Math.sin(state.time * 10) * 2 : 0;
    ctx.save();
    ctx.translate(m.x, m.y + bob);
    // Contact shadow at her feet so she stands on the pier, not floats.
    ctx.fillStyle = 'rgba(10, 12, 30, 0.30)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 30, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    // Oilskin coat.
    ctx.fillStyle = PALETTE.miraCoat;
    ctx.beginPath();
    ctx.moveTo(-22, -58);
    ctx.quadraticCurveTo(0, -68, 22, -58);
    ctx.lineTo(28, 0);
    ctx.lineTo(-28, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(120, 80, 0, 0.35)';
    ctx.fillRect(-28, -12, 56, 4);
    // Boots.
    ctx.fillStyle = '#3a2a18';
    ctx.fillRect(-20, -2, 14, 10);
    ctx.fillRect(6, -2, 14, 10);
    // Head and red scarf.
    ctx.fillStyle = PALETTE.miraSkin;
    ctx.beginPath();
    ctx.arc(0, -72, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.miraScarf;
    ctx.beginPath();
    ctx.arc(0, -74, 15, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(10, -82);
    ctx.quadraticCurveTo(26, -70, 20, -52);
    ctx.quadraticCurveTo(12, -64, 8, -72);
    ctx.closePath();
    ctx.fill();
    // Arm toward the bell when she has just rung it.
    if (state.lastEvent === 'ring' || state.lastEvent === 'win' || state.lastEvent === 'fix') {
      ctx.strokeStyle = PALETTE.miraCoat;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(14, -46);
      ctx.lineTo(44, -66);
      ctx.stroke();
    }
    ctx.restore();
  }

  function personDarma(state) {
    const { x, y } = PLACES.darma;
    ctx.save();
    ctx.translate(x, y);
    // Contact shadow at his feet.
    ctx.fillStyle = 'rgba(10, 12, 30, 0.30)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 32, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.darmaCoat;
    ctx.beginPath();
    ctx.moveTo(-24, -62);
    ctx.quadraticCurveTo(0, -72, 24, -62);
    ctx.lineTo(30, 0);
    ctx.lineTo(-30, 0);
    ctx.closePath();
    ctx.fill();
    // Stick.
    ctx.strokeStyle = '#4a3220';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(30, -40);
    ctx.lineTo(38, 4);
    ctx.stroke();
    // Head, beard, wide hat.
    ctx.fillStyle = PALETTE.miraSkin;
    ctx.beginPath();
    ctx.arc(0, -76, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8e4da';
    ctx.beginPath();
    ctx.moveTo(-12, -70);
    ctx.quadraticCurveTo(0, -52, 12, -70);
    ctx.quadraticCurveTo(0, -62, -12, -70);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.darmaHat;
    ctx.beginPath();
    ctx.ellipse(0, -86, 26, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -88, 12, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function hotspotChips(state, hover) {
    for (const key of Object.keys(HOTSPOTS)) {
      const h = HOTSPOTS[key];
      const cx = h.x + h.w / 2;
      const cy = h.y - 14;
      const active = hover === key || state.lastEvent === key;
      // Glow ring when hovered.
      if (hover === key) {
        ctx.strokeStyle = 'rgba(255, 224, 138, 0.9)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, h.y + h.h / 2, Math.max(h.w, h.h) * 0.62 + Math.sin(state.time * 4) * 4, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.font = `600 ${TYPE.chip}px ${FONT}`;
      const w = ctx.measureText(h.label).width + 24;
      ctx.fillStyle = PALETTE.chipBg;
      rounded(ctx, cx - w / 2, cy - 16, w, 30, 15);
      ctx.fill();
      ctx.fillStyle = active ? '#ffffff' : PALETTE.chipText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(h.label, cx, cy);
    }
  }

  function hud(state, best) {
    ctx.fillStyle = PALETTE.hudBar;
    ctx.fillRect(0, 0, FIELD.width, 56);
    ctx.font = `700 ${TYPE.hud}px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PALETTE.hudText;
    const mins = Math.floor(state.tideLeft / 60);
    const secs = Math.floor(state.tideLeft % 60);
    const tide = `Pasang surut ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    ctx.fillText(tide, 20, 29);
    ctx.fillStyle = PALETTE.hudAccent;
    ctx.textAlign = 'center';
    ctx.fillText(`Lonceng ${state.rings}/${3}`, FIELD.width / 2, 29);
    ctx.fillStyle = PALETTE.hudText;
    ctx.textAlign = 'right';
    const score = scoreOf(state);
    ctx.fillText(`Skor ${score}  ·  Terbaik ${Math.max(best, score)}`, FIELD.width - 20, 29);
  }

  function dialogue(state) {
    const text = state.dialogue;
    const maxW = FIELD.width - 320;
    const w = Math.min(maxW, ctx.measureText(text).width + 90);
    const x = 24;
    const y = 596;
    ctx.fillStyle = PALETTE.dialogBg;
    rounded(ctx, x, y, w, 48, 12);
    ctx.fill();
    ctx.fillStyle = PALETTE.hudAccent;
    ctx.font = `700 ${TYPE.small + 2}px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.speaker, x + 16, y + 14);
    ctx.fillStyle = PALETTE.dialogText;
    ctx.font = `600 ${TYPE.dialog}px ${FONT}`;
    ctx.fillText(text, x + 16, y + 33);
  }

  function inventory(state) {
    const y = 656;
    const slots = [
      { label: 'Botol Pesan', got: state.hasBottle, draw: (x, yy) => {
        ctx.fillStyle = '#7fb069';
        rounded(ctx, x + 12, yy + 16, 26, 18, 8);
        ctx.fill();
        ctx.fillStyle = '#c9e4a8';
        ctx.fillRect(x + 34, yy + 19, 7, 12);
      } },
      { label: 'Kait Kuningan', got: state.hasHook, draw: (x, yy) => {
        ctx.strokeStyle = PALETTE.brassHi;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(x + 26, yy + 30, 12, -0.4, Math.PI * 0.9);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + 26, yy + 18);
        ctx.lineTo(x + 26, yy + 6);
        ctx.stroke();
      } },
    ];
    for (let i = 0; i < slots.length; i += 1) {
      const s = slots[i];
      const x = 24 + i * 220;
      ctx.fillStyle = PALETTE.slotBg;
      rounded(ctx, x, y, 204, 56, 12);
      ctx.fill();
      if (s.got) s.draw(x, y);
      else {
        ctx.strokeStyle = PALETTE.slotEmpty;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        rounded(ctx, x + 10, y + 10, 36, 36, 8);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.fillStyle = s.got ? PALETTE.hudText : PALETTE.muted;
      ctx.font = `600 ${TYPE.small + 2}px ${FONT}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(s.label, x + 56, y + 29);
    }
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `${TYPE.small}px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText('Klik hotspot · tombol 1/2/3 · Spasi mulai', FIELD.width - 24, y + 29);
  }

  function titleCard(state) {
    ctx.fillStyle = 'rgba(10, 14, 30, 0.45)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.hudText;
    ctx.font = `800 ${TYPE.title}px ${FONT}`;
    ctx.fillText('DERMAGA FAJAR', FIELD.width / 2, 250);
    ctx.font = `600 ${TYPE.dialog}px ${FONT}`;
    ctx.fillStyle = PALETTE.hudAccent;
    ctx.fillText(LINES.intro, FIELD.width / 2, 300);
    ctx.fillStyle = PALETTE.hudText;
    ctx.font = `${TYPE.dialog}px ${FONT}`;
    ctx.fillText('Klik atau tekan Spasi untuk mulai', FIELD.width / 2, 352);
  }

  function endCard(state, won) {
    ctx.fillStyle = won ? 'rgba(20, 40, 20, 0.5)' : 'rgba(30, 14, 10, 0.55)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.hudText;
    ctx.font = `800 ${TYPE.big}px ${FONT}`;
    ctx.fillText(won ? 'FAJAR TIBA' : 'AIR SUDAH SURUT', FIELD.width / 2, 260);
    ctx.font = `600 ${TYPE.dialog}px ${FONT}`;
    ctx.fillStyle = PALETTE.hudAccent;
    ctx.fillText(won ? LINES.win : LINES.lose, FIELD.width / 2, 308);
    ctx.fillStyle = PALETTE.hudText;
    ctx.fillText(`Skor ${scoreOf(state)}`, FIELD.width / 2, 352);
    ctx.font = `${TYPE.dialog}px ${FONT}`;
    ctx.fillText('Klik untuk main lagi', FIELD.width / 2, 398);
  }

  /** Paint one frame. `screen` is title/play/win/lose; `opts.camera` zooms a shot. */
  function draw(state, screen, opts) {
    const o = opts || {};
    const { scale, ox, oy } = fit();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#0b0e1c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const cam = o.camera || { x: 0, y: 0, zoom: 1 };
    ctx.setTransform(scale * cam.zoom, 0, 0, scale * cam.zoom, ox - cam.x * scale * cam.zoom, oy - cam.y * scale * cam.zoom);
    sky(state);
    sea(state);
    pier(state);
    brushwork(state);
    boat(state);
    net(state);
    bellPost(state);
    personDarma(state);
    personMira(state);
    // Painted grain: faint seeded flecks over the whole scene.
    const rnd = createRandom(state.seed + 7);
    for (let i = 0; i < 420; i += 1) {
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(255, 240, 210, 0.07)' : 'rgba(10, 12, 30, 0.08)';
      ctx.fillRect(rnd() * FIELD.width, rnd() * FIELD.height, 2 + rnd() * 5, 2 + rnd() * 3);
    }
    if (screen === SCREEN_TITLE) {
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
      titleCard(state);
      return;
    }
    // Hotspot chips ride the camera so they sit on the zoomed hotspots.
    hotspotChips(state, o.hover || null);
    ctx.setTransform(scale, 0, 0, scale, ox, oy);
    hud(state, o.best || 0);
    dialogue(state);
    inventory(state);
    if (screen === SCREEN_WIN) endCard(state, true);
    else if (screen === SCREEN_LOSE) endCard(state, false);
  }

  return { draw };
}
