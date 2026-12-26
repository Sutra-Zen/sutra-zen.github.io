// The original scenes and embedded previewImages remain in index.html. Page
// breaks always follow those canonical pages, independent of the chosen language.
const i18n = window.SIX_SENSES_I18N;
const activeLang = i18n ? i18n.resolveLang() : 'zh-Hant';
const uiText = i18n ? i18n.getUI(activeLang) : null;
const localizedScenes = i18n ? i18n.getLocalizedScenes(scenes, activeLang) : scenes;
if (localizedScenes.length !== scenes.length || scenes.some((scene, i) => localizedScenes[i]?.pages?.length !== scene.pages.length)) {
  throw new Error('Six Senses translations must preserve all original scene and page indices.');
}
document.documentElement.lang = activeLang === 'zh-Hant' ? 'zh-Hant-TW' : activeLang;

function setUIText(selector, key) {
  const element = document.querySelector(selector);
  if (element && typeof uiText?.[key] === 'string') element.textContent = uiText[key];
}
if (uiText) {
  document.title = uiText.docTitle;
  for (const [selector, key] of [
    ['main.reader > h1', 'h1'], ['.top .portrait-label', 'backPortrait'],
    ['.top .landscape-only', 'backLandscape'], ['.top > span', 'brand'],
    ['.contents-label', 'contents'], ['#open-verse', 'openVerse'],
    ['#verse-title', 'openVerse'], ['#verse-dialog button[type="submit"]', 'close'],
    ['#source-link', 'sourceLink'], ['#dialog-source', 'sourceLink'],
    ['.reading-links a:first-child', 'readOriginal'], ['.reading-links a:last-child', 'backMap'],
    ['#hint', 'hint'],
  ]) setUIText(selector, key);
  const previousLabel = document.querySelector('#previous .portrait-label');
  const nextLabel = document.querySelector('#next .portrait-label');
  if (previousLabel) previousLabel.textContent = ' ' + uiText.prev;
  if (nextLabel) nextLabel.textContent = uiText.next + ' ';
  document.getElementById('previous').setAttribute('aria-label', uiText.prev);
  document.getElementById('next').setAttribute('aria-label', uiText.next);
  if (uiText.summaryAria) document.getElementById('art-summary').setAttribute('aria-label', uiText.summaryAria);
  if (uiText.overlayAria) document.getElementById('overlay-labels').setAttribute('aria-label', uiText.overlayAria);
  if (uiText.navigationAria) document.querySelector('.controls').setAttribute('aria-label', uiText.navigationAria);
  if (uiText.selectAria) document.querySelector('label[for="page-select"]').textContent = uiText.selectAria;
}

const pages = [];
const sceneStarts = scenes.map((baseScene, sceneIndex) => {
  const start = pages.length;
  baseScene.pages.forEach((basePage, scenePage) => {
    const entry = { ...basePage, ...localizedScenes[sceneIndex].pages[scenePage] };
    pages.push({ ...entry, sceneIndex, scenePage, lines: entry.caption ? entry.caption.split(/\n{2,}/) : [] });
  });
  return start;
});
if (pages.length !== 114) throw new Error('Six Senses requires its canonical 114 reading steps.');

const page = document.querySelector('.page');
const title = document.getElementById('page-title');
const scenePanel = title.parentElement;
const caption = document.getElementById('caption');
const art = document.getElementById('art');
const wideArt = document.getElementById('wide-art');
const artFrame = document.getElementById('art-frame');
const artLayer = document.getElementById('art-layer');
const artSceneLabels = document.getElementById('art-scene-labels');
const artSummary = document.getElementById('art-summary');
const scripture = document.querySelector('.scripture');
const sourceLink = document.getElementById('source-link');
const verse = document.getElementById('verse');
const verseBody = verse.parentElement;
const previous = document.getElementById('previous');
const next = document.getElementById('next');
const select = document.getElementById('page-select');
const positionText = document.getElementById('position-text');
const openVerse = document.getElementById('open-verse');
const verseDialog = document.getElementById('verse-dialog');
const dialogVerse = document.getElementById('dialog-verse');
const dialogSource = document.getElementById('dialog-source');
const landscape = matchMedia('(orientation: landscape)');
const warmed = new Set();
const originalTeachingStyles = new WeakMap();
const teachingLayoutStyleProperties = ['left', 'top', 'color', 'text-shadow'];
const sceneArtLabelSpecs = new WeakMap();
let sceneArtFitQueued = false;
let current = 0;
let currentWideKey = '';
let currentWideSceneKey = '';
let currentImageRatio = 1.5;
let bodyCaptionParentObserver = null;

function syncBodyCaptionClearance() {
  let active = false;
  try {
    active = parent !== window && parent.document.getElementById('ag-reader-frame')?.contentWindow === window &&
      parent.document.body.dataset.pure !== 'true' && currentWideSceneKey === 'body' && !wideArt.hidden;
  } catch {}
  if (document.body.hasAttribute('data-six-body-caption-clearance') !== active) {
    document.body.toggleAttribute('data-six-body-caption-clearance', active);
  }
}

function watchBodyCaptionClearance() {
  bodyCaptionParentObserver?.disconnect();
  bodyCaptionParentObserver = null;
  try {
    if (parent !== window && parent.document.getElementById('ag-reader-frame')?.contentWindow === window) {
      bodyCaptionParentObserver = new MutationObserver(syncBodyCaptionClearance);
      bodyCaptionParentObserver.observe(parent.document.body, { attributes: true, attributeFilter: ['data-pure'] });
    }
  } catch {}
  syncBodyCaptionClearance();
}
window.addEventListener('pageshow', watchBodyCaptionClearance);
window.addEventListener('pagehide', () => {
  bodyCaptionParentObserver?.disconnect();
  bodyCaptionParentObserver = null;
  document.body.removeAttribute('data-six-body-caption-clearance');
});
watchBodyCaptionClearance();

function makeCaptionLine(line) {
  const paragraph = document.createElement('p');
  paragraph.textContent = line;
  return paragraph;
}

function makePageCaptionLine(line, entry) {
  const paragraph = makeCaptionLine(line);
  const provider = '東京大学 SAT 大正新脩大蔵経';
  const offset = line.indexOf(provider);
  if (activeLang === 'ja' && entry.sceneIndex === 14 &&
      entry.source === 'https://21dzk.l.u-tokyo.ac.jp/SAT/' && offset >= 0) {
    const link = document.createElement('a');
    link.id = 'editorial-source-link';
    link.textContent = provider;
    setSourceURL(link, entry.source);
    paragraph.replaceChildren(line.slice(0, offset), link, line.slice(offset + provider.length));
  }
  return paragraph;
}

function setSourceURL(element, source) {
  if (!source) return;
  element.href = source;
  if (activeLang === 'zh-Hant' || activeLang === 'zh-Hans') {
    // Preserve the original direct source link's parent target and the
    // original scripture dialog's ordinary same-document navigation.
    if (element === sourceLink) element.target = '_parent';
    else element.removeAttribute('target');
    element.removeAttribute('rel');
  } else if (/^https?:\/\//.test(source)) {
    element.target = '_blank';
    element.rel = 'noopener noreferrer';
  } else {
    element.removeAttribute('target');
    element.removeAttribute('rel');
  }
}

function overlayKind(original) {
  if (/觸生/.test(original)) return 'contact-result';
  if (/識/.test(original)) return 'consciousness';
  if (/界/.test(original)) return 'field';
  return 'term';
}

function renderPageOverlays(entry, scene) {
  const host = document.getElementById('overlay-labels');
  const originals = scenes[entry.sceneIndex].pages[entry.scenePage].overlays || [];
  host.replaceChildren(...(entry.overlays || []).map((item, index) => {
    const label = document.createElement('span');
    if (item.html) label.innerHTML = item.html;
    else label.textContent = item.text;
    label.dataset.sourceLabel = originals[index]?.text || item.text;
    label.dataset.labelKind = overlayKind(label.dataset.sourceLabel);
    if (scene.windowLayout && item.window !== undefined) {
      const layout = scene.windowLayout, column = layout.windows[item.window];
      label.className = 'window-label';
      label.dataset.window = String(item.window);
      label.dataset.row = item.row;
      label.style.cssText = `left:${column.centerX}%;top:${layout.rows[item.row]}%;font-size:clamp(${layout.minFontPx}px,${layout.fontSizeCqw}cqw,${layout.maxFontPx}px)`;
    } else {
      label.style.cssText = `left:${item.x}%;top:${item.y}%;font-size:${item.size}cqw`;
      label.style.setProperty('--original-overlay-size', `${item.size}cqw`);
    }
    originalTeachingStyles.set(label, Object.fromEntries(teachingLayoutStyleProperties.map(property => [
      property, [label.style.getPropertyValue(property), label.style.getPropertyPriority(property)],
    ])));
    return label;
  }));
}

function applyTeachingArtLayout(sceneKey, visible) {
  const labels = document.querySelectorAll('#overlay-labels > span');
  const canDerive = visible && sceneKey && !wideArt.hidden && wideArt.complete &&
    wideArt.naturalWidth > 0 && typeof i18n?.getTeachingArtLayout === 'function';
  for (const label of labels) {
    // Every successful wide render starts from the authored styles. Pending,
    // failed, and original-image renders therefore cannot inherit a new anchor
    // or a light text tone from a previously displayed plate.
    const original = originalTeachingStyles.get(label);
    if (!original) continue;
    for (const property of teachingLayoutStyleProperties) {
      const [value, priority] = original[property];
      if (value) label.style.setProperty(property, value, priority);
      else label.style.removeProperty(property);
    }
    delete label.dataset.teachingArtLayout;
    delete label.dataset.teachingArtTone;
    if (!canDerive) continue;
    const layout = i18n.getTeachingArtLayout(sceneKey, label.dataset.sourceLabel, activeLang);
    if (!layout || !Number.isFinite(layout.x) || !Number.isFinite(layout.y) ||
        layout.x < 0 || layout.x > 100 || layout.y < 0 || layout.y > 100) continue;
    label.style.left = `${layout.x}%`;
    label.style.top = `${layout.y}%`;
    label.dataset.teachingArtLayout = 'derived';
    if (layout.tone === 'light') label.dataset.teachingArtTone = 'light';
  }
}

function renderSceneArtLabels(sceneKey, visible) {
  syncBodyCaptionClearance();
  applyTeachingArtLayout(sceneKey, visible);
  if (!artSceneLabels) return;
  const items = visible && sceneKey && i18n ? i18n.getSceneArtLabels(sceneKey, activeLang) : [];
  artSceneLabels.replaceChildren(...items.map(item => {
    const label = document.createElement('span');
    // Existing shared readers already recognize .art-label for safe placement.
    label.className = `scene-art-label art-label scene-art-label--${item.kind || 'sign'}`;
    if (item.id) label.dataset.artLabel = item.id;
    label.style.left = `${item.left}%`;
    label.style.top = `${item.top}%`;
    label.style.fontSize = `${item.size}cqw`;
    if (item.rot) label.style.setProperty('--rot', `${item.rot}deg`);
    if (item.width) label.style.maxWidth = `${item.width}cqw`;
    if (item.html) label.innerHTML = item.html;
    else label.textContent = item.text || '';
    sceneArtLabelSpecs.set(label, {
      fontSize: label.style.getPropertyValue('font-size'),
      fontPriority: label.style.getPropertyPriority('font-size'),
      safeBox: Array.isArray(item.safeBox) ? [...item.safeBox] : null,
    });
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
    // Restore cqw and its original priority on every pass. The computed start
    // size also honors authored CSS, including the happy bubble's !important.
    if (spec.fontSize) label.style.setProperty('font-size', spec.fontSize, spec.fontPriority);
    else label.style.removeProperty('font-size');
    delete label.dataset.artFit;
    delete label.dataset.artFitFont;
    const box = spec.safeBox;
    if (!box || box.length !== 4 || !box.every(Number.isFinite) ||
        box[2] <= box[0] || box[3] <= box[1]) continue;
    const padding = Math.min(1, artBounds.width * (box[2] - box[0]) / 500,
      artBounds.height * (box[3] - box[1]) / 500);
    const safeWidth = artBounds.width * (box[2] - box[0]) / 100 - padding * 2;
    const safeHeight = artBounds.height * (box[3] - box[1]) / 100 - padding * 2;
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

function syncWideArtGeometry() {
  if (!wideArt || wideArt.hidden || !artFrame || !scenePanel) return;
  const fr = artFrame.getBoundingClientRect(), sr = scenePanel.getBoundingClientRect();
  if (fr.width < 4 || fr.height < 4) return;
  const scale = Number(wideArt.dataset.wideScale) || 2612 / (1080 * currentImageRatio);
  const imageRect = artLayer.getBoundingClientRect();
  // Use the same actual central image as the panel masks and teaching labels.
  const center = imageRect.width > 0 && imageRect.height > 0 ? imageRect : fr;
  wideArt.style.setProperty('--wide-art-x', `${(center.left - sr.left + center.width / 2).toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-y', `${(center.top - sr.top + center.height / 2).toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-w', `${(center.width * scale).toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-h', `${center.height.toFixed(2)}px`);
}

function clearWideArt() {
  wideArt.hidden = true;
  scenePanel.classList.remove('has-wide-art');
  document.body.classList.remove('ag-has-wide-art');
  renderSceneArtLabels('', false);
}

function syncWideArtForCurrentImage(imageName, ratio) {
  if (!wideArt || !i18n) return;
  currentImageRatio = ratio || 1.5;
  const hasArt = !artFrame.hidden && Boolean(imageName);
  const wideSrc = hasArt ? i18n.getWideSrc(imageName) : '';
  window.SutraZenWideArtwork.expect(wideArt,wideSrc,{scene:scenePanel,lang:activeLang,retry:()=>syncWideArtForCurrentImage(currentWideSceneKey,currentImageRatio)});
  currentWideSceneKey = imageName ? imageName.split('.')[0] : '';
  const scale = i18n.getWideScale?.(imageName, currentImageRatio) || 2612 / (1080 * currentImageRatio);
  wideArt.dataset.wideScale = String(scale);
  if (!wideSrc) {
    currentWideKey = '';
    clearWideArt();
    return;
  }
  currentWideKey = wideSrc;
  if (wideArt.getAttribute('src') !== wideSrc) {
    clearWideArt();
    wideArt.src = wideSrc;
    // Only the approved decoded wide plate is allowed to paint.
  } else if (wideArt.complete && wideArt.naturalWidth > 0) {
    wideArt.hidden = false;
    scenePanel.classList.add('has-wide-art');
    document.body.classList.add('ag-has-wide-art');
    renderSceneArtLabels(currentWideSceneKey, true);
    syncWideArtGeometry();
  }
}

if (wideArt) {
  wideArt.addEventListener('load', () => {
    if (wideArt.getAttribute('src') !== currentWideKey || wideArt.naturalWidth <= 0) return;
    wideArt.hidden = false;
    scenePanel.classList.add('has-wide-art');
    document.body.classList.add('ag-has-wide-art');
    renderSceneArtLabels(currentWideSceneKey, true);
    syncWideArtGeometry();
  });
  wideArt.addEventListener('error', clearWideArt);
}
if (typeof ResizeObserver === 'function') {
  const artResizeObserver = new ResizeObserver(() => {
    requestAnimationFrame(syncWideArtGeometry);
    queueSceneArtLabelFit();
  });
  artResizeObserver.observe(artFrame);
  artResizeObserver.observe(artLayer);
}
window.addEventListener('resize', () => {
  requestAnimationFrame(syncWideArtGeometry);
  queueSceneArtLabelFit();
});
art.addEventListener('load', () => requestAnimationFrame(syncWideArtGeometry));
document.fonts?.ready.then(queueSceneArtLabelFit);
document.fonts?.addEventListener('loadingdone', queueSceneArtLabelFit);

function showPage(index) {
  const entry = pages[index];
  if (!entry) return;
  const scene = { ...localizedScenes[entry.sceneIndex] };
  if (entry.image) scene.image = entry.image;
  document.querySelector('.reader').style.setProperty('--art-ratio', String(scene.ratio || 1.5));
  page.classList.toggle('baked-scene', Boolean(entry.baked));
  renderPageOverlays(entry, scene);
  current = index;
  if (history.state?.bookPage !== index) {
    try { history.replaceState({ ...history.state, bookPage: index }, ''); } catch {}
  }
  title.textContent = scene.title;
  caption.hidden = entry.lines.length === 0;
  const isHeart = Boolean(scene.highlight);
  if (isHeart) {
    const variants = pages.filter(candidate => candidate.sceneIndex === entry.sceneIndex);
    caption.replaceChildren(...variants.map(variant => {
      const copy = document.createElement('div');
      copy.append(...variant.lines.map(makeCaptionLine));
      if (variant !== entry) {
        copy.className = 'caption-sizer';
        copy.setAttribute('aria-hidden', 'true');
      }
      return copy;
    }));
  } else caption.replaceChildren(...entry.lines.map(line => makePageCaptionLine(line, entry)));
  artFrame.hidden = !scene.image;
  artFrame.dataset.scene = scene.image?.split('.')[0] ?? '';
  artSummary.hidden = !scene.summary;
  artSummary.replaceChildren(...(scene.summary ?? []).map(makeCaptionLine));
  artSummary.scrollTop = 0;
  if (scene.image) {
    const image = previewImages[scene.image];
    art.alt = scene.alt;
    window.SutraZenWideArtwork.useGeometry(art, image, scene.ratio || 1.5);
  }
  syncWideArtForCurrentImage(scene.image || '', scene.ratio || 1.5);
  page.classList.toggle('text-scene', !scene.image);
  page.classList.toggle('heart-scene', isHeart);
  if (isHeart) {
    if (title.parentElement !== verseBody) verseBody.prepend(title);
    verseBody.setAttribute('tabindex', '0');
    verseBody.setAttribute('role', 'region');
    verseBody.setAttribute('aria-label', uiText?.heartAria || '心經直書，從右往左讀，可橫向捲動');
  } else {
    if (title.parentElement !== scenePanel) scenePanel.prepend(title);
    verseBody.removeAttribute('tabindex');
    verseBody.removeAttribute('role');
    verseBody.removeAttribute('aria-label');
  }
  page.classList.toggle('summary-scene', Boolean(scene.summary));
  page.classList.toggle('document-scene', Boolean(scene.summary));
  const verseText = scene.heart ?? entry.verse;
  if (verse.textContent !== verseText) {
    verse.textContent = verseText;
    if (scene.highlight) {
      const offset = verseText.indexOf(scene.highlight);
      if (offset >= 0) {
        const emphasis = document.createElement('strong');
        emphasis.className = 'verse-highlight';
        emphasis.textContent = scene.highlight;
        verse.replaceChildren(verseText.slice(0, offset), emphasis, verseText.slice(offset + scene.highlight.length));
      }
    }
  }
  const sourceHasVerse = activeLang === 'zh-Hant' ? Boolean(entry.verse) : Boolean(verseText);
  const hasEditorialReference = activeLang === 'ja' && entry.sceneIndex === 14 &&
    entry.source === 'https://21dzk.l.u-tokyo.ac.jp/SAT/';
  sourceLink.hidden = !entry.source || !(sourceHasVerse || hasEditorialReference);
  setSourceURL(sourceLink, entry.source);
  scripture.hidden = !verseText;
  openVerse.hidden = !scene.image || !entry.verse;
  previous.disabled = index === 0;
  next.disabled = index === pages.length - 1;
  select.value = String(entry.sceneIndex);
  positionText.textContent = uiText ? uiText.pagePos(index + 1, pages.length) : (index + 1) + ' / ' + pages.length + ' 頁';
  SutraZenPanelFocus.update(artFrame, art, PANEL_FOCUS.scenes[entry.sceneIndex + 1], index - sceneStarts[entry.sceneIndex] + 1);
  if (window.scrollY) window.scrollTo(0, 0);
  const upcoming = localizedScenes[entry.sceneIndex + 1]?.image;
  if (upcoming && !warmed.has(upcoming)) {
    warmed.add(upcoming);

    const upcomingWide = i18n?.getWideSrc?.(upcoming);
    if (upcomingWide) new Image().src = upcomingWide;
  }
  requestAnimationFrame(syncWideArtGeometry);
}

localizedScenes.forEach((scene, index) => {
  select.add(new Option(uiText ? uiText.scenePrefix(index + 1, scene.title) : (index + 1) + ' 幕 · ' + scene.title, index));
});
document.querySelector('.controls').hidden = false;
document.getElementById('hint').hidden = false;
showPage(pages[history.state?.bookPage] ? history.state.bookPage : 0);
previous.addEventListener('click', () => showPage(current - 1));
next.addEventListener('click', () => showPage(current + 1));
select.addEventListener('change', () => showPage(sceneStarts[Number(select.value)]));
openVerse.addEventListener('click', () => {
  dialogVerse.textContent = verse.textContent;
  dialogSource.hidden = sourceLink.hidden;
  if (!sourceLink.hidden) setSourceURL(dialogSource, sourceLink.getAttribute('href'));
  verseDialog.showModal();
  verseDialog.querySelector('.verse-scroll').scrollTop = 0;
});
landscape.addEventListener('change', event => {
  if (!event.matches && verseDialog.open) verseDialog.close();
  requestAnimationFrame(syncWideArtGeometry);
});
document.addEventListener('keydown', event => {
  if (verseDialog.open || verseBody.contains(event.target) || artSummary.contains(event.target) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target === select) return;
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
  event.preventDefault();
  showPage(current + (event.key === 'ArrowRight' ? 1 : -1));
});
let touchStart;
page.addEventListener('touchstart', event => {
  if (event.touches.length !== 1 || event.target.closest('a, summary, #art-summary, .heart-scene .verse-body')) {
    touchStart = undefined;
    return;
  }
  const { clientX, clientY } = event.touches[0];
  touchStart = { x: clientX, y: clientY };
}, { passive: true });
page.addEventListener('touchcancel', () => { touchStart = undefined; });
page.addEventListener('touchend', event => {
  if (!touchStart) return;
  const { clientX, clientY } = event.changedTouches[0];
  const dx = clientX - touchStart.x, dy = clientY - touchStart.y;
  touchStart = undefined;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) showPage(current + (dx < 0 ? 1 : -1));
}, { passive: true });
