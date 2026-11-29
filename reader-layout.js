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
      if (value === null) element.removeAttribute(name); else element.setAttribute(name, value);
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
      [top, '--reader-return-top', 'top'], [position, '--reader-position-top', 'top'],
      [previous, '--reader-previous-top', 'middle'], [next, '--reader-next-top', 'middle']
    ];
    for (const [element, name, edge] of slots) {
      if (!shown(element)) continue;
      const box = element.getBoundingClientRect(), half = box.height / 2;
      const preferred = edge === 'top' ? Math.max(8, safeTop) + half :
        edge === 'bottom' ? innerHeight - Math.max(8, safeBottom) - half : innerHeight / 2;
      let center = preferred;
      // Bottom actions stay at the bottom on every page. Other controls may
      // make a small local adjustment, never travel to another part of a rail.
      if (edge !== 'bottom' && landscape.matches && labels.length) {
        const obstacles = [...labels, ...placed].filter(rect => rect.right + 6 > box.left && rect.left - 6 < box.right);
        const fits = value => Math.abs(value - preferred) <= 64 &&
          value - half >= safeTop + 4 && value + half <= innerHeight - safeBottom - 4 &&
          obstacles.every(rect => value + half + 6 <= rect.top || value - half - 6 >= rect.bottom);
        const candidates = [preferred, ...obstacles.flatMap(rect => [rect.top - half - 8, rect.bottom + half + 8])];
        center = candidates.filter(fits).sort((a, b) => Math.abs(a - preferred) - Math.abs(b - preferred))[0] ?? preferred;
      }
      placed.push({left:box.left, right:box.right, top:center - half, bottom:center + half});
      const offset = edge === 'bottom' ? innerHeight - center - half : edge === 'top' ? center - half : center;
      setGlobal(name, offset + 'px');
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
    const legacy = !legacyPlain || !page.classList.contains('overlay-scene');
    const illustrated = !frame.hidden && Boolean(art.getAttribute('src')) &&
      !page.matches('.text-scene,.afterword-scene,.heart-scene,.text-summary-scene');
    const heart = page.classList.contains('heart-scene');
    const ending = !heart && !illustrated &&
      page.matches('.text-scene,.afterword-scene,.text-summary-scene');
    toggle('reader-standard-layout', legacy);
    toggle('reader-bands', legacy && landscape.matches && illustrated);
    toggle('reader-stable-artwork', illustrated);
    toggle('reader-immersive', landscape.matches && illustrated);
    document.body.classList.toggle('reader-side-controls', landscape.matches);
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
      scene.tabIndex = 0;scene.setAttribute('role', 'region');
      scene.setAttribute('aria-label', '本頁文字，可捲動閱讀');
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
      summaryBand.hidden = !inCaption;
    }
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
      caption.tabIndex = 0;
      caption.setAttribute('role', 'region');
      caption.setAttribute('aria-label', '本頁口白，可捲動閱讀');
      if (verseBody && !heart) {
        verseBody.tabIndex = 0;
        verseBody.setAttribute('role', 'region');
        verseBody.setAttribute('aria-label', '本頁經文，可捲動閱讀');
      }
    } else restoreFocus(caption, captionFocus);
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(layout);
  }
  const resize = new ResizeObserver(schedule);
  for (const element of [scene, caption, scripture, verseBody, summaryBand, top, position, links, openVerse, previous, next])
    if (element) resize.observe(element);
  new MutationObserver(schedule).observe(page, {childList:true, subtree:true, characterData:true,
    attributes:true, attributeFilter:['class','hidden','src']});
  if (top) new MutationObserver(schedule).observe(top, {childList:true, subtree:true, characterData:true});
  art.addEventListener('load', schedule);
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  document.fonts.ready.then(schedule);
  schedule();
})();
