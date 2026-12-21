// Game state for The Clockmaker's Last Hour: one room, three locks, a chain
// of clues that answer each other. Pure logic, no drawing — puzzles.js and
// input.js mutate this, the art modules only read it.

import { DIAL_SYMBOLS, MOTH_COLOURS, JOURNAL_SEED } from './config.js';

export function createState() {
  return {
    stage: 0,               // index into OBJECTIVES / HINTS
    overlay: null,          // 'painting' | 'dial' | 'keypad' | 'journal' | 'help' | null
    inventory: [],          // item ids, in pickup order
    selected: null,         // selected inventory item id
    journal: [...JOURNAL_SEED],
    toast: null,            // { text, until } seconds on the game clock
    startedAt: 0,
    elapsed: 0,
    moves: 0,
    wrong: 0,
    hintsUsed: 0,
    lastProgressAt: 0,
    escaped: false,
    escapeTime: 0,
    // room facts
    sawPainting: false,
    catMoved: false,
    rugLifted: false,
    drawerOpen: false,
    clockCaseOpen: false,
    clockWound: false,
    paintingSwung: false,
    safeOpen: false,
    lensUsed: false,
    doorOpen: false,
    // lock wheels
    dial: [0, 0, 0],        // indices into DIAL_SYMBOLS (all 'moon' at rest)
    mothDial: [3, 3, 3],    // indices into MOTH_COLOURS (all 'rose' at rest)
    keypad: '',             // digits typed so far
    keypadShake: 0,
    dialShake: 0,
    clockSpin: 0,           // 0..1 winding animation
    doorSwing: 0,           // 0..1 opening animation
    hover: null,            // hotspot id under the cursor
    pulse: {},              // hotspot id -> time of last successful click
  };
}

export function has(state, item) { return state.inventory.includes(item); }

export function give(state, item, journalLine) {
  if (!has(state, item)) state.inventory.push(item);
  if (journalLine) state.journal.push(journalLine);
}

export function locksOpen(state) {
  return (state.drawerOpen ? 1 : 0) + (state.safeOpen ? 1 : 0) + (state.doorOpen ? 1 : 0);
}

export function toast(state, text, seconds = 3.2) {
  state.toast = { text, until: state.elapsed + seconds };
}

export function progress(state, stage) {
  if (stage > state.stage) state.stage = stage;
  state.lastProgressAt = state.elapsed;
}

// A hint is offered only once the room has stalled: 40 quiet seconds or
// three wrong attempts since the last real progress.
export function hintReady(state) {
  return state.escaped || state.elapsed - state.lastProgressAt > 40 || state.wrong >= 3;
}

export function dialSymbols(state) { return state.dial.map((i) => DIAL_SYMBOLS[i]); }
export function mothColours(state) { return state.mothDial.map((i) => MOTH_COLOURS[i]); }

export function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
