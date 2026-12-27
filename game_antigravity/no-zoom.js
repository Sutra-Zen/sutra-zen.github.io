// Prevent accidental browser double-tap zoom and pinch-to-zoom inside the game
// (iOS/iPadOS Safari, iOS PWA, Android Chrome) while preserving rapid button taps,
// single-finger scrolling, and horizontal reader swipes.

const INTERACTIVE_SELECTOR =
  'button, a, input, select, textarea, label, summary, [role="button"], .sz-joystick, #wisdom-stage, .mod-city__viewport';

export function installNoZoomGuard(doc = document) {
  if (!doc || !doc.documentElement) return;
  if (doc.documentElement.dataset.agNoZoom === '1') return;
  doc.documentElement.dataset.agNoZoom = '1';

  const preventIfCancelable = event => {
    if (event.cancelable) event.preventDefault();
  };

  // 1. Block WebKit/iOS Safari native pinch-to-zoom gestures.
  doc.addEventListener('gesturestart', preventIfCancelable, { passive: false });
  doc.addEventListener('gesturechange', preventIfCancelable, { passive: false });
  doc.addEventListener('gestureend', preventIfCancelable, { passive: false });

  // 2. Block multi-touch pinch zoom (2+ fingers) while keeping 1-finger pan/scroll/swipe.
  const blockMultiTouch = event => {
    if (event.touches && event.touches.length > 1 && event.cancelable) {
      event.preventDefault();
    }
  };
  doc.addEventListener('touchstart', blockMultiTouch, { passive: false });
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
        const target = event.target instanceof Element ? event.target : null;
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
      const target = event.target instanceof Element ? event.target : null;
      if (target && target.closest('input, textarea')) return;
      if (event.cancelable) event.preventDefault();
    },
    { passive: false },
  );
}

installNoZoomGuard(document);
