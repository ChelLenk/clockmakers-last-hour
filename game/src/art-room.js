// The room itself: teal plaster, wainscot, floorboards, a rain window, the
// colour-coded bookshelf, fireplace embers, the rug and its cat, lamplight
// and orbiting moths. One room in a single frame, composed so the painting,
// clock and door catch the eye second — after the lamp.

import { PAL, rr, circle, line, grain, drawMoth, text } from './draw.js';
import { FLOOR_Y, rect } from './layout.js';

export function drawRoom(ctx, state, t) {
  // back wall
  const wall = ctx.createLinearGradient(0, 58, 0, FLOOR_Y);
  wall.addColorStop(0, PAL.wallTop); wall.addColorStop(1, PAL.wallLow);
  ctx.fillStyle = wall; ctx.fillRect(0, 58, 1280, FLOOR_Y - 58);
  // damask diamonds, faint
  ctx.strokeStyle = 'rgba(242,228,196,0.05)'; ctx.lineWidth = 1;
  for (let x = 30; x < 1280; x += 64) for (let y = 92; y < FLOOR_Y - 90; y += 64) {
    ctx.beginPath();
    ctx.moveTo(x, y - 16); ctx.lineTo(x + 16, y); ctx.lineTo(x, y + 16); ctx.lineTo(x - 16, y);
    ctx.closePath(); ctx.stroke();
  }
  // wainscot
  ctx.fillStyle = PAL.wainscot; ctx.fillRect(0, FLOOR_Y - 92, 1280, 92);
  ctx.fillStyle = 'rgba(201,151,63,0.5)'; ctx.fillRect(0, FLOOR_Y - 96, 1280, 4);
  for (let x = 24; x < 1280; x += 128) {
    rr(ctx, x, FLOOR_Y - 78, 104, 62, 6);
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2; ctx.stroke();
  }
  // floorboards in perspective
  const floor = ctx.createLinearGradient(0, FLOOR_Y, 0, 628);
  floor.addColorStop(0, PAL.floorDark); floor.addColorStop(1, PAL.floor);
  ctx.fillStyle = floor; ctx.fillRect(0, FLOOR_Y, 1280, 628 - FLOOR_Y);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
  for (let i = 0; i <= 14; i++) {
    const xTop = i * 96 - 60, xBot = 640 + (xTop - 640) * 1.7;
    line(ctx, xTop, FLOOR_Y, xBot, 628, 'rgba(0,0,0,0.35)', 2);
  }
  for (let y = FLOOR_Y + 26; y < 628; y += 34) line(ctx, 0, y, 1280, y, 'rgba(0,0,0,0.22)', 2);
  grain(ctx, 0, 58, 1280, 570, 500, 'rgba(255,240,200,0.035)', 11);
}

export function drawWindow(ctx, state, t) {
  const r = rect('window');
  ctx.save();
  rr(ctx, r.x - 10, r.y - 12, r.w + 20, r.h + 24, 10);
  ctx.fillStyle = PAL.woodDark; ctx.fill();
  const sky = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
  if (state.doorOpen) { sky.addColorStop(0, '#f7c873'); sky.addColorStop(1, '#e88a5a'); }
  else { sky.addColorStop(0, '#101c33'); sky.addColorStop(1, '#24365c'); }
  rr(ctx, r.x, r.y, r.w, r.h, 6); ctx.fillStyle = sky; ctx.fill();
  ctx.clip();
  circle(ctx, r.x + 112, r.y + 52, 22, state.doorOpen ? '#fff3c4' : '#e8ecf4');
  circle(ctx, r.x + 104, r.y + 46, 19, state.doorOpen ? 'rgba(247,200,115,0)' : '#16233f');
  // rooftops
  ctx.fillStyle = 'rgba(8,12,22,0.85)';
  ctx.beginPath();
  ctx.moveTo(r.x, r.y + r.h); ctx.lineTo(r.x, r.y + 176); ctx.lineTo(r.x + 44, r.y + 150);
  ctx.lineTo(r.x + 84, r.y + 176); ctx.lineTo(r.x + 118, r.y + 158); ctx.lineTo(r.x + r.w, r.y + 184);
  ctx.lineTo(r.x + r.w, r.y + r.h); ctx.closePath(); ctx.fill();
  for (const [wx, wy] of [[26, 196], [62, 206], [104, 192]]) {
    ctx.fillStyle = 'rgba(238,194,122,0.9)'; ctx.fillRect(r.x + wx, r.y + wy, 9, 12);
  }
  // rain streaks
  if (!state.doorOpen) {
    ctx.strokeStyle = 'rgba(190,215,245,0.5)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 42; i++) {
      const rx = r.x + ((i * 53) % r.w);
      const ry = r.y + ((i * 97 + t * 260) % r.h);
      line(ctx, rx, ry, rx - 4, ry + 16, 'rgba(190,215,245,0.45)', 1.6);
    }
  }
  ctx.restore();
  line(ctx, r.x + r.w / 2, r.y, r.x + r.w / 2, r.y + r.h, PAL.woodDark, 8);
  line(ctx, r.x, r.y + r.h / 2, r.x + r.w, r.y + r.h / 2, PAL.woodDark, 8);
  // curtains
  for (const side of [0, 1]) {
    const cx = side ? r.x + r.w - 6 : r.x + 6;
    ctx.fillStyle = '#5d2430';
    ctx.beginPath();
    ctx.moveTo(cx - 16, r.y - 16); ctx.lineTo(cx + 16, r.y - 16);
    ctx.quadraticCurveTo(cx + (side ? 22 : -22), r.y + 120, cx + (side ? 12 : -12), r.y + r.h + 8);
    ctx.lineTo(cx - (side ? 12 : -12), r.y + r.h + 8);
    ctx.quadraticCurveTo(cx + (side ? -6 : 6), r.y + 120, cx - 16, r.y - 16);
    ctx.fill();
  }
}

export function drawBookshelf(ctx, state, t) {
  const r = rect('bookshelf');
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(r.x + r.w / 2, r.y + r.h + 8, r.w / 2, 14, 0, 0, Math.PI * 2); ctx.fill();
  rr(ctx, r.x, r.y, r.w, r.h, 8); ctx.fillStyle = PAL.woodDark; ctx.fill();
  rr(ctx, r.x + 10, r.y + 10, r.w - 20, r.h - 20, 5); ctx.fillStyle = '#241608'; ctx.fill();
  const spineColours = ['#7e2f35', '#274b4a', '#8d6fd8', '#c9973f', '#2fb3a3', '#5d3d22', '#31456e', '#e8a33d'];
  let seed = 31;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let shelf = 0; shelf < 4; shelf++) {
    const sy = r.y + 26 + shelf * 86;
    let x = r.x + 20;
    while (x < r.x + r.w - 34) {
      const bw = 13 + rnd() * 12, bh = 52 + rnd() * 16;
      // top shelf opens amber, violet, teal — the moth order, in plain sight
      let colour = spineColours[Math.floor(rnd() * spineColours.length)];
      if (shelf === 0 && x < r.x + 74) colour = [PAL.amber, PAL.violet, PAL.teal][Math.min(2, Math.floor((x - r.x - 20) / 18))];
      rr(ctx, x, sy + 66 - bh, bw, bh, 2); ctx.fillStyle = colour; ctx.fill();
      ctx.fillStyle = 'rgba(242,228,196,0.75)';
      ctx.fillRect(x + 2, sy + 66 - bh + 8, bw - 4, 3);
      ctx.fillRect(x + 2, sy + 66 - bh + bh - 12, bw - 4, 3);
      x += bw + 3;
    }
    ctx.fillStyle = PAL.wood; ctx.fillRect(r.x + 12, sy + 66, r.w - 24, 8);
  }
  // a brass hourglass on the second shelf
  circle(ctx, r.x + 158, r.y + 128, 4, PAL.brassLight);
}

export function drawFireplace(ctx, state, t) {
  const r = rect('fireplace');
  rr(ctx, r.x, r.y, r.w, r.h, 8); ctx.fillStyle = '#3a2c28'; ctx.fill();
  ctx.fillStyle = '#54403a';
  for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
    rr(ctx, r.x + 8 + col * 46 + (row % 2) * 20 - 10, r.y + 8 + row * 30, 40, 24, 3); ctx.fill();
  }
  rr(ctx, r.x - 8, r.y - 14, r.w + 16, 18, 5); ctx.fillStyle = PAL.wood; ctx.fill();
  // firebox
  rr(ctx, r.x + 42, r.y + 34, r.w - 84, r.h - 40, 40); ctx.fillStyle = '#140b06'; ctx.fill();
  const flick = 0.85 + Math.sin(t * 9) * 0.08 + Math.sin(t * 23) * 0.05;
  for (const [fx, fs, fc] of [[0.5, 1, '#e86a2a'], [0.38, 0.7, '#f29a3d'], [0.62, 0.75, '#f2b04d'], [0.5, 0.45, '#f7d774']]) {
    ctx.fillStyle = fc;
    ctx.beginPath();
    const bx = r.x + r.w * fx, by = r.y + r.h - 12;
    ctx.moveTo(bx - 20 * fs, by);
    ctx.quadraticCurveTo(bx - 16 * fs, by - 44 * fs * flick, bx, by - 66 * fs * flick);
    ctx.quadraticCurveTo(bx + 16 * fs, by - 44 * fs * flick, bx + 20 * fs, by);
    ctx.closePath(); ctx.fill();
  }
  line(ctx, r.x + 58, r.y + r.h - 14, r.x + r.w - 58, r.y + r.h - 20, '#2a1808', 10);
  // kettle on the mantel, clear of the bookshelf above
  circle(ctx, r.x + r.w - 34, r.y - 28, 15, '#22262e');
  line(ctx, r.x + r.w - 20, r.y - 32, r.x + r.w - 6, r.y - 42, '#22262e', 6);
}

export function drawRugAndCat(ctx, state, t) {
  const r = rect('rug');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(r.x + 40, r.y); ctx.lineTo(r.x + r.w - 40, r.y);
  ctx.lineTo(r.x + r.w, r.y + r.h); ctx.lineTo(r.x, r.y + r.h);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = PAL.rugRed; ctx.fillRect(r.x, r.y, r.w, r.h);
  ctx.strokeStyle = PAL.rugGold; ctx.lineWidth = 4;
  ctx.strokeRect(r.x + 26, r.y + 12, r.w - 52, r.h - 24);
  ctx.strokeStyle = 'rgba(47,179,163,0.8)'; ctx.lineWidth = 2;
  ctx.strokeRect(r.x + 44, r.y + 22, r.w - 88, r.h - 44);
  for (let i = 0; i < 7; i++) drawMoth(ctx, r.x + 90 + i * 66, r.y + r.h / 2, 34, 'rgba(238,194,122,0.5)', 0.25);
  ctx.restore();
  // curled corner (the brass key's hiding place)
  const cx = r.x + r.w - 66, cy = r.y + r.h - 18;
  ctx.fillStyle = '#5d2026';
  ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.lineTo(cx + 58, cy - 4); ctx.lineTo(cx + 30, cy - (state.rugLifted ? 34 : 16));
  ctx.closePath(); ctx.fill();
  if (state.catMoved && !state.rugLifted) {
    circle(ctx, cx + 18, cy - 6, 12, 'rgba(238,194,122,0.35)');
    text(ctx, '?', cx + 18, cy - 8, { size: 18, colour: PAL.brassLight, align: 'center' });
  }
  drawCat(ctx, state, t);
}

function drawCat(ctx, state, t) {
  const base = state.catMoved ? { x: 392, y: 556 } : { x: 612, y: 548 };
  const breathe = Math.sin(t * 1.6) * 2;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(base.x, base.y + 26, 74, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c2f38';
  ctx.beginPath(); ctx.ellipse(base.x, base.y + breathe * 0.3, 66, 30 + breathe, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, base.x + 52, base.y - 12, 24, '#2c2f38');
  for (const ear of [-14, 12]) {
    ctx.beginPath();
    ctx.moveTo(base.x + 52 + ear - 8, base.y - 28);
    ctx.lineTo(base.x + 52 + ear, base.y - 46);
    ctx.lineTo(base.x + 52 + ear + 10, base.y - 28);
    ctx.closePath(); ctx.fill();
  }
  // tail curled round, tip twitching
  ctx.strokeStyle = '#2c2f38'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(base.x - 30, base.y + 6, 48, Math.PI * 0.15, Math.PI * 1.05);
  ctx.stroke();
  const tipA = Math.PI * 1.05 + Math.sin(t * 2.2) * 0.12;
  circle(ctx, base.x - 30 + Math.cos(tipA) * 48, base.y + 6 + Math.sin(tipA) * 48, 7, '#3d414e');
  // closed eyes, or one open eye when moved
  ctx.strokeStyle = PAL.brassLight; ctx.lineWidth = 2.5;
  if (state.catMoved) { circle(ctx, base.x + 60, base.y - 14, 3.5, PAL.brassLight); }
  else {
    ctx.beginPath(); ctx.arc(base.x + 58, base.y - 16, 6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  }
  text(ctx, state.catMoved ? '…' : 'z z', base.x + 86, base.y - 40 + Math.sin(t * 1.6) * 3,
    { size: 15, colour: 'rgba(242,228,196,0.75)', align: 'center' });
}

export function drawPlant(ctx, state, t) {
  const r = rect('plant');
  const sway = Math.sin(t * 0.9) * 3;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(r.x + r.w / 2, r.y + r.h + 4, 52, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2e6b4f'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.34;
    const len = 78 + (i % 3) * 22;
    const ex = r.x + r.w / 2 + Math.cos(a) * len + sway, ey = r.y + 96 + Math.sin(a) * len;
    ctx.beginPath();
    ctx.moveTo(r.x + r.w / 2, r.y + 96);
    ctx.quadraticCurveTo(r.x + r.w / 2 + Math.cos(a) * len * 0.5, r.y + 96 + Math.sin(a) * len * 0.7, ex, ey);
    ctx.stroke();
    ctx.fillStyle = i % 2 ? '#37916a' : '#2e7d5b';
    ctx.beginPath(); ctx.ellipse(ex, ey, 15, 7, a, 0, Math.PI * 2); ctx.fill();
    for (let k = 1; k <= 3; k++) {
      const lx = r.x + r.w / 2 + Math.cos(a) * len * (k / 4) + sway * (k / 4);
      const ly = r.y + 96 + Math.sin(a) * len * (k / 4) - k * 3;
      ctx.beginPath(); ctx.ellipse(lx, ly, 11, 5, a + 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(lx, ly, 11, 5, a - 0.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = PAL.brass;
  ctx.beginPath();
  ctx.moveTo(r.x + 22, r.y + 92); ctx.lineTo(r.x + r.w - 22, r.y + 92);
  ctx.lineTo(r.x + r.w - 32, r.y + r.h); ctx.lineTo(r.x + 32, r.y + r.h);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAL.brassLight; ctx.fillRect(r.x + 18, r.y + 86, r.w - 36, 10);
  drawMoth(ctx, r.x + 30, r.y + 60 + Math.sin(t * 2) * 3, 26, PAL.teal, t * 2);
}

export function drawLampGlow(ctx, state, t) {
  const flick = 0.92 + Math.sin(t * 7) * 0.04 + Math.sin(t * 17) * 0.03;
  const glow = ctx.createRadialGradient(506, 306, 10, 506, 306, 430 * flick);
  glow.addColorStop(0, 'rgba(247,195,105,0.34)');
  glow.addColorStop(0.55, 'rgba(232,163,61,0.13)');
  glow.addColorStop(1, 'rgba(232,163,61,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 58, 1280, 570);
  // vignette for unease
  const vig = ctx.createRadialGradient(640, 340, 380, 640, 340, 880);
  vig.addColorStop(0, 'rgba(4,6,10,0)'); vig.addColorStop(1, 'rgba(4,6,10,0.5)');
  ctx.fillStyle = vig; ctx.fillRect(0, 58, 1280, 570);
  // three moths orbiting the lamp
  const colours = [PAL.amber, PAL.violet, PAL.teal];
  for (let i = 0; i < 3; i++) {
    const a = t * (0.55 + i * 0.13) + i * 2.1;
    const mx = 506 + Math.cos(a) * (58 + i * 17);
    const my = 296 + Math.sin(a * 1.7) * 30 - i * 8;
    drawMoth(ctx, mx, my, 30, colours[i], t * 6 + i);
  }
}

export function drawHover(ctx, state, t) {
  if (!state.hover || state.overlay) return;
  const r = rect(state.hover, state.scene);
  if (!r) return;
  ctx.save();
  ctx.strokeStyle = `rgba(238,194,122,${0.55 + Math.sin(t * 5) * 0.25})`;
  ctx.lineWidth = 2.5; ctx.setLineDash([8, 6]);
  rr(ctx, r.x - 4, r.y - 4, r.w + 8, r.h + 8, 12); ctx.stroke();
  ctx.restore();
}
