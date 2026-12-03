// LETTERLINK — tiny WebAudio bleeps (written fresh for this game).
// No audio files: every sound is a short oscillator blip. Mute toggles with M.

let ctx = null;
let muted = false;

function ac() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function blip(freq, dur, type, vol, when = 0) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const t = c.currentTime + when;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const sfx = {
  click() { blip(660, 0.06, 'square', 0.05); },
  wrong() { blip(160, 0.18, 'sawtooth', 0.06); },
  hint() { blip(520, 0.08, 'sine', 0.06); },
  correct() { blip(523, 0.1, 'sine', 0.08); blip(659, 0.1, 'sine', 0.08, 0.09); },
  link() {
    [523, 659, 784, 1047].forEach((f, i) => blip(f, 0.14, 'sine', 0.09, i * 0.09));
  },
  over() { [392, 330, 262].forEach((f, i) => blip(f, 0.16, 'triangle', 0.08, i * 0.14)); },
  toggleMute() { muted = !muted; return muted; },
  isMuted() { return muted; },
};
