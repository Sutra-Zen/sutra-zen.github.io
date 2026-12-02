// Scenic aliases reuse the original book and its authoritative qualification.
// Visiting either of the first two places does not create another chapter.
import {LANDMARKS, SECONDARY} from '../../play/worldmap-v4/data.js?v=joy-walk-game-1';

const canonical = new Map([...LANDMARKS, ...SECONDARY].map(m => [m.id, m]));
const records = [
  ['breathing_grove', '安那般那竹徑', 'breathing_grove'],
  ['calm_insight_streams', '止觀雙溪', 'breathing_grove'],
  ['endeavor_boathouse', '四如意足船塢', 'endeavor_boathouse'],
  ['jhana_water_garden', '四禪石窟', 'jhana_water_garden'],
];
export const BAMBOO_LANDMARKS = Object.freeze(records.map(([id, label, accessLandmarkId]) =>
  Object.freeze({id, label, accessLandmarkId, bookId:canonical.get(id).bookId})));
export const BAMBOO_BOOK_IDS = Object.freeze(['anapana', 'iddhipada', 'four-jhanas']);
export const BAMBOO_URL = new URL('./?v=region-continuity-1', import.meta.url).href;
export const isBambooLandmark = id => BAMBOO_LANDMARKS.some(m => m.id === id);

export function selectBambooEntry(progress, preferredId = null) {
  for (const id of [preferredId, progress?.currentLandmarkId, ...BAMBOO_LANDMARKS.map(m => m.id)]) {
    const m = BAMBOO_LANDMARKS.find(m => m.id === id);
    if (!m) continue;
    try { if (progress?.canEnter?.(m.accessLandmarkId)) return id; } catch {}
  }
  return null;
}

export function getBambooEntryURL(id = 'breathing_grove') {
  if (!isBambooLandmark(id)) throw new TypeError('Unknown bamboo landmark.');
  const url = new URL(BAMBOO_URL);url.searchParams.set('landmark',id);return url.href;
}
