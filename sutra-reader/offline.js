import { getLanguage, onLanguageChange } from './i18n.js?v=sutra-reader-20261212-1';

// The reader has its own scope. It never intercepts game/map navigation or media.
const manifest = document.getElementById('reader-manifest');
function updateManifest() {
  const suffix = { 'zh-Hant': '', 'zh-Hans': '.zh-Hans', en: '.en', ja: '.ja' }[getLanguage()] || '';
  if (manifest) manifest.href = new URL(`./manifest${suffix}.webmanifest`, import.meta.url).href;
}
updateManifest();
onLanguageChange(updateManifest);
// Several requested articles may finish before first installation claims the
// page. Keep each verified request: a late, superseded fetch must not displace
// the article the user is actually reading.
const downloadedTexts = new Map();
const sentTexts = new Set();
function cacheActiveText() {
  if (!navigator.serviceWorker?.controller) return;
  for (const [url, text] of downloadedTexts) {
    if (sentTexts.has(url)) continue;
    navigator.serviceWorker.controller.postMessage({ type: 'sutra-reader:cache-text', ...text });
    sentTexts.add(url);
  }
}
window.addEventListener('sutra-reader:text-ready', event => {
  if (typeof event.detail?.url !== 'string') return;
  downloadedTexts.set(event.detail.url, event.detail);
  cacheActiveText();
});
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.addEventListener('controllerchange', () => { sentTexts.clear(); cacheActiveText(); });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(new URL('./sw.js', import.meta.url), { scope: './', updateViaCache: 'none' })
      .then(registration => { navigator.serviceWorker.ready.then(cacheActiveText); return registration.update().catch(() => {}); })
      .catch(() => { /* Online reading remains available when storage is restricted. */ });
  }, { once: true });
}
