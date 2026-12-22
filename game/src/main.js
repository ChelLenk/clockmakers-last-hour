// The Clockmaker's Last Hour — a three-room escape game: the workshop (moth
// painting clue, symbol-dial drawer lock 1, crank-wound clock telling the
// safe keypad 0815 lock 2, moth lens), the conservatory (moonflower
// watering latch lock 3 -> glass key), the vault annex (gear-lock lock 4 ->
// star chart), and the moth door (amber, violet, teal + iron key, lock 5).
// Seven collectible moths, five journal pages, twelve achievements and four
// endings ride along; inventory and journal top and bottom, hints only once
// the house has stalled.
//
// Static files, no network, no assets: every pixel and sound is code.

import { createState } from './state.js';
import { drawRoom, drawWindow, drawBookshelf, drawFireplace, drawRugAndCat, drawPlant, drawLampGlow, drawHover } from './art-room.js';
import { drawPainting, drawClock, drawDesk, drawDoor } from './art-props.js';
import { drawConservatory, drawVault, drawCollectibles } from './art-rooms.js';
import {
  drawHud, drawInventory, drawToast, drawBanner, drawSceneTabs, drawDialOverlay,
  drawKeypadOverlay, drawPaintingOverlay, drawJournalOverlay,
  drawAchievementsOverlay, drawEscapeCard,
} from './hud.js';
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

  if (state.scene === 'conservatory') {
    drawConservatory(ctx, state, t);
  } else if (state.scene === 'vault') {
    drawVault(ctx, state, t);
  } else {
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
  }
  drawCollectibles(ctx, state, t);
  drawHover(ctx, state, t);
  drawSceneTabs(ctx, state, t);
  drawHud(ctx, state, t);
  drawInventory(ctx, state, t);
  drawToast(ctx, state);
  drawBanner(ctx, state);
  if (state.overlay === 'dial') drawDialOverlay(ctx, state, t);
  else if (state.overlay === 'keypad') drawKeypadOverlay(ctx, state, t);
  else if (state.overlay === 'painting') drawPaintingOverlay(ctx, state, t);
  else if (state.overlay === 'journal') drawJournalOverlay(ctx, state);
  else if (state.overlay === 'achievements') drawAchievementsOverlay(ctx, state);
  drawEscapeCard(ctx, state, t);

  const line = state.toast && state.elapsed <= state.toast.until ? state.toast.text : '';
  if (line !== announced) { announced = line; status.textContent = line; }

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
