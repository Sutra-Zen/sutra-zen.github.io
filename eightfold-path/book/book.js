// Navigation and layout follow the current Twelve Links reader.
const i18n = window.EIGHTFOLD_PATH_I18N;
const activeLang = i18n ? i18n.resolveLang() : 'zh-Hant';
const uiText = i18n ? i18n.getUI(activeLang) : null;
const pages = i18n ? i18n.getLocalizedPages(BOOK.pages, activeLang) : BOOK.pages;
if (pages.length !== 110 || BOOK.scenes.length !== 14) throw new Error('Eightfold Path requires its original 110 pages and 14 scenes.');
document.documentElement.lang = activeLang === 'zh-Hant' ? 'zh-Hant-TW' : activeLang;
const $ = selector => document.querySelector(selector);
const page = $('.page'), title = $('#page-title'), art = $('#art'), artFrame = $('#art-frame');
const verse = $('#verse'), sourceLink = $('#source-link'), select = $('#page-select');
const previous = $('#previous'), next = $('#next'), verseDialog = $('#verse-dialog');
const storageKey = 'sutrazen-eightfold-path-page.v2';
const legacyStorageKey = 'sutrazen-eightfold-path-page';
const sceneStarts = new Map(BOOK.scenes.map(scene => [scene.id, scene.start]));
let current = 0;
const scenePanel = $('.scene'), wideArt = $('#wide-art'), artSceneLabels = $('#art-scene-labels');
let currentWideKey = '', currentWideSceneKey = '', wideRequest = 0;
let sceneArtFitQueued = false, documentSpaceQueued = false;
const sceneArtLabelSpecs = new WeakMap(), originalTeachingStyles = new WeakMap();
const flowVerseSpaces = new WeakMap();
const shorePortraitCard = $('#shore-portrait-card');
let shorePortraitCardKey = '';
let shoreCardSettleQueued = false;
const teachingStyleProperties = ['--x','--y','--width','--portrait-x','--portrait-y','--portrait-width','--align','--portrait-align','--teaching-art-font-factor','--teaching-art-font-min'];
const shortTeachingViewport = matchMedia('(orientation:landscape) and (max-height:380px)');


function showPage(index) {
  const item = pages[index];
  if (!item) return;
  current = index;
  try { sessionStorage.setItem(storageKey, String(index)); } catch {}
  title.textContent = item.title;
  $('#caption').hidden = item.lines.length === 0;
  $('#narration').replaceChildren(...item.lines.map(text => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    if (activeLang === 'ja' && item.afterword) {
      // Link the existing provider wording without changing any narration.
      const providers = {
        'SuttaCentralの関西パーリ語実習会訳': 'https://suttacentral.net/sn45.8/jpn/kansai',
        '東京大学SAT大正新脩大蔵経': 'https://21dzk.l.u-tokyo.ac.jp/SAT/',
      };
      const matches = [...text.matchAll(/SuttaCentralの関西パーリ語実習会訳|東京大学SAT大正新脩大蔵経/g)];
      if (matches.length) {
        paragraph.replaceChildren(); let offset = 0;
        for (const match of matches) {
          paragraph.append(text.slice(offset, match.index));
          const link = document.createElement('a'); link.className = 'editorial-source-link';
          link.textContent = match[0]; setSourceURL(link, providers[match[0]]);
          paragraph.append(link); offset = match.index + match[0].length;
        }
        paragraph.append(text.slice(offset));
      }
    }
    return paragraph;
  }));
  renderImageOverlays(item);
  artFrame.hidden = !item.image;
  page.classList.toggle('text-scene', !item.image);
  page.classList.toggle('afterword-scene', Boolean(item.afterword));
  if (item.image) {
    window.SutraZenWideArtwork.useGeometry(art, item.image, item.dimensions);
    art.alt = item.title + (item.focusPanel
      ? (uiText?.focusPrefix || '，目前閱讀') + (uiText?.panelNames?.[item.focusPanel] || {tl:'左上格',tr:'右上格',bl:'左下格',br:'右下格'}[item.focusPanel])
      : uiText?.originalSuffix || '，原始插畫');
    artFrame.style.setProperty('--art-ratio', item.dimensions.join(' / '));
    artFrame.style.setProperty('--art-ratio-number', String(item.dimensions[0] / item.dimensions[1]));
  }
  artFrame.dataset.scene = String(item.scene);
  syncWideArtForCurrentImage(item.image);
  $('#panel-mask').hidden = !item.focusPanel;
  for (const panel of $('#panel-mask').children) {
    panel.classList.toggle('active', panel.dataset.panel === item.focusPanel);
  }
  verse.textContent = item.verse ? item.verseLabel + '\n' + item.verse : '';
  $('.scripture').hidden = !item.verse;
  $('.verse-body').scrollTop = 0;
  sourceLink.hidden = !item.source;
  if (item.source) setSourceURL(sourceLink, item.source);
  else sourceLink.removeAttribute('href');
  prepareVerseDialog();
  $('#open-verse').hidden = !item.image || !item.verse;
  $('#summary').hidden = item.scene !== 13;
  previous.disabled = index === 0;
  next.disabled = index === pages.length - 1;
  select.value = String(item.scene);
  $('#position-text').textContent = uiText ? uiText.pagePos(index + 1, pages.length) : `${index + 1} / ${pages.length} 頁`;
  // A long text chapter must start at its top on both orientations.
  $('.scene').scrollTop = 0;
  if (window.scrollY) window.scrollTo(0, 0);
  const upcoming = pages.slice(index + 1).find(p => p.image && p.image !== item.image);
  if (upcoming) {  const wide = i18n?.getWideSrc(upcoming.image); if (wide) new Image().src = wide; }
  layoutArtwork();
  requestAnimationFrame(syncWideArtGeometry);
  queueDocumentControlSpace();
}

let measuredScene = null;
function activeImageOverlays(item) {
  const overlays = BOOK.scenes.find(scene => scene.id === item.scene).presentation.overlays || [];
  return (i18n ? i18n.getLocalizedOverlays(overlays, activeLang) : overlays).filter(overlay =>
    item.subtitle >= (overlay.fromSubtitle || 1) && item.subtitle <= (overlay.throughSubtitle || Infinity));
}
function renderImageOverlays(item) {
  hidePortraitShoreCard();
  const plan = BOOK.scenes.find(scene => scene.id === item.scene).presentation;
  const active = activeImageOverlays(item);
  page.classList.toggle('verse-overlay-scene', active.some(overlay => overlay.kind === 'verse'));
  page.classList.toggle('overlay-scene', Boolean(item.image && (active.length || (plan.reserveLandscapeBands && plan.overlays.length))));
  $('#art-overlays').replaceChildren(...active.map(overlay => {
    const element = document.createElement('div');
    element.className = 'art-overlay';
    element.dataset.overlayId = overlay.id;
    element.dataset.backdrop = overlay.backdrop || 'none';
    element.dataset.nowrap = String(Boolean(overlay.nowrap));
    if (overlay.kind) element.dataset.kind = overlay.kind;
    const variants = [['', overlay], ['portrait-', {...overlay, ...overlay.portrait}]];
    for (const [prefix, variant] of variants) {
      for (const key of ['x', 'y', 'width']) element.style.setProperty(`--${prefix}${key}`, variant[key] + '%');
      element.style.setProperty(`--${prefix}align`, variant.align || 'left');
      element.style.setProperty(`--${prefix}font`, `clamp(${variant.minFontPx}px, ${variant.fontSizeCqw}cqw, ${variant.maxFontPx}px)`);
    }
    element.style.lineHeight = overlay.lineHeight || 1.35;
    const paragraphs = overlay.lines.map((text, index) => {
      const paragraph = document.createElement('p');
      const native = plan.overlays.find(candidate => candidate.id === overlay.id);
      const originalText = native?.lines[index];
      const localized = overlay.kind !== 'verse' && originalText && i18n ? i18n.getLabel(originalText, activeLang) : {text};
      if (localized.html) {
        paragraph.innerHTML = localized.html;
        if (paragraph.querySelector('ruby')) element.classList.add('has-ruby');
      } else paragraph.textContent = text;
      return paragraph;
    });
    if (overlay.kind === 'verse') {
      const heading = document.createElement('div'); heading.className = 'verse-overlay-title';
      heading.textContent = overlay.heading;
      const lines = document.createElement('div'); lines.className = 'verse-overlay-lines';
      lines.append(...paragraphs);
      const citation = document.createElement('cite'); citation.className = 'verse-overlay-source';
      citation.textContent = overlay.citation;
      element.append(heading, lines, citation);
    } else element.append(...paragraphs);
    originalTeachingStyles.set(element, {minFontPx:overlay.minFontPx,
      ...Object.fromEntries(teachingStyleProperties.map(property => [property, element.style.getPropertyValue(property)]))});
    return element;
  }));
  if (measuredScene !== item.scene) {
    measuredScene = item.scene;
    $('#caption-sizer').replaceChildren(...pages.filter(p => p.scene === item.scene).map(p => {
      const wrapper = document.createElement('div');
      wrapper.append(...p.lines.map(text => {const paragraph = document.createElement('p'); paragraph.textContent = text; return paragraph;}));
      return wrapper;
    }));
  }
}
function layoutArtwork() {
  if (!page.classList.contains('overlay-scene')) return;
  const scene = $('.scene');
  const captionHeight = $('#caption-sizer').getBoundingClientRect().height;
  const scriptureHeight = $('.scripture').hidden ? 0 : $('.scripture').getBoundingClientRect().height;
  scene.style.setProperty('--caption-space', captionHeight + 'px');
  scene.style.setProperty('--scripture-space', scriptureHeight + 'px');
  scene.style.setProperty('--image-space-height', Math.max(1, scene.clientHeight - captionHeight - scriptureHeight) + 'px');
}
new ResizeObserver(layoutArtwork).observe($('#caption-sizer'));
window.addEventListener('resize', layoutArtwork);
document.fonts.ready.then(layoutArtwork);

const summaryText = i18n ? i18n.getSummary(BOOK.summary, activeLang) : {headers:['八正道', '十善業道與修習的關係'],rows:BOOK.summary,explanation:'十善是身三、口四、意三的善行。這份對照說明彼此關聯，八正道與十善並非逐項等同。'};

function setSourceURL(element, source) {
  element.setAttribute('href', source || '');
  if ((activeLang === 'en' || activeLang === 'ja') && /^https?:\/\//.test(source || '')) {
    element.target = '_blank'; element.rel = 'noopener noreferrer';
  } else { element.removeAttribute('target'); element.removeAttribute('rel'); }
}
function setUIText(selector, key) {
  const element = $(selector);
  if (element && typeof uiText?.[key] === 'string') element.textContent = uiText[key];
}
if (uiText) {
  document.title = uiText.docTitle;
  for (const [selector, key] of [
    ['main.reader > h1','h1'],['.top .portrait-label','backPortrait'],['.top .landscape-only','backLandscape'],
    ['.top > span','brand'],['.contents-label','contents'],['#open-verse','openVerse'],['#verse-title','openVerse'],
    ['#verse-dialog button[type="submit"]','close'],['#source-link','sourceLink'],['#dialog-source','sourceLink'],
    ['.reading-links a:first-child','readOriginal'],['.reading-links a:last-child','backMap'],['#hint','hint'],
  ]) setUIText(selector,key);
  $('#previous .portrait-label').textContent = ' ' + uiText.prev;
  $('#next .portrait-label').textContent = uiText.next + ' ';
  previous.setAttribute('aria-label', uiText.prev); next.setAttribute('aria-label', uiText.next);
  $('.controls').setAttribute('aria-label', uiText.navigationAria);
  $('label[for="page-select"]').textContent = uiText.selectAria;
  $('.verse-body').setAttribute('aria-label', uiText.verseAria);
  $('#art-overlays').setAttribute('aria-label', uiText.overlayAria);
  artSceneLabels.setAttribute('aria-label', uiText.overlayAria);
}
function applyTeachingArtLayout(visible) {
  const canDerive = visible && !wideArt.hidden && wideArt.complete && wideArt.naturalWidth > 0;
  const useShort = canDerive && ['en','ja'].includes(activeLang) && shortTeachingViewport.matches;
  let usedShort = false;
  for (const element of $('#art-overlays').children) {
    const original = originalTeachingStyles.get(element);
    if (original) for (const property of teachingStyleProperties) {
      if (original[property]) element.style.setProperty(property, original[property]);
      else element.style.removeProperty(property);
    }
    delete element.dataset.teachingArtLayout;
    delete element.dataset.teachingArtWrap;
    delete element.dataset.teachingArtCompact;
    delete element.dataset.teachingArtFontFactor;
    delete element.dataset.teachingArtFlowVerse;
    delete element.dataset.teachingArtShortLandscape;
    for (const spacer of flowVerseSpaces.get(element) || []) spacer.remove();
    flowVerseSpaces.delete(element);
    const baseLayout = canDerive ? i18n?.getTeachingArtLayout(pages[current].scene, element.dataset.overlayId, activeLang) : null;
    const layout = useShort && baseLayout?.shortLandscape
      ? {...baseLayout,...baseLayout.shortLandscape,portrait:baseLayout.portrait} : baseLayout;
    if (!layout) continue;
    if (layout !== baseLayout) { usedShort = true; element.dataset.teachingArtShortLandscape = 'true'; }
    for (const key of ['x','y','width']) {
      if (Number.isFinite(layout[key])) element.style.setProperty('--' + key, layout[key] + '%');
      const portrait = layout.portrait?.[key] ?? layout[key];
      if (Number.isFinite(portrait)) element.style.setProperty('--portrait-' + key, portrait + '%');
    }
    if (layout.align) element.style.setProperty('--align', layout.align);
    if (layout.portrait?.align) element.style.setProperty('--portrait-align', layout.portrait.align);
    if (layout.wrap) element.dataset.teachingArtWrap = 'true';
    if (layout.compact) element.dataset.teachingArtCompact = 'true';
    if (layout.flowVerse && ['en','ja'].includes(activeLang) && element.dataset.kind === 'verse') {
      element.dataset.teachingArtFlowVerse = 'true';
      if (activeLang === 'en') {
        const spacers = [];
        const paragraphs = element.querySelectorAll('.verse-overlay-lines > p');
        for (let index = 1; index < paragraphs.length; index++) {
          const spacer = document.createTextNode(' '); paragraphs[index].before(spacer); spacers.push(spacer);
        }
        flowVerseSpaces.set(element, spacers);
      }
    }
    if (['en','ja'].includes(activeLang) && Number.isFinite(layout.fontFactor) && layout.fontFactor > 0 && layout.fontFactor !== 1) {
      element.style.setProperty('--teaching-art-font-factor', String(layout.fontFactor));
      element.style.setProperty('--teaching-art-font-min', original.minFontPx + 'px');
      element.dataset.teachingArtFontFactor = 'true';
    }
    element.dataset.teachingArtLayout = 'derived';
  }
  page.classList.toggle('has-short-teaching-layout',usedShort);
}
function refreshTeachingArtViewport() {
  applyTeachingArtLayout(scenePanel.classList.contains('has-wide-art') && !wideArt.hidden);
  queueDocumentControlSpace();
}
shortTeachingViewport.addEventListener('change',refreshTeachingArtViewport);
window.addEventListener('resize',refreshTeachingArtViewport);
window.visualViewport?.addEventListener('resize',refreshTeachingArtViewport);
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
function syncWideArtGeometry() {
  if (wideArt.hidden || artFrame.hidden) return;
  const center = artFrame.getBoundingClientRect(), scene = scenePanel.getBoundingClientRect();
  if (center.width < 4 || center.height < 4) return;
  const scale = Number(wideArt.dataset.wideScale) || i18n.WIDE_SCALE;
  wideArt.style.setProperty('--wide-art-x', `${(center.left - scene.left + center.width / 2).toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-y', `${(center.top - scene.top + center.height / 2).toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-w', `${(center.width * scale).toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-h', `${center.height.toFixed(2)}px`);
}
function clearWideArt() {
  hidePortraitShoreCard();
  wideArt.hidden = true;
  scenePanel.classList.remove('has-wide-art'); document.body.classList.remove('ag-has-wide-art');
  renderSceneArtLabels(false);
}
async function revealWideArt() {
  const request = wideRequest, source = currentWideKey;
  if (!source || wideArt.getAttribute('src') !== source || !wideArt.complete || !wideArt.naturalWidth) return;
  // Decode first: clean inscriptions must never be placed over the old bitmap.
  try { if (typeof wideArt.decode === 'function') await wideArt.decode(); } catch { if (request === wideRequest) clearWideArt(); return; }
  if (request !== wideRequest || source !== currentWideKey || wideArt.getAttribute('src') !== source) return;
  wideArt.hidden = false;
  scenePanel.classList.add('has-wide-art'); document.body.classList.add('ag-has-wide-art');
  renderSceneArtLabels(true); syncWideArtGeometry(); queueDocumentControlSpace();
}
function syncWideArtForCurrentImage(image) {
  currentWideSceneKey = image || '';
  const source = image && i18n ? i18n.getWideSrc(image) : '';
  window.SutraZenWideArtwork.expect(wideArt,source,{scene:scenePanel,lang:activeLang,retry:()=>syncWideArtForCurrentImage(currentWideSceneKey)});
  wideArt.dataset.wideScale = String(i18n?.getWideScale(image) || 2612 / (1080 * (2752 / 1536)));
  currentWideKey = source; wideRequest += 1;
  if (!source) { clearWideArt(); return; }
  if (wideArt.getAttribute('src') !== source) { clearWideArt(); wideArt.src = source; }
  else if (wideArt.complete && wideArt.naturalWidth > 0) { applyTeachingArtLayout(true); revealWideArt(); }
  else clearWideArt();
}
wideArt.addEventListener('load', revealWideArt);
wideArt.addEventListener('error', clearWideArt);
art.addEventListener('load', () => { requestAnimationFrame(syncWideArtGeometry); });
if (typeof ResizeObserver === 'function') {
  const resize = new ResizeObserver(() => { requestAnimationFrame(syncWideArtGeometry); queueSceneArtLabelFit(); queueDocumentControlSpace(); });
  resize.observe(artFrame); resize.observe(scenePanel);
}
window.addEventListener('resize', () => { requestAnimationFrame(syncWideArtGeometry); queueSceneArtLabelFit(); });
window.visualViewport?.addEventListener('resize', () => { requestAnimationFrame(syncWideArtGeometry); queueSceneArtLabelFit(); queueDocumentControlSpace(); });
document.fonts?.ready.then(queueSceneArtLabelFit);
document.fonts?.addEventListener('loadingdone', queueSceneArtLabelFit);

function hidePortraitShoreCard() {
  for (const source of $('#art-overlays').querySelectorAll('[data-portrait-card-source]')) {
    delete source.dataset.portraitCardSource; source.removeAttribute('aria-hidden');
  }
  if (!shorePortraitCard.hidden) shorePortraitCard.hidden = true;
  if (shorePortraitCard.hasChildNodes()) shorePortraitCard.replaceChildren();
  shorePortraitCardKey = '';
}
function setShoreCardStyle(property, value) {
  if (shorePortraitCard.style.getPropertyValue(property) !== value) shorePortraitCard.style.setProperty(property,value);
}
function shoreCardContext() {
  try {
    if (window.parent !== window && document.body.classList.contains('ag-inner-illustrated') &&
        window.parent.document.getElementById('ag-reader-frame') === window.frameElement) {
      return {embedded:true,document:window.parent.document,view:window.parent,frame:window.frameElement.getBoundingClientRect()};
    }
  } catch { /* Optional embedding does not change standalone document flow. */ }
  return {embedded:false,document,view:window,frame:{left:0,top:0}};
}
function shoreVisible(element, view) {
  if (!element || !element.getClientRects().length) return false;
  for (let node = element; node && node.nodeType === Node.ELEMENT_NODE; node = node.parentElement) {
    const css = view.getComputedStyle(node);
    if (node.hidden || css.display === 'none' || css.visibility === 'hidden' || Number(css.opacity) < .05) return false;
  }
  return true;
}
function shoreCardObstacles(context) {
  const items = context.embedded
    ? ['ag-reader-topbar','ag-reader-back','ag-reader-toc-btn','ag-caption-content',
      'ag-scripture-preview','ag-auto-toggle','ag-pure-toggle','ag-pure-exit','ag-prev','ag-next']
      .map(id => context.document.getElementById(id))
    : [$('.top'),$('.position'),$('#caption'),$('.scripture'),$('.reading-links'),
      $('#open-verse'),$('#toggle-subtitles'),$('#previous'),$('#next')];
  if (context.embedded) items.push(context.document.querySelector('#ag-scripture-band .ag-scripture-cue'));
  return items.filter(element => shoreVisible(element,context.view)).map(element => {
    const rect = element.getBoundingClientRect();
    return {left:rect.left - context.frame.left,right:rect.right - context.frame.left,
      top:rect.top - context.frame.top,bottom:rect.bottom - context.frame.top,
      movableArrow:['ag-prev','ag-next','previous','next'].includes(element.id),padding:8};
  });
}
function subtractShoreObstacles(gaps, obstacles, left, right) {
  for (const obstacle of obstacles) {
    if (obstacle.left >= right || obstacle.right <= left) continue;
    const top = obstacle.top - obstacle.padding, bottom = obstacle.bottom + obstacle.padding;
    gaps = gaps.flatMap(gap => {
      if (bottom <= gap.top || top >= gap.bottom) return [gap];
      return [{...gap,bottom:Math.min(gap.bottom,top)},
        {...gap,top:Math.max(gap.top,bottom)}].filter(part => part.bottom > part.top);
    });
  }
  return gaps;
}
function syncPortraitShoreCard() {
  const source = $('#art-overlays').querySelector('[data-kind="verse"]');
  const poem = activeImageOverlays(pages[current]).find(overlay => overlay.kind === 'verse');
  if (wideArt.hidden || !wideArt.complete ||
      !wideArt.naturalWidth || !scenePanel.classList.contains('has-wide-art') || !source || !poem) {
    hidePortraitShoreCard(); return;
  }
  const portrait = matchMedia('(orientation:portrait)').matches;
  const context = shoreCardContext(), obstacles = shoreCardObstacles(context);
  const picture = artFrame.getBoundingClientRect();
  const layout = i18n?.getTeachingArtLayout(pages[current].scene,source.dataset.overlayId,activeLang);
  const box = layout?.cardSafeBox;
  let safe = null;
  if (!portrait) {
    if (!['en','ja'].includes(activeLang) || !Array.isArray(box) || box.length !== 4 || !box.every(Number.isFinite)) {
      hidePortraitShoreCard(); return;
    }
    safe = {left:picture.left + picture.width * box[0] / 100,
      top:picture.top + picture.height * box[1] / 100,
      right:picture.left + picture.width * box[2] / 100,
      bottom:picture.top + picture.height * box[3] / 100};
    const natural = source.getBoundingClientRect();
    // Judge the authored position, before temporary shared-reader translations.
    // Middle arrows may make their established small dodge once it is visible.
    const authored = {left:picture.left + picture.width * layout.x / 100,
      top:picture.top + picture.height * layout.y / 100};
    authored.right = authored.left + natural.width; authored.bottom = authored.top + natural.height;
    const overlap = (a,b,gap) => a.left < b.right + gap && a.right > b.left - gap &&
      a.top < b.bottom + gap && a.bottom > b.top - gap;
    const fits = authored.left >= safe.left - .5 && authored.right <= safe.right + .5 &&
      authored.top >= safe.top - .5 && authored.bottom <= safe.bottom &&
      obstacles.filter(obstacle => !obstacle.movableArrow).every(obstacle => !overlap(authored,obstacle,8));
    if (fits) { hidePortraitShoreCard(); return; }
  }
  const native = getComputedStyle(source);
  const key = activeLang + ':' + current + ':' + (portrait ? 'portrait' : 'scene-gap');
  if (shorePortraitCardKey !== key) {
    const heading = document.createElement('div'); heading.className = 'verse-overlay-title'; heading.textContent = poem.heading;
    const lines = document.createElement('div'); lines.className = 'verse-overlay-lines';
    poem.lines.forEach((text,index) => {
      if (index && activeLang === 'en') lines.append(document.createTextNode(' '));
      const paragraph = document.createElement('p'); paragraph.textContent = text; lines.append(paragraph);
    });
    const citation = document.createElement('cite'); citation.className = 'verse-overlay-source';
    const link = document.createElement('a'); link.textContent = poem.citation;
    setSourceURL(link,new URL(poem.source,location.href).href);
    link.target = '_blank'; link.rel = 'noopener noreferrer'; citation.append(link);
    shorePortraitCard.replaceChildren(heading,lines,citation);
    shorePortraitCard.dataset.flow = String(['en','ja'].includes(activeLang));
    shorePortraitCard.setAttribute('aria-label',uiText?.verseAria || '本頁經文，可捲動閱讀');
    shorePortraitCard.scrollTop = 0; shorePortraitCardKey = key;
  }
  // The card keeps the image poem's native font and paint. Only its
  // host and available width change; the four authored paragraph nodes stay.
  for (const property of ['font-size','font-family','font-weight','line-height','letter-spacing','color','text-shadow','-webkit-text-stroke','paint-order','text-align','padding','background-image','background-color','border-radius']) {
    const value = native.getPropertyValue(property);
    if (value) setShoreCardStyle(property,value);
  }
  shorePortraitCard.dataset.mode = portrait ? (context.embedded ? 'embedded' : 'document') : 'scene-gap';
  if (context.embedded || !portrait) {
    const viewport = window.visualViewport;
    const currentViewport = viewport && Math.abs(viewport.scale - 1) < .01;
    const left = Math.ceil(Math.max((currentViewport ? viewport.offsetLeft : 0) + 8,safe?.left ?? -Infinity));
    const right = Math.floor(Math.min((currentViewport ? viewport.offsetLeft + viewport.width : innerWidth) - 8,safe?.right ?? Infinity));
    const top = (currentViewport ? viewport.offsetTop : 0) + 8;
    const bottom = (currentViewport ? viewport.offsetTop + viewport.height : innerHeight) - 8;
    let gaps = portrait ? [
      {top,bottom:Math.min(bottom,picture.top - 8),side:'above'},
      {top:Math.max(top,picture.bottom + 8),bottom,side:'below'},
    ] : [{top:Math.max(top,safe.top),bottom:Math.min(bottom,safe.bottom),side:'sky'}];
    gaps = gaps.filter(gap => gap.bottom > gap.top);
    const teaching = [...$('#art-overlays').querySelectorAll('.art-overlay:not([data-kind="verse"])')]
      .filter(element => shoreVisible(element,window)).map(element => {
        const rect = element.getBoundingClientRect();
        return {left:rect.left,right:rect.right,top:rect.top,bottom:rect.bottom,padding:4};
      });
    gaps = subtractShoreObstacles(gaps,[...obstacles,...teaching],left,right);
    const gap = gaps.sort((a,b) => (b.bottom - b.top) - (a.bottom - a.top))[0];
    // Integer inward rounding adds a real paint margin and avoids a 1/64px
    // layout quantization overlap after toolbar/caption resizing.
    const start = Math.ceil((gap?.top ?? top) + 1);
    const end = Math.floor((gap?.bottom ?? start + 1) - 1);
    const height = Math.max(1,end - start);
    setShoreCardStyle('left',left + 'px'); setShoreCardStyle('top',start + 'px');
    setShoreCardStyle('width',Math.max(1,right - left) + 'px');
    setShoreCardStyle('max-height',height + 'px');
    shorePortraitCard.dataset.gap = gap?.side || 'none';
    shorePortraitCard.dataset.space = height >= parseFloat(native.lineHeight) + 2 ? 'available' : 'limited';
  } else {
    for (const property of ['left','top','width','max-height']) shorePortraitCard.style.removeProperty(property);
    delete shorePortraitCard.dataset.gap; delete shorePortraitCard.dataset.space;
  }
  source.dataset.portraitCardSource = 'true'; source.setAttribute('aria-hidden','true');
  if (shorePortraitCard.hidden) shorePortraitCard.hidden = false;
}

// Reserve space only where the real outer reader's floating controls overlap
// the text chapter. No extra page, font reduction or fixed device guess.
function syncDocumentControlSpace() {
  let bottom = 0, left = 0, right = 0;
  if (pages[current]?.afterword || pages[current]?.scene === 13) {
    try {
      if (window.parent !== window) {
        const frame = window.frameElement.getBoundingClientRect();
        const content = scenePanel.getBoundingClientRect();
        const host = (pages[current]?.scene === 13 ? $('#summary') : $('#narration')).getBoundingClientRect();
        for (const id of ['ag-next','ag-auto-toggle','ag-pure-toggle','ag-scripture-band']) {
          const control = window.parent.document.getElementById(id);
          if (!control || control.hidden || !control.getClientRects().length || window.parent.getComputedStyle(control).visibility === 'hidden') continue;
          const rect = control.getBoundingClientRect();
          if (host.left + frame.left < rect.right && host.right + frame.left > rect.left) {
            if (id === 'ag-next' && !control.classList.contains('is-finish')) continue;
            const middle = frame.left + (host.left + host.right) / 2;
            if ((rect.left + rect.right) / 2 < middle) left = Math.max(left, rect.right - frame.left - host.left + 12);
            else right = Math.max(right, host.right + frame.left - rect.left + 12);
            // Use the viewport edge, never the growing document's bottom.
            if (rect.top > content.top + frame.top) bottom = Math.max(bottom, innerHeight + frame.top - rect.top + 12);
          }
        }
      }
    } catch { /* Parent controls are optional in a standalone reader. */ }
  }
  for (const [name, value] of [['--document-control-bottom',bottom],['--document-control-start',left],['--afterword-finish-inset',right]]) {
    const nextValue = Math.max(0,value).toFixed(2) + 'px';
    if (page.style.getPropertyValue(name) !== nextValue) page.style.setProperty(name,nextValue);
  }
}
function queueDocumentControlSpace() {
  if (documentSpaceQueued) return;
  documentSpaceQueued = true;
  requestAnimationFrame(() => {
    documentSpaceQueued = false; syncDocumentControlSpace(); syncPortraitShoreCard();
    if (!shoreCardSettleQueued) {
      shoreCardSettleQueued = true;
      requestAnimationFrame(() => requestAnimationFrame(() => { shoreCardSettleQueued = false; syncPortraitShoreCard(); }));
    }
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
    if (window.parent !== window) for (const id of ['ag-next','ag-prev','ag-auto-toggle','ag-pure-toggle','ag-pure-exit','ag-scripture-band','ag-scripture-preview','ag-caption-band','ag-caption-content','ag-reader-topbar','ag-reader-back','ag-reader-toc-btn']) {
      const control = window.parent.document.getElementById(id); if (!control) continue;
      if (typeof ResizeObserver === 'function') { const observer = new ResizeObserver(queueDocumentControlSpace); observer.observe(control); parentControlObservers.push(observer); }
      const observer = new MutationObserver(queueDocumentControlSpace);
      observer.observe(control,{attributes:true,attributeFilter:['class','style','hidden'],childList:true,subtree:true}); parentControlObservers.push(observer);
    }
  } catch { /* Standalone readers have no parent controls. */ }
}
watchParentControls();
window.addEventListener('pagehide',disconnectParentControlObservers);
window.addEventListener('pageshow',() => { watchParentControls(); queueDocumentControlSpace(); });
window.addEventListener('resize',queueDocumentControlSpace);
window.addEventListener('scroll',queueDocumentControlSpace,{passive:true,capture:true});
window.visualViewport?.addEventListener('scroll',queueDocumentControlSpace);
document.fonts?.ready.then(queueDocumentControlSpace);
document.fonts?.addEventListener('loadingdone',queueDocumentControlSpace);

function syncSharedUIText() {
  if (!uiText) return;
  const restart = next.classList.contains('reader-restart'), nextText = restart ? uiText.restart : uiText.next;
  if (next.getAttribute('aria-label') !== nextText) next.setAttribute('aria-label',nextText);
  const nextLabel = next.querySelector('.portrait-label');
  if (nextLabel && nextLabel.textContent !== nextText + ' ') nextLabel.textContent = nextText + ' ';
  const toggle = $('#toggle-subtitles');
  if (toggle) { const text = toggle.getAttribute('aria-expanded') === 'false' ? uiText.openSubtitles : uiText.closeSubtitles; if (toggle.textContent !== text) toggle.textContent = text; }
  for (const [element,key] of [[scenePanel,'textAria'],[$('#caption'),'captionAria'],[$('.verse-body'),'verseAria']]) {
    if (element?.hasAttribute('aria-label') && element.getAttribute('aria-label') !== uiText[key]) element.setAttribute('aria-label',uiText[key]);
  }
}
new MutationObserver(syncSharedUIText).observe($('.controls'),{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded','aria-label','class']});
new MutationObserver(syncSharedUIText).observe(scenePanel,{subtree:true,attributes:true,attributeFilter:['aria-label']});
document.addEventListener('DOMContentLoaded',syncSharedUIText);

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
  const artBounds = artFrame.getBoundingClientRect();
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
    const paddingDivisor = opaqueTag ? 500 : 5000;
    const padding = Math.min(opaqueTag ? 3 : 1, artBounds.width * (box[2] - box[0]) / paddingDivisor,
      artBounds.height * (box[3] - box[1]) / paddingDivisor);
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


const table = document.createElement('table');
const head = table.createTHead().insertRow();
for (const label of summaryText.headers) {
  const cell = document.createElement('th');
  cell.scope = 'col'; cell.textContent = label; head.append(cell);
}
const body = table.createTBody();
for (const row of summaryText.rows) {
  const tr = body.insertRow();
  for (const text of row) tr.insertCell().textContent = text;
}
const explanation = document.createElement('p');
explanation.textContent = summaryText.explanation;
$('#summary').append(table, explanation);
for (const scene of BOOK.scenes) {
  select.add(new Option(`${String(scene.id).padStart(2, '0')} · ${i18n ? i18n.getSceneTitle(scene.id, activeLang, scene.title) : scene.title}`, scene.id));
}
$('.controls').hidden = false;
$('#hint').hidden = false;
let saved = 0;
try {
  const currentPosition = sessionStorage.getItem(storageKey);
  if (currentPosition !== null) saved = Number(currentPosition);
  else {
    const legacyPosition = Number(sessionStorage.getItem(legacyStorageKey) || 0);
    saved = legacyPosition === 109 ? 108 : legacyPosition === 110 ? 109 : legacyPosition;
  }
} catch {}
showPage(Number.isInteger(saved) && pages[saved] ? saved : 0);

previous.onclick = () => showPage(current - 1);
next.onclick = () => showPage(current + 1);
select.onchange = () => showPage(sceneStarts.get(Number(select.value)));
function prepareVerseDialog() {
  const poems = activeImageOverlays(pages[current]).filter(overlay => overlay.kind === 'verse');
  const fullVerse = $('#dialog-verse');
  fullVerse.replaceChildren();
  if (verse.textContent) fullVerse.append(verse.textContent);
  for (const poem of poems) {
    if (fullVerse.textContent) fullVerse.append('\n\n');
    const citation = document.createElement('a'); citation.className = 'poem-source-link';
    citation.textContent = poem.citation;
    // This HTML is also copied into the outer reader's scripture sheet.
    // Resolve a native relative source here so it keeps the same destination.
    setSourceURL(citation, new URL(poem.source, location.href).href);
    citation.target = '_blank'; citation.rel = 'noopener noreferrer';
    fullVerse.append(citation, '\n' + poem.lines.join('\n'));
  }
  $('#dialog-source').hidden = sourceLink.hidden;
  if (!sourceLink.hidden) setSourceURL($('#dialog-source'), sourceLink.getAttribute('href'));
  else $('#dialog-source').removeAttribute('href');
  verseDialog.querySelectorAll('.additional-source').forEach(link => link.remove());
  for (const poem of poems) {
    const link = document.createElement('a'); link.className = 'additional-source';
    setSourceURL(link, poem.source); link.textContent = (uiText?.sourceLink || '查看經典出處') + ' · ' + poem.citation;
    $('.verse-scroll').append(link);
  }
}
$('#open-verse').onclick = () => {
  prepareVerseDialog();
  verseDialog.showModal();
  $('.verse-scroll').scrollTop = 0;
};
const readingText = 'select,input,textarea,.verse-body,.verse-scroll,#summary,#shore-portrait-card';
document.addEventListener('keydown', event => {
  if (verseDialog.open || event.target.closest(readingText) ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    showPage(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
let touchStart;
page.addEventListener('touchstart', event => {
  // Selecting text and scrolling scripture must never turn the page.
  if (event.touches.length !== 1 || event.target.closest('a,' + readingText)) {
    touchStart = null; return;
  }
  touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
}, { passive: true });
page.addEventListener('touchcancel', () => { touchStart = null; });
page.addEventListener('touchend', event => {
  if (!touchStart) return;
  const dx = event.changedTouches[0].clientX - touchStart.x;
  const dy = event.changedTouches[0].clientY - touchStart.y;
  touchStart = null;
  if (window.getSelection()?.toString()) return;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    showPage(current + (dx < 0 ? 1 : -1));
  }
}, { passive: true });
matchMedia('(orientation:portrait)').addEventListener('change', event => {
  if (event.matches && verseDialog.open) verseDialog.close();
});
