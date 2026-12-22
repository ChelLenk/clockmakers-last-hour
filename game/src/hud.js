// HUD, inventory and overlays: the objective line and five lock pips up top,
// room tabs (workshop / conservatory / vault annex) over the scene, the
// inventory plus moth/achievement counters along the bottom; close-ups for
// the drawer dial, the safe keypad and the painting clue; the journal; the
// achievements panel; and the ending card. Buttons here are real click
// targets — input.js reads the same rectangles this file exports.

import { PAL, rr, circle, line, text, wrapText, drawSymbol, drawMoth, drawItemIcon, panelShadow } from './draw.js';
import { PANEL, DIAL_WHEELS, KEYPAD_KEYS, SCENE_TABS } from './layout.js';
import { ITEMS, OBJECTIVES, DIAL_SYMBOLS, MOTH_HEX, VIEW, ACHIEVEMENTS, ENDINGS } from './config.js';
import { locksOpen, formatTime, hintReady, dialSymbols, has } from './state.js';

export const BUTTONS = {
  journal: { x: 1010, y: 10, w: 118, h: 38, label: 'Journal (J)' },
  hint: { x: 1140, y: 10, w: 118, h: 38, label: 'Hint (H)' },
  close: { x: PANEL.x + PANEL.w - 58, y: PANEL.y + 14, w: 44, h: 38, label: '✕' },
};
export const INV_SLOTS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ x: 292 + i * 84, y: 636, w: 76, h: 76 }));
export const ACH_BUTTON = { x: 1052, y: 664, w: 200, h: 34, label: '★ Achievements (A)' };

export function drawHud(ctx, state, t) {
  ctx.fillStyle = '#10161f'; ctx.fillRect(0, 0, VIEW.w, VIEW.hudH);
  ctx.fillStyle = 'rgba(201,151,63,0.6)'; ctx.fillRect(0, VIEW.hudH - 2, VIEW.w, 2);
  drawMoth(ctx, 34, 29, 36, PAL.amber, t * 4);
  text(ctx, "THE CLOCKMAKER'S LAST HOUR", 62, 21, { size: 17, colour: PAL.cream });
  text(ctx, OBJECTIVES[state.stage], 62, 43, { size: 13.5, colour: PAL.brassLight, weight: 500 });
  // lock pips
  const open = locksOpen(state);
  text(ctx, 'LOCKS · 3 ROOMS', 716, 21, { size: 11, colour: 'rgba(242,228,196,0.7)', align: 'center' });
  for (let i = 0; i < 5; i++) {
    const x = 648 + i * 34, y = 42;
    circle(ctx, x, y, 13, i < open ? PAL.teal : '#2a3442');
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.stroke();
    text(ctx, i < open ? '✓' : String(i + 1), x, y + 1, { size: 13, colour: i < open ? '#0d2b27' : PAL.cream, align: 'center' });
  }
  text(ctx, `⏱ ${formatTime(state.escaped ? state.escapeTime : state.elapsed)}`, 838, 29,
    { size: 17, colour: PAL.cream, align: 'center' });
  text(ctx, `${state.moves} moves`, 838, 48, { size: 11.5, colour: 'rgba(242,228,196,0.65)', align: 'center', weight: 500 });
  for (const [id, b] of Object.entries(BUTTONS)) {
    if (id === 'close') continue;
    const ready = id !== 'hint' || hintReady(state);
    rr(ctx, b.x, b.y, b.w, b.h, 9);
    ctx.fillStyle = ready ? '#22303f' : '#171f29'; ctx.fill();
    ctx.strokeStyle = ready ? PAL.brass : 'rgba(201,151,63,0.35)'; ctx.lineWidth = 1.8; ctx.stroke();
    text(ctx, id === 'hint' && !ready ? 'Hint · stalled?' : b.label, b.x + b.w / 2, b.y + b.h / 2 + 1,
      { size: 14, colour: ready ? PAL.cream : 'rgba(242,228,196,0.5)', align: 'center' });
  }
}

export function drawInventory(ctx, state, t) {
  const y0 = VIEW.h - VIEW.invH;
  ctx.fillStyle = '#10161f'; ctx.fillRect(0, y0, VIEW.w, VIEW.invH);
  ctx.fillStyle = 'rgba(201,151,63,0.6)'; ctx.fillRect(0, y0, VIEW.w, 2);
  text(ctx, 'INVENTORY', 28, y0 + 26, { size: 13, colour: PAL.brassLight });
  text(ctx, 'of what you have found', 28, y0 + 48, { size: 12.5, colour: 'rgba(242,228,196,0.65)', weight: 500 });
  text(ctx, state.selected ? `Selected: ${ITEMS[state.selected].name} — click where to use it` : 'Click an item, then click where it belongs',
    28, y0 + 72, { size: 12.5, colour: PAL.teal, weight: 500 });
  INV_SLOTS.forEach((slot, i) => {
    const item = state.inventory[i];
    rr(ctx, slot.x, slot.y, slot.w, slot.h, 10);
    ctx.fillStyle = item && state.selected === item ? '#2c3e33' : '#1a2431'; ctx.fill();
    ctx.strokeStyle = item && state.selected === item ? PAL.teal : 'rgba(201,151,63,0.45)';
    ctx.lineWidth = item && state.selected === item ? 2.5 : 1.5; ctx.stroke();
    if (item) {
      drawItemIcon(ctx, item, slot.x + slot.w / 2, slot.y + 28, 42);
      text(ctx, ITEMS[item].name, slot.x + slot.w / 2, slot.y + 62, { size: 10.5, colour: PAL.cream, align: 'center' });
    } else {
      text(ctx, '·', slot.x + slot.w / 2, slot.y + 38, { size: 22, colour: 'rgba(242,228,196,0.25)', align: 'center' });
    }
  });
  // collectible counters + achievements button, right of the inventory
  drawMoth(ctx, 1006, y0 + 20, 30, PAL.amber, t * 5);
  text(ctx, `moths ${state.mothsFound.length}/7 · pages ${state.pagesFound.length}/5`, 1028, y0 + 20,
    { size: 13, colour: PAL.cream, weight: 500 });
  rr(ctx, ACH_BUTTON.x, ACH_BUTTON.y, ACH_BUTTON.w, ACH_BUTTON.h, 9);
  ctx.fillStyle = '#22303f'; ctx.fill();
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, `★ Achievements ${state.achievements.length}/12 (A)`, ACH_BUTTON.x + ACH_BUTTON.w / 2, ACH_BUTTON.y + 18,
    { size: 13.5, colour: PAL.cream, align: 'center' });
  text(ctx, 'Esc closes · J journal · A achievements', 1252, y0 + 86, { size: 11.5, colour: 'rgba(242,228,196,0.55)', align: 'right', weight: 500 });
}

export function drawToast(ctx, state) {
  if (!state.toast || state.elapsed > state.toast.until) return;
  const w = Math.min(880, 60 + state.toast.text.length * 7.4);
  const x = (VIEW.w - w) / 2, y = 584;
  rr(ctx, x, y, w, 40, 12);
  ctx.fillStyle = 'rgba(13,18,26,0.92)'; ctx.fill();
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, state.toast.text, VIEW.w / 2, y + 21, { size: 15, colour: PAL.cream, align: 'center', weight: 500 });
}

function panelHeader(ctx, title, subtitle) {
  ctx.fillStyle = 'rgba(5,8,12,0.55)'; ctx.fillRect(0, 58, VIEW.w, 570);
  panelShadow(ctx, PANEL.x, PANEL.y, PANEL.w, PANEL.h);
  text(ctx, title, PANEL.x + PANEL.w / 2, PANEL.y + 42, { size: 25, colour: PAL.cream, align: 'center' });
  text(ctx, subtitle, PANEL.x + PANEL.w / 2, PANEL.y + 72, { size: 14.5, colour: PAL.brassLight, align: 'center', weight: 500 });
  const b = BUTTONS.close;
  rr(ctx, b.x, b.y, b.w, b.h, 9); ctx.fillStyle = '#22303f'; ctx.fill();
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, { size: 16, colour: PAL.cream, align: 'center' });
}

export function drawDialOverlay(ctx, state, t) {
  panelHeader(ctx, 'Lock 1 · The Drawer Dial', 'Three symbol wheels. The painting knows the reading — click a wheel to turn it.');
  const shake = state.dialShake > 0 ? Math.sin(state.elapsed * 60) * 4 * state.dialShake : 0;
  ctx.save(); ctx.translate(shake, 0);
  // drawer front
  rr(ctx, PANEL.x + 70, 196, PANEL.w - 140, 252, 14);
  ctx.fillStyle = state.drawerOpen ? '#2e4a3a' : '#4e3418'; ctx.fill();
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 2.5; ctx.stroke();
  DIAL_WHEELS.forEach((wheel, i) => {
    circle(ctx, wheel.x, wheel.y, wheel.r, '#1d252e');
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(wheel.x, wheel.y, wheel.r, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3 - Math.PI / 2;
      circle(ctx, wheel.x + Math.cos(a) * (wheel.r - 13), wheel.y + Math.sin(a) * (wheel.r - 13), 4,
        k === state.dial[i] ? PAL.amber : 'rgba(238,194,122,0.4)');
    }
    drawSymbol(ctx, DIAL_SYMBOLS[state.dial[i]], wheel.x, wheel.y, 92, PAL.brassLight);
    text(ctx, DIAL_SYMBOLS[state.dial[i]].toUpperCase(), wheel.x, wheel.y + wheel.r + 26,
      { size: 15, colour: PAL.cream, align: 'center' });
    text(ctx, '▲', wheel.x, wheel.y - wheel.r - 18, { size: 15, colour: PAL.amber, align: 'center' });
  });
  ctx.restore();
  text(ctx, state.drawerOpen ? 'Open. Crank and note taken — lock 1 of 5.'
    : `It reads ${dialSymbols(state).join(' · ').toUpperCase()} — the moths wore these, left to right.`,
    PANEL.x + PANEL.w / 2, 512, { size: 16, colour: state.drawerOpen ? PAL.teal : PAL.cream, align: 'center', weight: 500 });
  // clue strip: the painting in miniature
  const cy = 548;
  text(ctx, 'clue, in plain sight:', PANEL.x + 150, cy, { size: 13, colour: 'rgba(242,228,196,0.7)', align: 'right', weight: 500 });
  [['amber', 'moon'], ['violet', 'star'], ['teal', 'key']].forEach(([colour, sym], i) => {
    const mx = PANEL.x + 220 + i * 130;
    drawMoth(ctx, mx, cy, 52, MOTH_HEX[colour], 0.3);
    drawSymbol(ctx, sym, mx, cy + 1, 22, '#1c1420');
    text(ctx, sym.toUpperCase(), mx + 44, cy, { size: 13, colour: PAL.brassLight });
  });
}

export function drawKeypadOverlay(ctx, state, t) {
  panelHeader(ctx, 'Lock 2 · The Safe Keypad', 'Behind the painting. Four digits — the clock already told you.');
  const shake = state.keypadShake > 0 ? Math.sin(state.elapsed * 60) * 4 * state.keypadShake : 0;
  ctx.save(); ctx.translate(shake, 0);
  rr(ctx, 452, 186, 376, 368, 16);
  ctx.fillStyle = state.safeOpen ? '#2c3a44' : '#39434e'; ctx.fill();
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 3; ctx.stroke();
  // display
  rr(ctx, 492, 208, 296, 46, 9); ctx.fillStyle = '#0d1a16'; ctx.fill();
  ctx.strokeStyle = PAL.teal; ctx.lineWidth = 1.8; ctx.stroke();
  const shown = state.safeOpen ? '0815 ✓' : (state.keypad + '····').slice(0, 4).split('').join(' ');
  text(ctx, shown, 640, 232, { size: 26, colour: PAL.teal, align: 'center', font: 'ui-monospace, monospace' });
  KEYPAD_KEYS.forEach((key) => {
    rr(ctx, key.x, key.y, key.w, key.h, 10);
    ctx.fillStyle = key.label === 'E' ? '#2e4a3a' : key.label === 'C' ? '#4a2e33' : '#1d252e'; ctx.fill();
    ctx.strokeStyle = 'rgba(238,194,122,0.55)'; ctx.lineWidth = 1.8; ctx.stroke();
    text(ctx, key.label === 'E' ? '↵' : key.label, key.x + key.w / 2, key.y + key.h / 2 + 1,
      { size: 24, colour: PAL.cream, align: 'center' });
  });
  ctx.restore();
  text(ctx, state.safeOpen ? 'Open. Iron door key and moth lens taken — lock 2 of 5.'
    : 'Type 0–9 on the keyboard, or click. C clears.',
    PANEL.x + PANEL.w / 2, 574, { size: 15, colour: state.safeOpen ? PAL.teal : 'rgba(242,228,196,0.8)', align: 'center', weight: 500 });
}

export function drawPaintingOverlay(ctx, state, t) {
  panelHeader(ctx, state.lensUsed ? 'The Painting, Through the Lens' : 'The Painting',
    '"What the clock forgets, the moths remember."');
  const x = PANEL.x + 60, y = 196, w = PANEL.w - 120, h = 286;
  rr(ctx, x - 12, y - 12, w + 24, h + 24, 10); ctx.fillStyle = '#6d4c1e'; ctx.fill();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#1c2b52'); sky.addColorStop(1, '#4a3a5e');
  rr(ctx, x, y, w, h, 5); ctx.fillStyle = sky; ctx.fill();
  ctx.save(); rr(ctx, x, y, w, h, 5); ctx.clip();
  circle(ctx, x + w / 2, y + 104, 66, '#e9e2c8');
  circle(ctx, x + w / 2 - 27, y + 86, 60, 'rgba(28,43,82,0.92)');
  for (let i = 0; i < 60; i++) circle(ctx, x + ((i * 89) % w), y + ((i * 53) % (h - 60)), i % 5 ? 1.6 : 2.8, 'rgba(242,228,196,0.85)');
  ctx.fillStyle = '#131c33';
  ctx.beginPath();
  ctx.moveTo(x, y + h); ctx.lineTo(x, y + h - 48); ctx.lineTo(x + 130, y + h - 84);
  ctx.lineTo(x + 260, y + h - 48); ctx.lineTo(x + 400, y + h - 90); ctx.lineTo(x + w, y + h - 52);
  ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  const moths = [
    { fx: 0.24, fy: 0.44, c: PAL.amber, s: 'moon', name: 'AMBER · MOON' },
    { fx: 0.52, fy: 0.32, c: PAL.violet, s: 'star', name: 'VIOLET · STAR' },
    { fx: 0.79, fy: 0.46, c: PAL.teal, s: 'key', name: 'TEAL · KEY' },
  ];
  moths.forEach((m, i) => {
    const mx = x + w * m.fx, my = y + h * m.fy + Math.sin(t * 1.4 + i * 2) * 4;
    if (state.lensUsed) circle(ctx, mx, my, 74, 'rgba(120,220,205,0.13)');
    drawMoth(ctx, mx, my, 118, m.c, 0.3 + i * 0.2);
    drawSymbol(ctx, m.s, mx, my + 3, 46, '#1c1420');
    text(ctx, m.name, mx, my + 84, { size: 15, colour: PAL.cream, align: 'center' });
  });
  ctx.restore();
  const lines = state.lensUsed
    ? 'Through the lens the flight order confesses: amber first, then violet, then teal. The door moths want that order.'
    : 'Three moths, wings marked MOON · STAR · KEY, left to right. A clue in plain sight — for a dial somewhere.';
  wrapText(ctx, lines, PANEL.x + PANEL.w / 2, 524, 620, 24,
    { size: 16, colour: PAL.cream, align: 'center', weight: 500 });
}

export function drawJournalOverlay(ctx, state) {
  panelHeader(ctx, 'Journal', 'Everything the room has told you, in the order it told you.');
  let y = 206;
  for (const entry of state.journal.slice(-11)) {
    y = wrapText(ctx, `·  ${entry}`, PANEL.x + 64, y, PANEL.w - 128, 23,
      { size: 15.5, colour: PAL.cream, weight: 500 }) + 7;
  }
}

export function drawSceneTabs(ctx, state, t) {
  for (const tab of SCENE_TABS) {
    const active = state.scene === tab.id;
    const locked = tab.id === 'vault' && !has(state, 'glassKey');
    rr(ctx, tab.x, tab.y, tab.w, tab.h, 9);
    ctx.fillStyle = active ? '#2c3e33' : 'rgba(16,22,31,0.88)'; ctx.fill();
    ctx.strokeStyle = active ? PAL.teal : locked ? 'rgba(201,151,63,0.4)' : PAL.brass;
    ctx.lineWidth = active ? 2.5 : 1.6; ctx.stroke();
    const done = tab.id === 'conservatory' && state.moonflowerOpen
      || tab.id === 'vault' && state.gearLockOpen;
    text(ctx, `${locked ? '🔒 ' : ''}${tab.label}${done ? ' ✓' : ''}`,
      tab.x + tab.w / 2, tab.y + tab.h / 2 + 1,
      { size: 14, colour: locked ? 'rgba(242,228,196,0.55)' : PAL.cream, align: 'center' });
  }
  text(ctx, '3 rooms · 5 locks · 7 moths · 12 achievements · 4 endings', 1252, 84,
    { size: 12.5, colour: 'rgba(242,228,196,0.75)', align: 'right', weight: 500 });
}

export function drawBanner(ctx, state) {
  if (!state.banner || state.elapsed > state.banner.until) return;
  const w = Math.min(760, 70 + state.banner.text.length * 8.2);
  const x = (VIEW.w - w) / 2, y = 106;
  rr(ctx, x, y, w, 38, 12);
  ctx.fillStyle = 'rgba(44,62,51,0.94)'; ctx.fill();
  ctx.strokeStyle = PAL.teal; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, state.banner.text, VIEW.w / 2, y + 20, { size: 15.5, colour: PAL.cream, align: 'center' });
}

export function drawAchievementsOverlay(ctx, state) {
  panelHeader(ctx, `Achievements · ${state.achievements.length}/12`,
    'Moths, pages, locks and kindness — everything the house noticed.');
  ACHIEVEMENTS.forEach((a, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = PANEL.x + 44 + col * 330, y = 196 + row * 62;
    const got = state.achievements.includes(a.id);
    rr(ctx, x, y, 312, 52, 10);
    ctx.fillStyle = got ? '#22392e' : 'rgba(26,36,49,0.75)'; ctx.fill();
    ctx.strokeStyle = got ? PAL.teal : 'rgba(201,151,63,0.35)'; ctx.lineWidth = 1.6; ctx.stroke();
    text(ctx, got ? '★' : '☆', x + 24, y + 27, { size: 20, colour: got ? PAL.amber : 'rgba(242,228,196,0.4)', align: 'center' });
    text(ctx, a.name, x + 46, y + 19, { size: 15, colour: got ? PAL.cream : 'rgba(242,228,196,0.55)' });
    text(ctx, a.desc, x + 46, y + 39, { size: 12, colour: 'rgba(242,228,196,0.65)', weight: 500 });
  });
  text(ctx, `moths ${state.mothsFound.length}/7 · journal pages ${state.pagesFound.length}/5 · locks ${locksOpen(state)}/5 — endings wait at the moth door`,
    PANEL.x + PANEL.w / 2, PANEL.y + PANEL.h - 26, { size: 13, colour: PAL.brassLight, align: 'center', weight: 500 });
}

export function drawEscapeCard(ctx, state, t) {
  if (!state.escaped || state.doorSwing < 0.85) return;
  const ending = ENDINGS[state.ending || 'dawn'];
  const x = 312, y = 150, w = 656, h = 392;
  panelShadow(ctx, x, y, w, h, 20);
  drawMoth(ctx, x + w / 2, y + 56, 84, PAL.amber, t * 5);
  text(ctx, 'OUT INTO THE DAWN', x + w / 2, y + 112, { size: 30, colour: PAL.cream, align: 'center' });
  text(ctx, ending.name, x + w / 2, y + 146, { size: 19, colour: PAL.teal, align: 'center' });
  wrapText(ctx, ending.line, x + w / 2, y + 176, 560, 23,
    { size: 15, colour: PAL.brassLight, align: 'center', weight: 500 });
  const stats = [
    ['Time', formatTime(state.escapeTime)],
    ['Moves', String(state.moves)],
    ['Locks', `${locksOpen(state)}/5`],
    ['Moths', `${state.mothsFound.length}/7`],
    ['Pages', `${state.pagesFound.length}/5`],
    ['★', `${state.achievements.length}/12`],
  ];
  stats.forEach(([label, value], i) => {
    const sx = x + 66 + i * 106;
    text(ctx, value, sx, y + 238, { size: 25, colour: PAL.teal, align: 'center' });
    text(ctx, label.toUpperCase(), sx, y + 264, { size: 11.5, colour: 'rgba(242,228,196,0.7)', align: 'center' });
  });
  text(ctx, `wrong tries ${state.wrong} · hints ${state.hintsUsed} · three rooms, five locks, and the moths remembered everything`,
    x + w / 2, y + 306, { size: 13.5, colour: 'rgba(242,228,196,0.8)', align: 'center', weight: 500 });
  text(ctx, 'Press R to be locked in again · J journal · A achievements', x + w / 2, y + 348,
    { size: 13.5, colour: 'rgba(242,228,196,0.75)', align: 'center', weight: 500 });
}
