// Synthesised sound for The Clockmaker's Last Hour: dial clicks with weight,
// a keypad beep, clock chimes, a lock's clunk, rain-soft room tone. No files,
// no network — WebAudio oscillators and filtered noise only. Everything is
// created lazily on the first user gesture so the page never autoplays.

let ctx = null;
let master = null;

export function ensureAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  startRain();
  return ctx;
}

function tone(freq, dur, { type = 'sine', gain = 0.2, slideTo = null, delay = 0 } = {}) {
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}

function noiseBurst(dur, { gain = 0.15, freq = 1800, delay = 0 } = {}) {
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const filter = ctx.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = freq;
  const g = ctx.createGain(); g.gain.value = gain;
  src.connect(filter).connect(g).connect(master);
  src.start(t0);
}

function startRain() {
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.03 * w) / 1.03; data[i] = last * 2.4; }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 900;
  const g = ctx.createGain(); g.gain.value = 0.05;
  src.connect(filter).connect(g).connect(master);
  src.start();
}

export const sfx = {
  click() { noiseBurst(0.05, { gain: 0.12, freq: 2400 }); },
  dialTurn() { noiseBurst(0.07, { gain: 0.2, freq: 1400 }); tone(190, 0.08, { type: 'triangle', gain: 0.1 }); },
  keypad() { tone(880, 0.09, { type: 'square', gain: 0.05 }); },
  denied() { tone(160, 0.22, { type: 'sawtooth', gain: 0.08, slideTo: 110 }); },
  pickup() { tone(660, 0.12, { gain: 0.12 }); tone(990, 0.16, { gain: 0.1, delay: 0.07 }); },
  unlock() { noiseBurst(0.09, { gain: 0.25, freq: 900 }); tone(320, 0.18, { type: 'triangle', gain: 0.16, delay: 0.05 }); tone(480, 0.24, { gain: 0.12, delay: 0.14 }); },
  creak() { tone(140, 0.5, { type: 'sawtooth', gain: 0.04, slideTo: 210 }); },
  cat() { tone(520, 0.28, { gain: 0.09, slideTo: 760 }); },
  chime() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 1.1, { gain: 0.14, delay: i * 0.28 })); },
  wind() { for (let i = 0; i < 6; i++) noiseBurst(0.06, { gain: 0.14, freq: 1100 + i * 120, delay: i * 0.13 }); },
  door() { tone(90, 0.9, { type: 'sawtooth', gain: 0.06, slideTo: 60 }); noiseBurst(0.6, { gain: 0.1, freq: 500, delay: 0.1 }); },
  dawn() { [392, 523.25, 659.25, 783.99].forEach((f, i) => tone(f, 1.6, { gain: 0.12, delay: i * 0.22 })); },
};
