// Deliberately isolated from game progress and picture-book bookmarks.
export const STORAGE_KEY = 'sutrazen.reader.v1';
export const DEFAULT_PREFS = Object.freeze({
  theme: 'warm', font: 21, showZh: true, showEn: true, ruby: true, showJaEn: false, wordLookup: true,
});
let memoryState = null;

function cleanPrefs(value = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) value = {};
  const prefs = { ...DEFAULT_PREFS };
  if (['white', 'warm', 'night'].includes(value.theme)) prefs.theme = value.theme;
  if ([18, 21, 24, 28].includes(value.font)) prefs.font = value.font;
  for (const key of ['showZh', 'showEn', 'ruby', 'showJaEn', 'wordLookup']) if (typeof value[key] === 'boolean') prefs[key] = value[key];
  if (!prefs.showZh && !prefs.showEn) prefs.showZh = true;
  return prefs;
}
function cleanId(value) { return typeof value === 'string' && value.length && value.length <= 512 ? value : null; }
function cleanPosition(value) {
  if (!value || typeof value !== 'object') return null;
  const topicId = cleanId(value.topicId), entryId = cleanId(value.entryId), textId = cleanId(value.textId);
  if (!topicId || !entryId || !textId) return null;
  return { topicId, entryId, textId, paragraphId: cleanId(value.paragraphId), fraction: Number.isFinite(value.fraction) ? Math.min(1, Math.max(0, value.fraction)) : 0 };
}
function cleanState(value) {
  const next = { version: 1, prefs: cleanPrefs(value?.prefs), positions: {}, resume: null };
  if (!value || value.version !== 1) return next;
  if (value.positions && typeof value.positions === 'object' && !Array.isArray(value.positions)) {
    for (const [textId, valuePosition] of Object.entries(value.positions)) {
      const position = cleanPosition(valuePosition);
      if (position && textId === position.textId) Object.defineProperty(next.positions, textId, { value: position, enumerable: true, writable: true, configurable: true });
    }
  }
  next.resume = cleanPosition(value.resume);
  return next;
}
function copy(value) { return JSON.parse(JSON.stringify(value)); }
export function loadReaderState() {
  if (!memoryState) {
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch {}
    memoryState = cleanState(stored);
  }
  return copy(memoryState);
}
export const getState = loadReaderState;
export function saveReaderState(patch = {}) {
  const current = loadReaderState();
  const next = { ...current, prefs: { ...current.prefs, ...patch.prefs }, positions: { ...current.positions, ...patch.positions }, resume: Object.hasOwn(patch, 'resume') ? patch.resume : current.resume };
  memoryState = cleanState(next);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState)); } catch {}
  return copy(memoryState);
}
export function setPrefs(patch) { return saveReaderState({ prefs: patch }).prefs; }
export function savePosition(value) {
  const position = cleanPosition(value);
  if (!position) return loadReaderState();
  return saveReaderState({ positions: { [position.textId]: position }, resume: position });
}
export function getPosition(textId) { return loadReaderState().positions[textId] || null; }
export function getResume() { return loadReaderState().resume; }
