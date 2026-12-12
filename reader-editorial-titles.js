// Derived editorial headings only; authored book data and reading controls stay intact.
(() => {
  const match = location.pathname.match(/^\/([a-z0-9-]+)\/book(?:\/(?:index\.html)?)?$/);
  const book = match?.[1];
  const books = new Set([
    'four-truths', 'five-aggregates', 'six-senses', 'twelve-links',
    'eightfold-path', 'four-purities-six-recollections', 'mindfulness',
    'four-fruits-ten-fetters', 'right-effort', 'anapana', 'iddhipada',
    'four-jhanas', 'five-roots-powers', 'seven-factors',
  ]);
  if (!books.has(book)) return;

  // These are actual editorial options. The other five final options are
  // story chapters or practice summaries and must retain their own titles.
  const notesOptions = {
    'four-truths': '10', 'five-aggregates': '15', 'six-senses': '15',
    'twelve-links': '19', 'eightfold-path': '14',
    'four-purities-six-recollections': 'afterword', mindfulness: 'afterword',
    'four-fruits-ten-fetters': 'afterword', 'right-effort': 'S11',
  };
  const introBooks = new Set(['five-aggregates', 'six-senses', 'eightfold-path']);
  const notes = { 'zh-Hant': '閱讀說明', 'zh-Hans': '阅读说明', en: 'Reading Notes', ja: '読書案内' };
  const introMarker = /^(?:片頭|片头|Prologue|Intro(?:duction)?|Opening|はじめに|はじまり)\s*(?:[·・｜|:：—-]\s*)?/i;
  const sceneNumber = /^(?:(?:Scene\s+\d+)|(?:第\s*\d+\s*幕)|(?:\d+\s*幕)|\d+)\s*[·・｜|]\s*/i;
  const noteSectionTitles = new Set([
    '閱讀說明', '阅读说明', 'Reading note', 'Reading Notes',
    '読むにあたって', '読書の手引き', '読書案内',
  ]);
  // These four closing notes repeat a generic basis heading above their
  // editorial paragraphs. Actual source lists and practice-summary sections
  // keep their own headings.
  const basisNoteBooks = new Set(['iddhipada', 'four-jhanas', 'five-roots-powers', 'seven-factors']);
  const basisSectionTitles = new Set([
    '經典依據', '经典依据', 'Scriptural Basis', 'Scriptural Sources', 'Scriptural basis',
    '経典のよりどころ', '経典について', '経典の根拠',
  ]);
  const ownedText = new Map();
  const hiddenTitles = new Map();
  const hiddenBasisTitles = new Map();
  let observer = null, parentObserver = null, style = null, frame = 0;

  function language() {
    const value = document.documentElement.lang.toLowerCase();
    if (/^zh-(?:hans|cn|sg)/.test(value)) return 'zh-Hans';
    if (value.startsWith('en')) return 'en';
    if (value.startsWith('ja')) return 'ja';
    return 'zh-Hant';
  }
  function originalText(element) {
    const saved = ownedText.get(element);
    return saved && element.textContent === saved.written ? saved.original : element.textContent;
  }
  function writeText(element, value, wanted) {
    if (!element) return;
    wanted.add(element);
    const current = element.textContent, saved = ownedText.get(element);
    if (!saved || current !== saved.written) ownedText.set(element, { original: current, written: value });
    else saved.written = value;
    if (current !== value) element.textContent = value;
  }
  function releaseExcept(wanted) {
    for (const [element, saved] of ownedText) {
      if (wanted.has(element) && element.isConnected) continue;
      if (element.isConnected && element.textContent === saved.written && saved.original !== saved.written) element.textContent = saved.original;
      ownedText.delete(element);
    }
  }
  function optionTitle(element, value) {
    const original = originalText(element), prefix = original.match(sceneNumber)?.[0] || '';
    return prefix + value;
  }
  function hideTitle(element, wanted, entries = hiddenTitles, attribute = 'data-reader-editorial-intro-hidden') {
    wanted.add(element);
    if (!entries.has(element)) entries.set(element, element.getAttribute(attribute));
    if (!element.hasAttribute(attribute)) element.setAttribute(attribute, '');
  }
  function releaseHiddenExcept(wanted, entries = hiddenTitles, attribute = 'data-reader-editorial-intro-hidden') {
    for (const [element, original] of entries) {
      if (wanted.has(element) && element.isConnected) continue;
      if (original === null) element.removeAttribute(attribute);
      else element.setAttribute(attribute, original);
      entries.delete(element);
    }
  }
  function pureArt() {
    try { return window.parent !== window && window.parent.document.body.dataset.pure === 'true'; }
    catch { return false; }
  }
  function refresh() {
    frame = 0;
    const page = document.querySelector('.page'), select = document.getElementById('page-select');
    const progress = document.getElementById('position-text')?.textContent.match(/(\d+)\s*\/\s*(\d+)/);
    if (!page || !select || !progress) return;
    const wanted = new Set(), hidden = new Set(), hiddenBasis = new Set(), title = document.getElementById('page-title');
    const last = Number(progress[1]) === Number(progress[2]), label = notes[language()];

    if (introBooks.has(book) && select.options.length) {
      const first = select.options[0], original = originalText(first);
      const prefix = original.match(sceneNumber)?.[0] || '';
      const description = original.slice(prefix.length).replace(introMarker, '');
      if (description !== original.slice(prefix.length) && description.trim()) {
        writeText(first, prefix + description, wanted);
      }
      if (select.selectedIndex === 0 && title) {
        const originalTitle = originalText(title), description = originalTitle.replace(introMarker, '');
        if (description !== originalTitle && description.trim()) {
          writeText(title, description, wanted);
          if (!pureArt()) hideTitle(title, hidden);
        }
      }
    }

    const notesValue = notesOptions[book];
    if (notesValue !== undefined) {
      const option = [...select.options].find(element => element.value === notesValue);
      if (option) writeText(option, optionTitle(option, label), wanted);
    }
    if (last && page.matches('.afterword-scene,.text-scene')) {
      // Anapana's final page is a real practice overview with a separate
      // editorial section. Its main heading and scene option remain unchanged.
      if (book !== 'anapana') writeText(title, label, wanted);
      if (book === 'anapana' || book === 'seven-factors') {
        for (const heading of page.querySelectorAll('#summary-text > section > h3')) {
          if (noteSectionTitles.has(originalText(heading).trim())) writeText(heading, label, wanted);
        }
      }
    }
    if (last && page.matches('.afterword-scene') && basisNoteBooks.has(book)) {
      for (const heading of page.querySelectorAll('#summary-text > section:not(.editorial-sources) > h3:first-child')) {
        if (basisSectionTitles.has(originalText(heading).trim()) && heading.parentElement.querySelector(':scope > p')) {
          hideTitle(heading, hiddenBasis, hiddenBasisTitles, 'data-reader-editorial-basis-hidden');
        }
      }
    }
    releaseExcept(wanted);
    releaseHiddenExcept(hidden);
    releaseHiddenExcept(hiddenBasis, hiddenBasisTitles, 'data-reader-editorial-basis-hidden');
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(refresh);
  }
  function cleanup() {
    observer?.disconnect();
    observer = null;
    parentObserver?.disconnect();
    parentObserver = null;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    releaseExcept(new Set());
    releaseHiddenExcept(new Set());
    releaseHiddenExcept(new Set(), hiddenBasisTitles, 'data-reader-editorial-basis-hidden');
    style?.remove();
    style = null;
  }
  function reconnect() {
    cleanup();
    const page = document.querySelector('.page'), select = document.getElementById('page-select');
    const progress = document.getElementById('position-text');
    if (!page || !select || !progress) return;
    // The descriptive heading remains available to assistive technology.
    style = document.createElement('style');
    style.textContent = '[data-reader-editorial-intro-hidden]{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;border:0!important}[data-reader-editorial-basis-hidden]{display:none!important}';
    document.head.append(style);
    observer = new MutationObserver(schedule);
    observer.observe(page, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'data-scene', 'data-paragraph'] });
    observer.observe(select, { childList: true, subtree: true, characterData: true });
    observer.observe(progress, { childList: true, subtree: true, characterData: true });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    try {
      if (window.parent !== window && window.parent.document.body) {
        parentObserver = new MutationObserver(schedule);
        parentObserver.observe(window.parent.document.body, { attributes: true, attributeFilter: ['data-pure'] });
      }
    } catch { /* Public readers also work outside a same-origin game frame. */ }
    refresh();
  }
  window.SutraZenReaderEditorialTitles = Object.freeze({ refresh, cleanup, reconnect });
  window.addEventListener('pagehide', cleanup);
  window.addEventListener('pageshow', reconnect);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', reconnect, { once: true });
  else reconnect();
})();
