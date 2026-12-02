// Pure regional navigation. The original progress policy supplies canEnter;
// neither a URL nor visiting this scene grants reading or completion rights.
import {LANDMARKS} from '../../play/worldmap-v4/data.js?v=joy-walk-game-1';
import {T} from '../../play/worldmap-v4/text.js?v=joy-walk-game-1';

const ids = Object.freeze([
  'truth_wheel_ruin', 'aggregates_lake', 'senses_lake',
  'dependent_origination_court', 'path_station', 'fruition_valley',
]);
const known = new Set(ids);
const canonical = new Map(LANDMARKS.map(landmark => [landmark.id, landmark]));
const labels = Object.freeze({
  truth_wheel_ruin: '法輪遺跡',
  aggregates_lake: '苦諦五陰湖',
  senses_lake: '苦諦六處瀑布',
  dependent_origination_court: '集諦十二因緣輪庭',
  path_station: '道諦八正道驛站',
  fruition_valley: '滅諦山花海',
});
export const WISDOM_LANDMARKS = Object.freeze(ids.map(id => Object.freeze({
  id, label: labels[id], originalLabel: T.names[id], bookId: canonical.get(id).bookId,
})));
export const WISDOM_URL = new URL('./?v=peninsula-journey-1', import.meta.url).href;
export const WORLD_URL = new URL('../world/?v=peninsula-journey-1&view=world', import.meta.url).href;
export const isWisdomLandmark = id => known.has(id);

export function getWisdomEntryURL(id = 'truth_wheel_ruin') {
  if (!isWisdomLandmark(id)) throw new TypeError('Unknown wisdom landmark.');
  const url = new URL(WISDOM_URL);
  url.searchParams.set('landmark', id);
  return url.href;
}

export function selectWisdomEntry(progress, preferredId = null) {
  for (const id of [preferredId, progress?.currentLandmarkId, 'truth_wheel_ruin']) {
    if (!isWisdomLandmark(id)) continue;
    try { if (progress?.canEnter?.(id)) return id; } catch {}
  }
  return null;
}

// The complete map remains reachable explicitly. Required dialogue/train
// handling belongs to the caller and must run before this optional redirect.
export function getWorldWisdomRedirect(progress, search = '') {
  if (new URLSearchParams(search).get('view') === 'world') return null;
  const id = progress?.currentBookId === null
    ? selectWisdomEntry(progress)
    : progress?.currentLandmarkId;
  if (!isWisdomLandmark(id)) return null;
  try { return progress.canEnter(id) ? getWisdomEntryURL(id) : null; }
  catch { return null; }
}
