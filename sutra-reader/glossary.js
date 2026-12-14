// Compact client-side English-Chinese & Pāli glossary lookup for SutraZen e-reader.
// Uses zero DOM wrapping in Chinese bilingual mode (caretPositionFromPoint / caretRangeFromPoint)
// and lightweight dotted cues strictly on curated Pāli terms in English/Japanese modes.

const WORD_CHAR_RE = /[A-Za-zāīūṁṃṅñṭḍṇḷĀĪŪṀṂṄÑṬḌṆḶ'’-]/;
const CLEAN_EDGE_RE = /^['’\-]+|['’\-]+$/g;
const STRIP_PUNCT_RE = /[^A-Za-zāīūṁṃṅñṭḍṇḷĀĪŪṀṂṄÑṬḌṆḶ'’-]/g;

let glossaryData = null;
let glossaryPromise = null;
let enPaliRegex = null;
let enPaliMap = null;
let jaTermRegex = null;

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildMatchers(data) {
  enPaliMap = new Map();
  const enTokens = new Set();
  for (const [key, entry] of Object.entries(data.entries || {})) {
    if (entry.p === 1) {
      enPaliMap.set(key, key);
      enTokens.add(key);
    }
  }
  for (const [form, target] of Object.entries(data.forms || {})) {
    if (data.entries?.[target]?.p === 1) {
      enPaliMap.set(form, target);
      enTokens.add(form);
    }
  }
  const sortedEn = [...enTokens].sort((a, b) => b.length - a.length);
  if (sortedEn.length) {
    // Match exact whole words (including Pāli diacritics and optional possessive 's / ’s)
    const body = sortedEn.map(escapeRegex).join('|');
    enPaliRegex = new RegExp(`(?<![A-Za-zāīūṁṃṅñṭḍṇḷĀĪŪṀṂṄÑṬḌṆḶ])(${body})(?:['’]s)?(?![A-Za-zāīūṁṃṅñṭḍṇḷĀĪŪṀṂṄÑṬḌṆḶ])`, 'gi');
  }
  const jaKeys = Object.keys(data.jaTerms || {}).sort((a, b) => b.length - a.length);
  if (jaKeys.length) {
    jaTermRegex = new RegExp(`(${jaKeys.map(escapeRegex).join('|')})`, 'g');
  }
}

export function preloadGlossary(release) {
  if (glossaryPromise) return glossaryPromise;
  const url = new URL('./data/glossary.json', import.meta.url);
  if (release) url.searchParams.set('v', release);
  glossaryPromise = fetch(url)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(data => {
      if (!data || typeof data.entries !== 'object') throw new Error('Invalid glossary');
      glossaryData = data;
      buildMatchers(data);
      return data;
    })
    .catch(() => null);
  return glossaryPromise;
}

export function isGlossaryReady() {
  return Boolean(glossaryData);
}

export function resolveHeadword(raw) {
  if (!glossaryData || typeof raw !== 'string') return null;
  const { entries, forms } = glossaryData;
  const w = raw.replace(/’/g, "'").replace(CLEAN_EDGE_RE, '').toLowerCase();
  if (!w) return null;
  if (entries[w]) return w;
  if (forms?.[w] && entries[forms[w]]) return forms[w];
  if (w.endsWith("'s") || w.endsWith("'")) {
    const base = w.endsWith("'s") ? w.slice(0, -2) : w.slice(0, -1);
    const hit = resolveHeadword(base);
    if (hit) return hit;
  }
  const candidates = [];
  if (w.endsWith('ies') && w.length > 4) candidates.push(w.slice(0, -3) + 'y');
  if (w.endsWith('ves') && w.length > 4) candidates.push(w.slice(0, -3) + 'f', w.slice(0, -3) + 'fe');
  if (w.endsWith('es') && w.length > 3) candidates.push(w.slice(0, -2), w.slice(0, -1));
  if (w.endsWith('s') && w.length > 2 && !w.endsWith('ss')) candidates.push(w.slice(0, -1));
  if (w.endsWith('ied') && w.length > 4) candidates.push(w.slice(0, -3) + 'y');
  if (w.endsWith('ed') && w.length > 3) {
    candidates.push(w.slice(0, -2), w.slice(0, -1));
    if (w.length > 4 && w[w.length - 3] === w[w.length - 4]) candidates.push(w.slice(0, -3));
  }
  if (w.endsWith('ing') && w.length > 4) {
    candidates.push(w.slice(0, -3), w.slice(0, -3) + 'e');
    if (w.length > 5 && w[w.length - 4] === w[w.length - 5]) candidates.push(w.slice(0, -4));
  }
  if (w.endsWith('ier') && w.length > 4) candidates.push(w.slice(0, -3) + 'y');
  if (w.endsWith('iest') && w.length > 5) candidates.push(w.slice(0, -4) + 'y');
  if (w.endsWith('er') && w.length > 3) candidates.push(w.slice(0, -2), w.slice(0, -1));
  if (w.endsWith('est') && w.length > 4) candidates.push(w.slice(0, -3), w.slice(0, -2));
  if (w.endsWith('ly') && w.length > 4) {
    candidates.push(w.slice(0, -2), w.slice(0, -2) + 'e');
    if (w.endsWith('ily')) candidates.push(w.slice(0, -3) + 'y');
  }
  for (const c of candidates) {
    if (entries[c]) return c;
    if (forms?.[c] && entries[forms[c]]) return forms[c];
  }
  return null;
}

export function lookupWord(rawWord, explicitKey = null) {
  if (!glossaryData) return null;
  if (explicitKey && glossaryData.entries[explicitKey]) {
    return { surface: rawWord || explicitKey, headword: explicitKey, entry: glossaryData.entries[explicitKey] };
  }
  const clean = (rawWord || '').replace(STRIP_PUNCT_RE, '').replace(CLEAN_EDGE_RE, '');
  if (!clean) return null;
  const head = resolveHeadword(clean);
  if (head) {
    return { surface: clean, headword: head, entry: glossaryData.entries[head] };
  }
  // Hyphenated compound fallback (e.g. well-tamed -> combine both sub-parts)
  if (clean.includes('-')) {
    const parts = clean.split('-').filter(Boolean);
    const resolved = parts.map(p => resolveHeadword(p)).filter(Boolean);
    if (resolved.length) {
      const combinedT = resolved.map(k => `${k}: ${glossaryData.entries[k].t?.[0] || ''}`).join(' ／ ');
      const combinedS = resolved.map(k => `${k}: ${glossaryData.entries[k].s?.[0] || ''}`).join(' ／ ');
      const dhammaT = resolved.map(k => glossaryData.entries[k].t?.[1]).filter(Boolean).join(' ');
      const dhammaS = resolved.map(k => glossaryData.entries[k].s?.[1]).filter(Boolean).join(' ');
      return {
        surface: clean,
        headword: clean.toLowerCase(),
        entry: {
          t: dhammaT ? [combinedT, dhammaT] : [combinedT],
          s: dhammaS ? [combinedS, dhammaS] : [combinedS],
        },
      };
    }
  }
  return null;
}

// Extract the exact English word at viewport coordinates (clientX, clientY) inside a .text-en paragraph
// without wrapping words in <span> tags.
export function extractWordAtPoint(clientX, clientY, paragraphEl) {
  if (!paragraphEl) return null;
  let node = null;
  let offset = 0;
  if (typeof document.caretPositionFromPoint === 'function') {
    const pos = document.caretPositionFromPoint(clientX, clientY);
    if (pos) {
      node = pos.offsetNode;
      offset = pos.offset;
    }
  } else if (typeof document.caretRangeFromPoint === 'function') {
    const range = document.caretRangeFromPoint(clientX, clientY);
    if (range) {
      node = range.startContainer;
      offset = range.startOffset;
    }
  }
  if (!node || node.nodeType !== Node.TEXT_NODE || !paragraphEl.contains(node)) return null;
  const text = node.textContent || '';
  if (!text.length) return null;

  let idx = Math.min(Math.max(0, offset), text.length - 1);
  if (!WORD_CHAR_RE.test(text[idx])) {
    if (idx > 0 && WORD_CHAR_RE.test(text[idx - 1])) idx -= 1;
    else return null;
  }
  let start = idx;
  let end = idx + 1;
  while (start > 0 && WORD_CHAR_RE.test(text[start - 1])) start -= 1;
  while (end < text.length && WORD_CHAR_RE.test(text[end])) end += 1;

  // Trim edge hyphens/apostrophes
  while (start < end && /['’\-]/.test(text[start])) start += 1;
  while (end > start && /['’\-]/.test(text[end - 1])) end -= 1;
  if (end <= start) return null;

  // For hyphenated words, check if the whole compound is in the glossary; if not, narrow to the exact sub-word tapped
  let raw = text.slice(start, end);
  if (raw.includes('-') && !resolveHeadword(raw)) {
    let subStart = idx;
    let subEnd = idx + 1;
    while (subStart > start && text[subStart - 1] !== '-') subStart -= 1;
    while (subEnd < end && text[subEnd] !== '-') subEnd += 1;
    if (subEnd > subStart && text[idx] !== '-') {
      const sub = text.slice(subStart, subEnd);
      if (resolveHeadword(sub)) {
        start = subStart;
        end = subEnd;
        raw = sub;
      }
    }
  }

  const range = document.createRange();
  range.setStart(node, start);
  range.setEnd(node, end);
  const rects = [...range.getClientRects()];
  if (!rects.length) return null;
  // Require the tap to actually land on (or within 8px of) the word box so taps on blank right-margin space stay normal
  const hitRect = rects.find(r =>
    clientX >= r.left - 8 && clientX <= r.right + 8 &&
    clientY >= r.top - 8 && clientY <= r.bottom + 8
  );
  if (!hitRect) return null;
  return { word: raw, range, rect: hitRect };
}

// Non-destructive inline cue for curated Pāli terms ONLY in English ('en') or Japanese ('ja') reading modes.
// Preserves exact original text characters and skips <ruby>/<rt>/<rp> internals.
export function decoratePaliTerms(container, language) {
  if (!glossaryData || !container) return 0;
  const isEn = language === 'en';
  const isJa = language === 'ja';
  if (!isEn && !isJa) return 0;
  const regex = isEn ? enPaliRegex : jaTermRegex;
  if (!regex) return 0;

  let count = 0;
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest('ruby,rt,rp,button,a,.pali-term')) return NodeFilter.FILTER_REJECT;
      return node.textContent ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const textNodes = [];
  let cur;
  while ((cur = walker.nextNode())) textNodes.push(cur);

  for (const textNode of textNodes) {
    const str = textNode.textContent;
    regex.lastIndex = 0;
    if (!regex.test(str)) continue;
    regex.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let last = 0;
    let m;
    while ((m = regex.exec(str))) {
      const full = m[0];
      const core = m[1];
      const key = isEn ? enPaliMap.get(core.toLowerCase()) : glossaryData.jaTerms?.[core];
      if (!key) continue;
      if (m.index > last) frag.append(document.createTextNode(str.slice(last, m.index)));
      const span = document.createElement('span');
      span.className = 'pali-term';
      span.dataset.term = key;
      span.setAttribute('role', 'button');
      span.tabIndex = 0;
      span.textContent = full;
      frag.append(span);
      count += 1;
      last = m.index + full.length;
    }
    if (last < str.length) frag.append(document.createTextNode(str.slice(last)));
    textNode.parentNode.replaceChild(frag, textNode);
  }
  return count;
}

export function createGlossaryPopover({ root, scrollHost, getLang, translate }) {
  const card = document.createElement('aside');
  card.id = 'glossary-popover';
  card.className = 'glossary-popover';
  card.setAttribute('role', 'dialog');
  card.setAttribute('aria-live', 'polite');
  card.hidden = true;
  root.append(card);

  let activeSpan = null;
  let openState = false;

  function clearHighlight() {
    if (activeSpan) {
      activeSpan.classList.remove('is-active');
      activeSpan = null;
    }
    try {
      if (globalThis.CSS?.highlights) CSS.highlights.delete('sutra-lookup');
    } catch {}
  }

  function close() {
    if (!openState && card.hidden) return false;
    openState = false;
    card.hidden = true;
    card.replaceChildren();
    clearHighlight();
    return true;
  }

  function positionCard(anchorRect) {
    const pad = 12;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    card.style.left = '0px';
    card.style.top = '0px';
    card.hidden = false;
    const box = card.getBoundingClientRect();
    let left = anchorRect.left + anchorRect.width / 2 - box.width / 2;
    left = Math.max(pad, Math.min(vw - box.width - pad, left));

    const spaceBelow = vh - anchorRect.bottom - pad;
    const spaceAbove = anchorRect.top - pad;
    let top;
    let placement = 'below';
    if (spaceBelow >= box.height + 10 || spaceBelow >= spaceAbove) {
      top = Math.min(vh - box.height - pad, anchorRect.bottom + 10);
      placement = 'below';
    } else {
      top = Math.max(pad, anchorRect.top - box.height - 10);
      placement = 'above';
    }
    card.dataset.placement = placement;
    card.style.left = `${Math.round(left)}px`;
    card.style.top = `${Math.round(top)}px`;
  }

  function show({ surface, headword, entry, rect, range = null, spanEl = null }) {
    if (!entry) return false;
    const lang = getLang();
    let pair = null;
    if (lang === 'en') pair = entry.e || entry.t;
    else if (lang === 'ja') pair = entry.j || entry.t;
    else if (lang === 'zh-Hans') pair = entry.s || entry.t;
    else pair = entry.t || entry.s;
    if (!pair || !pair[0]) return false;

    clearHighlight();
    if (spanEl) {
      activeSpan = spanEl;
      activeSpan.classList.add('is-active');
    } else if (range && globalThis.CSS?.highlights && typeof globalThis.Highlight === 'function') {
      try {
        CSS.highlights.set('sutra-lookup', new Highlight(range));
      } catch {}
    }

    card.replaceChildren();
    const header = document.createElement('div');
    header.className = 'glossary-popover__head';
    const titleWrap = document.createElement('div');
    titleWrap.className = 'glossary-popover__word-wrap';
    const wordEl = document.createElement('strong');
    wordEl.className = 'glossary-popover__word';
    wordEl.textContent = surface || headword;
    titleWrap.append(wordEl);

    const normSurface = (surface || '').replace(/’/g, "'").toLowerCase();
    if (headword && normSurface && normSurface !== headword && !(lang === 'ja' && /[ァ-ヶ]/.test(surface))) {
      const lemmaEl = document.createElement('span');
      lemmaEl.className = 'glossary-popover__lemma';
      lemmaEl.textContent = `→ ${headword}`;
      titleWrap.append(lemmaEl);
    }

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'glossary-popover__close';
    closeBtn.setAttribute('aria-label', translate('close'));
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', e => { e.stopPropagation(); close(); });
    header.append(titleWrap, closeBtn);
    card.append(header);

    const generalRow = document.createElement('div');
    generalRow.className = 'glossary-popover__section';
    const genLabel = document.createElement('span');
    genLabel.className = 'glossary-popover__label';
    genLabel.textContent = translate('glossaryGeneral');
    const genBody = document.createElement('p');
    genBody.className = 'glossary-popover__text';
    genBody.textContent = pair[0];
    generalRow.append(genLabel, genBody);
    card.append(generalRow);

    if (pair[1]) {
      const dhammaRow = document.createElement('div');
      dhammaRow.className = 'glossary-popover__section glossary-popover__section--dhamma';
      const dhLabel = document.createElement('span');
      dhLabel.className = 'glossary-popover__label';
      dhLabel.textContent = translate('glossaryDhamma');
      const dhBody = document.createElement('p');
      dhBody.className = 'glossary-popover__text';
      dhBody.textContent = pair[1];
      dhammaRow.append(dhLabel, dhBody);
      card.append(dhammaRow);
    }

    openState = true;
    card.setAttribute('aria-label', `${surface || headword} ${translate('glossaryTitle')}`);
    positionCard(rect);
    return true;
  }

  // Close cleanly on significant scroll or viewport resize
  let scrollAnchorTop = 0;
  scrollHost?.addEventListener('scroll', () => {
    if (!openState) { scrollAnchorTop = scrollHost.scrollTop; return; }
    if (Math.abs(scrollHost.scrollTop - scrollAnchorTop) > 28) close();
  }, { passive: true });
  window.addEventListener('resize', () => { if (openState) close(); });

  return {
    element: card,
    isOpen: () => openState,
    show(payload) {
      scrollAnchorTop = scrollHost?.scrollTop || 0;
      return show(payload);
    },
    close,
  };
}
