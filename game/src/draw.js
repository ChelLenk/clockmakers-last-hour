// Shared drawing helpers for The Clockmaker's Last Hour: rounded shapes,
// brass-and-teal palette, symbol glyphs for the dials, moths, keys and the
// small inventory icons. All art is code — no images, no fonts, no network.

export const PAL = {
  ink: '#10141d', wallTop: '#274b4a', wallLow: '#1b3538', wainscot: '#14302f',
  floor: '#4a3220', floorDark: '#38240f', wood: '#5d3d22', woodDark: '#3c2712',
  brass: '#c9973f', brassLight: '#eec27a', cream: '#f2e4c4', paper: '#e9d9b0',
  teal: '#2fb3a3', amber: '#e8a33d', violet: '#8d6fd8', rose: '#d86a7e',
  rugRed: '#7e2f35', rugGold: '#c9973f', shadow: 'rgba(5,8,12,0.45)',
};

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}

export function text(ctx, str, x, y, { size = 16, colour = PAL.cream, align = 'left', weight = 600, font = 'Georgia, serif' } = {}) {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

export function wrapText(ctx, str, x, y, maxWidth, lineHeight, opts = {}) {
  const words = str.split(' ');
  let row = '', yy = y;
  for (const word of words) {
    const trial = row ? `${row} ${word}` : word;
    ctx.font = `${opts.weight || 600} ${opts.size || 16}px ${opts.font || 'Georgia, serif'}`;
    if (ctx.measureText(trial).width > maxWidth && row) { text(ctx, row, x, yy, opts); row = word; yy += lineHeight; }
    else row = trial;
  }
  if (row) text(ctx, row, x, yy, opts);
  return yy + lineHeight;
}

// Deterministic speckle so screenshots are stable frame to frame.
export function grain(ctx, x, y, w, h, n, colour, seed = 7) {
  let s = seed;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  ctx.fillStyle = colour;
  for (let i = 0; i < n; i++) ctx.fillRect(x + rnd() * w, y + rnd() * h, 1.6, 1.6);
}

export function drawSymbol(ctx, symbol, x, y, size, colour = PAL.brassLight) {
  ctx.save();
  ctx.strokeStyle = colour; ctx.fillStyle = colour; ctx.lineWidth = Math.max(2, size / 9);
  ctx.lineCap = 'round';
  if (symbol === 'moon') {
    ctx.beginPath(); ctx.arc(x, y, size * 0.42, Math.PI * 0.35, Math.PI * 1.65); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + size * 0.22, y, size * 0.34, Math.PI * 1.5, Math.PI * 0.5, true); ctx.stroke();
  } else if (symbol === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? size * 0.2 : size * 0.46;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  } else if (symbol === 'key') {
    circle(ctx, x - size * 0.22, y, size * 0.2); ctx.stroke();
    line(ctx, x - size * 0.04, y, x + size * 0.44, y, colour, Math.max(2.5, size / 8));
    line(ctx, x + size * 0.3, y, x + size * 0.3, y + size * 0.24, colour, Math.max(2.5, size / 8));
    line(ctx, x + size * 0.44, y, x + size * 0.44, y + size * 0.32, colour, Math.max(2.5, size / 8));
  } else if (symbol === 'bell') {
    ctx.beginPath();
    ctx.arc(x, y - size * 0.05, size * 0.34, Math.PI, 0);
    ctx.lineTo(x + size * 0.4, y + size * 0.3); ctx.lineTo(x - size * 0.4, y + size * 0.3);
    ctx.closePath(); ctx.fill();
    circle(ctx, x, y + size * 0.42, size * 0.09, colour);
  } else if (symbol === 'moth') {
    drawMoth(ctx, x, y, size * 0.9, colour, 0.5);
  } else if (symbol === 'gear') {
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      line(ctx, x + Math.cos(a) * size * 0.3, y + Math.sin(a) * size * 0.3,
        x + Math.cos(a) * size * 0.46, y + Math.sin(a) * size * 0.46, colour, size / 7);
    }
    circle(ctx, x, y, size * 0.3); ctx.stroke();
    circle(ctx, x, y, size * 0.1, colour);
  }
  ctx.restore();
}

export function drawMoth(ctx, x, y, size, colour, flap = 0) {
  const spread = 0.75 + Math.sin(flap * Math.PI * 2) * 0.25;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = colour;
  for (const side of [-1, 1]) {
    ctx.save(); ctx.scale(side, 1); ctx.rotate(-0.35 * spread);
    ctx.beginPath(); ctx.ellipse(size * 0.3, -size * 0.08, size * 0.34, size * 0.17, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(size * 0.24, size * 0.16, size * 0.26, size * 0.13, 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#241a10';
  ctx.beginPath(); ctx.ellipse(0, 0, size * 0.07, size * 0.3, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 0, -size * 0.32, size * 0.09, '#241a10');
  ctx.restore();
}

export function drawItemIcon(ctx, item, x, y, size = 44) {
  ctx.save(); ctx.translate(x, y);
  if (item === 'brassKey' || item === 'ironKey' || item === 'glassKey') {
    const c = item === 'brassKey' ? PAL.brassLight : item === 'glassKey' ? '#a8e6dd' : '#b9c2cc';
    ctx.strokeStyle = c; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(-size * 0.28, 0, size * 0.22, 0, Math.PI * 2); ctx.stroke();
    line(ctx, -size * 0.08, 0, size * 0.42, 0, c, 5);
    line(ctx, size * 0.26, 0, size * 0.26, size * 0.22, c, 5);
    line(ctx, size * 0.42, 0, size * 0.42, size * 0.3, c, 5);
  } else if (item === 'starChart') {
    rr(ctx, -size * 0.42, -size * 0.34, size * 0.84, size * 0.68, 4);
    ctx.fillStyle = '#16233f'; ctx.fill();
    ctx.strokeStyle = PAL.brassLight; ctx.lineWidth = 2.5; ctx.stroke();
    for (let i = 0; i < 9; i++) circle(ctx, -size * 0.3 + (i % 3) * size * 0.3, -size * 0.2 + Math.floor(i / 3) * size * 0.2, 2, PAL.cream);
    drawMoth(ctx, 0, 0, size * 0.5, PAL.amber, 0.25);
  } else if (item === 'crank') {
    line(ctx, -size * 0.35, size * 0.3, -size * 0.35, -size * 0.1, PAL.brassLight, 6);
    line(ctx, -size * 0.35, -size * 0.1, size * 0.15, -size * 0.1, PAL.brassLight, 6);
    line(ctx, size * 0.15, -size * 0.1, size * 0.15, size * 0.18, PAL.wood, 9);
    rr(ctx, -size * 0.45, size * 0.24, size * 0.2, size * 0.2, 3);
    ctx.fillStyle = PAL.brass; ctx.fill();
  } else if (item === 'note') {
    rr(ctx, -size * 0.32, -size * 0.4, size * 0.64, size * 0.8, 4);
    ctx.fillStyle = PAL.paper; ctx.fill();
    for (let i = 0; i < 4; i++) line(ctx, -size * 0.2, -size * 0.22 + i * size * 0.16, size * 0.2, -size * 0.22 + i * size * 0.16, '#8a744a', 2.5);
  } else if (item === 'lens') {
    ctx.strokeStyle = PAL.brassLight; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(-size * 0.08, -size * 0.1, size * 0.3, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(120,220,205,0.35)';
    ctx.beginPath(); ctx.arc(-size * 0.08, -size * 0.1, size * 0.27, 0, Math.PI * 2); ctx.fill();
    line(ctx, size * 0.12, size * 0.12, size * 0.4, size * 0.4, PAL.wood, 8);
    drawMoth(ctx, -size * 0.08, -size * 0.1, size * 0.42, PAL.amber, 0.25);
  }
  ctx.restore();
}

export function panelShadow(ctx, x, y, w, h, r = 18) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 12;
  rr(ctx, x, y, w, h, r); ctx.fillStyle = '#16202a'; ctx.fill();
  ctx.restore();
  rr(ctx, x, y, w, h, r);
  ctx.strokeStyle = 'rgba(201,151,63,0.55)'; ctx.lineWidth = 2; ctx.stroke();
}
