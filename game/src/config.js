// The Clockmaker's Last Hour — every puzzle answer, clue and item in one
// place, so the chain can be read (and tested) without hunting the art code.
//
// Three rooms, five chained locks, twelve puzzles:
//   WORKSHOP (the original chain, unchanged)
//   1. Painting (clue in plain sight): three moths wear MOON, STAR, KEY.
//   2. Lock 1 — desk drawer symbol dial: MOON · STAR · KEY
//      -> winding crank + torn note ("Wind me past midnight; I tell the safe.")
//   3. Cat on the rug -> brass key under the rug corner.
//      Brass key opens the grandfather clock case; crank winds it to 8:15.
//   4. Lock 2 — safe behind the painting, keypad code 0815 (the clock's time)
//      -> iron door key + moth lens.
//   5. Lens on the painting: moth colours in flight order
//      AMBER -> VIOLET -> TEAL (the bookshelf spines agree).
//   CONSERVATORY (glass door, top-left room tabs)
//   6. Lock 3 — the moonflower latch: water FERN, then ORCHID, then
//      MOONFLOWER (the potting-bench journal page says so; never the cactus).
//      The bloom opens on a glass key.
//   VAULT ANNEX (the glass key turns its door)
//   7. Lock 4 — the gear-lock: three gears clicked to II · I · III quarter
//      turns (the engraved plate and the vault journal page agree)
//      -> Elias's star chart.
//   8. Lock 5 — door moth dials AMBER · VIOLET · TEAL, then the iron key.
// Around the chain: 7 collectible moths, 5 lost journal pages, 12
// achievements and 4 endings (dawn / mothkeeper / vault heir / golden hour,
// chosen by the moths you kept and whether you opened the vault).

export const VIEW = { w: 1280, h: 720, hudH: 58, invH: 92 };

export const DIAL_SYMBOLS = ['moon', 'star', 'key', 'bell', 'moth', 'gear'];
export const DIAL_ANSWER = ['moon', 'star', 'key'];
export const SAFE_CODE = '0815';
export const CLOCK_TIME = { hour: 8, minute: 15 };
export const MOTH_COLOURS = ['amber', 'violet', 'teal', 'rose'];
export const MOTH_ANSWER = ['amber', 'violet', 'teal'];
export const MOTH_HEX = { amber: '#e8a33d', violet: '#8d6fd8', teal: '#2fb3a3', rose: '#d86a7e' };

// Conservatory lock 3: the watering order the bench page teaches.
export const WATER_ORDER = ['fern', 'orchid', 'moonflower'];
// Vault lock 4: quarter-turns each gear wants, left to right (II · I · III).
export const GEAR_TARGET = [2, 1, 3];

export const ITEMS = {
  brassKey: { name: 'Brass key', blurb: 'Warm from under the rug. It smells of cedar.' },
  crank: { name: 'Winding crank', blurb: 'Square socket, worn smooth. For a clock that stopped.' },
  note: { name: 'Torn note', blurb: '"Wind me past midnight; I will tell the safe." — E.' },
  ironKey: { name: 'Iron door key', blurb: 'Heavy, cold, three teeth. The last lock\'s other half.' },
  lens: { name: 'Moth lens', blurb: 'Glass ground in a brass ring. Colours confess through it.' },
  glassKey: { name: 'Glass key', blurb: 'Cool as greenhouse dew. It turns the vault annex door.' },
  starChart: { name: 'Star chart', blurb: 'Elias mapped moths against constellations. Every flight, dated.' },
};

export const OBJECTIVES = [
  'Look around. The painting first — moths keep secrets in plain sight.',
  'Lock 1 of 5: the desk drawer dial wants the painting\'s three symbols.',
  'The drawer gave a crank. Something in this room is wound, not plugged.',
  'The clock case is locked. Small keys hide under soft things.',
  'Open the clock case with the brass key, then wind it past midnight.',
  'The clock stopped at 8:15 on purpose. Lock 2 of 5: the safe keypad.',
  'Iron key and a lens. What do the moths look like through glass?',
  'Final lock: door moths amber, violet, teal, then the key. Conservatory + vault still wait.',
  'Out. Dawn, rain washed clean, and the cat pretending not to care.',
];

export const HINTS = [
  'Click the painting. Read the moths\' wings left to right.',
  'Desk drawer, bottom right: turn each dial to MOON, STAR, KEY.',
  'The grandfather clock takes the crank once its case is open. The conservatory tab (top left) is open too.',
  'Click the cat on the rug. Then the rug corner it was guarding.',
  'Select the brass key, click the clock. Then select the crank, click it again.',
  'Swing the painting aside and key 0-8-1-5 into the safe.',
  'Select the moth lens and click the painting. In the conservatory, water fern, orchid, moonflower.',
  'Door dials: amber, violet, teal. Then select the iron key and click the door.',
  'You are already out. Tea?',
];

export const JOURNAL_SEED = [
  '23:00 — Locked in Elias Vane\'s workshop. Three rooms, five locks, rain.',
  'The door has moth dials and a keyhole. Both halves, then. A glass door leads to the conservatory.',
];

// Seven collectible moths, hiding in plain sight across the three rooms.
export const COLLECTIBLE_MOTHS = [
  { id: 'lampMoth', scene: 'workshop', x: 452, y: 238, colour: 'amber', name: 'Lamp moth' },
  { id: 'windowMoth', scene: 'workshop', x: 300, y: 150, colour: 'violet', name: 'Window moth' },
  { id: 'fernMoth', scene: 'workshop', x: 902, y: 392, colour: 'teal', name: 'Fern moth' },
  { id: 'clockMoth', scene: 'workshop', x: 783, y: 82, colour: 'rose', name: 'Clock moth' },
  { id: 'orchidMoth', scene: 'conservatory', x: 392, y: 330, colour: 'rose', name: 'Orchid moth' },
  { id: 'fountainMoth', scene: 'conservatory', x: 640, y: 300, colour: 'teal', name: 'Fountain moth' },
  { id: 'vaultMoth', scene: 'vault', x: 180, y: 210, colour: 'amber', name: 'Vault moth' },
];

// Five lost journal pages. Finding one writes it into the journal.
export const JOURNAL_PAGES = [
  { id: 'pageShelf', scene: 'workshop', x: 196, y: 150, title: 'Journal page — the shelf',
    text: '"Colour-code everything. Amber, violet, teal. If I forget the order, the spines remember." — E.' },
  { id: 'pageMantel', scene: 'workshop', x: 150, y: 474, title: 'Journal page — the mantel',
    text: '"The cat is a lock with opinions. She guards what is warm. Pet her first, always." — E.' },
  { id: 'pageDesk', scene: 'workshop', x: 500, y: 392, title: 'Journal page — the desk',
    text: '"Seven moths live here now. They follow lamplight and kindness. Count them before you leave." — E.' },
  { id: 'pageBench', scene: 'conservatory', x: 1046, y: 470, title: 'Journal page — the potting bench',
    text: '"Water in order or not at all: first the FERN drinks, then the ORCHID blushes, the MOONFLOWER last. Never the cactus. She bites." — E.' },
  { id: 'pageVault', scene: 'vault', x: 1052, y: 452, title: 'Journal page — the vault desk',
    text: '"The gear-lock wants II, I, III quarter-turns. The plate says it too. Trust brass over memory." — E.' },
];

export const ACHIEVEMENTS = [
  { id: 'firstClue', name: 'Clue in Plain Sight', desc: 'Read the moth painting' },
  { id: 'locksmith', name: 'Locksmith I', desc: 'Open the drawer dial (lock 1)' },
  { id: 'catWhisperer', name: 'Cat Whisperer', desc: 'Move the cat, with apologies' },
  { id: 'timeTeller', name: 'Time Teller', desc: 'Wind the clock past midnight' },
  { id: 'safeCracker', name: 'Safe Cracker', desc: 'Open the keypad safe (lock 2)' },
  { id: 'lensBearer', name: 'Lens Bearer', desc: 'See the moths through glass' },
  { id: 'bloom', name: 'Moonflower Bloom', desc: 'Water in order; open lock 3' },
  { id: 'vaultRaider', name: 'Vault Raider', desc: 'Turn the gear-lock (lock 4)' },
  { id: 'mothFriend', name: 'Moth Friend', desc: 'Collect 3 of 7 moths' },
  { id: 'mothKeeper', name: 'Moth Keeper', desc: 'Collect all 7 moths' },
  { id: 'archivist', name: 'Archivist', desc: 'Find all 5 journal pages' },
  { id: 'dawn', name: 'Out Into the Dawn', desc: 'Open the moth door (lock 5)' },
];

// Four endings, chosen at the door by moths kept + vault opened.
export const ENDINGS = {
  dawn: { name: 'ENDING · DAWN', line: 'Five locks behind you, rain washed clean. The moths keep the house.' },
  mothkeeper: { name: 'ENDING · MOTHKEEPER', line: 'The moths ride out on your coat, amber, violet, teal — a living scarf at dawn.' },
  vaultHeir: { name: 'ENDING · VAULT HEIR', line: 'Star chart under your arm, you inherit Elias\'s flights, dates and all.' },
  goldenHour: { name: 'ENDING · GOLDEN HOUR', line: 'Seven moths, the star chart, and first light. Elias would have wound the clock for this.' },
};

export function endingFor(state) {
  const moths = state.mothsFound.length;
  if (moths >= 7 && state.gearLockOpen) return 'goldenHour';
  if (state.gearLockOpen) return 'vaultHeir';
  if (moths >= 4) return 'mothkeeper';
  return 'dawn';
}
