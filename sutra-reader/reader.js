import { getLanguage, setLanguage, onLanguageChange, localized, t } from './i18n.js?v=sutra-reader-20270102-3';
import { getState, setPrefs, getPosition, getResume, savePosition } from './state.js?v=sutra-reader-20270102-3';
import { preloadGlossary, lookupWord, extractWordAtPoint, decoratePaliTerms, createGlossaryPopover } from './glossary.js?v=sutra-reader-20270102-3';

const RELEASE = 'sutra-reader-20270102-3';
const SHELF_TONES = ['sz-gold', 'sz-blue', 'sz-blue', 'sz-ochre', 'sz-blue', 'sz-plum', 'sz-rust', 'sz-ochre', 'sz-rust', 'sz-blue', 'sz-plum', 'sz-sage', 'sz-blue', 'sz-rust'];
function topicCoverUrl(topic) {
  return new URL(`./covers/${topic.id}.webp?v=${RELEASE}`, location.href).href;
}
function attachTopicCoverImg(parent, topic) {
  const image = el('img');
  image.src = topicCoverUrl(topic);
  image.width = 320;
  image.height = 432;
  image.alt = '';
  image.decoding = 'async';
  if (topic.image) {
    image.addEventListener('error', () => {
      if (image.dataset.fallback) return;
      image.dataset.fallback = '1';
      image.src = new URL(topic.image, new URL('./data/index.json', location.href)).href;
    }, { once: true });
  }
  parent.append(image);
}
const $ = id => document.getElementById(id);
const app = $('reader-app'), scroll = $('reading-scroll'), content = $('content');
const appearanceDialog = $('appearance-dialog'), tocDialog = $('toc-dialog');
const popover = createGlossaryPopover({ root: app, scrollHost: scroll, getLang: () => readingLanguage(), translate: t });
let catalog = null, current = null, prefs = getState().prefs, renderToken = 0;
let lastAnchor = null, scrollTimer = 0, restoring = false, openingControl = null;
const textCache = new Map();
const routeParams = ['topic', 'entry', 'text', 'body'];
const isEmbedded = () => window.parent !== window && new URLSearchParams(location.search).get('embedded') === '1';
const isRefMode = () => isEmbedded() && new URLSearchParams(location.search).get('mode') === 'ref';
const startsFromTop = () => new URLSearchParams(location.search).get('mode') === 'ref';
const refSource = () => new URLSearchParams(location.search).get('source') || '';
const refReturnLabel = () => {
  const src = refSource();
  if (src === 'book') return t('backBook');
  if (src === 'city') return t('backCity');
  return t('back');
};
let initialRefRoute = null;
function syncEmbeddedInsets() {
  if (!isEmbedded()) return;
  try {
    if (window.parent.location.origin !== location.origin) return;
    const parentStyle = window.parent.getComputedStyle(window.parent.document.documentElement);
    for (const edge of ['top', 'right', 'bottom', 'left']) {
      const val = parseFloat(parentStyle.getPropertyValue('--ag-host-env-' + edge)) || 0;
      document.documentElement.style.setProperty('--ag-parent-safe-' + edge, val + 'px');
    }
  } catch {}
}
syncEmbeddedInsets();
window.addEventListener('resize', syncEmbeddedInsets);
window.addEventListener('orientationchange', () => { syncEmbeddedInsets(); setTimeout(syncEmbeddedInsets, 180); });
window.visualViewport?.addEventListener('resize', syncEmbeddedInsets);
document.addEventListener('visibilitychange', () => { if (!document.hidden) syncEmbeddedInsets(); });
const icon = name => {
  const paths = { arrow: 'm9 5 7 7-7 7', book: 'M12 6c-3-3-7-3-10-2v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2Zm0 0v15', back: 'm14 5-7 7 7 7', external: 'M14 3h7v7M10 14 21 3M21 14v7H3V3h7' };
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(svg.namespaceURI, 'path'); path.setAttribute('d', paths[name] || paths.arrow); svg.append(path); return svg;
};
function el(tag, className, text) { const node = document.createElement(tag); if (className) node.className = className; if (text !== undefined) node.textContent = text; return node; }
function button(label, className, action) { const node = el('button', className, label); node.type = 'button'; node.addEventListener('click', action); return node; }
function readRoute() { const query = new URLSearchParams(location.search); return Object.fromEntries(routeParams.map(key => [key, query.get(key)])); }
function routeUrl(route) {
  const url = new URL(location.href); for (const key of routeParams) { if (route[key]) url.searchParams.set(key, route[key]); else url.searchParams.delete(key); }
  url.searchParams.delete('p'); url.searchParams.delete('fraction'); return url;
}
function navigate(route, options = {}) {
  persistPosition(); closePanels();
  // Embedded iframes share the browser's joint session history with the parent game window;
  // always replaceState when embedded so switching versions/sutras never corrupts parent back navigation.
  const useReplace = Boolean(options.replace) || isEmbedded();
  history[useReplace ? 'replaceState' : 'pushState']({ sutraReader: true }, '', routeUrl(route));
  renderRoute(route, options);
}
function textTitle(value) { return localized(value) || ''; }
function currentTitle() { return current?.text ? localized(current.text.title, readingLanguage()) || localized(current.variant.title, readingLanguage()) : t('reader'); }
function resumeRoute(position) {
  const route = { topic: position.topicId, entry: position.entryId, text: position.textId };
  const entry = catalog.topics.find(topic => topic.id === route.topic)?.entries.find(item => item.id === route.entry);
  const variant = entry?.variants.find(item => item.textId === route.text);
  if (getLanguage() === 'ja' && variant && !hasLanguage(variant, 'ja') && hasLanguage(variant, 'en')) route.body = 'en';
  return route;
}
function hasLanguage(variant, lang) {
  const languages = variant.languages || [];
  if (lang === 'zh-Hant' || lang === 'zh-Hans') return variant.kind !== 'japanese' && (languages.length ? languages.some(value => value === 'zh' || value.startsWith('zh-')) : true);
  return languages.includes(lang) || (lang === 'ja' && variant.kind === 'japanese');
}
function availableVariants(entry, body = null) {
  const language = body === 'en' ? 'en' : getLanguage();
  return (entry.variants || []).filter(variant => hasLanguage(variant, language));
}
function variantLabel(variant, variants = []) {
  const key = variant.kind === 'agama' ? 'agama' : variant.kind === 'japanese' ? 'jaText' : getLanguage() === 'en' ? 'englishText' : 'bilingual';
  return t(key) + (variants.filter(item => item.kind === variant.kind).length > 1 ? ` · ${variant.number || variant.uid || variant.textId}` : '');
}
function pickVariant(entry, route) {
  const variants = availableVariants(entry, route.body);
  return variants.find(variant => variant.textId === route.text || variant.id === route.text) || variants.find(variant => variant.kind === 'agama') || variants[0] || null;
}
function resolve(route) {
  const topic = catalog?.topics.find(item => item.id === route.topic);
  const entry = topic?.entries.find(item => item.id === route.entry);
  return { topic, entry, variant: entry ? pickVariant(entry, route) : null };
}
function applyPrefs() {
  document.documentElement.dataset.theme = prefs.theme;
  document.documentElement.style.setProperty('--body-size', `${prefs.font}px`);
  document.querySelector('meta[name="theme-color"]').content = { white: '#ffffff', warm: '#f6f1e7', night: '#1e1813' }[prefs.theme];
  app.classList.toggle('font-xl', prefs.font === 28);
  app.classList.toggle('ruby-hidden', !prefs.ruby);
  app.classList.toggle('lookup-disabled', !prefs.wordLookup);
}
function syncRefChrome() {
  const backBtn = $('back-button');
  const tocBtn = $('toc-button');
  const route = readRoute();
  const ref = isRefMode();
  const directReturn = ref && (Boolean(initialRefRoute?.entry) || !route.entry);
  if (tocBtn) tocBtn.hidden = ref;
  if (!backBtn) return;
  if (directReturn) {
    const label = refReturnLabel();
    backBtn.className = 'ref-return-button';
    backBtn.setAttribute('aria-label', label);
    backBtn.replaceChildren(icon('back'), el('span', '', label));
  } else {
    backBtn.className = 'icon-button';
    backBtn.setAttribute('aria-label', t('back'));
    backBtn.replaceChildren(icon('back'));
  }
}
function applyLabels() {
  const language = getLanguage(); document.documentElement.lang = language;
  document.title = `${currentTitle()} · SutraZen`;
  syncRefChrome();
  $('toc-button').setAttribute('aria-label', t('toc'));
  $('appearance-button').setAttribute('aria-label', t('appearance')); scroll.setAttribute('aria-label', t('reader'));
  for (const [id, key] of [['previous-button', 'previous'], ['next-button', 'next']]) $(id).setAttribute('aria-label', t(key));
  $('previous-label').textContent = t('previous'); $('next-label').textContent = t('next');
}
function resetView(reading = false) {
  popover.close();
  current = null; lastAnchor = null; content.replaceChildren(); app.classList.remove('chrome-hidden', 'ja-paired', 'is-library');
  $('topbar').inert = false; $('bottombar').inert = false;
  app.classList.toggle('is-reading', reading); $('bottombar').hidden = !reading;
  $('bar-title').textContent = t('reader'); scroll.scrollTop = 0; applyLabels();
}
function returnCover() {
  persistPosition(); popover.close();
  if (isEmbedded()) {
    window.parent.postMessage({ type: 'sutra-reader:close' }, location.origin); return;
  }
  const requested = new URLSearchParams(location.search).get('return');
  const target = requested === 'ag' ? '/game_antigravity/?screen=title' : '/game/?readerReturn=1';
  location.href = new URL(target, location.origin).href;
}
function libraryTools(parent) {
  const tools = el('div', 'library-tools');
  const cover = button('', 'text-link', returnCover); cover.append(icon('back'), document.createTextNode(t('cover')));
  const language = el('select', 'language-select'); language.setAttribute('aria-label', t('language'));
  for (const [value, label] of [['zh-Hant', '繁體中文'], ['zh-Hans', '简体中文'], ['en', 'English'], ['ja', '日本語']]) { const option = el('option', '', label); option.value = value; language.append(option); }
  language.value = getLanguage(); language.addEventListener('change', () => {
    persistPosition(); const url = new URL(location.href); url.searchParams.set('lang', language.value); history.replaceState(history.state, '', url); setLanguage(language.value);
  });
  tools.append(cover, language); parent.append(tools);
}
function renderLibrary(message) {
  resetView();
  app.classList.add('is-library');
  const heading = el('section', 'library-heading library-heading--shelf');
  const headingCopy = el('div', 'library-heading-copy');
  headingCopy.append(el('h1', '', t('reader')), el('p', '', t('subtitle')));
  heading.append(headingCopy);
  libraryTools(heading);
  content.append(heading);
  if (message) content.append(el('p', 'setting-note', message));
  const resume = getResume();
  if (resume) {
    const found = resolve(resumeRoute(resume));
    if (found.entry) {
      const card = button('', 'resume-card', () => navigate(resumeRoute(resume), { resume: true }));
      const copy = el('span', 'resume-copy'); copy.append(el('span', 'resume-label', t('resume')), el('span', 'resume-name', textTitle(found.entry.title)));
      card.append(icon('book'), copy, icon('arrow')); content.append(card);
    }
  }
  const shelf = el('section', 'sutra-shelf');
  const shelfHead = el('div', 'sutra-shelf-head');
  shelfHead.append(el('p', 'sutra-shelf-kicker', t('shelfKicker')), el('h2', '', t('topics')), el('p', 'sutra-shelf-lead', t('shelfLead')));
  shelf.append(shelfHead);
  const list = el('ol', 'sutra-books');
  catalog.topics.forEach((topic, i) => {
    const item = el('li');
    const tone = SHELF_TONES[i % SHELF_TONES.length];
    const book = button('', `sutra-book ${tone}`, () => navigate({ topic: topic.id }));
    const cover = el('span', 'sutra-cover');
    attachTopicCoverImg(cover, topic);
    const num = el('span', 'sutra-book-number');
    num.setAttribute('aria-hidden', 'true');
    num.append(document.createTextNode(String(i + 1).padStart(2, '0') + ' '), el('span', '', '/'), document.createTextNode(' ' + String(catalog.topics.length).padStart(2, '0')));
    cover.append(num, el('span', 'sutra-book-title', textTitle(topic.title)));
    const count = topic.entries.filter(entry => !entry.extension).length;
    const meta = el('span', 'sutra-book-meta', `${t('entries', { count })} →`);
    book.append(cover, meta);
    item.append(book);
    list.append(item);
  });
  shelf.append(list);
  content.append(shelf);
}
function renderTopic(topic) {
  resetView(); current = { topic }; $('bar-title').textContent = textTitle(topic.title);
  const topicIndex = catalog.topics.findIndex(item => item.id === topic.id);
  const tone = SHELF_TONES[(topicIndex >= 0 ? topicIndex : 0) % SHELF_TONES.length];
  const heading = el('section', 'library-heading topic-hero');
  const coverWrap = el('div', `topic-hero-cover ${tone}`);
  attachTopicCoverImg(coverWrap, topic);
  const num = el('span', 'sutra-book-number');
  num.setAttribute('aria-hidden', 'true');
  num.textContent = `${String(Math.max(1, topicIndex + 1)).padStart(2, '0')} / ${String(catalog.topics.length).padStart(2, '0')}`;
  coverWrap.append(num);
  heading.append(coverWrap);
  const headingCopy = el('div', 'topic-hero-copy');
  headingCopy.append(el('p', 'eyebrow', t('chooseText')), el('h1', '', textTitle(topic.title)));
  if (topic.guideUrl) { const link = sourceLink({ label: t('topicGuide'), url: topic.guideUrl }); link.className = 'text-link'; headingCopy.append(link); }
  heading.append(headingCopy);
  content.append(heading);
  for (const extension of [false, true]) {
    const entries = topic.entries.filter(entry => !!entry.extension === extension); if (!entries.length) continue;
    if (extension) content.append(el('h2', 'section-heading', t('extended')));
    const list = el('ul', 'entry-list');
    entries.forEach(entry => {
      const item = el('li', 'entry-item'); const action = button('', 'entry-button', () => navigate({ topic: topic.id, entry: entry.id }));
      action.append(el('span', 'entry-number', entry.number || entry.sourceUid || ''), el('span', 'entry-title', textTitle(entry.title)));
      const tags = el('span', 'entry-tags'), variants = availableVariants(entry);
      if (getLanguage() === 'ja' && !variants.length && entry.variants?.length) tags.append(el('span', 'tag', t('preparing')));
      else if (!variants.length) tags.append(el('span', 'tag', t('sourceOnly')));
      const labels = new Set(); variants.forEach(variant => { const label = variantLabel(variant, variants); if (!labels.has(label)) { labels.add(label); tags.append(el('span', 'tag', label)); } });
      if (variants.some(variant => variant.availability === 'excerpt')) tags.append(el('span', 'tag', t('excerpt')));
      action.append(tags); item.append(action); list.append(item);
    }); content.append(list);
  }
  applyLabels();
}
async function fetchJson(url, options) { const response = await fetch(url, options); if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.json(); }
function announceTextReady(text, sourceCatalog) {
  const path = sourceCatalog.texts?.[text.id]?.path; if (!path) return;
  const url = new URL(path, location.origin); url.searchParams.set('v', sourceCatalog.version);
  window.dispatchEvent(new CustomEvent('sutra-reader:text-ready', { detail: { url: url.href, version: sourceCatalog.version, textId: text.id } }));
}
async function loadText(variant, sourceCatalog, token) {
  const manifest = sourceCatalog.texts?.[variant.textId];
  if (!manifest?.path || !manifest.sha256) throw new Error('Missing text manifest');
  const cacheKey = `${sourceCatalog.version}:${variant.textId}:${manifest.sha256}`;
  if (textCache.has(cacheKey)) { const text = textCache.get(cacheKey); announceTextReady(text, sourceCatalog); return text; }
  const url = new URL(manifest.path, location.origin);
  if (url.origin !== location.origin || !url.pathname.startsWith('/sutra-reader/data/texts/')) throw new Error('Invalid corpus path');
  url.searchParams.set('v', sourceCatalog.version);
  const response = await fetch(url); if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const bytes = await response.arrayBuffer();
  if (globalThis.crypto?.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    const actual = [...new Uint8Array(digest)].map(value => value.toString(16).padStart(2, '0')).join('');
    if (actual !== manifest.sha256) throw new Error('Text checksum mismatch');
  }
  const text = JSON.parse(new TextDecoder().decode(bytes));
  if (text.id !== variant.textId || text.contentVersion !== sourceCatalog.version) throw new Error('Text version mismatch');
  if (sourceCatalog !== catalog || token !== renderToken) throw new Error('Reading request superseded');
  textCache.set(cacheKey, text); announceTextReady(text, sourceCatalog); return text;
}
async function refreshCatalogAndRender(route = readRoute(), options = {}, fresh = true) {
  persistPosition(); closePanels();
  const token = ++renderToken;
  resetView(Boolean(route.entry)); content.append(el('p', 'initial-loading', t('loading')));
  try {
    const next = await fetchJson(new URL('./data/index.json', location.href), fresh ? { cache: 'no-store' } : undefined);
    if (token !== renderToken) return;
    if (!Array.isArray(next?.topics) || !next.topics.length || typeof next.version !== 'string' || !next.version || !next.texts || typeof next.texts !== 'object') throw new Error('Invalid catalog');
    if (catalog?.version !== next.version) textCache.clear();
    catalog = next;
    await renderRoute(route, options);
  } catch (error) {
    if (token === renderToken) renderError(() => refreshCatalogAndRender(route, options), true, resolve(route));
  }
}
async function renderRoute(route = readRoute(), options = {}) {
  const token = ++renderToken; if (!catalog) return;
  const sourceCatalog = catalog;
  const { topic, entry, variant } = resolve(route);
  if (!topic) { renderLibrary(route.topic ? t('unknownRoute') : null); return; }
  if (!entry) { renderTopic(topic); return; }
  if (!variant) { renderUnavailable(topic, entry, route); return; }
  resetView(true); content.append(el('p', 'initial-loading', t('loading'))); $('bar-title').textContent = textTitle(variant.title) || textTitle(entry.title);
  try {
    const text = await loadText(variant, sourceCatalog, token); if (token !== renderToken) return;
    const readable = (text.paragraphs || []).some(paragraph => paragraphLanguage(paragraph, route, variant));
    if (!readable) { renderUnavailable(topic, entry, route); return; }
    current = { topic, entry, variant, text, route }; renderArticle();
    const explicit = new URLSearchParams(location.search);
    const saved = startsFromTop() ? null : getPosition(text.id);
    const anchor = options.anchor || (explicit.get('p') ? { paragraphId: explicit.get('p'), fraction: Number(explicit.get('fraction')) || 0 } : saved);
    if (anchor) await restoreAnchor(anchor); else scroll.scrollTop = 0;
    lastAnchor = captureAnchor(); persistPosition(); updateProgress();
    if (!options.silent) scroll.focus({ preventScroll: true });
  } catch (error) { if (token === renderToken) renderError(() => refreshCatalogAndRender({ ...route, text: variant.textId }, options), false, { topic, entry }); }
}
function readingLanguage(route = current?.route) { return ['en', 'zh-Hant'].includes(route?.body) ? route.body : getLanguage(); }
function paragraphLanguage(paragraph, route, variant) {
  const language = readingLanguage(route);
  if (language === 'en') return typeof paragraph.en === 'string' && paragraph.en.trim();
  if (language === 'ja') return typeof paragraph.ja === 'string' && paragraph.ja.trim();
  return (typeof paragraph.zhHant === 'string' && paragraph.zhHant.trim()) || (typeof paragraph.zhHans === 'string' && paragraph.zhHans.trim()) || (variant.kind !== 'agama' && typeof paragraph.en === 'string' && paragraph.en.trim());
}
function sourceLink(source) {
  const url = typeof source === 'string' ? source : source.url;
  const label = typeof source === 'string' ? source : source.role === 'original' ? t('original') : source.role === 'annotation' ? t('annotation') : source.label || source.title || source.provider || url;
  const link = el('a', '', textTitle(label));
  try { const destination = new URL(url, location.href); if (['https:', 'http:'].includes(destination.protocol)) { link.href = destination.href; link.target = '_blank'; link.rel = 'noopener noreferrer'; } } catch {}
  return link;
}
function addSources(parent, text, entry, open = false) {
  const details = el('details', 'source-details'); details.open = open; details.append(el('summary', '', t('sourceInfo')));
  const body = el('div'); const sources = text?.sources?.length ? text.sources : entry.sources || [];
  for (const source of sources) {
    const p = el('p');
    const language = { en: 'english', zh: 'chinese', 'zh-Hant': 'chinese', 'zh-Hans': 'chinese', ja: 'japanese', jpn: 'japanese' }[source.language];
    if (language) p.append(document.createTextNode(`${t(language)} · `));
    p.append(sourceLink(source));
    if (source.translator) p.append(document.createTextNode(` · ${t('translator')}: ${textTitle(source.translator)}`));
    if (source.license) {
      p.append(document.createTextNode(` · ${t('license')}: `));
      if (source.licenseUrl) p.append(sourceLink({ label: source.license, url: source.licenseUrl })); else p.append(document.createTextNode(textTitle(source.license)));
    }
    body.append(p);
  }
  for (const [key, value] of [[t('translator'), text?.authors], [t('license'), text?.licenses]]) {
    if (!value) continue;
    const values = Array.isArray(value) ? value : [value];
    const strings = values.map(item => typeof item === 'string' ? item : item.name || item.label || item.author || item.title || '').filter(Boolean);
    if (strings.length) body.append(el('p', '', `${key}: ${strings.join(' · ')}`));
  }
  if (text?.abbreviationExpansion?.expanded && text.abbreviationExpansion.notice) {
    body.append(el('p', 'expansion-notice', textTitle(text.abbreviationExpansion.notice)));
  }
  const originalMetadata = [...new Set((text?.provenance?.sourceExcerpts || []).flatMap(item => item.sourceMetadata || []).filter(item => typeof item === 'string' && item.trim()))];
  for (const metadata of originalMetadata) body.append(el('p', '', metadata));
  for (const footer of text?.paratext?.footer || []) if (typeof footer === 'string') body.append(el('p', '', footer));
  if (current?.variant?.relation) body.append(el('p', '', `${t('relation')}: ${t(current.variant.relation)}`));
  if (getLanguage() === 'zh-Hans' && current?.route?.body !== 'zh-Hant' && (text?.paragraphs || []).some(paragraph => paragraph.zhHans)) {
    body.append(el('p', '', textTitle(text.conversion?.notice) || t('converted')));
    body.append(button(t('originalGlyphs'), 'secondary-button', () => navigate({ topic: current.topic.id, entry: current.entry.id, text: text.id, body: 'zh-Hant' }, { anchor: captureAnchor() })));
  }
  details.append(body); parent.append(details);
}
function addRuby(node, paragraph) {
  // Ruby markup is generated only from the corpus's reviewed term/readings list.
  const text = paragraph.ja || '';
  if (typeof paragraph.jaRuby === 'string') {
    const template = document.createElement('template'); template.innerHTML = paragraph.jaRuby;
    const onlyRuby = [...template.content.querySelectorAll('*')].every(item => ['RUBY', 'RT', 'RP'].includes(item.tagName) && !item.attributes.length);
    const original = template.content.cloneNode(true); original.querySelectorAll('rt,rp').forEach(item => item.remove());
    if (onlyRuby && original.textContent === text) { node.append(template.content); return; }
  }
  const terms = paragraph.ruby || paragraph.jaRuby || [];
  if (!Array.isArray(terms) || !terms.length) { node.textContent = text; return; }
  let cursor = 0;
  const matches = [];
  for (const item of terms) {
    const term = item.term || item.text, reading = item.reading || item.rt;
    if (!term || !reading || item.verified === false) continue;
    let index = text.indexOf(term);
    while (index !== -1) { matches.push({ index, term, reading }); index = text.indexOf(term, index + term.length); }
  }
  matches.sort((a, b) => a.index - b.index || b.term.length - a.term.length);
  for (const match of matches) {
    if (match.index < cursor) continue;
    node.append(document.createTextNode(text.slice(cursor, match.index)));
    const ruby = el('ruby', '', match.term); ruby.append(el('rt', '', match.reading)); node.append(ruby); cursor = match.index + match.term.length;
  }
  node.append(document.createTextNode(text.slice(cursor)));
}
function activeExcerptSpans(text, topicId, field) {
  const allSpans = (text?.paragraphs || []).flatMap(p => p.excerptSpans?.[field] || []);
  if (!allSpans.length) return () => [];
  const hasTopicMatch = Boolean(topicId) && allSpans.some(sp => Array.isArray(sp.topics) && sp.topics.includes(topicId));
  return paragraph => {
    const raw = paragraph?.excerptSpans?.[field];
    if (!Array.isArray(raw) || !raw.length) return [];
    return hasTopicMatch ? raw.filter(sp => !sp.topics?.length || sp.topics.includes(topicId)) : raw;
  };
}
function appendWithExpanded(parent, slice, styleExpanded) {
  if (!styleExpanded || !slice.includes('〔')) {
    parent.append(document.createTextNode(slice));
    return;
  }
  const re = /〔[^〕]+〕/g;
  let last = 0, m;
  while ((m = re.exec(slice))) {
    if (m.index > last) parent.append(document.createTextNode(slice.slice(last, m.index)));
    parent.append(el('span', 'abbr-expanded', m[0]));
    last = m.index + m[0].length;
  }
  if (last < slice.length) parent.append(document.createTextNode(slice.slice(last)));
}
function appendHighlightedText(node, text, spans, styleExpanded = false) {
  if (!Array.isArray(spans) || !spans.length) { appendWithExpanded(node, text, styleExpanded); return; }
  let cursor = 0;
  for (const sp of spans) {
    const start = Math.max(cursor, Math.min(text.length, Number(sp.start) || 0));
    const end = Math.max(start, Math.min(text.length, Number(sp.end) || 0));
    if (end <= start) continue;
    if (start > cursor) appendWithExpanded(node, text.slice(cursor, start), styleExpanded);
    const mark = el('mark', 'game-excerpt');
    appendWithExpanded(mark, text.slice(start, end), styleExpanded);
    node.append(mark);
    cursor = end;
  }
  if (cursor < text.length) appendWithExpanded(node, text.slice(cursor), styleExpanded);
}
function wrapJaExcerptSpans(container, spans) {
  if (!Array.isArray(spans) || !spans.length) return;
  const children = [...container.childNodes];
  const frag = document.createDocumentFragment();
  let offset = 0;
  let spanIdx = 0;
  let activeMark = null;
  const flushMark = () => { if (activeMark) { frag.append(activeMark); activeMark = null; } };
  const pushMarked = node => { if (!activeMark) activeMark = el('mark', 'game-excerpt'); activeMark.append(node); };
  const baseLen = node => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent.length;
    if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'RUBY') {
      let len = 0;
      for (const ch of node.childNodes) {
        if (ch.nodeType === Node.TEXT_NODE) len += ch.textContent.length;
        else if (ch.nodeType === Node.ELEMENT_NODE && ch.tagName !== 'RT' && ch.tagName !== 'RP') len += ch.textContent.length;
      }
      return len;
    }
    return 0;
  };
  for (const child of children) {
    const len = baseLen(child);
    if (!len) { flushMark(); frag.append(child); continue; }
    const end = offset + len;
    while (spanIdx < spans.length && spans[spanIdx].end <= offset) spanIdx++;
    if (child.nodeType === Node.TEXT_NODE) {
      const str = child.textContent;
      let pos = 0;
      while (pos < len) {
        while (spanIdx < spans.length && spans[spanIdx].end <= offset + pos) spanIdx++;
        const sp = spans[spanIdx];
        if (!sp || sp.start >= end) {
          flushMark();
          frag.append(document.createTextNode(str.slice(pos)));
          break;
        }
        if (sp.start > offset + pos) {
          const cut = Math.min(len, sp.start - offset);
          flushMark();
          frag.append(document.createTextNode(str.slice(pos, cut)));
          pos = cut;
          continue;
        }
        const cut = Math.min(len, sp.end - offset);
        pushMarked(document.createTextNode(str.slice(pos, cut)));
        pos = cut;
        if (offset + pos >= sp.end) flushMark();
      }
    } else {
      // Keep <ruby> atomic so furigana stays aligned over kanji while underlining base text
      const sp = spans[spanIdx];
      const covered = Boolean(sp && sp.start < end && sp.end > offset);
      if (covered) {
        pushMarked(child);
        if (end >= sp.end) flushMark();
      } else {
        flushMark();
        frag.append(child);
      }
    }
    offset = end;
  }
  flushMark();
  container.replaceChildren(frag);
}
function renderParagraphs(parent) {
  const { text, variant, route, topic } = current;
  const language = readingLanguage(route);
  const jaPaired = language === 'ja' && prefs.showJaEn && isJaAligned(text);
  app.classList.toggle('ja-paired', jaPaired);
  const zhField = language === 'zh-Hans' ? 'zhHans' : 'zhHant';
  const spansFor = activeExcerptSpans(text, topic?.id, zhField);
  const enSpansFor = activeExcerptSpans(text, topic?.id, 'en');
  const jaSpansFor = activeExcerptSpans(text, topic?.id, 'ja');
  let previousGroup = null;
  let paliCount = 0;
  let hasEnLines = false;
  let hasVisibleHighlights = false;
  const separatedExcerpts = text.availability === 'excerpt' && new Set(text.paragraphs.map(item => item.excerptGroup).filter(Boolean)).size > 1;
  text.paragraphs.forEach(paragraph => {
    if (!paragraphLanguage(paragraph, route, variant)) return;
    const unit = el('section', 'scripture-unit'); unit.dataset.paragraphId = paragraph.id; unit.id = `p-${paragraph.id}`;
    if (paragraph.paratext || paragraph.kind === 'paratext' || paragraph.kind === 'colophon') unit.classList.add('paratext');
    if (separatedExcerpts && paragraph.excerptGroup && paragraph.excerptGroup !== previousGroup) {
      const [topicId, cardId] = paragraph.excerptGroup.split('#'); const origin = catalog.topics.find(item => item.id === topicId);
      const label = el('span', 'unit-provenance'); label.append(document.createTextNode(`${t('excerpt')} · `), sourceLink({ label: origin ? textTitle(origin.title) : t('source'), url: `/${topicId}/index.html#${cardId}` })); unit.append(label); previousGroup = paragraph.excerptGroup;
    }
    const provenance = paragraph.sourceLabel || paragraph.supplementLabel || (paragraph.enSourceUid && paragraph.enSourceUid !== text.uid ? `${t('supplements')} · ${paragraph.enSourceUid.toUpperCase().replace(/^(DN|MN|SN|AN)(?=\d)/, '$1 ')}` : paragraph.sourceNote);
    if (provenance) unit.append(el('span', 'unit-provenance', textTitle(provenance)));
    if (language === 'en') {
      if (paragraph.en?.trim()) {
        const p = el('p', 'text-en'); p.lang = 'en';
        const enSpans = enSpansFor(paragraph);
        if (enSpans.length) hasVisibleHighlights = true;
        appendHighlightedText(p, paragraph.en, enSpans);
        paliCount += decoratePaliTerms(p, 'en');
        unit.append(p);
      }
    } else if (language === 'ja') {
      const ja = el('p', 'text-ja'); ja.lang = 'ja'; addRuby(ja, paragraph);
      const jaSpans = jaSpansFor(paragraph);
      if (jaSpans.length) hasVisibleHighlights = true;
      wrapJaExcerptSpans(ja, jaSpans);
      paliCount += decoratePaliTerms(ja, 'ja');
      unit.append(ja);
      if (jaPaired && paragraph.en?.trim() && paragraph.englishAligned !== false) {
        const en = el('p', 'text-en'); en.lang = 'en';
        const enSpans = enSpansFor(paragraph);
        if (enSpans.length) hasVisibleHighlights = true;
        appendHighlightedText(en, paragraph.en, enSpans);
        paliCount += decoratePaliTerms(en, 'en');
        unit.append(en); unit.classList.add('is-ja-paired');
      }
    } else {
      const zh = language === 'zh-Hans' ? paragraph.zhHans || paragraph.zhHant : paragraph.zhHant || paragraph.zhHans;
      if (zh?.trim() && (variant.kind === 'agama' || prefs.showZh)) {
        const p = el('p', 'text-zh'); p.lang = language;
        const fieldMatchesText = (zhField === 'zhHans' && paragraph.zhHans) || (zhField === 'zhHant' && paragraph.zhHant);
        const zhSpans = fieldMatchesText ? spansFor(paragraph) : [];
        if (zhSpans.length) hasVisibleHighlights = true;
        appendHighlightedText(p, zh, zhSpans, Boolean(paragraph.expandedFrom));
        unit.append(p);
      }
      if (variant.kind !== 'agama' && prefs.showEn && paragraph.en?.trim()) {
        const p = el('p', 'text-en'); p.lang = 'en';
        const enSpans = enSpansFor(paragraph);
        if (enSpans.length) hasVisibleHighlights = true;
        appendHighlightedText(p, paragraph.en, enSpans);
        hasEnLines = true;
        unit.append(p);
      }
    }
    // Single-sided source omissions retain the stable paragraph even when that side is hidden.
    if (!unit.querySelector('p')) { unit.classList.add('omitted-unit'); unit.hidden = true; }
    parent.append(unit);
  });
  return { paliCount, hasEnLines, hasVisibleHighlights };
}
function isJaAligned(text) { return (text.japanese?.alignedEnglish === true || text.alignedEnglish === true || text.englishAligned === true) && text.paragraphs.some(paragraph => paragraph.ja?.trim() && paragraph.en?.trim()); }
function renderArticle() {
  popover.close();
  content.replaceChildren(); app.classList.add('is-reading'); $('bottombar').hidden = false;
  const { topic, entry, variant, text, route } = current;
  const heading = el('header', 'article-heading');
  heading.append(el('p', 'article-kicker', `${textTitle(topic.title)} / ${variant.number || text.number || variant.uid || ''}`));
  const variants = availableVariants(entry, route.body);
  if (variants.length > 1) {
    const tabs = el('nav', 'version-tabs'); tabs.setAttribute('aria-label', t('textVersions'));
    variants.forEach(item => { const tab = button(variantLabel(item, variants), 'version-tab', () => navigate({ topic: topic.id, entry: entry.id, text: item.textId, body: route.body })); tab.setAttribute('aria-pressed', String(item.textId === text.id)); tabs.append(tab); }); heading.append(tabs);
  }
  heading.append(el('h1', '', currentTitle()));
  const deck = [];
  if (variant.relation && variant.kind !== 'agama') deck.push(t(variant.relation));
  if (variant.number || text.number) deck.push(variant.number || text.number);
  deck.push(t(variant.availability === 'excerpt' ? 'excerpt' : 'full'));
  if (route.body === 'en' && getLanguage() !== 'en') deck.push(t('englishText'));
  heading.append(el('p', 'article-deck', deck.join(' · ')));
  const language = readingLanguage(route);
  if (getLanguage() === 'ja' && variant.kind === 'japanese' && entry.originalJapanesePending?.length) heading.append(el('p', 'article-deck', t('originalJapanesePending')));
  const scripture = el('article', 'scripture'); scripture.setAttribute('aria-label', currentTitle());
  const { paliCount, hasEnLines, hasVisibleHighlights } = renderParagraphs(scripture);
  if (hasVisibleHighlights) {
    const legend = el('p', 'article-legend');
    legend.append(el('mark', 'game-excerpt', t('excerptLegendMark')), document.createTextNode(t('excerptLegendTail')));
    heading.append(legend);
  }
  if (prefs.wordLookup) {
    if ((language === 'zh-Hant' || language === 'zh-Hans') && hasEnLines) {
      heading.append(el('p', 'article-legend article-legend--lookup', t('lookupLegendZh')));
    } else if ((language === 'en' || language === 'ja') && paliCount > 0) {
      const lookupLegend = el('p', 'article-legend article-legend--lookup');
      lookupLegend.append(el('span', 'pali-term-sample', t('lookupLegendPaliMark')), document.createTextNode(t('lookupLegendPaliTail')));
      heading.append(lookupLegend);
    }
  }
  addSources(heading, text, entry); content.append(heading);
  content.append(scripture, el('p', 'article-end', t('end')));
  const endLinks = el('div', 'library-tools');
  if (isRefMode()) {
    if (!initialRefRoute?.entry && current?.topic) {
      endLinks.append(button(textTitle(current.topic.title), 'text-link', () => navigate({ topic: current.topic.id })));
    }
    const retBtn = button('', 'text-link', returnCover);
    retBtn.append(icon('back'), document.createTextNode(refReturnLabel()));
    endLinks.append(retBtn);
  } else {
    endLinks.append(button(t('toc'), 'text-link', openToc), button(t('cover'), 'text-link', returnCover));
  }
  content.append(endLinks);
  $('bar-title').textContent = currentTitle(); applyLabels(); updateProgress();
}
function renderUnavailable(topic, entry, route) {
  resetView(); current = { topic, entry, route }; $('bar-title').textContent = textTitle(entry.title);
  const heading = el('header', 'article-heading'); heading.append(el('p', 'article-kicker', textTitle(topic.title)), el('h1', '', textTitle(entry.title))); content.append(heading);
  const panel = el('section', 'missing-panel');
  const missing = getLanguage() === 'ja' && entry.variants?.length;
  panel.append(el('h2', '', t(missing ? 'preparing' : 'sourceOnly')), el('p', '', t(missing ? 'missingLanguage' : 'empty', { language: t(getLanguage() === 'ja' ? 'japanese' : 'english') })));
  const english = (entry.variants || []).find(variant => hasLanguage(variant, 'en'));
  if (english && getLanguage() !== 'en') panel.append(button(t('readEnglish'), 'primary-button', () => navigate({ topic: topic.id, entry: entry.id, text: english.textId, body: 'en' })));
  if (isRefMode() && initialRefRoute?.entry) {
    panel.append(button(refReturnLabel(), 'secondary-button', returnCover));
  } else {
    panel.append(button(t('back'), 'secondary-button', () => navigate({ topic: topic.id })));
  }
  content.append(panel); addSources(content, null, entry, true); applyLabels();
}
function renderError(retry, catalogError = false, context = null) {
  resetView(); if (context) current = context;
  const panel = el('section', 'error-panel'); const offline = !navigator.onLine;
  panel.append(el('h2', '', t(offline ? 'offline' : catalogError ? 'catalogError' : 'error')));
  if (offline) panel.append(el('p', '', t('offlineUncached')));
  if (isRefMode()) {
    panel.append(button(t('retry'), 'primary-button', retry), button(refReturnLabel(), 'secondary-button', returnCover));
  } else {
    panel.append(button(t('retry'), 'primary-button', retry), button(t('allTopics'), 'secondary-button', () => {
      if (catalog) navigate({});
      else { history[isEmbedded() ? 'replaceState' : 'pushState']({ sutraReader: true }, '', routeUrl({})); refreshCatalogAndRender({}); }
    }));
  }
  content.append(panel);
}
function anchorInset() { return Math.min(90, scroll.clientHeight / 4); }
function captureAnchor() {
  if (!current?.text) return null;
  const paragraphs = [...content.querySelectorAll('[data-paragraph-id]:not([hidden])')]; if (!paragraphs.length) return null;
  if (scroll.scrollTop < 5) {
    return { topicId: current.topic.id, entryId: current.entry.id, textId: current.text.id, paragraphId: paragraphs[0].dataset.paragraphId, fraction: 0 };
  }
  const y = scroll.getBoundingClientRect().top + anchorInset();
  const paragraph = paragraphs.find(node => node.getBoundingClientRect().bottom > y) || paragraphs.at(-1);
  const rect = paragraph.getBoundingClientRect();
  return { topicId: current.topic.id, entryId: current.entry.id, textId: current.text.id, paragraphId: paragraph.dataset.paragraphId, fraction: Math.min(1, Math.max(0, (y - rect.top) / Math.max(1, rect.height))) };
}
async function restoreAnchor(anchor) {
  if (!current?.text || !anchor) return;
  restoring = true; await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const paragraphs = [...content.querySelectorAll('[data-paragraph-id]:not([hidden])')];
  let node = paragraphs.find(item => item.dataset.paragraphId === anchor.paragraphId);
  if (!node) {
    const all = current.text.paragraphs || []; const oldIndex = all.findIndex(item => item.id === anchor.paragraphId);
    node = paragraphs.find(item => all.findIndex(p => p.id === item.dataset.paragraphId) >= oldIndex) || paragraphs[0];
  }
  if (node) {
    const first = paragraphs[0] === node && !anchor.fraction;
    scroll.scrollTop = first ? 0 : scroll.scrollTop + node.getBoundingClientRect().top - scroll.getBoundingClientRect().top + Math.min(1, Math.max(0, anchor.fraction || 0)) * node.getBoundingClientRect().height - anchorInset();
  } else scroll.scrollTop = 0;
  restoring = false; lastAnchor = captureAnchor(); updateProgress();
}
function persistPosition() {
  clearTimeout(scrollTimer); if (!current?.text || restoring) return;
  const anchor = captureAnchor();
  if (anchor) {
    lastAnchor = anchor;
    if (!startsFromTop()) savePosition(anchor);
  }
}
function updateProgress() {
  if (!current?.text) return;
  const range = Math.max(0, scroll.scrollHeight - scroll.clientHeight); const percent = range > 0 ? Math.round(scroll.scrollTop / range * 100) : 100;
  $('progress-label').textContent = t('progress', { percent }); $('progress-fill').style.width = `${percent}%`;
  $('previous-button').disabled = scroll.scrollTop <= 2; $('next-button').disabled = scroll.scrollTop >= range - 2;
}
function page(direction) {
  if (!current?.text || appearanceDialog.open || tocDialog.open) return;
  popover.close();
  const line = prefs.font * (getLanguage() === 'ja' ? 2.15 : 1.95);
  const top = $('topbar').getBoundingClientRect().height, bottom = $('bottombar').getBoundingClientRect().height;
  const distance = Math.max(line, scroll.clientHeight - top - bottom - line);
  scroll.scrollBy({ top: direction * distance, behavior: 'auto' });
}
function showChrome(show) {
  if (isRefMode() && !show) show = true;
  app.classList.toggle('chrome-hidden', !show);
  // Hidden toolbar controls must also leave keyboard navigation.
  for (const bar of [$('topbar'), $('bottombar')]) bar.inert = !show;
  $('announcement').textContent = t(show ? 'showControls' : 'hideControls');
}
function closePanels() { popover.close(); if (appearanceDialog.open) appearanceDialog.close(); if (tocDialog.open) tocDialog.close(); }
function dialogHeader(dialog, title, id) {
  dialog.replaceChildren(); const header = el('header', 'dialog-header'); const h = el('h2', '', title); h.id = id;
  const close = button('×', 'icon-button', () => dialog.close()); close.setAttribute('aria-label', t('close')); header.append(h, close); dialog.append(header);
}
function openDialog(dialog, control) { popover.close(); showChrome(true); openingControl = control || document.activeElement; dialog.showModal(); }
function settingGroup(dialog, label, options, currentValue, action, className = '') {
  const group = el('fieldset', 'setting-group'); group.append(el('legend', '', label)); const choices = el('div', `setting-options ${className}`);
  options.forEach(([value, label]) => { const choice = button(label, 'setting-option' + (className === 'theme-options' ? ' theme-option' : ''), () => action(value)); choice.setAttribute('aria-pressed', String(value === currentValue)); choice.dataset.value = value; if (className === 'theme-options') choice.dataset.theme = value; choices.append(choice); }); group.append(choices); dialog.append(group);
}
function changePrefs(patch, rerender = false) {
  const anchor = captureAnchor(); prefs = setPrefs(patch); applyPrefs();
  if (rerender && current?.text) renderArticle();
  if (anchor) restoreAnchor(anchor);
}
function renderAppearance() {
  const focusedValue = appearanceDialog.contains(document.activeElement) ? document.activeElement.dataset.value : null;
  dialogHeader(appearanceDialog, t('appearance'), 'appearance-title');
  settingGroup(appearanceDialog, t('fontSize'), [[18, t('sizeSmall')], [21, t('sizeMedium')], [24, t('sizeLarge')], [28, t('sizeXL')]], prefs.font, value => { changePrefs({ font: value }); renderAppearance(); });
  settingGroup(appearanceDialog, t('theme'), [['white', t('white')], ['warm', t('warm')], ['night', t('night')]], prefs.theme, value => { changePrefs({ theme: value }); renderAppearance(); }, 'theme-options');
  const language = readingLanguage();
  const switches = [];
  if (current?.text && current.variant.kind === 'bilingual' && language.startsWith('zh')) switches.push(['showZh', t('showZh')], ['showEn', t('showEn')]);
  if (current?.text && language === 'ja') { switches.push(['ruby', t('ruby')]); if (isJaAligned(current.text)) switches.push(['showJaEn', t('showJaEn')]); }
  switches.push(['wordLookup', t('wordLookup')]);
  if (switches.length) {
    const group = el('fieldset', 'setting-group'); group.append(el('legend', '', t('textVersions')));
    switches.forEach(([key, label]) => {
      const row = el('label', 'switch-row', label), input = el('input'); input.type = 'checkbox'; input.checked = prefs[key]; input.dataset.preference = key;
      input.addEventListener('change', () => {
        if ((key === 'showZh' && !input.checked && !prefs.showEn) || (key === 'showEn' && !input.checked && !prefs.showZh)) { input.checked = true; $('language-note').textContent = t('keepLanguage'); return; }
        changePrefs({ [key]: input.checked }, true); $('language-note').textContent = '';
      }); row.append(input); group.append(row);
    }); const note = el('p', 'setting-note'); note.id = 'language-note'; note.setAttribute('role', 'status'); group.append(note); appearanceDialog.append(group);
  }
  if (current?.text && language === 'ja' && !isJaAligned(current.text)) {
    appearanceDialog.append(el('p', 'setting-note', t('englishUnaligned')));
    const english = current.entry.variants.find(item => hasLanguage(item, 'en'));
    if (english) appearanceDialog.append(button(t('readEnglish'), 'secondary-button', () => navigate({ topic: current.topic.id, entry: current.entry.id, text: english.textId, body: 'en' })));
  }
  if (!isRefMode()) appearanceDialog.append(el('p', 'setting-note', t('tapHint')));
  if (focusedValue) [...appearanceDialog.querySelectorAll('[data-value]')].find(node => node.dataset.value === focusedValue)?.focus({ preventScroll: true });
}
function openAppearance() { renderAppearance(); openDialog(appearanceDialog, $('appearance-button')); }
function openToc() {
  dialogHeader(tocDialog, t('toc'), 'toc-title');
  if (current?.topic) {
    if (current.text) {
      const variants = availableVariants(current.entry, current.route.body);
      if (variants.length > 1) {
        const tabs = el('nav', 'version-tabs'); tabs.setAttribute('aria-label', t('textVersions'));
        variants.forEach(variant => { const tab = button(variantLabel(variant, variants), 'version-tab', () => navigate({ topic: current.topic.id, entry: current.entry.id, text: variant.textId, body: current.route.body })); tab.setAttribute('aria-pressed', String(variant.textId === current.text.id)); tabs.append(tab); }); tocDialog.append(tabs);
      }
      addSources(tocDialog, current.text, current.entry);
    }
    const list = el('ul', 'toc-links');
    current.topic.entries.filter(entry => !entry.extension).forEach(entry => { const item = el('li'), link = button(textTitle(entry.title), '', () => navigate({ topic: current.topic.id, entry: entry.id })); if (entry.id === current.entry?.id) link.setAttribute('aria-current', 'page'); link.append(el('small', '', entry.number || entry.sourceUid || '')); item.append(link); list.append(item); }); tocDialog.append(list);
    tocDialog.append(button(textTitle(current.topic.title), 'secondary-button', () => navigate({ topic: current.topic.id })));
  }
  tocDialog.append(button(t('allTopics'), 'secondary-button', () => navigate({})), button(t('cover'), 'secondary-button', returnCover)); openDialog(tocDialog, $('toc-button'));
}
function tryLookupTap(event) {
  if (!prefs.wordLookup || !current?.text) return false;
  const language = readingLanguage();
  // 1. Curated Pāli terms in English / Japanese modes
  if (language === 'en' || language === 'ja') {
    const paliEl = event.target.closest?.('.pali-term');
    if (!paliEl) return false;
    const hit = lookupWord(paliEl.textContent, paliEl.dataset.term);
    if (!hit) return false;
    return popover.show({ ...hit, rect: paliEl.getBoundingClientRect(), spanEl: paliEl });
  }
  // 2. Any English word in Chinese bilingual mode (.text-en) via zero-DOM caret extraction
  const enPara = event.target.closest?.('.text-en');
  if (!enPara) return false;
  const extracted = extractWordAtPoint(event.clientX, event.clientY, enPara);
  if (!extracted) return false;
  const hit = lookupWord(extracted.word);
  if (!hit) return false;
  return popover.show({ ...hit, rect: extracted.rect, range: extracted.range });
}
$('back-button').addEventListener('click', () => {
  const route = readRoute();
  if (isRefMode()) {
    if (initialRefRoute?.entry || !route.entry) { returnCover(); return; }
    navigate({ topic: initialRefRoute?.topic || route.topic });
    return;
  }
  if (route.entry) navigate({ topic: route.topic });
  else if (route.topic) navigate({});
  else returnCover();
});
$('appearance-button').addEventListener('click', openAppearance); $('toc-button').addEventListener('click', openToc);
$('previous-button').addEventListener('click', () => page(-1)); $('next-button').addEventListener('click', () => page(1));
for (const dialog of [appearanceDialog, tocDialog]) {
  dialog.addEventListener('close', () => { openingControl?.focus?.({ preventScroll: true }); openingControl = null; });
  dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
}
scroll.addEventListener('scroll', () => { updateProgress(); if (!restoring) { lastAnchor = captureAnchor(); clearTimeout(scrollTimer); scrollTimer = setTimeout(persistPosition, 180); } }, { passive: true });
let pointer = null;
scroll.addEventListener('pointerdown', event => {
  if (event.button !== 0 || !event.isPrimary || event.target.closest('button,a,input,select,textarea,summary,details,[contenteditable],#glossary-popover')) { pointer = null; return; }
  pointer = { x: event.clientX, y: event.clientY, time: performance.now(), scroll: scroll.scrollTop, moved: false, selected: !window.getSelection()?.isCollapsed, popoverWasOpen: popover.isOpen() };
}, { passive: true });
scroll.addEventListener('pointermove', event => { if (pointer && Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) > 9) pointer.moved = true; }, { passive: true });
scroll.addEventListener('pointercancel', () => { pointer = null; }, { passive: true });
scroll.addEventListener('pointerup', event => {
  const start = pointer; pointer = null;
  if (!start || !current?.text || start.selected || start.moved || performance.now() - start.time > 380 || Math.abs(scroll.scrollTop - start.scroll) > 3 || appearanceDialog.open || tocDialog.open || !window.getSelection()?.isCollapsed) return;
  if (event.target.closest('button,a,input,select,textarea,summary,details,[contenteditable],#glossary-popover')) return;
  const focused = document.activeElement; if (focused?.matches('input,textarea,select,[contenteditable]')) return;
  if (tryLookupTap(event)) return;
  if (start.popoverWasOpen || popover.isOpen()) { popover.close(); return; }
  // Tapping English/Pāli lookup text that isn't in the glossary must never hide the reading bars.
  if (prefs.wordLookup && event.target.closest('.text-en,.pali-term')) return;
  const rect = scroll.getBoundingClientRect(); const x = (event.clientX - rect.left) / rect.width;
  if (x < .18) page(-1); else if (x > .82) page(1); else if (!isRefMode()) showChrome(app.classList.contains('chrome-hidden'));
}, { passive: true });
document.addEventListener('keydown', event => {
  if (appearanceDialog.open || tocDialog.open || event.target.matches('input,select,textarea,[contenteditable]')) return;
  if (!current?.text) return;
  if (event.key === 'Escape') {
    if (popover.isOpen()) { popover.close(); return; }
    if (isRefMode()) { returnCover(); return; }
    showChrome(true); return;
  }
  if ((event.key === 'Enter' || event.key === ' ') && prefs.wordLookup && event.target.classList?.contains('pali-term')) {
    event.preventDefault();
    const paliEl = event.target;
    const hit = lookupWord(paliEl.textContent, paliEl.dataset.term);
    if (hit) popover.show({ ...hit, rect: paliEl.getBoundingClientRect(), spanEl: paliEl });
    return;
  }
  if ((event.key === 'Tab') && app.classList.contains('chrome-hidden')) showChrome(true);
  if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey || !window.getSelection()?.isCollapsed) return;
  if (event.key === 'PageDown' || event.key === 'ArrowRight') { event.preventDefault(); page(1); }
  if (event.key === 'PageUp' || event.key === 'ArrowLeft') { event.preventDefault(); page(-1); }
});
window.addEventListener('popstate', () => { persistPosition(); closePanels(); renderRoute(readRoute()); });
window.addEventListener('pagehide', persistPosition); document.addEventListener('visibilitychange', () => { if (document.hidden) persistPosition(); });
let resizeTimer = 0;
window.addEventListener('resize', () => { if (!current?.text || restoring) return; const anchor = lastAnchor || (startsFromTop() ? null : getPosition(current.text.id)); clearTimeout(resizeTimer); resizeTimer = setTimeout(() => restoreAnchor(anchor), 100); });
onLanguageChange(() => { persistPosition(); closePanels(); renderRoute(readRoute()); });
document.fonts?.ready.then(() => { if (current?.text && lastAnchor) restoreAnchor(lastAnchor); });
async function boot() {
  if (isRefMode()) initialRefRoute = readRoute();
  applyPrefs(); applyLabels();
  await preloadGlossary(RELEASE);
  await refreshCatalogAndRender(readRoute(), {}, false);
}
boot();
