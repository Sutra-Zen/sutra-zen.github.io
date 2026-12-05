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
import { BOOK_FLOWS, ENDING_EVENTS, ENDING_TRIGGER_ID } from '../play/story/handoff.js?v=joy-walk-game-1';
import { STORY_SCENES, canonicalStoryId } from '../play/story/data.js?v=joy-walk-game-1';
import { initializeStoryDialogue } from '../play/story/dialogue.js?v=joy-walk-game-1';
import { initializeDoubtStage } from '../play/story/doubt-stage.js?v=joy-walk-game-1';
import { initializeJourneyEnding } from '../play/ending/ending.js?v=joy-walk-game-1';
import { consumeFirstCompletionReceipt } from '../play/story/completion-receipt.js?v=joy-walk-game-1';
import { compactCompletionFeedback } from '../play/worldmap-v4/completion-feedback.js?v=joy-walk-game-1';

const booksById = new Map(CATALOG.map(book => [book.id, book]));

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

  const getRouteState = () => {
    const saved = store.get();
    return routeStatus(saved.completed, saved.positions, routeMetadata.get());
  };

  function completionDetails(bookId) {
    const status = getRouteState();
    const book = booksById.get(bookId);
    if (!book || !status.completedBookIds.includes(bookId)) return null;
    return {
      bookId,
      title: '讀完《' + book.title + '》了',
      html: compactCompletionFeedback(bookId, status),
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

  function startEnding(checkpoint = null) {
    if (!getRouteState().endingAvailable || ending.isPlaying) return false;
    story.close({ restoreFocus: false });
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
    getCompletionFeedback: scene => completionDetails(scene.bookId),
    onScene: scene => {
      if (scene?.doubtState && doubtHost && !doubtStage) {
        doubtStage = initializeDoubtStage({ world: doubtHost, anchor: { x: 0, y: 0 } });
      }
      doubtStage?.update({ state: scene?.doubtState || 'hidden' });
      document.body.dataset.agStoryScene = scene?.id || '';
      notifyOpen();
    },
    onDismiss: () => {
      notifyOpen();
      onReturnToMap?.();
    },
    onAction: (scene, { replay }) => {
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
