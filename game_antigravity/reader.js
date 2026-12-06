// Same-origin picture-book reader frame for game_antigravity.
// Loads the untouched original picture book without ?collection=1, enforces
// strict 1->14 eligibility, saves bookmarks to the canonical store, renders
// full-bleed cover/contain artwork + gradient subtitles, removes duplicate
// controls, and expands full scripture & source on tapping the bottom band.
import { store } from '../play/collection/store.js?v=joy-walk-game-1';
import { CATALOG } from '../play/collection/catalog.js?v=joy-walk-game-1';
import { canReadGameBook, canReviewGameBook, canCompleteGameBook, getGameBookAccess } from '../play/route/eligibility.js?v=joy-walk-game-1';
import { storyStore } from '../play/story/store.js?v=joy-walk-game-1';
import { entryComplete } from '../play/story/flow.js?v=joy-walk-game-1';
import { issueFirstCompletionReceipt } from '../play/story/completion-receipt.js?v=joy-walk-game-1';
import { EIGHTFOLD_BOOK_ID, EIGHTFOLD_CURRENT_STEPS } from '../play/collection/migrations.js?v=joy-walk-game-1';
import { initializeGameMusic } from '../play/audio/music.js?v=painted-world-game-1';
import { audioFx } from './audio-fx.js';
import { loadPrefs, savePrefs } from './prefs.js';

const $ = sel => document.querySelector(sel);
const params = new URLSearchParams(location.search);
const bookId = params.get('book');
const from = params.get('from') || 'map';
const booksById = new Map(CATALOG.map(b => [b.id, b]));
const catalogBase = new URL('../play/collection/catalog.js', import.meta.url);

const frameEl = $('#ag-reader-frame');
const backLink = $('#ag-reader-back');
const titleEl = $('#ag-reader-book-title');
const posEl = $('#ag-reader-pos');
const tocBtn = $('#ag-reader-toc-btn');
const fitToggle = $('#ag-fit-toggle');
const pureToggle = $('#ag-pure-toggle');
const pureExit = $('#ag-pure-exit');
const captionBand = $('#ag-caption-band');
const captionContent = $('#ag-caption-content');
const scriptureBand = $('#ag-scripture-band');
const scripturePreview = $('#ag-scripture-preview');
const prevBtn = $('#ag-prev');
const nextBtn = $('#ag-next');
const nextFinishText = nextBtn.querySelector('.ag-nav-arrow__finish');
const loadingEl = $('#ag-reader-loading');
const sheetDialog = $('#ag-scripture-sheet');
const sheetBook = $('#ag-sheet-book');
const sheetVerse = $('#ag-sheet-verse');
const sheetSource = $('#ag-sheet-source');
const tocDialog = $('#ag-toc-dialog');
const tocList = $('#ag-toc-list');

const book = booksById.get(bookId);
const initialSaved = store.get();

function returnHref() {
  if (from === 'shelf') return './shelf.html';
  if (from === 'city') return './city.html';
  return './index.html#map';
}

function returnLabel() {
  if (from === 'shelf') return '← 回到書架';
  if (from === 'city') return '← 回到城池';
  return '← 回到地圖';
}

// Enforce strict 1->14 mainline eligibility & required entry dialogue
if (!book || !canReadGameBook(book.id, initialSaved.completed)) {
  location.replace('./index.html#map');
  throw new Error('Book not eligible.');
}

const reviewing = params.get('review') === '1' || canReviewGameBook(book.id, initialSaved.completed);
if (!reviewing && !entryComplete(book.id, storyStore.get().seenSceneIds)) {
  location.replace('./index.html#map');
  throw new Error('Entry dialogue required before reading.');
}

document.title = `${book.title}｜佛陀的解憂之旅`;
titleEl.textContent = book.title;
sheetBook.textContent = `《${book.title}》`;
backLink.href = returnHref();
backLink.textContent = returnLabel();

// Optional reader background music
try {
  initializeGameMusic({ scene: 'reader' });
} catch {}

let fitMode = loadPrefs().readerFit === 'contain' ? 'contain' : 'cover';
let pureMode = false;
let currentState = { index: 0, total: book.totalSteps, illustrated: true };
let lastSavedIndex = -1;
let finishing = false;
let frameDoc = null;
let frameWin = null;
let innerObserver = null;

function applyFitUI() {
  document.body.dataset.fit = fitMode;
  fitToggle.textContent = fitMode === 'cover' ? '滿版圖' : '完整原圖';
  fitToggle.setAttribute('aria-pressed', String(fitMode === 'contain'));
  fitToggle.title = fitMode === 'cover' ? '目前為滿版插畫，點一下切換完整原圖' : '目前為完整原圖，點一下切換滿版插畫';
  layoutInnerArtwork();
}

function applyPureUI() {
  const effectivePure = pureMode && currentState.illustrated;
  document.body.dataset.pure = String(effectivePure);
  pureToggle.setAttribute('aria-pressed', String(effectivePure));
  pureExit.hidden = !effectivePure;
  requestAnimationFrame(avoidOverlayLabelCollisions);
}

fitToggle.addEventListener('click', () => {
  audioFx.unlock();
  audioFx.playSoftUi();
  fitMode = fitMode === 'cover' ? 'contain' : 'cover';
  savePrefs({ readerFit: fitMode });
  applyFitUI();
});

pureToggle.addEventListener('click', () => {
  audioFx.unlock();
  audioFx.playSoftUi();
  pureMode = !pureMode;
  applyPureUI();
});

pureExit.addEventListener('click', () => {
  audioFx.playSoftUi();
  pureMode = false;
  applyPureUI();
});

// CSS injected into the same-origin original book iframe
const INJECTED_CSS = `
  html, body {
    margin: 0 !important;
    padding: 0 !important;
    width: 100% !important;
    height: 100% !important;
    background: #0f1418 !important;
    overflow: hidden !important;
  }
  .top,
  .reading-links,
  #open-verse,
  #toggle-subtitles,
  .controls,
  .hint,
  #hint,
  #caption-sizer,
  #verse-dialog,
  #image-dialog {
    display: none !important;
  }
  body.ag-inner-illustrated .story.band,
  body.ag-inner-illustrated #reader-summary-caption,
  body.ag-inner-illustrated .scripture.band,
  body.ag-inner-illustrated #source-link,
  body.ag-inner-illustrated #outside-labels,
  body.ag-inner-illustrated #summary-text,
  body.ag-inner-illustrated #reader-note {
    display: none !important;
  }
  body.ag-inner-illustrated main.reader,
  body.ag-inner-illustrated .page,
  body.ag-inner-illustrated .scene,
  body.ag-inner-illustrated #image-stage {
    position: fixed !important;
    inset: 0 !important;
    width: 100vw !important;
    height: 100dvh !important;
    max-width: none !important;
    max-height: none !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    background: #0f1418 !important;
    overflow: hidden !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }
  html body.ag-inner-illustrated .page .scene #art-frame,
  html body.ag-inner-illustrated.reader-unified-controls .page.reader-stable-artwork .scene #art-frame {
    position: fixed !important;
    left: 50% !important;
    top: 50% !important;
    right: auto !important;
    bottom: auto !important;
    transform: translate(-50%, -50%) !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    max-width: none !important;
    max-height: none !important;
    aspect-ratio: auto !important;
    width: var(--ag-frame-w, 100vw) !important;
    height: var(--ag-frame-h, 100dvh) !important;
    flex: none !important;
    overflow: hidden !important;
  }
  html body.ag-inner-illustrated .page #art-frame #art,
  html body.ag-inner-illustrated .page #art-layer,
  html body.ag-inner-illustrated .page #art-layer #art {
    width: 100% !important;
    height: 100% !important;
    max-width: none !important;
    max-height: none !important;
    aspect-ratio: auto !important;
    object-fit: fill !important;
    display: block !important;
  }
  /* Text-only / Heart Sutra / summary / afterword scenes remain fully readable & clear of floating controls */
  body.ag-inner-text-page {
    overflow-y: auto !important;
    background: #141b21 !important;
  }
  body.ag-inner-text-page main.reader {
    max-width: min(920px, calc(100vw - 148px)) !important;
    margin: 0 auto !important;
    padding: calc(68px + env(safe-area-inset-top, 0px)) 24px calc(76px + env(safe-area-inset-bottom, 0px)) !important;
    box-sizing: border-box !important;
  }
  html body.ag-inner-text-page .page.summary-scene,
  html body.ag-inner-text-page .page.document-scene,
  html body.ag-inner-text-page .page.summary-scene .scene,
  html body.ag-inner-text-page .page.document-scene .scene {
    position: fixed !important;
    inset: 0 !important;
    width: 100vw !important;
    height: 100dvh !important;
    max-width: none !important;
    max-height: none !important;
    margin: 0 !important;
    padding: 0 !important;
    transform: none !important;
  }
  html body.ag-inner-text-page .summary-scene #art-frame,
  html body.ag-inner-text-page .document-scene #art-frame {
    position: fixed !important;
    inset: 0 !important;
    left: 0 !important;
    top: 0 !important;
    width: 100vw !important;
    height: 100dvh !important;
    max-width: none !important;
    max-height: none !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    transform: none !important;
    z-index: 1 !important;
  }
  html body.ag-inner-text-page .summary-scene #art-frame #art,
  html body.ag-inner-text-page .document-scene #art-frame #art {
    width: 100% !important;
    height: 100% !important;
    max-width: none !important;
    max-height: none !important;
    object-fit: cover !important;
    display: block !important;
  }
  body.ag-inner-text-page .summary-scene #art-summary,
  body.ag-inner-text-page .document-scene #art-summary,
  body.ag-inner-text-page #art-summary {
    position: fixed !important;
    inset: 0 !important;
    z-index: 5 !important;
    transform: none !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    padding: calc(70px + env(safe-area-inset-top, 0px)) max(88px, 11vw) calc(48px + env(safe-area-inset-bottom, 0px)) !important;
    overflow-y: auto !important;
    box-sizing: border-box !important;
    background: rgba(10, 13, 18, 0.44) !important;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.85) !important;
    font-size: clamp(0.98rem, 2.4dvh, 1.18rem) !important;
    line-height: 1.66 !important;
  }
  body.ag-inner-text-page #art-summary p {
    max-width: 740px !important;
    margin-left: auto !important;
    margin-right: auto !important;
    width: 100% !important;
  }
  body.ag-inner-text-page #art-summary p + p {
    margin-top: 0.7em !important;
  }
`;

function collectOuterObstacles() {
  const boxes = [];
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (document.body.dataset.pure === 'true') return boxes;

  if (captionBand && !captionBand.hidden) {
    const r = captionContent.getBoundingClientRect();
    const br = captionBand.getBoundingClientRect();
    if (r.height > 2) {
      boxes.push({ kind: 'top', left: 0, right: vw, top: 0, bottom: Math.max(r.bottom + 8, br.bottom - 10) });
    }
  }
  if (scriptureBand && !scriptureBand.hidden) {
    const r = scriptureBand.getBoundingClientRect();
    if (r.height > 2) {
      boxes.push({ kind: 'bottom', left: 0, right: vw, top: r.top + 10, bottom: vh });
    }
  }
  for (const btn of document.querySelectorAll('.ag-reader-topbar .ag-r-btn')) {
    if (btn.hidden) continue;
    const r = btn.getBoundingClientRect();
    if (r.width > 1 && r.height > 1) {
      boxes.push({ kind: 'top', left: r.left - 4, right: r.right + 4, top: 0, bottom: r.bottom + 8 });
    }
  }
  if (prevBtn && !prevBtn.hidden && !prevBtn.disabled) {
    const r = prevBtn.getBoundingClientRect();
    boxes.push({ kind: 'left', left: 0, right: r.right + 8, top: r.top - 6, bottom: r.bottom + 6 });
  }
  if (nextBtn && !nextBtn.hidden) {
    const r = nextBtn.getBoundingClientRect();
    boxes.push({ kind: 'right', left: r.left - 8, right: vw, top: r.top - 6, bottom: r.bottom + 6 });
  }
  return boxes;
}

function avoidOverlayLabelCollisions() {
  if (!frameDoc || !currentState.illustrated) return;
  const artFrame = frameDoc.getElementById('art-frame');
  if (!artFrame) return;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const viewWin = frameDoc.defaultView;

  // Gather leaf web teaching overlay badges inside #art-frame (never full-frame containers or artwork images)
  const candidates = [...artFrame.querySelectorAll('#art-label, .art-overlay, .art-label, .overlay-label, #art-labels > *, #art-overlays > *, [data-label]')]
    .filter((el, idx, arr) => arr.indexOf(el) === idx);

  // Reset independent translate first so already-clear labels stay at their exact native coordinates
  for (const el of candidates) {
    el.style.translate = '';
  }

  if (document.body.dataset.pure === 'true') return;
  const obstacles = collectOuterObstacles();
  if (!obstacles.length) return;

  const hits = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

  for (const el of candidates) {
    const text = (el.textContent || '').trim();
    if (!text) continue;
    const cs = viewWin.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) continue;

    const r = el.getBoundingClientRect();
    if (r.width < 6 || r.height < 6) continue;
    // Skip full-frame wrapper containers (e.g. a 100%-size overlay holder)
    if (r.width > vw * 0.72 && r.height > vh * 0.55) continue;

    let box = { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    let dx = 0;
    let dy = 0;

    // 1. Keep label inside visible viewport horizontal & vertical margins (handles cover-mode edges)
    const padX = 14;
    const padY = 12;
    if (box.left < padX) {
      const shift = padX - box.left;
      dx += shift;
      box = { ...box, left: box.left + shift, right: box.right + shift };
    } else if (box.right > vw - padX) {
      const shift = vw - padX - box.right;
      dx += shift;
      box = { ...box, left: box.left + shift, right: box.right + shift };
    }
    if (box.top < padY) {
      const shift = padY - box.top;
      dy += shift;
      box = { ...box, top: box.top + shift, bottom: box.bottom + shift };
    } else if (box.bottom > vh - padY) {
      const shift = vh - padY - box.bottom;
      dy += shift;
      box = { ...box, top: box.top + shift, bottom: box.bottom + shift };
    }

    // 2. Nudge clear of top caption/topbar, bottom scripture band, and side arrows
    for (let pass = 0; pass < 3; pass++) {
      let moved = false;
      for (const obs of obstacles) {
        if (!hits(box, obs)) continue;
        if (obs.kind === 'top') {
          const shift = obs.bottom + 6 - box.top;
          if (shift > 0 && box.bottom + shift < vh - 12) {
            dy += shift;
            box = { ...box, top: box.top + shift, bottom: box.bottom + shift };
            moved = true;
          }
        } else if (obs.kind === 'bottom') {
          const shift = obs.top - 6 - box.bottom;
          if (shift < 0 && box.top + shift > 12) {
            dy += shift;
            box = { ...box, top: box.top + shift, bottom: box.bottom + shift };
            moved = true;
          }
        } else if (obs.kind === 'left') {
          const shift = obs.right + 8 - box.left;
          if (shift > 0 && box.right + shift < vw - 12) {
            dx += shift;
            box = { ...box, left: box.left + shift, right: box.right + shift };
            moved = true;
          }
        } else if (obs.kind === 'right') {
          const shift = obs.left - 8 - box.right;
          if (shift < 0 && box.left + shift > 12) {
            dx += shift;
            box = { ...box, left: box.left + shift, right: box.right + shift };
            moved = true;
          }
        }
      }
      if (!moved) break;
    }

    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      el.style.translate = `${Math.round(dx)}px ${Math.round(dy)}px`;
    }
  }
}

function layoutInnerArtwork() {
  if (!frameDoc) return;
  const art = frameDoc.querySelector('#art');
  const artFrame = frameDoc.querySelector('#art-frame');
  if (!art || !artFrame || !currentState.illustrated) return;
  const vw = frameWin.innerWidth || window.innerWidth;
  const vh = frameWin.innerHeight || window.innerHeight;
  const ratio =
    art.complete && art.naturalWidth && art.naturalHeight
      ? art.naturalWidth / art.naturalHeight
      : 16 / 9;

  let w;
  let h;
  if (fitMode === 'cover') {
    w = Math.max(vw, vh * ratio);
    h = w / ratio;
  } else {
    w = Math.min(vw, vh * ratio);
    h = w / ratio;
  }
  artFrame.style.setProperty('--ag-frame-w', `${w.toFixed(2)}px`);
  artFrame.style.setProperty('--ag-frame-h', `${h.toFixed(2)}px`);
  requestAnimationFrame(avoidOverlayLabelCollisions);
}

function readInnerPosition() {
  if (!frameDoc) return null;
  const text = frameDoc.getElementById('position-text')?.textContent || '';
  const match = text.match(/(\d+)\s*\/\s*(\d+)/);
  return match ? { index: Number(match[1]) - 1, total: Number(match[2]) } : null;
}

function isIllustratedPage() {
  if (!frameDoc) return true;
  const page = frameDoc.querySelector('.page');
  const artFrame = frameDoc.querySelector('#art-frame');
  const art = frameDoc.querySelector('#art');
  if (!page || !artFrame || !art) return false;
  if (artFrame.hidden || !art.getAttribute('src')) return false;
  if (page.matches('.text-scene,.afterword-scene,.heart-scene,.text-summary-scene,.summary-scene,.document-scene')) return false;
  return true;
}

function extractCaptionMarkup() {
  if (!frameDoc) return '';
  const parts = [];
  const caption = frameDoc.querySelector('#caption');
  if (caption && !caption.hidden) {
    const clone = caption.cloneNode(true);
    for (const hidden of clone.querySelectorAll('[hidden]')) hidden.remove();
    const html = clone.innerHTML.trim();
    if (html) parts.push(html);
  }
  const summaryText = frameDoc.querySelector('#summary-text');
  if (summaryText && !summaryText.hidden && summaryText.textContent.trim()) {
    parts.push(`<div class="ag-caption-summary">${summaryText.innerHTML}</div>`);
  }
  const readerNote = frameDoc.querySelector('#reader-note');
  if (readerNote && !readerNote.hidden && readerNote.textContent.trim()) {
    parts.push(`<div class="ag-caption-note">${readerNote.innerHTML}</div>`);
  }
  return parts.join('');
}

function extractScriptureData() {
  if (!frameDoc) return { previewText: '', fullHtml: '', sourceHref: '' };
  const verse = frameDoc.querySelector('#verse');
  const dialogVerse = frameDoc.querySelector('#dialog-verse');
  const sourceLink = frameDoc.querySelector('#source-link');
  const dialogSource = frameDoc.querySelector('#dialog-source');

  const rawPreview = (verse?.textContent || '').replace(/\s+/g, ' ').trim();
  const fullHtml =
    (dialogVerse?.innerHTML?.trim() ? dialogVerse.innerHTML : verse?.innerHTML || '').trim();

  const rawHref =
    dialogSource?.getAttribute('href') ||
    sourceLink?.getAttribute('href') ||
    '';
  let sourceHref = new URL(book.guide + '#sources', catalogBase).href;
  if (rawHref && rawHref !== '#') {
    try {
      sourceHref = new URL(rawHref, frameWin.location.href).href;
    } catch {}
  }

  return { previewText: rawPreview, fullHtml, sourceHref };
}

function syncFromIframe() {
  if (!frameDoc) return;
  const pos = readInnerPosition();
  const illustrated = isIllustratedPage();
  currentState = {
    index: pos?.index ?? currentState.index,
    total: pos?.total ?? currentState.total,
    illustrated,
  };

  frameDoc.body.classList.toggle('ag-inner-illustrated', illustrated);
  frameDoc.body.classList.toggle('ag-inner-text-page', !illustrated);
  document.body.dataset.illustrated = String(illustrated);

  // Hide cover/contain & pure-art toggles on text-only / Heart Sutra / summary pages
  fitToggle.hidden = !illustrated;
  pureToggle.hidden = !illustrated;
  if (!illustrated && pureMode) {
    pureMode = false;
  }
  applyPureUI();

  if (pos) {
    posEl.textContent = `${pos.index + 1} / ${pos.total}`;
    const validEightfold = book.id !== EIGHTFOLD_BOOK_ID || pos.total === EIGHTFOLD_CURRENT_STEPS;
    if (validEightfold && pos.index !== lastSavedIndex && !finishing) {
      store.savePosition(book.id, pos.index);
      lastSavedIndex = pos.index;
    }
    const isFirst = pos.index <= 0;
    const isLast = pos.index >= pos.total - 1;
    prevBtn.disabled = isFirst;
    nextBtn.disabled = false;
    nextBtn.classList.toggle('is-finish', isLast);
    nextFinishText.hidden = !isLast;
    nextFinishText.textContent = reviewing ? '複習完畢 ✓' : '完成這本 ✓';
    nextBtn.setAttribute('aria-label', isLast ? (reviewing ? '複習完畢' : '完成這本') : '下一頁');
  }

  if (illustrated) {
    const capHtml = extractCaptionMarkup();
    captionContent.innerHTML = capHtml;
    captionBand.hidden = !capHtml.replace(/<[^>]+>/g, '').trim();

    const scripture = extractScriptureData();
    scripturePreview.textContent = scripture.previewText;
    scriptureBand.hidden = !scripture.previewText;
    sheetVerse.innerHTML = scripture.fullHtml || `<p>${scripture.previewText}</p>`;
    sheetSource.href = scripture.sourceHref;
  } else {
    captionBand.hidden = true;
    scriptureBand.hidden = true;
  }

  layoutInnerArtwork();
  avoidOverlayLabelCollisions();
}

function goPrev() {
  if (!frameDoc) return;
  const innerPrev = frameDoc.getElementById('previous');
  if (innerPrev && !innerPrev.disabled) {
    audioFx.playSoftUi();
    innerPrev.click();
    requestAnimationFrame(syncFromIframe);
  }
}

function finishBook() {
  if (finishing) return;
  const pos = readInnerPosition();
  if (!pos || pos.index < pos.total - 1) return;
  finishing = true;
  store.savePosition(book.id, pos.index);
  window.SutraZenGameMusic?.prepareNavigation?.();

  if (reviewing || canReviewGameBook(book.id, store.get().completed)) {
    location.assign(returnHref());
    return;
  }
  if (canCompleteGameBook(book.id, store.get().completed) && store.complete(book.id)) {
    if (book.id === 'four-truths') issueFirstCompletionReceipt();
    const nextUrl = new URL('./index.html', location.href);
    nextUrl.searchParams.set('completed', book.id);
    nextUrl.hash = 'map';
    location.assign(nextUrl.href);
    return;
  }
  finishing = false;
  location.assign('./index.html#map');
}

function goNext() {
  if (!frameDoc) return;
  const pos = readInnerPosition();
  if (pos && pos.index >= pos.total - 1) {
    audioFx.playLandmarkUnlocked();
    finishBook();
    return;
  }
  const innerNext = frameDoc.getElementById('next');
  if (innerNext && !innerNext.disabled) {
    audioFx.playSoftUi();
    innerNext.click();
    requestAnimationFrame(syncFromIframe);
  }
}

prevBtn.addEventListener('click', goPrev);
nextBtn.addEventListener('click', goNext);

// Clicking the bottom scripture bar expands the complete scripture & canonical source sheet
scriptureBand.addEventListener('click', () => {
  audioFx.unlock();
  audioFx.playSoftUi();
  if (!sheetDialog.open) sheetDialog.showModal();
});
$('#ag-sheet-close')?.addEventListener('click', () => sheetDialog.close());
$('#ag-sheet-done')?.addEventListener('click', () => sheetDialog.close());

// Chapter / Page jump dialog
function openToc() {
  if (!frameDoc) return;
  const select = frameDoc.getElementById('page-select');
  if (!select) return;
  audioFx.playSoftUi();
  tocList.replaceChildren();
  const options = [...select.options];
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ag-toc-item' + (opt.selected ? ' is-current' : '');
    btn.textContent = opt.textContent;
    btn.addEventListener('click', () => {
      select.value = opt.value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      tocDialog.close();
      requestAnimationFrame(syncFromIframe);
    });
    tocList.append(btn);
  });
  if (!tocDialog.open) tocDialog.showModal();
}

tocBtn.addEventListener('click', openToc);
$('#ag-toc-close')?.addEventListener('click', () => tocDialog.close());

// Keyboard shortcuts on outer document
function handleKeydown(e) {
  if (sheetDialog.open || tocDialog.open) {
    if (e.key === 'Escape') {
      if (sheetDialog.open) sheetDialog.close();
      if (tocDialog.open) tocDialog.close();
    }
    return;
  }
  if (e.key === 'Escape' && pureMode) {
    pureMode = false;
    applyPureUI();
    return;
  }
  if (e.key === 'ArrowRight' || e.key === 'PageDown') {
    e.preventDefault();
    goNext();
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    goPrev();
  }
}

window.addEventListener('keydown', handleKeydown);
window.addEventListener('resize', layoutInnerArtwork);
window.addEventListener('pagehide', () => {
  if (finishing) return;
  const pos = readInnerPosition();
  if (pos) store.savePosition(book.id, pos.index);
});

// Build untouched original book URL (strictly WITHOUT ?collection=1)
const rawBookUrl = new URL(book.reader, catalogBase);
rawBookUrl.searchParams.delete('collection');
rawBookUrl.searchParams.delete('collectionReturn');
rawBookUrl.searchParams.delete('collectionReview');

frameEl.addEventListener('load', () => {
  try {
    frameWin = frameEl.contentWindow;
    frameDoc = frameEl.contentDocument;
    if (!frameDoc) throw new Error('Same-origin iframe access unavailable.');

    // Inject our full-bleed styling & chrome cleanup inside the same-origin book
    const style = frameDoc.createElement('style');
    style.id = 'ag-reader-injected';
    style.textContent = INJECTED_CSS;
    frameDoc.head.append(style);

    // Jump to saved bookmark position
    const saved = store.get();
    const access = getGameBookAccess(book.id, saved.completed, saved.positions);
    const pos = readInnerPosition();
    const savedAt = access.resumePosition;
    const target =
      reviewing && savedAt === (pos?.total ?? book.totalSteps) - 1
        ? 0
        : Number.isInteger(savedAt) && savedAt >= 0 && savedAt < (pos?.total ?? book.totalSteps)
          ? savedAt
          : 0;

    if (typeof frameWin.showPage === 'function') {
      if (book.id === 'seven-factors' && Array.isArray(frameWin.readingSteps) && frameWin.readingSteps[target]) {
        const step = frameWin.readingSteps[target];
        frameWin.showPage(step.page, step.cue);
      } else {
        frameWin.showPage(target);
      }
    }

    // Observe all page changes inside the book
    const targetNode = frameDoc.querySelector('.reader') || frameDoc.body;
    innerObserver?.disconnect();
    innerObserver = new MutationObserver(() => requestAnimationFrame(syncFromIframe));
    innerObserver.observe(targetNode, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['class', 'hidden', 'src'],
    });

    const art = frameDoc.querySelector('#art');
    art?.addEventListener('load', () => requestAnimationFrame(layoutInnerArtwork));
    frameWin.addEventListener('resize', () => requestAnimationFrame(layoutInnerArtwork));

    // Prevent iframe's own ArrowRight on final page from looping back to page 0 before completion
    frameWin.addEventListener(
      'keydown',
      ev => {
        if (ev.key === 'Escape' && pureMode) {
          ev.preventDefault();
          pureMode = false;
          applyPureUI();
          return;
        }
        if (ev.key === 'ArrowRight' || ev.key === 'PageDown') {
          const p = readInnerPosition();
          if (p && p.index >= p.total - 1) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            finishBook();
          }
        }
      },
      true,
    );

    applyFitUI();
    syncFromIframe();
    loadingEl.hidden = true;

    window.SutraZenAntigravityReader = Object.freeze({
      getState: () => ({
        bookId: book.id,
        title: book.title,
        reviewing,
        fitMode,
        pureMode,
        ...currentState,
        sheetOpen: sheetDialog.open,
        scripturePreview: scripturePreview.textContent,
        sourceHref: sheetSource.href,
      }),
      goNext,
      goPrev,
      finishBook,
    });
  } catch (err) {
    console.error(err);
    loadingEl.innerHTML = `<p>繪本載入失敗，請<a href="${returnHref()}" style="color:#ffe294">返回旅程</a>。</p>`;
  }
});

frameEl.src = rawBookUrl.href;
