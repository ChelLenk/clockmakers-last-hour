// The Clockmaker's Last Hour — every puzzle answer, clue and item in one
// place, so the chain can be read (and tested) without hunting the art code.
//
// The chain, in the order the room teaches it:
//   1. Painting (clue in plain sight): three moths wear MOON, STAR, KEY.
//   2. Lock 1 — desk drawer symbol dial: MOON · STAR · KEY
//      -> winding crank + torn note ("Wind me past midnight; I tell the safe.")
//   3. Cat on the rug -> brass key under the rug corner.
//      Brass key opens the grandfather clock case; crank winds it to 8:15.
//   4. Lock 2 — safe behind the painting, keypad code 0815 (the clock's time)
//      -> iron door key + moth lens.
//   5. Lens on the painting: moth colours in flight order
//      AMBER -> VIOLET -> TEAL (the bookshelf spines agree).
//   6. Lock 3 — door moth dials AMBER · VIOLET · TEAL, then turn the iron key.

export const VIEW = { w: 1280, h: 720, hudH: 58, invH: 92 };

export const DIAL_SYMBOLS = ['moon', 'star', 'key', 'bell', 'moth', 'gear'];
export const DIAL_ANSWER = ['moon', 'star', 'key'];
export const SAFE_CODE = '0815';
export const CLOCK_TIME = { hour: 8, minute: 15 };
export const MOTH_COLOURS = ['amber', 'violet', 'teal', 'rose'];
export const MOTH_ANSWER = ['amber', 'violet', 'teal'];
export const MOTH_HEX = { amber: '#e8a33d', violet: '#8d6fd8', teal: '#2fb3a3', rose: '#d86a7e' };

export const ITEMS = {
  brassKey: { name: 'Brass key', blurb: 'Warm from under the rug. It smells of cedar.' },
  crank: { name: 'Winding crank', blurb: 'Square socket, worn smooth. For a clock that stopped.' },
  note: { name: 'Torn note', blurb: '"Wind me past midnight; I will tell the safe." — E.' },
  ironKey: { name: 'Iron door key', blurb: 'Heavy, cold, three teeth. The last lock\'s other half.' },
  lens: { name: 'Moth lens', blurb: 'Glass ground in a brass ring. Colours confess through it.' },
};

export const OBJECTIVES = [
  'Look around. The painting first — moths keep secrets in plain sight.',
  'Lock 1 of 3: the desk drawer dial wants the painting\'s three symbols.',
  'The drawer gave a crank. Something in this room is wound, not plugged.',
  'The clock case is locked. Small keys hide under soft things.',
  'Open the clock case with the brass key, then wind it past midnight.',
  'The clock stopped at 8:15 on purpose. Lock 2 of 3: the safe keypad.',
  'Iron key and a lens. What do the moths look like through glass?',
  'Lock 3 of 3: set the door moths amber, violet, teal — then turn the key.',
  'Out. Dawn, rain washed clean, and the cat pretending not to care.',
];

export const HINTS = [
  'Click the painting. Read the moths\' wings left to right.',
  'Desk drawer, bottom right: turn each dial to MOON, STAR, KEY.',
  'The grandfather clock (right of the painting) takes the crank — once its case is open.',
  'Click the cat on the rug. Then the rug corner it was guarding.',
  'Select the brass key, click the clock. Then select the crank, click it again.',
  'Swing the painting aside and key 0-8-1-5 into the safe.',
  'Select the moth lens and click the painting.',
  'Door dials: amber, violet, teal. Then select the iron key and click the door.',
  'You are already out. Tea?',
];

export const JOURNAL_SEED = [
  '23:00 — Locked in Elias Vane\'s workshop. One room, three locks, rain.',
  'The door has moth dials and a keyhole. Both halves, then.',
];
