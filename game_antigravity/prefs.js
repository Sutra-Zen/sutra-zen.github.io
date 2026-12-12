// Local UI preferences for game_antigravity (separate from canonical game saves).
const PREFS_KEY = 'sutrazen.ag.prefs.v1';
let memoryPrefs = null;
if (typeof window !== 'undefined') window.addEventListener('storage', event => { if (event.key === PREFS_KEY) memoryPrefs = null; });

export function isTouchPrimaryDevice() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  return coarse && !fineHover;
}

export const SUPPORTED_LANGS = ['zh-Hant', 'zh-Hans', 'en', 'ja'];

export function normalizeLang(raw) {
  if (!raw || typeof raw !== 'string') return 'zh-Hant';
  const v = raw.trim().toLowerCase();
  if (v === 'zh-hans' || v === 'zh-cn' || v === 'zh-sg' || v === 'hans') return 'zh-Hans';
  if (v === 'en' || v.startsWith('en-')) return 'en';
  if (v === 'ja' || v === 'jp' || v === 'jpn' || v.startsWith('ja-')) return 'ja';
  return 'zh-Hant';
}

const defaults = () => ({
  sfx: true,
  joystick: isTouchPrimaryDevice(),
  readerFit: 'cover',
  lang: 'zh-Hant',
});

export function loadPrefs() {
  const base = defaults();
  if (memoryPrefs) return { ...base, ...memoryPrefs };
  try {
    const raw = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null');
    if (!raw || typeof raw !== 'object') return base;
    return {
      sfx: typeof raw.sfx === 'boolean' ? raw.sfx : base.sfx,
      joystick: typeof raw.joystick === 'boolean' ? raw.joystick : base.joystick,
      readerFit: raw.readerFit === 'contain' ? 'contain' : 'cover',
      lang: typeof raw.lang === 'string' ? normalizeLang(raw.lang) : base.lang,
    };
  } catch {
    return base;
  }
}

export function savePrefs(patch) {
  const next = { ...loadPrefs(), ...patch };
  next.lang = normalizeLang(next.lang);
  memoryPrefs = next;
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
  } catch {}
  window.dispatchEvent(new CustomEvent('sutrazen:ag-prefs', { detail: next }));
  return next;
}
