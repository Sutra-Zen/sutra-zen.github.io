// Read-only progression for the independent modular 2.5D world.
// Reading eligibility and durable story checkpoints remain owned by the game.
import {LANDMARKS, PRIMARY_BOOK_LANDMARK} from '../../play/worldmap-v4/data.js?v=joy-walk-game-1';
import {routeOrder} from '../../play/route/data.js?v=joy-walk-game-1';
import {completedGameBookIds, currentGameBookId, getGameBookAccess, isFinalGameBookRevealed} from '../../play/route/eligibility.js?v=singleton-store-20261220-2';
import {getRequiredStoryEvent} from '../../play/story/flow.js?v=singleton-store-20261220-2';
import {store, requiredJourneyEvent} from '../../game3D/journey.js?v=singleton-store-20261220-2';
import {storyStore} from '../../play/story/store.js?v=joy-walk-game-1';
import {pendingStory} from '../../play/story/pending.js?v=joy-walk-game-1';

// Geographic convenience only: this is not a 47th canonical teaching relation.
export const GEOGRAPHIC_GATES = Object.freeze({
  'mindfulness-to-concentration': Object.freeze({
    id: 'mindfulness-to-concentration',
    kind: 'author-geographic-shortcut',
    relation: false,
    from: 'mindfulness_pavilion',
    to: 'path_bridge_concentration',
    requiredCompletedBookIds: Object.freeze(['mindfulness', 'four-jhanas']),
  }),
});

const unknownAccess = id => Object.freeze({
  id, landmarkId: id, bookId: null, known: false, knownLandmark: false,
  canEnter: false, canRead: false, canReview: false, canStart: false,
  canComplete: false, isCurrent: false, status: 'locked', hasBookmark: false,
  resumePosition: null, totalSteps: 0, fogged: true, revealed: false,
});

export function deriveWorldProgress(saved, seenIds = [], pending = null) {
  const knownCompleted = new Set(completedGameBookIds(saved?.completed));
  // Preserve historical non-prefix completions, but keep source route ordering.
  const completedIds = Object.freeze(routeOrder.filter(id => knownCompleted.has(id)));
  const completed = new Set(completedIds);
  const positions = saved?.positions && typeof saved.positions === 'object' ? saved.positions : {};
  const currentBookId = currentGameBookId(completedIds);
  const finalRevealed = isFinalGameBookRevealed(completedIds);
  const accesses = new Map(LANDMARKS.map(landmark => {
    const original = getGameBookAccess(landmark.bookId, completedIds, positions);
    const canEnter = landmark.bookId === null || original.canRead;
    // alwaysClear is a visual exception only. It must never grant entry/read.
    const fogged = Boolean(landmark.bookId && !landmark.alwaysClear && !original.canRead);
    return [landmark.id, Object.freeze({
      ...original,
      id: landmark.id, landmarkId: landmark.id, bookId: landmark.bookId,
      knownLandmark: true,
      canEnter, fogged,
      revealed: landmark.bookId !== 'four-fruits-ten-fetters' || finalRevealed,
    })];
  }));
  const accessFor = id => accesses.get(id) || unknownAccess(id);
  const canEnter = id => accessFor(id).canEnter;
  const isGateOpen = id => {
    if (!Object.hasOwn(GEOGRAPHIC_GATES, id)) return false;
    const gate = GEOGRAPHIC_GATES[id];
    return gate.requiredCompletedBookIds.every(bookId => completed.has(bookId));
  };
  const lockedReason = id => {
    if (Object.hasOwn(GEOGRAPHIC_GATES, id)) {
      return isGateOpen(id) ? null : '完成《四念處與四顛倒》和《四禪》後，這條捷徑才會開放。';
    }
    const access = accessFor(id);
    if (access.canEnter) return null;
    return access.knownLandmark ? '請先完成目前主線，再前往這一站。' : '此地景尚未開放。';
  };
  // Entry remains explicit for later chapters; original pending/outro/ending
  // checkpoints (and a genuinely fresh first arrival) still take precedence.
  const requiredEvent = getRequiredStoryEvent(
    {completed: completedIds, positions},
    Array.isArray(seenIds) ? seenIds : [], pending, {includeEntry: false},
  );
  return Object.freeze({
    currentBookId,
    currentLandmarkId: PRIMARY_BOOK_LANDMARK[currentBookId] || null,
    completedIds,
    accessFor, canEnter, isGateOpen, lockedReason, requiredEvent,
  });
}

export function getLiveWorldProgress() {
  const saved = store.get();
  const progress = deriveWorldProgress(saved, storyStore.get().seenSceneIds, pendingStory.get());
  // The shared journey helper remains the authoritative live handoff policy.
  // The controller stops movement and delegates presentation; this module does
  // not acknowledge dialogue, start endings, award books or change any save.
  return Object.freeze({...progress, requiredEvent: requiredJourneyEvent()});
}
