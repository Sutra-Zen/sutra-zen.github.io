(() => {
  'use strict';

  const readers = document.querySelectorAll('details.bilingual-reading[data-sutta]');
  if (!readers.length) return;

  for (const reader of readers) {
    const button = reader.querySelector('[data-bilingual-toggle]');
    const contentId = button?.getAttribute('aria-controls');
    const content = contentId && document.getElementById(contentId);
    if (!button || !content || !reader.contains(content)) continue;

    const label = button.querySelector('.bilingual-toggle-label');
    button.addEventListener('click', () => {
      const showChinese = button.getAttribute('aria-pressed') !== 'true';
      for (const row of content.querySelectorAll('.bilingual-zh')) {
        row.hidden = !showChinese;
      }
      button.setAttribute('aria-pressed', String(showChinese));
      if (label) label.textContent = showChinese ? '隱藏中文' : '顯示中文';
    });
    // Without JavaScript, both languages remain readable in native details.
    button.hidden = false;
  }

  function targetFromHash(hash) {
    if (!hash || hash === '#') return null;
    try {
      return document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      return null;
    }
  }

  function revealTarget(target, focusSummary = false) {
    const reader = target?.closest('details.bilingual-reading[data-sutta]');
    if (!reader) return false;
    reader.open = true;
    requestAnimationFrame(() => {
      if (focusSummary) reader.querySelector('summary')?.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start', behavior: 'auto' });
    });
    return true;
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element && event.target.closest('a[data-bilingual-open]');
    if (!link) return;
    const target = targetFromHash(link.hash);
    if (!target?.closest('details.bilingual-reading[data-sutta]')) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    revealTarget(target, true);
  });

  window.addEventListener('hashchange', () => revealTarget(targetFromHash(location.hash)));
  revealTarget(targetFromHash(location.hash));
})();
