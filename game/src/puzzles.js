// Puzzle logic for The Clockmaker's Last Hour: the three locks and the clue
// chain that connects them. Each function answers one player action, mutates
// state, plays its sound and returns true when the room changed — so input.js
// stays a thin translator from clicks to intentions.

import { DIAL_ANSWER, SAFE_CODE, MOTH_ANSWER } from './config.js';
import { has, give, toast, progress, dialSymbols, mothColours } from './state.js';
import { sfx } from './audio.js';

export function examinePainting(state) {
  state.overlay = 'painting';
  if (!state.sawPainting) {
    state.sawPainting = true;
    state.journal.push('Painting: three moths, wings marked MOON · STAR · KEY, left to right.');
    progress(state, 1);
  }
  sfx.click();
  return true;
}

export function turnDial(state, wheel, dir = 1) {
  if (state.drawerOpen) return false;
  state.dial[wheel] = (state.dial[wheel] + dir + 6) % 6;
  state.moves++;
  sfx.dialTurn();
  if (dialSymbols(state).join() === DIAL_ANSWER.join()) {
    state.drawerOpen = true;
    give(state, 'crank', 'Drawer dial MOON·STAR·KEY — open. A winding crank and a torn note.');
    give(state, 'note');
    toast(state, 'Lock 1 of 3 open — a winding crank and a torn note.');
    progress(state, 2);
    sfx.unlock();
    setTimeout(() => { if (state.overlay === 'dial') state.overlay = null; }, 900);
  }
  return true;
}

export function tryDialSubmit(state) {
  // The dial opens the moment it reads right; pressing the drawer plate with
  // a wrong reading is the room's way of saying "not yet".
  if (state.drawerOpen) return true;
  state.wrong++;
  state.dialShake = 1;
  toast(state, `The drawer stays shut. It reads ${dialSymbols(state).join(' · ').toUpperCase()}.`);
  sfx.denied();
  return true;
}

export function pokeCat(state) {
  if (!state.catMoved) {
    state.catMoved = true;
    state.journal.push('Moved the cat (apologies). The rug corner it guarded curls up.');
    toast(state, 'The cat relocates with enormous dignity. The rug corner curls.');
    if (state.stage >= 2) progress(state, 3);
    sfx.cat();
  } else {
    toast(state, 'The cat has forgiven you. Mostly.');
    sfx.cat();
  }
  return true;
}

export function liftRug(state) {
  if (!state.catMoved) { toast(state, 'Something warm and immovable sleeps on that corner.'); sfx.click(); return true; }
  if (!state.rugLifted) {
    state.rugLifted = true;
    give(state, 'brassKey', 'Under the rug: a brass key, warm, smelling of cedar.');
    toast(state, 'Under the rug: a brass key.');
    progress(state, Math.max(state.stage, 4));
    sfx.pickup();
  } else toast(state, 'Dust, a moth wing, nothing else.');
  return true;
}

export function useOnClock(state) {
  if (!state.clockCaseOpen) {
    if (state.selected === 'brassKey' || has(state, 'brassKey')) {
      state.clockCaseOpen = true;
      state.selected = null;
      state.journal.push('Brass key: the clock case opens. Pendulum still, crank socket waiting.');
      toast(state, 'The brass key turns. The clock case swings open.');
      progress(state, 4);
      sfx.unlock();
    } else {
      toast(state, 'The clock case is locked. A small brass keyhole, waist-high.');
      sfx.denied();
    }
    return true;
  }
  if (!state.clockWound) {
    if (has(state, 'crank')) {
      state.clockWound = true;
      state.clockSpin = 0.0001;
      state.journal.push('Wound past midnight. Chimes — and the hands settle at 8:15. On purpose.');
      toast(state, 'The clock chimes and settles at 8:15. That is not the time. That is a message.');
      progress(state, 5);
      sfx.wind(); setTimeout(() => sfx.chime(), 700);
    } else {
      toast(state, 'An empty square socket. It wants a winding crank.');
      sfx.click();
    }
    return true;
  }
  toast(state, '8:15, steady now. The pendulum keeps the secret\'s time.');
  sfx.click();
  return true;
}

export function swingPainting(state) {
  if (!state.clockWound) {
    toast(state, 'The painting is heavy and hinged. Something behind it — but why open it yet?');
    sfx.creak();
    return true;
  }
  state.paintingSwung = true;
  state.overlay = 'keypad';
  sfx.creak();
  return true;
}

export function pressKeypad(state, label) {
  if (state.safeOpen) return false;
  if (label === 'C') { state.keypad = ''; sfx.click(); return true; }
  if (label === 'E') return submitKeypad(state);
  if (state.keypad.length < 4) { state.keypad += label; state.moves++; sfx.keypad(); }
  if (state.keypad.length === 4) return submitKeypad(state);
  return true;
}

function submitKeypad(state) {
  if (state.keypad === SAFE_CODE) {
    state.safeOpen = true;
    give(state, 'ironKey', 'Safe 0815 — open. An iron door key and a moth lens.');
    give(state, 'lens');
    toast(state, 'Lock 2 of 3 open — an iron door key and a moth lens.');
    progress(state, 6);
    sfx.unlock();
    setTimeout(() => { if (state.overlay === 'keypad') state.overlay = null; }, 1100);
  } else {
    state.wrong++;
    state.keypadShake = 1;
    toast(state, 'The safe refuses. Four digits, and the clock already told you.');
    state.keypad = '';
    sfx.denied();
  }
  return true;
}

export function useLensOnPainting(state) {
  if (!has(state, 'lens')) return examinePainting(state);
  if (!state.lensUsed) {
    state.lensUsed = true;
    state.journal.push('Through the lens the moths confess: AMBER flies first, then VIOLET, then TEAL.');
    toast(state, 'Through the lens: amber first, then violet, then teal.');
    progress(state, 7);
    sfx.pickup();
  }
  state.overlay = 'painting';
  return true;
}

export function turnMothDial(state, wheel) {
  if (state.doorOpen) return false;
  state.mothDial[wheel] = (state.mothDial[wheel] + 1) % 4;
  state.moves++;
  sfx.dialTurn();
  if (mothColours(state).join() === MOTH_ANSWER.join()) {
    toast(state, 'The moth dials settle: amber · violet · teal. Now the iron key.');
    sfx.unlock();
  }
  return true;
}

export function tryDoor(state) {
  if (state.doorOpen) return true;
  const mothsRight = mothColours(state).join() === MOTH_ANSWER.join();
  if (!mothsRight) {
    state.wrong++;
    toast(state, `The door moths read ${mothColours(state).join(' · ')}. They are not in flight order.`);
    sfx.denied();
    return true;
  }
  if (!has(state, 'ironKey')) {
    toast(state, 'Moths right, keyhole empty. The safe holds the other half.');
    sfx.denied();
    return true;
  }
  state.doorOpen = true;
  state.doorSwing = 0.0001;
  state.escaped = true;
  state.escapeTime = state.elapsed;
  state.journal.push('Amber, violet, teal — and the iron key. Out into the washed dawn.');
  progress(state, 8);
  sfx.door(); setTimeout(() => sfx.dawn(), 500);
  return true;
}

export function flavour(state, id) {
  const lines = {
    bookshelf: 'Spines in amber, violet, teal — then a shelf of clock manuals. Elias colour-coded his life.',
    window: 'Rain on glass, a streetlamp halo, no one to wave at. The latch is painted shut.',
    lamp: 'The oil lamp breathes. Three moths orbit it, patient as planets.',
    plant: 'A fern, thriving on neglect and lamplight. A moth sleeps under one frond.',
    fireplace: 'Embers and a kettle just off the boil. Someone expected to come back.',
    desk: 'Ink, gear sketches, a teacup ring like a small eclipse. The drawer dial waits below.',
  };
  toast(state, lines[id] || 'Nothing but dust and lamplight.');
  sfx.click();
  return true;
}
