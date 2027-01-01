// In-app embedded SutraZen Scripture Reader (sutra-reader) overlay & deep-link resolver.
// Ensures all "Read Full Scripture / Source" actions inside game_antigravity open
// directly inside the in-app sutra-reader instead of launching external tabs.

import { installNoZoomGuard } from './no-zoom.js?v=four-jhanas-polish-20261230-2';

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
  'ea12.1': { topic: 'mindfulness', entry: 'mn10' },
  'sn45.8': { topic: 'eightfold-path', entry: 'sn45.21' },
  'sn45.2': { topic: 'eightfold-path', entry: 'sn45.21' },
  'sn45.4': { topic: 'eightfold-path', entry: 'sn45.21' },
  'sn45.55': { topic: 'eightfold-path', entry: 'sn45.1' },
  'sn45.76': { topic: 'eightfold-path', entry: 'sn45.34' },
  'sn45.83': { topic: 'eightfold-path', entry: 'sn45.34' },
  'an10.1': { topic: 'eightfold-path', entry: 'an11.1' },
  'an10.111': { topic: 'eightfold-path', entry: 'an10.176' },
  'sn49.1': { topic: 'right-effort', entry: 'sn49.1-12' },
  'sn49.23': { topic: 'right-effort', entry: 'sn49.23-34' },
  'sn49.23-24': { topic: 'right-effort', entry: 'sn49.23-34' },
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
  'bhavanakrama': { topic: 'anapana', entry: 'bhavanakrama' },
  'anban': { topic: 'anapana', entry: 'anban' },
  'an5.193': { topic: 'four-fruits-ten-fetters', entry: 'sn46.55' },
  'sn38.1': { topic: 'four-fruits-ten-fetters', entry: 'sn38.16' },
});

// Book-scoped guide quote anchors (#Q01..#Q41, #dn2-*) verified against each book's
// authored book-data.js and sutra-reader/data/index.json.
const BOOK_QUOTE_ANCHORS = Object.freeze({
  mindfulness: Object.freeze({
    q01: 'sn47.4',
    q02: 'mn10', q03: 'mn10', q05: 'mn10', q06: 'mn10', q07: 'mn10', q08: 'mn10',
    q09: 'mn10', q10: 'mn10', q11: 'mn10', q12: 'mn10', q13: 'mn10', q14: 'mn10',
    q04: 'an4.49',
    q15: 'sn12.61',
    q16: 'sn22.90',
    q17: 'mn19', q18: 'mn19',
  }),
  'right-effort': Object.freeze({
    q01: 'sn49.1-12', q03: 'sn49.1-12', q05: 'sn49.1-12', q07: 'sn49.1-12', q09: 'sn49.1-12', q11: 'sn49.1-12',
    q02: 'sn49.23-34',
    q04: 'an4.14', q06: 'an4.14', q08: 'an4.14', q10: 'an4.14',
    q12: 'an10.53',
    q13: 'an6.55',
  }),
  anapana: Object.freeze({
    q01: 'sa802',
    q02: 'an5.98', q03: 'an5.98', q04: 'an5.98', q05: 'an5.98',
    q06: 'mn118', q07: 'mn118', q08: 'mn118', q09: 'mn118', q10: 'mn118', q11: 'mn118',
    q12: 'mn118', q13: 'mn118', q14: 'mn118', q15: 'mn118', q16: 'mn118', q17: 'mn118',
    q18: 'mn118', q19: 'mn118', q20: 'mn118', q21: 'mn118', q22: 'mn118', q23: 'mn118',
    q24: 'mn118', q25: 'mn118', q26: 'mn118', sa803: 'mn118',
    q27: 'sa464',
    q28: 'an4.170', q29: 'an4.170', q30: 'an4.170', q31: 'an4.170',
    q32: 'bhavanakrama', q33: 'bhavanakrama', q34: 'bhavanakrama', q35: 'bhavanakrama',
    q36: 'bhavanakrama', q37: 'bhavanakrama', q38: 'bhavanakrama',
    q39: 'anban', q40: 'anban', q41: 'anban',
  }),
  iddhipada: Object.freeze({
    q01: 'sn51.22',
    q02: 'sn51.13', q03: 'sn51.13', q04: 'sn51.13', q05: 'sn51.13', q06: 'sn51.13',
    q07: 'sn51.20', q08: 'sn51.20',
    q09: 'sn51.11',
    q10: 'sn51.15', q11: 'sn51.15',
  }),
  'four-jhanas': Object.freeze({
    'dn2-precept': 'dn2',
    'dn2-senses': 'dn2',
    'dn2-awareness': 'dn2',
    'dn2-contentment': 'dn2',
    'dn2-hindrances': 'dn2',
    q01: 'sn36.31', q03: 'sn36.31', q05: 'sn36.31', q07: 'sn36.31',
    q02: 'dn2', q04: 'dn2', q06: 'dn2', q08: 'dn2',
  }),
  'five-roots-powers': Object.freeze({
    q01: 'sn48.43',
    q02: 'sn48.8', q03: 'sn48.8', q05: 'sn48.8', q07: 'sn48.8', q09: 'sn48.8', q11: 'sn48.8',
    q04: 'sn48.10', q06: 'sn48.10', q08: 'sn48.10', q10: 'sn48.10', q12: 'sn48.10',
    q13: 'an5.15',
    q14: 'sn48.52',
  }),
  'seven-factors': Object.freeze({
    q01: 'sn46.52', q02: 'sn46.52', q04: 'sn46.52', q05: 'sn46.52', q06: 'sn46.52',
    q08: 'sn46.52', q09: 'sn46.52', q10: 'sn46.52', q12: 'sn46.52',
    q03: 'sn46.51', q07: 'sn46.51',
    q11: 'sn54.13',
    q13: 'sn46.53', q14: 'sn46.53', q15: 'sn46.53',
    q16: 'mn10',
  }),
});

// 莊春江（agama.buddhason.org）SN 頁碼為全相應部連續流水號，非章節號。
const BUDDHASON_SN_MAP = Object.freeze({
  sn1552: { topic: 'iddhipada', entry: 'sn51.11' },
  sn1554: { topic: 'iddhipada', entry: 'sn51.13' },
  sn1561: { topic: 'iddhipada', entry: 'sn51.20' },
  sn1563: { topic: 'iddhipada', entry: 'sn51.22' },
});

const KNOWN_BOOK_TOPICS = new Set([
  'four-truths', 'five-aggregates', 'six-senses', 'twelve-links', 'eightfold-path',
  'four-purities-six-recollections', 'mindfulness', 'right-effort', 'anapana',
  'iddhipada', 'four-jhanas', 'five-roots-powers', 'seven-factors', 'four-fruits-ten-fetters',
]);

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

function inferTopicFromHref(rawHref) {
  if (!rawHref || typeof rawHref !== 'string') return '';
  try {
    const u = new URL(rawHref, location.href);
    const parts = u.pathname.split('/').filter(Boolean);
    for (const part of parts) {
      if (KNOWN_BOOK_TOPICS.has(part)) return part;
    }
  } catch {}
  return '';
}

function resolveDirectBookAnchor(rawHref, bookId) {
  if (!rawHref || typeof rawHref !== 'string') return null;
  const hashMatch = rawHref.match(/#([a-z0-9._-]+)$/i);
  if (!hashMatch) return null;
  const h = hashMatch[1].toLowerCase();
  if (h === 'sources') return null;
  const topic = inferTopicFromHref(rawHref) || bookId || '';
  const entry = topic ? BOOK_QUOTE_ANCHORS[topic]?.[h] : null;
  if (entry) return { topic, entry };
  return null;
}

function extractCandidateUidsFromHref(rawHref) {
  if (!rawHref || typeof rawHref !== 'string') return [];
  const out = [];
  const push = val => {
    const clean = String(val || '').trim().toLowerCase().replace(/[–—]/g, '-').replace(/_/g, '.');
    if (clean && !out.includes(clean)) out.push(clean);
  };
  // SuttaCentral URL: https://suttacentral.net/sn56.11/en/sujato
  const scMatch = rawHref.match(/suttacentral\.net\/([a-z]+\d+(?:\.\d+)?(?:-\d+)?)/i);
  if (scMatch) push(scMatch[1]);
  // CBETA Heart Sutra: T0251 or T08n0251 (do NOT match generic SAT homepage)
  if (/\/t0*251\b/i.test(rawHref) || /t08n0251/i.test(rawHref)) {
    push('t251');
  }
  // Specific SAT2018 SA554 witness (four-purities-six-recollections)
  if (/T0099_\.02\.0145a24/i.test(rawHref)) {
    push('sa554');
  }
  // CBETA Bhāvanākrama & Anban Shouyi PDF (anapana)
  if (/B10n0067/i.test(rawHref)) push('bhavanakrama');
  if (/212202\.pdf/i.test(rawHref)) push('anban');
  // Buddhaspace SA URL: buddhaspace.org/agama/sub/379.html
  const bsMatch = rawHref.match(/buddhaspace\.org\/agama\/sub\/(\d+)\.html/i);
  if (bsMatch) push('sa' + bsMatch[1]);
  // agama.buddhason.org/SA/SA0262.htm
  const agMatch = rawHref.match(/buddhason\.org\/(SA|MA|EA|DA)\/\1(\d+)\.htm/i);
  if (agMatch) push(agMatch[1].toLowerCase() + String(Number(agMatch[2])));
  // agama.buddhason.org/SN/SN1563.htm (running serial number)
  const snSerial = rawHref.match(/buddhason\.org\/SN\/(SN\d+)\.htm/i);
  if (snSerial) {
    const mapped = BUDDHASON_SN_MAP[snSerial[1].toLowerCase()];
    if (mapped) push(mapped.entry);
  }
  // Guide anchor: ../index.html#sa379 or #ea25-1 or #sn48.43 or #dn2-precept
  const hashMatch = rawHref.match(/#([a-z0-9._-]+)$/i);
  if (hashMatch && hashMatch[1].toLowerCase() !== 'sources') {
    const h = hashMatch[1].toLowerCase();
    push(h);
    push(h.replace(/-/g, '.'));
    push(h.replace(/-/g, ''));
    const prefixUid = h.match(/^((?:sn|mn|an|dn|sa|ma|ea|da|ud)\d+(?:\.\d+)?)-[a-z]/i);
    if (prefixUid) push(prefixUid[1]);
  }
  return out;
}

function extractCandidateUidsFromText(text) {
  if (!text || typeof text !== 'string') return [];
  const out = [];
  const push = val => {
    const clean = String(val || '').trim().toLowerCase().replace(/[–—]/g, '-').replace(/_/g, '.');
    if (clean && !out.includes(clean)) out.push(clean);
  };
  // Explicit Latin/ASCII sutta codes: SN51.22, SN 49.23–24, SA 803, MN 118, AN 4.49, DN 2, UD 1.10
  for (const m of text.matchAll(/\b(SN|MN|AN|DN|SA|MA|EA|DA|UD)\s*(\d+(?:\.\d+)?(?:[-–—]\d+)?)\b/gi)) {
    push(m[1] + m[2]);
  }
  // Chinese / Japanese numbered scripture citations (allow closing 《》『』」 before 第N)
  for (const m of text.matchAll(/(?:雜|杂|雑)阿含(?:經|经|経)?[》』」\s]*(?:第\s*)?(\d+)/g)) push('sa' + m[1]);
  for (const m of text.matchAll(/Sa[mṃ]yukta\s+[AĀaā]gama\s*(?:No\.?\s*)?(\d+)/gi)) push('sa' + m[1]);
  for (const m of text.matchAll(/中阿含(?:經|经|経)?[》』」\s]*(?:第\s*)?(\d+)/g)) push('ma' + m[1]);
  for (const m of text.matchAll(/(?:長|长)阿含(?:經|经|経)?[》』」\s]*(?:第\s*)?(\d+)/g)) push('da' + m[1]);
  for (const m of text.matchAll(/(?:增壹|增一|増一)阿含(?:經|经|経)?[》』」\s]*(?:第\s*)?(\d+)\s*品\s*(?:第\s*)?(\d+)/g)) push(`ea${m[1]}.${m[2]}`);
  for (const m of text.matchAll(/(?:增壹|增一|増一)阿含(?:經|经|経)?[》』」\s]*(?:第\s*)?(\d+\.\d+)/g)) push('ea' + m[1]);
  for (const m of text.matchAll(/(?:相應部|相应部|相応部)[》』」\s]*(?:第\s*)?(\d+\.\d+(?:[-–—]\d+)?)/g)) push('sn' + m[1]);
  for (const m of text.matchAll(/中部[》』」\s]*(?:第\s*)?(\d+)/g)) push('mn' + m[1]);
  for (const m of text.matchAll(/(?:長部|长部)[》』」\s]*(?:第\s*)?(\d+)/g)) push('dn' + m[1]);
  for (const m of text.matchAll(/(?:增支部|増支部)[》』」\s]*(?:第\s*)?(\d+)\s*[集.]\s*(\d+)/g)) push(`an${m[1]}.${m[2]}`);
  for (const m of text.matchAll(/(?:自說經|自说经)[》』」\s]*(?:第\s*)?(\d+\.\d+)/g)) push('ud' + m[1]);

  // Named classical texts & unnumbered citations (繁/簡/英/日)
  if (/沙[門门]果[經经経]|Sāmaññaphala/i.test(text)) push('dn2');
  if (/因品念[處处][經经経]/.test(text)) push('ma98');
  if (/因品念[經经経]/.test(text)) push('ma102');
  if (/[壹一]入道品第十二/.test(text)) push('ea12.1');
  if (/[穢秽]品住法[經经経]/.test(text)) push('ma95');
  if (/修次[中下][編编]|Bhāvanākrama|Bhavanakrama|修習次第|B10n0067|菩提道次第[廣広][論論]/i.test(text)) push('bhavanakrama');
  if (/安般守意[經经経]|Anban\s*Shouyi|金[剛刚]寺本/i.test(text)) push('anban');
  if (/俱舍[論论]|品[類类]足[論论]|Abhidharmakośa/i.test(text)) push('t1558+t1542');
  if (/[鐵铁]球[經经]/.test(text)) push('sn51.22');
  if (/欲定[經经]|意欲定[經经]/.test(text)) push('sn51.13');
  if (/解析[經经]/.test(text)) push('sn51.20');
  if (/以前[經经]/.test(text)) push('sn51.11');
  if (/娑[雞鸡]多[經经]/.test(text)) push('sn48.43');
  if (/念住[經经]/.test(text)) push('mn10');
  if (/[顛颠]倒[經经]/.test(text)) push('an4.49');
  if (/象[跡迹]喻[經经]/.test(text)) push('ma30');
  if (/[轉转]輪王[經经]/.test(text)) push('sn55.1');
  if (/[傷伤]歌[邏逻][經经]/.test(text)) push('sn46.55');
  if (/迦旃延氏[經经]/.test(text)) push('sn12.15');
  if (/伽[藍蓝][經经]/.test(text)) push('ma16');
  if (/巴希[亞亚][經经]/.test(text)) push('ud1.10');
  if (/心[經经]|Heart\s+Sutra|般若心[経經]|\bT0*251\b/i.test(text)) push('t251');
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

export function buildSutraReaderUrl({ topic = '', entry = '', text = '', lang = 'zh-Hant', embedded = true, mode = 'ref', source = '' } = {}) {
  const url = new URL(SUTRA_BASE_URL);
  if (topic) url.searchParams.set('topic', topic);
  if (entry) url.searchParams.set('entry', entry);
  if (text) url.searchParams.set('text', text);
  if (lang) url.searchParams.set('lang', lang);
  if (embedded) url.searchParams.set('embedded', '1');
  if (embedded && mode) url.searchParams.set('mode', mode);
  if (embedded && source) url.searchParams.set('source', source);
  return url.href;
}

function parseDirectSutraReaderHref(rawHref) {
  if (!rawHref || typeof rawHref !== 'string') return null;
  try {
    const base = new URL(SUTRA_BASE_URL);
    const parsed = new URL(rawHref, location.href);
    if (parsed.origin !== base.origin) return null;
    if (parsed.pathname !== base.pathname && parsed.pathname !== new URL('index.html', base).pathname) return null;
    const topic = parsed.searchParams.get('topic') || '';
    const entry = parsed.searchParams.get('entry') || '';
    const text = parsed.searchParams.get('text') || '';
    if (topic || entry || text) return { topic, entry, text };
  } catch {}
  return null;
}

export function resolveInAppSutraUrlSync({
  rawHref = '',
  sourceText = '',
  previewText = '',
  bookId = '',
  topic = '',
  entry = '',
  text = '',
  lang = 'zh-Hant',
  mode = 'ref',
  source = '',
} = {}) {
  if (topic) return buildSutraReaderUrl({ topic, entry, text, lang, mode, source });

  const directSutra = parseDirectSutraReaderHref(rawHref);
  if (directSutra) {
    return buildSutraReaderUrl({
      topic: directSutra.topic,
      entry: directSutra.entry,
      text: text || directSutra.text,
      lang,
      mode,
      source,
    });
  }

  const preferredTopic = inferTopicFromHref(rawHref) || bookId || '';

  // 1. Direct book-scoped guide anchor map (#Q01..#Q41, #dn2-*) — works synchronously even before index.json loads
  const directAnchor = resolveDirectBookAnchor(rawHref, bookId);
  if (directAnchor) {
    return buildSutraReaderUrl({ topic: directAnchor.topic, entry: directAnchor.entry, text, lang, mode, source });
  }

  // 2. Direct buddhason SN serial-number map (e.g. SN1563 -> sn51.22)
  if (rawHref && typeof rawHref === 'string') {
    const snSerial = rawHref.match(/buddhason\.org\/SN\/(SN\d+)\.htm/i);
    if (snSerial) {
      const mapped = BUDDHASON_SN_MAP[snSerial[1].toLowerCase()];
      if (mapped) {
        return buildSutraReaderUrl({ topic: mapped.topic, entry: mapped.entry, lang, mode, source });
      }
    }
  }

  // 3. Gather candidate UIDs in precision order: URL -> clicked source heading -> preview text
  const candidates = [];
  const merge = list => {
    for (const c of list) {
      if (c && !candidates.includes(c)) candidates.push(c);
    }
  };
  merge(extractCandidateUidsFromHref(rawHref));
  merge(extractCandidateUidsFromText(sourceText));
  merge(extractCandidateUidsFromText(previewText));

  // Prefer exact matches in the loaded catalog (prioritizing preferredTopic) before global aliases
  const hit = findEntryInCatalog(cachedIndex, candidates, preferredTopic);
  if (hit) return buildSutraReaderUrl({ topic: hit.topic, entry: hit.entry, text, lang, mode, source });

  for (const cand of candidates) {
    if (UID_ALIASES[cand]) {
      const a = UID_ALIASES[cand];
      return buildSutraReaderUrl({ topic: a.topic, entry: a.entry, text, lang, mode, source });
    }
  }
  if (candidates.includes('t251')) {
    const tTopic = ['four-truths', 'five-aggregates', 'six-senses'].includes(bookId) ? bookId : 'four-truths';
    return buildSutraReaderUrl({ topic: tTopic, entry: 't251', text, lang, mode, source });
  }
  return buildSutraReaderUrl({ topic: preferredTopic, entry: '', text, lang, mode, source });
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
  }
  overlayRoot.removeAttribute('inert');
  overlayRoot.removeAttribute('aria-hidden');
  overlayRoot.style.visibility = '';
  document.body.append(overlayRoot);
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
