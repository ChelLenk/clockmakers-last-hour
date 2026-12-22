// The two new rooms: the conservatory (glass roof, fountain, the moonflower
// latch — lock 3) and the vault annex (shelves, portrait, the gear-lock —
// lock 4), plus the collectible moths and journal pages that hide in all
// three rooms. All art is code, painted inside layout.js rectangles so what
// you see is exactly what you can click.

import { PAL, rr, circle, line, grain, drawMoth, text } from './draw.js';
import { rect, GEARS } from './layout.js';
import { COLLECTIBLE_MOTHS, JOURNAL_PAGES, MOTH_HEX, WATER_ORDER } from './config.js';

function pot(ctx, cx, baseY, w, colour = '#8a4a2e') {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, baseY - 52); ctx.lineTo(cx + w / 2, baseY - 52);
  ctx.lineTo(cx + w / 2 - 12, baseY); ctx.lineTo(cx - w / 2 + 12, baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(242,228,196,0.25)'; ctx.fillRect(cx - w / 2 - 4, baseY - 60, w + 8, 10);
}

function fronds(ctx, cx, cy, t, n = 9, len = 95, colourA = '#37916a', colourB = '#2e7d5b') {
  const sway = Math.sin(t * 0.9 + cx) * 3;
  ctx.strokeStyle = '#2e6b4f'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.34;
    const ex = cx + Math.cos(a) * len + sway, ey = cy + Math.sin(a) * len;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.quadraticCurveTo(cx + Math.cos(a) * len * 0.5, cy + Math.sin(a) * len * 0.7, ex, ey);
    ctx.stroke();
    ctx.fillStyle = i % 2 ? colourA : colourB;
    ctx.beginPath(); ctx.ellipse(ex, ey, 16, 7, a, 0, Math.PI * 2); ctx.fill();
    for (let k = 1; k <= 3; k++) {
      const lx = cx + Math.cos(a) * len * (k / 4) + sway * (k / 4);
      const ly = cy + Math.sin(a) * len * (k / 4) - k * 3;
      ctx.beginPath(); ctx.ellipse(lx, ly, 11, 5, a + 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(lx, ly, 11, 5, a - 0.5, 0, Math.PI * 2); ctx.fill();
    }
  }
}

function label(ctx, str, x, y) {
  text(ctx, str, x, y, { size: 13, colour: 'rgba(242,228,196,0.85)', align: 'center' });
}

export function drawConservatory(ctx, state, t) {
  // night glass: sky, moon, rain, iron ribs
  const sky = ctx.createLinearGradient(0, 58, 0, 470);
  sky.addColorStop(0, '#0e1a30'); sky.addColorStop(1, '#1d3a3a');
  ctx.fillStyle = sky; ctx.fillRect(0, 58, 1280, 570);
  circle(ctx, 1050, 150, 40, '#e9e2c8');
  circle(ctx, 1032, 138, 36, 'rgba(14,26,48,0.92)');
  for (let i = 0; i < 70; i++) circle(ctx, (i * 173) % 1280, 70 + ((i * 61) % 300), i % 5 ? 1.5 : 2.6, 'rgba(242,228,196,0.7)');
  ctx.strokeStyle = 'rgba(190,215,245,0.4)'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 60; i++) {
    const rx = (i * 97) % 1280, ry = 70 + ((i * 131 + t * 300) % 400);
    line(ctx, rx, ry, rx - 4, ry + 15, 'rgba(190,215,245,0.35)', 1.5);
  }
  ctx.strokeStyle = 'rgba(20,34,34,0.9)'; ctx.lineWidth = 7;
  for (let i = 0; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 160, 470);
    ctx.quadraticCurveTo(640, -140, 1280 - i * 160, 470);
    ctx.stroke();
  }
  line(ctx, 0, 210, 1280, 210, 'rgba(20,34,34,0.85)', 6);
  line(ctx, 0, 340, 1280, 340, 'rgba(20,34,34,0.6)', 5);
  // stone floor
  const floor = ctx.createLinearGradient(0, 470, 0, 628);
  floor.addColorStop(0, '#2c3a38'); floor.addColorStop(1, '#3d4f4a');
  ctx.fillStyle = floor; ctx.fillRect(0, 470, 1280, 158);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
  for (let i = 0; i <= 10; i++) line(ctx, i * 128, 470, 640 + (i * 128 - 640) * 1.6, 628, 'rgba(0,0,0,0.35)', 2);
  for (let y = 500; y < 628; y += 42) line(ctx, 0, y, 1280, y, 'rgba(0,0,0,0.25)', 2);
  grain(ctx, 0, 58, 1280, 570, 400, 'rgba(200,255,230,0.03)', 23);

  // hanging lanterns
  for (let i = 0; i < 4; i++) {
    const lx = 480 + i * 110, ly = 150 + Math.sin(t * 1.1 + i * 1.7) * 5;
    line(ctx, lx, 96, lx, ly - 26, 'rgba(0,0,0,0.7)', 2.5);
    const glow = ctx.createRadialGradient(lx, ly, 4, lx, ly, 74);
    glow.addColorStop(0, 'rgba(247,195,105,0.5)'); glow.addColorStop(1, 'rgba(247,195,105,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(lx, ly, 74, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(lx, ly, 24, 30, 0, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? '#e8a33d' : '#d86a7e'; ctx.fill();
    ctx.strokeStyle = 'rgba(90,40,20,0.7)'; ctx.lineWidth = 2;
    for (const k of [-14, 0, 14]) { ctx.beginPath(); ctx.ellipse(lx + k * 0.4, ly, Math.abs(24 - Math.abs(k)), 30, 0, 0, Math.PI * 2); ctx.stroke(); }
    drawMoth(ctx, lx + 34, ly - 14 + Math.sin(t * 3 + i) * 6, 24, [PAL.amber, PAL.violet, PAL.teal, PAL.rose][i], t * 6 + i);
  }

  // fern (water first)
  fronds(ctx, 169, 470, t, 9, 118);
  pot(ctx, 169, 540, 104);
  label(ctx, state.waterSeq >= 1 || state.moonflowerOpen ? 'FERN ✓' : 'FERN', 169, 562);

  // orchid (water second)
  fronds(ctx, 390, 478, t + 2, 6, 74, '#4a9a6a', '#357a54');
  ctx.strokeStyle = '#357a54'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(390, 478); ctx.quadraticCurveTo(420, 400, 392, 338); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const fx = 392 + Math.sin(i * 2.2) * 26, fy = 338 + i * 26;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ctx.fillStyle = i % 2 ? '#d86a7e' : '#e88aa0';
      ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * 11, fy + Math.sin(a) * 11, 11, 6, a, 0, Math.PI * 2); ctx.fill();
    }
    circle(ctx, fx, fy, 5, PAL.amber);
  }
  pot(ctx, 390, 540, 92, '#5d3d6e');
  label(ctx, state.waterSeq >= 2 || state.moonflowerOpen ? 'ORCHID ✓' : 'ORCHID', 390, 562);

  // fountain
  const fr = rect('fountain', 'conservatory');
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(640, 548, 120, 16, 0, 0, Math.PI * 2); ctx.fill();
  rr(ctx, fr.x + 14, 486, fr.w - 28, 52, 12); ctx.fillStyle = '#54655f'; ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(640, 492, 86, 15, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#2e6b7a'; ctx.fill();
  ctx.fillStyle = '#43544e'; ctx.fillRect(628, 400, 24, 92);
  ctx.beginPath(); ctx.ellipse(640, 404, 52, 12, 0, 0, Math.PI * 2); ctx.fillStyle = '#54655f'; ctx.fill();
  circle(ctx, 640, 384, 13, PAL.brass);
  drawMoth(ctx, 640, 360, 40, PAL.brassLight, 0.3);
  ctx.strokeStyle = 'rgba(160,220,235,0.75)'; ctx.lineWidth = 3;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(640 + side * 8, 392);
    ctx.quadraticCurveTo(640 + side * 62, 420 + Math.sin(t * 6) * 3, 640 + side * 74, 488);
    ctx.stroke();
  }
  for (let i = 0; i < 8; i++) {
    const a = t * 2 + i * 0.8;
    circle(ctx, 640 + Math.cos(a) * 52, 490 + Math.sin(a * 3) * 4, 2.4, 'rgba(200,240,250,0.8)');
  }
  label(ctx, 'FOUNTAIN', 640, 562);

  // herb pots + cactus (never water her)
  for (let i = 0; i < 3; i++) {
    const hx = 806 + i * 40;
    fronds(ctx, hx, 300, t + i, 5, 42, '#5aa86a', '#3f8a54');
    pot(ctx, hx, 338, 36, '#7a5a34');
  }
  label(ctx, 'HERBS', 840, 356);
  ctx.fillStyle = '#2e7d5b';
  rr(ctx, 818, 398, 44, 118, 22); ctx.fill();
  rr(ctx, 792, 436, 26, 54, 13); ctx.fill();
  rr(ctx, 862, 424, 26, 62, 13); ctx.fill();
  ctx.strokeStyle = 'rgba(242,228,196,0.8)'; ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    const sx = 826 + (i % 3) * 14, sy = 414 + Math.floor(i / 3) * 26;
    line(ctx, sx, sy, sx + 7, sy - 7, 'rgba(242,228,196,0.8)', 2);
  }
  circle(ctx, 840, 392, 10, PAL.rose);
  pot(ctx, 840, 540, 84, '#8a4a2e');
  label(ctx, 'CACTUS ✕', 840, 562);

  // moonflower trellis (lock 3)
  const mr = rect('moonflower', 'conservatory');
  ctx.strokeStyle = '#3c2712'; ctx.lineWidth = 6;
  for (let i = 0; i < 4; i++) line(ctx, mr.x + 26 + i * 56, mr.y + 30, mr.x + 26 + i * 56, 520, '#3c2712', 6);
  for (let i = 0; i < 5; i++) line(ctx, mr.x + 10, mr.y + 70 + i * 74, mr.x + mr.w - 10, mr.y + 70 + i * 74, 'rgba(60,39,18,0.8)', 4);
  ctx.strokeStyle = '#2e6b4f'; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(mr.x + 40, 520);
  ctx.bezierCurveTo(mr.x + 170, 430, mr.x + 30, 330, mr.x + 110, 250);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const lx = mr.x + 40 + ((i * 67) % 150), ly = 500 - i * 24;
    ctx.fillStyle = i % 2 ? '#37916a' : '#2e7d5b';
    ctx.beginPath(); ctx.ellipse(lx, ly, 17, 9, i * 0.7, 0, Math.PI * 2); ctx.fill();
  }
  // the bloom itself
  const bx = 1040, by = 300;
  if (state.moonflowerOpen) {
    const glow = ctx.createRadialGradient(bx, by, 6, bx, by, 130);
    glow.addColorStop(0, 'rgba(250,244,214,0.65)'); glow.addColorStop(1, 'rgba(250,244,214,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(bx, by, 130, 0, Math.PI * 2); ctx.fill();
    for (let p = 0; p < 8; p++) {
      const a = (p / 8) * Math.PI * 2 + Math.sin(t) * 0.03;
      ctx.fillStyle = '#f7efda';
      ctx.beginPath(); ctx.ellipse(bx + Math.cos(a) * 42, by + Math.sin(a) * 42, 40, 18, a, 0, Math.PI * 2); ctx.fill();
    }
    circle(ctx, bx, by, 17, PAL.amber);
    drawMoth(ctx, bx, by - 74 + Math.sin(t * 2.4) * 5, 44, PAL.cream, t * 5);
  } else {
    ctx.fillStyle = '#cfe0c8';
    ctx.beginPath(); ctx.ellipse(bx, by, 26, 44, 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(46,107,79,0.8)'; ctx.lineWidth = 3;
    for (const k of [-12, 0, 12]) { ctx.beginPath(); ctx.moveTo(bx + k, by - 38); ctx.quadraticCurveTo(bx + k * 1.6, by, bx + k, by + 38); ctx.stroke(); }
  }
  // watering-order pips
  for (let i = 0; i < 3; i++) {
    const px = 990 + i * 50, py = 196;
    circle(ctx, px, py, 15, state.moonflowerOpen || i < state.waterSeq ? PAL.teal : 'rgba(20,34,34,0.8)');
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(px, py, 15, 0, Math.PI * 2); ctx.stroke();
    text(ctx, state.moonflowerOpen || i < state.waterSeq ? '✓' : '💧', px, py + 1,
      { size: 13, colour: PAL.cream, align: 'center' });
  }
  label(ctx, state.moonflowerOpen ? 'MOONFLOWER ✓ lock 3 open' : 'MOONFLOWER · lock 3', 1040, 540);

  // potting bench + watering can
  const br = rect('bench', 'conservatory');
  rr(ctx, br.x, 528, br.w, 16, 4); ctx.fillStyle = PAL.wood; ctx.fill();
  ctx.fillStyle = PAL.woodDark;
  ctx.fillRect(br.x + 16, 544, 14, 62); ctx.fillRect(br.x + br.w - 30, 544, 14, 62);
  ctx.fillStyle = '#3f7a8a';
  ctx.beginPath(); ctx.ellipse(1150, 506, 30, 22, 0, 0, Math.PI * 2); ctx.fill();
  line(ctx, 1124, 500, 1096, 484, '#3f7a8a', 9);
  circle(ctx, 1092, 482, 9, '#356a78');
  ctx.strokeStyle = '#356a78'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(1150, 496, 26, Math.PI, 0); ctx.stroke();
  label(ctx, 'POTTING BENCH', 1080, 618);
  text(ctx, 'Lock 3 · water fern → orchid → moonflower (never the cactus)', 640, 124,
    { size: 15, colour: 'rgba(242,228,196,0.9)', align: 'center' });
}

function drawGear(ctx, g, turns, t, open) {
  const rot = turns * Math.PI / 2;
  ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(rot);
  ctx.fillStyle = open ? '#8a6a2e' : PAL.brass;
  for (let i = 0; i < 8; i++) {
    ctx.save(); ctx.rotate((i * Math.PI) / 4);
    rr(ctx, -11, -g.r - 10, 22, 26, 5); ctx.fill();
    ctx.restore();
  }
  circle(ctx, 0, 0, g.r, open ? '#a87f36' : '#c9973f');
  circle(ctx, 0, 0, g.r - 16, '#5d4318');
  circle(ctx, 0, 0, 17, '#2c2110');
  // pointer tooth at "up" when turns = 0
  ctx.fillStyle = PAL.cream;
  ctx.beginPath(); ctx.moveTo(-8, -g.r + 6); ctx.lineTo(8, -g.r + 6); ctx.lineTo(0, -g.r - 12); ctx.closePath(); ctx.fill();
  ctx.restore();
  // fixed tick marks: 0 / I / II / III around the rim
  for (let k = 0; k < 4; k++) {
    const a = -Math.PI / 2 + k * Math.PI / 2;
    const tx = g.x + Math.cos(a) * (g.r + 26), ty = g.y + Math.sin(a) * (g.r + 26);
    circle(ctx, tx, ty, 4, k === turns ? PAL.teal : 'rgba(242,228,196,0.45)');
  }
  const roman = ['0', 'I', 'II', 'III'];
  text(ctx, roman[turns], g.x, g.y + 1, { size: 24, colour: PAL.cream, align: 'center' });
}

export function drawVault(ctx, state, t) {
  const wall = ctx.createLinearGradient(0, 58, 0, 470);
  wall.addColorStop(0, '#33302e'); wall.addColorStop(1, '#242120');
  ctx.fillStyle = wall; ctx.fillRect(0, 58, 1280, 412);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
  for (let row = 0; row < 7; row++) {
    line(ctx, 0, 110 + row * 56, 1280, 110 + row * 56, 'rgba(0,0,0,0.3)', 2);
    for (let col = 0; col < 9; col++) {
      const x = col * 150 + (row % 2) * 75;
      line(ctx, x, 58 + row * 56, x, 114 + row * 56, 'rgba(0,0,0,0.25)', 2);
    }
  }
  const floor = ctx.createLinearGradient(0, 470, 0, 628);
  floor.addColorStop(0, '#2a2118'); floor.addColorStop(1, '#3d2f1e');
  ctx.fillStyle = floor; ctx.fillRect(0, 470, 1280, 158);
  for (let i = 0; i <= 12; i++) line(ctx, i * 112, 470, 640 + (i * 112 - 640) * 1.6, 628, 'rgba(0,0,0,0.35)', 2);
  grain(ctx, 0, 58, 1280, 570, 420, 'rgba(255,230,190,0.03)', 37);
  // candle glow right, lantern glow left
  for (const [gx, gy] of [[1120, 430], [200, 170]]) {
    const glow = ctx.createRadialGradient(gx, gy, 8, gx, gy, 300);
    glow.addColorStop(0, 'rgba(247,195,105,0.26)'); glow.addColorStop(1, 'rgba(247,195,105,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 58, 1280, 570);
  }

  // shelves with jars and ledgers
  const sr = rect('shelves', 'vault');
  rr(ctx, sr.x, sr.y, sr.w, sr.h, 8); ctx.fillStyle = PAL.woodDark; ctx.fill();
  rr(ctx, sr.x + 10, sr.y + 10, sr.w - 20, sr.h - 20, 5); ctx.fillStyle = '#1c130a'; ctx.fill();
  const jarColours = ['#2fb3a3', '#8d6fd8', '#e8a33d', '#d86a7e', '#7e2f35'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const sy = sr.y + 36 + shelf * 106;
    for (let i = 0; i < 5; i++) {
      const jx = sr.x + 34 + i * 50;
      if ((shelf + i) % 3 === 2) {
        rr(ctx, jx - 13, sy + 6, 26, 58, 3);
        ctx.fillStyle = jarColours[(shelf * 2 + i) % jarColours.length]; ctx.fill();
        ctx.fillStyle = 'rgba(242,228,196,0.8)'; ctx.fillRect(jx - 9, sy + 16, 18, 4);
      } else {
        rr(ctx, jx - 15, sy + 18, 30, 46, 8);
        ctx.fillStyle = 'rgba(160,210,200,0.28)'; ctx.fill();
        ctx.strokeStyle = 'rgba(220,240,235,0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
        drawMoth(ctx, jx, sy + 42, 26, jarColours[(shelf + i) % jarColours.length], 0.2);
        ctx.fillStyle = PAL.brass; ctx.fillRect(jx - 11, sy + 10, 22, 9);
      }
    }
    ctx.fillStyle = PAL.wood; ctx.fillRect(sr.x + 12, sy + 66, sr.w - 24, 8);
  }
  label(ctx, 'FLIGHT LEDGERS', sr.x + sr.w / 2, sr.y + sr.h + 22);

  // chart cabinet + gear-lock (lock 4)
  const cr = rect('chartCabinet', 'vault');
  rr(ctx, cr.x, cr.y, cr.w, cr.h, 10);
  ctx.fillStyle = state.gearLockOpen ? '#2e4a3a' : '#3a2c18'; ctx.fill();
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 2.5; ctx.stroke();
  if (state.gearLockOpen) {
    // star chart unrolled
    rr(ctx, cr.x + 90, cr.y + 14, cr.w - 180, cr.h - 28, 6);
    ctx.fillStyle = '#16233f'; ctx.fill();
    for (let i = 0; i < 26; i++) circle(ctx, cr.x + 110 + ((i * 61) % (cr.w - 220)), cr.y + 24 + ((i * 29) % (cr.h - 48)), 1.8, 'rgba(242,228,196,0.9)');
    drawMoth(ctx, cr.x + cr.w / 2, cr.y + cr.h / 2, 54, PAL.amber, 0.3);
    text(ctx, 'STAR CHART ✓', cr.x + cr.w / 2, cr.y + cr.h - 16, { size: 13, colour: PAL.teal, align: 'center' });
  } else {
    text(ctx, 'CHART CABINET', cr.x + cr.w / 2, cr.y + 34, { size: 17, colour: PAL.brassLight, align: 'center' });
    text(ctx, 'behind the gear-lock — click each gear a quarter-turn at a time', cr.x + cr.w / 2, cr.y + 60,
      { size: 13, colour: 'rgba(242,228,196,0.75)', align: 'center', weight: 500 });
  }
  rr(ctx, 400, 232, 490, 176, 16);
  ctx.fillStyle = 'rgba(24,20,16,0.88)'; ctx.fill();
  ctx.strokeStyle = state.gearLockOpen ? PAL.teal : PAL.brass; ctx.lineWidth = 3; ctx.stroke();
  GEARS.forEach((g, i) => drawGear(ctx, g, state.gears[i], t, state.gearLockOpen));
  label(ctx, state.gearLockOpen ? 'GEAR-LOCK ✓ lock 4 open' : 'GEAR-LOCK · lock 4', 645, 222);
  // engraved plate
  const pr = rect('plate', 'vault');
  rr(ctx, pr.x, pr.y, pr.w, pr.h, 8); ctx.fillStyle = '#8a6a2e'; ctx.fill();
  ctx.strokeStyle = PAL.brassLight; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'II · I · III', pr.x + pr.w / 2, pr.y + 20, { size: 22, colour: '#241a08', align: 'center' });
  text(ctx, 'trust brass over memory', pr.x + pr.w / 2, pr.y + 42, { size: 12, colour: 'rgba(36,26,8,0.8)', align: 'center', weight: 500 });

  // portrait
  const por = rect('portrait', 'vault');
  rr(ctx, por.x - 8, por.y - 8, por.w + 16, por.h + 16, 8); ctx.fillStyle = '#6d4c1e'; ctx.fill();
  const psky = ctx.createLinearGradient(0, por.y, 0, por.y + por.h);
  psky.addColorStop(0, '#31456e'); psky.addColorStop(1, '#4a3a5e');
  rr(ctx, por.x, por.y, por.w, por.h, 4); ctx.fillStyle = psky; ctx.fill();
  circle(ctx, por.x + 90, por.y + 84, 34, '#d9b48a');
  ctx.fillStyle = '#2c2118';
  ctx.beginPath(); ctx.arc(por.x + 90, por.y + 70, 36, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#274b4a';
  ctx.beginPath();
  ctx.moveTo(por.x + 30, por.y + por.h); ctx.lineTo(por.x + 52, por.y + 132);
  ctx.lineTo(por.x + 128, por.y + 132); ctx.lineTo(por.x + 150, por.y + por.h);
  ctx.closePath(); ctx.fill();
  drawMoth(ctx, por.x + 138, por.y + 96 + Math.sin(t * 2) * 4, 44, PAL.amber, t * 5);
  label(ctx, 'ELIAS VANE', por.x + por.w / 2, por.y + por.h + 26);

  // vault desk + candle
  const dr = rect('vaultDesk', 'vault');
  rr(ctx, dr.x, 492, dr.w, 18, 4); ctx.fillStyle = PAL.wood; ctx.fill();
  ctx.fillStyle = PAL.woodDark;
  ctx.fillRect(dr.x + 18, 510, 16, 96); ctx.fillRect(dr.x + dr.w - 34, 510, 16, 96);
  rr(ctx, dr.x + 60, 514, dr.w - 120, 54, 6); ctx.fillStyle = '#4e3418'; ctx.fill();
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 1.8; ctx.stroke();
  circle(ctx, dr.x + dr.w / 2, 541, 7, PAL.brassLight);
  // candle
  ctx.fillStyle = '#e9d9b0'; ctx.fillRect(1112, 452, 16, 40);
  const flick = 0.9 + Math.sin(t * 11) * 0.12;
  ctx.fillStyle = '#f7b733';
  ctx.beginPath(); ctx.ellipse(1120, 440, 7, 13 * flick, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 1120, 444, 3.4, '#fff3c4');
  label(ctx, 'VAULT DESK', dr.x + dr.w / 2, 622);

  // crates
  const kr = rect('crates', 'vault');
  for (const [cx, cy, cw, chh, yr] of [[kr.x, 528, 150, 82, '1909'], [kr.x + 158, 540, 130, 70, '1911'], [kr.x + 52, 462, 128, 68, '1913']]) {
    rr(ctx, cx, cy, cw, chh, 5); ctx.fillStyle = '#5d4526'; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 2.5; ctx.stroke();
    line(ctx, cx, cy, cx + cw, cy + chh, 'rgba(0,0,0,0.3)', 3);
    line(ctx, cx + cw, cy, cx, cy + chh, 'rgba(0,0,0,0.3)', 3);
    text(ctx, yr, cx + cw / 2, cy + chh / 2, { size: 15, colour: 'rgba(242,228,196,0.85)', align: 'center' });
  }
  text(ctx, 'Lock 4 · turn the gears to II · I · III', 645, 124,
    { size: 15, colour: 'rgba(242,228,196,0.9)', align: 'center' });
}

// Collectible moths + journal pages for the current scene. Unfound ones
// glow gently; found ones are gone (moths ride on your cuff, pages are in
// the journal) — the HUD counters keep the score.
export function drawCollectibles(ctx, state, t) {
  for (const moth of COLLECTIBLE_MOTHS) {
    if (moth.scene !== state.scene || state.mothsFound.includes(moth.id)) continue;
    const bob = Math.sin(t * 2.6 + moth.x) * 4;
    const pulse = 0.5 + Math.sin(t * 4 + moth.y) * 0.25;
    circle(ctx, moth.x, moth.y + bob, 27, `rgba(247,214,140,${0.14 + pulse * 0.1})`);
    ctx.strokeStyle = `rgba(238,194,122,${0.45 + pulse * 0.3})`; ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.arc(moth.x, moth.y + bob, 27, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    drawMoth(ctx, moth.x, moth.y + bob, 42, MOTH_HEX[moth.colour], t * 7 + moth.x);
  }
  for (const page of JOURNAL_PAGES) {
    if (page.scene !== state.scene || state.pagesFound.includes(page.id)) continue;
    const pulse = 0.5 + Math.sin(t * 4 + page.x) * 0.25;
    circle(ctx, page.x, page.y, 26, `rgba(247,214,140,${0.12 + pulse * 0.1})`);
    ctx.save(); ctx.translate(page.x, page.y); ctx.rotate(-0.14);
    rr(ctx, -14, -18, 28, 36, 3); ctx.fillStyle = PAL.paper; ctx.fill();
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 1.8; ctx.stroke();
    for (let i = 0; i < 4; i++) line(ctx, -9, -9 + i * 8, 9, -9 + i * 8, '#8a744a', 2.2);
    ctx.restore();
    text(ctx, '✎', page.x + 18, page.y - 16, { size: 14, colour: PAL.brassLight, align: 'center' });
  }
}
