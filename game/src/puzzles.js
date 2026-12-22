// Puzzle logic for The Clockmaker's Last Hour: five chained locks across
// three rooms, plus collectible moths, journal pages and achievements. Each
// function answers one player action, mutates state, plays its sound and
// returns true when the room changed — so input.js stays a thin translator
// from clicks to intentions. The workshop chain is the original; the
// conservatory watering latch (lock 3) and vault gear-lock (lock 4) hang
// off it without ever blocking the moth door (lock 5).

import { DIAL_ANSWER, SAFE_CODE, MOTH_ANSWER, WATER_ORDER, GEAR_TARGET, endingFor, ENDINGS } from './config.js';
import { has, give, toast, progress, award, dialSymbols, mothColours } from './state.js';
import { sfx } from './audio.js';

export function examinePainting(state) {
  state.overlay = 'painting';
  if (!state.sawPainting) {
    state.sawPainting = true;
    state.journal.push('Painting: three moths, wings marked MOON · STAR · KEY, left to right.');
    progress(state, 1);
    award(state, 'firstClue');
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
    toast(state, 'Lock 1 of 5 open — a winding crank and a torn note.');
    progress(state, 2);
    award(state, 'locksmith');
    sfx.unlock();
    setTimeout(() => { if (state.overlay === 'dial') state.overlay = null; }, 900);
  }
  return true;
}

export function tryDialSubmit(state) {
  if (state.drawerOpen) return true;
  state.wrong++;
  state.dialShake = 1;
  toast(state, `The drawer stays shut. It reads ${dialSymbols(state).join(' · ').toUpperCase()}.`);
  sfx.denied();
  return true;
}

export function pokeCat(state) {
  state.catPets++;
  if (!state.catMoved) {
    state.catMoved = true;
    state.journal.push('Moved the cat (apologies). The rug corner it guarded curls up.');
    toast(state, 'The cat relocates with enormous dignity. The rug corner curls.');
    if (state.stage >= 2) progress(state, 3);
    award(state, 'catWhisperer');
    sfx.cat();
  } else {
    toast(state, state.catPets >= 4 ? 'The cat has adopted you. This changes nothing, and everything.' : 'The cat has forgiven you. Mostly.');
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
      award(state, 'timeTeller');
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
    toast(state, 'Lock 2 of 5 open — an iron door key and a moth lens.');
    progress(state, 6);
    award(state, 'safeCracker');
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
    award(state, 'lensBearer');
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
  state.ending = endingFor(state);
  state.journal.push(`Amber, violet, teal — and the iron key. ${ENDINGS[state.ending].name}. Out into the washed dawn.`);
  progress(state, 8);
  award(state, 'dawn');
  sfx.door(); setTimeout(() => sfx.dawn(), 500);
  return true;
}

// ---- rooms ---------------------------------------------------------------

export function enterScene(state, scene) {
  if (scene === state.scene) return true;
  if (scene === 'vault' && !has(state, 'glassKey')) {
    toast(state, 'The vault annex door is glass-locked. Something in the conservatory blooms a key.');
    sfx.denied();
    return true;
  }
  state.scene = scene;
  state.hover = null;
  if (scene === 'conservatory' && !state.visitedConservatory) {
    state.visitedConservatory = true;
    state.journal.push('Conservatory: rain on glass, a fountain, and a moonflower that has not bloomed in years.');
    toast(state, 'The conservatory. A moonflower latch sleeps on the trellis — lock 3.');
  } else if (scene === 'vault' && !state.visitedVault) {
    state.visitedVault = true;
    state.journal.push('Vault annex: the glass key turned. Three brass gears guard the chart cabinet — lock 4.');
    toast(state, 'The vault annex. Three gears, one engraved plate: II · I · III.');
  } else if (scene === 'workshop') {
    toast(state, 'Back in the workshop. The moth door waits.');
  }
  sfx.creak();
  return true;
}

// Lock 3: water the plants in the bench page's order.
export function waterPlant(state, id) {
  if (state.moonflowerOpen) {
    toast(state, id === 'moonflower' ? 'The moonflower glows, spent and proud. The glass key is yours.' : 'Everything here is watered and humming.');
    sfx.click();
    return true;
  }
  state.moves++;
  if (id === 'cactus') {
    state.waterSeq = 0;
    state.wrong++;
    toast(state, 'The cactus bites the watering can. The latch forgets the order. (Never the cactus.)');
    sfx.denied();
    return true;
  }
  if (id === WATER_ORDER[state.waterSeq]) {
    state.waterSeq++;
    sfx.pickup();
    if (state.waterSeq >= WATER_ORDER.length) {
      state.moonflowerOpen = true;
      give(state, 'glassKey', 'Fern, orchid, moonflower — the bloom opens on a glass key. Lock 3 of 5.');
      toast(state, 'The moonflower blooms open — a glass key inside. Lock 3 of 5. The vault annex will turn now.');
      state.lastProgressAt = state.elapsed;
      award(state, 'bloom');
      sfx.unlock(); setTimeout(() => sfx.chime(), 400);
    } else {
      const next = WATER_ORDER[state.waterSeq];
      toast(state, `The ${id} drinks. Somewhere, a latch clicks (${state.waterSeq}/3). Next thirst: ${next}.`);
      state.journal.push(`Watered the ${id} in order (${state.waterSeq}/3).`);
    }
  } else {
    state.waterSeq = 0;
    state.wrong++;
    toast(state, `The ${id} shrugs off the water. Wrong order — the latch resets. The bench page knows.`);
    sfx.denied();
  }
  return true;
}

// Lock 4: click each gear to its quarter-turn count (II · I · III).
export function turnGear(state, i) {
  if (state.gearLockOpen) { toast(state, 'The gears rest at II · I · III. The star chart is yours.'); sfx.click(); return true; }
  state.gears[i] = (state.gears[i] + 1) % 4;
  state.moves++;
  sfx.dialTurn();
  const roman = ['0', 'I', 'II', 'III'];
  if (state.gears.join() === GEAR_TARGET.join()) {
    state.gearLockOpen = true;
    give(state, 'starChart', 'Gears II · I · III — the chart cabinet opens. Elias\'s star chart. Lock 4 of 5.');
    toast(state, 'The gear-lock turns as one — the star chart is yours. Lock 4 of 5.');
    state.lastProgressAt = state.elapsed;
    award(state, 'vaultRaider');
    sfx.unlock(); setTimeout(() => sfx.chime(), 350);
  } else {
    toast(state, `Gears read ${state.gears.map((g) => roman[g]).join(' · ')}. The plate wants II · I · III.`);
  }
  return true;
}

// ---- collectibles ----------------------------------------------------------

export function collectMoth(state, moth) {
  if (state.mothsFound.includes(moth.id)) return false;
  state.mothsFound.push(moth.id);
  state.journal.push(`Collected the ${moth.name.toLowerCase()} (${state.mothsFound.length}/7). It rides on your cuff.`);
  toast(state, `${moth.name} collected — ${state.mothsFound.length} of 7 moths.`);
  if (state.mothsFound.length >= 3) award(state, 'mothFriend');
  if (state.mothsFound.length >= 7) award(state, 'mothKeeper');
  sfx.pickup();
  return true;
}

export function collectPage(state, page) {
  if (state.pagesFound.includes(page.id)) return false;
  state.pagesFound.push(page.id);
  state.journal.push(`${page.title} (${state.pagesFound.length}/5): ${page.text}`);
  toast(state, `${page.title} — ${state.pagesFound.length} of 5 pages. Read it in the journal (J).`, 4.2);
  if (state.pagesFound.length >= 5) award(state, 'archivist');
  sfx.pickup();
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
    fountain: 'The fountain runs clear and cold. Moths drink here at midnight, Elias wrote.',
    herb: 'Thyme, sage, patience. The labels are in Elias\'s hand, the patience is winning.',
    bench: 'Potting bench: twine, labels, a watering can still full. The journal page is the recipe.',
    lanterns: 'Paper lanterns, warm as held breath. Moths keep office hours under them.',
    glassRoof: 'Rain stipples the glass. The moon is up there somewhere, keeping the moths\' time.',
    stoneFloor: 'Wet footprints, old ones, size Elias. They stop at the moonflower trellis.',
    shelves: 'Jars of gears, ledgers of flights. Every moth Elias ever met, dated and forgiven.',
    plate: 'Engraved, worn bright by thumbs: "II · I · III — trust brass over memory."',
    chartCabinet: state.gearLockOpen ? 'Open. The star chart\'s shelf, a moth-shaped dust outline.' : 'A chart cabinet behind three brass gears. Lock 4.',
    vaultDesk: 'Cold tea, a stopped pocket watch, ink gone to stone. The journal page survived.',
    portrait: 'Elias, younger, holding a moth up to the light like a tiny lantern. He is smiling.',
    crates: 'Crates of clock parts, labelled by year. 1911 rattles. You decide not to know.',
  };
  toast(state, lines[id] || 'Nothing but dust and lamplight.');
  sfx.click();
  return true;
}
