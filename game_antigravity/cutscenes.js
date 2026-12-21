// Prologue (阿含歷史跑馬燈) and Train Opening (電車跑馬燈) cutscenes with
// high-contrast vertical dark gradient scrim. Reuses canonical original text & artwork.
import { PROLOGUE_PARAGRAPHS, PROLOGUE_TIMING } from '../play/prologue/data.js?v=joy-walk-game-1';
import { TRAIN_ART, TRAIN_SCENE_IDS, TRAIN_TIMING, TRAIN_UI } from '../play/opening/data.js?v=joy-walk-game-1';
import { STORY_SCENES } from '../play/story/data.js?v=webp-sutra-20261216-1';
import { storyStore } from '../play/story/store.js?v=joy-walk-game-1';
import { initializeGameMusic } from '../play/audio/music.js?v=seamless-65bpm-phone-20261220-1';
import { PROLOGUE_EVENTS } from '../play/story/handoff.js?v=webp-sutra-20261216-1';
import { t, onLocaleChange } from './i18n.js?v=webp-sutra-20261216-1';
import { getStoryText } from './story-i18n.js?v=webp-sutra-20261216-1';

const TITLE_CAT_ART_FALLBACK = new URL('../play/assets/CC1A7C32-0620-4DB2-BCD2-A9457A83C259.jpeg', import.meta.url).href;
const TITLE_CAT_ART = new URL('./assets/cutscene-prologue.webp', import.meta.url).href;
const TITLE_CAT_ART_PORTRAIT = new URL('./assets/cutscene-prologue-portrait.webp', import.meta.url).href;
const TRAIN_CUTSCENE_ART = new URL('./assets/cutscene-train.webp', import.meta.url).href;
const TRAIN_CUTSCENE_ART_PORTRAIT = new URL('./assets/cutscene-train-portrait.webp', import.meta.url).href;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

export function createCutsceneController({ host, onEnterWorld } = {}) {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const preferPortrait = window.innerHeight > window.innerWidth;
  for (const warmUrl of (preferPortrait
    ? [TITLE_CAT_ART_PORTRAIT, TRAIN_CUTSCENE_ART_PORTRAIT]
    : [TITLE_CAT_ART, TRAIN_CUTSCENE_ART])) {
    if (!warmUrl) continue;
    const warmImg = new Image();
    warmImg.decoding = 'async';
    warmImg.src = warmUrl;
  }
  let overlay = null;
  let animation = null;
  let listeners = [];
  let observer = null;
  let resizeFrame = 0;
  let decodeTimer = 0;
  let decodeToken = 0;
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
    decodeToken += 1;
    clearTimeout(decodeTimer);
    decodeTimer = 0;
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
    try {
      window.SutraZenGameMusic?.syncScene?.();
    } catch {}
  }

  function markTrainSeen() {
    for (const id of TRAIN_SCENE_IDS) {
      storyStore.markSeen(id);
    }
  }

  function playCrawl({
    kind,
    label,
    artUrl,
    portraitArtUrl = null,
    fallbackArtUrl = null,
    artAlt,
    paragraphs,
    paragraphIds = [],
    timing,
    primaryText,
    primaryAttr = 'data-ag-cutscene-primary',
    onPrimary,
    secondaryText = null,
    secondaryAttr = 'data-ag-cutscene-secondary',
    onSecondary = null,
    onArtReady = null,
    onEnded,
  }) {
    clearOverlay();
    activeKind = kind;
    staticMode = Boolean(reduced?.matches) || typeof Element.prototype.animate !== 'function';
    const myToken = ++decodeToken;

    overlay = document.createElement('section');
    overlay.className = `ag-cutscene ag-cutscene--${kind}${staticMode ? ' is-static' : ''}`;
    overlay.dataset.cutscene = kind;
    // Canonical markers read by play/audio/music.js so opening crawls play story-65bpm.mp3 (book music)
    if (kind === 'prologue') overlay.setAttribute('data-prologue', '');
    if (kind === 'train') overlay.setAttribute('data-train-opening', '');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', t(label));

    // Plain <img> (no <picture>/<source> race) using portrait-cropped 780x1688 WebP on
    // portrait viewports with synchronous decode before launching WAAPI crawl animation,
    // matching play/ending/ending.js so iOS Safari always paints the art on frame 1.
    const desiredArtSrc = () => (portraitArtUrl && window.innerHeight > window.innerWidth ? portraitArtUrl : artUrl);
    const img = document.createElement('img');
    img.className = 'ag-cutscene__art';
    img.alt = t(artAlt);
    img.loading = 'eager';
    img.decoding = 'async'; // A/B: sync decode + src-before-append left iOS portrait art unpainted (black) through PR #218
    if ('fetchPriority' in img) img.fetchPriority = 'high';
    img.draggable = false;
    // iOS portrait: decoded <img> layer stays unpainted (debug complete/natural OK,
    // screen black). Present the art via a viewport-sized canvas instead; the img
    // remains the loader/debug source and is visually hidden once canvas paints.
    const artCanvas = document.createElement('canvas');
    artCanvas.className = 'ag-cutscene__art ag-cutscene__art-canvas';
    artCanvas.setAttribute('aria-hidden', 'true');
    let canvasPainted = false;
    let scrimEl = null;
    let drawCount = 0;
    let drawSample = 'none';
    let decodeState = 'pending';
    const paintArtCanvas = (source = img) => {
      const sw = source.naturalWidth || source.width;
      const sh = source.naturalHeight || source.height;
      if (!sw || !overlay) return false;
      const w = overlay.clientWidth || window.innerWidth;
      const h = overlay.clientHeight || window.innerHeight;
      const portraitPhone = h > w && w <= 760;
      const dpr = portraitPhone ? 1 : Math.min(2, window.devicePixelRatio || 1);
      const cw = Math.round(w * dpr);
      const ch = Math.round(h * dpr);
      // Setting width/height clears the canvas; only resize when changed.
      if (artCanvas.width !== cw) artCanvas.width = cw;
      if (artCanvas.height !== ch) artCanvas.height = ch;
      const ctx = artCanvas.getContext('2d');
      if (!ctx) return false;
      const scale = Math.max(cw / sw, ch / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      const portrait = h > w;
      const dx = (cw - dw) * (portrait ? 0.5 : 0.46);
      const dy = (ch - dh) * (portrait ? 0.42 : 0.5);
      ctx.drawImage(source, dx, dy, dw, dh);
      // fix6: bake the scrim gradient into the canvas and drop the separate
      // scrim/img layers on portrait phones. Debug proved canvas pixels are
      // correct (sample=real art colour) yet the screen stayed black with
      // img+canvas+scrim+marquee stacked; a single art layer is the test.
      const grad = ctx.createLinearGradient(0, 0, 0, ch);
      grad.addColorStop(0, 'rgba(6,12,18,0.56)');
      grad.addColorStop(0.26, 'rgba(9,17,25,0.24)');
      grad.addColorStop(0.64, 'rgba(9,17,25,0.38)');
      grad.addColorStop(1, 'rgba(5,10,15,0.80)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);
      drawCount += 1;
      canvasPainted = true;
      try {
        const px = ctx.getImageData(Math.floor(cw / 2), Math.floor(ch / 3), 1, 1).data;
        drawSample = `${px[0]},${px[1]},${px[2]},${px[3]}`;
      } catch { drawSample = 'err'; }
      // fix6: once painted, remove img+scrim from the layer tree on portrait
      // phones (decode already settled, so hiding cannot stall the gate).
      if (portraitPhone) { img.style.display = 'none'; scrimEl?.remove(); }
      return true;
    };
    // Draw only after decode settles (load alone can precede decode on iOS,
    // and drawImage of an undecoded img paints transparent). Race decode
    // against a timeout so a hung decode() cannot block paint or the gate.
    const schedulePaint = () => {
      if (myToken !== decodeToken || !overlay) return;
      const attempt = async () => {
        if (myToken !== decodeToken || !overlay || !img.naturalWidth) return;
        let source = img;
        try {
          if (typeof createImageBitmap === 'function') source = await createImageBitmap(img);
        } catch { source = img; }
        if (myToken !== decodeToken || !overlay) return;
        paintArtCanvas(source);
        requestAnimationFrame(() => { if (myToken === decodeToken && overlay) paintArtCanvas(source); });
        setTimeout(() => { if (myToken === decodeToken && overlay) paintArtCanvas(source); }, 350);
      };
      if (typeof img.decode === 'function') {
        decodeState = 'decoding';
        Promise.race([
          img.decode().then(() => { decodeState = 'decoded'; }),
          new Promise(r => setTimeout(() => { if (decodeState === 'decoding') decodeState = 'decode-timeout'; r(); }, 900)),
        ]).then(attempt, attempt);
      } else {
        decodeState = 'no-decode-api';
        attempt();
      }
    };

    const fallbackQueue = [];
    const primarySrc = desiredArtSrc();
    if (primarySrc !== artUrl && artUrl) fallbackQueue.push(artUrl);
    if (fallbackArtUrl && fallbackArtUrl !== primarySrc && fallbackArtUrl !== artUrl) fallbackQueue.push(fallbackArtUrl);
    let fallbackIndex = 0;

    let artGateReleased = false;
    const releaseArtGate = () => {
      if (artGateReleased || myToken !== decodeToken || !overlay) return;
      artGateReleased = true;
      clearTimeout(decodeTimer);
      decodeTimer = 0;
      try {
        onArtReady?.();
      } catch {}
      if (!staticMode) {
        requestAnimationFrame(() => {
          if (myToken === decodeToken && overlay) scheduleLayout();
        });
      }
    };

    const verifyAndRelease = () => {
      if (artGateReleased || myToken !== decodeToken || !overlay) return;
      if (typeof img.decode === 'function') {
        // Race decode() against a timeout: on device gate stayed false with
        // a complete img, i.e. decode() never settled. The crawl must start.
        Promise.race([
          img.decode(),
          new Promise((_, reject) => setTimeout(() => reject(new Error('decode-timeout')), 1000)),
        ]).then(releaseArtGate, err => {
          if (err?.message !== 'decode-timeout' && fallbackIndex < fallbackQueue.length) { img.src = fallbackQueue[fallbackIndex++]; return; }
          releaseArtGate();
        });
      } else {
        releaseArtGate();
      }
    };

    listen(img, 'load', () => { schedulePaint(); verifyAndRelease(); });
    listen(img, 'error', () => {
      if (myToken !== decodeToken || !overlay) return;
      if (fallbackIndex < fallbackQueue.length) {
        img.src = fallbackQueue[fallbackIndex++];
        return;
      }
      releaseArtGate();
    });
    // src assigned after overlay is appended (see below) so iOS paints on first frame.

    const scrim = document.createElement('div');
    scrimEl = scrim;
    scrim.className = 'ag-cutscene__scrim';
    scrim.setAttribute('aria-hidden', 'true');

    const viewport = document.createElement('div');
    viewport.className = 'ag-cutscene__viewport';
    if (staticMode) viewport.tabIndex = 0;

    const fillBalancedLines = (el, text) => {
      const value = String(text ?? '');
      if (!value.includes('\n')) {
        el.textContent = value;
        return;
      }
      const frag = document.createDocumentFragment();
      value.split('\n').forEach((line, idx) => {
        if (idx > 0) frag.append(document.createTextNode('\n'));
        const span = document.createElement('span');
        span.className = 'ag-cutscene__line';
        span.textContent = line;
        frag.append(span);
      });
      el.replaceChildren(frag);
    };

    const copy = document.createElement('div');
    copy.className = 'ag-cutscene__copy';
    for (const [index, text] of paragraphs.entries()) {
      const p = document.createElement('p');
      if (paragraphIds[index]) p.dataset.storyEvent = paragraphIds[index];
      fillBalancedLines(p, paragraphIds[index] ? getStoryText(paragraphIds[index], text) : text);
      copy.append(p);
    }
    viewport.append(copy);

    const footer = document.createElement('div');
    footer.className = 'ag-cutscene__footer';

    const primaryBtn = document.createElement('button');
    primaryBtn.type = 'button';
    primaryBtn.className = 'ag-cutscene__skip';
    primaryBtn.setAttribute(primaryAttr, '');
    primaryBtn.textContent = t(primaryText);
    footer.append(primaryBtn);

    let secondaryBtn = null;
    if (secondaryText && onSecondary) {
      secondaryBtn = document.createElement('button');
      secondaryBtn.type = 'button';
      secondaryBtn.className = 'ag-cutscene__secondary';
      secondaryBtn.setAttribute(secondaryAttr, '');
      secondaryBtn.textContent = t(secondaryText);
      footer.append(secondaryBtn);
    }

    overlay.append(img, artCanvas, scrim, viewport, footer);
    (host || document.body).append(overlay);
    img.src = primarySrc;
    if (new URLSearchParams(location.search).has('debug')) {
      const dbg=document.createElement('div');dbg.className='ag-debug-panel';dbg.textContent='cutscene loading '+primarySrc.split('/').pop();overlay.append(dbg);
      const upd=()=>{const cs=getComputedStyle(img),cc=getComputedStyle(artCanvas),r=img.getBoundingClientRect();const el=document.elementFromPoint(innerWidth/2,innerHeight/3);const chain=document.elementsFromPoint(innerWidth/2,innerHeight/3).map(e=>e.className||e.tagName).join('>');dbg.textContent=`cutscene complete=${img.complete} natural=${img.naturalWidth}x${img.naturalHeight} current=${(img.currentSrc||'').split('/').pop()} gate=${artGateReleased} canvas=${canvasPainted} ${artCanvas.width}x${artCanvas.height} draws=${drawCount} sample=${drawSample} decode=${decodeState} img op=${cs.opacity} vis=${cs.visibility} disp=${cs.display} z=${cs.zIndex} rect=${Math.round(r.width)}x${Math.round(r.height)}@${Math.round(r.left)},${Math.round(r.top)} tf=${cs.transform} clip=${cs.clipPath} filter=${cs.filter} canvasVis=${cc.visibility} canvasZ=${cc.zIndex} atPoint=${el?el.className||el.tagName:'null'} chain=${chain}`;};
      img.addEventListener('load',upd);img.addEventListener('error',upd);setInterval(upd,1000);
    }

    try {
      const music = initializeGameMusic();
      music?.syncScene?.();
    } catch {}

    listen(overlay, 'pointerdown', () => {
      try {
        window.SutraZenGameMusic?.startFromGesture?.();
      } catch {}
    }, { once: true });

    const progress = () => (animation && duration ? clamp(Number(animation.currentTime || 0) / duration, 0, 1) : 0);

    function layoutCrawl() {
      resizeFrame = 0;
      if (!overlay || staticMode || !artGateReleased) return;
      const vh = viewport.clientHeight;
      const ch = copy.offsetHeight;
      if (vh < 40 || ch < 10) {
        scheduleLayout();
        return;
      }
      const frac = progress();
      stopAnimation();
      const isPortrait = window.innerHeight > window.innerWidth;
      // Start opening lines immediately inside the visible frame on mobile portrait
      // instead of waiting in the lower dark fold.
      const from = Math.round(vh * (isPortrait ? 0.30 : 0.48));
      const to = -ch - (timing.edgeGapPx ?? 24);
      duration = clamp(((from - to) / (timing.pixelsPerSecond || 44)) * 1000, timing.minDurationMs || 18000, timing.maxDurationMs || 45000);
      copy.style.transform = `translateY(${from}px)`;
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
      if (!resizeFrame && overlay && !staticMode && artGateReleased) {
        resizeFrame = requestAnimationFrame(layoutCrawl);
      }
    }

    // Position opening lines cleanly even during the brief decode gate
    if (!staticMode) {
      const isPortrait = window.innerHeight > window.innerWidth;
      const initialVh = viewport.clientHeight || window.innerHeight || 720;
      copy.style.transform = `translateY(${Math.round(initialVh * (isPortrait ? 0.30 : 0.48))}px)`;
    }

    document.fonts?.ready?.then(() => { if (overlay && !staticMode && artGateReleased) scheduleLayout(); }).catch(() => {});

    listeners.push(onLocaleChange(() => {
      if (!overlay) return;
      const scrollRange = viewport.scrollHeight - viewport.clientHeight;
      const scrollFraction = scrollRange > 0 ? viewport.scrollTop / scrollRange : 0;
      overlay.setAttribute('aria-label', t(label));
      img.alt = t(artAlt);
      primaryBtn.textContent = t(primaryText);
      if (secondaryBtn) secondaryBtn.textContent = t(secondaryText);
      [...copy.children].forEach((paragraph, index) => {
        fillBalancedLines(paragraph, paragraphIds[index] ? getStoryText(paragraphIds[index], paragraphs[index]) : paragraphs[index]);
      });
      // Remeasure at the current animation fraction; locale changes never
      // restart the crawl, mark the train seen or invoke a story action.
      if (staticMode) viewport.scrollTop = scrollFraction * Math.max(0, viewport.scrollHeight - viewport.clientHeight);
      else layoutCrawl();
    }));

    listen(primaryBtn, 'click', e => {
      e.preventDefault();
      e.stopPropagation();
      onPrimary?.();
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
        onPrimary?.();
      }
    });

    listen(window, 'resize', () => {
      const nextSrc = desiredArtSrc();
      if (nextSrc && img.getAttribute('src') !== nextSrc && fallbackIndex === 0) {
        img.src = nextSrc;
      }
      if (canvasPainted) schedulePaint();
      scheduleLayout();
    });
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

    // Always arm the safety timer, even when the img is already complete:
    // a hung decode() previously left gate=false forever with no fallback.
    decodeTimer = window.setTimeout(releaseArtGate, 1500);
    if (img.complete && img.naturalWidth > 0) {
      schedulePaint();
      verifyAndRelease();
    }
    primaryBtn.focus({ preventScroll: true });
  }

  function startTrain({ replay = false, onComplete, onArtReady } = {}) {
    const paragraphs = TRAIN_SCENE_IDS.map(id => STORY_SCENES[id]?.text || '').filter(Boolean);
    const finish = skipped => {
      if (!replay) markTrainSeen();
      clearOverlay();
      if (onComplete) onComplete({ skipped, replay });
      else onEnterWorld?.({ skipped, replay });
    };
    playCrawl({
      kind: 'train',
      label: TRAIN_UI.label,
      artUrl: TRAIN_CUTSCENE_ART,
      portraitArtUrl: TRAIN_CUTSCENE_ART_PORTRAIT,
      fallbackArtUrl: TRAIN_ART.url,
      artAlt: TRAIN_UI.imageAlt,
      paragraphs,
      paragraphIds: TRAIN_SCENE_IDS,
      timing: TRAIN_TIMING,
      primaryText: '略過並前往地圖',
      primaryAttr: 'data-ag-skip-world',
      onPrimary: () => finish(true),
      onArtReady,
      onEnded: () => finish(false),
    });
  }

  function startPrologue({ onComplete, onArtReady, chainTrain = false, replay = false, primaryText = chainTrain ? '前往電車過場 →' : '進入標題頁' } = {}) {
    const finishToNext = () => {
      clearOverlay();
      if (chainTrain) {
        startTrain({ replay, onComplete, onArtReady });
      } else {
        onComplete?.({ skipped: false, replay });
      }
    };
    const skipStraightToMap = () => {
      if (!replay) markTrainSeen();
      clearOverlay();
      onEnterWorld?.({ skipped: true, replay });
    };

    const secondaryText = primaryText === '略過並前往地圖' ? null : '略過並前往地圖';

    playCrawl({
      kind: 'prologue',
      label: '阿含歷史序章',
      artUrl: TITLE_CAT_ART,
      portraitArtUrl: TITLE_CAT_ART_PORTRAIT,
      fallbackArtUrl: TITLE_CAT_ART_FALLBACK,
      artAlt: '小貓仰望群星與古老經卷的溫潤繪本插畫',
      paragraphs: PROLOGUE_PARAGRAPHS,
      paragraphIds: PROLOGUE_EVENTS.map(event => event.id),
      timing: PROLOGUE_TIMING,
      primaryText,
      primaryAttr: 'data-ag-enter-title',
      onPrimary: finishToNext,
      ...(secondaryText
        ? {
            secondaryText,
            secondaryAttr: 'data-ag-skip-world',
            onSecondary: skipStraightToMap,
          }
        : {}),
      onArtReady,
      onEnded: finishToNext,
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
