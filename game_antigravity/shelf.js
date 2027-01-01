// 14-book shelf for game_antigravity: enforces strict 1->14 progress and opens
// completed books inside ./reader.html?book=...&review=1&from=shelf.
import { store as localStore } from '../play/collection/store.js?v=seven-factors-polish-20261231-1';
import { routeStatus } from '../play/route/selectors.js?v=seven-factors-polish-20261231-1';
import { canReviewGameBook } from '../play/route/eligibility.js?v=seven-factors-polish-20261231-1';
import { initializeGameMusic } from '../play/audio/music.js?v=pwa-audio-resume-20261227-1';
import { storyStore as localStoryStore } from '../play/story/store.js?v=joy-walk-game-1';
import { createReaderHost, connectReaderHost, bindHostedNavigation } from './reader-host.js?v=mindfulness-anapana-art-20270101-1';
import { t, getLanguage, onLocaleChange, translateStatic } from './i18n.js?v=portrait-polish-20261224-1';
import { formatBookEstimate } from './book-reading-meta.js?v=anapana-art-20261227-1';

const hostedSession = connectReaderHost();
const store = hostedSession?.store || localStore;
const storyStore = hostedSession?.storyStore || localStoryStore;
let musicInstance = null;
const readerHost = hostedSession ? null : createReaderHost({
  store, storyStore, ownerKind: 'shelf',
  getMusic: () => musicInstance || (musicInstance = initializeGameMusic({ scene: 'shelf', translate: t })),
  onReturn: () => render(),
});
bindHostedNavigation(hostedSession);

const catalogBase = new URL('../play/collection/catalog.js', import.meta.url);
const grid = document.querySelector('#ag-shelf-grid');
const countEl = document.querySelector('#ag-shelf-count');
const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

try {
  if (!hostedSession) musicInstance = initializeGameMusic({ scene: 'shelf', translate: t });
} catch {}

const COVER_THUMB_VERSION = 'mindfulness-anapana-art-20270101-1';

function render() {
  const saved = store.get();
  const route = routeStatus(saved.completed, saved.positions);
  const lang = getLanguage();
  document.title = t('繪本書架｜佛陀的解憂之旅');
  countEl.textContent = t('已完成 {count} / 14 本・讀完的繪本都能隨時翻開複習', { count: route.count });

  grid.innerHTML = route.books
    .map((book, idx) => {
      const done = canReviewGameBook(book.id, saved.completed);
      const isCurrent = route.nextBookId === book.id;
      const title = book.revealed ? t(book.title) : t('尚未揭曉');
      const estimate = book.revealed ? formatBookEstimate(book.id, lang) : '';
      const fallbackCoverUrl = new URL(book.cover, catalogBase).href;
      const thumbUrl = new URL(`./assets/covers/${book.id}.webp?v=${COVER_THUMB_VERSION}`, import.meta.url).href;
      const coverMarkup = done
        ? `<img src="${thumbUrl}" data-fallback-src="${escape(fallbackCoverUrl)}" alt="${escape(t('《{title}》封面', { title }))}" width="480" height="270" loading="eager" decoding="async" fetchpriority="high">`
        : `<span class="ag-book-lock" aria-hidden="true">${isCurrent ? '✦' : '🔒'}</span>`;
      const statusText = t(done ? '✓ 已完成・點此複習' : isCurrent ? '★ 目前主線・請在地圖探索' : '尚未開放');
      const inner = `
        <div class="ag-book-cover${done ? ' is-loading' : ''}">
          ${coverMarkup}
          <span class="ag-book-num">${String(idx + 1).padStart(2, '0')} / 14</span>
        </div>
        <div class="ag-book-meta">
          <span class="ag-book-title">${escape(title)}</span>
          ${estimate ? `<span class="ag-book-est">${escape(estimate)}</span>` : ''}
          <span class="ag-book-status">${statusText}</span>
        </div>
      `;
      if (done) {
        return `<article class="ag-book-card is-earned"><button type="button" data-review-book="${book.id}">${inner}</button></article>`;
      }
      return `<article class="ag-book-card ${isCurrent ? 'is-current' : 'is-locked'}">${inner}</article>`;
    })
    .join('');

  for (const img of grid.querySelectorAll('.ag-book-cover img')) {
    const cover = img.closest('.ag-book-cover');
    const markReady = () => {
      cover?.classList.remove('is-loading');
      cover?.classList.add('is-loaded');
    };
    if (img.complete && img.naturalWidth > 0) {
      markReady();
      continue;
    }
    img.addEventListener('load', markReady, { once: true });
    img.addEventListener('error', () => {
      const fb = img.dataset.fallbackSrc;
      if (fb && img.src !== fb) {
        img.src = fb;
      } else {
        markReady();
      }
    }, { once: true });
  }
}

grid.addEventListener('click', e => {
  const btn = e.target.closest('[data-review-book]');
  if (!btn) return;
  const id = btn.dataset.reviewBook;
  if (!canReviewGameBook(id, store.get().completed)) return;
  const url = `./reader.html?book=${encodeURIComponent(id)}&review=1&from=shelf`;
  if (hostedSession) hostedSession.open(new URL(url, location.href).href, { gesture: true });
  else readerHost.open(url);
});

window.addEventListener('sutrazen:collection-progress', render);
onLocaleChange(() => {
  const bookId = grid.contains(document.activeElement) ? document.activeElement.closest('[data-review-book]')?.dataset.reviewBook : null;
  render();
  if (bookId) grid.querySelector('[data-review-book="' + bookId + '"]')?.focus({ preventScroll: true });
  musicInstance?.refreshLanguage?.();
});
translateStatic();
render();
