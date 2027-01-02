// Main orchestrator for game_antigravity:
// Warm storybook title screen + optional standalone scripture reader + cutscenes +
// live 2.5D continuous world + live overlay 78-event mainline story & ending.
import { prewarmPreparedWebpCache } from './webp-accel.js?v=map-batch2-20261227-1';
import { store } from '../play/collection/store.js?v=seven-factors-polish-20261231-1';
import { CATALOG } from '../play/collection/catalog.js?v=anapana-art-20261227-1';
import { routeOrder } from '../play/route/data.js?v=joy-walk-game-1';
import { TRAIN_SCENE_IDS } from '../play/opening/data.js?v=joy-walk-game-1';
import { storyStore } from '../play/story/store.js?v=joy-walk-game-1';
import { BOOK_FLOWS } from '../play/story/handoff.js?v=webp-sutra-20261216-1';
import { ENDING_FINISHED_ID } from '../play/story/flow.js?v=singleton-store-20261220-2';
import { exportJourneyBackup, restoreJourneyBackup, resetJourney } from '../play/journey-save.js?v=singleton-store-20261220-2';
import { initializeGameMusic } from '../play/audio/music.js?v=pwa-audio-resume-20270102-1';
import { createStoryOverlay } from './story-overlay.js?v=theme-audit-20270102-1';
import { createCutsceneController } from './cutscenes.js?v=boat-island-sandsea-20270102-1';
import { audioFx } from './audio-fx.js?v=boat-island-sandsea-20270102-1';
import { loadPrefs, savePrefs } from './prefs.js?v=game-four-languages-20261212-1';
import { createReaderHost } from './reader-host.js?v=boat-island-sandsea-20270102-1';
import { t, getLanguage, onLocaleChange, translateStatic } from './i18n.js?v=portrait-polish-20261224-1';
import { readerEntryLabel, openSutraReader } from '../play/sutra-reader-entry.js?v=sutra-reader-20261212-1';

const $ = sel => document.querySelector(sel);

const titleScreen = $('#ag-title');
const titleStartBtn = $('#ag-title-start');
const titleReaderBtn = $('#ag-title-reader');
const titleReplayBtn = $('#ag-title-replay');
const titleSettingsBtn = $('#ag-title-settings');
const preloadPill = $('#ag-preload-pill');
const preloadLabel = $('#ag-preload-label');
const titleProgressBadge = $('#ag-title-progress');
const hudRoot = $('#ag-hud');
const storyHost = $('#ag-story-host');
const doubtHost = $('#ag-doubt-layer');
const settingsDialog = $('#ag-settings-dialog');
const settingsBody = $('#ag-settings-body');
const settingsMusicHost = settingsBody || settingsDialog;
const settingsStatus = $('#ag-settings-status');
let settingsStatusMessage = null;

function setSettingsStatus(source, vars = {}) {
  settingsStatusMessage = { source, vars };
  if (!settingsStatus) return;
  settingsStatus.textContent = t(source, vars);
  settingsStatus.hidden = false;
}

const params = new URLSearchParams(location.search);
const completedParam = params.get('completed');
const screenParam = params.get('screen');
const initialHash = location.hash.slice(1).split('?')[0];

let inWorld = false;
let pendingCompletionId = completedParam || null;
let musicInstance = null;
let world = null;
let worldPromise = null;
let prologueBeforeJourney = false;
let hostOpenedFromTitle = false;
const viewHost = createReaderHost({
  store,
  storyStore,
  getMusic: () => musicInstance || (musicInstance = initializeGameMusic({ scene: 'explore', settingsHost: settingsMusicHost, translate: t })),
  onOpen: ({ kind }) => {
    hostOpenedFromTitle = kind === 'sutra-reader' && !inWorld;
    inWorld = false;
    world?.savePosition();
    world?.setInteractive(false);
    // A parent modal lives in the top layer above the hosted city/reader.
    // Close it through its normal cleanup before handing interaction over.
    const overviewDialog = $('#ag-overview-dialog');
    if (overviewDialog?.open) overviewDialog.close();
    storyOverlay.closeAll();
    hudRoot.hidden = true;
    document.body.dataset.agScreen = kind;
  },
  onReturn: ({ completedId, fromKind }) => {
    if (fromKind === 'sutra-reader' && hostOpenedFromTitle) {
      hostOpenedFromTitle = false;
      showTitleScreen({ playPrologueOnStart: prologueBeforeJourney });
      titleReaderBtn?.focus({ preventScroll: true });
      return;
    }
    hostOpenedFromTitle = false;
    if (completedId) pendingCompletionId = completedId;
    enterLiveWorld({ updateHash: false });
    world?.syncViewport?.();
    if (!storyOverlay.isOpen && !cutscenes.isPlaying) $('#wisdom-stage')?.focus({ preventScroll: true });
  },
  onBlocked: bookId => { if (bookId) storyOverlay.enterBook(bookId); },
});

function isFirstTrainNeeded() {
  const saved = store.get();
  const hasProgress = saved.completed.length > 0 || Object.keys(saved.positions || {}).length > 0;
  const trainDone = TRAIN_SCENE_IDS.every(id => storyStore.hasSeen(id));
  return !hasProgress && !trainDone;
}

function refreshTitleCopy() {
  const saved = store.get();
  const hasProgress = saved.completed.length > 0 || Object.keys(saved.positions || {}).length > 0;
  const trainDone = TRAIN_SCENE_IDS.every(id => storyStore.hasSeen(id));
  if (titleReaderBtn) titleReaderBtn.textContent = readerEntryLabel(getLanguage());
  if (titleStartBtn) {
    titleStartBtn.textContent = t(hasProgress || trainDone ? '繼續旅程' : '踏上解憂旅程');
  }
  if (titleReplayBtn) {
    titleReplayBtn.hidden = !(hasProgress || trainDone);
  }
  if (titleProgressBadge) {
    titleProgressBadge.textContent =
      saved.completed.length > 0
        ? t('已點亮 {count} / 14 本佛法繪本', { count: saved.completed.length })
        : trainDone
          ? t('小貓已在智慧王都等候探索')
          : t('14 本阿含繪本・繪本世界');
  }
}

function navigateTo(relativeUrl) {
  world?.savePosition();
  if (viewHost.accepts(relativeUrl)) { viewHost.open(relativeUrl); return; }
  window.SutraZenGameMusic?.prepareNavigation?.();
  location.assign(relativeUrl);
}

const storyOverlay = createStoryOverlay({
  host: storyHost,
  doubtHost,
  onOpenStateChange: active => {
    world?.setInteractive(inWorld && !active && !cutscenes.isPlaying);
    document.body.classList.toggle('ag-story-open', active);
  },
  onNavigateReader: ({ bookId, review }) => {
    const url = new URL('./reader.html', location.href);
    url.searchParams.set('book', bookId);
    if (review) url.searchParams.set('review', '1');
    url.searchParams.set('from', 'map');
    navigateTo(url.href);
  },
  onNavigateCity: () => {
    world?.refreshProgress();
    navigateTo('./city.html');
  },
  onNavigateShelf: () => {
    world?.openOverview();
  },
  onReturnToMap: () => {
    world?.refreshProgress();
    world?.setInteractive(inWorld && !storyOverlay.isOpen && !cutscenes.isPlaying);
    flushCelebrationBanner();
  },
});

const celebrateBanner = $('#ag-celebrate-banner');
const celebrateText = $('#ag-celebrate-text');
const overviewBtn = $('#ag-btn-overview-shelf');
let pendingCelebrateBookId = null;
let celebrateTimer = 0;
let ceremonyLaunchTimer = 0;

function flushCelebrationBanner() {
  if (!pendingCelebrateBookId || !celebrateBanner || !celebrateText) return;
  const bookId = pendingCelebrateBookId;
  pendingCelebrateBookId = null;
  const completedCount = store.get().completed.length;
  celebrateText.textContent = t('已點亮第 {count} / 14 本・書架地圖亮起新燈', { count: completedCount });
  celebrateBanner.hidden = false;
  celebrateBanner.classList.remove('is-active');
  void celebrateBanner.offsetWidth;
  celebrateBanner.classList.add('is-active');
  overviewBtn?.classList.add('is-lit-pulse');
  clearTimeout(celebrateTimer);
  celebrateTimer = window.setTimeout(() => {
    celebrateBanner.classList.remove('is-active');
    celebrateBanner.hidden = true;
    overviewBtn?.classList.remove('is-lit-pulse');
  }, 4200);
  clearTimeout(ceremonyLaunchTimer);
  ceremonyLaunchTimer = window.setTimeout(() => {
    if (!inWorld || storyOverlay.isOpen || cutscenes.isPlaying) return;
    world.playLampLightingCeremony(bookId, { autoCloseMs: 2600 });
  }, 240);
}

const loadingFill = $('#ag-loading-fill');
const loadingPct = $('#ag-loading-pct');
const loadingCopy = $('#ag-loading-copy');
const loadingTrack = $('#wisdom-loading .ag-progress-track');
const preloadFill = $('#ag-preload-fill');
let loadProgressMessage = { pct: 5, source: '正在準備地圖與小貓……', vars: {} };
let loadErrorMessage = null;

function updateLoadProgressUI(pct, message, vars = {}) {
  const clamped = Math.max(loadProgressMessage.pct || 5, Math.min(100, Math.round(pct)));
  loadProgressMessage = { pct: clamped, source: message || loadProgressMessage.source, vars };
  if (loadingFill) loadingFill.style.width = `${clamped}%`;
  if (loadingPct) loadingPct.textContent = `${clamped}%`;
  if (loadingCopy && message) loadingCopy.textContent = t(message, vars);
  if (loadingTrack) loadingTrack.setAttribute('aria-valuenow', String(clamped));
  if (preloadFill) preloadFill.style.width = `${clamped}%`;
  if (preloadLabel) {
    preloadLabel.textContent = clamped >= 100
      ? t('繪本世界已就緒 ✦')
      : t('正在背景預載繪本世界（{percent}%）…', { percent: clamped });
  }
}

const LOAD_ERROR_HINTS = Object.freeze({
  'zh-Hant': '若網路暫時中斷或裝置瀏覽器受限，可重新載入、回到標題頁，或先前往純粹讀經。',
  'zh-Hans': '若网络暂时中断或设备浏览器受限，可重新加载、回到标题页，或先前往纯粹读经。',
  en: 'If your connection was interrupted or your browser is restricted, you can reload, return to the title screen, or open the Sutra Reader.',
  ja: '通信が一時的に途切れた場合やブラウザ制限がある場合は、再読み込み・タイトルへ戻る・経典リーダーをご利用いただけます。',
});

function renderLoadError() {
  if (!loadErrorMessage) return;
  document.body.dataset.agWorldState = 'error';
  hudRoot.hidden = true;
  if (preloadLabel) preloadLabel.textContent = t(loadErrorMessage);
  const loadingBox = $('#wisdom-loading');
  if (!loadingBox) return;
  loadingBox.hidden = false;
  const card = document.createElement('div');
  card.className = 'ag-loading__card';
  const heading = document.createElement('h2');
  heading.textContent = t(loadErrorMessage);
  const hint = document.createElement('p');
  hint.className = 'ag-loading__hint';
  hint.textContent = LOAD_ERROR_HINTS[getLanguage()] || LOAD_ERROR_HINTS['zh-Hant'];
  const actions = document.createElement('div');
  actions.className = 'ag-loading__actions';
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.className = 'ag-gold-btn';
  retry.textContent = t('重新載入');
  retry.addEventListener('click', () => location.reload());
  const backTitle = document.createElement('button');
  backTitle.type = 'button';
  backTitle.className = 'ag-soft-btn';
  backTitle.textContent = t('回到標題頁');
  backTitle.addEventListener('click', () => {
    const url = new URL(location.href);
    url.searchParams.set('screen', 'title');
    url.hash = '';
    history.replaceState(null, '', url.href);
    showTitleScreen();
  });
  const openReader = document.createElement('button');
  openReader.type = 'button';
  openReader.className = 'ag-soft-btn';
  openReader.textContent = readerEntryLabel(getLanguage());
  openReader.addEventListener('click', () => {
    showTitleScreen({ playPrologueOnStart: false });
    openHostedSutraReader();
  });
  actions.append(retry, backTitle, openReader);
  card.append(heading, hint, actions);
  loadingBox.replaceChildren(card);
}

const EXPECTED_WORLD_MOUNT_NODES = 112;

function ensureWorld() {
  if (worldPromise) return worldPromise;
  document.body.dataset.agWorldState = 'loading';
  if (preloadPill) preloadPill.hidden = false;
  // Begin parallel HTTP cache warming immediately so world textures download
  // concurrently with terrain module initialization instead of waiting afterward.
  prewarmPreparedWebpCache((loaded, total) => {
    if (!world && !loadErrorMessage) {
      const unifiedTotal = total + EXPECTED_WORLD_MOUNT_NODES;
      const pct = Math.round(6 + (loaded / Math.max(1, unifiedTotal)) * 84);
      updateLoadProgressUI(pct, '正在載入繪本世界地景（{loaded} / {total}）…', { loaded, total: unifiedTotal });
    }
  });
  worldPromise = import('./world.js?v=boat-island-sandsea-20270102-1').then(({ createWorldController }) => {
    world = createWorldController({
      onLoadProgress: (loaded, total, label, vars = {}) => {
        const pct = total > 0 ? Math.round((loaded / total) * 100) : 10;
        updateLoadProgressUI(pct, label || '正在準備地景與海面（{loaded} / {total}）…', label ? vars : { loaded, total });
      },
      onReady: () => {
        titleScreen?.classList.add('is-world-preloaded');
        if (preloadPill) preloadPill.dataset.state = 'ready';
        updateLoadProgressUI(100, '繪本世界已就緒 ✦');
        window.dispatchEvent(new Event('sutrazen:world-ready'));
        if (inWorld) {
          revealWorldAfterReady();
        }
      },
      onError: message => {
        loadErrorMessage = message;
        renderLoadError();
      },
      onEnterBook: bookId => {
        storyOverlay.enterBook(bookId);
      },
      onOpenCity: () => navigateTo('./city.html'),
      onOpenShelf: () => world?.openOverview(),
      onTriggerEnding: () => storyOverlay.triggerEndingGate(),
      isOverlayActive: () => viewHost.getState().active || storyOverlay.isOpen || cutscenes.isPlaying || !inWorld,
    });
    return world;
  }).catch(error => {
    console.error(error);
    loadErrorMessage = '繪本世界暫時無法載入，請重新整理再試。';
    renderLoadError();
    return null;
  });
  return worldPromise;
}

const cutscenes = createCutsceneController({
  host: document.body,
  onEnterWorld: () => {
    enterLiveWorld();
  },
});

let pendingJumpSnapBookId = null;

function revealWorldAfterReady() {
  hudRoot.hidden = false;
  if (pendingJumpSnapBookId) {
    const snapId = pendingJumpSnapBookId;
    pendingJumpSnapBookId = null;
    world.snapToBook?.(snapId);
  }
  world.refreshProgress();
  const completionId = pendingCompletionId;
  pendingCompletionId = null;
  if (completionId) pendingCelebrateBookId = completionId;
  if (params.has('completed')) {
    const clean = new URL(location.href);
    clean.searchParams.delete('completed');
    clean.hash = 'map';
    history.replaceState(history.state, '', clean.href);
  }
  // Check any returned book outro, separate reward notice, or pending checkpoint.
  // Never auto-forces four-truths entry dialogue on fresh map entry!
  const openedOverlay = storyOverlay.handleReturnedCompletion(completionId);
  world.setInteractive(!openedOverlay);
  if (!openedOverlay) {
    flushCelebrationBanner();
    if (isFreshHintEligible()) {
      world.toast('歡迎來到智慧王都！點擊黃土道路或方向鍵即可讓小貓自由探索。', { duration: 4200 });
    }
  }
}

let showedWelcomeHint = false;
function isFreshHintEligible() {
  if (showedWelcomeHint) return false;
  showedWelcomeHint = true;
  return store.get().completed.length === 0;
}

function enterLiveWorld({ updateHash = true } = {}) {
  inWorld = true;
  if (updateHash) {
    const url = new URL(location.href);
    url.searchParams.delete('screen');
    url.searchParams.delete('source');
    url.hash = 'map';
    history.replaceState(null, '', url.href);
  }
  titleScreen.hidden = true;
  titleScreen.removeAttribute('data-prologue');
  document.body.dataset.agScreen = 'world';
  try {
    musicInstance = initializeGameMusic({ scene: 'explore', settingsHost: settingsMusicHost, translate: t });
    musicInstance?.syncScene?.();
  } catch {}
  if (world?.isReady) {
    revealWorldAfterReady();
  } else {
    hudRoot.hidden = true;
    $('#wisdom-loading').hidden = false;
    void ensureWorld();
  }
}

function showTitleScreen({ playPrologueOnStart = false } = {}) {
  prologueBeforeJourney = playPrologueOnStart;
  inWorld = false;
  storyOverlay.closeAll();
  cutscenes.cancel();
  world?.setInteractive(false);
  $('#wisdom-loading').hidden = true;
  refreshTitleCopy();
  titleScreen.hidden = false;
  titleScreen.setAttribute('data-prologue', 'title');
  hudRoot.hidden = true;
  document.body.dataset.agScreen = 'title';
  try {
    musicInstance = initializeGameMusic({ scene: 'explore', settingsHost: settingsMusicHost, translate: t });
    musicInstance?.syncScene?.();
  } catch {}
  titleStartBtn?.focus({ preventScroll: true });
}

function startOpeningPrologue() {
  inWorld = false;
  storyOverlay.closeAll();
  world?.setInteractive(false);
  refreshTitleCopy();
  titleScreen.hidden = true;
  titleScreen.removeAttribute('data-prologue');
  hudRoot.hidden = true;
  document.body.dataset.agScreen = 'prologue';
  cutscenes.startPrologue({
    chainTrain: false,
    replay: false,
    onComplete: () => showTitleScreen(),
  });
}

// The cover never starts the story or the world. Fresh players get the opening
// prologue + train crawl; returning players ("繼續旅程") go straight to the map.
titleStartBtn?.addEventListener('click', () => {
  if (cutscenes.isPlaying) return;
  audioFx.unlock();
  audioFx.playLandmarkUnlocked();
  titleScreen.hidden = true;
  titleScreen.removeAttribute('data-prologue');
  try {
    musicInstance = initializeGameMusic({ scene: 'explore', settingsHost: settingsMusicHost, translate: t });
    musicInstance?.startFromGesture?.();
  } catch {}
  const firstTrain = isFirstTrainNeeded();
  if (prologueBeforeJourney && firstTrain) {
    prologueBeforeJourney = false;
    document.body.dataset.agScreen = 'prologue';
    cutscenes.startPrologue({
      chainTrain: true,
      replay: false,
      primaryText: '前往電車過場 →',
      // Do NOT start the world decode flood during the cutscene: on iPhone portrait it evicts the cutscene art layer (black screen). enterLiveWorld() starts it on completion.
    onArtReady: () => {},
      onComplete: () => enterLiveWorld(),
    });
  } else if (firstTrain) {
    document.body.dataset.agScreen = 'cutscene';
    cutscenes.startTrain({
      replay: false,
      // Do NOT start the world decode flood during the cutscene: on iPhone portrait it evicts the cutscene art layer (black screen). enterLiveWorld() starts it on completion.
    onArtReady: () => {},
      onComplete: () => enterLiveWorld(),
    });
  } else {
    prologueBeforeJourney = false;
    void ensureWorld();
    enterLiveWorld();
  }
});

function openHostedSutraReader() {
  world?.setInteractive(false);
  const url = new URL('../sutra-reader/', location.href);
  url.searchParams.set('lang', getLanguage());
  url.searchParams.set('return', 'ag');
  url.searchParams.set('embedded', '1');
  if (!viewHost.open(url.href, { gesture: true })) {
    openSutraReader({ lang: getLanguage(), returnTo: 'ag' });
  }
}

titleReaderBtn?.addEventListener('click', openHostedSutraReader);

titleReplayBtn?.addEventListener('click', () => {
  audioFx.unlock();
  audioFx.playSoftUi();
  titleScreen.hidden = true;
  document.body.dataset.agScreen = 'cutscene';
  cutscenes.startPrologue({
    chainTrain: true,
    replay: true,
    // Do NOT start the world decode flood during the cutscene: on iPhone portrait it evicts the cutscene art layer (black screen). enterLiveWorld() starts it on completion.
    onArtReady: () => {},
    onComplete: () => enterLiveWorld(),
  });
});

// HUD buttons
$('#ag-btn-overview-map')?.addEventListener('click', () => {
  audioFx.unlock();
  audioFx.playSoftUi();
  world?.openOverview('panorama');
});
$('#ag-btn-overview-shelf')?.addEventListener('click', () => {
  audioFx.unlock();
  audioFx.playSoftUi();
  world?.openOverview('dharma');
});
$('#ag-btn-city')?.addEventListener('click', () => {
  audioFx.unlock();
  audioFx.playSoftUi();
  navigateTo('./city.html');
});
$('#ag-btn-overview-city')?.addEventListener('click', () => navigateTo('./city.html'));

const questPill = $('#ag-quest-pill');
const questDrawer = $('#ag-quest-drawer');
questPill?.addEventListener('click', () => {
  if (!questDrawer) return;
  audioFx.unlock();
  audioFx.playSoftUi();
  const nextOpen = questDrawer.hidden;
  questDrawer.hidden = !nextOpen;
  questPill.setAttribute('aria-expanded', String(nextOpen));
});
document.addEventListener('pointerdown', e => {
  if (!questDrawer || questDrawer.hidden) return;
  if (e.target.closest('#ag-quest-pill, #ag-quest-drawer')) return;
  questDrawer.hidden = true;
  questPill?.setAttribute('aria-expanded', 'false');
});

// Settings modal
const LANG_LABELS = {
  'zh-Hant': '繁體中文',
  'zh-Hans': '简体中文',
  en: 'English',
  ja: '日本語',
};

const BOOKS_BY_ID = new Map(CATALOG.map(b => [b.id, b]));
const jumpSelect = $('#ag-settings-jump-select');

function populateJumpSelect() {
  if (!jumpSelect) return;
  const saved = store.get();
  const prevVal = jumpSelect.value;
  const defaultCount = Math.min(routeOrder.length, Math.max(1, saved.completed.length || 1));
  jumpSelect.replaceChildren();
  routeOrder.forEach((bookId, idx) => {
    const n = idx + 1;
    const book = BOOKS_BY_ID.get(bookId);
    const title = t(book?.title || bookId);
    const opt = document.createElement('option');
    opt.value = String(n);
    opt.textContent = t('剛讀完第 {n} 站《{title}》', { n, title });
    jumpSelect.append(opt);
  });
  jumpSelect.value = prevVal && Number(prevVal) >= 1 && Number(prevVal) <= routeOrder.length
    ? prevVal
    : String(defaultCount);
}

function syncSettingsUI() {
  const prefs = loadPrefs();
  const sfxInput = $('#ag-pref-sfx');
  const joyInput = $('#ag-pref-joystick');
  if (sfxInput) sfxInput.checked = prefs.sfx;
  if (joyInput) joyInput.checked = prefs.joystick;
  for (const btn of document.querySelectorAll('.ag-lang-btn')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === prefs.lang));
  }
  const replayEndingBtn = $('#ag-settings-replay-ending');
  if (replayEndingBtn) {
    const saved = store.get();
    const canReplayEnding =
      routeOrder.every(id => saved.completed.includes(id)) &&
      storyStore.hasSeen(ENDING_FINISHED_ID);
    replayEndingBtn.hidden = !canReplayEnding;
  }
  populateJumpSelect();
}

let settingsClosingByEsc = false;

function syncDialogBodyClass() {
  document.body.classList.toggle('ag-dialog-open', Boolean(document.querySelector('dialog[open]')));
}

function openSettings() {
  audioFx.unlock();
  syncSettingsUI();
  if (!musicInstance) {
    try {
      musicInstance = initializeGameMusic({ scene: 'explore', settingsHost: settingsMusicHost, translate: t });
    } catch {}
  }
  if (settingsStatus) settingsStatus.hidden = true;
  if (!settingsDialog.open) {
    settingsDialog.showModal();
    syncDialogBodyClass();
    if (settingsBody) settingsBody.scrollTop = 0;
    $('#ag-settings-close')?.focus({ preventScroll: true });
  }
}

settingsDialog?.addEventListener('close', syncDialogBodyClass);
titleSettingsBtn?.addEventListener('click', openSettings);
$('#ag-btn-settings')?.addEventListener('click', openSettings);
$('#ag-settings-close')?.addEventListener('click', () => settingsDialog.close());
settingsDialog?.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  event.preventDefault();
  event.stopPropagation();
  event.stopImmediatePropagation();
  settingsClosingByEsc = true;
  if (document.activeElement && settingsDialog.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  if (settingsDialog.open) settingsDialog.close('escape');
  setTimeout(() => { settingsClosingByEsc = false; }, 160);
}, true);
settingsDialog?.addEventListener('cancel', event => {
  event.preventDefault();
  event.stopPropagation();
  settingsClosingByEsc = true;
  if (settingsDialog.open) settingsDialog.close('cancel');
  setTimeout(() => { settingsClosingByEsc = false; }, 160);
});
{
  let settingsPointerDownOutside = false;
  const isOutsideDialog = (dialog, event) => {
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  };
  settingsDialog?.addEventListener('pointerdown', event => {
    settingsPointerDownOutside = event.target === settingsDialog && isOutsideDialog(settingsDialog, event);
  });
  settingsDialog?.addEventListener('click', event => {
    const shouldClose = settingsPointerDownOutside && event.detail > 0 && event.target === settingsDialog && isOutsideDialog(settingsDialog, event);
    settingsPointerDownOutside = false;
    if (shouldClose && settingsDialog.open) settingsDialog.close();
  });
}

for (const btn of document.querySelectorAll('.ag-lang-btn')) {
  btn.addEventListener('click', event => {
    if (settingsClosingByEsc || !settingsDialog?.open) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    const lang = btn.dataset.lang || 'zh-Hant';
    savePrefs({ lang });
    syncSettingsUI();
    audioFx.playSoftUi();
    setSettingsStatus('已切換語言為：{language}', { language: LANG_LABELS[lang] || lang });
  });
}

$('#ag-pref-sfx')?.addEventListener('change', e => {
  savePrefs({ sfx: Boolean(e.currentTarget.checked) });
  if (e.currentTarget.checked) audioFx.playSoftUi();
});

$('#ag-pref-joystick')?.addEventListener('change', e => {
  savePrefs({ joystick: Boolean(e.currentTarget.checked) });
});

$('#ag-settings-replay')?.addEventListener('click', () => {
  settingsDialog.close();
  titleScreen.hidden = true;
  inWorld = false;
  world?.setInteractive(false);
  document.body.dataset.agScreen = 'cutscene';
  cutscenes.startPrologue({
    chainTrain: true,
    replay: true,
    // Do NOT start the world decode flood during the cutscene: on iPhone portrait it evicts the cutscene art layer (black screen). enterLiveWorld() starts it on completion.
    onArtReady: () => {},
    onComplete: () => enterLiveWorld(),
  });
});

$('#ag-settings-replay-ending')?.addEventListener('click', () => {
  settingsDialog.close();
  audioFx.playSoftUi();
  storyOverlay.triggerEndingGate();
});

$('#ag-settings-return-title')?.addEventListener('click', () => {
  settingsDialog.close();
  const url = new URL(location.href);
  url.searchParams.set('screen', 'title');
  url.hash = '';
  history.replaceState(null, '', url.href);
  showTitleScreen();
});

$('#ag-settings-backup')?.addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([exportJourneyBackup()], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sutrazen-journey-v3.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  setSettingsStatus('已匯出本機存檔備份。');
});

$('#ag-settings-import')?.addEventListener('change', async e => {
  const input = e.currentTarget;
  const file = input.files?.[0];
  if (!file) return;
  try {
    const result = restoreJourneyBackup(await file.text());
    setSettingsStatus(result.ok ? '已還原旅程進度。' : '備份檔案格式不正確，未能還原。');
    refreshTitleCopy();
    world?.refreshProgress();
  } catch {
    setSettingsStatus('讀取備份檔案時發生錯誤。');
  } finally {
    input.value = '';
  }
});

const pasteToggleBtn = $('#ag-settings-paste-toggle');
const pasteBox = $('#ag-settings-paste-box');
const pasteInput = $('#ag-settings-paste-input');

function setPasteBoxOpen(open) {
  if (!pasteBox) return;
  pasteBox.hidden = !open;
  pasteToggleBtn?.setAttribute('aria-expanded', String(open));
  if (open) pasteInput?.focus({ preventScroll: true });
}

pasteToggleBtn?.addEventListener('click', () => {
  audioFx.playSoftUi();
  setPasteBoxOpen(Boolean(pasteBox?.hidden));
});

$('#ag-settings-paste-cancel')?.addEventListener('click', () => {
  if (pasteInput) pasteInput.value = '';
  setPasteBoxOpen(false);
});

$('#ag-settings-paste-apply')?.addEventListener('click', () => {
  const raw = (pasteInput?.value || '').trim();
  if (!raw) {
    setSettingsStatus('請先貼上備份 JSON 內容。');
    pasteInput?.focus({ preventScroll: true });
    return;
  }
  try {
    const result = restoreJourneyBackup(raw);
    setSettingsStatus(result.ok ? '已還原旅程進度。' : '備份檔案格式不正確，未能還原。');
    if (result.ok) {
      if (pasteInput) pasteInput.value = '';
      setPasteBoxOpen(false);
      refreshTitleCopy();
      world?.refreshProgress();
    }
  } catch {
    setSettingsStatus('備份檔案格式不正確，未能還原。');
  }
});

$('#ag-settings-jump-apply')?.addEventListener('click', () => {
  const count = Number.parseInt(jumpSelect?.value || '', 10);
  if (!Number.isInteger(count) || count < 1 || count > routeOrder.length) return;
  audioFx.playSoftUi();
  const completed = routeOrder.slice(0, count);
  const targetBookId = completed[count - 1];
  const seen = new Set([
    'prologue.crawl.01',
    'prologue.crawl.02',
    'prologue.crawl.03',
    ...TRAIN_SCENE_IDS,
  ]);
  for (let i = 0; i < count; i += 1) {
    const id = routeOrder[i];
    const flow = BOOK_FLOWS[id];
    if (!flow) continue;
    for (const s of flow.entry || []) seen.add(s);
    // Keep the Nth book's outro completely unseen so its very first post-reading line plays immediately
    if (i < count - 1) {
      for (const s of flow.outro || []) seen.add(s);
    }
  }
  const payload = {
    format: 'sutrazen.journey',
    version: 3,
    collection: {
      version: 1,
      positionsRevision: 2,
      positions: {},
      completed,
      activeBook: targetBookId,
    },
    city: { version: 1, placedIds: [], thoughtSeenIds: [] },
    story: { version: 1, seenSceneIds: [...seen] },
    pending: null,
  };
  const result = restoreJourneyBackup(JSON.stringify(payload));
  if (!result.ok) {
    setSettingsStatus('跳轉進度時發生錯誤，請再試一次。');
    return;
  }
  refreshTitleCopy();
  syncSettingsUI();
  storyOverlay.closeAll();
  if (settingsDialog?.open) settingsDialog.close();
  pendingCompletionId = targetBookId;
  pendingJumpSnapBookId = targetBookId;
  if (inWorld && world?.isReady) {
    revealWorldAfterReady();
  } else {
    enterLiveWorld();
  }
});

const confirmDialog = $('#ag-confirm-dialog');
const confirmCancelBtn = $('#ag-confirm-cancel');
const confirmCloseBtn = $('#ag-confirm-close');
const confirmOkBtn = $('#ag-confirm-ok');

function closeConfirmDialog() {
  if (confirmDialog?.open) confirmDialog.close();
}

confirmCancelBtn?.addEventListener('click', closeConfirmDialog);
confirmCloseBtn?.addEventListener('click', closeConfirmDialog);
confirmDialog?.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  event.preventDefault();
  event.stopPropagation();
  closeConfirmDialog();
}, true);
{
  let confirmOutside = false;
  confirmDialog?.addEventListener('pointerdown', event => {
    const r = confirmDialog.getBoundingClientRect();
    confirmOutside = event.target === confirmDialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom);
  });
  confirmDialog?.addEventListener('click', event => {
    const r = confirmDialog.getBoundingClientRect();
    const out = confirmOutside && event.detail > 0 && event.target === confirmDialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom);
    confirmOutside = false;
    if (out) closeConfirmDialog();
  });
}

confirmOkBtn?.addEventListener('click', () => {
  resetJourney();
  refreshTitleCopy();
  world?.refreshProgress();
  closeConfirmDialog();
  if (settingsDialog?.open) settingsDialog.close();
  showTitleScreen({ playPrologueOnStart: isFirstTrainNeeded() });
});

$('#ag-settings-reset')?.addEventListener('click', () => {
  audioFx.playSoftUi();
  if (confirmDialog) {
    if (!confirmDialog.open) confirmDialog.showModal();
    confirmCancelBtn?.focus({ preventScroll: true });
  }
});

window.addEventListener('sutrazen:collection-progress', refreshTitleCopy);
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    world?.refreshProgress();
    musicInstance?.syncScene?.();
  }
  world?.syncViewport?.();
});
window.addEventListener('hashchange', () => {
  const nextHash = location.hash.slice(1).split('?')[0];
  if (nextHash === 'map' && !inWorld && !viewHost.getState().active) {
    if (settingsDialog?.open) settingsDialog.close();
    const clean = new URL(location.href);
    if (clean.searchParams.get('screen') === 'title') {
      clean.searchParams.delete('screen');
      clean.hash = 'map';
      history.replaceState(null, '', clean.href);
    }
    enterLiveWorld({ updateHash: false });
  }
});

// Relabel existing controls without restarting the world, audio, or a story.
function refreshAppLanguage() {
  document.documentElement.lang = getLanguage();
  document.title = t('佛陀的解憂之旅｜SutraZen 繪本世界');
  const appTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
  if (appTitle) appTitle.content = t('解憂之旅');
  refreshTitleCopy();
  syncSettingsUI();
  if (settingsStatusMessage && settingsStatus) {
    settingsStatus.textContent = t(settingsStatusMessage.source, settingsStatusMessage.vars);
  }
  if (celebrateBanner && !celebrateBanner.hidden && celebrateText) {
    celebrateText.textContent = t('已點亮第 {count} / 14 本・書架地圖亮起新燈', { count: store.get().completed.length });
  }
  if (loadErrorMessage) renderLoadError();
  else updateLoadProgressUI(loadProgressMessage.pct, loadProgressMessage.source, loadProgressMessage.vars);
  musicInstance?.refreshLanguage?.();
}
onLocaleChange(refreshAppLanguage);

// Initial screen boot:
// - Returning from reader/city/shelf or direct #map / ?completed= enters map directly.
// - Explicit ?screen=sutra-reader restores the embedded full-screen reader directly.
// - Explicit ?screen=title (without #map) shows Title Screen directly.
// - Ordinary launches offer the cover first; Start retains the original intro.
translateStatic(document);
refreshAppLanguage();
if (screenParam === 'sutra-reader') {
  showTitleScreen({ playPrologueOnStart: false });
  openHostedSutraReader();
} else if (initialHash === 'map' || Boolean(completedParam)) {
  if (screenParam === 'title') {
    const clean = new URL(location.href);
    clean.searchParams.delete('screen');
    clean.hash = 'map';
    history.replaceState(null, '', clean.href);
  }
  enterLiveWorld({ updateHash: false });
} else {
  showTitleScreen({ playPrologueOnStart: screenParam !== 'title' && isFirstTrainNeeded() });
}

// Pre-register the reader's isolated /sutra-reader/ service worker so the reader shell
// and ~150 KB glossary precache when the game PWA is opened, without intercepting game routes.
if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(new URL('../sutra-reader/sw.js', import.meta.url), {
        scope: new URL('../sutra-reader/', import.meta.url).pathname,
        updateViaCache: 'none',
      })
      .catch(() => {});
  }, { once: true });
}

window.SutraZenAntigravityApp = Object.freeze({
  getState: () => ({
    screen: document.body.dataset.agScreen || 'prologue',
    inWorld,
    worldReady: Boolean(world?.isReady),
    storyOpen: storyOverlay.isOpen,
    storyScene: storyOverlay.currentSceneId,
    cutscenePlaying: cutscenes.isPlaying,
    cutsceneKind: cutscenes.activeKind,
    completedCount: store.get().completed.length,
    trainSeen: TRAIN_SCENE_IDS.every(id => storyStore.hasSeen(id)),
    hostedView: viewHost.getState(),
  }),
  enterLiveWorld,
  showTitleScreen,
  startOpeningPrologue,
});
