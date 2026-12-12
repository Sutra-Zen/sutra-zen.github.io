// The two game covers share a small navigation adapter. Scripture and reader
// code are loaded only by the standalone destination after the reader is chosen.
import { loadPrefs, normalizeLang } from '../game_antigravity/prefs.js?v=game-four-languages-20261212-1';

const LABELS = Object.freeze({
  'zh-Hant': '純粹讀經',
  'zh-Hans': '纯粹读经',
  en: 'Sutra Reader',
  ja: '経典を読む',
});

export function readerEntryLanguage() {
  return normalizeLang(loadPrefs().lang);
}

export function readerEntryLabel(lang = readerEntryLanguage()) {
  return LABELS[normalizeLang(lang)];
}

export function journeyContinueLabel(lang = readerEntryLanguage()) {
  return {
    'zh-Hant': '接續旅程',
    'zh-Hans': '接续旅程',
    en: 'Continue Journey',
    ja: '旅を続ける',
  }[normalizeLang(lang)];
}

export function openSutraReader({ lang = readerEntryLanguage(), returnTo = 'legacy' } = {}) {
  const url = new URL('/sutra-reader/', location.origin);
  url.searchParams.set('lang', normalizeLang(lang));
  url.searchParams.set('return', returnTo === 'ag' ? 'ag' : 'legacy');
  window.SutraZenGameMusic?.prepareNavigation?.();
  location.assign(url.href);
}
