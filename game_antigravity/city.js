// Six-Gate City host for game_antigravity: reuses canonical play/city modules
// and local saves while routing returns to ./index.html#map and reads to ./reader.html.
import { store as localStore } from '../play/collection/store.js?v=seven-factors-polish-20261231-1';
import { routeMetadata } from '../play/route/metadata.js?v=joy-walk-game-1';
import { routeStatus, routeBooks } from '../play/route/selectors.js?v=seven-factors-polish-20261231-1';
import { canStartGameBook, canReviewGameBook } from '../play/route/eligibility.js?v=seven-factors-polish-20261231-1';
import { storyStore as localStoryStore } from '../play/story/store.js?v=joy-walk-game-1';
import { entryComplete } from '../play/story/flow.js?v=singleton-store-20261220-2';
import { CANONICAL_EXPLANATIONS, MODULE_EXPLANATIONS } from '../play/city/explanations.js?v=joy-walk-game-1';
import { cityStore, CITY_LAYOUT_EVENT } from '../play/city/modules/store.js?v=joy-walk-game-1';
import { MODULE_UI as U } from '../play/city/modules/text.js?v=joy-walk-game-1';
import { initializeModularCity } from '../play/city/modules/scene.js?v=webp-sutra-20261216-1';
import { initializeCityThoughts } from '../play/city/thoughts.js?v=city-labels-top-20261213-1';
import { T } from '../play/city/text.js?v=city-labels-top-20261213-1';
import { initializeGameMusic } from '../play/audio/music.js?v=pwa-audio-resume-20261227-1';
import { createReaderHost, connectReaderHost, bindHostedNavigation } from './reader-host.js?v=mindfulness-anapana-art-20270101-1';
import { t, getLanguage, onLocaleChange, translateStatic } from './i18n.js?v=portrait-polish-20261224-1';
import { getCityCanonicalEdition } from './city-source-i18n.js?v=game-four-languages-20261212-1';
import { buildSutraReaderUrl, openInAppSutraReader } from './sutra-modal.js?v=ios-orientation-20270101-1';

const hostedSession = connectReaderHost();
const store = hostedSession?.store || localStore;
const storyStore = hostedSession?.storyStore || localStoryStore;
let musicInstance = null;
const readerHost = hostedSession ? null : createReaderHost({
  store, storyStore, ownerKind: 'city',
  getMusic: () => musicInstance || (musicInstance = initializeGameMusic({ scene: 'explore', translate: t })),
  onReturn: () => { updateChrome(); scene?.render(); },
});
bindHostedNavigation(hostedSession);

const main = document.querySelector('#city-main');
const dialog = document.querySelector('#city-dialog');
const content = document.querySelector('#city-dialog-content');
const progressBadge = document.querySelector('#ag-city-progress');
const continueBtn = document.querySelector('#ag-city-continue');
const cityBar = document.querySelector('.ag-city-bar');
const books = new Map(routeBooks.map(book => [book.id, book]));
const spotModules = {
  eye: 'six_gates',
  ear: 'six_gates',
  nose: 'six_gates',
  tongue: 'six_gates',
  body: 'six_gates',
  mind: 'six_gates',
  guardian: 'mindfulness_guard',
  messengers: 'calm_insight_messengers',
  message: 'calm_insight_messengers',
  road: 'noble_path',
  dock: 'truth_dock',
};
const escape = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const actualRoute = () => {
  const saved = store.get();
  return routeStatus(saved.completed, saved.positions, routeMetadata.get());
};
const layout = () => ({ ...cityStore.get(store.get().completed), labels: true });
const moduleFor = id => layout().modules.find(m => m.id === id);

main.innerHTML = `<h1 class="city-visually-hidden">${escape(t(T.scene))}</h1><section id="city-scene-host" aria-label="${escape(t(T.scene))}"></section><p id="city-empty-hint" role="status" hidden>${escape(t(T.emptyCity))}</p><p id="city-storage-notice" role="status" hidden></p>`;

try {
  if (!hostedSession) musicInstance = initializeGameMusic({ scene: 'explore', translate: t });
} catch {}

let lastTrigger = null;
let scene = null;
let thoughts = null;
let currentExplanation = null;
function syncHeaderSize() {
  document.documentElement.style.setProperty('--ag-city-bar-height', Math.ceil(cityBar.getBoundingClientRect().height) + 'px');
}
const chromeObserver = new ResizeObserver(syncHeaderSize);
chromeObserver.observe(cityBar);

function updateChrome() {
  const saved = store.get();
  const route = actualRoute();
  const city = layout();
  const book = books.get(route.nextBookId);
  const at = book ? saved.positions[book.id] : null;
  const resume = Boolean(book && Number.isInteger(at) && at >= 0 && at < book.totalSteps && entryComplete(book.id, storyStore.get().seenSceneIds));
  document.title = t(T.pageTitle);
  main.querySelector('h1').textContent = t(T.scene);
  document.querySelector('#city-scene-host').setAttribute('aria-label', t(T.scene));
  document.querySelector('#city-empty-hint').textContent = t(T.emptyCity);
  if (progressBadge) progressBadge.textContent = t('已完成 {count} / 14', { count: saved.completed.length });
  if (continueBtn) {
    continueBtn.hidden = !resume;
    if (resume) {
      continueBtn.textContent = t('繼續《{title}》第 {page} 頁', { title: t(book.title), page: at + 1 });
      continueBtn.dataset.bookId = book.id;
    }
  }
  document.querySelector('#city-empty-hint').hidden = saved.completed.length !== 0;
  const issue = document.querySelector('#city-storage-notice');
  issue.hidden = !city.issue && !store.issue;
  issue.textContent = t(
    city.issue === 'corrupt'
      ? U.corruptStorage
      : city.persistence === 'session'
        ? U.sessionIssue
        : city.issue
          ? U.storageIssue
          : T.issue);
}

function openDialog(html) {
  if (!dialog.open) lastTrigger = document.activeElement;
  thoughts?.close();
  content.innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('[data-city-close]')?.focus({ preventScroll: true });
}

function renderExplanation(explanation) {
  const lang = getLanguage();
  const canonical = getCityCanonicalEdition(explanation, lang);
  const title = canonical?.title || t(explanation.title);
  const text = canonical?.text ?? t(explanation.text);
  const tag = explanation.kind === 'canonical' ? 'blockquote' : 'p';
  const sutraHref = canonical ? buildSutraReaderUrl({ topic: 'city-simile', entry: 'sn35.245', lang, source: 'city' }) : '';
  const source = canonical
    ? `<div class="city-canonical-source" data-i18n-skip><p>${escape(canonical.attribution)}</p>${canonical.licenseUrl ? `<p><a class="city-source-license" href="${escape(canonical.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escape(canonical.licenseName)}</a></p>` : ''}<a class="city-source-link" href="${escape(sutraHref)}" data-sutra-topic="city-simile" data-sutra-entry="sn35.245">${escape(t(T.sources))}</a></div>`
    : '';
  return `<h2 id="city-dialog-title">${escape(title)}</h2><${tag} class="city-explanation" data-city-explanation="${explanation.kind}"${canonical ? ' data-i18n-skip' : ''}>${escape(text)}</${tag}>${source}`;
}

function showExplanation(explanation) {
  if (!explanation) return;
  currentExplanation = explanation;
  openDialog(renderExplanation(explanation));
}

function inspectSpot(id) {
  const city = layout();
  const visible = ['plaza', 'lord'].includes(id)
    ? city.baseVisible
    : id === 'town'
      ? city.placedIds.includes('city_body')
      : city.placedIds.includes(spotModules[id]);
  if (!visible) return;
  showExplanation(CANONICAL_EXPLANATIONS[id] || (id === 'dock' ? MODULE_EXPLANATIONS.truth_dock : null));
}

function inspectModule(id) {
  const m = moduleFor(id);
  if (!m?.placed || m.retired || m.revealed === false) return;
  showExplanation(MODULE_EXPLANATIONS[id]);
}

continueBtn?.addEventListener('click', () => {
  const id = continueBtn.dataset.bookId;
  const saved = store.get();
  if (!id || (!canReviewGameBook(id, saved.completed) && !canStartGameBook(id, saved.completed))) return;
  const url = `./reader.html?book=${encodeURIComponent(id)}&from=city`;
  if (hostedSession) hostedSession.open(new URL(url, location.href).href, { gesture: true });
  else readerHost.open(url);
});

thoughts = initializeCityThoughts({
  host: main,
  getState: layout,
  translate: t,
  onSeen: id => cityStore.markThoughtSeen(id),
  onClose: () => document.querySelector('.mod-city__viewport')?.focus({ preventScroll: true }),
});

updateChrome();

scene = initializeModularCity({
  host: document.querySelector('#city-scene-host'),
  getState: layout,
  translate: t,
  getLanguage,
  getInsets: () => ({ top: 0, left: 0, right: 0, bottom: 0 }),
  onThought: id => {
    if (dialog.open) dialog.close();
    thoughts.show(id);
  },
  onInspect: id => (moduleFor(id) ? inspectModule(id) : inspectSpot(id)),
  onChange: () => updateChrome(),
});

const oldCam = scene.getState().camera;
if (oldCam.canReturn) scene.returnFromOverview();
else if (oldCam.overview) scene.focus('four-elements-base');

let dialogPointerDownOutside = false;
const isOutsideCityDialog = event => {
  const rect = dialog.getBoundingClientRect();
  return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
};
dialog.addEventListener('pointerdown', e => {
  dialogPointerDownOutside = e.target === dialog && isOutsideCityDialog(e);
});
dialog.addEventListener('click', e => {
  const shouldCloseBackdrop = dialogPointerDownOutside && e.detail > 0 && e.target === dialog && isOutsideCityDialog(e);
  dialogPointerDownOutside = false;
  if (shouldCloseBackdrop && dialog.open) {
    dialog.close();
    return;
  }
  if (e.target.closest('[data-city-close]')) {
    dialog.close();
    return;
  }
  const sourceLink = e.target.closest('.city-source-link[data-sutra-topic]');
  if (sourceLink) {
    e.preventDefault();
    const topic = sourceLink.dataset.sutraTopic || 'city-simile';
    const entry = sourceLink.dataset.sutraEntry || 'sn35.245';
    if (dialog.open) dialog.close();
    void openInAppSutraReader({
      topic,
      entry,
      lang: getLanguage(),
      source: 'city',
      onClose: scheduleCityViewportSync,
    });
  }
});
dialog.addEventListener('close', () => {
  currentExplanation = null;
  if (!thoughts.isOpen && lastTrigger?.isConnected) lastTrigger.focus({ preventScroll: true });
});

let cityViewportTimers = [];
function clearCityViewportTimers() {
  for (const id of cityViewportTimers) clearTimeout(id);
  cityViewportTimers = [];
}
function scheduleCityViewportSync() {
  if (document.hidden) return;
  syncHeaderSize();
  scene?.refresh();
  clearCityViewportTimers();
  for (const delay of [150, 360]) {
    cityViewportTimers.push(window.setTimeout(() => {
      if (!document.hidden) {
        syncHeaderSize();
        scene?.refresh();
      }
    }, delay));
  }
}
window.addEventListener('resize', scheduleCityViewportSync);
window.addEventListener('orientationchange', scheduleCityViewportSync);
window.addEventListener('pageshow', scheduleCityViewportSync);
window.addEventListener('focus', scheduleCityViewportSync);
window.visualViewport?.addEventListener('resize', scheduleCityViewportSync);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearCityViewportTimers();
  else scheduleCityViewportSync();
});

onLocaleChange(() => {
  updateChrome();
  syncHeaderSize();
  scene.render();
  thoughts.refresh();
  musicInstance?.refreshLanguage?.();
  if (dialog.open && currentExplanation) {
    const scrollTop = dialog.scrollTop;
    const focusedSource = document.activeElement?.matches('.city-source-link') ? '.city-source-link' : document.activeElement?.matches('.city-source-license') ? '.city-source-license' : null;
    content.innerHTML = renderExplanation(currentExplanation);
    dialog.scrollTop = scrollTop;
    if (focusedSource) content.querySelector(focusedSource)?.focus({ preventScroll: true });
  }
});

for (const ev of ['sutrazen:collection-progress', CITY_LAYOUT_EVENT]) {
  window.addEventListener(ev, () => {
    updateChrome();
    scene?.render();
  });
}
translateStatic();
updateChrome();
syncHeaderSize();
