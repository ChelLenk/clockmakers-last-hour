// Room geometry for The Clockmaker's Last Hour: three rooms, each a single
// 1280x720 frame. Every hotspot the player can click is named here once; the
// art modules paint inside these rectangles and input.js hit-tests against
// them, so what you see is exactly what you can touch.
// Hotspot count: 12 workshop + 10 conservatory + 9 vault = 31, plus 7
// collectible moths and 5 journal pages as small click targets.

export const ROOM = { x: 0, y: 58, w: 1280, h: 570 };       // between HUD and inventory
export const FLOOR_Y = 468;                                   // back wall meets floorboards

// Room tabs, top-left over the scene. The vault tab stays locked (drawn with
// a padlock) until the glass key is in the inventory.
export const SCENE_TABS = [
  { id: 'workshop', x: 16, y: 66, w: 132, h: 34, label: 'Workshop' },
  { id: 'conservatory', x: 156, y: 66, w: 158, h: 34, label: 'Conservatory' },
  { id: 'vault', x: 322, y: 66, w: 150, h: 34, label: 'Vault annex' },
];

export const HOTSPOTS = [
  { id: 'bookshelf', x: 36, y: 108, w: 196, h: 360, label: 'Bookshelf — spines in amber, violet, teal' },
  { id: 'window', x: 258, y: 96, w: 150, h: 238, label: 'Window — rain, and a streetlamp halo' },
  { id: 'painting', x: 438, y: 104, w: 252, h: 188, label: 'Painting — three moths over a moon' },
  { id: 'clock', x: 724, y: 92, w: 118, h: 376, label: 'Grandfather clock — stopped, case locked' },
  { id: 'door', x: 1012, y: 92, w: 218, h: 428, label: 'Door — moth dials and an iron keyhole (lock 5)' },
  { id: 'desk', x: 452, y: 356, w: 332, h: 150, label: 'Desk — a drawer with a symbol dial' },
  { id: 'drawer', x: 596, y: 404, w: 168, h: 74, label: 'Lock 1 · drawer symbol dial' },
  { id: 'lamp', x: 470, y: 268, w: 74, h: 96, label: 'Oil lamp — moths orbit it' },
  { id: 'plant', x: 872, y: 330, w: 104, h: 150, label: 'Fern in a brass pot' },
  { id: 'cat', x: 560, y: 512, w: 150, h: 72, label: 'Cat, asleep on the rug' },
  { id: 'rug', x: 330, y: 500, w: 560, h: 108, label: 'Rug — one corner curls' },
  { id: 'fireplace', x: 96, y: 492, w: 190, h: 118, label: 'Fireplace — embers, a kettle' },
];

export const CONS_HOTSPOTS = [
  { id: 'fern', x: 84, y: 330, w: 170, h: 210, label: 'Fern — thirsty. Water it?' },
  { id: 'orchid', x: 300, y: 300, w: 180, h: 240, label: 'Orchid — blushes when watered' },
  { id: 'fountain', x: 540, y: 330, w: 200, h: 210, label: 'Fountain — moths drink here' },
  { id: 'cactus', x: 780, y: 360, w: 110, h: 180, label: 'Cactus — she bites. Never water her' },
  { id: 'herb', x: 780, y: 240, w: 120, h: 100, label: 'Herb pots — thyme, sage, patience' },
  { id: 'moonflower', x: 930, y: 170, w: 220, h: 330, label: 'Lock 3 · moonflower latch — water in order' },
  { id: 'bench', x: 930, y: 500, w: 300, h: 90, label: 'Potting bench — a journal page, a watering can' },
  { id: 'lanterns', x: 420, y: 110, w: 440, h: 90, label: 'Hanging lanterns — moths keep office hours' },
  { id: 'glassRoof', x: 60, y: 104, w: 1160, h: 120, label: 'Glass roof — rain, moon, rooftops' },
  { id: 'stoneFloor', x: 60, y: 540, w: 820, h: 80, label: 'Stone flags — wet footprints, old ones' },
];

export const VAULT_HOTSPOTS = [
  { id: 'shelves', x: 56, y: 150, w: 280, h: 330, label: 'Shelves — jars, ledgers, a sleeping moth' },
  { id: 'gear0', x: 430, y: 250, w: 130, h: 130, label: 'Lock 4 · gear I — click to turn a quarter' },
  { id: 'gear1', x: 580, y: 250, w: 130, h: 130, label: 'Lock 4 · gear II — click to turn a quarter' },
  { id: 'gear2', x: 730, y: 250, w: 130, h: 130, label: 'Lock 4 · gear III — click to turn a quarter' },
  { id: 'plate', x: 520, y: 420, w: 260, h: 56, label: 'Engraved plate — II · I · III' },
  { id: 'chartCabinet', x: 430, y: 140, w: 430, h: 90, label: 'Chart cabinet — behind the gear-lock' },
  { id: 'vaultDesk', x: 920, y: 400, w: 300, h: 140, label: 'Vault desk — a journal page, cold tea' },
  { id: 'portrait', x: 950, y: 140, w: 180, h: 220, label: 'Portrait — Elias, younger, holding a moth' },
  { id: 'crates', x: 90, y: 500, w: 340, h: 110, label: 'Crates — clock parts, labelled by year' },
];

const ORDERS = {
  workshop: ['drawer', 'cat', 'lamp', 'painting', 'clock', 'door', 'desk', 'bookshelf', 'window', 'plant', 'fireplace', 'rug'],
  conservatory: ['fern', 'orchid', 'moonflower', 'cactus', 'herb', 'bench', 'fountain', 'lanterns', 'glassRoof', 'stoneFloor'],
  vault: ['gear0', 'gear1', 'gear2', 'plate', 'chartCabinet', 'vaultDesk', 'portrait', 'shelves', 'crates'],
};
const LISTS = { workshop: HOTSPOTS, conservatory: CONS_HOTSPOTS, vault: VAULT_HOTSPOTS };

export function hotspotsFor(scene) { return LISTS[scene] || HOTSPOTS; }

export function hotspotAt(x, y, scene = 'workshop') {
  // Small, specific things win over the big furniture behind them.
  const list = hotspotsFor(scene);
  for (const id of ORDERS[scene] || ORDERS.workshop) {
    const h = list.find((s) => s.id === id);
    if (h && x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function rect(id, scene = 'workshop') {
  return hotspotsFor(scene).find((s) => s.id === id) || HOTSPOTS.find((s) => s.id === id);
}

// Overlay panels (dial close-up, keypad safe, painting clue, journal).
export const PANEL = { x: 290, y: 92, w: 700, h: 500 };
export const DIAL_WHEELS = [0, 1, 2].map((i) => ({ x: 430 + i * 210, y: 300, r: 78 }));
export const KEYPAD_KEYS = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
  KEYPAD_KEYS.push({ x: 505 + c * 92, y: 268 + r * 74, w: 78, h: 60, label: '123456789C0E'[r * 3 + c] });
}
export const MOTH_DIALS = [0, 1, 2].map((i) => ({ x: 1062 + i * 58, y: 262, r: 24 }));
// Vault gears, drawn and clicked in the room itself.
export const GEARS = [0, 1, 2].map((i) => ({ x: 495 + i * 150, y: 315, r: 58 }));
