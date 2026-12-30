// Prevent accidental browser double-tap zoom, pinch-to-zoom, and iOS/iPadOS
// text selection / callout popovers inside the game while preserving rapid
// button taps, single-finger scrolling, and horizontal reader swipes.

const INTERACTIVE_SELECTOR =
  'button, a, input, select, textarea, label, summary, [role="button"], .sz-joystick, #wisdom-stage, .mod-city__viewport';

const EDGE_SWIPE_EXEMPT_SELECTOR =
  INTERACTIVE_SELECTOR + ', dialog, #ag-scripture-band, .verse-body, .verse-scroll, .ag-sheet-body, .ag-toc-list';
const EDGE_SWIPE_GUARD_PX = 40;

const EDITABLE_SELECTOR = 'input, textarea, [contenteditable="true"]';

const NO_SELECT_CSS = `
html, body {
  overscroll-behavior-x: none;
}
html, body, body * {
  -webkit-user-select: none !important;
  user-select: none !important;
  -webkit-touch-callout: none !important;
}
input, textarea, [contenteditable="true"] {
  -webkit-user-select: text !important;
  user-select: text !important;
}
`;

function eventElement(target) {
  if (!target) return null;
  if (typeof target.closest === 'function') return target;
  if (target.parentElement && typeof target.parentElement.closest === 'function') return target.parentElement;
  return null;
}

function clearSelectionIfNotEditable(doc) {
  try {
    const active = doc.activeElement;
    if (active && typeof active.matches === 'function' && active.matches(EDITABLE_SELECTOR)) return;
    const sel = doc.defaultView?.getSelection?.();
    if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
      sel.removeAllRanges();
    }
  } catch {}
}

export function installNoZoomGuard(doc = document) {
  if (!doc || !doc.documentElement) return;
  if (doc.documentElement.dataset.agNoZoom === '1') return;
  doc.documentElement.dataset.agNoZoom = '1';

  // 0. Disable text selection & iOS long-press/double-tap callout menu across the document.
  if (!doc.getElementById('ag-no-select-style')) {
    const style = doc.createElement('style');
    style.id = 'ag-no-select-style';
    style.textContent = NO_SELECT_CSS;
    (doc.head || doc.documentElement).appendChild(style);
  }

  const preventIfCancelable = event => {
    if (event.cancelable) event.preventDefault();
  };

  // 1. Block WebKit/iOS Safari native pinch-to-zoom gestures.
  doc.addEventListener('gesturestart', preventIfCancelable, { passive: false });
  doc.addEventListener('gesturechange', preventIfCancelable, { passive: false });
  doc.addEventListener('gestureend', preventIfCancelable, { passive: false });

  // 2. Block multi-touch pinch zoom (2+ fingers) AND iOS/iPadOS left/right screen-edge
  //    browser back/forward swipe on non-interactive surfaces (still delivering JS touch
  //    events so horizontal reader page-turn swipes and button taps work normally).
  const guardTouchStart = event => {
    if (!event.touches) return;
    if (event.touches.length > 1) {
      if (event.cancelable) event.preventDefault();
      return;
    }
    if (event.touches.length === 1 && event.cancelable) {
      const touch = event.touches[0];
      const vw = doc.defaultView?.innerWidth || 0;
      const nearEdge = touch.clientX <= EDGE_SWIPE_GUARD_PX || (vw > 0 && touch.clientX >= vw - EDGE_SWIPE_GUARD_PX);
      if (nearEdge) {
        const target = eventElement(event.target);
        if (!target || !target.closest(EDGE_SWIPE_EXEMPT_SELECTOR)) {
          event.preventDefault();
        }
      }
    }
  };
  const blockMultiTouch = event => {
    if (event.touches && event.touches.length > 1 && event.cancelable) {
      event.preventDefault();
    }
  };
  doc.addEventListener('touchstart', guardTouchStart, { passive: false });
  doc.addEventListener('touchmove', blockMultiTouch, { passive: false });

  // 3. Fallback guard for rapid double-taps on non-interactive surfaces (e.g. images,
  //    stage backdrops, overlays). Interactive controls rely on CSS touch-action: manipulation
  //    so synthesized clicks on rapid taps are never suppressed.
  let lastTapTime = 0;
  let lastTapX = 0;
  let lastTapY = 0;
  doc.addEventListener(
    'touchend',
    event => {
      if (!event.changedTouches || event.changedTouches.length !== 1) return;
      if (event.touches && event.touches.length > 0) return;
      const now = Date.now();
      const touch = event.changedTouches[0];
      const dt = now - lastTapTime;
      const dist = Math.hypot(touch.clientX - lastTapX, touch.clientY - lastTapY);
      lastTapTime = now;
      lastTapX = touch.clientX;
      lastTapY = touch.clientY;
      if (dt >= 0 && dt < 350 && dist < 44) {
        clearSelectionIfNotEditable(doc);
        const target = eventElement(event.target);
        if (target && target.closest(INTERACTIVE_SELECTOR)) return;
        if (event.cancelable) event.preventDefault();
      }
    },
    { passive: false },
  );

  // 4. Block dblclick zoom/selection artifacts outside text inputs.
  doc.addEventListener(
    'dblclick',
    event => {
      const target = eventElement(event.target);
      if (target && target.closest(EDITABLE_SELECTOR)) return;
      if (event.cancelable) event.preventDefault();
      clearSelectionIfNotEditable(doc);
    },
    { passive: false },
  );

  // 5. Block text selection initiation and clear any stray iOS selection range.
  doc.addEventListener(
    'selectstart',
    event => {
      const target = eventElement(event.target);
      if (target && target.closest(EDITABLE_SELECTOR)) return;
      if (event.cancelable) event.preventDefault();
    },
    { passive: false },
  );
  doc.addEventListener('selectionchange', () => {
    clearSelectionIfNotEditable(doc);
  });
}

installNoZoomGuard(document);
