// Six-Gate City host for game_antigravity: reuses canonical play/city modules
// and local saves while routing returns to ./index.html#map and reads to ./reader.html.
import { store as localStore } from '../play/collection/store.js?v=joy-walk-game-1';
import { routeMetadata } from '../play/route/metadata.js?v=joy-walk-game-1';
import { routeStatus, routeBooks } from '../play/route/selectors.js?v=joy-walk-game-1';
import { canStartGameBook, canReviewGameBook } from '../play/route/eligibility.js?v=joy-walk-game-1';
import { storyStore as localStoryStore } from '../play/story/store.js?v=joy-walk-game-1';
import { entryComplete } from '../play/story/flow.js?v=joy-walk-game-1';
import { CANONICAL_EXPLANATIONS, MODULE_EXPLANATIONS } from '../play/city/explanations.js?v=joy-walk-game-1';
import { cityStore, CITY_LAYOUT_EVENT } from '../play/city/modules/store.js?v=joy-walk-game-1';
import { MODULE_UI as U } from '../play/city/modules/text.js?v=joy-walk-game-1';
import { initializeModularCity } from '../play/city/modules/scene.js?v=joy-walk-game-1';
import { initializeCityThoughts } from '../play/city/thoughts.js?v=joy-walk-game-1';
import { T } from '../play/city/text.js?v=peninsula-journey-1';
import { initializeGameMusic } from '../play/audio/music.js?v=music-ending-20261212-1';
import { createReaderHost, connectReaderHost, bindHostedNavigation } from './reader-host.js?v=music-ending-20261212-1';

const hostedSession = connectReaderHost();
const store = hostedSession?.store || localStore;
const storyStore = hostedSession?.storyStore || localStoryStore;
let musicInstance = null;
const readerHost = hostedSession ? null : createReaderHost({
  store, storyStore, ownerKind: 'city',
  getMusic: () => musicInstance || (musicInstance = initializeGameMusic({ scene: 'explore' })),
  onReturn: () => { updateChrome(); scene?.render(); },
});
bindHostedNavigation(hostedSession);

const main = document.querySelector('#city-main');
const dialog = document.querySelector('#city-dialog');
const content = document.querySelector('#city-dialog-content');
const progressBadge = document.querySelector('#ag-city-progress');
const continueBtn = document.querySelector('#ag-city-continue');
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

main.innerHTML = `<h1 class="city-visually-hidden">${T.scene}</h1><section id="city-scene-host" aria-label="${T.scene}"></section><p id="city-empty-hint" role="status" hidden>${escape(T.emptyCity)}</p><p id="city-storage-notice" role="status" hidden></p>`;

try {
  if (!hostedSession) musicInstance = initializeGameMusic({ scene: 'explore' });
} catch {}

let lastTrigger = null;
let scene = null;
let thoughts = null;

function updateChrome() {
  const saved = store.get();
  const route = actualRoute();
  const city = layout();
  const book = books.get(route.nextBookId);
  const at = book ? saved.positions[book.id] : null;
  const resume = Boolean(book && Number.isInteger(at) && at >= 0 && at < book.totalSteps && entryComplete(book.id, storyStore.get().seenSceneIds));
  if (progressBadge) progressBadge.textContent = `已完成 ${saved.completed.length} / 14`;
  if (continueBtn) {
    continueBtn.hidden = !resume;
    if (resume) {
      continueBtn.textContent = `繼續《${book.title}》第 ${at + 1} 頁`;
      continueBtn.dataset.bookId = book.id;
    }
  }
  document.querySelector('#city-empty-hint').hidden = saved.completed.length !== 0;
  const issue = document.querySelector('#city-storage-notice');
  issue.hidden = !city.issue && !store.issue;
  issue.textContent =
    city.issue === 'corrupt'
      ? U.corruptStorage
      : city.persistence === 'session'
        ? U.sessionIssue
        : city.issue
          ? U.storageIssue
          : T.issue;
}

function openDialog(html) {
  if (!dialog.open) lastTrigger = document.activeElement;
  thoughts?.close();
  content.innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('[data-city-close]')?.focus({ preventScroll: true });
}

function showExplanation(explanation) {
  if (!explanation) return;
  const tag = explanation.kind === 'canonical' ? 'blockquote' : 'p';
  openDialog(`<h2 id="city-dialog-title">${escape(explanation.title)}</h2><${tag} class="city-explanation" data-city-explanation="${explanation.kind}">${escape(explanation.text)}</${tag}>`);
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
  onSeen: id => cityStore.markThoughtSeen(id),
  onClose: () => document.querySelector('.mod-city__viewport')?.focus({ preventScroll: true }),
});

scene = initializeModularCity({
  host: document.querySelector('#city-scene-host'),
  getState: layout,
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

dialog.addEventListener('click', e => {
  if (e.target.closest('[data-city-close]')) dialog.close();
});
dialog.addEventListener('close', () => {
  if (!thoughts.isOpen && lastTrigger?.isConnected) lastTrigger.focus({ preventScroll: true });
});

for (const ev of ['sutrazen:collection-progress', CITY_LAYOUT_EVENT]) {
  window.addEventListener(ev, () => {
    updateChrome();
    scene?.render();
  });
}
updateChrome();
