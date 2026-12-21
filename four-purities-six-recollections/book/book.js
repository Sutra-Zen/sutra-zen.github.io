// Navigation and layout follow the current Twelve Links reader.
const i18n = window.FOUR_PURITIES_I18N;
const activeLang = i18n ? i18n.resolveLang() : 'zh-Hant';
const uiText = i18n ? i18n.getUI(activeLang) : null;
const pages = i18n ? i18n.getLocalizedPages(BOOK.pages, activeLang) : BOOK.pages;
if (pages.length !== 95 || BOOK.scenes.length !== 10) throw new Error('Four Purities requires its original 95 pages and 10 scenes.');
document.documentElement.lang = activeLang === 'zh-Hant' ? 'zh-Hant-TW' : activeLang;
const $ = selector => document.querySelector(selector);
const page = $('.page'), title = $('#page-title'), art = $('#art'), artFrame = $('#art-frame');
const verse = $('#verse'), sourceLink = $('#source-link'), select = $('#page-select');
const previous = $('#previous'), next = $('#next'), verseDialog = $('#verse-dialog');
const storageKey = 'sutrazen-four-purities-six-recollections-page';
const sceneStarts = new Map(BOOK.scenes.map(scene => [scene.id, scene.start]));
const artworkDescriptions = {
 S01:'小貓隨法行、兔子隨信行，兩條溪流合入須陀洹與涅槃的主流；原圖四處標示完整保留。',
 S02:'船上小貓與兔子，四張木牌分別寫親近善友、聽聞正法、內正思惟、法次法向。',
 S03:'左邊轉輪王坐在雲上寶座、下方漩渦；右邊衣著樸素的兔子在金色光罩中讀書。',
 S04:'遠方佛像放射光芒，湖面小船載著小貓與兔子。',
 S05:'書本發出光芒，小貓望遠方、兔子手捧清水，乘船航行。',
 S06:'小貓與兔子合掌乘船，右上鹿、象與田地完整可見。',
 S07:'小貓持望遠鏡與兔子乘船，白色金光罩護住船身。',
 S08:'小船航行在波浪中，六張原圖木牌：念佛、念法、念僧、念戒、念施、念天。',
 END:'沿用六念完整原圖，覆蓋六成五暗幕，顯示兩行收尾語。',
};
let current = 0;
const scenePanel = $('.scene'), wideArt = $('#wide-art'), artSceneLabels = $('#art-scene-labels');
let currentWideKey = '', currentWideImage = '', wideRequest = 0;
const nativeTeachingStyles = new WeakMap();
const sceneArtInkSpecs = new WeakMap();
const sceneArtResponsiveSpecs = new WeakMap();
const sceneInkCanvas = document.createElement('canvas');
sceneInkCanvas.lang = activeLang;
const sceneInkContext = sceneInkCanvas.getContext('2d');
const sceneInkSegmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(activeLang,{granularity:'grapheme'}) : null;
let geometryQueued = false, documentSpaceQueued = false;

function showPage(index) {
  const item = pages[index];
  if (!item) return;
  current = index;
  try { sessionStorage.setItem(storageKey, String(index)); } catch {}
  title.textContent = item.title;
  $('#narration').replaceChildren(...item.lines.map(text => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    if (activeLang === 'ja' && item.afterword) linkEditorialProviders(paragraph, text);
    return paragraph;
  }));
  applySceneLayout(item);
  page.classList.toggle('afterword-scene', Boolean(item.afterword));
  page.classList.toggle('end-scene', Boolean(item.end));
  $('#caption').hidden = Boolean(item.end);
  $('#caption-sizer').hidden = Boolean(item.end || item.afterword);
  $('#closing-shade').hidden = !item.end;
  artFrame.hidden = !item.image;
  if (item.image) {
    window.SutraZenWideArtwork.useGeometry(art, item.image, item.dimensions);
    art.alt = i18n ? i18n.getArtworkDescription(item.scene, activeLang, item.title) : artworkDescriptions[item.scene];
    artFrame.style.setProperty('--art-ratio', item.dimensions.join(' / '));
    artFrame.style.setProperty('--art-ratio-number', String(item.dimensions[0] / item.dimensions[1]));
  }
  syncWideArtForCurrentImage(item.image);
  verse.textContent = [item.verseLabel, item.verse].filter(Boolean).join('\n');
  $('.scripture').hidden = !item.verseLabel;
  $('.verse-body').scrollTop = 0;
  sourceLink.hidden = !item.source;
  if (item.source) setSourceURL(sourceLink, item.source);
  else sourceLink.removeAttribute('href');
  prepareVerseDialog();
  $('#open-verse').hidden = !item.image || !item.verseLabel;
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
  syncEndArrowAvoidance();
  queueArtworkGeometry(); queueDocumentControlSpace();
}


let measuredScene = null;
function applySceneLayout(item) {
  const plan = BOOK.scenes.find(scene => scene.id === item.scene);
  page.dataset.scene = item.scene;
  page.dataset.captionColor = plan.topSubtitleLayout.color;
  const overlays = plan.artOverlay.filter(o => item.atSec >= o.startSec && item.atSec < o.endSec);
  $('#art-overlays').replaceChildren(...overlays.map(o => {
    const el = document.createElement('div');
    el.className = 'art-overlay';
    const localized = i18n ? i18n.getLabel(o.text, activeLang) : {text:o.text};
    if (activeLang === 'ja' && item.scene === 'END' && item.end) {
      localized.text.split('\n').forEach((clause,index) => {
        if (index) el.append(document.createTextNode('\n'));
        const line = document.createElement('span');
        line.className = 'closing-clause'; line.textContent = clause;
        el.append(line);
      });
    } else if (localized.html) { el.innerHTML = localized.html; if (el.querySelector('ruby')) el.classList.add('has-ruby'); }
    else el.textContent = localized.text;
    el.dataset.overlayId = item.scene + '-' + plan.artOverlay.indexOf(o);
    el.style.setProperty('--overlay-x', o.xPct + '%');
    el.style.setProperty('--overlay-y', o.yPct + '%');
    el.style.setProperty('--overlay-width', o.maxWidthPct + '%');
    el.style.setProperty('--overlay-font', o.fontSizePctOfImageWidth + 'cqw');
    if (['en','ja'].includes(activeLang)) {
      // Foreign translations own authored type sizes and paper widths even on
      // the original-image fallback. Source x/y stay native until decode.
      const typography = i18n?.getTeachingArtLayout(item.scene,el.dataset.overlayId,activeLang);
      if (Number.isFinite(typography?.fontSizeCqw)) el.style.setProperty('--overlay-font',typography.fontSizeCqw + 'cqw');
      if (Number.isFinite(typography?.width)) el.style.setProperty('--overlay-width',typography.width + '%');
    }
    nativeTeachingStyles.set(el,Object.fromEntries(['--overlay-x','--overlay-y','--overlay-width','--overlay-font'].map(property => [property,el.style.getPropertyValue(property)])));
    return el;
  }));
  applyTeachingArtLayout(scenePanel.classList.contains('has-wide-art') && !wideArt.hidden);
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
  const scene = $('.scene');
  const captionHeight = $('#caption-sizer').getBoundingClientRect().height;
  const scriptureHeight = $('.scripture').hidden ? 0 : $('.scripture').getBoundingClientRect().height;
  scene.style.setProperty('--caption-space', captionHeight + 'px');
  scene.style.setProperty('--scripture-space', scriptureHeight + 'px');
  scene.style.setProperty('--image-space-height', Math.max(1, scene.clientHeight - captionHeight - scriptureHeight) + 'px');
}
const layoutObserver = new ResizeObserver(layoutArtwork);
layoutObserver.observe($('#caption-sizer'));
layoutObserver.observe($('.scripture'));
window.addEventListener('resize', layoutArtwork);
document.fonts.ready.then(layoutArtwork);

function linkEditorialProviders(paragraph, text) {
  const providers = {
    'SuttaCentralの関西パーリ語実習会訳':'https://suttacentral.net/sn55.1/jpn/kansai',
    '東京大学SAT大正新脩大蔵経':'https://21dzk.l.u-tokyo.ac.jp/SAT/',
  };
  const matches = [...text.matchAll(/SuttaCentralの関西パーリ語実習会訳|東京大学SAT大正新脩大蔵経/g)];
  if (!matches.length) return;
  paragraph.replaceChildren(); let offset = 0;
  for (const match of matches) {
    paragraph.append(text.slice(offset,match.index));
    const link = document.createElement('a'); link.className = 'editorial-source-link';
    link.textContent = match[0]; setSourceURL(link,providers[match[0]]);
    paragraph.append(link); offset = match.index + match[0].length;
  }
  paragraph.append(text.slice(offset));
}
function setSourceURL(element, source) {
  element.setAttribute('href',source || '');
  if (['en','ja'].includes(activeLang) && /^https?:\/\//.test(source || '')) {
    element.target = '_blank'; element.rel = 'noopener noreferrer';
  } else { element.removeAttribute('target'); element.removeAttribute('rel'); }
}
if (uiText) {
  document.title = uiText.docTitle;
  for (const [selector,key] of [
    ['main.reader > h1','h1'],['.top .portrait-label','backPortrait'],['.top .landscape-only','backLandscape'],
    ['.top > span','brand'],['.contents-label','contents'],['#open-verse','openVerse'],['#verse-title','openVerse'],
    ['#verse-dialog button[type="submit"]','close'],['#source-link','sourceLink'],['#dialog-source','sourceLink'],
    ['.reading-links a:first-child','readOriginal'],['.reading-links a:last-child','backMap'],['#hint','hint'],
  ]) if ($(selector)) $(selector).textContent = uiText[key];
  $('#previous .portrait-label').textContent = ' ' + uiText.prev;
  $('#next .portrait-label').textContent = uiText.next + ' ';
  previous.setAttribute('aria-label',uiText.prev); next.setAttribute('aria-label',uiText.next);
  $('.controls').setAttribute('aria-label',uiText.navigationAria);
  $('label[for="page-select"]').textContent = uiText.selectAria;
  $('.verse-body').setAttribute('aria-label',uiText.verseAria);
  $('#art-overlays').setAttribute('aria-label',uiText.overlayAria);
  artSceneLabels.setAttribute('aria-label',uiText.overlayAria);
}
function applyTeachingArtLayout(visible) {
  const decoded = visible && !wideArt.hidden && wideArt.complete && wideArt.naturalWidth > 0;
  const foreign = ['en','ja'].includes(activeLang);
  const portrait = matchMedia('(orientation:portrait)').matches;
  const shortLandscape = matchMedia('(orientation:landscape) and (max-height:380px)').matches;
  for (const element of $('#art-overlays').children) {
    const native = nativeTeachingStyles.get(element);
    if (native) for (const [property,value] of Object.entries(native)) element.style.setProperty(property,value);
    delete element.dataset.teachingArtLayout;
    const base = i18n?.getTeachingArtLayout(pages[current].scene,element.dataset.overlayId,activeLang);
    if (!base) continue;
    const layout = {...base,...(portrait ? base.portrait : shortLandscape ? base.shortLandscape : {})};
    // Foreign type sizes and paper widths also respond to orientation on the
    // original-image fallback. Source Chinese typography remains unchanged.
    if (foreign) {
      if (Number.isFinite(layout.width)) element.style.setProperty('--overlay-width',layout.width + '%');
      if (Number.isFinite(layout.fontSizeCqw)) element.style.setProperty('--overlay-font',layout.fontSizeCqw + 'cqw');
    }
    if (!decoded) continue;
    for (const [key,property] of [['x','--overlay-x'],['y','--overlay-y'],['width','--overlay-width']]) {
      if (Number.isFinite(layout[key])) element.style.setProperty(property,layout[key] + '%');
    }
    element.dataset.teachingArtLayout = 'derived';
  }
}
function renderSceneArtLabels(visible) {
  applyTeachingArtLayout(visible);
  const items = visible && i18n ? i18n.getSceneArtLabels(currentWideImage,activeLang) : [];
  artSceneLabels.replaceChildren(...items.map(item => {
    const label = document.createElement('span');
    label.className = 'scene-art-label art-label scene-art-label--' + (item.kind || 'sign');
    label.dataset.artLabel = item.id;
    sceneArtResponsiveSpecs.set(label,{...item,className:label.className});
    label.style.left = item.left + '%'; label.style.top = item.top + '%';
    label.style.fontSize = item.size + 'cqw';
    if (item.width) { label.style.width = item.width + 'cqw'; label.style.maxWidth = item.width + 'cqw'; }
    if (activeLang === 'en' && item.opticalCenter && ['hear-true-teaching','careful-attention'].includes(item.id)) {
      label.dataset.opticalCenter = 'true';
      sceneArtInkSpecs.set(label,{safeBox:[...item.safeBox]});
    }
    if (item.rot) label.style.setProperty('--rot',item.rot + 'deg');
    if (item.html) label.innerHTML = item.html; else label.textContent = item.text;
    label.dataset.artFit = 'authored';
    return label;
  }));
  artSceneLabels.hidden = items.length === 0;
  // fix25: portrait labels were blank on device despite outer reader
  // inline styles (sync timing / rebuild). Force paint at creation in
  // this document. Portrait phones only; landscape unchanged.
  if (matchMedia('(max-width:719px) and (orientation:portrait)').matches && items.length) {
    const imp=(el,prop,val)=>el.style.setProperty(prop,val,'important');
    imp(artSceneLabels,'display','block'); imp(artSceneLabels,'z-index','40');
    imp(artSceneLabels,'opacity','1'); imp(artSceneLabels,'visibility','visible');
    for (const label of artSceneLabels.children) {
      imp(label,'mix-blend-mode','normal'); imp(label,'opacity','1');
      imp(label,'visibility','visible'); imp(label,'color','#3a2a18');
      imp(label,'-webkit-text-fill-color','#3a2a18');
      imp(label,'background-color','rgba(255,248,225,0.94)');
      imp(label,'z-index','41');
      const fs=parseFloat(getComputedStyle(label).fontSize);
      if (!Number.isFinite(fs)||fs<12) imp(label,'font-size','13px');
      for (const child of label.querySelectorAll('*')) {
        imp(child,'color','#3a2a18'); imp(child,'-webkit-text-fill-color','#3a2a18');
        imp(child,'opacity','1'); imp(child,'visibility','visible');
      }
    }
  }
  applySceneArtResponsiveLayout();
  syncEndArrowAvoidance();
  if (items.some(item => item.opticalCenter)) queueArtworkGeometry();
}
// Physical plaque text keeps its measured paper anchor in the short viewport.
function applySceneArtResponsiveLayout() {
  const portrait = matchMedia('(orientation:portrait)').matches;
  const shortLandscape = matchMedia('(orientation:landscape) and (max-height:380px)').matches;
  for (const label of artSceneLabels.children) {
    const base = sceneArtResponsiveSpecs.get(label);
    if (!base) continue;
    const variant = portrait ? base.portrait : shortLandscape ? base.shortLandscape : null;
    for (const property of ['left','top']) {
      const value = (Number.isFinite(variant?.[property]) ? variant[property] : base[property]) + '%';
      if (label.style[property] !== value) label.style[property] = value;
    }
    const tracking = Number.isFinite(variant?.detailTrackingEm) ? variant.detailTrackingEm + 'em' : '';
    if (label.style.getPropertyValue('--inscription-detail-tracking') !== tracking) {
      if (tracking) label.style.setProperty('--inscription-detail-tracking',tracking);
      else label.style.removeProperty('--inscription-detail-tracking');
    }
    const pictureAnchored = !!(shortLandscape && variant?.pictureAnchored);
    if (label.classList.contains('art-label') === pictureAnchored) {
      if (pictureAnchored) label.classList.remove('art-label');
      else label.className = base.className;
      if (pictureAnchored) {
        // Clear a shift assigned before this one-time alias transition.
        for (const property of ['translate','--reader-label-shift-x','--reader-label-shift-y']) label.style.removeProperty(property);
        delete label.dataset.readerLabelShift;
      }
    }
  }
}
function alignSceneArtInk() {
  if (activeLang !== 'en' || wideArt.hidden || !wideArt.complete || !wideArt.naturalWidth || artSceneLabels.hidden) return;
  const picture = artFrame.getBoundingClientRect();
  if (picture.width <= 0 || picture.height <= 0) return;
  for (const label of artSceneLabels.querySelectorAll('[data-optical-center="true"]')) {
    const spec = sceneArtInkSpecs.get(label);
    if (!spec) continue;
    let inkTop = Infinity, inkBottom = -Infinity;
    const walker = document.createTreeWalker(label,NodeFilter.SHOW_TEXT);
    let node, missing = !sceneInkContext;
    while (sceneInkContext && (node = walker.nextNode())) {
      if (!node.textContent.trim()) continue;
      const css = getComputedStyle(node.parentElement);
      // Use the same complete CSS stack, weight, style and size as the DOM.
      sceneInkContext.font = css.font;
      sceneInkContext.textBaseline = 'alphabetic';
      sceneInkContext.direction = css.direction;
      const segments = sceneInkSegmenter ? sceneInkSegmenter.segment(node.textContent)
        : [...node.textContent].map((segment,index) => ({segment,index}));
      for (const part of segments) {
        if (!part.segment.trim()) continue;
        const range = document.createRange();
        range.setStart(node,part.index); range.setEnd(node,part.index + part.segment.length);
        const metrics = sceneInkContext.measureText(part.segment);
        const fontHeight = metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
        if (!Number.isFinite(fontHeight) || fontHeight <= 0 ||
            !Number.isFinite(metrics.actualBoundingBoxAscent) || !Number.isFinite(metrics.actualBoundingBoxDescent)) {
          missing = true; continue;
        }
        for (const rect of range.getClientRects()) {
          if (rect.width <= 0 || rect.height <= 0) continue;
          const scale = rect.height / fontHeight;
          const baseline = rect.top + metrics.fontBoundingBoxAscent * scale;
          const top = baseline - metrics.actualBoundingBoxAscent * scale;
          const bottom = baseline + metrics.actualBoundingBoxDescent * scale;
          if (Number.isFinite(top) && Number.isFinite(bottom) && bottom > top) {
            inkTop = Math.min(inkTop,top); inkBottom = Math.max(inkBottom,bottom);
          }
        }
      }
    }
    let status = 'measured';
    if (missing || !Number.isFinite(inkTop) || !Number.isFinite(inkBottom)) {
      status = 'unavailable';
      if (label.style.getPropertyValue('--inscription-ink-shift-y')) label.style.removeProperty('--inscription-ink-shift-y');
    } else {
      const host = label.getBoundingClientRect();
      // Both centers include the same current own transform and parent translate.
      // Their difference is therefore an intrinsic ink bias, without a reset tug.
      const bias = (inkTop + inkBottom - host.top - host.bottom) / 2;
      const shift = (-bias).toFixed(3) + 'px';
      if (label.style.getPropertyValue('--inscription-ink-shift-y') !== shift) {
        label.style.setProperty('--inscription-ink-shift-y',shift);
      }
      const safeHeight = picture.height * (spec.safeBox[3] - spec.safeBox[1]) / 100;
      if (inkBottom - inkTop > safeHeight + .05) status = 'oversize';
    }
    if (label.dataset.opticalCenterStatus !== status) label.dataset.opticalCenterStatus = status;
  }
}

function syncWideArtGeometry() {
  if (wideArt.hidden || artFrame.hidden) return;
  const center = artFrame.getBoundingClientRect(), scene = scenePanel.getBoundingClientRect();
  if (center.width < 1 || center.height < 1) return;
  const scale = Number(wideArt.dataset.wideScale) || i18n.WIDE_SCALE;
  wideArt.style.setProperty('--wide-art-x',(center.left - scene.left + center.width / 2).toFixed(2) + 'px');
  wideArt.style.setProperty('--wide-art-y',(center.top - scene.top + center.height / 2).toFixed(2) + 'px');
  wideArt.style.setProperty('--wide-art-w',(center.width * scale).toFixed(2) + 'px');
  wideArt.style.setProperty('--wide-art-h',center.height.toFixed(2) + 'px');
  artFrame.style.setProperty('--wide-scale',String(scale));
}
function queueArtworkGeometry() {
  if (geometryQueued) return;
  geometryQueued = true;
  requestAnimationFrame(() => {
    geometryQueued = false; syncWideArtGeometry();
    applyTeachingArtLayout(scenePanel.classList.contains('has-wide-art') && !wideArt.hidden);
    applySceneArtResponsiveLayout();
    syncEndArrowAvoidance();
    alignSceneArtInk();
  });
}
function clearWideArt() {
  wideArt.hidden = true;
  scenePanel.classList.remove('has-wide-art'); document.body.classList.remove('ag-has-wide-art');
  renderSceneArtLabels(false);
}
async function revealWideArt() {
  const request = wideRequest, source = currentWideKey;
  if (!source || wideArt.getAttribute('src') !== source || !wideArt.complete || !wideArt.naturalWidth) return;
  try { if (typeof wideArt.decode === 'function') await wideArt.decode(); }
  catch { if (request === wideRequest) clearWideArt(); return; }
  if (request !== wideRequest || source !== currentWideKey || wideArt.getAttribute('src') !== source) return;
  wideArt.hidden = false;
  scenePanel.classList.add('has-wide-art'); document.body.classList.add('ag-has-wide-art');
  renderSceneArtLabels(true); syncWideArtGeometry();
}
function syncWideArtForCurrentImage(image) {
  currentWideImage = image || '';
  const source = image && i18n ? i18n.getWideSrc(image) : '';
  window.SutraZenWideArtwork.expect(wideArt,source,{scene:scenePanel,lang:activeLang,retry:()=>syncWideArtForCurrentImage(currentWideImage)});
  wideArt.dataset.wideScale = String(i18n?.getWideScale(image) || 1);
  currentWideKey = source; wideRequest += 1;
  if (!source) { clearWideArt(); return; }
  if (wideArt.getAttribute('src') !== source) { clearWideArt(); wideArt.src = source; }
  else if (wideArt.complete && wideArt.naturalWidth > 0) revealWideArt();
  else clearWideArt();
}
wideArt.addEventListener('load',revealWideArt);
wideArt.addEventListener('error',clearWideArt);
art.addEventListener('load',queueArtworkGeometry);
new ResizeObserver(queueArtworkGeometry).observe(artFrame);
window.addEventListener('resize',queueArtworkGeometry);
window.visualViewport?.addEventListener('resize',queueArtworkGeometry);
document.fonts?.ready.then(queueArtworkGeometry);
document.fonts?.addEventListener('loadingdone',queueArtworkGeometry);

function syncSharedUIText() {
  if (!uiText) return;
  const restart = next.classList.contains('reader-restart'), text = restart ? uiText.restart : uiText.next;
  if (next.getAttribute('aria-label') !== text) next.setAttribute('aria-label',text);
  const label = next.querySelector('.portrait-label');
  if (label && label.textContent !== text + ' ') label.textContent = text + ' ';
  const toggle = $('#toggle-subtitles');
  if (toggle) {
    const action = toggle.getAttribute('aria-expanded') === 'false' ? uiText.openSubtitles : uiText.closeSubtitles;
    if (toggle.textContent !== action) toggle.textContent = action;
  }
  for (const [element,key] of [[scenePanel,'textAria'],[$('#caption'),'captionAria'],[$('.verse-body'),'verseAria']]) {
    if (element?.hasAttribute('aria-label') && element.getAttribute('aria-label') !== uiText[key]) element.setAttribute('aria-label',uiText[key]);
  }
}
new MutationObserver(syncSharedUIText).observe($('.controls'),{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded','aria-label','class']});
new MutationObserver(syncSharedUIText).observe(scenePanel,{subtree:true,attributes:true,attributeFilter:['aria-label']});
document.addEventListener('DOMContentLoaded',syncSharedUIText);

// This book owns temporary parent rules for its ending and short Japanese S02.
const endArrowOwner = 'purities-' + Math.random().toString(36).slice(2);
const endArrowMarker = 'data-four-purities-end-owner';
const shortS02ArrowMarker = 'data-four-purities-s02-short-owner';
let endArrowHost = null, endArrowStyle = null;
function authorizedEndArrowHost() {
  try {
    if (window.parent === window || !window.frameElement) return null;
    const url = new URL(window.parent.location.href);
    if (url.origin !== location.origin || !url.pathname.endsWith('/game_antigravity/reader.html') ||
        url.searchParams.get('book') !== 'four-purities-six-recollections') return null;
    const host = window.parent.document;
    return host.getElementById('ag-reader-frame') === window.frameElement ? host : null;
  } catch { return null; }
}
function clearEndArrowAvoidance() {
  for (const marker of [endArrowMarker,shortS02ArrowMarker]) {
    if (endArrowHost?.documentElement.getAttribute(marker) === endArrowOwner) endArrowHost.documentElement.removeAttribute(marker);
  }
  if (endArrowStyle?.dataset.fourPuritiesEndArrows === endArrowOwner) endArrowStyle.remove();
  endArrowStyle = null; endArrowHost = null;
}
function syncEndArrowAvoidance() {
  const host = authorizedEndArrowHost(), ending = pages[current]?.scene === 'END';
  const shortS02 = ['zh-Hant','zh-Hans','ja'].includes(activeLang) && pages[current]?.scene === 'S02' &&
    scenePanel.classList.contains('has-wide-art') && !wideArt.hidden &&
    matchMedia('(orientation:landscape) and (max-height:380px)').matches;
  if (!host || (!ending && !shortS02)) { clearEndArrowAvoidance(); return; }
  if (endArrowHost && endArrowHost !== host) clearEndArrowAvoidance();
  endArrowHost = host;
  if (!endArrowStyle?.isConnected) {
    endArrowStyle = host.createElement('style');
    endArrowStyle.id = 'four-purities-end-arrows-' + endArrowOwner;
    endArrowStyle.dataset.fourPuritiesEndArrows = endArrowOwner;
    endArrowStyle.textContent = `@media (orientation:portrait) {
      html[${endArrowMarker}="${endArrowOwner}"] #ag-prev { --ag-prev-shift-y:-64px !important; }
      html[${endArrowMarker}="${endArrowOwner}"] #ag-next { --ag-next-shift-y:-64px !important; }
    }` + (['en','ja'].includes(activeLang) ? `
    @media (orientation:landscape) {
      html[${endArrowMarker}="${endArrowOwner}"] #ag-prev { --ag-prev-shift-y:64px !important; }
      html[${endArrowMarker}="${endArrowOwner}"] #ag-next { --ag-next-shift-y:64px !important; }
    }` : '') + (activeLang === 'en' ? `
    @media (orientation:landscape) and (max-height:380px) {
      html[${endArrowMarker}="${endArrowOwner}"] #ag-prev { --ag-prev-shift-y:-64px !important; }
      html[${endArrowMarker}="${endArrowOwner}"] #ag-next { --ag-next-shift-y:-64px !important; }
    }
    @media (orientation:landscape) and (min-width:900px) and (min-height:381px) {
      html[${endArrowMarker}="${endArrowOwner}"] #ag-prev { margin-left:-4px !important; --ag-prev-shift-y:60px !important; }
    }` : '') + (activeLang === 'ja' ? `
    @media (orientation:landscape) and (max-height:380px) {
      html[${shortS02ArrowMarker}="${endArrowOwner}"] #ag-next { --ag-next-shift-y:-28px !important; }
    }` : '') + (['zh-Hant','zh-Hans'].includes(activeLang) ? `
    @media (orientation:landscape) and (max-height:380px) {
      html[${shortS02ArrowMarker}="${endArrowOwner}"] #ag-reader-toc-btn { margin-top:-4px !important; }
    }` : '');
    host.head.append(endArrowStyle);
  }
  for (const [marker,active] of [[endArrowMarker,ending],[shortS02ArrowMarker,shortS02]]) {
    if (active && host.documentElement.getAttribute(marker) !== endArrowOwner) host.documentElement.setAttribute(marker,endArrowOwner);
    else if (!active && host.documentElement.getAttribute(marker) === endArrowOwner) host.documentElement.removeAttribute(marker);
  }
}
window.addEventListener('pagehide',clearEndArrowAvoidance);
window.addEventListener('pageshow',syncEndArrowAvoidance);

function syncDocumentControlSpace() {
  let bottom = 0, left = 0, right = 0;
  if (pages[current]?.afterword) {
    try {
      if (window.parent !== window) {
        const frame = window.frameElement.getBoundingClientRect();
        const content = scenePanel.getBoundingClientRect(), host = $('#narration').getBoundingClientRect();
        for (const id of ['ag-next','ag-auto-toggle','ag-pure-toggle','ag-scripture-band']) {
          const control = window.parent.document.getElementById(id);
          if (!control || control.hidden || !control.getClientRects().length || window.parent.getComputedStyle(control).visibility === 'hidden') continue;
          const rect = control.getBoundingClientRect();
          if (host.left + frame.left < rect.right && host.right + frame.left > rect.left) {
            if (id === 'ag-next' && !control.classList.contains('is-finish')) continue;
            const middle = frame.left + (host.left + host.right) / 2;
            if ((rect.left + rect.right) / 2 < middle) left = Math.max(left,rect.right - frame.left - host.left + 12);
            else right = Math.max(right,host.right + frame.left - rect.left + 12);
            if (rect.top > content.top + frame.top) bottom = Math.max(bottom,innerHeight + frame.top - rect.top + 12);
          }
        }
      }
    } catch { /* Standalone readers have no outer controls. */ }
  }
  for (const [name,value] of [['--document-control-bottom',bottom],['--document-control-start',left],['--afterword-finish-inset',right]]) {
    const nextValue = Math.max(0,value).toFixed(2) + 'px';
    if (page.style.getPropertyValue(name) !== nextValue) page.style.setProperty(name,nextValue);
  }
}
function queueDocumentControlSpace() {
  if (documentSpaceQueued) return;
  documentSpaceQueued = true;
  requestAnimationFrame(() => { documentSpaceQueued = false; syncDocumentControlSpace(); });
}
const parentControlObservers = [];
function disconnectParentControlObservers() {
  for (const observer of parentControlObservers) observer.disconnect();
  parentControlObservers.length = 0;
}
function watchParentControls() {
  disconnectParentControlObservers();
  try {
    if (window.parent !== window) for (const id of ['ag-next','ag-prev','ag-auto-toggle','ag-pure-toggle','ag-pure-exit','ag-scripture-band','ag-caption-band','ag-reader-topbar']) {
      const control = window.parent.document.getElementById(id); if (!control) continue;
      const resize = new ResizeObserver(queueDocumentControlSpace); resize.observe(control); parentControlObservers.push(resize);
      const mutation = new MutationObserver(queueDocumentControlSpace);
      mutation.observe(control,{attributes:true,attributeFilter:['class','style','hidden'],childList:true,subtree:true}); parentControlObservers.push(mutation);
    }
  } catch { /* Standalone readers have no outer controls. */ }
}
watchParentControls();
window.addEventListener('pagehide',disconnectParentControlObservers);
window.addEventListener('pageshow',() => { watchParentControls(); queueDocumentControlSpace(); });
window.addEventListener('resize',queueDocumentControlSpace);
window.addEventListener('scroll',queueDocumentControlSpace,{passive:true,capture:true});
window.visualViewport?.addEventListener('scroll',queueDocumentControlSpace);
document.fonts?.ready.then(queueDocumentControlSpace);


for (const scene of BOOK.scenes) {
  const localizedTitle = i18n ? i18n.getSceneTitle(scene.id, activeLang, scene.title) : scene.title;
  select.add(new Option(['afterword', 'END'].includes(scene.id) ? localizedTitle : `${scene.id.slice(1)} · ${localizedTitle}`, scene.id));
}
$('.controls').hidden = false;
$('#hint').hidden = false;
let saved = 0;
try { saved = Number(sessionStorage.getItem(storageKey) || 0); } catch {}
showPage(Number.isInteger(saved) && pages[saved] ? saved : 0);

previous.onclick = () => showPage(current - 1);
next.onclick = () => showPage(current + 1);
select.onchange = () => showPage(sceneStarts.get(select.value));
function prepareVerseDialog() {
  $('#dialog-verse').textContent = verse.textContent;
  $('#dialog-source').hidden = sourceLink.hidden;
  if (!sourceLink.hidden) setSourceURL($('#dialog-source'),sourceLink.getAttribute('href'));
  else $('#dialog-source').removeAttribute('href');
}
$('#open-verse').onclick = () => {
  prepareVerseDialog();
  verseDialog.showModal();
  $('.verse-scroll').scrollTop = 0;
};
const readingText = 'select,input,textarea,.verse-body,.verse-scroll';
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
