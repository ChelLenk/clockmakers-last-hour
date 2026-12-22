// Screenshot poses (?shot=cover|conservatory|vault|escape|keypad|dial|
// achievements): deterministic states of the real game, rendered by its own
// code in a browser — never edited or composited. The submitted set shows
// the three rooms and the ending: workshop mid-escape with full inventory,
// the conservatory moonflower in bloom, the vault gear-lock, and the
// golden-hour escape card.

import { give, award } from './state.js';
import { COLLECTIBLE_MOTHS, JOURNAL_PAGES } from './config.js';

function workshopChain(state) {
  state.sawPainting = true;
  state.catMoved = true; state.catPets = 2; state.rugLifted = true;
  state.drawerOpen = true; state.dial = [0, 1, 2];
  state.clockCaseOpen = true; state.clockWound = true; state.clockSpin = 1;
  state.paintingSwung = true; state.safeOpen = true; state.keypad = '0815';
  state.lensUsed = true;
  give(state, 'brassKey'); give(state, 'crank'); give(state, 'note');
  give(state, 'ironKey'); give(state, 'lens');
  for (const id of ['firstClue', 'locksmith', 'catWhisperer', 'timeTeller', 'safeCracker', 'lensBearer']) {
    award(state, id);
  }
  state.banner = null;
}

export function applyShot(state, shot) {
  if (!shot) return false;
  state.elapsed = 402; // 06:42 on the HUD clock
  state.moves = 41;
  state.lastProgressAt = 0;
  if (shot === 'cover') {
    // Workshop mid-escape: locks 1-4 open, full inventory, moth dials set.
    workshopChain(state);
    state.moonflowerOpen = true; state.waterSeq = 3; state.visitedConservatory = true;
    state.gears = [2, 1, 3]; state.gearLockOpen = true; state.visitedVault = true;
    give(state, 'glassKey'); give(state, 'starChart');
    state.mothDial = [0, 1, 2]; // amber violet teal — set, key not yet turned
    state.mothsFound = COLLECTIBLE_MOTHS.slice(0, 5).map((m) => m.id);
    state.pagesFound = JOURNAL_PAGES.slice(0, 4).map((p) => p.id);
    for (const id of ['bloom', 'vaultRaider', 'mothFriend']) award(state, id);
    state.banner = null;
    state.selected = 'ironKey';
    state.stage = 7;
    state.journal.push('Through the lens: AMBER, then VIOLET, then TEAL.');
    state.toast = { text: 'Locks 1–4 open, 5 moths riding your cuff. The moth dials settle: amber · violet · teal.', until: 9999 };
  } else if (shot === 'conservatory') {
    workshopChain(state);
    state.scene = 'conservatory';
    state.visitedConservatory = true;
    state.moonflowerOpen = true; state.waterSeq = 3;
    give(state, 'glassKey');
    state.mothsFound = ['lampMoth', 'windowMoth', 'fernMoth'];
    state.pagesFound = ['pageShelf', 'pageMantel', 'pageDesk', 'pageBench'];
    award(state, 'bloom'); award(state, 'mothFriend');
    state.banner = null;
    state.stage = 6;
    state.elapsed = 318; state.moves = 29;
    state.toast = { text: 'Fern, orchid, moonflower — the bloom opens on a glass key. Lock 3 of 5.', until: 9999 };
  } else if (shot === 'vault') {
    workshopChain(state);
    state.scene = 'vault';
    state.visitedConservatory = true; state.moonflowerOpen = true; state.waterSeq = 3;
    state.visitedVault = true;
    give(state, 'glassKey');
    state.gears = [2, 1, 2]; // one quarter-turn from II · I · III
    state.mothsFound = COLLECTIBLE_MOTHS.slice(0, 6).map((m) => m.id);
    state.pagesFound = JOURNAL_PAGES.slice(0, 4).map((p) => p.id);
    award(state, 'bloom'); award(state, 'mothFriend');
    state.banner = null;
    state.stage = 6;
    state.elapsed = 366; state.moves = 37;
    state.toast = { text: 'Gears read II · I · II. The plate wants II · I · III — one more click.', until: 9999 };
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
  } else if (shot === 'achievements') {
    workshopChain(state);
    state.moonflowerOpen = true; state.gearLockOpen = true; state.gears = [2, 1, 3];
    give(state, 'glassKey'); give(state, 'starChart');
    state.mothsFound = COLLECTIBLE_MOTHS.map((m) => m.id);
    state.pagesFound = JOURNAL_PAGES.map((p) => p.id);
    for (const id of ['bloom', 'vaultRaider', 'mothFriend', 'mothKeeper', 'archivist']) award(state, id);
    state.banner = null;
    state.stage = 7;
    state.overlay = 'achievements';
  } else if (shot === 'escape') {
    workshopChain(state);
    state.moonflowerOpen = true; state.waterSeq = 3; state.visitedConservatory = true;
    state.gears = [2, 1, 3]; state.gearLockOpen = true; state.visitedVault = true;
    give(state, 'glassKey'); give(state, 'starChart');
    state.mothDial = [0, 1, 2];
    state.mothsFound = COLLECTIBLE_MOTHS.map((m) => m.id);
    state.pagesFound = JOURNAL_PAGES.map((p) => p.id);
    for (const id of ['bloom', 'vaultRaider', 'mothFriend', 'mothKeeper', 'archivist', 'dawn']) award(state, id);
    state.banner = null;
    state.doorOpen = true; state.doorSwing = 1;
    state.escaped = true; state.escapeTime = 402; state.ending = 'goldenHour';
    state.stage = 8;
  } else {
    return false;
  }
  return true;
}
