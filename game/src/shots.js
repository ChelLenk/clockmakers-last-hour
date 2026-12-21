// Screenshot poses (?shot=cover|keypad|dial|escape): deterministic states of
// the real game, rendered by its own code in a browser — never edited or
// composited. Each pose shows a different lock so the set reads as a
// complete escape room: the room in one frame, the keypad safe, the symbol
// dial with its clue, and the dawn escape.

import { give } from './state.js';

export function applyShot(state, shot) {
  if (!shot) return false;
  state.elapsed = 402; // 06:42 on the HUD clock
  state.moves = 23;
  state.lastProgressAt = 0;
  if (shot === 'cover') {
    // Mid-escape: two locks open, inventory full, door moths waiting.
    state.sawPainting = true;
    state.catMoved = true; state.rugLifted = true;
    state.drawerOpen = true; state.dial = [0, 1, 2];
    state.clockCaseOpen = true; state.clockWound = true; state.clockSpin = 1;
    state.paintingSwung = true; state.safeOpen = true; state.keypad = '0815';
    state.lensUsed = true;
    state.mothDial = [0, 1, 2]; // amber violet teal — set, key not yet turned
    give(state, 'brassKey'); give(state, 'crank'); give(state, 'note');
    give(state, 'ironKey'); give(state, 'lens');
    state.selected = 'ironKey';
    state.stage = 7;
    state.journal.push('Through the lens: AMBER, then VIOLET, then TEAL.');
    state.toast = { text: 'The moth dials settle: amber · violet · teal. Now the iron key.', until: 9999 };
  } else if (shot === 'keypad') {
    state.sawPainting = true;
    state.catMoved = true; state.rugLifted = true;
    state.drawerOpen = true; state.dial = [0, 1, 2];
    state.clockCaseOpen = true; state.clockWound = true; state.clockSpin = 1;
    state.paintingSwung = true;
    state.keypad = '08';
    give(state, 'brassKey'); give(state, 'crank'); give(state, 'note');
    state.stage = 5;
    state.overlay = 'keypad';
  } else if (shot === 'dial') {
    state.sawPainting = true;
    state.dial = [0, 1, 5]; // MOON · STAR · GEAR — one wheel from right
    state.stage = 1;
    state.overlay = 'dial';
    state.elapsed = 96; state.moves = 7;
  } else if (shot === 'escape') {
    state.sawPainting = true;
    state.catMoved = true; state.rugLifted = true;
    state.drawerOpen = true; state.dial = [0, 1, 2];
    state.clockCaseOpen = true; state.clockWound = true; state.clockSpin = 1;
    state.paintingSwung = true; state.safeOpen = true;
    state.lensUsed = true; state.mothDial = [0, 1, 2];
    give(state, 'brassKey'); give(state, 'crank'); give(state, 'note');
    give(state, 'ironKey'); give(state, 'lens');
    state.doorOpen = true; state.doorSwing = 1;
    state.escaped = true; state.escapeTime = 402;
    state.stage = 8;
  } else {
    return false;
  }
  return true;
}
