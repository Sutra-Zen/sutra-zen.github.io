// Live 2.5D overlay story, module completion notice, and ending controller.
// Reuses the canonical 78-event script, strict 1->14 eligibility, and local saves
// without redirecting away from the live 2.5D scene.
import { store } from '../play/collection/store.js?v=joy-walk-game-1';
import { CATALOG } from '../play/collection/catalog.js?v=joy-walk-game-1';
import { routeOrder } from '../play/route/data.js?v=joy-walk-game-1';
import { routeStatus } from '../play/route/selectors.js?v=joy-walk-game-1';
import { routeMetadata } from '../play/route/metadata.js?v=joy-walk-game-1';
import { getGameBookAccess } from '../play/route/eligibility.js?v=joy-walk-game-1';
import { storyStore } from '../play/story/store.js?v=joy-walk-game-1';
import { pendingStory } from '../play/story/pending.js?v=joy-walk-game-1';
import { ENDING_FINISHED_ID, entryComplete } from '../play/story/flow.js?v=joy-walk-game-1';
import { BOOK_FLOWS, ENDING_EVENTS, ENDING_TRIGGER_ID } from '../play/story/handoff.js?v=reader-corrections-20261212-1';
import { STORY_ACTORS, STORY_SCENES, canonicalStoryId } from '../play/story/data.js?v=reader-corrections-20261212-1';
import { initializeStoryDialogue } from '../play/story/dialogue.js?v=game-four-languages-20261212-1';
import { initializeDoubtStage } from '../play/story/doubt-stage.js?v=game-four-languages-20261212-1';
import { initializeJourneyEnding } from '../play/ending/ending.js?v=game-four-languages-20261212-1';
import { consumeFirstCompletionReceipt } from '../play/story/completion-receipt.js?v=joy-walk-game-1';
import { compactCompletionFeedback } from '../play/worldmap-v4/completion-feedback.js?v=game-four-languages-20261212-1';
import { createStoryStage, warmStoryStageAssets } from './story-stage.js?v=game-four-languages-20261212-1';
import { cityStore } from '../play/city/modules/store.js?v=joy-walk-game-1';
import { MODULE_UI } from '../play/city/modules/text.js?v=joy-walk-game-1';
import { t, getLanguage, onLocaleChange } from './i18n.js?v=north-coast-20261213-1';
import { getStoryText, getStoryActorName, getStorySource } from './story-i18n.js?v=north-coast-20261213-1';

const booksById = new Map(CATALOG.map(book => [book.id, book]));

// Preload and decode all story character portraits (especially Mara & Doubt)
// so a speaker portrait is ready in memory before dialogue becomes visible.
const portraitReadyMap = new Map();
const portraitLoadedSet = new Set();

function ensurePortraitDecoded(url) {
  if (!url) return Promise.resolve();
  if (portraitLoadedSet.has(url)) return Promise.resolve();
  if (portraitReadyMap.has(url)) return portraitReadyMap.get(url);
  const p = new Promise(resolve => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      portraitLoadedSet.add(url);
      resolve();
    };
    const timer = setTimeout(done, 1800);
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(() => { clearTimeout(timer); done(); });
      } else {
        clearTimeout(timer);
        done();
      }
    };
    img.onerror = () => { clearTimeout(timer); done(); };
    img.src = url;
    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(() => { clearTimeout(timer); done(); });
      } else {
        clearTimeout(timer);
        done();
      }
    }
  });
  portraitReadyMap.set(url, p);
  return p;
}

function warmAllStoryPortraits() {
  for (const actor of Object.values(STORY_ACTORS || {})) {
    if (actor?.portrait) ensurePortraitDecoded(actor.portrait);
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
  onNavigateShelf,
  onReturnToMap,
} = {}) {
  if (!host) throw new Error('Story overlay host is required.');
  let endingEventId = null;
  let doubtStage = null;
  const storyStage = doubtHost ? createStoryStage({ host: doubtHost, t, getLanguage }) : null;
  let portraitGateSeq = 0;

  // Defer background story portrait & stage sprite warming until the world map is ready
  // so initial #map artwork loading gets full network & image-decoder bandwidth.
  let storyMediaWarmed = false;
  const warmAllStoryMedia = () => {
    if (storyMediaWarmed) return;
    storyMediaWarmed = true;
    warmAllStoryPortraits();
    warmStoryStageAssets();
  };
  const scheduleStoryWarm = () => {
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(warmAllStoryMedia, { timeout: 2500 });
    } else {
      setTimeout(warmAllStoryMedia, 500);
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
    let html = compactCompletionFeedback(bookId, status);
    if (getLanguage() !== 'zh-Hant' && html) {
      const module = cityStore.get(status.completedBookIds).modules.find(item => item.bookId === bookId);
      if (module) {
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
    }
    return {
      bookId,
      title: t('讀完《{title}》了', { title: t(book.title) }),
      html,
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
    onScene: scene => {
      if (scene?.doubtState && doubtHost && !doubtStage) {
        doubtStage = initializeDoubtStage({ world: doubtHost, anchor: { x: 0, y: 0 }, t });
      }
      doubtStage?.update({ state: scene?.doubtState || 'hidden' });
      storyStage?.update(scene?.doubtState ? null : scene);
      document.body.dataset.agStoryScene = scene?.id || '';

      // Also warm the NEXT scene's speaker portrait immediately so transitions stay instant
      const nextScene = scene?.nextSceneId ? STORY_SCENES[scene.nextSceneId] : null;
      const nextPortrait = nextScene?.actorId ? STORY_ACTORS[nextScene.actorId]?.portrait : null;
      if (nextPortrait) ensurePortraitDecoded(nextPortrait);

      // Gate dialogue visibility until the current speaker's portrait is decoded
      // so the previous speaker's bitmap (e.g. Kitten) never flashes when Mara appears.
      const panel = host.querySelector('.story-dialogue');
      const img = panel?.querySelector('.story-dialogue__portrait img');
      const actor = scene?.actorId ? STORY_ACTORS[scene.actorId] : null;
      const portraitUrl = scene?.phase === 'reward' ? null : actor?.portrait;
      const seq = ++portraitGateSeq;

      if (panel && img && portraitUrl && !portraitLoadedSet.has(portraitUrl) && !(img.complete && img.naturalWidth > 0 && img.currentSrc.includes(portraitUrl.split('/').pop()))) {
        panel.style.opacity = '0';
        panel.style.pointerEvents = 'none';
        img.style.visibility = 'hidden';
        ensurePortraitDecoded(portraitUrl).then(() => {
          if (seq !== portraitGateSeq) return;
          const finishReveal = () => {
            if (seq !== portraitGateSeq) return;
            img.style.visibility = '';
            panel.style.opacity = '';
            panel.style.pointerEvents = '';
          };
          if (typeof img.decode === 'function') {
            img.decode().catch(() => {}).finally(finishReveal);
          } else {
            requestAnimationFrame(finishReveal);
          }
        });
      } else if (panel) {
        if (img) img.style.visibility = '';
        panel.style.opacity = '';
        panel.style.pointerEvents = '';
      }

      notifyOpen();
    },
    onDismiss: () => {
      clearStage();
      notifyOpen();
      onReturnToMap?.();
    },
    onAction: (scene, { replay }) => {
      clearStage();
      notifyOpen();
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
