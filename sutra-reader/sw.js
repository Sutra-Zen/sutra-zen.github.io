/* Offline support is deliberately limited to /sutra-reader/ clients. */
const RELEASE = 'sutra-reader-20261219-1';
const ROOT = new URL('./', self.location.href);
const SHELL_CACHE = `sutrazen-reader-shell-${RELEASE}`;
const DATA_CACHE = 'sutrazen-reader-verified-texts-v1';
const MEDIA_CACHE = 'sutrazen-reader-covers-v1';
const INDEX = new URL('data/index.json', ROOT).href;
const SHELL = ['index.html', `reader.css?v=${RELEASE}`, `reader.js?v=${RELEASE}`,
  `glossary.js?v=${RELEASE}`, `data/glossary.json?v=${RELEASE}`,
  `i18n.js?v=${RELEASE}`, `state.js?v=${RELEASE}`, `offline.js?v=${RELEASE}`,
  'manifest.webmanifest', 'manifest.zh-Hans.webmanifest', 'manifest.en.webmanifest', 'manifest.ja.webmanifest'];
const shellUrls = new Set(SHELL.map(path => new URL(path, ROOT).href));
const digest = async bytes => [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))]
  .map(byte => byte.toString(16).padStart(2, '0')).join('');
function versionIndex(version) { const url = new URL(INDEX); url.searchParams.set('v', version); return url.href; }
async function storeIndex(response) {
  if (!response.ok) return response;
  const data = await response.clone().json();
  if (typeof data.version !== 'string' || !Array.isArray(data.topics) || !data.texts) throw Error('Invalid reader index');
  const cache = await caches.open(DATA_CACHE);
  try {
    await cache.put(INDEX, response.clone());
    await cache.put(versionIndex(data.version), response.clone());
  } catch {}
  return response;
}
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await Promise.all([...shellUrls].map(async url => {
      const response = await fetch(new Request(url, { cache: 'reload' }));
      if (!response.ok) throw Error('Reader shell unavailable');
      await cache.put(url, response);
    }));
    await storeIndex(await fetch(new Request(INDEX, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith('sutrazen-reader-shell-') && key !== SHELL_CACHE).map(key => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('message', event => {
  if (event.data?.type !== 'sutra-reader:cache-text' || !event.source?.url?.startsWith(ROOT.href)) return;
  try {
    const url = new URL(event.data.url);
    if (url.origin !== ROOT.origin || !url.pathname.startsWith(new URL('data/texts/', ROOT).pathname) ||
      url.searchParams.get('v') !== event.data.version) return;
    event.waitUntil(textResponse(new Request(url)).catch(() => {}));
  } catch {}
});
async function indexResponse(request) {
  try { return await storeIndex(await fetch(request)); }
  catch (error) { const cached = await caches.match(INDEX); if (cached) return cached; throw error; }
}
async function textResponse(request) {
  const cache = await caches.open(DATA_CACHE), cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (!response.ok) return response;
  const bytes = await response.clone().arrayBuffer();
  const text = JSON.parse(new TextDecoder().decode(bytes));
  const version = new URL(request.url).searchParams.get('v');
  if (!version || text.contentVersion !== version) return new Response('Reader text version mismatch', { status: 502 });
  const manifestResponse = await cache.match(versionIndex(version));
  if (manifestResponse) {
    const manifest = (await manifestResponse.json()).texts?.[text.id];
    if (!manifest || new URL(manifest.path, ROOT).pathname !== new URL(request.url).pathname ||
      await digest(bytes) !== manifest.sha256) return new Response('Reader text checksum mismatch', { status: 502 });
    // Failed/quota-restricted caching must not prevent a verified online read.
    try { await cache.put(request, response.clone()); } catch {}
  }
  return response;
}
async function navigationResponse(request) {
  try {
    const response = await fetch(request);
    if (response.ok) { const cache = await caches.open(SHELL_CACHE); await cache.put(new URL('index.html', ROOT), response.clone()); }
    return response;
  } catch (error) { const cached = await caches.match(new URL('index.html', ROOT)); if (cached) return cached; throw error; }
}
async function coverResponse(request) {
  const cached = await caches.match(request); if (cached) return cached;
  const response = await fetch(request); if (!response.ok) return response;
  const reqUrl = new URL(request.url);
  const isLocalCover = reqUrl.origin === ROOT.origin && reqUrl.pathname.startsWith(new URL('covers/', ROOT).pathname);
  if (isLocalCover) {
    try { await (await caches.open(MEDIA_CACHE)).put(request, response.clone()); } catch {}
    return response;
  }
  const index = await caches.match(INDEX);
  const images = index ? (await index.json()).topics.map(topic => new URL(topic.image, INDEX).href) : [];
  if (images.includes(request.url)) { try { await (await caches.open(MEDIA_CACHE)).put(request, response.clone()); } catch {} }
  return response;
}
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== ROOT.origin) return;
  if (request.mode === 'navigate' && url.pathname.startsWith(ROOT.pathname)) event.respondWith(navigationResponse(request));
  else if (url.pathname === new URL(INDEX).pathname && !url.searchParams.has('v')) event.respondWith(indexResponse(request));
  else if (url.pathname.startsWith(new URL('data/texts/', ROOT).pathname) && url.searchParams.has('v')) event.respondWith(textResponse(request));
  else if (shellUrls.has(url.href)) event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
  else if (request.destination === 'image') event.respondWith(coverResponse(request));
});
