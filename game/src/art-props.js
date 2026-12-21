// The puzzle furniture: the moth painting (clue in plain sight, safe behind
// it), the grandfather clock that tells the safe's code, the desk with its
// symbol-dial drawer (lock 1), and the door with moth dials (lock 3).
// Each prop shows its state — open, wound, solved — so a screenshot reads
// the whole chain at a glance.

import { PAL, rr, circle, line, drawMoth, drawSymbol, text } from './draw.js';
import { rect, MOTH_DIALS } from './layout.js';
import { MOTH_HEX } from './config.js';
import { mothColours, dialSymbols } from './state.js';

export function drawPainting(ctx, state, t) {
  const r = rect('painting');
  // safe recess revealed when the painting has swung aside
  if (state.paintingSwung) drawSafeInWall(ctx, state, r);
  ctx.save();
  if (state.paintingSwung) {
    // hinged on its left edge, swung toward the window so the safe shows
    ctx.translate(r.x - 168, r.y + 10);
    ctx.rotate(-0.045);
    ctx.scale(0.8, 0.94);
    ctx.translate(-r.x, -r.y);
  }
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  rr(ctx, r.x - 12, r.y - 12, r.w + 24, r.h + 24, 8);
  ctx.fillStyle = '#6d4c1e'; ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  rr(ctx, r.x - 4, r.y - 4, r.w + 8, r.h + 8, 5); ctx.fillStyle = PAL.brass; ctx.fill();
  const sky = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
  sky.addColorStop(0, '#1c2b52'); sky.addColorStop(0.7, '#2c3f6e'); sky.addColorStop(1, '#4a3a5e');
  rr(ctx, r.x, r.y, r.w, r.h, 3); ctx.fillStyle = sky; ctx.fill();
  ctx.save();
  rr(ctx, r.x, r.y, r.w, r.h, 3); ctx.clip();
  circle(ctx, r.x + r.w / 2, r.y + 74, 44, '#e9e2c8');
  circle(ctx, r.x + r.w / 2 - 18, r.y + 62, 40, 'rgba(28,43,82,0.92)');
  for (let i = 0; i < 40; i++) {
    const sx = r.x + ((i * 67) % r.w), sy = r.y + ((i * 41) % (r.h - 50));
    circle(ctx, sx, sy, i % 5 ? 1.4 : 2.4, 'rgba(242,228,196,0.85)');
  }
  // rooftops silhouette
  ctx.fillStyle = '#131c33';
  ctx.beginPath();
  ctx.moveTo(r.x, r.y + r.h); ctx.lineTo(r.x, r.y + r.h - 34);
  ctx.lineTo(r.x + 60, r.y + r.h - 58); ctx.lineTo(r.x + 120, r.y + r.h - 34);
  ctx.lineTo(r.x + 186, r.y + r.h - 62); ctx.lineTo(r.x + r.w, r.y + r.h - 38);
  ctx.lineTo(r.x + r.w, r.y + r.h); ctx.closePath(); ctx.fill();
  // three moths, wings marked MOON STAR KEY — the drawer dial's answer,
  // hidden in plain sight; colours amber violet teal for the door.
  const moths = [
    { x: 0.24, y: 0.42, c: PAL.amber, s: 'moon' },
    { x: 0.52, y: 0.3, c: PAL.violet, s: 'star' },
    { x: 0.79, y: 0.44, c: PAL.teal, s: 'key' },
  ];
  moths.forEach((m, i) => {
    const mx = r.x + r.w * m.x, my = r.y + r.h * m.y + Math.sin(t * 1.4 + i * 2) * 3;
    drawMoth(ctx, mx, my, 74, m.c, 0.3 + i * 0.2);
    drawSymbol(ctx, m.s, mx, my + 2, 30, '#1c1420');
  });
  ctx.restore();
  text(ctx, '"What the clock forgets, the moths remember."', r.x + r.w / 2, r.y + r.h + 26,
    { size: 13.5, colour: PAL.brassLight, align: 'center', weight: 500 });
  ctx.restore();
}

function drawSafeInWall(ctx, state, r) {
  const sx = r.x + 62, sy = r.y + 26, sw = 168, sh = 140;
  rr(ctx, sx - 8, sy - 8, sw + 16, sh + 16, 8); ctx.fillStyle = '#0d1117'; ctx.fill();
  rr(ctx, sx, sy, sw, sh, 8); ctx.fillStyle = state.safeOpen ? '#2c3a44' : '#39434e'; ctx.fill();
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 2; ctx.stroke();
  if (state.safeOpen) {
    rr(ctx, sx + 14, sy + 14, sw - 28, sh - 28, 6); ctx.fillStyle = '#10161d'; ctx.fill();
    ctx.fillStyle = '#1d252e'; ctx.fillRect(sx + 14, sy + sh / 2 - 3, sw - 28, 6);
    text(ctx, 'LOCK 2 OPEN', sx + sw / 2, sy + 40, { size: 14.5, colour: PAL.teal, align: 'center' });
    text(ctx, 'iron key + moth lens', sx + sw / 2, sy + sh / 2 + 26, { size: 12.5, colour: PAL.cream, align: 'center', weight: 500 });
    text(ctx, 'taken · 0815', sx + sw / 2, sy + sh / 2 + 46, { size: 12, colour: PAL.brassLight, align: 'center', weight: 500 });
    // door swung wide on its hinge
    ctx.save();
    ctx.translate(sx + sw, sy); ctx.scale(0.34, 1); ctx.translate(-(sx + sw), -sy);
    rr(ctx, sx + sw - 6, sy + 4, 64, sh - 8, 8); ctx.fillStyle = '#46525e'; ctx.fill();
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 3; ctx.stroke();
    circle(ctx, sx + sw + 26, sy + sh / 2, 17, PAL.brass);
    ctx.restore();
  } else {
    text(ctx, 'SAFE', sx + sw / 2, sy + 26, { size: 15, colour: PAL.brassLight, align: 'center' });
    // mini keypad grid on the safe face
    for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) {
      rr(ctx, sx + 38 + col * 34, sy + 44 + row * 28, 26, 20, 4);
      ctx.fillStyle = '#1d252e'; ctx.fill();
      circle(ctx, sx + 51 + col * 34, sy + 54 + row * 28, 3, PAL.brassLight);
    }
  }
}

export function drawClock(ctx, state, t) {
  const r = rect('clock');
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(r.x + r.w / 2, r.y + r.h + 8, 66, 13, 0, 0, Math.PI * 2); ctx.fill();
  // case
  rr(ctx, r.x, r.y + 26, r.w, r.h - 26, 10); ctx.fillStyle = PAL.woodDark; ctx.fill();
  rr(ctx, r.x + 7, r.y + 33, r.w - 14, r.h - 40, 8); ctx.fillStyle = PAL.wood; ctx.fill();
  // arched hood
  ctx.beginPath();
  ctx.arc(r.x + r.w / 2, r.y + 62, r.w / 2, Math.PI, 0);
  ctx.lineTo(r.x + r.w, r.y + 96); ctx.lineTo(r.x, r.y + 96);
  ctx.closePath(); ctx.fillStyle = PAL.woodDark; ctx.fill();
  for (const fx of [r.x + 12, r.x + r.w / 2, r.x + r.w - 12]) circle(ctx, fx, r.y + 8, 9, PAL.brass);
  // face
  const fx = r.x + r.w / 2, fy = r.y + 86;
  circle(ctx, fx, fy, 47, PAL.brass);
  circle(ctx, fx, fy, 41, PAL.cream);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const big = i % 3 === 0;
    line(ctx, fx + Math.sin(a) * (big ? 30 : 34), fy - Math.cos(a) * (big ? 30 : 34),
      fx + Math.sin(a) * 38, fy - Math.cos(a) * 38, '#3c2712', big ? 3.5 : 2);
  }
  text(ctx, 'XII', fx, fy - 24, { size: 11, colour: '#3c2712', align: 'center' });
  // hands: stopped at 11:58 until wound, then they settle at 8:15
  let hour = 11 + 58 / 60, minute = 58;
  if (state.clockWound) {
    const k = Math.min(1, state.clockSpin);
    const spin = k < 1 ? (1 - k) * 24 : 0;
    hour = 8 + 15 / 60 + spin; minute = 15 + spin * 60;
  }
  const ha = ((hour % 12) / 12) * Math.PI * 2, ma = ((minute % 60) / 60) * Math.PI * 2;
  line(ctx, fx, fy, fx + Math.sin(ha) * 24, fy - Math.cos(ha) * 24, '#241608', 5);
  line(ctx, fx, fy, fx + Math.sin(ma) * 34, fy - Math.cos(ma) * 34, '#241608', 3.5);
  circle(ctx, fx, fy, 4.5, PAL.brass);
  if (state.clockWound) {
    rr(ctx, fx - 30, fy + 56, 60, 22, 6); ctx.fillStyle = 'rgba(16,20,29,0.85)'; ctx.fill();
    text(ctx, '8:15', fx, fy + 67, { size: 15, colour: PAL.amber, align: 'center' });
  }
  // glass door + pendulum
  const gx = r.x + 18, gy = r.y + 150, gw = r.w - 36, gh = 190;
  rr(ctx, gx, gy, gw, gh, 8);
  ctx.fillStyle = state.clockCaseOpen ? 'rgba(20,26,34,0.92)' : 'rgba(140,190,205,0.16)';
  ctx.fill();
  ctx.strokeStyle = PAL.woodDark; ctx.lineWidth = 4; ctx.stroke();
  const swing = state.clockWound ? Math.sin(t * 2.4) * 0.32 : 0.06;
  const px = fx + Math.sin(swing) * 118, py = gy + 24 + Math.cos(swing) * 118;
  line(ctx, fx, gy + 24, px, py, PAL.brass, 3.5);
  circle(ctx, px, py + 10, 17, PAL.brass);
  circle(ctx, px - 5, py + 4, 6, PAL.brassLight);
  // weights
  for (const wx of [gx + 14, gx + gw - 14]) {
    line(ctx, wx, gy + 8, wx, gy + 96, 'rgba(201,151,63,0.7)', 2);
    rr(ctx, wx - 7, gy + 96, 14, 42, 6); ctx.fillStyle = PAL.brass; ctx.fill();
  }
  if (!state.clockCaseOpen) {
    circle(ctx, fx, gy + gh + 18, 9, PAL.brass);
    circle(ctx, fx, gy + gh + 15, 3.5, '#241608');
    ctx.fillRect(fx - 1.8, gy + gh + 17, 3.6, 7);
  } else if (!state.clockWound) {
    rr(ctx, fx - 11, gy + gh + 8, 22, 22, 4); ctx.fillStyle = '#241608'; ctx.fill();
    ctx.strokeStyle = PAL.brassLight; ctx.lineWidth = 2; ctx.stroke();
  }
  text(ctx, state.clockWound ? 'ticking' : state.clockCaseOpen ? 'socket empty' : 'case locked',
    fx + 34, r.y + r.h - 14, { size: 11.5, colour: PAL.brassLight, align: 'center', weight: 500 });
}

export function drawDesk(ctx, state, t) {
  const r = rect('desk');
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(r.x + r.w / 2, r.y + r.h + 6, r.w / 2, 14, 0, 0, Math.PI * 2); ctx.fill();
  // legs + body
  ctx.fillStyle = PAL.woodDark;
  ctx.fillRect(r.x + 14, r.y + 52, 18, r.h - 52);
  ctx.fillRect(r.x + r.w - 32, r.y + 52, 18, r.h - 52);
  rr(ctx, r.x, r.y + 34, r.w, 78, 6); ctx.fillStyle = PAL.wood; ctx.fill();
  // desktop
  rr(ctx, r.x - 12, r.y + 20, r.w + 24, 22, 6); ctx.fillStyle = '#6d4c2a'; ctx.fill();
  ctx.fillStyle = 'rgba(238,194,122,0.25)'; ctx.fillRect(r.x - 12, r.y + 20, r.w + 24, 4);
  // papers with gear sketches, ink pot, teacup
  ctx.save();
  ctx.translate(r.x + 150, r.y + 18); ctx.rotate(-0.04);
  rr(ctx, -62, -14, 124, 34, 3); ctx.fillStyle = PAL.paper; ctx.fill();
  drawSymbol(ctx, 'gear', -34, 3, 34, '#7a5c2e');
  drawSymbol(ctx, 'gear', 6, 0, 24, '#7a5c2e');
  for (let i = 0; i < 3; i++) line(ctx, 28, -8 + i * 9, 56, -8 + i * 9, '#8a744a', 2.5);
  ctx.restore();
  circle(ctx, r.x + 252, r.y + 12, 11, '#1d252e');
  circle(ctx, r.x + 252, r.y + 9, 6, '#31456e');
  line(ctx, r.x + 258, r.y + 6, r.x + 282, r.y - 16, PAL.cream, 3);
  circle(ctx, r.x + 292, r.y + 14, 13, PAL.cream);
  circle(ctx, r.x + 292, r.y + 12, 9, '#6d4c2a');
  // left drawer (plain) + right drawer = lock 1, the symbol dial
  rr(ctx, r.x + 18, r.y + 48, 118, 52, 5); ctx.fillStyle = '#4e3418'; ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2; ctx.stroke();
  circle(ctx, r.x + 77, r.y + 74, 7, PAL.brass);
  const d = rect('drawer');
  const shake = state.dialShake > 0 ? Math.sin(state.elapsed * 60) * 3 * state.dialShake : 0;
  ctx.save(); ctx.translate(shake, 0);
  rr(ctx, d.x, d.y, d.w, d.h, 6);
  ctx.fillStyle = state.drawerOpen ? '#2e4a3a' : '#4e3418'; ctx.fill();
  ctx.strokeStyle = state.drawerOpen ? PAL.teal : PAL.brass; ctx.lineWidth = 2.5; ctx.stroke();
  if (state.drawerOpen) {
    text(ctx, 'LOCK 1 OPEN', d.x + d.w / 2, d.y + 24, { size: 14, colour: PAL.teal, align: 'center' });
    text(ctx, 'crank + note taken', d.x + d.w / 2, d.y + 46, { size: 12.5, colour: PAL.cream, align: 'center', weight: 500 });
  } else {
    text(ctx, 'LOCK 1 · DIAL', d.x + d.w / 2, d.y + 15, { size: 11.5, colour: PAL.brassLight, align: 'center' });
    dialSymbols(state).forEach((sym, i) => {
      const wx = d.x + 34 + i * 50, wy = d.y + 46;
      circle(ctx, wx, wy, 19, '#1d252e');
      ctx.strokeStyle = PAL.brass; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(wx, wy, 19, 0, Math.PI * 2); ctx.stroke();
      drawSymbol(ctx, sym, wx, wy, 26, PAL.brassLight);
    });
  }
  ctx.restore();
  drawLamp(ctx, state, t);
}

function drawLamp(ctx, state, t) {
  const lx = 506, ly = 356;
  ctx.fillStyle = PAL.brass;
  ctx.beginPath(); ctx.ellipse(lx, ly, 30, 8, 0, 0, Math.PI * 2); ctx.fill();
  line(ctx, lx, ly - 4, lx, ly - 34, PAL.brass, 6);
  // glass chimney + flame
  const flick = Math.sin(t * 11) * 2;
  ctx.fillStyle = 'rgba(190,225,235,0.22)';
  ctx.beginPath();
  ctx.moveTo(lx - 17, ly - 30);
  ctx.quadraticCurveTo(lx - 20, ly - 78, lx - 9, ly - 96);
  ctx.lineTo(lx + 9, ly - 96);
  ctx.quadraticCurveTo(lx + 20, ly - 78, lx + 17, ly - 30);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(238,194,122,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#f7d774';
  ctx.beginPath();
  ctx.moveTo(lx - 8, ly - 34);
  ctx.quadraticCurveTo(lx - 9, ly - 58, lx + flick, ly - 76);
  ctx.quadraticCurveTo(lx + 9, ly - 58, lx + 8, ly - 34);
  ctx.closePath(); ctx.fill();
  circle(ctx, lx, ly - 48, 26, 'rgba(247,195,105,0.28)');
}

export function drawDoor(ctx, state, t) {
  const r = rect('door');
  // dawn light spilling when open
  if (state.doorSwing > 0) {
    const k = Math.min(1, state.doorSwing);
    const grad = ctx.createLinearGradient(r.x, 0, r.x + r.w + 160, 0);
    grad.addColorStop(0, `rgba(247,200,115,${0.75 * k})`);
    grad.addColorStop(1, 'rgba(247,200,115,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(r.x + 14, r.y + 20); ctx.lineTo(r.x + r.w - 6, r.y + 20);
    ctx.lineTo(r.x + r.w + 190, 628); ctx.lineTo(r.x - 120, 628);
    ctx.closePath(); ctx.fill();
  }
  rr(ctx, r.x - 12, r.y - 14, r.w + 24, r.h + 14, 10); ctx.fillStyle = PAL.woodDark; ctx.fill();
  // doorway (dawn beyond)
  const dawn = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
  dawn.addColorStop(0, '#f7d774'); dawn.addColorStop(0.6, '#f2a65a'); dawn.addColorStop(1, '#c96a4a');
  rr(ctx, r.x, r.y, r.w, r.h, 8); ctx.fillStyle = state.doorOpen ? dawn : '#241608'; ctx.fill();
  if (state.doorOpen) {
    circle(ctx, r.x + r.w / 2, r.y + 150, 40, '#fff3c4');
    ctx.fillStyle = 'rgba(90,50,40,0.8)';
    ctx.beginPath();
    ctx.moveTo(r.x, r.y + r.h); ctx.lineTo(r.x, r.y + 330);
    ctx.lineTo(r.x + 70, r.y + 296); ctx.lineTo(r.x + 140, r.y + 330);
    ctx.lineTo(r.x + r.w, r.y + 306); ctx.lineTo(r.x + r.w, r.y + r.h);
    ctx.closePath(); ctx.fill();
    for (let i = 0; i < 3; i++) drawMoth(ctx, r.x + 50 + i * 58, r.y + 90 + Math.sin(t * 2 + i * 2) * 8, 40,
      [PAL.amber, PAL.violet, PAL.teal][i], t * 5 + i);
  }
  // the door leaf, swinging on its left hinge
  const swing = Math.min(1, state.doorSwing);
  ctx.save();
  ctx.translate(r.x, 0);
  ctx.scale(1 - swing * 0.86, 1);
  ctx.translate(-r.x, 0);
  if (swing < 0.98) {
    rr(ctx, r.x, r.y, r.w, r.h, 8); ctx.fillStyle = '#3f5a52'; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 3; ctx.stroke();
    for (const py of [r.y + 26, r.y + 196, r.y + 330]) {
      rr(ctx, r.x + 22, py, r.w - 44, py === r.y + 196 ? 112 : 92, 8);
      ctx.fillStyle = '#35504a'; ctx.fill();
      ctx.strokeStyle = 'rgba(238,194,122,0.35)'; ctx.lineWidth = 2; ctx.stroke();
    }
    // stained-glass moth window
    rr(ctx, r.x + 62, r.y + 40, 94, 64, 30); ctx.fillStyle = '#20344e'; ctx.fill();
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 3; ctx.stroke();
    drawMoth(ctx, r.x + r.w / 2, r.y + 72, 62, PAL.amber, 0.3);
    text(ctx, 'LOCK 3 · MOTH DOOR', r.x + r.w / 2, r.y + 124, { size: 13, colour: PAL.brassLight, align: 'center' });
    // moth dials
    mothColours(state).forEach((colour, i) => {
      const d = MOTH_DIALS[i];
      circle(ctx, d.x, d.y, d.r + 5, '#1d252e');
      ctx.strokeStyle = PAL.brass; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r + 5, 0, Math.PI * 2); ctx.stroke();
      drawMoth(ctx, d.x, d.y, 40, MOTH_HEX[colour], 0.25);
      text(ctx, colour.toUpperCase(), d.x, d.y + 44, { size: 10.5, colour: MOTH_HEX[colour], align: 'center' });
    });
    // keyhole plate
    rr(ctx, r.x + r.w - 58, r.y + 248, 38, 74, 10); ctx.fillStyle = PAL.brass; ctx.fill();
    circle(ctx, r.x + r.w - 39, r.y + 274, 9, '#241608');
    ctx.fillRect(r.x + r.w - 42.5, r.y + 280, 7, 18);
    circle(ctx, r.x + 34, r.y + 284, 13, PAL.brass);
    circle(ctx, r.x + 34, r.y + 284, 7, PAL.brassLight);
  }
  ctx.restore();
  if (!state.doorOpen) {
    text(ctx, 'three moths, one flight order', r.x + r.w / 2, r.y + r.h - 20,
      { size: 12.5, colour: 'rgba(242,228,196,0.8)', align: 'center', weight: 500 });
  }
}
