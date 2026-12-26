const i18n = window.FOUR_TRUTHS_I18N;
const activeLang = i18n ? i18n.resolveLang() : 'zh-Hant';
const uiText = i18n ? i18n.getUI(activeLang) : null;
const localizedScenes = i18n ? i18n.getLocalizedScenes(scenes, activeLang) : scenes;

document.documentElement.lang = activeLang === 'zh-Hant' ? 'zh-Hant-TW' : activeLang;
if (uiText) {
  document.title = uiText.docTitle;
  const topPortrait = document.querySelector('.top .portrait-label');
  const topLandscape = document.querySelector('.top .landscape-only');
  const topBrand = document.querySelector('.top > span');
  if (topPortrait) topPortrait.textContent = uiText.backPortrait;
  if (topLandscape) topLandscape.textContent = uiText.backLandscape;
  if (topBrand) topBrand.textContent = uiText.brand;
  const prevLbl = document.querySelector('#previous .portrait-label');
  const nextLbl = document.querySelector('#next .portrait-label');
  const prevBtnEl = document.getElementById('previous');
  const nextBtnEl = document.getElementById('next');
  if (prevLbl) prevLbl.textContent = ' ' + uiText.prev;
  if (nextLbl) nextLbl.textContent = uiText.next + ' ';
  if (prevBtnEl) prevBtnEl.setAttribute('aria-label', uiText.prev);
  if (nextBtnEl) nextBtnEl.setAttribute('aria-label', uiText.next);
  const contentsLbl = document.querySelector('.contents-label');
  if (contentsLbl) contentsLbl.textContent = uiText.contents;
  const openVerseEl = document.getElementById('open-verse');
  if (openVerseEl) openVerseEl.textContent = uiText.openVerse;
  const verseTitleEl = document.getElementById('verse-title');
  if (verseTitleEl) verseTitleEl.textContent = uiText.openVerse;
  const closeBtnEl = document.querySelector('#verse-dialog button[type="submit"]');
  if (closeBtnEl) closeBtnEl.textContent = uiText.close;
  const srcLinkEl = document.getElementById('source-link');
  const dlgSrcEl = document.getElementById('dialog-source');
  if (srcLinkEl) srcLinkEl.textContent = uiText.sourceLink;
  if (dlgSrcEl) dlgSrcEl.textContent = uiText.sourceLink;
  const readingLinks = document.querySelectorAll('.reading-links a');
  if (readingLinks[0]) readingLinks[0].textContent = uiText.readOriginal;
  if (readingLinks[1]) readingLinks[1].textContent = uiText.backMap;
  const hintEl = document.getElementById('hint');
  if (hintEl) hintEl.textContent = uiText.hint;
}

// Compute canonical page breaks from base scenes so every language keeps the exact 30-page index.
const pages = [];
const sceneStarts = scenes.map((baseScene, sceneIndex) => {
  const start = pages.length;
  let indices = [];
  let baseLines = [];
  baseScene.subtitles.forEach((subtitle, subIdx) => {
    if (baseLines.length && (baseLines.length === 2 || baseLines.join('').length + subtitle.length > 64)) {
      pages.push({
        sceneIndex,
        lines: indices.map(i => localizedScenes[sceneIndex].subtitles[i] ?? baseScene.subtitles[i]),
      });
      indices = [];
      baseLines = [];
    }
    indices.push(subIdx);
    baseLines.push(subtitle);
  });
  pages.push({
    sceneIndex,
    lines: indices.map(i => localizedScenes[sceneIndex].subtitles[i] ?? baseScene.subtitles[i]),
  });
  return start;
});

const page = document.querySelector('.page');
const title = document.getElementById('page-title');
const scenePanel = title.parentElement;
const caption = document.getElementById('caption');
const art = document.getElementById('art');
const wideArt = document.getElementById('wide-art');
const artFrame = document.getElementById('art-frame');
const artSceneLabels = document.getElementById('art-scene-labels');
const artLabel = document.getElementById('art-label');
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
let current = 0;
let currentWideKey = '';

function makeCaptionLine(line) {
  const paragraph = document.createElement('p');
  paragraph.textContent = line;
  return paragraph;
}

function getEffectiveImageName() {
  const src = window.SutraZenWideArtwork.originalSource(art);
  const clean = src.split('?')[0];
  const parts = clean.split('/');
  return parts[parts.length - 1] || '';
}

function renderSceneArtLabels(sceneKey) {
  if (!artSceneLabels || !i18n) return;
  const items = i18n.getSceneArtLabels(sceneKey, activeLang);
  if (!items.length) {
    artSceneLabels.replaceChildren();
    artSceneLabels.hidden = true;
    return;
  }
  const nodes = items.map(item => {
    const el = document.createElement('span');
    el.className = `scene-art-label scene-art-label--${item.kind}`;
    el.style.left = `${item.left}%`;
    el.style.top = `${item.top}%`;
    el.style.fontSize = `${item.size}cqw`;
    if (item.rot) el.style.setProperty('--rot', `${item.rot}deg`);
    el.innerHTML = item.html;
    return el;
  });
  artSceneLabels.replaceChildren(...nodes);
  artSceneLabels.hidden = false;
}

function syncWideArtGeometry() {
  if (!wideArt || !artFrame || !scenePanel || wideArt.hidden) return;
  const fr = artFrame.getBoundingClientRect();
  const sr = scenePanel.getBoundingClientRect();
  if (fr.width < 4 || fr.height < 4) return;
  const scale = i18n ? i18n.WIDE_SCALE : 1.35;
  const cx = fr.left - sr.left + fr.width / 2;
  const cy = fr.top - sr.top + fr.height / 2;
  wideArt.style.setProperty('--wide-art-x', `${cx.toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-y', `${cy.toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-w', `${(fr.width * scale).toFixed(2)}px`);
  wideArt.style.setProperty('--wide-art-h', `${fr.height.toFixed(2)}px`);
}

const WIDE_ART_VERSION = 'hd-20261226-1';
function getWideArtSrc(wideName) {
  if (!wideName) return '';
  return 'images/wide/' + wideName + (wideName === 'footprints.jpg' ? '' : '?v=' + WIDE_ART_VERSION);
}

function syncWideArtForCurrentImage() {
  if (!wideArt || !i18n) return;
  const imgName = getEffectiveImageName();
  const wideName = imgName.replace(/\.webp$/i, '.jpg');
  const hasArt = !artFrame.hidden && Boolean(imgName);
  const hasWide = hasArt && i18n.WIDE_IMAGES.has(wideName);
  const wideSrc = hasWide ? getWideArtSrc(wideName) : '';
  window.SutraZenWideArtwork.expect(wideArt, wideSrc, { scene: scenePanel, lang: activeLang, retry: syncWideArtForCurrentImage });
  const sceneKey = imgName.split('.')[0] || '';
  if (artFrame.dataset.scene !== sceneKey && sceneKey) {
    artFrame.dataset.scene = sceneKey;
  }
  renderSceneArtLabels(hasWide ? sceneKey : '');

  if (!hasWide) {
    currentWideKey = '';
    wideArt.hidden = true;
    scenePanel.classList.remove('has-wide-art');
    document.body.classList.remove('ag-has-wide-art');
    return;
  }

  currentWideKey = wideSrc;
  wideArt.hidden = false;
  syncWideArtGeometry();

  if (wideArt.getAttribute('src') !== wideSrc) {
    scenePanel.classList.remove('has-wide-art');
    document.body.classList.remove('ag-has-wide-art');
    wideArt.src = wideSrc;
  } else if (wideArt.complete && wideArt.naturalWidth > 0) {
    scenePanel.classList.add('has-wide-art');
    document.body.classList.add('ag-has-wide-art');
  }
}

if (wideArt) {
  wideArt.addEventListener('load', () => {
    if (wideArt.getAttribute('src') === currentWideKey && wideArt.naturalWidth > 0) {
      scenePanel.classList.add('has-wide-art');
      document.body.classList.add('ag-has-wide-art');
      syncWideArtGeometry();
    }
  });
  wideArt.addEventListener('error', () => {
    wideArt.hidden = true;
    scenePanel.classList.remove('has-wide-art');
    document.body.classList.remove('ag-has-wide-art');
  });
}

if (typeof ResizeObserver === 'function' && artFrame) {
  new ResizeObserver(() => requestAnimationFrame(syncWideArtGeometry)).observe(artFrame);
}
window.addEventListener('resize', () => requestAnimationFrame(syncWideArtGeometry));
if (art) {
  new MutationObserver(() => syncWideArtForCurrentImage()).observe(art, {
    attributes: true,
    attributeFilter: ['src'],
  });
}

// Source-action ownership stays inside this book and retires on every other page.
function createRelatedPaliSourceActions(bookId, getCurrent) {
  if (!['en', 'ja'].includes(activeLang)) return { sync() {} };
  const nativeRecords = new Map([sourceLink, dialogSource].map(element => [element, {
    text: element.textContent, aria: element.getAttribute('aria-label'), ownText: null, ownAria: null,
  }]));
  let observer = null, parentRecord = null, frame = 0, connected = false;
  const restore = (element, record) => {
    if (element.textContent === record.ownText) element.textContent = record.text;
    if (element.getAttribute('aria-label') === record.ownAria) {
      if (record.aria === null) element.removeAttribute('aria-label');
      else element.setAttribute('aria-label', record.aria);
    }
    record.ownText = null; record.ownAria = null;
  };
  const own = (element, record, text, aria) => {
    record.ownText = text; record.ownAria = aria;
    if (element.textContent !== text) element.textContent = text;
    if (element.getAttribute('aria-label') !== aria) element.setAttribute('aria-label', aria);
  };
  const canonical = (value, expected) => {
    try {
      const actual = new URL(value, location.href), target = new URL(expected, location.href);
      return actual.origin === 'https://suttacentral.net' && actual.origin === target.origin && actual.pathname === target.pathname;
    } catch { return false; }
  };
  const parentAction = () => {
    try {
      const url = new URL(parent.location.href);
      if (parent !== window && url.origin === location.origin && url.pathname.endsWith('/game_antigravity/reader.html') && url.searchParams.get('book') === bookId) return parent.document.getElementById('ag-sheet-source');
    } catch {}
    return null;
  };
  function retireParent() {
    if (parentRecord) restore(parentRecord.element, parentRecord);
    parentRecord = null;
  }
  function sync() {
    if (!connected) return;
    const state = getCurrent();
    for (const [element, record] of nativeRecords) {
      if (state.related) own(element, record, state.label, state.label);
      else restore(element, record);
    }
    // The shared reader reads this hidden host before the native dialog opens.
    // Keep its current source and exact existing quote markup synchronized.
    dialogSource.hidden = sourceLink.hidden;
    for (const name of ['href', 'target', 'rel']) {
      const value = sourceLink.hidden ? null : sourceLink.getAttribute(name);
      if (value === null) dialogSource.removeAttribute(name);
      else if (dialogSource.getAttribute(name) !== value) dialogSource.setAttribute(name, value);
    }
    if (dialogVerse.innerHTML !== verse.innerHTML) dialogVerse.innerHTML = verse.innerHTML;
    const element = parentAction();
    if (!state.related || !element || !canonical(element.getAttribute('href'), state.href)) { retireParent(); return; }
    if (parentRecord?.element !== element) {
      retireParent();
      parentRecord = { element, text: element.textContent, aria: element.getAttribute('aria-label'), ownText: null, ownAria: null };
    }
    own(element, parentRecord, state.label + ' ↗', state.label);
  }
  function schedule() {
    if (!connected || frame) return;
    frame = requestAnimationFrame(() => { frame = 0; sync(); });
  }
  function cleanup() {
    connected = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    observer?.disconnect(); observer = null;
    retireParent();
    for (const [element, record] of nativeRecords) restore(element, record);
  }
  function reconnect() {
    cleanup();
    connected = true;
    const element = parentAction();
    if (element) {
      observer = new MutationObserver(schedule);
      observer.observe(element, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['href', 'aria-label'] });
    }
    schedule();
  }
  window.addEventListener('pagehide', cleanup);
  window.addEventListener('pageshow', reconnect);
  reconnect();
  return { sync };
}

const relatedSourceActions = createRelatedPaliSourceActions('four-truths', () => {
  const entry = pages[current], scene = localizedScenes[entry.sceneIndex];
  const href = scene.source || '';
  const prefix = String(scene.verse || '').split(String.fromCharCode(10))[0];
  const expected = 'https://suttacentral.net/sn56.11/' + (activeLang === 'en' ? 'en/sujato' : 'jpn/kansai');
  const related = ['en', 'ja'].includes(activeLang) && /^(?:SN 56\.11|相応部56\.11)/.test(prefix) && /related Pāli discourse for EA 25\.1|『増一阿含経』25\.1の関連パーリ経文/.test(prefix) && href === expected;
  return { related, href: expected, label: activeLang === 'en' ? 'Related Pāli text · SN 56.11' : '関連パーリ経文 · SN 56.11' };
});

function showPage(index) {
  const entry = pages[index];
  if (!entry) return;
  const scene = localizedScenes[entry.sceneIndex];
  current = index;
  if (history.state?.bookPage !== index) {
    history.replaceState({ ...history.state, bookPage: index }, '');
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
  } else {
    caption.replaceChildren(...entry.lines.map(makeCaptionLine));
  }
  artFrame.hidden = !scene.image;
  artFrame.dataset.scene = scene.image?.split('.')[0] ?? '';
  artLabel.hidden = !scene.artLabel;
  artLabel.innerHTML = scene.artLabel ?? '';
  if (scene.image) {
    // The game has always used the Elephant Doctor for this resource scene.
    // Choose its approved wide plate before requesting any image, rather than
    // letting the parent replace an already-loaded original resource preview.
    let inGameReader = false;
    try { inGameReader = parent !== window && parent.location.origin === location.origin && parent.location.pathname.endsWith('/game_antigravity/reader.html'); } catch {}
    const key = scene.image === 'related.jpg' && inGameReader ? 'path.webp' : scene.image;
    const image = 'images/' + key;
    const dimensions = { 'burden.jpg':[1376,768], 'chains.jpg':[1376,768], 'chase.webp':[2752,1536], 'footprints.webp':[2752,1536], 'insight.jpg':[1376,768], 'path.webp':[2752,1536], 'peace.jpg':[1536,857], 'rain.jpg':[1536,857], 'related.jpg':[1536,458] }[key];
    art.alt = key === 'path.webp' && scene.image === 'related.jpg' ? '大象醫生拿著卷軸，小貓站在一旁，右側有通往山頂的蓮花階梯。' : scene.alt;
    if (key === 'related.jpg') window.SutraZenWideArtwork.useResourceIllustration(art, image, dimensions);
    else window.SutraZenWideArtwork.useGeometry(art, image, dimensions);
  }
  syncWideArtForCurrentImage();
  page.classList.toggle('text-scene', !scene.image);
  page.classList.toggle('heart-scene', isHeart);
  if (isHeart) {
    if (title.parentElement !== verseBody) verseBody.prepend(title);
    verseBody.setAttribute('tabindex', '0');
    verseBody.setAttribute('role', 'region');
    verseBody.setAttribute(
      'aria-label',
      activeLang === 'en' ? 'Heart Sutra text, scrollable' : '心經直書，從右往左讀，可橫向捲動',
    );
  } else {
    if (title.parentElement !== scenePanel) scenePanel.prepend(title);
    verseBody.removeAttribute('tabindex');
    verseBody.removeAttribute('role');
    verseBody.removeAttribute('aria-label');
  }
  page.classList.toggle('labeled-scene', Boolean(scene.artLabel));
  page.classList.toggle('document-scene', entry.sceneIndex >= 8);
  if (verse.textContent !== scene.verse) {
    verse.textContent = scene.verse;
    if (scene.highlight) {
      const offset = scene.verse.indexOf(scene.highlight);
      if (offset >= 0) {
        const emphasis = document.createElement('strong');
        emphasis.className = 'verse-highlight';
        emphasis.textContent = scene.highlight;
        verse.replaceChildren(scene.verse.slice(0, offset), emphasis, scene.verse.slice(offset + scene.highlight.length));
      }
    }
  }
  sourceLink.hidden = !scene.source;
  if (scene.source) {
    sourceLink.href = scene.source;
    if (/^https?:\/\//.test(scene.source)) {
      sourceLink.target = '_blank';
      sourceLink.rel = 'noopener noreferrer';
    } else {
      sourceLink.removeAttribute('target');
      sourceLink.removeAttribute('rel');
    }
  }
  relatedSourceActions.sync();
  openVerse.hidden = !scene.image;
  previous.disabled = index === 0;
  next.disabled = index === pages.length - 1;
  select.value = String(entry.sceneIndex);
  positionText.textContent = uiText
    ? uiText.pagePos(index + 1, pages.length)
    : (index + 1) + ' / ' + pages.length + ' 頁';
  if (window.scrollY) window.scrollTo(0, 0);

  const upcoming = localizedScenes[entry.sceneIndex + 1]?.image;
  const upcomingWide = upcoming ? upcoming.replace(/\.webp$/i, '.jpg') : '';
  if (upcomingWide && !warmed.has(upcomingWide)) {
    warmed.add(upcomingWide);
    if (i18n?.WIDE_IMAGES?.has(upcomingWide)) {
      new Image().src = getWideArtSrc(upcomingWide);
    }
  }
  requestAnimationFrame(syncWideArtGeometry);
}

localizedScenes.forEach((scene, index) => {
  const label = uiText ? uiText.scenePrefix(index + 1, scene.title) : (index + 1) + ' 幕 · ' + scene.title;
  select.add(new Option(label, index));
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
  if (!sourceLink.hidden) {
    dialogSource.href = sourceLink.href;
    if (/^https?:\/\//.test(sourceLink.href)) {
      dialogSource.target = '_blank';
      dialogSource.rel = 'noopener noreferrer';
    } else {
      dialogSource.removeAttribute('target');
      dialogSource.removeAttribute('rel');
    }
  }
  verseDialog.showModal();
  verseDialog.querySelector('.verse-scroll').scrollTop = 0;
});
landscape.addEventListener('change', event => {
  if (!event.matches && verseDialog.open) verseDialog.close();
  requestAnimationFrame(syncWideArtGeometry);
});

document.addEventListener('keydown', event => {
  if (verseDialog.open || event.target === verseBody || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target === select) return;
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
  event.preventDefault();
  showPage(current + (event.key === 'ArrowRight' ? 1 : -1));
});

let touchStart;
page.addEventListener('touchstart', event => {
  if (event.touches.length !== 1 || event.target.closest('a, summary, .heart-scene .verse-body')) {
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
  const dx = clientX - touchStart.x;
  const dy = clientY - touchStart.y;
  touchStart = undefined;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    showPage(current + (dx < 0 ? 1 : -1));
  }
}, { passive: true });
