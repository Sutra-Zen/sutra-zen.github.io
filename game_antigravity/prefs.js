// Local UI preferences for game_antigravity (separate from canonical game saves).
const PREFS_KEY = 'sutrazen.ag.prefs.v1';

export function isTouchPrimaryDevice() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  return coarse && !fineHover;
}

const defaults = () => ({
  sfx: true,
  joystick: isTouchPrimaryDevice(),
  readerFit: 'cover',
  modelStyle: 'storybook',
});

export function loadPrefs() {
  const base = defaults();
  try {
    const raw = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null');
    if (!raw || typeof raw !== 'object') return base;
    return {
      sfx: typeof raw.sfx === 'boolean' ? raw.sfx : base.sfx,
      joystick: typeof raw.joystick === 'boolean' ? raw.joystick : base.joystick,
      readerFit: raw.readerFit === 'contain' ? 'contain' : 'cover',
      modelStyle: raw.modelStyle === 'classic' ? 'classic' : 'storybook',
    };
  } catch {
    return base;
  }
}

export function savePrefs(patch) {
  const next = { ...loadPrefs(), ...patch };
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
  } catch {}
  window.dispatchEvent(new CustomEvent('sutrazen:ag-prefs', { detail: next }));
  return next;
}
