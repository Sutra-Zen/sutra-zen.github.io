// BOOK is the preserved original data: page breaks, illustrations, scripture,
// teaching anchors and timeline remain the source of truth in every language.
const i18n = window.TWELVE_LINKS_I18N;
const activeLang = i18n ? i18n.resolveLang() : 'zh-Hant';
const uiText = i18n ? i18n.getUI(activeLang) : null;
const pages = i18n ? i18n.getLocalizedPages(BOOK.pages, activeLang) : BOOK.pages;
const scenes = BOOK.scenes;
if (pages.length !== 77) throw new Error('Twelve Links requires its original 77 reading steps.');
document.documentElement.lang = activeLang === 'zh-Hant' ? 'zh-Hant-TW' : activeLang;
const $ = selector => document.querySelector(selector);
const page = $('.page'), title = $('#page-title'), scenePanel = title.parentElement;
const caption = $('#caption'), art = $('#art'), artFrame = $('#art-frame'), artLayer = $('#art-layer');
const wideArt = $('#wide-art'), artSceneLabels = $('#art-scene-labels');
const teachingLabels = $('#art-labels'), leftMask = $('#left-mask'), rightMask = $('#right-mask');
const sourceLink = $('#source-link'), verse = $('#verse'), verseBody = verse.parentElement;
const previous = $('#previous'), next = $('#next'), select = $('#page-select'), positionText = $('#position-text');
const openVerse = $('#open-verse'), verseDialog = $('#verse-dialog'), dialogVerse = $('#dialog-verse'), dialogSource = $('#dialog-source');
let current = 0, currentWideKey = '', currentWideSceneKey = '';
let sceneArtFitQueued = false, documentSpaceQueued = false;
const sceneStarts = new Map();
pages.forEach((entry, index) => { if (!sceneStarts.has(entry.scene)) sceneStarts.set(entry.scene, index); });
const originalTeachingStyles = new WeakMap(), sceneArtLabelSpecs = new WeakMap();
const teachingStyleProperties = ['left', 'top', 'color', 'text-shadow'];

function setUIText(selector, key) {
  const element = $(selector);
  if (element && typeof uiText?.[key] === 'string') element.textContent = uiText[key];
}
if (uiText) {
  document.title = uiText.docTitle;
  for (const [selector, key] of [
    ['main.reader > h1', 'h1'], ['.top .portrait-label', 'backPortrait'],
    ['.top .landscape-only', 'backLandscape'], ['.top > span', 'brand'],
    ['.contents-label', 'contents'], ['#open-verse', 'openVerse'], ['#verse-title', 'openVerse'],
    ['#verse-dialog button[type="submit"]', 'close'], ['#source-link', 'sourceLink'],
    ['#dialog-source', 'sourceLink'], ['.reading-links a:first-child', 'readOriginal'],
    ['.reading-links a:last-child', 'backMap'], ['#hint', 'hint'],
  ]) setUIText(selector, key);
  $('#previous .portrait-label').textContent = ' ' + uiText.prev;
  $('#next .portrait-label').textContent = uiText.next + ' ';
  previous.setAttribute('aria-label', uiText.prev);
  next.setAttribute('aria-label', uiText.next);
  $('.controls').setAttribute('aria-label', uiText.navigationAria);
  $('label[for="page-select"]').textContent = uiText.selectAria;
  teachingLabels.setAttribute('aria-label', uiText.overlayAria);
  artSceneLabels.setAttribute('aria-label', uiText.overlayAria);
}

function line(text) { const paragraph = document.createElement('p'); paragraph.textContent = text; return paragraph; }
function sourceFor(entry) {
  return activeLang === 'zh-Hant'
    ? entry.number ? '../#sa' + entry.number : entry.heart ? 'https://cbetaonline.dila.edu.tw/zh/T0251' : ''
    : entry.source || '';
}
function setSourceURL(element, source) {
  element.setAttribute('href', source);
  if ((activeLang === 'en' || activeLang === 'ja') && /^https?:\/\//.test(source)) {
    element.target = '_blank'; element.rel = 'noopener noreferrer';
  } else { element.removeAttribute('target'); element.removeAttribute('rel'); }
}
function verseFor(entry) {
  return activeLang === 'zh-Hant' ? (entry.number ? `《雜阿含經》第${entry.number}經\n` : '') + entry.verse : entry.verse;
}

function renderTeachingLabels(entry) {
  teachingLabels.replaceChildren(...(entry.labels || []).map(([text, x, y, color]) => {
    const label = document.createElement('span');
    const localized = i18n ? i18n.getLabel(text, activeLang) : {text};
    if (localized.html) label.innerHTML = localized.html; else label.textContent = localized.text;
    label.style.left = x + '%'; label.style.top = y + '%'; label.className = color;
    label.dataset.sourceLabel = text;
    originalTeachingStyles.set(label, Object.fromEntries(teachingStyleProperties.map(property => [
      property, [label.style.getPropertyValue(property), label.style.getPropertyPriority(property)],
    ])));
    return label;
  }));
}
function applyTeachingArtLayout(visible) {
  const canDerive = visible && !wideArt.hidden && wideArt.complete && wideArt.naturalWidth > 0;
  for (const label of teachingLabels.children) {
    const original = originalTeachingStyles.get(label);
    for (const property of teachingStyleProperties) {
      const [value, priority] = original[property];
      if (value) label.style.setProperty(property, value, priority); else label.style.removeProperty(property);
    }
    delete label.dataset.teachingArtLayout; delete label.dataset.teachingArtTone;
    const layout = canDerive ? i18n?.getTeachingArtLayout(pages[current].scene, label.dataset.sourceLabel) : null;
    if (!layout || !Number.isFinite(layout.x) || !Number.isFinite(layout.y)) continue;
    label.style.left = layout.x + '%'; label.style.top = layout.y + '%';
    label.dataset.teachingArtLayout = 'derived';
    if (layout.tone === 'light') label.dataset.teachingArtTone = 'light';
  }
}
function renderSceneArtLabels(visible) {
  applyTeachingArtLayout(visible);
  const items = visible && i18n ? i18n.getSceneArtLabels(currentWideSceneKey, activeLang) : [];
  artSceneLabels.replaceChildren(...items.map(item => {
    const label = document.createElement('span');
    label.className = 'scene-art-label art-label scene-art-label--' + (item.kind || 'sign');
    label.dataset.artLabel = item.id;
    label.style.left = item.left + '%'; label.style.top = item.top + '%';
    label.style.fontSize = item.size + 'cqw';
    if (item.width) label.style.maxWidth = item.width + 'cqw';
    if (item.rot) label.style.setProperty('--rot', item.rot + 'deg');
    if (item.html) label.innerHTML = item.html; else label.textContent = item.text;
    sceneArtLabelSpecs.set(label, {fontSize:label.style.getPropertyValue('font-size'),fontPriority:label.style.getPropertyPriority('font-size'),safeBox:Array.isArray(item.safeBox) ? [...item.safeBox] : null,maxWidth:label.style.getPropertyValue('max-width')});
    return label;
  }));
  artSceneLabels.hidden = items.length === 0;
  queueSceneArtLabelFit();
}
function measureSceneArtLabel(label) {
  const fragments = [];
  const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!node.textContent.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      if (rect.width > 0 && rect.height > 0) fragments.push(rect);
    }
  }
  // Paper tags are opaque: their padding and border cover the picture too.
  if (label.classList.contains('scene-art-label--tag')) fragments.push(label.getBoundingClientRect());
  if (!fragments.length) return null;
  return {
    left: Math.min(...fragments.map(rect => rect.left)),
    right: Math.max(...fragments.map(rect => rect.right)),
    top: Math.min(...fragments.map(rect => rect.top)),
    bottom: Math.max(...fragments.map(rect => rect.bottom)),
  };
}

function fitSceneArtLabels() {
  if (!artSceneLabels || artSceneLabels.hidden || wideArt.hidden ||
      !wideArt.complete || !wideArt.naturalWidth) return;
  const artBounds = artLayer.getBoundingClientRect();
  if (artBounds.width < 1 || artBounds.height < 1) return;
  for (const label of artSceneLabels.children) {
    const spec = sceneArtLabelSpecs.get(label);
    if (!spec) continue;
    // Restore the authored cqw and priority before measuring each new viewport.
    if (spec.fontSize) label.style.setProperty('font-size', spec.fontSize, spec.fontPriority);
    else label.style.removeProperty('font-size');
    if (spec.maxWidth) label.style.setProperty('max-width', spec.maxWidth);
    else label.style.removeProperty('max-width');
    delete label.dataset.artFit;
    delete label.dataset.artFitFont;
    const box = spec.safeBox;
    if (!box || box.length !== 4 || !box.every(Number.isFinite) ||
        box[2] <= box[0] || box[3] <= box[1]) continue;
    const opaqueTag = label.classList.contains('scene-art-label--tag');
    const padding = Math.min(opaqueTag ? 3 : 1, artBounds.width * (box[2] - box[0]) / 500,
      artBounds.height * (box[3] - box[1]) / 500);
    const safeWidth = artBounds.width * (box[2] - box[0]) / 100 - padding * 2;
    const safeHeight = artBounds.height * (box[3] - box[1]) / 100 - padding * 2;
    if (opaqueTag) {
      const authoredWidth = parseFloat(getComputedStyle(label).maxWidth);
      label.style.maxWidth = Math.min(Number.isFinite(authoredWidth) ? authoredWidth : safeWidth, safeWidth) + 'px';
    }
    // Fit the complete text dimensions, independently of the shared reader's
    // temporary translation around UI bands. Shrinking cannot move a shifted
    // label back into an illustrated slot; absolute placement is a QA check.
    const fits = rect => rect && rect.right - rect.left <= safeWidth &&
      rect.bottom - rect.top <= safeHeight;
    const startSize = parseFloat(getComputedStyle(label).fontSize);
    if (!Number.isFinite(startSize) || startSize <= 0) continue;
    let size = startSize;
    // Only these newly authored picture labels may shrink. Native teaching
    // overlays, their transforms, and the shared reader's shifts stay intact.
    for (let iteration = 0; iteration < 8; iteration++) {
      const rect = measureSceneArtLabel(label);
      if (!rect || fits(rect) || size <= 7) break;
      const ratio = Math.min(1, safeWidth / (rect.right - rect.left),
        safeHeight / (rect.bottom - rect.top));
      const nextSize = Math.max(7, Math.min(size - .05, size * ratio * .985));
      if (nextSize >= size) break;
      size = Math.floor(nextSize * 100) / 100;
      label.style.setProperty('font-size', `${size}px`, 'important');
    }
    const finalBounds = measureSceneArtLabel(label);
    label.dataset.artFit = !fits(finalBounds) ? 'limited' : size < startSize ? 'fitted' : 'authored';
    label.dataset.artFitFont = parseFloat(getComputedStyle(label).fontSize).toFixed(2);
  }
}

function queueSceneArtLabelFit() {
  if (sceneArtFitQueued) return;
  sceneArtFitQueued = true;
  requestAnimationFrame(() => {
    sceneArtFitQueued = false;
    fitSceneArtLabels();
  });
}

// A translated afterword can be longer than the original. Reserve only the
// actual horizontal intrusion of the outer reader's last-page Done button,
// rather than guessing a phone size or moving that shared control.
function syncAfterwordFinishSpace() {
  if (!['en', 'ja'].includes(activeLang) || pages[current]?.scene !== 19) {
    if (page.style.getPropertyValue('--afterword-finish-inset')) page.style.removeProperty('--afterword-finish-inset');
    return;
  }
  let inset = 0;
  try {
    if (window.parent !== window) {
      const button = window.parent.document.getElementById('ag-next');
      if (button?.classList.contains('is-finish') && button.getClientRects().length) {
        const finish = button.getBoundingClientRect(), content = verse.getBoundingClientRect();
        const frame = window.frameElement.getBoundingClientRect();
        inset = Math.max(0, content.right + frame.left - finish.left + 12);
      }
    }
  } catch { /* Standalone/cross-origin readers retain their original flow. */ }
  const value = inset > 0 ? inset.toFixed(2) + 'px' : '0px';
  if (page.style.getPropertyValue('--afterword-finish-inset') !== value) page.style.setProperty('--afterword-finish-inset', value);
}
// Horizontal English prose must stop above actual floating bottom controls;
// otherwise the last visible scroll line can paint beneath Auto-Play.
function syncEnglishHeartReadingSpace() {
  let height = null;
  if (activeLang === 'en' && pages[current]?.heart) {
    try {
      if (window.parent !== window) {
        const frame = window.frameElement.getBoundingClientRect(), content = verseBody.getBoundingClientRect();
        const left = content.left + frame.left, right = content.right + frame.left;
        let bottom = Infinity;
        for (const id of ['ag-auto-toggle', 'ag-pure-toggle', 'ag-scripture-band']) {
          const control = window.parent.document.getElementById(id);
          if (!control || control.hidden || !control.getClientRects().length || window.parent.getComputedStyle(control).visibility === 'hidden') continue;
          const rect = control.getBoundingClientRect();
          if (left < rect.right && right > rect.left && rect.top > content.top + frame.top) bottom = Math.min(bottom, rect.top - frame.top - 8);
        }
        if (Number.isFinite(bottom)) height = Math.max(40, bottom - content.top);
      }
    } catch { /* Optional parent controls are absent in standalone readers. */ }
  }
  if (height === null) {
    if (page.dataset.heartReadingSpace) delete page.dataset.heartReadingSpace;
    if (page.style.getPropertyValue('--heart-reading-max-height')) page.style.removeProperty('--heart-reading-max-height');
  } else {
    if (page.dataset.heartReadingSpace !== 'true') page.dataset.heartReadingSpace = 'true';
    const value = height.toFixed(2) + 'px';
    if (page.style.getPropertyValue('--heart-reading-max-height') !== value) page.style.setProperty('--heart-reading-max-height', value);
  }
}
function queueDocumentControlSpace() {
  if (documentSpaceQueued) return;
  documentSpaceQueued = true;
  requestAnimationFrame(() => {
    documentSpaceQueued = false;
    syncAfterwordFinishSpace();
    syncEnglishHeartReadingSpace();
  });
}
const parentControlObservers = [];
function disconnectParentControlObservers() {
  for (const observer of parentControlObservers) observer.disconnect();
  parentControlObservers.length = 0;
}
function watchParentControls() {
  disconnectParentControlObservers();
  try {
    if (window.parent !== window) {
      for (const id of ['ag-next', 'ag-auto-toggle', 'ag-pure-toggle', 'ag-scripture-band', 'ag-caption-band']) {
        const control = window.parent.document.getElementById(id);
        if (!control) continue;
        if (typeof ResizeObserver === 'function') {
          const resize = new ResizeObserver(queueDocumentControlSpace);
          resize.observe(control); parentControlObservers.push(resize);
        }
        const mutation = new MutationObserver(queueDocumentControlSpace);
        mutation.observe(control, {attributes:true,attributeFilter:['class','style','hidden'],childList:true,subtree:true});
        parentControlObservers.push(mutation);
      }
    }
  } catch { /* Parent access is optional outside the game reader. */ }
}
watchParentControls();
window.addEventListener('pagehide', disconnectParentControlObservers);
window.addEventListener('pageshow', () => { watchParentControls(); queueDocumentControlSpace(); });
if (typeof ResizeObserver === 'function') new ResizeObserver(queueDocumentControlSpace).observe(verse);
window.addEventListener('resize', queueDocumentControlSpace);
window.addEventListener('scroll', queueDocumentControlSpace, {passive:true,capture:true});
window.visualViewport?.addEventListener('resize', queueDocumentControlSpace);
document.fonts?.ready.then(queueDocumentControlSpace);

function syncWideArtGeometry() {
  if (!wideArt || wideArt.hidden || !artFrame || !scenePanel) return;
  const center = artLayer.getBoundingClientRect(), scene = scenePanel.getBoundingClientRect();
  if (center.width < 4 || center.height < 4) return;
  const scale = Number(wideArt.dataset.wideScale) || i18n.WIDE_SCALE;
  wideArt.style.setProperty('--wide-art-x', `${(center.left - scene.left + center.width / 2).toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-y', `${(center.top - scene.top + center.height / 2).toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-w', `${(center.width * scale).toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-h', `${center.height.toFixed(2)}px`);
}
function clearWideArt() {
  wideArt.hidden = true;
  scenePanel.classList.remove('has-wide-art'); document.body.classList.remove('ag-has-wide-art');
  rightMask.hidden = true;
  renderSceneArtLabels(false);
}
function revealWideArt() {
  if (wideArt.getAttribute('src') !== currentWideKey || !wideArt.complete || wideArt.naturalWidth <= 0) return;
  wideArt.hidden = false;
  scenePanel.classList.add('has-wide-art'); document.body.classList.add('ag-has-wide-art');
  artFrame.style.opacity = '1';
  // The old right-dark image stays untouched for fallback. Only the new clean
  // plate gets an HTML focus mask, extended across its right wing in one fill.
  rightMask.hidden = !pages[current].image?.includes('scene-11-right-dark');
  renderSceneArtLabels(true); syncWideArtGeometry();
}
function syncWideArtForCurrentImage(image) {
  currentWideSceneKey = image?.match(/scene-\d+/)?.[0] || '';
  const source = image && i18n ? i18n.getWideSrc(image) : '';
  window.SutraZenWideArtwork.expect(wideArt,source,{scene:scenePanel,lang:activeLang,retry:()=>syncWideArtForCurrentImage(pages[current]?.image)});
  wideArt.dataset.wideScale = String(i18n?.getWideScale(image) || 2612 / 1920);
  currentWideKey = source;
  if (!source) { clearWideArt(); return; }
  if (wideArt.getAttribute('src') !== source) { clearWideArt(); wideArt.src = source; }
  else if (wideArt.complete && wideArt.naturalWidth > 0) revealWideArt();
  else clearWideArt();
}
wideArt.addEventListener('load', revealWideArt);
wideArt.addEventListener('error', clearWideArt);
art.addEventListener('load', () => { artFrame.style.opacity = '1'; requestAnimationFrame(syncWideArtGeometry); });
if (typeof ResizeObserver === 'function') {
  const observer = new ResizeObserver(() => { requestAnimationFrame(syncWideArtGeometry); queueSceneArtLabelFit(); });
  observer.observe(artFrame); observer.observe(artLayer);
}
window.addEventListener('resize', () => { requestAnimationFrame(syncWideArtGeometry); queueSceneArtLabelFit(); });
document.fonts?.ready.then(queueSceneArtLabelFit);
document.fonts?.addEventListener('loadingdone', queueSceneArtLabelFit);

function showPage(index) {
  const entry = pages[index]; if (!entry) return;
  current = index;
  try { sessionStorage.setItem('sutrazen-twelve-links-page', String(index)); } catch {}
  title.textContent = entry.heart ? uiText?.heartTitle || '般若波羅蜜多心經' : entry.title;
  caption.hidden = !entry.lines.length;
  if (entry.heart) {
    caption.replaceChildren(...pages.filter(candidate => candidate.heart).map(candidate => {
      const variant = document.createElement('div'); variant.append(...candidate.lines.map(line));
      if (candidate !== entry) { variant.className = 'caption-sizer'; variant.setAttribute('aria-hidden', 'true'); }
      return variant;
    }));
  } else caption.replaceChildren(...entry.lines.map(line));
  caption.classList.toggle('white-caption', [5, 9, 11].includes(entry.scene));
  artFrame.hidden = !entry.image;
  artFrame.dataset.scene = String(entry.scene);
  page.classList.toggle('text-scene', !entry.image); page.classList.toggle('heart-scene', entry.heart);
  page.classList.toggle('document-scene', entry.scene === 1); page.classList.toggle('labeled-scene', entry.labels?.length > 0);
  if (entry.image) {
    if (window.SutraZenWideArtwork.useGeometry(art, entry.image, i18n.getArtRatio(entry.image))) artFrame.style.opacity = '0';
    art.alt = entry.title + (uiText?.altSuffix || '，使用者提供原圖。');
  }
  leftMask.hidden = entry.mask !== 'left';
  renderTeachingLabels(entry);
  syncWideArtForCurrentImage(entry.image);
  if (entry.heart) {
    verseBody.prepend(title); verseBody.setAttribute('tabindex', '0'); verseBody.setAttribute('role', 'region');
    verseBody.setAttribute('aria-label', uiText?.heartAria || '心經直書，從右往左讀，可橫向捲動');
  } else {
    scenePanel.prepend(title); verseBody.removeAttribute('tabindex'); verseBody.removeAttribute('role'); verseBody.removeAttribute('aria-label');
  }
  const text = verseFor(entry); verse.textContent = text;
  if (activeLang === 'ja' && entry.scene === 19) {
    // Keep the complete editorial wording while making its stated SAT source
    // usable in the game, where the original landscape source rail is hidden.
    const provider = '東京大学 SAT 大正新脩大蔵経', offset = text.indexOf(provider);
    if (offset >= 0) {
      const link = document.createElement('a'); link.id = 'editorial-source-link'; link.textContent = provider;
      setSourceURL(link, 'https://21dzk.l.u-tokyo.ac.jp/SAT/');
      verse.replaceChildren(text.slice(0, offset), link, text.slice(offset + provider.length));
    }
  }
  if (entry.heart) {
    const highlight = i18n ? i18n.getHeartHighlight(activeLang) : BOOK.heartHighlight;
    const offset = highlight ? text.indexOf(highlight) : -1;
    if (offset >= 0) {
      const strong = document.createElement('strong'); strong.className = 'verse-highlight'; strong.textContent = highlight;
      verse.replaceChildren(text.slice(0, offset), strong, text.slice(offset + highlight.length));
    }
  }
  const source = sourceFor(entry);
  sourceLink.hidden = activeLang === 'zh-Hant' ? !entry.number && !entry.heart : !source;
  setSourceURL(sourceLink, source || (activeLang === 'zh-Hant' ? 'https://cbetaonline.dila.edu.tw/zh/T0251' : ''));
  openVerse.hidden = !entry.image;
  previous.disabled = index === 0; next.disabled = index === pages.length - 1;
  select.value = String(entry.scene);
  positionText.textContent = uiText ? uiText.pagePos(index + 1, pages.length) : `${index + 1} / ${pages.length} 頁`;
  if (window.scrollY) window.scrollTo(0, 0);
  const upcoming = pages.slice(index + 1).find(candidate => candidate.image && candidate.image !== entry.image);
  if (upcoming) {  const wide = i18n?.getWideSrc(upcoming.image); if (wide) new Image().src = wide; }
  requestAnimationFrame(syncWideArtGeometry);
  queueDocumentControlSpace();
}
for (const [id, start] of sceneStarts) {
  select.add(new Option((id < 19 ? `${String(id).padStart(2, '0')} · ` : '') + pages[start].title, id));
}
$('.controls').hidden = false; $('#hint').hidden = false;
let saved = 0; try { saved = Number(sessionStorage.getItem('sutrazen-twelve-links-page') || 0); } catch {}
showPage(pages[saved] ? saved : 0);
previous.onclick = () => showPage(current - 1); next.onclick = () => showPage(current + 1);
select.onchange = () => showPage(sceneStarts.get(Number(select.value)));
openVerse.onclick = () => {
  dialogVerse.textContent = verse.textContent; dialogSource.hidden = sourceLink.hidden;
  setSourceURL(dialogSource, sourceLink.getAttribute('href') || '');
  verseDialog.showModal(); $('.verse-scroll').scrollTop = 0;
};
document.addEventListener('keydown', event => {
  if (verseDialog.open || event.target.closest('select,input,textarea,.heart-scene .verse-body') || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); showPage(current + (event.key === 'ArrowRight' ? 1 : -1)); }
});
let touchStart;
page.addEventListener('touchstart', event => {
  if (event.touches.length !== 1 || event.target.closest('a,.heart-scene .verse-body')) { touchStart = null; return; }
  touchStart = {x:event.touches[0].clientX, y:event.touches[0].clientY};
}, {passive:true});
page.addEventListener('touchcancel', () => { touchStart = null; });
page.addEventListener('touchend', event => {
  if (!touchStart) return;
  const dx = event.changedTouches[0].clientX - touchStart.x, dy = event.changedTouches[0].clientY - touchStart.y; touchStart = null;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) showPage(current + (dx < 0 ? 1 : -1));
}, {passive:true});
matchMedia('(orientation:portrait)').addEventListener('change', event => { if (event.matches && verseDialog.open) verseDialog.close(); });
document.addEventListener('click', event => {
  const anchor = event.target.closest('a'); if (!anchor || window.parent === window) return;
  const raw = anchor.getAttribute('href'); if (!raw || !raw.startsWith('../')) return;
  event.preventDefault(); const fragment = raw.includes('#') ? raw.split('#')[1] : 'guide';
  const hash = /^sa\d+$/.test(fragment) ? 'sources-' + fragment : fragment;
  window.parent.postMessage({type:'sutrazen-route',hash}, location.origin === 'null' ? '*' : location.origin);
});

// Localize the shared controls after their unchanged scripts add the subtitle
// toggle/restart action. Keep their actual behavior and gesture handling intact.
function syncSharedUIText() {
  if (!uiText) return;
  const restart = next.classList.contains('reader-restart');
  const nextText = restart ? uiText.restart : uiText.next;
  if (next.getAttribute('aria-label') !== nextText) next.setAttribute('aria-label', nextText);
  const nextLabel = next.querySelector('.portrait-label');
  if (nextLabel && nextLabel.textContent !== nextText + ' ') nextLabel.textContent = nextText + ' ';
  const toggle = $('#toggle-subtitles');
  if (toggle) {
    const text = toggle.getAttribute('aria-expanded') === 'false' ? uiText.openSubtitles : uiText.closeSubtitles;
    if (toggle.textContent !== text) toggle.textContent = text;
  }
}
new MutationObserver(syncSharedUIText).observe($('.controls'), {childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded','aria-label','class']});
document.addEventListener('DOMContentLoaded', syncSharedUIText);
