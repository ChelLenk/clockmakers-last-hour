// The Clockmaker's Last Hour — a one-room escape game in a single frame:
// a moth painting whose clue is in plain sight, a symbol-dial drawer
// (lock 1), a crank-wound grandfather clock that tells the safe keypad its
// code (lock 2), a moth lens, and a door whose three moth dials must fly
// amber, violet, teal before the iron key turns (lock 3). Inventory and
// journal along the bottom and top; hints only once the room has stalled.
//
// Static files, no network, no assets: every pixel and sound is code.

import { createState } from './state.js';
import { drawRoom, drawWindow, drawBookshelf, drawFireplace, drawRugAndCat, drawPlant, drawLampGlow, drawHover } from './art-room.js';
import { drawPainting, drawClock, drawDesk, drawDoor } from './art-props.js';
import { drawHud, drawInventory, drawToast, drawDialOverlay, drawKeypadOverlay, drawPaintingOverlay, drawJournalOverlay, drawEscapeCard } from './hud.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

let state = createState();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const frozen = applyShot(state, shot);

function restart() {
  state = createState();
  state.startedAt = performance.now() / 1000;
  attachInput(canvas, state, restart);
}

function resize() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  canvas.width = 1280; canvas.height = 720;
  canvas.style.width = `${1280 * scale}px`;
  canvas.style.height = `${720 * scale}px`;
  canvas.style.left = `${(window.innerWidth - 1280 * scale) / 2}px`;
  canvas.style.top = `${(window.innerHeight - 720 * scale) / 2}px`;
  canvas.style.position = 'absolute';
}
window.addEventListener('resize', resize);
resize();
attachInput(canvas, state, restart);
state.startedAt = performance.now() / 1000;

let last = performance.now() / 1000;
let announced = '';

function frame(nowMs) {
  const now = nowMs / 1000;
  const dt = Math.min(0.05, now - last);
  last = now;
  if (!frozen) {
    if (!state.escaped) state.elapsed += dt;
    if (state.clockSpin > 0 && state.clockSpin < 1) state.clockSpin = Math.min(1, state.clockSpin + dt / 1.6);
    if (state.doorSwing > 0 && state.doorSwing < 1) state.doorSwing = Math.min(1, state.doorSwing + dt / 1.4);
    state.dialShake = Math.max(0, state.dialShake - dt * 2.2);
    state.keypadShake = Math.max(0, state.keypadShake - dt * 2.2);
  }
  const t = frozen ? 12.5 : state.elapsed;

  drawRoom(ctx, state, t);
  drawWindow(ctx, state, t);
  drawBookshelf(ctx, state, t);
  drawFireplace(ctx, state, t);
  drawPainting(ctx, state, t);
  drawClock(ctx, state, t);
  drawPlant(ctx, state, t);
  drawDoor(ctx, state, t);
  drawRugAndCat(ctx, state, t);
  drawDesk(ctx, state, t);
  drawLampGlow(ctx, state, t);
  drawHover(ctx, state, t);
  drawHud(ctx, state, t);
  drawInventory(ctx, state, t);
  drawToast(ctx, state);
  if (state.overlay === 'dial') drawDialOverlay(ctx, state, t);
  else if (state.overlay === 'keypad') drawKeypadOverlay(ctx, state, t);
  else if (state.overlay === 'painting') drawPaintingOverlay(ctx, state, t);
  else if (state.overlay === 'journal') drawJournalOverlay(ctx, state);
  drawEscapeCard(ctx, state, t);

  const line = state.toast && state.elapsed <= state.toast.until ? state.toast.text : '';
  if (line !== announced) { announced = line; status.textContent = line; }

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
