// In-app embedded SutraZen Scripture Reader (sutra-reader) overlay & deep-link resolver.
// Ensures all "Read Full Scripture / Source" actions inside game_antigravity open
// directly inside the in-app sutra-reader instead of launching external tabs.

import { installNoZoomGuard } from './no-zoom.js?v=iddhipada-polish-20261229-2';

const SUTRA_INDEX_URL = new URL('../sutra-reader/data/index.json', import.meta.url).href;
const SUTRA_BASE_URL = new URL('../sutra-reader/', import.meta.url).href;

// Canonical parallel aliases for sutta UIDs cited in picture-book pages whose
// Āgama/Pāli counterpart is stored under a grouped or parallel entry ID.
const UID_ALIASES = Object.freeze({
  'sa1175': { topic: 'city-simile', entry: 'sn35.245' },
  'sn35.245': { topic: 'city-simile', entry: 'sn35.245' },
  'sa301': { topic: 'twelve-links', entry: 'sn12.15' },
  'sn12.15': { topic: 'twelve-links', entry: 'sn12.15' },
  'sa262': { topic: 'mindfulness', entry: 'sn22.90' },
  'sn22.90': { topic: 'mindfulness', entry: 'sn22.90' },
  'sn45.8': { topic: 'eightfold-path', entry: 'sn45.21' },
  'sn45.2': { topic: 'eightfold-path', entry: 'sn45.21' },
  'sn45.4': { topic: 'eightfold-path', entry: 'sn45.21' },
  'sn45.55': { topic: 'eightfold-path', entry: 'sn45.1' },
  'sn45.76': { topic: 'eightfold-path', entry: 'sn45.34' },
  'sn45.83': { topic: 'eightfold-path', entry: 'sn45.34' },
  'an10.1': { topic: 'eightfold-path', entry: 'an11.1' },
  'an10.111': { topic: 'eightfold-path', entry: 'an10.176' },
  'sn49.1': { topic: 'right-effort', entry: 'sn49.1-12' },
  'an4.13': { topic: 'right-effort', entry: 'an4.14' },
  'dn22': { topic: 'mindfulness', entry: 'mn10' },
  'sn47.10': { topic: 'seven-factors', entry: 'mn10' },
  'sn12.10': { topic: 'twelve-links', entry: 'sa285' },
  'sn12.53': { topic: 'twelve-links', entry: 'sn12.66' },
  'sn35.23': { topic: 'six-senses', entry: 'sa322' },
  'sn22.57': { topic: 'six-senses', entry: 'sn22.56' },
  'sn14.1': { topic: 'six-senses', entry: 'sn14.9' },
  'an6.10': { topic: 'four-purities-six-recollections', entry: 'sa554' },
  'an5.108': { topic: 'four-purities-six-recollections', entry: 'sa61' },
  'sn25.10': { topic: 'four-purities-six-recollections', entry: 'sa61' },
  'mn39': { topic: 'anapana', entry: 'an5.98' },
  'mn107': { topic: 'anapana', entry: 'an5.98' },
  'an5.193': { topic: 'four-fruits-ten-fetters', entry: 'sn46.55' },
  'sn38.1': { topic: 'four-fruits-ten-fetters', entry: 'sn38.16' },
});

let indexPromise = null;
let cachedIndex = null;

function loadSutraIndex() {
  if (cachedIndex) return Promise.resolve(cachedIndex);
  if (!indexPromise) {
    indexPromise = fetch(SUTRA_INDEX_URL)
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        cachedIndex = data;
        return data;
      })
      .catch(() => null);
  }
  return indexPromise;
}

// Kick off lightweight index preload in background so clicks resolve synchronously
void loadSutraIndex();

function extractCandidateUids(rawHref) {
  if (!rawHref || typeof rawHref !== 'string') return [];
  const out = [];
  const push = val => {
    const clean = String(val || '').trim().toLowerCase().replace(/_/g, '.');
    if (clean && !out.includes(clean)) out.push(clean);
  };
  // SuttaCentral URL: https://suttacentral.net/sn56.11/en/sujato
  const scMatch = rawHref.match(/suttacentral\.net\/([a-z]+\d+(?:\.\d+)?(?:-\d+)?)/i);
  if (scMatch) push(scMatch[1]);
  // CBETA Heart Sutra / Taisho: T0251 or t251
  if (/t0*251/i.test(rawHref) || /21dzk\.l\.u-tokyo\.ac\.jp\/SAT/i.test(rawHref)) {
    push('t251');
  }
  // Buddhaspace SA URL: buddhaspace.org/agama/sub/379.html
  const bsMatch = rawHref.match(/buddhaspace\.org\/agama\/sub\/(\d+)\.html/i);
  if (bsMatch) push('sa' + bsMatch[1]);
  // agama.buddhason.org/SA/SA0262.htm
  const agMatch = rawHref.match(/buddhason\.org\/(SA|MA|EA|DA)\/\1(\d+)\.htm/i);
  if (agMatch) push(agMatch[1].toLowerCase() + String(Number(agMatch[2])));
  // Guide anchor: ../index.html#sa379 or #ea25-1 or #sn48.43
  const hashMatch = rawHref.match(/#([a-z0-9._-]+)$/i);
  if (hashMatch && hashMatch[1].toLowerCase() !== 'sources') {
    const h = hashMatch[1].toLowerCase();
    push(h);
    push(h.replace(/-/g, '.'));
    push(h.replace(/-/g, ''));
  }
  return out;
}

function findEntryInCatalog(catalog, candidates, preferredTopic) {
  if (!catalog?.topics) return null;
  const topics = preferredTopic
    ? [
        ...catalog.topics.filter(t => t.id === preferredTopic),
        ...catalog.topics.filter(t => t.id !== preferredTopic),
      ]
    : catalog.topics;

  for (const cand of candidates) {
    const alias = UID_ALIASES[cand];
    if (alias) return alias;
    for (const topic of topics) {
      for (const entry of topic.entries || []) {
        const entryKeys = new Set([
          String(entry.id || '').toLowerCase(),
          String(entry.sourceUid || '').toLowerCase(),
          ...(entry.cardIds || []).map(c => String(c).toLowerCase()),
          ...(entry.cardIds || []).map(c => String(c).toLowerCase().replace(/-/g, '.')),
          ...(entry.variants || []).map(v => String(v.uid || '').toLowerCase()),
        ]);
        if (entryKeys.has(cand)) {
          return { topic: topic.id, entry: entry.id };
        }
      }
    }
  }
  return null;
}

export function buildSutraReaderUrl({ topic = '', entry = '', lang = 'zh-Hant', embedded = true, mode = 'ref', source = '' } = {}) {
  const url = new URL(SUTRA_BASE_URL);
  if (topic) url.searchParams.set('topic', topic);
  if (entry) url.searchParams.set('entry', entry);
  if (lang) url.searchParams.set('lang', lang);
  if (embedded) url.searchParams.set('embedded', '1');
  if (embedded && mode) url.searchParams.set('mode', mode);
  if (embedded && source) url.searchParams.set('source', source);
  return url.href;
}

export function resolveInAppSutraUrlSync({ rawHref = '', bookId = '', topic = '', entry = '', lang = 'zh-Hant', mode = 'ref', source = '' } = {}) {
  if (topic) return buildSutraReaderUrl({ topic, entry, lang, mode, source });
  const candidates = extractCandidateUids(rawHref);
  for (const cand of candidates) {
    if (UID_ALIASES[cand]) {
      const a = UID_ALIASES[cand];
      return buildSutraReaderUrl({ topic: a.topic, entry: a.entry, lang, mode, source });
    }
  }
  const hit = findEntryInCatalog(cachedIndex, candidates, bookId);
  if (hit) return buildSutraReaderUrl({ topic: hit.topic, entry: hit.entry, lang, mode, source });
  if (candidates.includes('t251')) {
    const tTopic = ['four-truths', 'five-aggregates', 'six-senses'].includes(bookId) ? bookId : 'four-truths';
    return buildSutraReaderUrl({ topic: tTopic, entry: 't251', lang, mode, source });
  }
  return buildSutraReaderUrl({ topic: bookId || '', entry: '', lang, mode, source });
}

export async function resolveInAppSutraUrl(options = {}) {
  if (!cachedIndex && !options.topic) {
    await loadSutraIndex();
  }
  return resolveInAppSutraUrlSync(options);
}

let overlayRoot = null;
let overlayFrame = null;
let restoreFocusEl = null;
let activeOnClose = null;
let listenersBound = false;

export function isInAppSutraReaderOpen() {
  return Boolean(overlayRoot && !overlayRoot.hidden);
}

function ensureOverlayStyle() {
  if (document.getElementById('ag-sutra-overlay-style')) return;
  const style = document.createElement('style');
  style.id = 'ag-sutra-overlay-style';
  style.textContent = `
    .ag-sutra-overlay {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: #14171c;
      display: flex;
    }
    .ag-sutra-overlay[hidden] { display: none; }
    .ag-sutra-overlay__frame {
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
      background: #14171c;
    }
  `;
  document.head.append(style);
}

export function closeInAppSutraReader() {
  if (!overlayRoot || overlayRoot.hidden) return;
  overlayRoot.hidden = true;
  // Remove the iframe element instead of mutating .src to 'about:blank' so we never
  // push an extra entry onto the browser's joint session history stack.
  if (overlayFrame) {
    overlayFrame.remove();
    overlayFrame = null;
  }
  if (restoreFocusEl && typeof restoreFocusEl.focus === 'function') {
    try { restoreFocusEl.focus({ preventScroll: true }); } catch {}
  }
  restoreFocusEl = null;
  const cb = activeOnClose;
  activeOnClose = null;
  try { cb?.(); } catch {}
}

function bindOverlayListeners() {
  if (listenersBound) return;
  listenersBound = true;
  window.addEventListener('message', event => {
    if (event.origin !== location.origin) return;
    if (event.data?.type === 'sutra-reader:close') {
      closeInAppSutraReader();
    }
  });
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && overlayRoot && !overlayRoot.hidden) {
      event.preventDefault();
      event.stopPropagation();
      closeInAppSutraReader();
    }
  }, true);
}

export async function openInAppSutraReader(options = {}) {
  ensureOverlayStyle();
  bindOverlayListeners();
  const url = await resolveInAppSutraUrl(options);
  restoreFocusEl = document.activeElement;
  activeOnClose = typeof options.onClose === 'function' ? options.onClose : null;
  if (!overlayRoot) {
    overlayRoot = document.createElement('div');
    overlayRoot.className = 'ag-sutra-overlay';
    overlayRoot.setAttribute('role', 'dialog');
    overlayRoot.setAttribute('aria-modal', 'true');
    overlayRoot.setAttribute('aria-label', '經文全文閱讀');
    document.body.append(overlayRoot);
  }
  if (overlayFrame) {
    overlayFrame.remove();
    overlayFrame = null;
  }
  // Mount a fresh iframe with src already set so initial load never appends a joint history step.
  const frame = document.createElement('iframe');
  frame.className = 'ag-sutra-overlay__frame';
  frame.title = 'SutraZen Scripture Reader';
  frame.addEventListener('load', () => {
    try {
      if (frame.contentDocument) installNoZoomGuard(frame.contentDocument);
    } catch {}
  });
  frame.src = url;
  overlayFrame = frame;
  overlayRoot.append(frame);
  overlayRoot.hidden = false;
  return url;
}
