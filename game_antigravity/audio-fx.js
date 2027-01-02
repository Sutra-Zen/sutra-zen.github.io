// Gentle Web Audio feedback for click-to-walk, landmark chimes, and locked taps.
// Zero external asset dependencies; silently no-ops when muted or unsupported.
import { loadPrefs } from './prefs.js?v=game-four-languages-20261212-1';

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0]; // C5 D5 E5 G5 A5
let ctx = null;
let stepIndex = 0;
let needsRecreate = false;

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && ctx) {
      needsRecreate = true;
      try {
        ctx.suspend?.().catch?.(() => {});
      } catch {}
    }
  });
}

function ensureContext() {
  if (!loadPrefs().sfx) return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (ctx && (needsRecreate || ctx.state === 'interrupted' || ctx.state === 'closed')) {
    const old = ctx;
    ctx = null;
    needsRecreate = false;
    try {
      old.close?.();
    } catch {}
  }
  if (!ctx) {
    try {
      ctx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (ctx.state !== 'running') {
    try {
      ctx.resume?.().catch?.(() => {});
    } catch {}
  }
  return ctx;
}

function playTone({ freq, type = 'sine', duration = 0.22, gain = 0.065, delay = 0, slideTo = null }) {
  const audio = ensureContext();
  if (!audio || audio.state === 'closed' || audio.state === 'interrupted') return;
  const now = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (Number.isFinite(slideTo)) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
  }
  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(gain, now + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(amp);
  amp.connect(audio.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const audioFx = Object.freeze({
  unlock() {
    ensureContext();
  },
  playWalkClick() {
    const freq = PENTATONIC[stepIndex % PENTATONIC.length];
    stepIndex = (stepIndex + 1) % PENTATONIC.length;
    playTone({ freq, type: 'sine', duration: 0.2, gain: 0.055 });
    playTone({ freq: freq * 2, type: 'triangle', duration: 0.11, gain: 0.018 });
  },
  playLandmarkUnlocked() {
    playTone({ freq: 523.25, type: 'sine', duration: 0.24, gain: 0.06 });
    playTone({ freq: 783.99, type: 'sine', duration: 0.32, gain: 0.055, delay: 0.08 });
  },
  playLandmarkLocked() {
    playTone({ freq: 196, type: 'triangle', duration: 0.12, gain: 0.05, slideTo: 155 });
  },
  playArrive() {
    playTone({ freq: 523.25, type: 'sine', duration: 0.26, gain: 0.05 });
    playTone({ freq: 659.25, type: 'sine', duration: 0.28, gain: 0.045, delay: 0.07 });
    playTone({ freq: 783.99, type: 'sine', duration: 0.36, gain: 0.048, delay: 0.14 });
  },
  playSoftUi() {
    playTone({ freq: 659.25, type: 'sine', duration: 0.14, gain: 0.04 });
  },
  playLampLit() {
    // Crisp storybook bell "叮" arpeggio (C5 -> E5 -> G5 -> C6)
    playTone({ freq: 523.25, type: 'sine', duration: 0.34, gain: 0.065, delay: 0 });
    playTone({ freq: 659.25, type: 'sine', duration: 0.34, gain: 0.06, delay: 0.06 });
    playTone({ freq: 783.99, type: 'sine', duration: 0.42, gain: 0.062, delay: 0.12 });
    playTone({ freq: 1046.5, type: 'triangle', duration: 0.56, gain: 0.045, delay: 0.17 });
  },
  playLampFlow() {
    // Gentle ascending shimmer when light reaches the next station
    playTone({ freq: 783.99, type: 'sine', duration: 0.24, gain: 0.04, delay: 0 });
    playTone({ freq: 987.77, type: 'sine', duration: 0.36, gain: 0.045, delay: 0.08 });
  },
});
