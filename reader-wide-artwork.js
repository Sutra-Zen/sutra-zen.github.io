/* Approved wide artwork is the only reader illustration. Original keys are
 * retained privately for lookup; the geometry image is an empty SVG, never an
 * original illustration request or a visual fallback. */
(() => {
  'use strict';
  const originals = new WeakMap();
  const controllers = new WeakMap();
  const copies = {
    'zh-Hant': ['圖片載入中…', '圖片暫時無法載入。', '重試'],
    'zh-Hans': ['图片加载中…', '图片暂时无法加载。', '重试'],
    en: ['Loading illustration…', 'The illustration could not be loaded.', 'Retry'],
    ja: ['イラストを読み込み中…', 'イラストを読み込めませんでした。', '再試行'],
  };
  let geometryRevision = 0;

  function installStyle(doc) {
    if (doc.getElementById('reader-wide-artwork-style')) return;
    const style = doc.createElement('style');
    style.id = 'reader-wide-artwork-style';
    style.textContent = `
      #art[data-reader-geometry-only] { opacity:0!important; background:transparent!important; }
      .reader-wide-status { pointer-events:auto; position:absolute; z-index:30; left:50%; top:50%; transform:translate(-50%,-50%); max-width:min(80%,28rem); padding:.75rem 1rem; border-radius:1rem; color:#f7efd9; background:rgb(10 19 24 / 90%); font:inherit; font-size:clamp(12px,2.4vw,18px); line-height:1.5; text-align:center; }
      .reader-wide-status[hidden], .reader-wide-status button[hidden] { display:none!important; }
      .reader-wide-status button { display:block; margin:.6rem auto 0; min-height:44px; padding:.35rem 1rem; border:1px solid #bcab7f; border-radius:2rem; color:inherit; background:#18272e; font:inherit; cursor:pointer; touch-action:manipulation; }
    `;
    doc.head.append(style);
  }

  function useGeometry(art, originalKey, dimensions) {
    if (!art) return false;
    const shape = Array.isArray(dimensions) ? dimensions : [Number(dimensions) || 16 / 9, 1];
    const width = Number(shape[0]), height = Number(shape[1]);
    if (!(width > 0 && height > 0 && Number.isFinite(width) && Number.isFinite(height))) {
      throw new TypeError('The original artwork geometry must have a positive width and height.');
    }
    installStyle(art.ownerDocument);
    const prior = originals.get(art);
    const key = String(originalKey || '');
    if (prior?.key === key && prior.width === width && prior.height === height) return false;
    originals.set(art, { key, width, height });
    art.dataset.readerGeometryOnly = 'true';
    // Large integer dimensions retain ratios such as 1376/768 without rounding
    // small unit SVG sizes to an unrelated naturalWidth/naturalHeight ratio.
    const scale = Math.min(width, height) < 100 ? 10000 : 1;
    const w = width * scale, h = height * scale;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-geometry-revision="${++geometryRevision}"></svg>`;
    art.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    return true;
  }

  // Explicit non-story resource card, not a failed-story-artwork fallback.
  // Currently used only by Four Truths' native three-video resource scene.
  function useResourceIllustration(art, source, dimensions) {
    const [width, height] = dimensions;
    const key = String(source || '');
    const prior = originals.get(art);
    originals.set(art, { key, width, height });
    delete art.dataset.readerGeometryOnly;
    if (art.getAttribute('src') !== key || prior?.key !== key) art.src = key;
  }

  function originalSource(art) {
    return originals.get(art)?.key || '';
  }

  function controller(wide, options) {
    const doc = wide.ownerDocument;
    const view = doc.defaultView;
    installStyle(doc);
    const scene = options.scene || wide.parentElement;
    const box = doc.createElement('div');
    box.className = 'reader-wide-status';
    box.hidden = true;
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    const message = doc.createElement('span');
    const retry = doc.createElement('button');
    retry.type = 'button';
    retry.hidden = true;
    box.append(message, retry);
    scene.append(box);
    let source = '', revision = 0, state = 'empty', suspended = false;
    let config = options;

    function words() {
      const lang = config.lang || doc.documentElement.lang;
      return copies[lang] || copies[/^ja/.test(lang) ? 'ja' : /^en/.test(lang) ? 'en' : /Hans|CN/i.test(lang) ? 'zh-Hans' : 'zh-Hant'];
    }
    function setState(next) {
      state = next;
      scene.dataset.readerWideState = next;
      wide.dataset.readerWideState = next;
      const text = words();
      message.textContent = next === 'error' ? text[1] : text[0];
      retry.textContent = text[2];
      retry.hidden = next !== 'error';
      box.hidden = !source || suspended || !['pending', 'error'].includes(next);
      if (next === 'ready' && !suspended) wide.style.removeProperty('visibility');
      else wide.style.setProperty('visibility', 'hidden', 'important');
    }
    async function decoded() {
      const ticket = revision, expected = source;
      if (!expected || suspended || doc.hidden || wide.getAttribute('src') !== expected ||
          !wide.complete || !wide.naturalWidth || !wide.naturalHeight) return;
      try { await wide.decode(); }
      catch {
        if (ticket === revision && expected === source && !suspended) setState('error');
        return;
      }
      if (ticket !== revision || expected !== source || suspended || doc.hidden ||
          wide.getAttribute('src') !== expected || !wide.naturalWidth) return;
      setState('ready');
    }
    function expect(nextSource, nextOptions) {
      config = nextOptions;
      const next = String(nextSource || '');
      if (next !== source) {
        source = next;
        revision++;
        setState(next ? 'pending' : 'empty');
      } else if (state === 'ready' && !suspended) {
        // A new cue on the same decoded scene must not flash the loading card.
        setState('ready');
      } else if (!source) setState('empty');
      // The book sets its source immediately after this explicit call.
      queueMicrotask(decoded);
    }
    retry.addEventListener('click', () => {
      if (!source || suspended) return;
      revision++;
      setState('pending');
      wide.removeAttribute('src');
      config.retry?.();
      queueMicrotask(decoded);
    });
    wide.addEventListener('load', decoded);
    wide.addEventListener('error', () => {
      if (source && wide.getAttribute('src') === source && wide.complete && !wide.naturalWidth && !suspended) setState('error');
    });
    view.addEventListener('pagehide', () => { suspended = true; revision++; setState(state); });
    view.addEventListener('pageshow', () => { suspended = false; if (source) { setState(state === 'error' ? 'error' : 'pending'); decoded(); } });
    doc.addEventListener('visibilitychange', () => {
      if (doc.hidden) { revision++; wide.style.setProperty('visibility', 'hidden', 'important'); box.hidden = true; }
      else if (!suspended && source) { setState(state === 'error' ? 'error' : 'pending'); decoded(); }
    });
    return { expect };
  }

  function expect(wide, source, options = {}) {
    if (!wide) return;
    let state = controllers.get(wide);
    if (!state) { state = controller(wide, options); controllers.set(wide, state); }
    state.expect(source, options);
  }

  window.SutraZenWideArtwork = Object.freeze({ useGeometry, useResourceIllustration, originalSource, expect });
})();
