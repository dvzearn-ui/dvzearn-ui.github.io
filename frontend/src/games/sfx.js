// Tiny synthesized sound effects via the Web Audio API.
// No audio files, no external assets, nothing to download or license.
// The AudioContext is created on the first sound (always inside a click), so
// browsers' autoplay rules are respected.

const MUTE_KEY = "codehatch:sfx-muted";

let audioContext = null;
let lastPopAt = 0;

export function isSfxMuted() {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setSfxMuted(muted) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {
    // Storage unavailable: the toggle still works for this page view.
  }
}

function getContext() {
  if (typeof window === "undefined") return null;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  if (!audioContext) audioContext = new AudioCtor();
  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {});
  }
  return audioContext;
}

// One short envelope-shaped oscillator note.
function tone({ freq, endFreq, duration = 0.1, type = "sine", volume = 0.06, when = 0 }) {
  if (isSfxMuted()) return;
  const ctx = getContext();
  if (!ctx) return;

  const start = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 1), start + duration);
  }

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

// Bubble Wrap: a satisfying little "plop", slightly different each time.
// Rate-limited so dragging across the sheet doesn't become a wall of noise.
export function playBubblePop() {
  const now = Date.now();
  if (now - lastPopAt < 35) return;
  lastPopAt = now;
  const freq = 480 + Math.random() * 320;
  tone({ freq, endFreq: freq * 0.35, duration: 0.06, type: "triangle", volume: 0.12 });
}

// Don't Press the Button: a descending "uh-oh" that gets deeper with each
// press, plus a dramatic sting every fifth one.
export function playButtonPress(count) {
  const freq = Math.max(380 - count * 18, 110);
  tone({ freq, endFreq: freq * 0.5, duration: 0.14, type: "square", volume: 0.05 });
  if (count > 0 && count % 5 === 0) {
    tone({
      freq: freq / 2,
      endFreq: 60,
      duration: 0.4,
      type: "sawtooth",
      volume: 0.04,
      when: 0.12,
    });
  }
}

// Parking Perfection: a low thud when the car kisses a wall.
export function playBump() {
  tone({ freq: 90, endFreq: 45, duration: 0.18, type: "square", volume: 0.05 });
}

// Generic quiz feedback: a happy little triad, or a flat "nope".
export function playCorrect() {
  [523, 659, 784].forEach((freq, i) =>
    tone({ freq, duration: 0.12, type: "triangle", volume: 0.06, when: i * 0.08 })
  );
}

export function playWrong() {
  tone({ freq: 220, endFreq: 150, duration: 0.18, type: "square", volume: 0.04 });
}

// Claw Machine: a mechanical whir while the claw moves, a metallic grab,
// a sad slide whistle on a slip, and a coin ding.
export function playClawWhir() {
  tone({ freq: 110, endFreq: 88, duration: 0.5, type: "square", volume: 0.025 });
}

export function playClawGrab() {
  tone({ freq: 900, endFreq: 300, duration: 0.05, type: "square", volume: 0.05 });
}

export function playSlipWhistle() {
  tone({ freq: 700, endFreq: 160, duration: 0.35, type: "sine", volume: 0.06 });
}

export function playCoin() {
  tone({ freq: 1046, duration: 0.07, type: "square", volume: 0.04 });
  tone({ freq: 1568, duration: 0.12, type: "square", volume: 0.035, when: 0.07 });
}

// Wake the Cat: a two-part "meow" that gets lower as the cat gets angrier.
export function playMeow(level = 0) {
  const base = 520 - Math.min(level * 22, 180);
  tone({ freq: base, endFreq: base * 1.5, duration: 0.18, type: "triangle", volume: 0.07 });
  tone({
    freq: base * 1.5,
    endFreq: base * 0.8,
    duration: 0.22,
    type: "triangle",
    volume: 0.06,
    when: 0.16,
  });
}

// A short burst of filtered noise: the cat hiss.
export function playHiss() {
  if (isSfxMuted()) return;
  const ctx = getContext();
  if (!ctx) return;
  const duration = 0.45;
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 1500;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start();
}

// A low, contented rumble for backing away safely.
export function playPurr() {
  tone({ freq: 72, endFreq: 58, duration: 0.5, type: "sawtooth", volume: 0.03 });
}

// The button dodging your cursor.
export function playButtonDodge() {
  tone({ freq: 300, endFreq: 640, duration: 0.09, type: "sine", volume: 0.05 });
}

// Start over: a tiny ascending "fresh start" arpeggio.
export function playReset() {
  [440, 554, 659].forEach((freq, i) =>
    tone({ freq, duration: 0.1, type: "triangle", volume: 0.06, when: i * 0.07 })
  );
}
