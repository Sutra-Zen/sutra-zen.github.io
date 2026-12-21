// Same-origin picture-book reader frame for game_antigravity.
// Loads the untouched original picture book without ?collection=1, enforces
// strict 1->14 eligibility, saves bookmarks to the canonical store, renders
// full-bleed cover/contain artwork + gradient subtitles, removes duplicate
// controls, and expands full scripture & source on tapping the bottom band.
import { store as localStore } from '../play/collection/store.js?v=singleton-store-20261220-2';
import { CATALOG } from '../play/collection/catalog.js?v=joy-walk-game-1';
import { canReadGameBook, canReviewGameBook, canCompleteGameBook, getGameBookAccess, getEffectiveLastIndex as getSharedEffectiveLastIndex } from '../play/route/eligibility.js?v=singleton-store-20261220-2';
import { storyStore as localStoryStore } from '../play/story/store.js?v=joy-walk-game-1';
import { entryComplete } from '../play/story/flow.js?v=singleton-store-20261220-2';
import { issueFirstCompletionReceipt } from '../play/story/completion-receipt.js?v=joy-walk-game-1';
import { EIGHTFOLD_BOOK_ID, EIGHTFOLD_CURRENT_STEPS } from '../play/collection/migrations.js?v=joy-walk-game-1';
import { initializeGameMusic } from '../play/audio/music.js?v=seamless-65bpm-phone-20261220-1';
import { audioFx } from './audio-fx.js?v=game-four-languages-20261212-1';
import { normalizeLang } from './prefs.js?v=game-four-languages-20261212-1';
import { connectReaderHost, bindHostedNavigation, bindHostedGestures } from './reader-host.js?v=ios-portrait-fix27-20261221-30';
import { t, getLanguage } from './i18n.js?v=webp-sutra-20261216-1';
import { BOOK_READING_META, computeRemainingReading, formatRemainingReading } from './book-reading-meta.js?v=webp-sutra-20261216-1';
import { openInAppSutraReader, resolveInAppSutraUrlSync, isInAppSutraReaderOpen } from './sutra-modal.js?v=sutra-ref-20261219-1';

const hostedSession = connectReaderHost();
const store = hostedSession?.store || localStore;
const storyStore = hostedSession?.storyStore || localStoryStore;

const $ = sel => document.querySelector(sel);
const params = new URLSearchParams(location.search);
const bookId = params.get('book');
const from = params.get('from') || 'map';
const booksById = new Map(CATALOG.map(b => [b.id, b]));
const catalogBase = new URL('../play/collection/catalog.js', import.meta.url);
const prefLang = params.get('lang') ? normalizeLang(params.get('lang')) : getLanguage();
const MULTILINGUAL_BOOKS = new Set(['four-truths', 'five-aggregates', 'six-senses', 'twelve-links', 'eightfold-path', 'four-purities-six-recollections', 'mindfulness', 'four-fruits-ten-fetters', 'right-effort', 'anapana', 'iddhipada', 'four-jhanas', 'five-roots-powers', 'seven-factors']);
const activeLang = MULTILINGUAL_BOOKS.has(bookId) ? prefLang : 'zh-Hant';
const readerT = (source, vars = {}) => t(source, vars, activeLang);

const READER_UI = {
  'zh-Hant': {
    backMap: '← 回到地圖',
    backShelf: '← 回到書架',
    backCity: '← 回到城池',
    bookTitle: { 'four-truths': '四聖諦', 'five-aggregates': '五陰', 'six-senses': '六處', 'twelve-links': '十二因緣', 'eightfold-path': '八正道與十善業道', 'four-purities-six-recollections': '四不壞淨與六念', 'mindfulness': '四念處與四顛倒', 'four-fruits-ten-fetters': '四向四果與十結', 'right-effort': '四正勤', 'anapana': '安那般那與止觀', 'iddhipada': '四如意足', 'four-jhanas': '四禪', 'five-roots-powers': '五根五力', 'seven-factors': '七覺支' },
    siteName: '佛陀的解憂之旅',
    autoPlay: '自動播放',
    autoPause: '暫停播放',
    autoPlayTip: '自動依閱讀節奏翻頁',
    autoPauseTip: '暫停自動翻頁',
    pureArt: '純賞圖',
    pureExit: '顯示字幕',
    scriptureCue: '點擊展開完整經文與出處 ▴',
    sheetTitle: '本頁完整經文與出處',
    sheetSource: '前往原典導讀與完整出處 ↗',
    sheetGuide: '前往原典導讀與完整出處 ↗',
    sheetDone: '繼續閱讀',
    tocTitle: '選擇分鏡頁碼',
    loading: '正在翻開繪本……',
    finish: '完成這本 ✓',
    reviewDone: '複習完畢 ✓',
    next: '下一頁',
    prev: '上一頁',
  },
  'zh-Hans': {
    backMap: '← 回到地图',
    backShelf: '← 回到书架',
    backCity: '← 回到城池',
    bookTitle: { 'four-truths': '四圣谛', 'five-aggregates': '五阴', 'six-senses': '六处', 'twelve-links': '十二因缘', 'eightfold-path': '八正道与十善业道', 'four-purities-six-recollections': '四不坏净与六念', 'mindfulness': '四念处与四颠倒', 'four-fruits-ten-fetters': '四向四果与十结', 'right-effort': '四正勤', 'anapana': '安那般那与止观', 'iddhipada': '四如意足', 'four-jhanas': '四禅', 'five-roots-powers': '五根五力', 'seven-factors': '七觉支' },
    siteName: '佛陀的解忧之旅',
    autoPlay: '自动播放',
    autoPause: '暂停播放',
    autoPlayTip: '自动依阅读节奏翻页',
    autoPauseTip: '暂停自动翻页',
    pureArt: '纯赏图',
    pureExit: '显示字幕',
    scriptureCue: '点击展开完整经文与出处 ▴',
    sheetTitle: '本页完整经文与出处',
    sheetSource: '前往原典导读与完整出处 ↗',
    sheetGuide: '前往原典导读与完整出处 ↗',
    sheetDone: '继续阅读',
    tocTitle: '选择分镜页码',
    loading: '正在翻开绘本……',
    finish: '完成这本 ✓',
    reviewDone: '复习完毕 ✓',
    next: '下一页',
    prev: '上一页',
  },
  en: {
    backMap: '← Map',
    backShelf: '← Bookshelf',
    backCity: '← City',
    bookTitle: { 'four-truths': 'The Four Noble Truths', 'five-aggregates': 'The Five Aggregates', 'six-senses': 'The Six Sense Fields', 'twelve-links': 'Dependent Origination', 'eightfold-path': 'The Noble Eightfold Path and Ten Skillful Actions', 'four-purities-six-recollections': 'Four Unshakable Purities and Six Recollections', 'mindfulness': 'Four Kinds of Mindfulness Meditation and Four Distortions', 'four-fruits-ten-fetters': 'Four Paths, Four Fruits, and Ten Fetters', 'right-effort': 'The Four Right Efforts', 'anapana': 'Mindfulness of Breathing, Serenity, and Insight', 'iddhipada': 'Four Bases of Psychic Power', 'four-jhanas': 'Four Absorptions (Jhānas)', 'five-roots-powers': 'Five Faculties and Five Powers', 'seven-factors': 'Seven Awakening Factors' },
    siteName: 'SutraZen',
    autoPlay: 'Auto-Play',
    autoPause: 'Pause',
    autoPlayTip: 'Automatically turn pages at reading pace',
    autoPauseTip: 'Pause auto-play',
    pureArt: 'Art Only',
    pureExit: 'Show Text',
    scriptureCue: 'Tap to read full scripture & source ▴',
    sheetTitle: 'Scripture & Canonical Source',
    sheetSource: 'Read Original Sutta on SuttaCentral ↗',
    sheetGuide: 'Read Scripture Guide & Full Sources ↗',
    sheetDone: 'Continue',
    tocTitle: 'Jump to Scene',
    loading: 'Opening picture book…',
    finish: 'Finish ✓',
    reviewDone: 'Done ✓',
    next: 'Next page',
    prev: 'Previous page',
  },
  ja: {
    backMap: '← マップへ',
    backShelf: '← 本棚へ',
    backCity: '← 城へ',
    bookTitle: { 'four-truths': '四聖諦', 'five-aggregates': '五蘊', 'six-senses': '六処', 'twelve-links': '十二縁起', 'eightfold-path': '八正道と十善業道', 'four-purities-six-recollections': '四不壊浄と六念', 'mindfulness': '四念処と四顛倒', 'four-fruits-ten-fetters': '四向四果と十結', 'right-effort': '四正勤', 'anapana': '安那般那と止観', 'iddhipada': '四如意足', 'four-jhanas': '四禅', 'five-roots-powers': '五根五力', 'seven-factors': '七覚支' },
    siteName: 'SutraZen',
    autoPlay: '自動再生',
    autoPause: '一時停止',
    autoPlayTip: '読書ペースに合わせて自動でページ送り',
    autoPauseTip: '自動再生を一時停止',
    pureArt: '絵のみ',
    pureExit: '字幕表示',
    scriptureCue: 'タップして経文全文と出典を見る ▴',
    sheetTitle: '本頁の経文全文と出典',
    sheetSource: 'SuttaCentralで原典を読む ↗',
    sheetGuide: '原典ガイドと詳しい出典を見る ↗',
    sheetDone: '読み続ける',
    tocTitle: '場面を選ぶ',
    loading: '絵本を開いています……',
    finish: '読了 ✓',
    reviewDone: '復習完了 ✓',
    next: '次のページ',
    prev: '前のページ',
  },
};
const ui = READER_UI[activeLang] || READER_UI['zh-Hant'];

const frameEl = $('#ag-reader-frame');
const progressEl = $('#ag-reader-progress');
const progressFillEl = $('#ag-reader-progress-fill');
const etaEl = $('#ag-reader-eta');
const backLink = $('#ag-reader-back');
const titleEl = $('#ag-reader-book-title');
const posEl = $('#ag-reader-pos');
const tocBtn = $('#ag-reader-toc-btn');
const autoToggle = $('#ag-auto-toggle');
const autoIconEl = autoToggle?.querySelector('.ag-auto-toggle__icon');
const autoLabelEl = autoToggle?.querySelector('.ag-auto-toggle__label');
const autoBarEl = autoToggle?.querySelector('.ag-auto-toggle__bar');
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
const tocStepMetaEl = $('#ag-toc-step-meta');
const tocList = $('#ag-toc-list');

// A hosted access guard can return before the native book has loaded.
let frameDoc = null;
let frameWin = null;
const book = booksById.get(bookId);
const initialSaved = store.get();

function returnHref() {
  if (from === 'shelf') return './shelf.html';
  if (from === 'city') return './city.html';
  return './index.html#map';
}

function returnLabel() {
  if (from === 'shelf') return ui.backShelf;
  if (from === 'city') return ui.backCity;
  return ui.backMap;
}

function saveCurrentPosition() {
  const pos = readInnerPosition();
  if (pos && store.get().positions[book.id] !== pos.index) store.savePosition(book.id, pos.index);
  return pos;
}

function navigateReader(raw, { replace = false } = {}) {
  if (hostedSession) {
    saveCurrentPosition();
    return hostedSession.navigate(new URL(raw, location.href).href, { gesture: Boolean(navigator.userActivation?.isActive) });
  }
  window.SutraZenGameMusic?.prepareNavigation?.();
  if (replace) location.replace(raw); else location.assign(raw);
  return true;
}

// Enforce strict 1->14 mainline eligibility & required entry dialogue
if (!book || !canReadGameBook(book.id, initialSaved.completed)) {
  navigateReader('./index.html#map', { replace: true });
  throw new Error('Book not eligible.');
}

const reviewing = params.get('review') === '1' || canReviewGameBook(book.id, initialSaved.completed);
if (!reviewing && !entryComplete(book.id, storyStore.get().seenSceneIds)) {
  navigateReader('./index.html#map', { replace: true });
  throw new Error('Entry dialogue required before reading.');
}

const displayBookTitle = ui.bookTitle[book.id] || book.title;
document.documentElement.lang = activeLang;
document.title = `${displayBookTitle}｜${ui.siteName}`;
titleEl.textContent = displayBookTitle;
titleEl.title = displayBookTitle;
sheetBook.textContent = activeLang === 'en'
  ? displayBookTitle
  : activeLang === 'ja'
    ? `『${displayBookTitle}』`
    : `《${displayBookTitle}》`;
backLink.href = returnHref();
backLink.textContent = returnLabel();
bindHostedNavigation(hostedSession, { beforeNavigate: saveCurrentPosition });
if (pureToggle) pureToggle.textContent = ui.pureArt;
if (pureExit) pureExit.textContent = ui.pureExit;
if (autoLabelEl) autoLabelEl.textContent = ui.autoPlay;
if (autoToggle) autoToggle.title = ui.autoPlayTip;
const cueEl = scriptureBand?.querySelector('.ag-scripture-cue');
if (cueEl) cueEl.textContent = ui.scriptureCue;
const sheetTitleEl = $('#ag-sheet-title');
if (sheetTitleEl) sheetTitleEl.textContent = ui.sheetTitle;
if (sheetSource) sheetSource.textContent = ui.sheetGuide;
const sheetDoneEl = $('#ag-sheet-done');
if (sheetDoneEl) sheetDoneEl.textContent = ui.sheetDone;
const tocTitleEl = $('#ag-toc-title');
if (tocTitleEl) tocTitleEl.textContent = ui.tocTitle;
const loadingP = loadingEl?.querySelector('p');
if (loadingP) loadingP.textContent = ui.loading;
prevBtn?.setAttribute('aria-label', ui.prev);

// Optional reader background music
try {
  if (!hostedSession) initializeGameMusic({ scene: 'reader', translate: readerT });
} catch {}

// Always render complete uncropped artwork (full 4:3 or 16:9 contained as large as viewport allows)
const fitMode = 'contain';
let pureMode = false;
let autoPlay = false;
let autoTimer = null;
let lastAutoPageKey = null;
let lastAutoDelayMs = 6000;
let currentState = { index: 0, total: book.totalSteps, illustrated: true };
let lastSavedIndex = -1;
let finishing = false;
let innerObserver = null;
let frameSyncQueued = false;
function queueFrameSync() {
  if (frameSyncQueued) return;
  frameSyncQueued = true;
  requestAnimationFrame(() => {
    frameSyncQueued = false;
    syncFromIframe();
  });
}

function resetAutoBar() {
  if (!autoBarEl) return;
  autoBarEl.style.transition = 'none';
  autoBarEl.style.transform = 'scaleX(0)';
}

function animateAutoBar(durationMs) {
  if (!autoBarEl) return;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  resetAutoBar();
  if (reduced) {
    autoBarEl.style.transform = 'scaleX(1)';
    return;
  }
  void autoBarEl.offsetWidth;
  autoBarEl.style.transition = `transform ${Math.max(300, Math.round(durationMs))}ms linear`;
  autoBarEl.style.transform = 'scaleX(1)';
}

function clearAutoTimer() {
  if (autoTimer !== null) {
    clearTimeout(autoTimer);
    autoTimer = null;
  }
  resetAutoBar();
}

function applyAutoPlayUI() {
  if (!autoToggle) return;
  autoToggle.setAttribute('aria-pressed', String(autoPlay));
  if (autoIconEl) autoIconEl.textContent = autoPlay ? '⏸' : '▶';
  if (autoLabelEl) autoLabelEl.textContent = autoPlay ? ui.autoPause : ui.autoPlay;
  autoToggle.title = autoPlay ? ui.autoPauseTip : ui.autoPlayTip;
  requestAnimationFrame(() => {
    syncOuterBandClearance();
    avoidOverlayLabelCollisions();
  });
}

function computeAutoPlayDelayMs() {
  if (pureMode && currentState.illustrated) return 5200;
  if (currentState.illustrated) {
    const capText = (captionContent?.textContent || '').replace(/\s+/g, '');
    const verseText = (scripturePreview?.textContent || '').replace(/\s+/g, '');
    const ms = 3000 + capText.length * 175 + Math.min(verseText.length, 90) * 85;
    return Math.round(Math.max(4500, Math.min(13000, ms)));
  }
  const innerText = [
    frameDoc?.querySelector('#art-summary')?.textContent || '',
    frameDoc?.querySelector('#summary-overlay')?.textContent || '',
    frameDoc?.querySelector('#caption')?.textContent || '',
    frameDoc?.querySelector('#verse')?.textContent || '',
  ]
    .join('')
    .replace(/\s+/g, '');
  const ms = 4200 + innerText.length * 95;
  return Math.round(Math.max(7000, Math.min(18000, ms)));
}

function stopAutoPlay() {
  autoPlay = false;
  lastAutoPageKey = null;
  clearAutoTimer();
  applyAutoPlayUI();
}

function scheduleAutoPlay({ force = false } = {}) {
  if (!autoPlay || finishing || !frameDoc) {
    clearAutoTimer();
    return;
  }
  if (document.hidden || sheetDialog.open || tocDialog.open || isInAppSutraReaderOpen()) {
    clearAutoTimer();
    return;
  }
  const pos = readInnerPosition();
  if (pos && pos.index >= getEffectiveLastIndex(pos)) {
    stopAutoPlay();
    return;
  }
  const pageKey = pos ? `${pos.index}/${pos.total}:${pureMode ? 'p' : 'n'}` : `x:${pureMode ? 'p' : 'n'}`;
  if (!force && autoTimer !== null && lastAutoPageKey === pageKey) return;
  lastAutoPageKey = pageKey;
  clearAutoTimer();
  const delayMs = computeAutoPlayDelayMs();
  lastAutoDelayMs = delayMs;
  animateAutoBar(delayMs);
  autoTimer = setTimeout(() => {
    autoTimer = null;
    if (!autoPlay || finishing || document.hidden || sheetDialog.open || tocDialog.open || isInAppSutraReaderOpen()) return;
    goNext({ fromAutoPlay: true });
  }, delayMs);
}

function toggleAutoPlay() {
  audioFx.unlock();
  audioFx.playSoftUi();
  if (autoPlay) {
    stopAutoPlay();
    return;
  }
  const pos = readInnerPosition();
  if (pos && pos.index >= getEffectiveLastIndex(pos)) {
    // Already on final page — do not auto-exit the book
    stopAutoPlay();
    return;
  }
  autoPlay = true;
  applyAutoPlayUI();
  scheduleAutoPlay({ force: true });
}

autoToggle?.addEventListener('click', toggleAutoPlay);

function applyPureUI() {
  const effectivePure = pureMode && currentState.illustrated;
  document.body.dataset.pure = String(effectivePure);
  pureToggle.setAttribute('aria-pressed', String(effectivePure));
  pureExit.hidden = !effectivePure;
  requestAnimationFrame(() => {
    layoutInnerArtwork();
    avoidOverlayLabelCollisions();
  });
}

pureToggle.addEventListener('click', () => {
  audioFx.unlock();
  audioFx.playSoftUi();
  pureMode = !pureMode;
  applyPureUI();
  if (autoPlay) scheduleAutoPlay({ force: true });
});

pureExit.addEventListener('click', () => {
  audioFx.playSoftUi();
  pureMode = false;
  applyPureUI();
  if (autoPlay) scheduleAutoPlay({ force: true });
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
    z-index: 2 !important;
    left: 50% !important;
    top: var(--ag-art-top, 50%) !important;
    right: auto !important;
    bottom: auto !important;
    transform: translate(-50%, -50%) !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    box-shadow: 0 0 38px rgba(0, 0, 0, 0.62) !important;
    max-width: none !important;
    max-height: none !important;
    aspect-ratio: auto !important;
    width: var(--ag-frame-w, 100vw) !important;
    height: var(--ag-frame-h, 100dvh) !important;
    flex: none !important;
    overflow: hidden !important;
  }
  #ag-ambient-bg {
    position: fixed !important;
    z-index: 0 !important;
    inset: -28px !important;
    width: calc(100vw + 56px) !important;
    height: calc(100dvh + 56px) !important;
    object-fit: cover !important;
    filter: blur(26px) brightness(0.42) saturate(1.12) !important;
    pointer-events: none !important;
    user-select: none !important;
  }
  body:not(.ag-inner-illustrated) #ag-ambient-bg,
  body.ag-has-wide-art #ag-ambient-bg {
    display: none !important;
  }
  @media (orientation: portrait) {
    body.ag-inner-illustrated.ag-has-wide-art #ag-ambient-bg,
    body.ag-inner-illustrated #ag-ambient-bg {
      display: block !important;
      filter: blur(34px) brightness(0.46) saturate(1.18) !important;
    }
    html body.ag-inner-illustrated.ag-has-wide-art .page .scene #wide-art {
      box-shadow: 0 12px 42px rgba(0, 0, 0, 0.56) !important;
    }
  }
  html body.ag-inner-illustrated .page .scene #wide-art {
    position: fixed !important;
    z-index: 1 !important;
    left: 50% !important;
    top: var(--ag-art-top, 50%) !important;
    right: auto !important;
    bottom: auto !important;
    transform: translate(-50%, -50%) !important;
    width: var(--ag-wide-w, calc(var(--ag-frame-w, 100vw) * 1.35)) !important;
    height: var(--ag-wide-h, var(--ag-frame-h, 100dvh)) !important;
    max-width: none !important;
    max-height: none !important;
    object-fit: fill !important;
    pointer-events: none !important;
    user-select: none !important;
  }
  html body.ag-inner-illustrated.ag-has-wide-art .page .scene #art-frame,
  html body.ag-inner-illustrated.ag-has-wide-art.reader-unified-controls .page.reader-stable-artwork .scene #art-frame {
    box-shadow: none !important;
    background: transparent !important;
    overflow: visible !important;
  }
  html body.ag-inner-illustrated.ag-has-wide-art .page #art-frame #art {
    opacity: 0 !important;
    background: transparent !important;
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
  /* Text-only / Heart Sutra / afterword / colophon scenes remain fully readable & clear of ALL floating controls */
  body.ag-inner-text-page {
    overflow-y: auto !important;
    background: #141b21 !important;
  }
  body.ag-inner-text-page main.reader {
    width: 100% !important;
    max-width: none !important;
    height: auto !important;
    min-height: 100dvh !important;
    margin: 0 !important;
    padding:
      calc(max(22px, env(safe-area-inset-top, 0px)) + 64px)
      max(86px, calc(20px + env(safe-area-inset-right, 0px)))
      calc(72px + env(safe-area-inset-bottom, 0px))
      max(86px, calc(20px + env(safe-area-inset-left, 0px))) !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: flex-start !important;
  }
  body.ag-inner-text-page .page:not(.summary-scene) {
    width: 100% !important;
    max-width: 820px !important;
    height: auto !important;
    margin: auto 0 !important;
  }
  body.ag-inner-text-page .page:not(.summary-scene) .scene {
    position: relative !important;
    inset: auto !important;
    top: 0 !important;
    left: auto !important;
    width: 100% !important;
    max-width: 820px !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    aspect-ratio: auto !important;
    margin: 0 auto !important;
    padding: clamp(20px, 3.2vw, 34px) !important;
    border-radius: 16px !important;
    border: 1px solid rgba(248, 224, 166, 0.2) !important;
    background: rgba(24, 29, 34, 0.94) !important;
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.38) !important;
    overflow: visible !important;
  }
  body.ag-inner-text-page .page:not(.summary-scene) .story,
  body.ag-inner-text-page .page:not(.summary-scene) .story.band {
    position: static !important;
    inset: auto !important;
    margin: 0 0 18px !important;
    padding: 0 !important;
    background: transparent !important;
    border-radius: 0 !important;
    text-align: start !important;
  }
  body.ag-inner-text-page .page.heart-scene .story,
  body.ag-inner-text-page .page.heart-scene .story.band,
  .caption-sizer {
    display: none !important;
  }
  body.ag-inner-text-page .page.heart-scene {
    max-width: 960px !important;
  }
  body.ag-inner-text-page .page.heart-scene .scene {
    max-width: 960px !important;
    margin-top: 8px !important;
    padding: clamp(14px, 2.2vw, 26px) clamp(14px, 2.4vw, 28px) !important;
    overflow: hidden !important;
  }
  body.ag-inner-text-page .page:not(.summary-scene) .scripture,
  body.ag-inner-text-page .page:not(.summary-scene) .scripture.band {
    position: static !important;
    inset: auto !important;
    top: auto !important;
    left: auto !important;
    transform: none !important;
    display: block !important;
    width: 100% !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    background: transparent !important;
  }
  body.ag-inner-text-page .page:not(.summary-scene):not(.heart-scene) #verse {
    display: block !important;
    -webkit-line-clamp: unset !important;
    overflow: visible !important;
  }
  /* Use native RTL horizontal scroll container so vertical-rl starts cleanly at the right edge
     (scrollLeft = 0) with zero right-edge clipping and natural left-scrolling on narrow screens. */
  body.ag-inner-text-page .heart-scene .verse-body {
    display: block !important;
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
    box-sizing: border-box !important;
    overflow-x: auto !important;
    overflow-y: hidden !important;
    -webkit-overflow-scrolling: touch !important;
    direction: rtl !important;
    white-space: nowrap !important;
    text-align: center !important;
    padding: 8px 16px 12px !important;
    touch-action: pan-x pan-y pinch-zoom !important;
  }
  body.ag-inner-text-page .heart-scene #page-title {
    position: static !important;
    clip-path: none !important;
    overflow: visible !important;
    display: inline-block !important;
    vertical-align: top !important;
    writing-mode: vertical-rl !important;
    text-orientation: mixed !important;
    direction: ltr !important;
    width: auto !important;
    height: auto !important;
    inline-size: max-content !important;
    block-size: auto !important;
    white-space: nowrap !important;
    margin: 0 0 0 0.85em !important;
    padding: 0.1em 0.15em !important;
    font-family: "Songti TC", "Noto Serif TC", "Noto Serif CJK TC", "PingFang TC", "Noto Sans TC", "Noto Sans CJK TC", "Hiragino Mincho ProN", "Yu Mincho", serif !important;
    font-size: clamp(1rem, 2.8dvh, 1.38rem) !important;
    line-height: 1.45 !important;
    letter-spacing: 0.08em !important;
  }
  body.ag-inner-text-page .page.heart-scene #verse {
    display: inline-block !important;
    vertical-align: top !important;
    writing-mode: vertical-rl !important;
    text-orientation: mixed !important;
    direction: ltr !important;
    width: auto !important;
    height: clamp(15rem, 64dvh, 26rem) !important;
    inline-size: clamp(15rem, 64dvh, 26rem) !important;
    block-size: max-content !important;
    white-space: pre-line !important;
    text-align: start !important;
    padding: 0.15em 0.25em !important;
    font-family: "Songti TC", "Noto Serif TC", "Noto Serif CJK TC", "PingFang TC", "Noto Sans TC", "Noto Sans CJK TC", "Hiragino Mincho ProN", "Yu Mincho", serif !important;
    font-size: clamp(0.9rem, 2.4dvh, 1.12rem) !important;
    line-height: 1.78 !important;
    letter-spacing: 0.05em !important;
    -webkit-box-orient: unset !important;
    -webkit-line-clamp: unset !important;
    overflow: visible !important;
  }
  @media (orientation: landscape) and (max-height: 520px) {
    body.ag-inner-text-page main.reader {
      padding:
        calc(46px + env(safe-area-inset-top, 0px))
        max(60px, calc(46px + env(safe-area-inset-right, 0px)))
        calc(10px + env(safe-area-inset-bottom, 0px))
        max(60px, calc(46px + env(safe-area-inset-left, 0px))) !important;
    }
    body.ag-inner-text-page .page.heart-scene {
      max-width: none !important;
      margin: 0 !important;
    }
    body.ag-inner-text-page .page.heart-scene .scene {
      max-width: none !important;
      margin-top: 0 !important;
      padding: 10px 14px !important;
    }
    body.ag-inner-text-page .heart-scene .verse-body {
      padding: 4px 12px 8px !important;
    }
    body.ag-inner-text-page .heart-scene #page-title {
      font-size: clamp(0.88rem, 3.6dvh, 1.05rem) !important;
      line-height: 1.38 !important;
      letter-spacing: 0.05em !important;
    }
    body.ag-inner-text-page .page.heart-scene #verse {
      height: calc(100dvh - 86px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)) !important;
      inline-size: calc(100dvh - 86px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)) !important;
      font-size: clamp(0.78rem, 3.3dvh, 0.92rem) !important;
      line-height: 1.56 !important;
      letter-spacing: 0.03em !important;
    }
  }
  @media (max-width: 719px) and (orientation: portrait) {
    /* fix12: the outer frame already sits in the safe band between the
       topbar and bottom controls (reader.css), so inner padding only needs
       breathing room. Large top/bottom padding inside a full-height iframe
       could not stop mid-scroll text passing under the outer controls. */
    body.ag-inner-text-page {
      scroll-padding-top: 12px !important;
      scroll-padding-bottom: 24px !important;
    }
    body.ag-inner-text-page main.reader {
      min-height: 100% !important;
      padding:
        16px
        max(52px, calc(12px + env(safe-area-inset-right, 0px)))
        24px
        max(52px, calc(12px + env(safe-area-inset-left, 0px))) !important;
    }
    body.ag-inner-text-page .page:not(.summary-scene) {
      /* margin (not container padding) guarantees end-of-scroll clearance
         even where flex container bottom padding is clipped */
      margin: 0 auto 24px !important;
    }
    /* fix14: scene title visible at top of portrait text pages */
    body.ag-inner-text-page .page:not(.heart-scene) #page-title,
    body.ag-inner-text-page .ag-scene-title {
      display: block !important;
      position: static !important;
      visibility: visible !important;
      clip-path: none !important;
      width: auto !important;
      height: auto !important;
      margin: 0 0 14px !important;
      font-size: 1.25rem !important;
      font-weight: 700 !important;
      line-height: 1.4 !important;
      text-align: center !important;
    }
    /* fix14: bottom fade instead of hard half-line cut = scroll hint */
    body.ag-inner-text-page::after {
      content: "" !important;
      position: fixed !important;
      left: 0 !important; right: 0 !important; bottom: 0 !important;
      height: 40px !important;
      background: linear-gradient(180deg, rgba(20,27,33,0), rgba(20,27,33,0.92)) !important;
      pointer-events: none !important;
      z-index: 5 !important;
    }
    /* fix21: scene-art labels use mix-blend-mode:multiply against a
       transparent backdrop (wide art lives outside #art-frame); iOS drops
       that layer in portrait, leaving empty sign frames. Normal blend with
       the same dark-brown colour paints. */
    /* fix22: fix21 targeted .scene-art-label which no book uses; real
       labels are #art-label/#art-labels/#overlay-labels/.art-overlay.
       Force paint: normal blend, opaque, dark text fill. */
    html body.ag-inner-illustrated :is(#art-label,#art-labels>*,#overlay-labels>*,#art-overlays>.art-overlay,.art-label,.art-overlay,.overlay-label,.scene-art-label,[data-label]),
    html body.ag-inner-illustrated :is(#art-label,#art-labels>*,#overlay-labels>*,#art-overlays>.art-overlay,.art-label,.art-overlay,.overlay-label) * {
      mix-blend-mode: normal !important;
      opacity: 1 !important;
      visibility: visible !important;
      color: #3a2a18 !important;
      -webkit-text-fill-color: #3a2a18 !important;
      background-color: rgba(255,248,225,0.94) !important;
      text-shadow: none !important;
      z-index: 30 !important;
    }
    html body.ag-inner-illustrated :is(#art-label,#art-labels>*,#overlay-labels>*,.art-overlay,.art-label,[data-label])::before,
    html body.ag-inner-illustrated :is(#art-label,#art-labels>*,#overlay-labels>*,.art-overlay,.art-label,[data-label])::after {
      color: #3a2a18 !important;
      -webkit-text-fill-color: #3a2a18 !important;
      opacity: 1 !important;
      visibility: visible !important;
    }
    /* fix21: mindfulness summary card geometry reserved ~160px on the right
       for a next-arrow that is actually the bottom finish button, leaving a
       ~170px left-hugging card with clipped text. Widen inside safe band. */
    html body.ag-inner-text-page .page.summary-scene .scene #summary-overlay {
      left: 88px !important;
      width: calc(100vw - 104px) !important;
      padding-left: 18px !important;
      top: 56px !important;
      max-height: calc(100dvh - 68px) !important;
    }
    /* fix15: summary-scene (e.g. Five Aggregates scene 14 starry sky) is a
       fixed full-bleed overlay whose #art-summary is its own scroll
       container. Base justify-content:center clips the top when content is
       taller than the frame (unreachable at scrollTop 0), and a title
       prepended to .scene sits under the fixed art/summary layers.
       Portrait: top-align inside the safe-band frame; title is inserted
       into #art-summary by syncFromIframe. Landscape unchanged. */
    /* fix18: higher specificity than the later base rule (justify center,
       padding 74px) which silently overrode fix15 flex-start/padding:
       flex centering put the prepended title at offsetTop 229 mid-screen.
       html+class beats the later same-!important rule. Portrait only. */
    html body.ag-inner-text-page .page.summary-scene #art-summary {
      justify-content: flex-start !important;
      /* fix16: inserting the scene title above the first line made the
         browser's scroll anchoring shift scrollTop down by the title
         height, leaving the title above the visible area on entry */
      overflow-anchor: none !important;
      padding: 18px max(56px, 11vw) 56px !important;
    }
    html body.ag-inner-text-page .page.summary-scene #art-summary .ag-scene-title {
      order: -1 !important;
      width: 100% !important;
      max-width: 740px !important;
      margin-left: auto !important;
      margin-right: auto !important;
      /* fix18: no sticky (fix17 sticky at offsetTop 229 covered a line
         mid-screen); title is first child + order -1 at true top. */
      position: static !important;
    }
    html body.ag-inner-text-page .page.summary-scene .scene #summary-overlay .summary-row {
      left: 0 !important;
      width: 100% !important;
      padding-left: 4px !important;
      box-sizing: border-box !important;
    }
    body.ag-inner-text-page .page.heart-scene .scene {
      margin-top: 0 !important;
      padding: 12px 10px !important;
    }
    body.ag-inner-text-page .heart-scene .verse-body {
      padding: 6px 14px 10px !important;
    }
    body.ag-inner-text-page .page.heart-scene #verse {
      height: clamp(18rem, 56dvh, 25rem) !important;
      inline-size: clamp(18rem, 56dvh, 25rem) !important;
      font-size: 0.95rem !important;
      line-height: 1.72 !important;
    }
  }
  .ag-scene-title { display: none; }
  /* English Heart Sutra renders as readable horizontal prose rather than vertical CJK columns */
  html[lang="en"] body.ag-inner-text-page .heart-scene .verse-body {
    display: block !important;
    flex-direction: unset !important;
    overflow-x: hidden !important;
    overflow-y: auto !important;
    max-height: calc(100dvh - 150px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)) !important;
    direction: ltr !important;
    white-space: normal !important;
    text-align: left !important;
    padding: 4px 6px !important;
  }
  @media (orientation: landscape) and (max-height: 520px) {
    html[lang="en"] body.ag-inner-text-page main.reader {
      padding-top: calc(74px + env(safe-area-inset-top, 0px)) !important;
    }
    html[lang="en"] body.ag-inner-text-page .heart-scene .verse-body {
      max-height: calc(100dvh - 118px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)) !important;
    }
  }
  html[lang="en"] body.ag-inner-text-page .heart-scene #page-title {
    writing-mode: horizontal-tb !important;
    text-orientation: mixed !important;
    white-space: normal !important;
    inline-size: auto !important;
    margin: 0 0 0.55em !important;
    font-family: Georgia, "Palatino Linotype", serif !important;
    font-size: clamp(1rem, 2.8dvh, 1.32rem) !important;
    line-height: 1.3 !important;
    letter-spacing: 0.01em !important;
  }
  html[lang="en"] body.ag-inner-text-page .page.heart-scene #verse {
    writing-mode: horizontal-tb !important;
    text-orientation: mixed !important;
    width: 100% !important;
    height: auto !important;
    inline-size: auto !important;
    block-size: auto !important;
    font-family: Georgia, "Palatino Linotype", serif !important;
    font-size: clamp(0.86rem, 2.3dvh, 1.04rem) !important;
    line-height: 1.64 !important;
    letter-spacing: 0.005em !important;
  }
  /* Full-bleed illustrated summary overlays (e.g. Five Aggregates p.51 starry sky, Mindfulness p.110 summary) */
  html body.ag-inner-text-page .page.summary-scene,
  html body.ag-inner-text-page .page.summary-scene .scene {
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
  html body.ag-inner-text-page .summary-scene #art-frame {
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
  html body.ag-inner-text-page .summary-scene #art-frame #art {
    width: 100% !important;
    height: 100% !important;
    max-width: none !important;
    max-height: none !important;
    object-fit: cover !important;
    display: block !important;
  }
  html body.ag-inner-text-page.ag-has-wide-art .page.summary-scene .scene #wide-art {
    position: fixed !important;
    inset: 0 !important;
    left: 0 !important;
    top: 0 !important;
    transform: none !important;
    width: 100vw !important;
    height: 100dvh !important;
    max-width: none !important;
    max-height: none !important;
    object-fit: cover !important;
    z-index: 1 !important;
  }
  html body.ag-inner-text-page.ag-has-wide-art .summary-scene #art-frame #art {
    opacity: 0 !important;
  }
  body.ag-inner-text-page .summary-scene #art-summary {
    position: fixed !important;
    inset: 0 !important;
    z-index: 5 !important;
    transform: none !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    padding: calc(74px + env(safe-area-inset-top, 0px)) max(88px, 11vw) calc(48px + env(safe-area-inset-bottom, 0px)) !important;
    overflow-y: auto !important;
    box-sizing: border-box !important;
    background: rgba(10, 13, 18, 0.44) !important;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.85) !important;
    font-size: clamp(0.98rem, 2.4dvh, 1.18rem) !important;
    line-height: 1.66 !important;
  }
  body.ag-inner-text-page .summary-scene #art-summary p {
    max-width: 740px !important;
    margin-left: auto !important;
    margin-right: auto !important;
    width: 100% !important;
  }
  body.ag-inner-text-page .summary-scene #art-summary p + p {
    margin-top: 0.7em !important;
  }
  /* Mindfulness p.110 summary rows: keep clear of left/right navigation arrows & top bar */
  body.ag-inner-text-page .summary-scene #summary-overlay {
    z-index: 5 !important;
  }
  body.ag-inner-text-page .summary-scene #summary-overlay .summary-row {
    left: max(86px, 8vw) !important;
    width: calc(100% - max(172px, 16vw)) !important;
    box-sizing: border-box !important;
  }
`;

function syncOuterBandClearance() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isShortLandscape = vw > vh && vh <= 520;
  // 1. Reserve tight per-side horizontal padding so top caption NEVER touches corner buttons
  //    without wasting space on the shorter left side (keeps CJK captions cleanly in 2 lines on phones).
  if (captionBand) {
    if (vw >= 720) {
      const leftW = backLink && !backLink.hidden ? backLink.getBoundingClientRect().right : 110;
      const rightW = tocBtn && !tocBtn.hidden ? vw - tocBtn.getBoundingClientRect().left : 140;
      const gap = isShortLandscape ? 8 : 12;
      const padL = Math.ceil(leftW + gap);
      const padR = Math.ceil(rightW + gap);
      captionBand.style.setProperty('--ag-cap-pad-l', `${padL}px`);
      captionBand.style.setProperty('--ag-cap-pad-r', `${padR}px`);
    } else {
      captionBand.style.removeProperty('--ag-cap-pad-l');
      captionBand.style.removeProperty('--ag-cap-pad-r');
    }
  }

  // 2. Keep 「自動播放」(bottom-left) and 「純賞圖」(bottom-right) tucked in the bottom corners
  // so they cover as little artwork as possible; only lift 「純賞圖」 above 「完成這本 ✓」 on the final page.
  const baseBottomPx = isShortLandscape ? 8 : 12;
  if (autoToggle) {
    autoToggle.style.setProperty('--ag-auto-bottom', `calc(${baseBottomPx}px + var(--ag-effective-safe-bottom))`);
  }
  if (etaEl) {
    const autoHeight = autoToggle && !autoToggle.hidden ? Math.ceil(autoToggle.getBoundingClientRect().height || (isShortLandscape ? 34 : 44)) : 0;
    const etaBottom = autoHeight > 0 ? baseBottomPx + autoHeight + 5 : baseBottomPx;
    etaEl.style.setProperty('--ag-eta-bottom', `calc(${etaBottom}px + var(--ag-effective-safe-bottom))`);
  }
  if (pureToggle) {
    let bottomPx = baseBottomPx;
    if (nextBtn && nextBtn.classList.contains('is-finish') && !nextBtn.hidden) {
      const nr = nextBtn.getBoundingClientRect();
      bottomPx = Math.max(bottomPx, Math.ceil(vh - nr.top + 8));
    }
    pureToggle.style.setProperty('--ag-pure-bottom', `calc(${bottomPx}px + var(--ag-effective-safe-bottom))`);
  }

  // Reserve clean left & right breathing room on the bottom scripture band so text never collides
  // with 「自動播放」/ Kindle ETA (bottom-left) or 「純賞圖」(bottom-right).
  if (scriptureBand) {
    const pureActive = document.body.dataset.pure === 'true';
    if (!pureActive) {
      const sGap = isShortLandscape ? 8 : 12;
      const rightReserve =
        pureToggle && !pureToggle.hidden ? Math.max(88, Math.ceil(vw - pureToggle.getBoundingClientRect().left + sGap)) : 16;
      const autoRight = autoToggle && !autoToggle.hidden ? Math.ceil(autoToggle.getBoundingClientRect().right + sGap) : 16;
      const etaRight = etaEl && !etaEl.hidden ? Math.ceil(etaEl.getBoundingClientRect().right + sGap) : 16;
      const leftReserve = Math.max(autoRight, etaRight, autoToggle && !autoToggle.hidden ? 100 : 16);
      const sym = Math.max(leftReserve, rightReserve);
      if (!isShortLandscape && vw >= 720 && vw - sym * 2 >= 760) {
        scriptureBand.style.setProperty('--ag-scripture-pad-r', `${sym}px`);
        scriptureBand.style.setProperty('--ag-scripture-pad-l', `${sym}px`);
      } else {
        scriptureBand.style.setProperty('--ag-scripture-pad-r', `${rightReserve}px`);
        scriptureBand.style.setProperty('--ag-scripture-pad-l', `${leftReserve}px`);
      }
    } else {
      scriptureBand.style.removeProperty('--ag-scripture-pad-r');
      scriptureBand.style.removeProperty('--ag-scripture-pad-l');
    }
  }
}

function collectOuterObstacles() {
  const bands = [];
  const controls = [];
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const pure = document.body.dataset.pure === 'true';

  if (!pure && captionBand && !captionBand.hidden) {
    const cr = captionContent.getBoundingClientRect();
    if (cr.height > 2) {
      bands.push({ kind: 'top', left: 0, right: vw, top: 0, bottom: cr.bottom + 8 });
    }
  }
  if (!pure && scriptureBand && !scriptureBand.hidden) {
    const pr = scripturePreview.getBoundingClientRect();
    const cue = scriptureBand.querySelector('.ag-scripture-cue');
    const topEdge = Math.min(
      pr.height > 2 ? pr.top : vh,
      cue ? cue.getBoundingClientRect().top : vh,
    );
    if (topEdge < vh - 2) {
      bands.push({ kind: 'bottom', left: 0, right: vw, top: topEdge - 8, bottom: vh });
    }
  }

  if (!pure) {
    for (const btn of [backLink, tocBtn, autoToggle, etaEl, pureToggle]) {
      if (!btn || btn.hidden) continue;
      const r = btn.getBoundingClientRect();
      if (r.width > 1 && r.height > 1) {
        controls.push({ left: r.left - 4, right: r.right + 4, top: r.top - 4, bottom: r.bottom + 6 });
      }
    }
    if (prevBtn && !prevBtn.hidden && !prevBtn.disabled) {
      const r = prevBtn.getBoundingClientRect();
      controls.push({ left: r.left - 4, right: r.right + 6, top: r.top - 4, bottom: r.bottom + 4 });
    }
    if (nextBtn && !nextBtn.hidden) {
      const r = nextBtn.getBoundingClientRect();
      controls.push({ left: r.left - 6, right: r.right + 4, top: r.top - 4, bottom: r.bottom + 4 });
    }
  } else {
    for (const btn of [pureExit, autoPlay ? autoToggle : null]) {
      if (!btn || btn.hidden) continue;
      const r = btn.getBoundingClientRect();
      if (r.width > 1 && r.height > 1) {
        controls.push({ left: r.left - 4, right: r.right + 4, top: r.top - 4, bottom: r.bottom + 4 });
      }
    }
  }

  return { bands, controls };
}

function avoidOverlayLabelCollisions() {
  if (!frameDoc || !currentState.illustrated) return;
  const artFrame = frameDoc.getElementById('art-frame');
  const art = frameDoc.getElementById('art');
  const page = frameDoc.querySelector('.page');
  if (!artFrame || !art) return;

  const viewWin = frameDoc.defaultView;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const shown = el =>
    el &&
    !el.hidden &&
    el.getClientRects().length > 0 &&
    viewWin.getComputedStyle(el).visibility !== 'hidden' &&
    viewWin.getComputedStyle(el).display !== 'none' &&
    parseFloat(viewWin.getComputedStyle(el).opacity) > 0.05;

  // Gather ALL web teaching overlay labels across all 14 books
  const selector = [
    '#art-label',
    '#overlay-labels > span',
    '#overlay-labels > *',
    '#art-labels > span',
    '#art-labels > *',
    '#art-overlays > .art-overlay',
    '#art-overlays > *',
    '.art-overlay',
    '.art-label',
    '.overlay-label',
    '[data-label]',
  ].join(',');
  const labels = [...artFrame.querySelectorAll(selector)].filter(
    (el, idx, arr) => arr.indexOf(el) === idx,
  );

  // Reset side-arrow vertical avoidance shift first
  prevBtn?.style.removeProperty('--ag-prev-shift-y');
  nextBtn?.style.removeProperty('--ag-next-shift-y');

  // Reset any previous independent shift (both our translate and iframe reader-layout vars)
  for (const label of labels) {
    label.style.removeProperty('--reader-label-shift-x');
    label.style.removeProperty('--reader-label-shift-y');
    label.style.removeProperty('translate');
    delete label.dataset.readerLabelShift;
  }

  if (page?.matches('.summary-scene,.end-scene')) return;
  if (book.id === 'right-effort' && page?.dataset.scene === 'S10') return;
  if (!art.complete || !art.naturalWidth || !art.naturalHeight) return;

  // Let side arrows dodge labels within ±64px of their usual middle position before nudging labels
  const visibleLabelBoxes = labels
    .filter(label => shown(label) && (label.textContent || '').trim())
    .map(label => label.getBoundingClientRect())
    .filter(r => r.width >= 4 && r.height >= 4 && !(r.width > vw * 0.72 && r.height > vh * 0.55));
  const boxHits = (a, b, gap = 4) =>
    a.left < b.right + gap && a.right > b.left - gap && a.top < b.bottom + gap && a.bottom > b.top - gap;
  if (document.body.dataset.pure !== 'true' && frameDoc.body.dataset.readerFixedNavigation !== 'true' && visibleLabelBoxes.length) {
    const dodgeArrow = (btn, varName) => {
      if (!btn || btn.hidden || btn.disabled || btn.classList.contains('is-finish')) return;
      const r = btn.getBoundingClientRect();
      if (!visibleLabelBoxes.some(lb => boxHits(r, lb, 6))) return;
      const candidates = [];
      for (const delta of [-36, 36, -52, 52, -64, 64, -84, 84]) {
        const shifted = { left: r.left, right: r.right, top: r.top + delta, bottom: r.bottom + delta };
        if (shifted.top < 64 || shifted.bottom > vh - 80) continue;
        if (!visibleLabelBoxes.some(lb => boxHits(shifted, lb, 6))) {
          candidates.push(delta);
        }
      }
      if (candidates.length) {
        candidates.sort((a, b) => Math.abs(a) - Math.abs(b));
        btn.style.setProperty(varName, `${candidates[0]}px`);
      }
    };
    dodgeArrow(prevBtn, '--ag-prev-shift-y');
    dodgeArrow(nextBtn, '--ag-next-shift-y');
  }

  const { bands, controls } = collectOuterObstacles();
  if (!bands.length && !controls.length) return;

  const imgRect = art.getBoundingClientRect();
  const scale = Math.min(imgRect.width / art.naturalWidth, imgRect.height / art.naturalHeight);
  const width = art.naturalWidth * scale;
  const height = art.naturalHeight * scale;
  const paintLeft = imgRect.left + (imgRect.width - width) / 2;
  const paintTop = imgRect.top + (imgRect.height - height) / 2;

  const safe = {
    left: Math.max(paintLeft + 6, 8),
    right: Math.min(paintLeft + width - 6, vw - 8),
    top: Math.max(paintTop + 6, 8),
    bottom: Math.min(paintTop + height - 6, vh - 8),
  };
  for (const b of bands) {
    if (b.kind === 'top') safe.top = Math.max(safe.top, b.bottom + 4);
    if (b.kind === 'bottom') safe.bottom = Math.min(safe.bottom, b.top - 4);
  }

  const overlap = (a, b, gap = 0) =>
    a.left < b.right + gap && a.right > b.left - gap && a.top < b.bottom + gap && a.bottom > b.top - gap;

  const activePanels = [...artFrame.querySelectorAll('#panel-mask > .active, .picture-panel-focus > .active')]
    .filter(shown)
    .map(p => p.getBoundingClientRect());

  const entries = labels
    .filter(label => shown(label) && (label.textContent || '').trim())
    .map(label => {
      const rawRect = label.getBoundingClientRect();
      if (rawRect.width < 4 || rawRect.height < 4) return null;
      // Never shift giant full-frame wrapper containers
      if (rawRect.width > vw * 0.72 && rawRect.height > vh * 0.55) return null;

      const walker = frameDoc.createTreeWalker(label, NodeFilter.SHOW_TEXT);
      const fragments = [];
      let node;
      while ((node = walker.nextNode())) {
        if (!node.textContent.trim() || !shown(node.parentElement)) continue;
        const range = frameDoc.createRange();
        range.selectNodeContents(node);
        fragments.push(...[...range.getClientRects()].filter(r => r.width && r.height));
      }
      if (!fragments.length) return null;
      const css = viewWin.getComputedStyle(label);
      const hasBg =
        css.backgroundImage !== 'none' ||
        (css.backgroundColor !== 'transparent' && css.backgroundColor !== 'rgba(0, 0, 0, 0)');
      const boxes = hasBg ? [rawRect] : fragments;
      const rect = {
        left: Math.min(...boxes.map(b => b.left)),
        right: Math.max(...boxes.map(b => b.right)),
        top: Math.min(...boxes.map(b => b.top)),
        bottom: Math.max(...boxes.map(b => b.bottom)),
      };

      // Constrain panel-local comic labels to their active panel when they fit inside it
      const panel = activePanels.find(
        box =>
          (rect.left + rect.right) / 2 >= box.left &&
          (rect.left + rect.right) / 2 <= box.right &&
          (rect.top + rect.bottom) / 2 >= box.top &&
          (rect.top + rect.bottom) / 2 <= box.bottom &&
          rect.right - rect.left <= box.width - 12 &&
          rect.bottom - rect.top <= box.height - 12,
      );
      const bounds = panel
        ? {
            left: Math.max(safe.left, panel.left + 6),
            right: Math.min(safe.right, panel.right - 6),
            top: Math.max(safe.top, panel.top + 6),
            bottom: Math.min(safe.bottom, panel.bottom - 6),
          }
        : safe;

      const affected =
        bands.some(b => overlap(rect, b)) ||
        controls.some(c => overlap(rect, c)) ||
        rect.left < safe.left - 1 ||
        rect.right > safe.right + 1 ||
        rect.top < safe.top - 1 ||
        rect.bottom > safe.bottom + 1;

      return { label, rect, bounds, affected, window: label.dataset.window };
    })
    .filter(Boolean);

  // Keep each window's labels in their original column & vertical reading order (e.g. 六處 p.20 十八界)
  const affectedWindows = new Set(
    entries.filter(e => e.affected && e.window !== undefined).map(e => e.window),
  );
  for (const e of entries) {
    if (affectedWindows.has(e.window)) e.affected = true;
  }
  for (const e of entries) {
    if (!e.affected) e.finalRect = e.rect;
  }

  const fixed = entries.filter(e => !e.affected).map(e => e.rect);
  const moving = entries.filter(e => e.affected);
  for (const e of moving) {
    e.fromBottom =
      e.window === undefined
        ? e.rect.bottom > safe.bottom
        : entries.some(o => o.window === e.window && o.rect.bottom > safe.bottom);
  }
  moving.sort(
    (a, b) =>
      a.fromBottom - b.fromBottom ||
      (a.fromBottom ? b.rect.bottom - a.rect.bottom : a.rect.top - b.rect.top),
  );

  for (const entry of moving) {
    const rect = entry.rect;
    const obstacles = [...controls, ...fixed];
    if (book.id === 'mindfulness' && entry.label.textContent.trim() === '觀身不淨') {
      obstacles.push({
        left: paintLeft + width * 0.67,
        right: paintLeft + width * 0.79,
        top: paintTop + height * 0.18,
        bottom: paintTop + height * 0.26,
      });
    }

    const moved = (x, y) => ({
      left: rect.left + x,
      right: rect.right + x,
      top: rect.top + y,
      bottom: rect.bottom + y,
    });
    const windowPeers =
      entry.window === undefined
        ? []
        : entries.filter(o => o !== entry && o.window === entry.window && o.finalRect);

    const findShift = b => {
      const ys = [0, b.top - rect.top, b.bottom - rect.bottom];
      const xs = [0, b.left - rect.left, b.right - rect.right];
      for (const obs of obstacles) {
        ys.push(obs.top - rect.bottom - 6, obs.bottom - rect.top + 6);
        if (entry.window === undefined) {
          xs.push(obs.left - rect.right - 6, obs.right - rect.left + 6);
        }
      }
      const fits = box =>
        box.left >= b.left - 0.5 &&
        box.right <= b.right + 0.5 &&
        box.top >= b.top - 0.5 &&
        box.bottom <= b.bottom + 0.5 &&
        obstacles.every(obs => !overlap(box, obs, 4)) &&
        windowPeers.every(other => {
          const order = rect.top + rect.bottom - other.rect.top - other.rect.bottom;
          return (
            Math.abs(order) < 0.5 ||
            (order < 0 ? box.bottom + 4 <= other.finalRect.top : box.top >= other.finalRect.bottom + 4)
          );
        });
      const candidates = (entry.window === undefined ? [...new Set(xs)] : [0]).flatMap(x =>
        [...new Set(ys)].map(y => [x, y]),
      );
      return candidates
        .filter(([x, y]) => fits(moved(x, y)))
        .sort((a, b2) => Math.hypot(a[0] * 1.15, a[1]) - Math.hypot(b2[0] * 1.15, b2[1]))[0];
    };

    let shift = findShift(entry.bounds) || (entry.bounds !== safe ? findShift(safe) : null);
    const limited = !shift;
    if (!shift) {
      shift = [
        Math.max(safe.left - rect.left, Math.min(0, safe.right - rect.right)),
        Math.max(safe.top - rect.top, Math.min(0, safe.bottom - rect.bottom)),
      ];
    }
    const [x, y] = shift;
    if (limited || Math.abs(x) > 0.5 || Math.abs(y) > 0.5) {
      entry.label.style.setProperty('--reader-label-shift-x', `${x.toFixed(1)}px`);
      entry.label.style.setProperty('--reader-label-shift-y', `${y.toFixed(1)}px`);
      entry.label.style.setProperty('translate', `${x.toFixed(1)}px ${y.toFixed(1)}px`, 'important');
      entry.label.dataset.readerLabelShift = limited ? 'limited' : 'true';
    }
    entry.finalRect = moved(x, y);
    fixed.push(entry.finalRect);
  }
}

let lastHeartPageKey = null;

function alignHeartSutraRightEdge(force = false) {
  if (!frameDoc || activeLang === 'en') return;
  const vb = frameDoc.querySelector('.heart-scene .verse-body');
  if (!vb) return;
  const pos = readInnerPosition();
  const key = pos ? `${pos.index}/${pos.total}` : 'heart';
  if (!force && lastHeartPageKey === key) return;
  lastHeartPageKey = key;
  // In direction: rtl, scrollLeft = 0 is the rightmost column (#page-title + opening line).
  vb.scrollLeft = 0;
  requestAnimationFrame(() => {
    if (vb.isConnected) vb.scrollLeft = 0;
  });
}

function clearPortraitCohesiveLayout(artFrame, wideArt) {
  delete document.body.dataset.portraitCohesive;
  document.documentElement.style.removeProperty('--ag-art-center-y');
  captionBand?.style.removeProperty('--ag-portrait-cap-top');
  scriptureBand?.style.removeProperty('--ag-portrait-scr-top');
  artFrame?.style.removeProperty('--ag-art-top');
  wideArt?.style.removeProperty('--ag-art-top');
}

function layoutInnerArtwork() {
  if (!frameDoc) return;
  syncOuterBandClearance();
  const art = frameDoc.querySelector('#art');
  const artFrame = frameDoc.querySelector('#art-frame');
  const wideArt = frameDoc.getElementById('wide-art');
  if (!art || !artFrame || !currentState.illustrated) {
    clearPortraitCohesiveLayout(artFrame, wideArt);
    return;
  }
  const vw = frameWin.innerWidth || window.innerWidth;
  const vh = frameWin.innerHeight || window.innerHeight;
  const ratio =
    art.complete && art.naturalWidth && art.naturalHeight
      ? art.naturalWidth / art.naturalHeight
      : 16 / 9;

  // Always show complete uncropped artwork (full 4:3 or 16:9 contained as large as viewport allows)
  const w = Math.min(vw, vh * ratio);
  const h = w / ratio;
  artFrame.style.setProperty('--ag-frame-w', `${w.toFixed(2)}px`);
  artFrame.style.setProperty('--ag-frame-h', `${h.toFixed(2)}px`);

  // Synchronize optional 2.42:1 clean wide plate locked to the exact center #art-frame
  if (wideArt) {
    const wideScale =
      Number(wideArt.dataset.wideScale) ||
      frameWin.FIVE_AGGREGATES_I18N?.WIDE_SCALE ||
      frameWin.FOUR_TRUTHS_I18N?.WIDE_SCALE ||
      1.35;
    wideArt.style.setProperty('--ag-wide-w', `${(w * wideScale).toFixed(2)}px`);
    wideArt.style.setProperty('--ag-wide-h', `${h.toFixed(2)}px`);
  }

  // On portrait phones/tablets, group narration + uncropped artwork + scripture cohesively
  // over the warm ambient backdrop instead of leaving huge empty black slabs above & below.
  const isPortraitCohesive = vw < vh && vw <= 900 && document.body.dataset.pure !== 'true';
  if (isPortraitCohesive) {
    document.body.dataset.portraitCohesive = 'true';
    const topbarBottom = Math.ceil(
      Math.max(
        backLink && !backLink.hidden ? backLink.getBoundingClientRect().bottom : 0,
        tocBtn && !tocBtn.hidden ? tocBtn.getBoundingClientRect().bottom : 0,
        68,
      ) + 10,
    );
    const bottomButtons = [etaEl, autoToggle, pureToggle, nextBtn?.classList.contains('is-finish') ? nextBtn : null];
    let controlsTop = vh - 76;
    for (const btn of bottomButtons) {
      if (!btn || btn.hidden) continue;
      const r = btn.getBoundingClientRect();
      if (r.height > 2) controlsTop = Math.min(controlsTop, Math.floor(r.top - 10));
    }
    const hasCap = Boolean(captionBand && !captionBand.hidden && captionContent.textContent.trim());
    const hasScr = Boolean(scriptureBand && !scriptureBand.hidden && scripturePreview.textContent.trim());
    const capH = hasCap ? Math.min(Math.ceil(captionContent.scrollHeight + 24), Math.round(vh * 0.24)) : 0;
    const scrRectH = hasScr ? Math.ceil(scriptureBand.getBoundingClientRect().height || 110) : 0;
    const scrH = hasScr ? Math.max(scrRectH, 76) : 0; // fix21: actual height; 25% cap let panel invade controls
    const gap = 12;
    const stackH = (capH ? capH + gap : 0) + h + (scrH ? gap + scrH : 0);
    const availH = Math.max(h + 40, controlsTop - topbarBottom);
    const stackTop = Math.max(topbarBottom, Math.round(topbarBottom + (availH - stackH) * 0.45));
    const capTop = stackTop;
    let artTop = capTop + (capH ? capH + gap : 0);
    let scrTop = Math.round(artTop + h + gap);
    if (hasScr && scrTop + scrH > controlsTop) {
      const overflow = scrTop + scrH - controlsTop;
      const shiftUp = Math.min(overflow, Math.max(0, artTop - (topbarBottom + (capH ? capH + 6 : 0))));
      artTop -= shiftUp;
      scrTop = Math.min(controlsTop - scrH, Math.round(artTop + h + 8));
    }
    const artCenterY = Math.round(artTop + h / 2);
    artFrame.style.setProperty('--ag-art-top', `${artCenterY}px`);
    wideArt?.style.setProperty('--ag-art-top', `${artCenterY}px`);
    document.documentElement.style.setProperty('--ag-art-center-y', `${artCenterY}px`);
    captionBand?.style.setProperty('--ag-portrait-cap-top', `${Math.max(topbarBottom, Math.round(artTop - gap - capH))}px`);
    scriptureBand?.style.setProperty('--ag-portrait-scr-top', `${Math.min(scrTop, controlsTop - scrH)}px`); // fix21: never push panel into bottom controls
  } else {
    clearPortraitCohesiveLayout(artFrame, wideArt);
  }

  // Soft-blurred ambient edge fill behind the sharp uncropped picture (eliminates stark black pillars/bars).
  // When SutraZenWideArtwork replaces #art with a transparent SVG placeholder, use #wide-art's real image.
  const wideSrc = wideArt && !wideArt.hidden && wideArt.getAttribute('src')
    ? (wideArt.currentSrc || wideArt.getAttribute('src') || '')
    : '';
  const origArtSrc = frameWin?.SutraZenWideArtwork?.originalSource?.(art) || '';
  const rawArtSrc = art.currentSrc || art.getAttribute('src') || '';
  const src = wideSrc || (rawArtSrc.startsWith('data:image/svg+xml') ? origArtSrc : rawArtSrc);
  if (src) {
    let amb = frameDoc.getElementById('ag-ambient-bg');
    if (!amb) {
      amb = frameDoc.createElement('img');
      amb.id = 'ag-ambient-bg';
      amb.alt = '';
      amb.setAttribute('aria-hidden', 'true');
      // wideArt may live outside #image-stage (books 5-14): insert via the reference node's own parent.
      (wideArt?.parentNode || artFrame.parentNode)?.insertBefore(amb, wideArt || artFrame);
    }
    if (amb.getAttribute('src') !== src) {
      amb.setAttribute('src', src);
    }
  }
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
  // Note: some books (e.g. twelve-links p.1-2, four-truths p.22-23) mark illustrated pages with .document-scene;
  // only treat a page as text-only when it actually uses a text/heart/afterword/summary layout!
  if (page.matches('.text-scene,.afterword-scene,.heart-scene,.text-summary-scene,.summary-scene')) return false;
  return true;
}

function extractCaptionMarkup() {
  if (!frameDoc) return '';
  const parts = [];
  const caption = frameDoc.querySelector('#caption');
  if (caption && !caption.hidden) {
    const clone = caption.cloneNode(true);
    for (const hidden of clone.querySelectorAll('[hidden], .caption-sizer, [aria-hidden="true"]')) hidden.remove();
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

function scriptureSourceLabel(sourceHref) {
  try {
    const hostname = new URL(sourceHref, location.href).hostname;
    if (hostname === 'suttacentral.net' || hostname.endsWith('.suttacentral.net')) return ui.sheetSource;
  } catch {}
  return ui.sheetGuide;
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

// Runtime-only game immersion filter (standalone web books stay untouched).
// Skips four-truths Scene 9 (related.jpg series promo) and trailing editorial/afterword
// pages so players flow directly from the Dharma closing into game outro dialogue.
// Keeps six-senses & five-aggregates "Who Am I?" opening intact.
const GAME_SKIP_SCENE_VALUES = Object.freeze({
  'four-truths': new Set(['8', '10']),
  'five-aggregates': new Set(['15']),
  'six-senses': new Set(['15']),
  'twelve-links': new Set(['19']),
  'eightfold-path': new Set(['14']),
  'four-purities-six-recollections': new Set(['afterword']),
  'mindfulness': new Set(['afterword']),
  'right-effort': new Set(['S11']),
  'four-fruits-ten-fetters': new Set(['afterword']),
});

function isSkippedSceneOption(opt) {
  if (!opt) return false;
  return Boolean(GAME_SKIP_SCENE_VALUES[book.id]?.has(String(opt.value)));
}

function getEffectiveLastIndex(pos) {
  if (!pos) return 0;
  return Math.max(0, getSharedEffectiveLastIndex(book.id, pos.total));
}

function isSkippedCurrentPage(pos = readInnerPosition()) {
  if (!frameDoc) return false;
  if (pos && pos.index > getEffectiveLastIndex(pos)) return true;
  const select = frameDoc.getElementById('page-select');
  const selectedOpt = select && select.selectedIndex >= 0 ? select.options[select.selectedIndex] : null;
  if (selectedOpt && isSkippedSceneOption(selectedOpt)) return true;
  if (book.id === 'four-truths') {
    const art = frameDoc.getElementById('art');
    const src = art?.getAttribute('src') || '';
    if (src.endsWith('related.jpg')) return true;
  }
  return false;
}

function stepAcrossSkippedPages(direction = 1) {
  if (!frameDoc) return false;
  const btnId = direction < 0 ? 'previous' : 'next';
  let moved = false;
  for (let guard = 0; guard < 16; guard += 1) {
    const pos = readInnerPosition();
    if (!isSkippedCurrentPage(pos)) break;
    if (direction > 0 && pos && pos.index >= getEffectiveLastIndex(pos)) {
      const prevBtnInner = frameDoc.getElementById('previous');
      if (!prevBtnInner || prevBtnInner.disabled) break;
      prevBtnInner.click();
      moved = true;
      continue;
    }
    const btn = frameDoc.getElementById(btnId);
    if (!btn || btn.disabled) break;
    const before = pos?.index;
    btn.click();
    moved = true;
    const after = readInnerPosition()?.index;
    if (after === before) break;
  }
  return moved;
}

// fix17: summary-scene entry guard. fix16's one-shot scrollTop=0 resets
// (immediate + rAF + 60/250ms) did not hold on iPhone: the title was still
// above the visible area seconds after entry, i.e. the displacement either
// happens after 250ms (late layout/font/image) or the reset path was skipped
// (title already present). Guard the true top for 2.5s after entry, stopping
// the moment the user touches/wheels the summary, so normal scrolling after
// entry is never fought. Portrait only (called from the portrait gate).
let agSummaryGuard = null;
function startSummaryTopGuard(summaryEl) {
  if (!summaryEl) return;
  if (agSummaryGuard) agSummaryGuard.stop();
  let userMoved = false;
  const onUser = () => { userMoved = true; };
  summaryEl.addEventListener('touchstart', onUser, { passive: true });
  summaryEl.addEventListener('pointerdown', onUser);
  summaryEl.addEventListener('wheel', onUser, { passive: true });
  const started = Date.now();
  const tick = () => {
    if (!userMoved && summaryEl.scrollTop !== 0) summaryEl.scrollTop = 0;
    if (userMoved || Date.now() - started > 2500) stop();
  };
  const timer = setInterval(tick, 50);
  const stop = () => {
    clearInterval(timer);
    summaryEl.removeEventListener('touchstart', onUser);
    summaryEl.removeEventListener('pointerdown', onUser);
    summaryEl.removeEventListener('wheel', onUser);
    if (agSummaryGuard && agSummaryGuard.el === summaryEl) agSummaryGuard = null;
  };
  agSummaryGuard = { el: summaryEl, stop, get userMoved() { return userMoved; } };
  tick();
}

// fix17: ?debug=1 readout for the next device pass (normal players unaffected).
let agDebugEl = null;
function updateReaderDebug(summaryEl, pos) {
  if (params.get('debug') !== '1') return;
  // fix18: refresh readout live (scrolling did not update sumTop on device)
  if (!updateReaderDebug.timer) {
    updateReaderDebug.timer = setInterval(() => {
      const el = frameDoc?.querySelector('.page.summary-scene #art-summary');
      if (el && agDebugEl) updateReaderDebug(el, readInnerPosition());
    }, 300);
  }
  if (!agDebugEl) {
    agDebugEl = document.createElement('div');
    agDebugEl.style.cssText = 'position:fixed;left:4px;right:4px;top:4px;z-index:9999;background:rgba(0,0,0,.82);color:#7CFC00;font:11px/1.5 monospace;padding:4px 6px;border-radius:6px;pointer-events:none;white-space:pre-wrap;word-break:break-all';
    document.body.appendChild(agDebugEl);
  }
  const titleEl = summaryEl?.querySelector('.ag-scene-title, #page-title');
  const sRect = summaryEl?.getBoundingClientRect();
  const tRect = titleEl?.getBoundingClientRect();
  const lab = frameDoc?.querySelector('#art-scene-labels .scene-art-label');
  const labCss = lab ? frameWin.getComputedStyle(lab) : null;
  const labRect = lab?.getBoundingClientRect();
  const sumCard = frameDoc?.querySelector('.page.summary-scene #summary-overlay');
  const sumRect = sumCard?.getBoundingClientRect();
  const prevRect = prevBtn?.getBoundingClientRect();
  const labCv = frameDoc?.getElementById('ag-label-canvas');
  const extra = ` lab=${lab ? `${labCss.color}/${labCss.fontSize}/${labCss.mixBlendMode}@${Math.round(labRect.left)},${Math.round(labRect.top)} ${Math.round(labRect.width)}x${Math.round(labRect.height)}` : '-'} labCv=${labCv ? labCv.dataset.agDrawn : '-'} card=${sumRect ? `${Math.round(sumRect.left)},${Math.round(sumRect.top)} ${Math.round(sumRect.width)}x${Math.round(sumRect.height)}` : '-'} prev=${prevRect ? `${Math.round(prevRect.left)}-${Math.round(prevRect.right)}` : '-'}`;
  agDebugEl.textContent = extra + ' ' + (summaryEl
    ? `dbg idx=${pos?.index} sumTop=${Math.round(summaryEl.scrollTop)} clientH=${summaryEl.clientHeight} scrollH=${summaryEl.scrollHeight} titleOff=${titleEl ? titleEl.offsetTop : '-'} titleRel=${tRect && sRect ? Math.round(tRect.top - sRect.top) : '-'} docTop=${Math.round(frameDoc?.documentElement?.scrollTop || 0)} marker=${summaryEl.dataset.agTopResetFor || '-'} guard=${agSummaryGuard ? (agSummaryGuard.userMoved ? 'user' : 'on') : 'off'}`
    : `dbg idx=${pos?.index} no-summary docTop=${Math.round(frameDoc?.documentElement?.scrollTop || 0)}`);
}

function syncFromIframe() {
  if (!frameDoc) return;
  if (isSkippedCurrentPage()) {
    const posBefore = readInnerPosition();
    const dir = posBefore && posBefore.index > getEffectiveLastIndex(posBefore) ? -1 : 1;
    stepAcrossSkippedPages(dir);
  }
  const pos = readInnerPosition();
  const effectiveLast = getEffectiveLastIndex(pos);
  const effectiveTotal = effectiveLast + 1;
  const illustrated = isIllustratedPage();
  const isHeartScene = Boolean(frameDoc.querySelector('.page.heart-scene'));
  const isNewTextScene = !illustrated && pos && pos.index !== currentState.index;
  currentState = {
    index: pos?.index ?? currentState.index,
    total: pos?.total ?? currentState.total,
    illustrated,
  };

  frameDoc.body.classList.toggle('ag-inner-illustrated', illustrated);
  frameDoc.body.classList.toggle('ag-inner-text-page', !illustrated);
  document.body.dataset.illustrated = String(illustrated);
  // fix24: labels/summary card still failed on device after CSS-only
  // rounds (equal-specificity later book rules / container units).
  // Inline !important styles beat every stylesheet rule. Portrait only.
  if (window.matchMedia('(max-width: 719px) and (orientation: portrait)').matches) {
    const setImp = (el, prop, val) => el?.style.setProperty(prop, val, 'important');
    const labelHost = frameDoc.getElementById('art-scene-labels');
    if (labelHost && labelHost.children.length) {
      labelHost.hidden = false;
      setImp(labelHost, 'display', 'block');
      setImp(labelHost, 'z-index', '40');
      setImp(labelHost, 'opacity', '1');
      setImp(labelHost, 'visibility', 'visible');
      for (const label of labelHost.querySelectorAll('.scene-art-label')) {
        setImp(label, 'mix-blend-mode', 'normal');
        setImp(label, 'opacity', '1');
        setImp(label, 'visibility', 'visible');
        setImp(label, 'color', '#3a2a18');
        setImp(label, '-webkit-text-fill-color', '#3a2a18');
        setImp(label, 'background-color', 'rgba(255,248,225,0.94)');
        setImp(label, 'z-index', '41');
        const fs = parseFloat(frameWin.getComputedStyle(label).fontSize);
        if (!Number.isFinite(fs) || fs < 12) setImp(label, 'font-size', '13px');
        for (const child of label.querySelectorAll('*')) {
          setImp(child, 'color', '#3a2a18');
          setImp(child, '-webkit-text-fill-color', '#3a2a18');
          setImp(child, 'opacity', '1');
          setImp(child, 'visibility', 'visible');
        }
      }
      // fix26: device debug showed labels sized/dark/normal-blend yet
      // glyphs never painted (iOS drops the label layer inside the
      // container-type art-frame, same family as cutscene/map layers).
      // Draw label text into a fresh fixed canvas in the inner document
      // (single layer, like the proven cutscene canvas) at each label's
      // measured rect; original DOM stays for accessibility.
      const labels = [...labelHost.querySelectorAll('.scene-art-label')];
      let cv = frameDoc.getElementById('ag-label-canvas');
      if (!cv) {
        cv = frameDoc.createElement('canvas');
        cv.id = 'ag-label-canvas';
        cv.setAttribute('aria-hidden', 'true');
        cv.style.cssText = 'position:fixed;inset:0;z-index:90;pointer-events:none';
        frameDoc.body.appendChild(cv);
      }
      const vw = frameWin.innerWidth, vh = frameWin.innerHeight;
      const dpr = Math.min(frameWin.devicePixelRatio || 1, 2);
      if (cv.width !== Math.round(vw * dpr) || cv.height !== Math.round(vh * dpr)) {
        cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr);
        cv.style.width = vw + 'px'; cv.style.height = vh + 'px';
      }
      const ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);
      // fix27: expanding each box to its widest line made neighbouring
      // labels overlap on device (Dharma-follower covered by
      // Stream-entry). Wrap long lines at spaces/hyphens instead of
      // widening, then nudge/shrink any boxes that still overlap so
      // every label's full text stays visible. Portrait only (above).
      const items = [];
      for (const label of labels) {
        const r = label.getBoundingClientRect();
        const rawLines = (label.innerText || label.textContent || '')
          .split('\n').map(s => s.trim()).filter(Boolean);
        if (!rawLines.length || r.width < 8 || r.height < 8) continue;
        let fs = Math.max(11, Math.min(20, (r.height / rawLines.length) * 0.72));
        const setFont = () => { ctx.font = `700 ${fs}px "PingFang TC","Noto Sans TC",sans-serif`; };
        setFont();
        const maxTextW = Math.min(128, r.width + 26);
        const lines = [];
        for (const raw of rawLines) {
          if (ctx.measureText(raw).width <= maxTextW) { lines.push(raw); continue; }
          const tokens = raw.match(/[^ \t-]+-?|[ \t]+/g) || [raw];
          let cur = '';
          for (const tok of tokens) {
            const next = cur + tok;
            if (cur.trim() && ctx.measureText(next.trim()).width > maxTextW) {
              lines.push(cur.trim()); cur = tok.trimStart();
            } else cur = next;
          }
          if (cur.trim()) lines.push(cur.trim());
        }
        let widest = Math.max(...lines.map(s => ctx.measureText(s).width));
        if (widest > maxTextW) { // single unbreakable token: shrink to fit
          fs = Math.max(8.5, fs * maxTextW / widest); setFont();
          widest = Math.max(...lines.map(s => ctx.measureText(s).width));
        }
        const bw = Math.min(vw - 8, Math.max(r.width, widest + 14));
        const bh = Math.max(r.height, lines.length * fs * 1.25 + 8);
        const cx = Math.min(Math.max(r.left + r.width / 2, bw / 2 + 2), vw - bw / 2 - 2);
        items.push({ lines, fs, bw, bh, cx, cy: r.top + r.height / 2 });
      }
      for (let iter = 0; iter < 4; iter++) {
        let moved = false;
        for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
          const a = items[i], b = items[j];
          const yOverlap = Math.abs(a.cy - b.cy) < (a.bh + b.bh) / 2;
          const xOverlap = (a.bw + b.bw) / 2 - Math.abs(a.cx - b.cx);
          if (!yOverlap || xOverlap <= 0) continue;
          moved = true;
          const dir = a.cx <= b.cx ? 1 : -1, shift = xOverlap / 2 + 1;
          a.cx = Math.min(Math.max(a.cx - dir * shift, a.bw / 2 + 2), vw - a.bw / 2 - 2);
          b.cx = Math.min(Math.max(b.cx + dir * shift, b.bw / 2 + 2), vw - b.bw / 2 - 2);
          if ((a.bw + b.bw) / 2 - Math.abs(a.cx - b.cx) > 0) {
            for (const it of [a, b]) { it.fs = Math.max(8.5, it.fs * 0.9); it.bw *= 0.92; }
          }
        }
        if (!moved) break;
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      let drawn = 0;
      for (const it of items) {
        ctx.font = `700 ${it.fs}px "PingFang TC","Noto Sans TC",sans-serif`;
        ctx.fillStyle = 'rgba(255,248,225,0.94)';
        ctx.beginPath();
        ctx.roundRect(it.cx - it.bw / 2, it.cy - it.bh / 2, it.bw, it.bh, 6);
        ctx.fill();
        ctx.fillStyle = '#3a2a18';
        it.lines.forEach((s, i) => {
          ctx.fillText(s, it.cx, it.cy + (i - (it.lines.length - 1) / 2) * it.fs * 1.25, it.bw - 8);
        });
        drawn++;
      }
      cv.dataset.agDrawn = String(drawn);
    } else {
      frameDoc.getElementById('ag-label-canvas')?.remove();
    }
    const summaryOverlay = frameDoc.querySelector('.page.summary-scene #summary-overlay');
    if (summaryOverlay) {
      // fix25: #summary-overlay's parent (#closing-shade) can start
      // off-screen (wide-art centering, parent.left ~ -69), so a plain
      // left:76px landed the card at viewport x~7 under the prev button.
      // Offset by the parent's actual rect so the card sits at x=76.
      const parentRect = summaryOverlay.parentElement?.getBoundingClientRect();
      setImp(summaryOverlay, 'left', `${Math.round(76 - (parentRect?.left || 0))}px`);
      setImp(summaryOverlay, 'right', 'auto');
      setImp(summaryOverlay, 'width', 'calc(100vw - 92px)');
      setImp(summaryOverlay, 'padding-left', '20px');
      setImp(summaryOverlay, 'box-sizing', 'border-box');
      for (const row of summaryOverlay.querySelectorAll('.summary-row')) {
        setImp(row, 'position', 'static');
        setImp(row, 'left', 'auto');
        setImp(row, 'width', 'auto');
        setImp(row, 'padding-left', '8px');
      }
    }
  }
  // fix14: portrait text scene title + scroll reset AFTER layout classes
  // apply (resetting before layout let content shift and clip line 1).
  if (!illustrated && window.matchMedia('(max-width: 719px) and (orientation: portrait)').matches) {
    const scene = frameDoc.querySelector('.page:not(.heart-scene) .scene');
    // fix15: summary-scene title must live inside #art-summary (the fixed
    // scroll overlay); in .scene it is covered by art/summary layers.
    const summaryEl = frameDoc.querySelector('.page.summary-scene #art-summary');
    const titleHost = summaryEl || scene;
    const existingTitle = summaryEl
      ? summaryEl.querySelector('#page-title')
      : frameDoc.querySelector('.page:not(.heart-scene) #page-title');
    if (titleHost && (!existingTitle || !existingTitle.textContent.trim())) {
      let titleEl2 = titleHost.querySelector('.ag-scene-title')
        || frameDoc.querySelector('.page.summary-scene .ag-scene-title');
      const opt = frameDoc.getElementById('page-select')?.selectedOptions?.[0];
      const rawTitle = (opt?.textContent || '').replace(/^\s*[\d０-９]+\s*[.、:：\-]\s*/, '').trim();
      if (rawTitle) {
        const titleMoved = !titleEl2 || titleEl2.parentNode !== titleHost;
        if (!titleEl2) {
          titleEl2 = frameDoc.createElement('div');
          titleEl2.className = 'ag-scene-title';
        }
        if (titleEl2.parentNode !== titleHost || titleHost.firstElementChild !== titleEl2) titleHost.prepend(titleEl2);
        if (titleEl2.textContent !== rawTitle) titleEl2.textContent = rawTitle;
        // fix16: title insertion can land in a later sync than the scene
        // change (isNewTextScene already false), and scroll anchoring then
        // leaves #art-summary scrolled past the title. Force true top on
        // insertion/move, once per scene index, without fighting later
        // user scrolling (guarded by dataset marker).
        if (summaryEl && (titleMoved || summaryEl.dataset.agTopResetFor !== String(pos?.index))) {
          summaryEl.dataset.agTopResetFor = String(pos?.index);
          startSummaryTopGuard(summaryEl);
        }
      }
    }
    // fix17: guard entry even when the title already existed (insertion
    // block above skipped) — that path never reset scroll in fix16.
    if (summaryEl && summaryEl.dataset.agTopResetFor !== String(pos?.index)) {
      summaryEl.dataset.agTopResetFor = String(pos?.index);
      startSummaryTopGuard(summaryEl);
    }
    updateReaderDebug(summaryEl, pos);
    if (isNewTextScene) {
      const resetScroll = () => {
        frameWin?.scrollTo(0, 0);
        frameDoc.documentElement.scrollTop = 0;
        frameDoc.body.scrollTop = 0;
        // fix15: summary-scene scrolls inside #art-summary, not the window
        if (summaryEl) summaryEl.scrollTop = 0;
      };
      resetScroll();
      requestAnimationFrame(() => requestAnimationFrame(resetScroll));
      setTimeout(resetScroll, 60);
    }
  }
  // fix25: debug readout also on illustrated pages (scene labels live there)
  if (illustrated && params.get('debug') === '1') {
    updateReaderDebug(frameDoc.querySelector('.page.summary-scene #art-summary'), pos);
  }

  // Hide pure-art toggle on text-only / Heart Sutra / summary pages
  if (pureToggle.hidden !== !illustrated) pureToggle.hidden = !illustrated;
  if (!illustrated && pureMode) {
    pureMode = false;
  }
  applyPureUI();

  if (pos) {
    const select = frameDoc.getElementById('page-select');
    const visibleOptions = select ? [...select.options].filter(opt => !isSkippedSceneOption(opt)) : [];
    const sceneTotal = visibleOptions.length > 0
      ? visibleOptions.length
      : (BOOK_READING_META[book.id]?.scenes || effectiveTotal);
    const selectedOpt = select && select.selectedIndex >= 0 ? select.options[select.selectedIndex] : null;
    const visibleIdx = selectedOpt ? visibleOptions.indexOf(selectedOpt) : -1;
    const sceneIndex = visibleIdx >= 0
      ? visibleIdx + 1
      : Math.min(sceneTotal, Math.max(1, Math.ceil(((Math.min(pos.index, effectiveLast) + 1) / Math.max(1, effectiveTotal)) * sceneTotal)));
    const sceneText = activeLang === 'en'
      ? `Scene ${sceneIndex} / ${sceneTotal}`
      : `第 ${sceneIndex} / ${sceneTotal} 幕`;
    if (posEl.textContent !== sceneText) posEl.textContent = sceneText;

    const clampedIndex = Math.min(pos.index, effectiveLast);
    const readingInfo = computeRemainingReading(book.id, clampedIndex, effectiveTotal, activeLang);
    const ratio = Math.max(0, Math.min(1, (clampedIndex + 1) / Math.max(1, effectiveTotal)));
    if (progressFillEl) progressFillEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (progressEl) progressEl.setAttribute('aria-valuenow', String(readingInfo.percent));
    if (etaEl) {
      const compact = window.innerWidth <= 560;
      const etaText = formatRemainingReading(book.id, clampedIndex, effectiveTotal, activeLang, { compact });
      if (etaEl.textContent !== etaText) etaEl.textContent = etaText;
      if (etaEl.hidden) etaEl.hidden = false;
    }

    const validEightfold = book.id !== EIGHTFOLD_BOOK_ID || pos.total === EIGHTFOLD_CURRENT_STEPS;
    if (validEightfold && pos.index !== lastSavedIndex && !finishing) {
      store.savePosition(book.id, pos.index);
      lastSavedIndex = pos.index;
    }
    const isFirst = pos.index <= 0;
    const isLast = pos.index >= effectiveLast;
    if (prevBtn.disabled !== isFirst) prevBtn.disabled = isFirst;
    if (nextBtn.disabled) nextBtn.disabled = false;
    nextBtn.classList.toggle('is-finish', isLast);
    if (nextFinishText.hidden !== !isLast) nextFinishText.hidden = !isLast;
    const finishText = reviewing ? ui.reviewDone : ui.finish;
    if (nextFinishText.textContent !== finishText) nextFinishText.textContent = finishText;
    const nextLabel = isLast ? finishText : ui.next;
    if (nextBtn.getAttribute('aria-label') !== nextLabel) nextBtn.setAttribute('aria-label', nextLabel);
    if (autoToggle && autoToggle.hidden !== isLast) autoToggle.hidden = isLast;
    if (isLast && autoPlay) stopAutoPlay();
  }

  if (illustrated || isHeartScene) {
    const capHtml = extractCaptionMarkup();
    if (captionContent.innerHTML !== capHtml) captionContent.innerHTML = capHtml;
    const captionHidden = !capHtml.replace(/<[^>]+>/g, '').trim();
    if (captionBand.hidden !== captionHidden) captionBand.hidden = captionHidden;
  } else {
    if (!captionBand.hidden) captionBand.hidden = true;
  }

  if (illustrated) {
    const scripture = extractScriptureData();
    if (scripturePreview.textContent !== scripture.previewText) scripturePreview.textContent = scripture.previewText;
    const scriptureHidden = !scripture.previewText;
    if (scriptureBand.hidden !== scriptureHidden) scriptureBand.hidden = scriptureHidden;
    // Keep the open sheet's actual link/text nodes and focus until its source changes.
    const fullHtml = scripture.fullHtml || `<p>${scripture.previewText}</p>`;
    if (sheetVerse.innerHTML !== fullHtml) sheetVerse.innerHTML = fullHtml;
    sheetSource.dataset.rawSourceHref = scripture.sourceHref || '';
    const inAppHref = resolveInAppSutraUrlSync({
      rawHref: scripture.sourceHref,
      bookId: book.id,
      lang: activeLang,
      source: 'book',
    });
    if (sheetSource.href !== inAppHref) sheetSource.href = inAppHref;
    const sourceLabel = scriptureSourceLabel(scripture.sourceHref).replace(/\s*↗\s*$/, '');
    if (sheetSource.textContent !== sourceLabel) sheetSource.textContent = sourceLabel;
  } else {
    if (!scriptureBand.hidden) scriptureBand.hidden = true;
  }

  if (isHeartScene) alignHeartSutraRightEdge(false);
  else lastHeartPageKey = null;

  layoutInnerArtwork();
  avoidOverlayLabelCollisions();
  if (autoPlay) scheduleAutoPlay();
}

function goPrev() {
  if (!frameDoc || finishing) return;
  const innerPrev = frameDoc.getElementById('previous');
  if (innerPrev && !innerPrev.disabled) {
    clearAutoTimer();
    audioFx.playSoftUi();
    innerPrev.click();
    stepAcrossSkippedPages(-1);
    const pos = readInnerPosition();
    if (pos) {
      prevBtn.disabled = pos.index <= 0;
      nextBtn.classList.toggle('is-finish', pos.index >= getEffectiveLastIndex(pos));
    }
    queueFrameSync();
  }
}

function finishBook() {
  if (finishing) return;
  const pos = readInnerPosition();
  if (!pos || pos.index < getEffectiveLastIndex(pos)) return;
  stopAutoPlay();
  finishing = true;
  store.savePosition(book.id, pos.index);

  if (reviewing || canReviewGameBook(book.id, store.get().completed)) {
    navigateReader(returnHref());
    return;
  }
  if (canCompleteGameBook(book.id, store.get().completed) && store.complete(book.id)) {
    if (book.id === 'four-truths') issueFirstCompletionReceipt();
    const nextUrl = new URL('./index.html', location.href);
    nextUrl.searchParams.set('completed', book.id);
    nextUrl.hash = 'map';
    navigateReader(nextUrl.href);
    return;
  }
  finishing = false;
  navigateReader('./index.html#map');
}

function goNext({ fromAutoPlay = false } = {}) {
  if (!frameDoc || finishing) return;
  const pos = readInnerPosition();
  if (pos && pos.index >= getEffectiveLastIndex(pos)) {
    if (fromAutoPlay) {
      stopAutoPlay();
      return;
    }
    audioFx.playLandmarkUnlocked();
    finishBook();
    return;
  }
  const innerNext = frameDoc.getElementById('next');
  if (innerNext && !innerNext.disabled) {
    if (!fromAutoPlay) {
      clearAutoTimer();
      audioFx.playSoftUi();
    }
    innerNext.click();
    stepAcrossSkippedPages(1);
    const nextPos = readInnerPosition();
    if (nextPos) {
      const isLastNow = nextPos.index >= getEffectiveLastIndex(nextPos);
      prevBtn.disabled = nextPos.index <= 0;
      nextBtn.classList.toggle('is-finish', isLastNow);
    }
    queueFrameSync();
  }
}

prevBtn.addEventListener('click', goPrev);
nextBtn.addEventListener('click', () => goNext());

// Touch swipe navigation (left = next page, right = previous page) bound to both
// outer reader chrome and inner book document, preserving pinch-zoom and Heart Sutra scroll.
let lastSwipeTurnAt = 0;
function bindTouchSwipe(targetDoc) {
  if (!targetDoc) return;
  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let tracking = false;

  const isIgnoredTarget = el => {
    if (!el || !el.closest) return false;
    return Boolean(
      el.closest('button, a, input, select, textarea, dialog, [role="button"], .heart-scene .verse-body'),
    );
  };

  targetDoc.addEventListener(
    'touchstart',
    ev => {
      if (finishing || sheetDialog.open || tocDialog.open || isInAppSutraReaderOpen()) return;
      if (!ev.touches || ev.touches.length !== 1) {
        tracking = false;
        return;
      }
      if (isIgnoredTarget(ev.target)) {
        tracking = false;
        return;
      }
      const touch = ev.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      startTime = Date.now();
      tracking = true;
    },
    { passive: true },
  );

  targetDoc.addEventListener(
    'touchmove',
    ev => {
      if (!tracking) return;
      if (!ev.touches || ev.touches.length > 1) {
        tracking = false;
      }
    },
    { passive: true },
  );

  targetDoc.addEventListener(
    'touchcancel',
    () => {
      tracking = false;
    },
    { passive: true },
  );

  targetDoc.addEventListener(
    'touchend',
    ev => {
      if (!tracking) return;
      tracking = false;
      if (!ev.changedTouches || ev.changedTouches.length !== 1) return;
      if (sheetDialog.open || tocDialog.open || isInAppSutraReaderOpen()) return;
      const elapsed = Date.now() - startTime;
      if (elapsed > 900) return;
      const touch = ev.changedTouches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
      const now = Date.now();
      if (now - lastSwipeTurnAt < 180) return;
      lastSwipeTurnAt = now;
      if (dx < 0) goNext();
      else goPrev();
    },
    { passive: true },
  );
}
bindTouchSwipe(document);

// Clicking the bottom scripture bar expands the complete scripture & canonical source sheet
scriptureBand.addEventListener('click', () => {
  audioFx.unlock();
  audioFx.playSoftUi();
  clearAutoTimer();
  if (!sheetDialog.open) sheetDialog.showModal();
});
$('#ag-sheet-close')?.addEventListener('click', () => sheetDialog.close());
$('#ag-sheet-done')?.addEventListener('click', () => sheetDialog.close());
sheetSource?.addEventListener('click', event => {
  event.preventDefault();
  audioFx.playSoftUi();
  clearAutoTimer();
  const rawHref = sheetSource.dataset.rawSourceHref || '';
  if (sheetDialog.open) sheetDialog.close();
  void openInAppSutraReader({
    rawHref,
    bookId: book.id,
    lang: activeLang,
    source: 'book',
    onClose: () => {
      if (autoPlay) scheduleAutoPlay({ force: true });
    },
  });
});
sheetDialog.addEventListener('close', () => {
  if (autoPlay && !isInAppSutraReaderOpen()) scheduleAutoPlay({ force: true });
});

// Chapter / Page jump dialog
function openToc() {
  if (!frameDoc) return;
  const select = frameDoc.getElementById('page-select');
  if (!select) return;
  audioFx.playSoftUi();
  clearAutoTimer();
  const pos = readInnerPosition();
  if (tocStepMetaEl && pos) {
    const effectiveTotal = getEffectiveLastIndex(pos) + 1;
    const clampedIndex = Math.min(pos.index, effectiveTotal - 1);
    const info = computeRemainingReading(book.id, clampedIndex, effectiveTotal, activeLang);
    tocStepMetaEl.textContent =
      activeLang === 'en'
        ? `Step ${clampedIndex + 1} / ${effectiveTotal} · ${info.percent}%`
        : activeLang === 'ja'
          ? `現在：${clampedIndex + 1} / ${effectiveTotal} ステップ（${info.percent}%）`
          : activeLang === 'zh-Hans'
            ? `当前进度：第 ${clampedIndex + 1} / ${effectiveTotal} 步（${info.percent}%）`
            : `目前進度：第 ${clampedIndex + 1} / ${effectiveTotal} 步（${info.percent}%）`;
    tocStepMetaEl.hidden = false;
  }
  tocList.replaceChildren();
  const options = [...select.options].filter(opt => !isSkippedSceneOption(opt));
  options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ag-toc-item' + (opt.selected ? ' is-current' : '');
    const rawLabel = opt.textContent.trim();
    // Keep clean sequential scene numbering when a middle scene (e.g. four-truths #9) is omitted
    btn.textContent = book.id === 'four-truths'
      ? rawLabel.replace(/^\d+\s*(幕|Scene)/i, (_, unit) => `${idx + 1} ${unit}`).replace(/^Scene\s+\d+/i, `Scene ${idx + 1}`)
      : rawLabel;
    btn.addEventListener('click', () => {
      select.value = opt.value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      stepAcrossSkippedPages(1);
      tocDialog.close();
      queueFrameSync();
    });
    tocList.append(btn);
  });
  if (!tocDialog.open) tocDialog.showModal();
}

tocBtn.addEventListener('click', openToc);
$('#ag-toc-close')?.addEventListener('click', () => tocDialog.close());
tocDialog.addEventListener('close', () => {
  if (autoPlay) scheduleAutoPlay({ force: true });
});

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
window.addEventListener('resize', () => {
  layoutInnerArtwork();
  alignHeartSutraRightEdge(true);
  if (etaEl && !etaEl.hidden && currentState.total > 0) {
    const effectiveTotal = getEffectiveLastIndex(currentState) + 1;
    etaEl.textContent = formatRemainingReading(book.id, Math.min(currentState.index, effectiveTotal - 1), effectiveTotal, activeLang, {
      compact: window.innerWidth <= 560,
    });
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearAutoTimer();
  else if (autoPlay) scheduleAutoPlay({ force: true });
});
window.addEventListener('pagehide', () => {
  clearAutoTimer();
  if (finishing) return;
  const pos = readInnerPosition();
  if (pos) store.savePosition(book.id, pos.index);
});

// Build untouched original book URL (strictly WITHOUT ?collection=1)
const rawBookUrl = new URL(book.reader, catalogBase);
rawBookUrl.searchParams.delete('collection');
rawBookUrl.searchParams.delete('collectionReturn');
rawBookUrl.searchParams.delete('collectionReview');
if (MULTILINGUAL_BOOKS.has(book.id) && activeLang !== 'zh-Hant') {
  rawBookUrl.searchParams.set('lang', activeLang);
}

frameEl.addEventListener('load', () => {
  try {
    frameWin = frameEl.contentWindow;
    frameDoc = frameEl.contentDocument;
    // Ignore the initial about:blank load; treating it as the book caused a false failure overlay.
    if (!frameDoc || frameDoc.URL === 'about:blank' || !frameDoc.querySelector('.reader, #art, #wide-art')) return;
    bindHostedGestures(hostedSession, frameDoc);

    // Inject our full-bleed styling & chrome cleanup inside the same-origin book
    const style = frameDoc.createElement('style');
    style.id = 'ag-reader-injected';
    style.textContent = INJECTED_CSS;
    frameDoc.head.append(style);
    bindTouchSwipe(frameDoc);

    // Jump to saved bookmark position (clamped to effective visible steps)
    const saved = store.get();
    const access = getGameBookAccess(book.id, saved.completed, saved.positions);
    const pos = readInnerPosition();
    const totalSteps = pos?.total ?? book.totalSteps;
    const effectiveLast = getEffectiveLastIndex({ index: 0, total: totalSteps });
    const savedAt = access.resumePosition;
    const target =
      reviewing && savedAt >= effectiveLast
        ? 0
        : Number.isInteger(savedAt) && savedAt >= 0
          ? Math.min(savedAt, effectiveLast)
          : 0;

    if (typeof frameWin.showPage === 'function') {
      if (book.id === 'seven-factors' && Array.isArray(frameWin.readingSteps) && frameWin.readingSteps[target]) {
        const step = frameWin.readingSteps[target];
        frameWin.showPage(step.page, step.cue);
      } else {
        frameWin.showPage(target);
      }
    }
    if (isSkippedCurrentPage()) {
      stepAcrossSkippedPages(1);
    }

    // Observe all page changes inside the book
    const targetNode = frameDoc.querySelector('.reader') || frameDoc.body;
    innerObserver?.disconnect();
    innerObserver = new MutationObserver(queueFrameSync);
    innerObserver.observe(targetNode, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['class', 'hidden', 'src'],
    });

    const art = frameDoc.querySelector('#art');
    art?.addEventListener('load', () => requestAnimationFrame(layoutInnerArtwork));
    frameWin.addEventListener('resize', () => requestAnimationFrame(() => {
      layoutInnerArtwork();
      alignHeartSutraRightEdge(true);
    }));
    window.visualViewport?.addEventListener('resize', () => requestAnimationFrame(layoutInnerArtwork));
    frameDoc.fonts?.ready?.then(() => requestAnimationFrame(() => {
      layoutInnerArtwork();
      alignHeartSutraRightEdge(true);
    })).catch(() => {});

    // Route iframe arrow keys through outer goNext/goPrev so skipped scenes and
    // completion gating behave identically whether focus is inside or outside the iframe.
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
          ev.preventDefault();
          ev.stopImmediatePropagation();
          goNext();
        } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          goPrev();
        }
      },
      true,
    );

    syncFromIframe();
    loadingEl.hidden = true;

    window.SutraZenAntigravityReader = Object.freeze({
      getState: () => ({
        bookId: book.id,
        title: displayBookTitle,
        lang: activeLang,
        reviewing,
        fitMode,
        pureMode,
        autoPlay,
        lastAutoDelayMs,
        ...currentState,
        effectiveLast: getEffectiveLastIndex(currentState),
        sheetOpen: sheetDialog.open,
        scripturePreview: scripturePreview.textContent,
        sourceHref: sheetSource.href,
      }),
      goNext,
      goPrev,
      toggleAutoPlay,
      finishBook,
      savePosition: saveCurrentPosition,
    });
  } catch (err) {
    console.error(err);
    // If the book actually rendered, a late setup error must not cover it with a failure overlay.
    if (frameDoc?.querySelector('.reader, #art, #wide-art')) { loadingEl.hidden = true; return; }
    loadingEl.hidden = false;
    const link = `<a href="${returnHref()}" style="color:#ffe294">${readerT('返回旅程')}</a>`;
    loadingEl.innerHTML = `<p>${readerT('繪本載入失敗，請{link}。', { link })}</p>`;
  }
});

frameEl.src = rawBookUrl.href;
