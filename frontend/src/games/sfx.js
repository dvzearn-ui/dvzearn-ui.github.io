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
