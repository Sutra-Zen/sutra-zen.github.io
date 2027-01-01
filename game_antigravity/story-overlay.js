// Live 2.5D overlay story, module completion notice, and ending controller.
// Reuses the canonical 78-event script, strict 1->14 eligibility, and local saves
// without redirecting away from the live 2.5D scene.
import { store } from '../play/collection/store.js?v=seven-factors-polish-20261231-1';
import { CATALOG } from '../play/collection/catalog.js?v=anapana-art-20261227-1';
import { routeOrder } from '../play/route/data.js?v=joy-walk-game-1';
import { routeStatus } from '../play/route/selectors.js?v=seven-factors-polish-20261231-1';
import { routeMetadata } from '../play/route/metadata.js?v=joy-walk-game-1';
import { getGameBookAccess } from '../play/route/eligibility.js?v=seven-factors-polish-20261231-1';
import { storyStore } from '../play/story/store.js?v=joy-walk-game-1';
import { pendingStory } from '../play/story/pending.js?v=joy-walk-game-1';
import { ENDING_FINISHED_ID, entryComplete } from '../play/story/flow.js?v=singleton-store-20261220-2';
import { BOOK_FLOWS, ENDING_EVENTS, ENDING_TRIGGER_ID } from '../play/story/handoff.js?v=webp-sutra-20261216-1';
import { STORY_ACTORS, STORY_SCENES, canonicalStoryId } from '../play/story/data.js?v=webp-sutra-20261216-1';
import { initializeStoryDialogue } from '../play/story/dialogue.js?v=portrait-refactor-20261222-1';
import { initializeDoubtStage } from '../play/story/doubt-stage.js?v=game-four-languages-20261212-1';
import { initializeJourneyEnding } from '../play/ending/ending.js?v=ios-orientation-20270101-1';
import { consumeFirstCompletionReceipt } from '../play/story/completion-receipt.js?v=joy-walk-game-1';
import { compactCompletionFeedback } from '../play/worldmap-v4/completion-feedback.js?v=webp-sutra-20261216-1';
import { createStoryStage, warmStoryStageAssets } from './story-stage.js?v=webp-sutra-20261216-1';
import { cityStore } from '../play/city/modules/store.js?v=joy-walk-game-1';
import { MODULE_UI } from '../play/city/modules/text.js?v=joy-walk-game-1';
import { t, getLanguage, onLocaleChange } from './i18n.js?v=portrait-polish-20261224-1';
import { getStoryText, getStoryActorName, getStorySource } from './story-i18n.js?v=portrait-polish-20261224-1';
import { openInAppSutraReader, closeInAppSutraReader } from './sutra-modal.js?v=ios-orientation-20270101-1';

const booksById = new Map(CATALOG.map(book => [book.id, book]));

// Lightweight 512x512 RGBA WebP portraits (generated from canonical play/story/assets/*.png).
// Canonical PNGs stay intact as automatic fallback if WebP fails.
const PORTRAIT_WEBP_BY_ACTOR = Object.freeze({
  traveler: new URL('./assets/portraits/kitten-traveler.webp', import.meta.url).href,
  rabbit: new URL('./assets/portraits/faith-grandmother-rabbit.webp', import.meta.url).href,
  mara: new URL('./assets/portraits/mara-masked.webp', import.meta.url).href,
  doubt: new URL('./assets/portraits/doubt-creature.webp', import.meta.url).href,
});

// Retain decoded Image objects strictly for URLs that genuinely loaded & decoded.
// Never mark a URL ready on timeout or error so a previous speaker's bitmap
// (e.g. Kitten) can never appear beside a new speaker (e.g. Mara), nor can a
// blank portrait frame appear on the opening line.
const decodedPortraitCache = new Map();
const inflightPortraitLoads = new Map();

function loadAndDecodePortrait(url, timeoutMs = 8000) {
  if (!url) return Promise.resolve(null);
  const cached = decodedPortraitCache.get(url);
  if (cached && cached.complete && cached.naturalWidth > 0) return Promise.resolve(url);
  if (inflightPortraitLoads.has(url)) return inflightPortraitLoads.get(url);

  const p = new Promise(resolve => {
    let settled = false;
    const finish = ok => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      inflightPortraitLoads.delete(url);
      if (ok && img.naturalWidth > 0) {
        decodedPortraitCache.set(url, img);
        resolve(url);
      } else {
        resolve(null);
      }
    };
    const timer = setTimeout(() => finish(false), timeoutMs);
    const img = new Image();
    img.decoding = 'async';
    const onLoaded = () => {
      if (!(img.naturalWidth > 0)) {
        finish(false);
        return;
      }
      if (typeof img.decode === 'function') {
        img.decode().then(() => finish(true), () => finish(img.naturalWidth > 0));
      } else {
        finish(true);
      }
    };
    img.onload = onLoaded;
    img.onerror = () => finish(false);
    img.src = url;
    if (img.complete && img.naturalWidth > 0) onLoaded();
  });
  inflightPortraitLoads.set(url, p);
  return p;
}

function getReadyPortraitUrl(actorId, fallbackUrl) {
  const preferred = PORTRAIT_WEBP_BY_ACTOR[actorId] || fallbackUrl;
  if (preferred) {
    const cached = decodedPortraitCache.get(preferred);
    if (cached && cached.complete && cached.naturalWidth > 0) return preferred;
  }
  if (fallbackUrl && fallbackUrl !== preferred) {
    const cachedFallback = decodedPortraitCache.get(fallbackUrl);
    if (cachedFallback && cachedFallback.complete && cachedFallback.naturalWidth > 0) return fallbackUrl;
  }
  return null;
}

async function ensureActorPortraitReady(actorId, fallbackUrl) {
  const ready = getReadyPortraitUrl(actorId, fallbackUrl);
  if (ready) return ready;
  const preferred = PORTRAIT_WEBP_BY_ACTOR[actorId] || fallbackUrl;
  if (preferred) {
    const loaded = await loadAndDecodePortrait(preferred, 7000);
    if (loaded) return loaded;
  }
  if (fallbackUrl && fallbackUrl !== preferred) {
    return loadAndDecodePortrait(fallbackUrl, 7000);
  }
  return null;
}

function warmAllStoryPortraits() {
  for (const [actorId, actor] of Object.entries(STORY_ACTORS || {})) {
    if (actor?.portrait) void ensureActorPortraitReady(actorId, actor.portrait);
  }
}

// Same strict recovery rules as play/story/flow.js, except we NEVER auto-force
// firstArrival entry dialogue before the player explores Wisdom Capital.
export function getOverlayRequiredEvent(saved, seenIds = [], pending = null, { includeEntry = false } = {}) {
  const done = new Set(saved?.completed || []);
  const seen = new Set((seenIds || []).map(canonicalStoryId));
  const current = routeOrder.find(id => !done.has(id)) || null;
  const index = current ? routeOrder.indexOf(current) : routeOrder.length;
  const checkpoint = STORY_SCENES[canonicalStoryId(pending?.sceneId)];

  if (checkpoint) {
    if (checkpoint.phase === 'ending' && routeOrder.every(id => done.has(id))) return checkpoint.id;
    if (['outro', 'reward'].includes(checkpoint.phase) && done.has(checkpoint.bookId)) return checkpoint.id;
    if (checkpoint.phase === 'entry' && checkpoint.bookId === current) return checkpoint.id;
  }

  const previous = routeOrder[index - 1];
  if (previous && done.has(previous) && (!current || !Object.hasOwn(saved?.positions || {}, current))) {
    const outro = BOOK_FLOWS[previous]?.outro || [];
    if (outro.length && !seen.has(outro.at(-1))) {
      return outro.find(id => !seen.has(id)) || outro[0];
    }
  }

  if (!current) {
    if (!seen.has(ENDING_FINISHED_ID)) {
      return seen.has(ENDING_TRIGGER_ID) ? ENDING_EVENTS[0].id : ENDING_TRIGGER_ID;
    }
    return null;
  }

  if (includeEntry) {
    return (BOOK_FLOWS[current]?.entry || []).find(id => !seen.has(id)) || null;
  }
  return null;
}

export function createStoryOverlay({
  host,
  doubtHost,
  onOpenStateChange,
  onNavigateReader,
  onNavigateCity,
  onNavigateShelf,
  onReturnToMap,
} = {}) {
  if (!host) throw new Error('Story overlay host is required.');
  let endingEventId = null;
  let doubtStage = null;
  const storyStage = doubtHost ? createStoryStage({ host: doubtHost, t, getLanguage }) : null;

  // Warm the 4 lightweight (~240 KB total) WebP portraits immediately once the world map is ready,
  // and defer heavier stage sprites to idle so opening & speaker transitions stay instant.
  let storyPortraitsWarmed = false;
  let storyStageWarmed = false;
  const warmPortraitsNow = () => {
    if (storyPortraitsWarmed) return;
    storyPortraitsWarmed = true;
    warmAllStoryPortraits();
  };
  const warmStageSprites = () => {
    if (storyStageWarmed) return;
    storyStageWarmed = true;
    warmStoryStageAssets();
  };
  const scheduleStoryWarm = () => {
    warmPortraitsNow();
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(warmStageSprites, { timeout: 2500 });
    } else {
      setTimeout(warmStageSprites, 500);
    }
  };
  if (document.body.dataset.agWorldState === 'ready') {
    scheduleStoryWarm();
  } else {
    window.addEventListener('sutrazen:world-ready', scheduleStoryWarm, { once: true });
  }

  const getRouteState = () => {
    const saved = store.get();
    return routeStatus(saved.completed, saved.positions, routeMetadata.get());
  };

  function completionDetails(bookId) {
    const status = getRouteState();
    const book = booksById.get(bookId);
    if (!book || !status.completedBookIds.includes(bookId)) return null;
    const module = cityStore.get(status.completedBookIds).modules.find(item => item.bookId === bookId);
    let html = compactCompletionFeedback(bookId, status);
    if (getLanguage() !== 'zh-Hant' && html && module) {
      const holder = document.createElement('div');
      holder.innerHTML = html;
      const paragraph = holder.querySelector('.wm-compact-reward p');
      if (paragraph) {
        const heading = document.createElement('strong');
        heading.textContent = t(MODULE_UI.autoNoticeTitle);
        const source = module.placed
          ? '城池已自動新增「{title}」。快到城池看看新的變化吧！'
          : '已讀過「{title}」的相關故事；其餘來源讀本齊備後，城景就會顯現。';
        paragraph.replaceChildren(heading, document.createElement('br'), document.createTextNode(t(source, { title: t(module.title) })));
      }
      for (const node of holder.querySelectorAll('.wm-reward-feature [aria-label]')) {
        if (node.getAttribute('aria-label') === module.title) node.setAttribute('aria-label', t(module.title));
      }
      html = holder.innerHTML;
    }
    const cityAction = module?.placed && typeof onNavigateCity === 'function'
      ? { label: t('🏰 去城池看看「{title}」→', { title: t(module.title) }) }
      : null;
    return {
      bookId,
      title: t('讀完《{title}》了', { title: t(book.title) }),
      html,
      cityAction,
    };
  }

  function notifyOpen() {
    const active = story.isOpen || ending.isPlaying;
    host.hidden = !story.isOpen;
    if (doubtHost) doubtHost.hidden = !story.isOpen;
    onOpenStateChange?.(active);
  }

  function finishEnding(destination) {
    storyStore.markSeen(ENDING_FINISHED_ID);
    pendingStory.clear();
    endingEventId = null;
    notifyOpen();
    if (destination === 'shelf') {
      onNavigateShelf?.();
    } else {
      onReturnToMap?.();
    }
  }

  const ending = initializeJourneyEnding({
    host: document.body,
    t,
    eventText: getStoryText,
    eventSource: getStorySource,
    onLocaleChange,
    onOpenSource: ({ href, label, isOriginal, onClose }) => {
      if (!href || /creativecommons\.org/i.test(href)) return false;
      void openInAppSutraReader({
        rawHref: href,
        sourceText: label || '',
        text: isOriginal ? 'sa262-original' : '',
        lang: isOriginal ? 'zh-Hant' : getLanguage(),
        source: 'ending',
        onClose: () => {
          onClose?.();
        },
      });
      return true;
    },
    onCheckpoint: ({ eventId, paragraphIndex }) => {
      if (endingEventId && endingEventId !== eventId) {
        storyStore.markSeen(endingEventId);
      }
      endingEventId = eventId;
      pendingStory.set(eventId, 'ending', paragraphIndex);
    },
    onComplete: () => finishEnding('map'),
    onShelf: () => finishEnding('shelf'),
  });

  function clearStage() {
    doubtStage?.update({ state: 'hidden' });
    storyStage?.update(null);
  }

  function startEnding(checkpoint = null) {
    if (!getRouteState().endingAvailable || ending.isPlaying) return false;
    story.close({ restoreFocus: false });
    clearStage();
    endingEventId = null;
    const started = ending.start({
      eventId: checkpoint?.sceneId || ENDING_EVENTS[0].id,
      paragraphIndex: checkpoint?.paragraphIndex || 0,
      rewatch: storyStore.hasSeen(ENDING_FINISHED_ID),
    });
    notifyOpen();
    return started;
  }

  function openReaderDirect(bookId, { review = false } = {}) {
    const saved = store.get();
    const book = booksById.get(bookId);
    const access = getGameBookAccess(bookId, saved.completed, saved.positions);
    if (!book || !access.canRead) return false;
    if (access.canStart) routeMetadata.markOpened(bookId);
    onNavigateReader?.({ bookId, review: review || access.canReview });
    return true;
  }

  const story = initializeStoryDialogue({
    host,
    t,
    eventText: getStoryText,
    actorName: getStoryActorName,
    getCompletionFeedback: scene => completionDetails(scene.bookId),
    preparePortrait: (actorId, fallbackUrl) => {
      // Strictly gate showing the next speaker's dialogue until their portrait is decoded.
      // Synchronously returns the cached URL when already decoded (0ms transition).
      const readyUrl = getReadyPortraitUrl(actorId, fallbackUrl);
      if (readyUrl) return readyUrl;
      return ensureActorPortraitReady(actorId, fallbackUrl);
    },
    onScene: scene => {
      if (scene?.doubtState && doubtHost && !doubtStage) {
        doubtStage = initializeDoubtStage({ world: doubtHost, anchor: { x: 0, y: 0 }, t });
      }
      doubtStage?.update({ state: scene?.doubtState || 'hidden' });
      storyStage?.update(scene?.doubtState ? null : scene);
      document.body.dataset.agStoryScene = scene?.id || '';

      // Proactively decode the next speaker's portrait while the player reads the current line.
      const nextScene = scene?.nextSceneId ? STORY_SCENES[scene.nextSceneId] : null;
      const nextActor = nextScene?.actorId ? STORY_ACTORS[nextScene.actorId] : null;
      if (nextScene?.actorId && nextActor?.portrait) {
        void ensureActorPortraitReady(nextScene.actorId, nextActor.portrait);
      }

      notifyOpen();
    },
    onDismiss: () => {
      clearStage();
      notifyOpen();
      onReturnToMap?.();
    },
    onAction: (scene, { replay, destination }) => {
      clearStage();
      notifyOpen();
      if (destination === 'city') {
        onNavigateCity?.();
        return;
      }
      if (replay) {
        onReturnToMap?.();
        return;
      }
      if (scene.action === 'start-ending') {
        startEnding();
        return;
      }
      if (scene.action === 'enter-book') {
        openReaderDirect(scene.bookId, { review: false });
        return;
      }
      if (scene.action === 'advance-route') {
        // Never silently jump into the next book; return to live 2.5D map.
        onReturnToMap?.();
        return;
      }
      onReturnToMap?.();
    },
  });

  onLocaleChange(() => {
    story.refresh();
    doubtStage?.refresh();
    storyStage?.refresh();
  });

  function resumeRequired({ includeEntry = false } = {}) {
    if (story.isOpen || ending.isPlaying) return true;
    const eventId = getOverlayRequiredEvent(
      store.get(),
      storyStore.get().seenSceneIds,
      pendingStory.get(),
      { includeEntry },
    );
    if (!eventId) return false;
    const scene = STORY_SCENES[eventId];
    if (!scene) return false;
    if (scene.phase === 'ending') {
      return startEnding({ ...pendingStory.get(), sceneId: eventId });
    }
    host.hidden = false;
    return story.show(eventId, { context: scene.group });
  }

  function handleReturnedCompletion(completedBookId) {
    consumeFirstCompletionReceipt();
    if (!completedBookId) return resumeRequired({ includeEntry: false });
    const saved = store.get();
    const outro = BOOK_FLOWS[completedBookId]?.outro || [];
    if (
      saved.completed.includes(completedBookId) &&
      outro.length &&
      !storyStore.hasSeen(outro.at(-1)) &&
      !pendingStory.get()
    ) {
      host.hidden = false;
      story.show(outro[0], { context: 'chapter-outro' });
      return true;
    }
    return resumeRequired({ includeEntry: false });
  }

  function enterBook(bookId) {
    if (story.isOpen || ending.isPlaying) return false;
    // Always finish any pending outro/reward/ending before entering a new book.
    if (resumeRequired({ includeEntry: false })) return true;

    const saved = store.get();
    const book = booksById.get(bookId);
    const access = getGameBookAccess(bookId, saved.completed, saved.positions);
    if (!book || !access.canRead) return false;

    if (access.canReview) {
      return openReaderDirect(bookId, { review: true });
    }

    // Current mainline chapter: play unseen entry dialogue directly over live 2.5D!
    const seen = storyStore.get().seenSceneIds;
    if (!entryComplete(bookId, seen)) {
      const nextEntryId = (BOOK_FLOWS[bookId]?.entry || []).find(id => !storyStore.hasSeen(id));
      if (nextEntryId) {
        host.hidden = false;
        return story.show(nextEntryId, { context: 'chapter-entry' });
      }
    }

    return openReaderDirect(bookId, { review: false });
  }

  function triggerEndingGate() {
    if (story.isOpen || ending.isPlaying) return false;
    if (!getRouteState().endingAvailable) return false;
    if (storyStore.hasSeen(ENDING_TRIGGER_ID)) {
      return startEnding();
    }
    host.hidden = false;
    return story.show(ENDING_TRIGGER_ID, { context: 'chapter-outro' });
  }

  function closeAll() {
    closeInAppSutraReader();
    ending.cancel();
    story.close({ restoreFocus: false });
    clearStage();
    notifyOpen();
  }

  return Object.freeze({
    enterBook,
    handleReturnedCompletion,
    resumeRequired,
    triggerEndingGate,
    closeAll,
    get isOpen() {
      return story.isOpen || ending.isPlaying;
    },
    get currentSceneId() {
      return story.currentSceneId;
    },
  });
}
