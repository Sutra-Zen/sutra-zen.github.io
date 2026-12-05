// Prologue and Train Opening cutscenes with high-contrast dark gradient scrim
// and explicit "略過並前往山海" action. Reuses canonical original text & artwork.
import { PROLOGUE_PARAGRAPHS, PROLOGUE_TIMING } from '../play/prologue/data.js?v=joy-walk-game-1';
import { TRAIN_ART, TRAIN_SCENE_IDS, TRAIN_TIMING, TRAIN_UI } from '../play/opening/data.js?v=joy-walk-game-1';
import { STORY_SCENES } from '../play/story/data.js?v=joy-walk-game-1';
import { storyStore } from '../play/story/store.js?v=joy-walk-game-1';
import { initializeGameMusic } from '../play/audio/music.js?v=painted-world-game-1';

const TITLE_CAT_ART = new URL('../play/assets/CC1A7C32-0620-4DB2-BCD2-A9457A83C259.jpeg', import.meta.url).href;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

export function createCutsceneController({ host, onEnterWorld } = {}) {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let overlay = null;
  let animation = null;
  let listeners = [];
  let observer = null;
  let resizeFrame = 0;
  let activeKind = null;
  let duration = 0;
  let staticMode = false;

  const listen = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    listeners.push(() => target.removeEventListener(type, fn, opts));
  };

  function stopAnimation() {
    if (animation) {
      animation.onfinish = null;
      animation.cancel();
      animation = null;
    }
  }

  function clearOverlay() {
    stopAnimation();
    cancelAnimationFrame(resizeFrame);
    resizeFrame = 0;
    observer?.disconnect();
    observer = null;
    for (const off of listeners) off();
    listeners = [];
    overlay?.remove();
    overlay = null;
    activeKind = null;
  }

  function markTrainSeen() {
    for (const id of TRAIN_SCENE_IDS) {
      storyStore.markSeen(id);
    }
  }

  function skipToWorld({ markSeen = true } = {}) {
    if (markSeen) markTrainSeen();
    clearOverlay();
    onEnterWorld?.({ skipped: true });
  }

  function playCrawl({
    kind,
    label,
    artUrl,
    artAlt,
    paragraphs,
    timing,
    secondaryText,
    onSecondary,
    onEnded,
  }) {
    clearOverlay();
    activeKind = kind;
    staticMode = Boolean(reduced?.matches) || typeof Element.prototype.animate !== 'function';

    overlay = document.createElement('section');
    overlay.className = `ag-cutscene ag-cutscene--${kind}${staticMode ? ' is-static' : ''}`;
    overlay.dataset.cutscene = kind;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', label);

    const img = document.createElement('img');
    img.className = 'ag-cutscene__art';
    img.src = artUrl;
    img.alt = artAlt;
    img.decoding = 'async';
    img.draggable = false;

    const scrim = document.createElement('div');
    scrim.className = 'ag-cutscene__scrim';
    scrim.setAttribute('aria-hidden', 'true');

    const viewport = document.createElement('div');
    viewport.className = 'ag-cutscene__viewport';
    if (staticMode) viewport.tabIndex = 0;

    const copy = document.createElement('div');
    copy.className = 'ag-cutscene__copy';
    for (const text of paragraphs) {
      const p = document.createElement('p');
      p.textContent = text;
      copy.append(p);
    }
    viewport.append(copy);

    const footer = document.createElement('div');
    footer.className = 'ag-cutscene__footer';

    const skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'ag-cutscene__skip';
    skipBtn.dataset.agSkipWorld = '';
    skipBtn.textContent = '略過並前往山海';
    footer.append(skipBtn);

    let secondaryBtn = null;
    if (secondaryText && onSecondary) {
      secondaryBtn = document.createElement('button');
      secondaryBtn.type = 'button';
      secondaryBtn.className = 'ag-cutscene__secondary';
      secondaryBtn.textContent = secondaryText;
      footer.append(secondaryBtn);
    }

    overlay.append(img, scrim, viewport, footer);
    (host || document.body).append(overlay);

    try {
      initializeGameMusic();
    } catch {}

    const progress = () => (animation && duration ? clamp(Number(animation.currentTime || 0) / duration, 0, 1) : 0);

    function layoutCrawl() {
      resizeFrame = 0;
      if (!overlay || staticMode) return;
      const frac = progress();
      stopAnimation();
      const from = Math.round(viewport.clientHeight * 0.62);
      const to = -copy.offsetHeight - (timing.edgeGapPx ?? 24);
      duration = clamp(((from - to) / (timing.pixelsPerSecond || 44)) * 1000, timing.minDurationMs || 18000, timing.maxDurationMs || 45000);
      animation = copy.animate(
        [{ transform: `translateY(${from}px)` }, { transform: `translateY(${to}px)` }],
        { duration, easing: 'linear', fill: 'both' },
      );
      animation.currentTime = frac * duration;
      animation.onfinish = () => {
        if (activeKind === kind) onEnded?.();
      };
      if (document.hidden) animation.pause();
    }

    function scheduleLayout() {
      if (!resizeFrame && overlay && !staticMode) {
        resizeFrame = requestAnimationFrame(layoutCrawl);
      }
    }

    listen(skipBtn, 'click', e => {
      e.preventDefault();
      e.stopPropagation();
      skipToWorld({ markSeen: true });
    });

    if (secondaryBtn) {
      listen(secondaryBtn, 'click', e => {
        e.preventDefault();
        e.stopPropagation();
        onSecondary();
      });
    }

    listen(overlay, 'keydown', e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        skipToWorld({ markSeen: true });
      }
    });

    listen(window, 'resize', scheduleLayout);
    listen(document, 'visibilitychange', () => {
      if (!animation) return;
      if (document.hidden) animation.pause();
      else animation.play();
    });

    if (typeof ResizeObserver === 'function') {
      observer = new ResizeObserver(scheduleLayout);
      observer.observe(viewport);
      observer.observe(copy);
    }

    if (!staticMode) scheduleLayout();
    skipBtn.focus({ preventScroll: true });
  }

  function startTrain({ replay = false } = {}) {
    const paragraphs = TRAIN_SCENE_IDS.map(id => STORY_SCENES[id]?.text || '').filter(Boolean);
    playCrawl({
      kind: 'train',
      label: TRAIN_UI.label,
      artUrl: TRAIN_ART.url,
      artAlt: TRAIN_UI.imageAlt,
      paragraphs,
      timing: TRAIN_TIMING,
      onEnded: () => {
        if (!replay) markTrainSeen();
        clearOverlay();
        onEnterWorld?.({ skipped: false, replay });
      },
    });
  }

  function startPrologue({ chainTrain = true, replay = false } = {}) {
    playCrawl({
      kind: 'prologue',
      label: '故事序章',
      artUrl: TITLE_CAT_ART,
      artAlt: '小貓仰望群星與古老經卷的溫潤繪本插畫',
      paragraphs: PROLOGUE_PARAGRAPHS,
      timing: PROLOGUE_TIMING,
      secondaryText: chainTrain ? '前往電車過場 →' : null,
      onSecondary: chainTrain ? () => startTrain({ replay }) : null,
      onEnded: () => {
        if (chainTrain) startTrain({ replay });
        else {
          clearOverlay();
          onEnterWorld?.({ skipped: false, replay });
        }
      },
    });
  }

  return Object.freeze({
    startPrologue,
    startTrain,
    cancel: clearOverlay,
    get isPlaying() {
      return Boolean(overlay);
    },
    get activeKind() {
      return activeKind;
    },
  });
}
