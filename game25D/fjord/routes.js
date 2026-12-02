// The harbor and lighthouse share their original chapter and qualification.
// Ferry services do not add a chapter or grant reading/completion rights.
import {LANDMARKS} from '../../play/worldmap-v4/data.js?v=joy-walk-game-1';

const canonical = new Map(LANDMARKS.map(m => [m.id, m]));
const records = [
  ['confidence_lagoon', '四不壞淨港'],
  ['recollection_lighthouse', '六念燈塔'],
];
export const FJORD_LANDMARKS = Object.freeze(records.map(([id, label]) =>
  Object.freeze({id, label, accessLandmarkId:'confidence_lagoon', bookId:canonical.get(id).bookId})));
export const FJORD_BOOK_IDS = Object.freeze(['four-purities-six-recollections']);
export const FJORD_URL = new URL('./?v=peninsula-journey-1', import.meta.url).href;
export const isFjordLandmark = id => FJORD_LANDMARKS.some(m => m.id === id);

export function selectFjordEntry(progress, preferredId = null) {
  for (const id of [preferredId, progress?.currentLandmarkId, ...FJORD_LANDMARKS.map(m => m.id)]) {
    const m = FJORD_LANDMARKS.find(m => m.id === id);
    if (!m) continue;
    try { if (progress?.canEnter?.(m.accessLandmarkId)) return id; } catch {}
  }
  return null;
}

export function getFjordEntryURL(id = 'confidence_lagoon') {
  if (!isFjordLandmark(id)) throw new TypeError('Unknown fjord landmark.');
  const url = new URL(FJORD_URL);url.searchParams.set('landmark',id);return url.href;
}
