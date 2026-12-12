// Shared framing only: book renderers retain every cue, quote and image overlay.
(() => {
  const page = document.querySelector('.page');
  const scene = page?.querySelector('.scene');
  const caption = document.querySelector('#caption');
  const scripture = page?.querySelector('.scripture');
  const frame = document.querySelector('#art-frame');
  const art = document.querySelector('#art');
  if (!page || !scene || !caption || !scripture || !frame || !art) return;
  const legacyPlain = document.currentScript?.dataset.mode === 'plain-scenes';
  const landscape = matchMedia('(orientation:landscape)');
  // All normal source illustrations fit this ratio (maximum is1681/935).
  // The unusually wide related-video document still fits its complete width.
  const referenceRatio = 1.8;
  const defaultRatio = Number(document.currentScript?.dataset.artRatio) || referenceRatio;
  const verseBody = scripture.querySelector('.verse-body');
  const verse = scripture.querySelector('#verse');
  const top = document.querySelector('.top');
  const position = document.querySelector('.position');
  const links = document.querySelector('.reading-links');
  const openVerse = document.querySelector('#open-verse');
  const previous = document.querySelector('#previous'), next = document.querySelector('#next');
  function subtitleAction(hidden) {
    let language = document.documentElement.lang || 'zh-Hant';
    try { language = new URLSearchParams(location.search).get('lang') || language; } catch {}
    const value = String(language).toLowerCase();
    const locale = value === 'en' || value.startsWith('en-') ? 'en' : value === 'ja' || value.startsWith('ja-') || value === 'jp' ? 'ja' : ['zh-hans', 'zh-cn', 'zh-sg', 'hans'].includes(value) ? 'zh-Hans' : 'zh-Hant';
    const labels = { 'zh-Hant': ['關閉字幕', '打開字幕'], 'zh-Hans': ['关闭字幕', '打开字幕'], en: ['Hide Captions', 'Show Captions'], ja: ['字幕を隠す', '字幕を表示'] };
    return labels[locale][hidden ? 1 : 0];
  }
  const subtitleButton = document.createElement('button');
  subtitleButton.id = 'toggle-subtitles';subtitleButton.type = 'button';
  subtitleButton.textContent = subtitleAction(false);subtitleButton.hidden = true;
  if (!scripture.id) scripture.id = 'reader-scripture';
  subtitleButton.setAttribute('aria-controls', 'caption ' + scripture.id);
  subtitleButton.setAttribute('aria-expanded', 'true');
  document.querySelector('.controls').append(subtitleButton);
  // This viewing choice lasts within the open reader, without changing saves.
  let subtitlesClosed = false;
  subtitleButton.addEventListener('click', () => {
    subtitlesClosed = !subtitlesClosed;
    scheduleViewport();
  });
  const outside = document.querySelector('#outside-labels');
  const summary = document.querySelector('#summary-text');
  const summaryParent = summary?.parentElement;
  const summaryNext = summary?.nextSibling;
  const summaryBand = summary ? document.createElement('div') : null;
  if (summaryBand) {
    summaryBand.id = 'reader-summary-caption';summaryBand.className = 'story band';
    summaryBand.hidden = true;summaryBand.tabIndex = 0;
    summaryBand.setAttribute('role', 'region');
    summaryBand.setAttribute('aria-label', '本頁總結，可捲動閱讀');
    scene.prepend(summaryBand);
  }
  const artSummary = document.querySelector('#art-summary');
  const artSummaryParent = artSummary?.parentElement, artSummaryNext = artSummary?.nextSibling;
  const focusAttrs = ['tabindex', 'role', 'aria-label'];
  const originalFocus = element => Object.fromEntries(focusAttrs.map(name => [name, element.getAttribute(name)]));
  const captionFocus = originalFocus(caption), sceneFocus = originalFocus(scene);
  const restoreFocus = (element, attributes) => {
    for (const [name, value] of Object.entries(attributes))
      if (value === null) { if (element.hasAttribute(name)) element.removeAttribute(name); }
      else if (element.getAttribute(name) !== value) element.setAttribute(name, value);
  };
  // A book may localize these labels after creation. Do not overwrite that
  // locale or recreate identical accessibility attributes on each layout pass.
  const focusRegion = (element, fallbackLabel) => {
    if (element.tabIndex !== 0) element.tabIndex = 0;
    if (element.getAttribute('role') !== 'region') element.setAttribute('role', 'region');
    if (!element.hasAttribute('aria-label')) element.setAttribute('aria-label', fallbackLabel);
  };
  if (outside && caption.querySelector('#narration')) caption.append(outside);
  document.body.classList.add('reader-unified-controls');
  let pending = false, lastText = '', lastPictureRatio = null;
  const toggle = (name, enabled) => {
    if (page.classList.contains(name) !== enabled) page.classList.toggle(name, enabled);
  };
  const set = (name, value) => {
    if (scene.style.getPropertyValue(name) !== value) scene.style.setProperty(name, value);
  };
  const setGlobal = (name, value) => {
    if (document.body.style.getPropertyValue(name) !== value) document.body.style.setProperty(name, value);
  };
  const shown = element => element && !element.hidden && element.getClientRects().length &&
    getComputedStyle(element).visibility !== 'hidden';
  function textInset(element, side, pictureLeft, pictureRight) {
    if (!shown(element)) return 14;
    const box = element.getBoundingClientRect();
    return Math.max(14, side === 'left' ? box.right - pictureLeft + 8 : pictureRight - box.left + 8);
  }
  function resetArtworkLabels() {
    const labels = [...frame.querySelectorAll('#art-label,#overlay-labels > span,#art-labels > span,#art-overlays > .art-overlay')];
    for (const label of labels) {
      label.style.removeProperty('--reader-label-shift-x');
      label.style.removeProperty('--reader-label-shift-y');
      delete label.dataset.readerLabelShift;
    }
    return labels;
  }
  function clearArtworkLabels(labels, illustrated) {
    if (!illustrated || !landscape.matches || !art.complete || !art.naturalWidth ||
      page.matches('.summary-scene,.end-scene')) return;
    if (location.pathname.includes('/right-effort/book/') && page.dataset.scene === 'S10') return;
    const image = art.getBoundingClientRect();
    const scale = Math.min(image.width / art.naturalWidth, image.height / art.naturalHeight);
    const width = art.naturalWidth * scale, height = art.naturalHeight * scale;
    const paintLeft = image.left + (image.width - width) / 2, paintTop = image.top + (image.height - height) / 2;
    const safe = {left:paintLeft + 6, right:paintLeft + width - 6,
      top:paintTop + 6, bottom:paintTop + height - 6};
    // Safari's browser chrome and an app's full-screen web view expose different
    // visible heights. Use the current viewport, without imposing a toolbar
    // allowance on either. Pinch zoom keeps the original layout coordinates.
    const viewport = window.visualViewport;
    if (viewport && Math.abs(viewport.scale - 1) < .01) {
      safe.left = Math.max(safe.left, viewport.offsetLeft + 6);
      safe.right = Math.min(safe.right, viewport.offsetLeft + viewport.width - 6);
      safe.top = Math.max(safe.top, viewport.offsetTop + 6);
      safe.bottom = Math.min(safe.bottom, viewport.offsetTop + viewport.height - 6);
    }
    const bands = [caption, summaryBand, scripture].filter(band => shown(band) &&
      band.getBoundingClientRect().height > 1).map(band => band.getBoundingClientRect());
    for (const band of [caption, summaryBand]) {
      if (shown(band) && band.getBoundingClientRect().height > 1)
        safe.top = Math.max(safe.top, band.getBoundingClientRect().bottom + 6);
    }
    if (shown(scripture) && scripture.getBoundingClientRect().height > 1)
      safe.bottom = Math.min(safe.bottom, scripture.getBoundingClientRect().top - 6);
    const controls = [...document.querySelectorAll('.top > a,.position,#previous,#next,.reading-links > a,#open-verse,#toggle-subtitles')]
      .filter(shown).map(element => element.getBoundingClientRect());
    const overlap = (a, b, gap = 0) => a.left < b.right + gap && a.right > b.left - gap &&
      a.top < b.bottom + gap && a.bottom > b.top - gap;
    const activePanels = [...frame.querySelectorAll('#panel-mask > .active,.picture-panel-focus > .active')]
      .filter(shown).map(panel => panel.getBoundingClientRect());
    const entries = labels.filter(label => shown(label) && label.textContent.trim()).map(label => {
      const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT), fragments = [];
      let node;
      while ((node = walker.nextNode())) {
        if (!node.textContent.trim() || !shown(node.parentElement)) continue;
        const range = document.createRange();range.selectNodeContents(node);
        fragments.push(...[...range.getClientRects()].filter(rect => rect.width && rect.height));
      }
      if (!fragments.length) return null;
      const css = getComputedStyle(label);
      const background = css.backgroundImage !== 'none' ||
        (css.backgroundColor !== 'transparent' && css.backgroundColor !== 'rgba(0, 0, 0, 0)');
      const boxes = background ? [label.getBoundingClientRect()] : fragments;
      const rect = {left:Math.min(...boxes.map(box => box.left)), right:Math.max(...boxes.map(box => box.right)),
        top:Math.min(...boxes.map(box => box.top)), bottom:Math.max(...boxes.map(box => box.bottom))};
      // A lower-row comic label must stay in its own panel when lifted above
      // scripture. Image-wide headings keep their original, full-image bounds.
      const panel = activePanels.find(box => (rect.left + rect.right) / 2 >= box.left &&
        (rect.left + rect.right) / 2 <= box.right && (rect.top + rect.bottom) / 2 >= box.top &&
        (rect.top + rect.bottom) / 2 <= box.bottom && rect.right - rect.left <= box.width - 12 &&
        rect.bottom - rect.top <= box.height - 12);
      const bounds = panel ? {left:Math.max(safe.left, panel.left + 6),
        right:Math.min(safe.right, panel.right - 6), top:Math.max(safe.top, panel.top + 6),
        bottom:Math.min(safe.bottom, panel.bottom - 6)} : safe;
      // A safety gap helps labels that need moving; it must not move a label
      // that is already visible beside its illustrated object.
      return {label, rect, bounds, affected:bands.some(band => overlap(rect, band)) ||
        controls.some(control => overlap(rect, control)), window:label.dataset.window};
    }).filter(Boolean);
    // Keep each window's labels in their original column and reading order.
    const windows = new Set(entries.filter(entry => entry.affected && entry.window !== undefined).map(entry => entry.window));
    for (const entry of entries) if (windows.has(entry.window)) entry.affected = true;
    for (const entry of entries) if (!entry.affected) entry.finalRect = entry.rect;
    const fixed = entries.filter(entry => !entry.affected).map(entry => entry.rect);
    const moving = entries.filter(entry => entry.affected);
    for (const entry of moving) entry.fromBottom = entry.window === undefined ? entry.rect.bottom > safe.bottom :
      entries.some(other => other.window === entry.window && other.rect.bottom > safe.bottom);
    moving.sort((a, b) => a.fromBottom - b.fromBottom ||
      (a.fromBottom ? b.rect.bottom - a.rect.bottom : a.rect.top - b.rect.top));
    for (const entry of moving) {
      const rect = entry.rect, bounds = entry.bounds, obstacles = [...controls, ...fixed];
      // Preserve the painted "airflow (wind)" wording below the S10 heading.
      if (location.pathname.includes('/mindfulness/book/') && entry.label.textContent.trim() === '觀身不淨')
        obstacles.push({left:paintLeft + width * .67, right:paintLeft + width * .79,
          top:paintTop + height * .18, bottom:paintTop + height * .26});
      const ys = [0, bounds.top - rect.top, bounds.bottom - rect.bottom];
      const xs = [0, bounds.left - rect.left, bounds.right - rect.right];
      for (const obstacle of obstacles) {
        ys.push(obstacle.top - rect.bottom - 6, obstacle.bottom - rect.top + 6);
        if (entry.window === undefined) xs.push(obstacle.left - rect.right - 6, obstacle.right - rect.left + 6);
      }
      const moved = (x, y) => ({left:rect.left + x, right:rect.right + x, top:rect.top + y, bottom:rect.bottom + y});
      const windowPeers = entry.window === undefined ? [] : entries.filter(other =>
        other !== entry && other.window === entry.window && other.finalRect);
      const fits = box => box.left >= bounds.left - .5 && box.right <= bounds.right + .5 &&
        box.top >= bounds.top - .5 && box.bottom <= bounds.bottom + .5 &&
        obstacles.every(obstacle => !overlap(box, obstacle, 4)) && windowPeers.every(other => {
          const order = rect.top + rect.bottom - other.rect.top - other.rect.bottom;
          return Math.abs(order) < .5 || (order < 0 ? box.bottom + 4 <= other.finalRect.top :
            box.top >= other.finalRect.bottom + 4);
        });
      const candidates = (entry.window === undefined ? [...new Set(xs)] : [0])
        .flatMap(x => [...new Set(ys)].map(y => [x, y]));
      let shift = candidates.filter(([x, y]) => fits(moved(x, y)))
        .sort((a, b) => Math.hypot(a[0] * 1.15, a[1]) - Math.hypot(b[0] * 1.15, b[1]))[0];
      const limited = !shift;
      if (!shift) shift = [0, Math.max(bounds.top - rect.top, Math.min(0, bounds.bottom - rect.bottom))];
      const [x, y] = shift;
      if (limited || Math.abs(x) > .5 || Math.abs(y) > .5) {
        entry.label.style.setProperty('--reader-label-shift-x', x + 'px');
        entry.label.style.setProperty('--reader-label-shift-y', y + 'px');
        entry.label.dataset.readerLabelShift = limited ? 'limited' : 'true';
      }
      entry.finalRect = moved(x, y);
      fixed.push(entry.finalRect);
    }
  }
  function placeSideControls(illustrated) {
    const labels = [];
    if (illustrated && landscape.matches) {
      const walker = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (!node.textContent.trim() || !shown(parent) ||
          parent.closest('[hidden],[aria-hidden="true"],script,style,#caption-sizer,.caption-sizer')) continue;
        const clip = {left:0, top:0, right:innerWidth, bottom:innerHeight};
        for (let element = parent; element && element !== frame.parentElement; element = element.parentElement) {
          const css = getComputedStyle(element), box = element.getBoundingClientRect();
          if (/hidden|clip|auto|scroll/.test(css.overflowX)) {
            clip.left = Math.max(clip.left, box.left);clip.right = Math.min(clip.right, box.right);
          }
          if (/hidden|clip|auto|scroll/.test(css.overflowY)) {
            clip.top = Math.max(clip.top, box.top);clip.bottom = Math.min(clip.bottom, box.bottom);
          }
        }
        const range = document.createRange();range.selectNodeContents(node);
        for (const box of range.getClientRects()) {
          const rect = {left:Math.max(clip.left, box.left), right:Math.min(clip.right, box.right),
            top:Math.max(clip.top, box.top), bottom:Math.min(clip.bottom, box.bottom)};
          if (rect.right > rect.left && rect.bottom > rect.top) labels.push(rect);
        }
      }
    }
    const bodyStyle = getComputedStyle(document.body);
    const safeTop = parseFloat(bodyStyle.getPropertyValue('--reader-safe-top')) || 0;
    const safeBottom = parseFloat(bodyStyle.getPropertyValue('--reader-safe-bottom')) || 0;
    const placed = [];
    const slots = [
      [links, '--reader-links-bottom', 'bottom'], [openVerse, '--reader-verse-bottom', 'bottom'],
      [subtitleButton, '--reader-subtitles-bottom', 'stack'],
      [top, '--reader-return-top', 'top'], [position, '--reader-position-top', 'top'],
      [previous, '--reader-previous-top', 'middle'], [next, '--reader-next-top', 'middle']
    ];
    for (const [element, name, edge] of slots) {
      if (!shown(element)) continue;
      const box = element.getBoundingClientRect(), half = box.height / 2;
      const preferred = edge === 'top' ? Math.max(8, safeTop) + half :
        edge === 'bottom' || edge === 'stack' ? innerHeight - Math.max(8, safeBottom) - half -
          (edge === 'stack' && shown(openVerse) ? openVerse.getBoundingClientRect().height + 6 : 0) : innerHeight / 2;
      let center = preferred;
      // Bottom actions stay at the bottom on every page. Other controls may
      // make a small local adjustment, never travel to another part of a rail.
      if (edge !== 'bottom' && edge !== 'stack' &&
          !(edge === 'middle' && document.body.dataset.readerFixedNavigation === 'true') &&
          landscape.matches && (labels.length || placed.length)) {
        const obstacles = [...labels, ...placed].filter(rect => rect.right + 6 > box.left && rect.left - 6 < box.right);
        const fits = value => Math.abs(value - preferred) <= 64 &&
          value - half >= safeTop + 4 && value + half <= innerHeight - safeBottom - 4 &&
          obstacles.every(rect => value + half + 6 <= rect.top || value - half - 6 >= rect.bottom);
        const candidates = [preferred, ...obstacles.flatMap(rect => [rect.top - half - 8, rect.bottom + half + 8])];
        center = candidates.filter(fits).sort((a, b) => Math.abs(a - preferred) - Math.abs(b - preferred))[0] ?? preferred;
      }
      placed.push({left:box.left, right:box.right, top:center - half, bottom:center + half});
      const offset = edge === 'bottom' || edge === 'stack' ? innerHeight - center - half : edge === 'top' ? center - half : center;
      setGlobal(name, offset + 'px');
    }
  }

  function compactScriptureSpacing(illustrated) {
    if (!verse) return;
    const gapClass = 'reader-scripture-gap';
    if (!illustrated) {
      const gaps = [...verse.querySelectorAll('.' + gapClass)];
      for (const gap of gaps) gap.replaceWith(document.createTextNode(gap.textContent));
      if (gaps.length) verse.normalize();
      return;
    }
    // Hide only redundant line breaks. Keep textContent byte-for-byte intact,
    // including the original formatting used by scripture dialogs and copying.
    const walker = document.createTreeWalker(verse, NodeFilter.SHOW_TEXT);
    const nodes = [];let node;
    while ((node = walker.nextNode()))
      if (!node.parentElement.closest('.' + gapClass)) nodes.push(node);
    for (const text of nodes) {
      const value = text.data;
      const runs = [...value.matchAll(/(\r\n?|\n)((?:[ \t\u00a0]*(?:\r\n?|\n))+)/g)];
      if (!runs.length) continue;
      const fragment = document.createDocumentFragment();let offset = 0;
      for (const run of runs) {
        const start = run.index + run[1].length;
        fragment.append(document.createTextNode(value.slice(offset, start)));
        const gap = document.createElement('span');gap.className = gapClass;
        gap.setAttribute('aria-hidden', 'true');gap.textContent = run[2];
        fragment.append(gap);offset = run.index + run[0].length;
      }
      fragment.append(document.createTextNode(value.slice(offset)));
      text.replaceWith(fragment);
    }
  }

  function ratio() {
    if (art.complete && art.naturalWidth && art.naturalHeight) return art.naturalWidth / art.naturalHeight;
    const known = Number(frame.style.getPropertyValue('--art-ratio-number'));
    if (known > 0) return known;
    const native = getComputedStyle(frame).getPropertyValue('--art-ratio').trim().split('/').map(Number);
    return native[0] > 0 ? native[0] / (native[1] || 1) : defaultRatio;
  }
  function layout() {
    pending = false;
    const labels = resetArtworkLabels();
    const legacy = !legacyPlain || !page.classList.contains('overlay-scene');
    const illustrated = !frame.hidden && Boolean(art.getAttribute('src')) &&
      !page.matches('.text-scene,.afterword-scene,.heart-scene,.text-summary-scene');
    if (subtitleButton.hidden === illustrated) subtitleButton.hidden = !illustrated;
    const subtitlesHidden = illustrated && subtitlesClosed;
    toggle('reader-subtitles-hidden', subtitlesHidden);
    const actionLabel = subtitleAction(subtitlesHidden);
    const expanded = String(!subtitlesHidden);
    if (subtitleButton.getAttribute('aria-expanded') !== expanded) {
      subtitleButton.textContent = actionLabel;
      subtitleButton.setAttribute('aria-expanded', expanded);
    }
    const heart = page.classList.contains('heart-scene');
    const ending = !heart && !illustrated &&
      page.matches('.text-scene,.afterword-scene,.text-summary-scene');
    toggle('reader-standard-layout', legacy);
    toggle('reader-bands', legacy && landscape.matches && illustrated);
    toggle('reader-stable-artwork', illustrated);
    toggle('reader-immersive', landscape.matches && illustrated);
    document.body.classList.toggle('reader-side-controls', landscape.matches);
    document.body.classList.toggle('reader-has-subtitle-toggle', illustrated);
    if (!landscape.matches) document.body.classList.remove('reader-compact-controls');
    toggle('reader-framed-heart', heart);
    toggle('reader-framed-ending', ending);
    if (!heart) toggle('reader-heart-fits', false);
    if (artSummary) {
      const belowImage = illustrated && page.classList.contains('summary-scene') &&
        !landscape.matches && innerWidth < 680;
      if (belowImage && artSummary.parentElement === frame) frame.after(artSummary);
      else if (!belowImage && artSummary.parentElement !== artSummaryParent)
        artSummaryParent.insertBefore(artSummary,
          artSummaryNext?.parentElement === artSummaryParent ? artSummaryNext : null);
    }
    if (ending) {
      focusRegion(scene, '本頁文字，可捲動閱讀');
    } else restoreFocus(scene, sceneFocus);
    const naturalRatio = ratio();
    // An ultra-wide document uses the common canvas with contained letterboxing;
    // the following text page can therefore retain that same picture frame.
    const frameRatio = heart ? (lastPictureRatio || defaultRatio) :
      naturalRatio > referenceRatio + .01 ? referenceRatio : naturalRatio;
    if (illustrated) lastPictureRatio = frameRatio;
    set('--reader-art-ratio', String(frameRatio));
    if (!illustrated && !heart && !ending) return;
    // Narrow illustrated summaries keep their extra copy in the scrollable
    // narration band. Text-only closings retain the original full content host.
    if (summary && caption.querySelector('#narration')) {
      const inCaption = illustrated && landscape.matches && !summary.hidden;
      if (inCaption && summary.parentElement !== summaryBand) summaryBand.append(summary);
      else if (!inCaption && summary.parentElement === summaryBand)
        summaryParent.insertBefore(summary, summaryNext?.parentElement === summaryParent ? summaryNext : null);
      if (summaryBand.hidden === inCaption) summaryBand.hidden = !inCaption;
    }
    compactScriptureSpacing(illustrated);
    if (illustrated && landscape.matches && verse) {
      const body = verse.querySelector('.chinese-paraphrase,.scripture-card blockquote') || verse;
      const css = getComputedStyle(body);
      const lineHeight = parseFloat(css.lineHeight) || parseFloat(css.fontSize) * 1.4;
      set('--reader-verse-three-lines', lineHeight * 3 + 'px');
    }
    const rect = scene.getBoundingClientRect();
    let target;
    if (landscape.matches) {
      // Prioritize the complete picture. If it leaves too little side space,
      // compact the controls against the screen edges instead of shrinking art.
      const bodyStyle = getComputedStyle(document.body);
      const safeLeft = parseFloat(bodyStyle.getPropertyValue('--reader-safe-left')) || 0;
      const safeRight = parseFloat(bodyStyle.getPropertyValue('--reader-safe-right')) || 0;
      target = Math.min(rect.height, rect.width / frameRatio);
      const pictureHeight = Math.min(target, rect.width / frameRatio);
      const pictureWidth = pictureHeight * frameRatio;
      const gutter = Math.max(0, (innerWidth - pictureWidth) / 2);
      const compact = Math.min(gutter - safeLeft, gutter - safeRight) < 60;
      document.body.classList.toggle('reader-compact-controls', compact);
      const controlWidth = compact ? 44 : Math.min(112, gutter - 12);
      const controlLeft = Math.max(safeLeft + 4, (gutter - controlWidth) / 2);
      const controlRight = Math.max(safeRight + 4, (gutter - controlWidth) / 2);
      setGlobal('--reader-rail-space', gutter + 'px');
      setGlobal('--reader-control-width', controlWidth + 'px');
      setGlobal('--reader-control-left', controlLeft + 'px');
      setGlobal('--reader-control-right', controlRight + 'px');
      const pictureLeft = rect.left + (rect.width - pictureWidth) / 2;
      const pictureRight = pictureLeft + pictureWidth;
      set('--reader-picture-inset', Math.max(0, pictureLeft - rect.left) + 'px');
      set('--reader-caption-left', textInset(top, 'left', pictureLeft, pictureRight) + 'px');
      set('--reader-caption-right', textInset(position, 'right', pictureLeft, pictureRight) + 'px');
      set('--reader-verse-left', textInset(links, 'left', pictureLeft, pictureRight) + 'px');
      set('--reader-verse-right', textInset(openVerse, 'right', pictureLeft, pictureRight) + 'px');
      const capHeight = shown(caption) ? caption.getBoundingClientRect().height : 0;
      set('--reader-caption-natural-height', capHeight + 'px');
      const summaryHeight = shown(summaryBand) ? summaryBand.getBoundingClientRect().height : 0;
      const capSpace = capHeight + summaryHeight;
      const verseSpace = !heart && shown(scripture) ? scripture.getBoundingClientRect().height : 0;
      set('--reader-caption-space', capSpace + 'px');
      set('--reader-scripture-space', verseSpace + 'px');
      set('--reader-image-space', rect.height + 'px');
      set('--reader-ending-left', Math.max(gutter + 12, controlLeft + controlWidth + 12) + 'px');
      set('--reader-ending-right', Math.max(gutter + 12, controlRight + controlWidth + 12) + 'px');
      set('--reader-heart-top-pad', Math.max(16, capSpace - (rect.height - pictureHeight) / 2 + 16) + 'px');
      set('--reader-heart-side-pad', Math.max(16, controlLeft + controlWidth - pictureLeft + 8,
        pictureRight - innerWidth + controlRight + controlWidth + 8) + 'px');
    } else {
      // Portrait remains a scrolling document; long captions never lose text.
      target = scene.clientWidth / referenceRatio;
    }
    const widthAvailable = Math.max(1, scene.clientWidth);
    const height = Math.min(target, widthAvailable / frameRatio);
    set('--reader-target-art-height', target + 'px');
    set('--reader-art-height', height + 'px');
    // Keep each control in its usual slot unless it covers an existing
    // artwork label; then use the nearest clear vertical space.
    placeSideControls(illustrated);
    clearArtworkLabels(labels, illustrated);
    if (heart && verseBody) {
      // Center the complete vertical text group when it fits. On small frames,
      // retain the original right-to-left start and reachable horizontal scroll.
      const contentWidth = [...verseBody.children].reduce((width, child) => {
        if (!shown(child)) return width;
        const css = getComputedStyle(child);
        return width + child.getBoundingClientRect().width +
          (parseFloat(css.marginLeft) || 0) + (parseFloat(css.marginRight) || 0);
      }, 0);
      toggle('reader-heart-fits', contentWidth <= verseBody.clientWidth + .5);
    }
    page.dataset.readerArtKind = naturalRatio > referenceRatio + .01 ? 'wide-document' : 'illustration';
    const text = caption.textContent + '\n' + (summaryBand?.textContent || '') + '\n' + scripture.textContent;
    if (text !== lastText) {
      caption.scrollTop = 0;
      if (summaryBand) summaryBand.scrollTop = 0;
      if (verseBody) verseBody.scrollTop = 0;
      lastText = text;
    }
    const scrollable = landscape.matches && !ending && !page.classList.contains('baked-scene');
    if (scrollable) {
      focusRegion(caption, '本頁口白，可捲動閱讀');
      if (verseBody && !heart) {
        focusRegion(verseBody, '本頁經文，可捲動閱讀');
      }
    } else restoreFocus(caption, captionFocus);
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(layout);
  }
  let settling = false;
  function scheduleViewport() {
    schedule();
    if (settling) return;
    settling = true;
    // Recheck painted bounds after the browser has applied its new viewport.
    // Coalesce toolbar/rotation events rather than keeping an animation loop.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      settling = false;
      schedule();
    }));
  }
  const resize = new ResizeObserver(schedule);
  for (const element of [scene, caption, scripture, verseBody, summaryBand, top, position, links, openVerse, subtitleButton, previous, next])
    if (element) resize.observe(element);
  new MutationObserver(schedule).observe(page, {childList:true, subtree:true, characterData:true,
    attributes:true, attributeFilter:['class','hidden','src']});
  if (top) new MutationObserver(schedule).observe(top, {childList:true, subtree:true, characterData:true});
  art.addEventListener('load', schedule);
  window.addEventListener('resize', scheduleViewport);
  window.addEventListener('pageshow', scheduleViewport);
  window.addEventListener('orientationchange', scheduleViewport);
  window.visualViewport?.addEventListener('resize', scheduleViewport);
  window.visualViewport?.addEventListener('scroll', scheduleViewport);
  landscape.addEventListener('change', scheduleViewport);
  document.addEventListener('fullscreenchange', scheduleViewport);
  document.addEventListener('webkitfullscreenchange', scheduleViewport);
  document.fonts.addEventListener('loadingdone', scheduleViewport);
  document.fonts.ready.then(scheduleViewport);
  schedule();
})();
