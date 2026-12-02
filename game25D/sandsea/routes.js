// Both scenic points retain the original Four Mindfulness chapter and access.
// The mirror group is another reading location, never another mainline book.
import {LANDMARKS} from '../../play/worldmap-v4/data.js?v=joy-walk-game-1';

const canonical = new Map(LANDMARKS.map(m => [m.id, m]));
const records = [
  ['mindfulness_pavilion', '四念處綠洲'],
  ['inversion_grove', '四顛倒古鏡群'],
];
export const SANDSEA_LANDMARKS = Object.freeze(records.map(([id, label]) =>
  Object.freeze({id, label, accessLandmarkId:'mindfulness_pavilion', bookId:canonical.get(id).bookId})));
export const SANDSEA_BOOK_IDS = Object.freeze(['mindfulness']);
export const SANDSEA_URL = new URL('./?v=peninsula-journey-1', import.meta.url).href;
export const isSandseaLandmark = id => SANDSEA_LANDMARKS.some(m => m.id === id);

export function selectSandseaEntry(progress, preferredId = null) {
  for (const id of [preferredId, progress?.currentLandmarkId, ...SANDSEA_LANDMARKS.map(m => m.id)]) {
    const m = SANDSEA_LANDMARKS.find(m => m.id === id);
    if (!m) continue;
    try { if (progress?.canEnter?.(m.accessLandmarkId)) return id; } catch {}
  }
  return null;
}

export function getSandseaEntryURL(id = 'mindfulness_pavilion') {
  if (!isSandseaLandmark(id)) throw new TypeError('Unknown sandsea landmark.');
  const url = new URL(SANDSEA_URL);url.searchParams.set('landmark',id);return url.href;
}
