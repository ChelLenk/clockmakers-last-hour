// Input for The Clockmaker's Last Hour: mouse clicks on hotspots, inventory
// selection, overlay wheels and keys, plus keyboard (keypad digits, J
// journal, H hint, Esc close, R restart). Translates gestures into the
// puzzle intentions in puzzles.js; contains no puzzle answers itself.

import { hotspotAt, DIAL_WHEELS, KEYPAD_KEYS, MOTH_DIALS } from './layout.js';
import { BUTTONS, INV_SLOTS } from './hud.js';
import { HINTS, ITEMS } from './config.js';
import { toast, hintReady } from './state.js';
import { ensureAudio, sfx } from './audio.js';
import * as P from './puzzles.js';

function inRect(x, y, r) { return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h; }

export function attachInput(canvas, state, restart) {
  function toGame(ev) {
    const box = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - box.left) / box.width) * 1280,
      y: ((ev.clientY - box.top) / box.height) * 720,
    };
  }

  canvas.addEventListener('pointermove', (ev) => {
    const { x, y } = toGame(ev);
    const spot = state.overlay ? null : hotspotAt(x, y);
    state.hover = spot ? spot.id : null;
    canvas.style.cursor = spot || state.overlay ? 'pointer' : 'default';
    canvas.title = spot ? spot.label : '';
  });

  canvas.addEventListener('pointerdown', (ev) => {
    ensureAudio();
    const { x, y } = toGame(ev);
    click(state, x, y, restart);
  });

  window.addEventListener('keydown', (ev) => {
    ensureAudio();
    const key = ev.key.toLowerCase();
    if (key === 'escape') { state.overlay = null; return; }
    if (key === 'j') { state.overlay = state.overlay === 'journal' ? null : 'journal'; sfx.click(); return; }
    if (key === 'h') { askHint(state); return; }
    if (key === 'r' && state.escaped) { restart(); return; }
    if (state.overlay === 'keypad') {
      if (/^[0-9]$/.test(key)) P.pressKeypad(state, key);
      else if (key === 'backspace') P.pressKeypad(state, 'C');
      else if (key === 'enter') P.pressKeypad(state, 'E');
    }
    if (state.overlay === 'dial' && ['1', '2', '3'].includes(key)) P.turnDial(state, Number(key) - 1);
  });
}

export function askHint(state) {
  if (!hintReady(state)) {
    toast(state, 'The room has not stalled yet. Look again — the clue is in plain sight.');
    sfx.click();
    return;
  }
  state.hintsUsed++;
  state.journal.push(`Hint: ${HINTS[state.stage]}`);
  toast(state, `Hint: ${HINTS[state.stage]}`, 5);
  state.wrong = 0;
  state.lastProgressAt = state.elapsed;
  sfx.pickup();
}

function click(state, x, y, restart) {
  if (inRect(x, y, BUTTONS.journal)) {
    state.overlay = state.overlay === 'journal' ? null : 'journal'; sfx.click(); return;
  }
  if (inRect(x, y, BUTTONS.hint)) { askHint(state); return; }

  // inventory selection
  for (let i = 0; i < INV_SLOTS.length; i++) {
    if (inRect(x, y, INV_SLOTS[i]) && state.inventory[i]) {
      const item = state.inventory[i];
      state.selected = state.selected === item ? null : item;
      toast(state, `${ITEMS[item].name}: ${ITEMS[item].blurb}`);
      sfx.click();
      return;
    }
  }

  if (state.overlay) {
    if (inRect(x, y, BUTTONS.close)) { state.overlay = null; sfx.click(); return; }
    if (state.overlay === 'dial') {
      for (let i = 0; i < 3; i++) {
        const w = DIAL_WHEELS[i];
        if (Math.hypot(x - w.x, y - w.y) <= w.r + 14) { P.turnDial(state, i); return; }
      }
      return;
    }
    if (state.overlay === 'keypad') {
      for (const key of KEYPAD_KEYS) if (inRect(x, y, key)) { P.pressKeypad(state, key.label); return; }
      return;
    }
    return; // painting / journal: only the close button (or Esc)
  }

  // door moth dials are clickable in the room itself
  for (let i = 0; i < 3; i++) {
    const d = MOTH_DIALS[i];
    if (Math.hypot(x - d.x, y - d.y) <= d.r + 10) { P.turnMothDial(state, i); return; }
  }

  const spot = hotspotAt(x, y);
  if (!spot) return;
  state.pulse[spot.id] = state.elapsed;
  switch (spot.id) {
    case 'painting':
      if (state.selected === 'lens') { state.selected = null; P.useLensOnPainting(state); }
      else if (state.clockWound && !state.safeOpen && state.sawPainting && state.stage >= 5) P.swingPainting(state);
      else P.examinePainting(state);
      break;
    case 'drawer':
      if (state.drawerOpen) toast(state, 'Lock 1 open. The drawer smells of cedar and secrets.');
      else state.overlay = 'dial';
      sfx.click();
      break;
    case 'desk': P.flavour(state, 'desk'); break;
    case 'clock': P.useOnClock(state); break;
    case 'door': P.tryDoor(state); break;
    case 'cat': P.pokeCat(state); break;
    case 'rug': P.liftRug(state); break;
    default: P.flavour(state, spot.id);
  }
}
