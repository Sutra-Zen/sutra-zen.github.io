// Keep the audible document alive across the existing same-origin game views.
// This owns presentation/history only; the canonical stores and story callbacks
// still decide eligibility, completion and required chapter dialogue.
import { CATALOG } from '../play/collection/catalog.js?v=anapana-art-20261227-1';
import { canReadGameBook, canReviewGameBook } from '../play/route/eligibility.js?v=anapana-s12-20261228-1';
import { entryComplete, getRequiredStoryEvent } from '../play/story/flow.js?v=singleton-store-20261220-2';
import { pendingStory } from '../play/story/pending.js?v=joy-walk-game-1';
import { readerEntryLabel } from '../play/sutra-reader-entry.js?v=sutra-reader-20261212-1';
import { t, getLanguage, onLocaleChange } from './i18n.js?v=portrait-polish-20261224-1';
import { installNoZoomGuard } from './no-zoom.js?v=iddhipada-polish-20261229-2';

const BOOK_IDS = new Set(CATALOG.map(book => book.id));
const BASE = new URL('./', import.meta.url);
const VIEW_PATHS = new Map(['reader', 'city', 'shelf'].map(kind => [new URL(kind + '.html', BASE).pathname, kind]));
const SUTRA_READER_BASE = new URL('../sutra-reader/', import.meta.url);
const SUTRA_READER_PATHS = new Set([SUTRA_READER_BASE.pathname, new URL('index.html', SUTRA_READER_BASE).pathname]);
const MAP_PATH = new URL('index.html', BASE).pathname;
const OWNER_KEY = 'sutrazenAGView';
const READER_CACHE_VERSION = 'iddhipada-polish-20261229-2';

export function connectReaderHost() {
  try {
    if (window.parent === window || window.parent.location.origin !== location.origin) return null;
    return window.parent.SutraZenAntigravityViewHost?.connect(window) || null;
  } catch { return null; }
}

// Called only by hosted AG documents. External sources/modified clicks retain
// their original browser behavior, and arbitrary URLs are never host routes.
export function bindHostedGestures(session, targetDocument = document) {
  if (!session) return;
  const gesture = event => {
    if (event.isTrusted && !event.target.closest?.('[data-game-music-toggle]')) session.gesture();
  };
  for (const type of ['pointerdown', 'touchend', 'click', 'keydown']) targetDocument.addEventListener(type, gesture, true);
}

export function bindHostedNavigation(session, { beforeNavigate } = {}) {
  if (!session) return;
  const syncInsets = () => {
    const insets = session.getInsets();
    for (const [edge, value] of Object.entries(insets)) document.documentElement.style.setProperty('--ag-parent-safe-' + edge, value + 'px');
  };
  syncInsets();
  window.addEventListener('resize', syncInsets);
  window.visualViewport?.addEventListener('resize', syncInsets);
  bindHostedGestures(session);
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.target && link.target !== '_self' || link.hasAttribute('download') || !session.accepts(link.href)) return;
    event.preventDefault();
    beforeNavigate?.();
    session.navigate(link.href, { gesture: event.isTrusted });
  });
}

export function createReaderHost({ store, storyStore, getMusic, ownerKind = 'map', onOpen, onReturn, onBlocked } = {}) {
  const owner = Math.random().toString(36).slice(2) + Date.now().toString(36);
  let active = null, waiting = null, waitingTimer = 0, destroyed = false;
  const ownerURL = new URL(location.href);
  let underlay = [], previousFocus = null;
  function clearWaiting() {
    if (waitingTimer) { clearTimeout(waitingTimer); waitingTimer = 0; }
    waiting = null;
  }
  const frameTitle = kind => kind === 'sutra-reader' ? readerEntryLabel(getLanguage()) : t(kind === 'reader' ? '佛法繪本閱讀畫面' : kind === 'city' ? '心靈城池' : '繪本書架');
  const stopLocale = onLocaleChange(() => { if (active) active.frame.title = frameTitle(active.kind); });
  const insetStyle = document.createElement('style');
  insetStyle.textContent = ':root{' + ['top', 'right', 'bottom', 'left'].map(edge => '--ag-host-env-' + edge + ':env(safe-area-inset-' + edge + ',0px)').join(';') + '}';
  document.head.append(insetStyle);

  function target(raw) {
    let url;
    try { url = new URL(raw, location.href); } catch { return null; }
    if (url.origin !== location.origin) return null;
    if (SUTRA_READER_PATHS.has(url.pathname)) {
      url.searchParams.set('embedded', '1');
      return { url, kind: 'sutra-reader', bookId: null };
    }
    const kind = VIEW_PATHS.get(url.pathname) || ([MAP_PATH, BASE.pathname].includes(url.pathname) ? 'map' : null);
    if (!kind || kind === 'reader' && !BOOK_IDS.has(url.searchParams.get('book'))) return null;
    if (kind === 'reader') url.searchParams.set('v', READER_CACHE_VERSION);
    return { url, kind, bookId: kind === 'reader' ? url.searchParams.get('book') : null };
  }
  function canRead(bookId) {
    const saved = store.get();
    return canReadGameBook(bookId, saved.completed) &&
      (canReviewGameBook(bookId, saved.completed) || entryComplete(bookId, storyStore.get().seenSceneIds)) &&
      !getRequiredStoryEvent(saved, storyStore.get().seenSceneIds, pendingStory.get(), { includeEntry: false });
  }
  function syncMusic(gesture = false) {
    try { getMusic()?.syncScene?.({ gesture }); } catch { /* Music remains optional. */ }
  }
  function mark(kind) {
    if (kind && kind !== ownerKind) document.body.dataset.gameView = kind;
    else delete document.body.dataset.gameView;
    if (kind === 'reader') document.body.dataset.gameReader = '';
    else delete document.body.dataset.gameReader;
  }
  function saveActivePosition() {
    if (active?.kind !== 'reader') return;
    try { active.frame.contentWindow.SutraZenAntigravityReader?.savePosition?.(); } catch {}
  }
  function removeFrame() {
    if (!active) return;
    saveActivePosition();
    active.frame.remove();
    active = null;
  }
  function lockUnderlay() {
    if (underlay.length) return;
    previousFocus = document.activeElement;
    underlay = [...document.body.children].filter(node => !['SCRIPT', 'STYLE', 'LINK', 'AUDIO'].includes(node.tagName)).map(node => ({ node, inert: node.getAttribute('inert'), aria: node.getAttribute('aria-hidden') }));
    for (const { node } of underlay) { node.setAttribute('inert', ''); node.setAttribute('aria-hidden', 'true'); }
  }
  function restoreUnderlay() {
    for (const { node, inert, aria } of underlay) {
      if (inert === null) node.removeAttribute('inert'); else node.setAttribute('inert', inert);
      if (aria === null) node.removeAttribute('aria-hidden'); else node.setAttribute('aria-hidden', aria);
    }
    underlay = [];
  }
  function deactivate(url, { completedId = null, blockedBookId = null, fromKind = null } = {}) {
    clearWaiting();
    const closingKind = fromKind || active?.kind || null;
    removeFrame();
    mark(null);
    restoreUnderlay();
    onReturn?.({ url, completedId, blockedBookId, fromKind: closingKind });
    if (closingKind !== 'sutra-reader') syncMusic();
    if (document.activeElement === document.body && previousFocus?.isConnected && previousFocus.getClientRects().length && !previousFocus.closest('[inert]') && !document.querySelector('dialog[open],[data-journey-ending]')) previousFocus.focus({ preventScroll: true });
    previousFocus = null;
  }
  function activate(record, { gesture = false } = {}) {
    const next = target(record.url);
    if (!next || next.kind === 'map' || next.kind === 'reader' && !canRead(next.bookId)) return false;
    removeFrame();
    lockUnderlay();
    const frame = document.createElement('iframe');
    frame.id = 'ag-hosted-view';
    frame.title = frameTitle(next.kind);
    frame.allow = 'autoplay; fullscreen';
    frame.allowFullscreen = true;
    const isSutraReader = next.kind === 'sutra-reader';
    Object.assign(frame.style, {
      position: 'fixed', inset: '0', width: '100%', height: '100%', border: '0', zIndex: '10000',
      background: isSutraReader ? '#f6f1e7' : '#071015',
      colorScheme: isSutraReader ? 'light dark' : 'dark',
    });
    if (CSS.supports('height', '100dvh')) frame.style.height = '100dvh';
    active = { ...next, frame, record };
    frame.addEventListener('load', () => {
      try {
        if (frame.contentDocument) installNoZoomGuard(frame.contentDocument);
      } catch {}
    });
    document.body.append(frame);
    mark(next.kind);
    onOpen?.({ kind: next.kind, bookId: next.bookId });
    if (!isSutraReader) syncMusic(gesture);
    frame.src = next.url.href;
    return true;
  }
  function open(raw, { gesture = true } = {}) {
    if (destroyed || waiting) return false;
    const next = target(raw);
    if (!next || next.kind === 'map') return false;
    if (next.kind === 'reader' && !canRead(next.bookId)) { onBlocked?.(next.bookId); return false; }
    const returnURL = location.href;
    const record = { owner, url: next.url.href, returnURL };
    if (!activate(record, { gesture })) return false;
    let pushHref = next.url.href;
    if (next.kind === 'sutra-reader') {
      // Keep the parent URL strictly inside /game_antigravity/ PWA scope.
      const scoped = new URL(BASE.href);
      scoped.searchParams.set('screen', 'sutra-reader');
      pushHref = scoped.href;
    }
    history.pushState({ [OWNER_KEY]: record }, '', pushHref);
    return true;
  }
  function navigate(child, raw, { gesture = false } = {}) {
    if (!active || active.frame.contentWindow !== child || waiting) return false;
    const next = target(raw);
    if (!next) return false;
    const completedId = next.url.searchParams.get('completed');
    if (completedId && (active.kind !== 'reader' || completedId !== active.bookId || !store.get().completed.includes(completedId))) return false;
    if (next.kind === 'reader') return open(next.url.href, { gesture });
    const destination = new URL(active.record.returnURL);
    if (!completedId && next.kind === target(destination)?.kind && history.state?.[OWNER_KEY]?.owner === owner) {
      saveActivePosition();
      // Preserve the trusted child click for audio before asynchronous popstate.
      mark(next.kind);
      syncMusic(gesture);
      const fallbackUrl = new URL(next.url.href);
      fallbackUrl.searchParams.delete('completed');
      waiting = { raw: fallbackUrl.href };
      // Safety net: if a child iframe ever consumed history.back() without firing top popstate,
      // recover immediately instead of deadlocking the return button.
      waitingTimer = setTimeout(() => {
        if (!waiting || destroyed) return;
        const pendingRaw = waiting.raw;
        clearWaiting();
        const dest = target(pendingRaw);
        if (dest && dest.kind !== ownerKind && ownerKind === 'map' && dest.kind !== 'map') {
          open(dest.url.href, { gesture: false });
          return;
        }
        history.replaceState(null, '', fallbackUrl.href);
        deactivate(fallbackUrl, { completedId: null });
      }, 260);
      history.back();
      return true;
    }
    if (next.kind !== ownerKind) {
      // A root map can retain its audio while visiting city/shelf. A standalone
      // legacy host keeps its original cross-document fallback for other roots.
      if (ownerKind === 'map' && next.kind !== 'map') return open(next.url.href, { gesture });
      if (next.kind !== 'map') return false;
      if (ownerKind !== 'map') {
        saveActivePosition();
        getMusic()?.prepareNavigation?.();
        location.assign(next.url.href);
        return true;
      }
    }
    const clean = new URL(next.url.href);
    clean.searchParams.delete('completed');
    history.replaceState(null, '', clean.href);
    deactivate(clean, { completedId });
    syncMusic(gesture);
    return true;
  }
  function onMessage(event) {
    if (destroyed || !active || active.kind !== 'sutra-reader') return;
    if (event.origin !== location.origin || event.source !== active.frame.contentWindow) return;
    if (event.data?.type !== 'sutra-reader:close') return;
    const ret = new URL(active.record?.returnURL || BASE.href);
    if (ret.searchParams.get('screen') === 'sutra-reader') ret.searchParams.set('screen', 'title');
    history.replaceState(null, '', ret.href);
    deactivate(ret, { fromKind: 'sutra-reader' });
  }
  function pop() {
    if (destroyed) return;
    clearWaiting();
    const record = history.state?.[OWNER_KEY];
    if (record?.owner === owner) {
      if (activate(record)) return;
      const invalid = target(record.url);
      history.replaceState(null, '', ownerURL.href);
      deactivate(ownerURL, { blockedBookId: invalid?.bookId });
      onBlocked?.(invalid?.bookId);
      return;
    }
    if (active) deactivate(new URL(location.href));
  }
  window.addEventListener('message', onMessage);
  window.addEventListener('popstate', pop);
  const api = Object.freeze({
    open,
    accepts: raw => { const next = target(raw); return Boolean(next && next.kind !== 'map'); },
    getState: () => ({ active: Boolean(active), kind: active?.kind || null, bookId: active?.bookId || null, url: active?.url.href || null }),
    connect(child) {
      if (!active || child !== active.frame.contentWindow) return null;
      try {
        if (child.location.origin !== location.origin || child.location.pathname !== active.url.pathname) return null;
        if (active.kind === 'reader' && new URL(child.location.href).searchParams.get('book') !== active.bookId) return null;
      } catch { return null; }
      return Object.freeze({
        store, storyStore,
        accepts: raw => Boolean(target(raw)),
        navigate: (raw, options) => navigate(child, raw, options),
        open: (raw, options) => active?.frame.contentWindow === child ? open(raw, options) : false,
        gesture: () => { if (active?.frame.contentWindow === child) syncMusic(true); },
        getInsets: () => {
          const style = getComputedStyle(document.documentElement);
          return Object.fromEntries(['top', 'right', 'bottom', 'left'].map(edge => [edge, parseFloat(style.getPropertyValue('--ag-host-env-' + edge)) || 0]));
        },
      });
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      clearWaiting();
      window.removeEventListener('message', onMessage);
      window.removeEventListener('popstate', pop);
      stopLocale();
      removeFrame();mark(null);restoreUnderlay();
      insetStyle.remove();
      if (window.SutraZenAntigravityViewHost === api) delete window.SutraZenAntigravityViewHost;
    },
  });
  window.SutraZenAntigravityViewHost = api;
  return api;
}
