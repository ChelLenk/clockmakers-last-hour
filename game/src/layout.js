// Room geometry for The Clockmaker's Last Hour: one room in a single frame,
// 1280x720. Every hotspot the player can click is named here once; the art
// modules paint inside these rectangles and input.js hit-tests against them,
// so what you see is exactly what you can touch.

export const ROOM = { x: 0, y: 58, w: 1280, h: 570 };       // between HUD and inventory
export const FLOOR_Y = 468;                                   // back wall meets floorboards

export const HOTSPOTS = [
  { id: 'bookshelf', x: 36, y: 108, w: 196, h: 360, label: 'Bookshelf — spines in amber, violet, teal' },
  { id: 'window', x: 258, y: 96, w: 150, h: 238, label: 'Window — rain, and a streetlamp halo' },
  { id: 'painting', x: 438, y: 104, w: 252, h: 188, label: 'Painting — three moths over a moon' },
  { id: 'clock', x: 724, y: 92, w: 118, h: 376, label: 'Grandfather clock — stopped, case locked' },
  { id: 'door', x: 1012, y: 92, w: 218, h: 428, label: 'Door — moth dials and an iron keyhole' },
  { id: 'desk', x: 452, y: 356, w: 332, h: 150, label: 'Desk — a drawer with a symbol dial' },
  { id: 'drawer', x: 596, y: 404, w: 168, h: 74, label: 'Lock 1 · drawer symbol dial' },
  { id: 'lamp', x: 470, y: 268, w: 74, h: 96, label: 'Oil lamp — moths orbit it' },
  { id: 'plant', x: 872, y: 330, w: 104, h: 150, label: 'Fern in a brass pot' },
  { id: 'cat', x: 560, y: 512, w: 150, h: 72, label: 'Cat, asleep on the rug' },
  { id: 'rug', x: 330, y: 500, w: 560, h: 108, label: 'Rug — one corner curls' },
  { id: 'fireplace', x: 96, y: 492, w: 190, h: 118, label: 'Fireplace — embers, a kettle' },
];

export function hotspotAt(x, y) {
  // Small, specific things win over the big furniture behind them.
  const order = ['drawer', 'cat', 'lamp', 'painting', 'clock', 'door', 'desk', 'bookshelf', 'window', 'plant', 'fireplace', 'rug'];
  for (const id of order) {
    const h = HOTSPOTS.find((s) => s.id === id);
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function rect(id) { return HOTSPOTS.find((s) => s.id === id); }

// Overlay panels (dial close-up, keypad safe, painting clue, journal).
export const PANEL = { x: 290, y: 92, w: 700, h: 500 };
export const DIAL_WHEELS = [0, 1, 2].map((i) => ({ x: 430 + i * 210, y: 300, r: 78 }));
export const KEYPAD_KEYS = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
  KEYPAD_KEYS.push({ x: 505 + c * 92, y: 268 + r * 74, w: 78, h: 60, label: '123456789C0E'[r * 3 + c] });
}
export const MOTH_DIALS = [0, 1, 2].map((i) => ({ x: 1062 + i * 58, y: 262, r: 24 }));
