import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

/**
 * Run: node scripts/check-sutra-reader-offline.mjs
 * Requires Node.js, Playwright and Chromium; starts an ephemeral fault-injection
 * server and fresh browser contexts, then writes timestamped JSON reports.
 * Optional environment: SUTRA_READER_QA_ROOT, SUTRA_READER_QA_OUTPUT (default
 * /tmp/sutra-reader-offline-qa), SUTRA_READER_QA_ORIGIN (unused loopback HTTP
 * origin; default http://127.0.0.1:8782), SUTRA_READER_QA_FILTER (case-name regex),
 * PLAYWRIGHT_MODULE (module name or index.mjs path), CHROMIUM_EXECUTABLE.
 * This does not test physical Safari or operating-system PWA installation.
 */
let playwright;
try { playwright = await import(process.env.PLAYWRIGHT_MODULE || 'playwright'); }
catch (error) {
  if (process.env.PLAYWRIGHT_MODULE) throw error;
  try { playwright = await import('/opt/codex/cua_node/lib/node_modules/playwright/index.mjs'); }
  catch { throw new Error('Playwright is required. Install playwright or set PLAYWRIGHT_MODULE to its index.mjs path.'); }
}
const { chromium } = playwright;

// The runner owns its fault-injection HTTP server; ORIGIN must be an unused loopback HTTP origin.
const ROOT = path.resolve(process.env.SUTRA_READER_QA_ROOT || fileURLToPath(new URL('../', import.meta.url)));
const OUTPUT = path.resolve(process.env.SUTRA_READER_QA_OUTPUT || '/tmp/sutra-reader-offline-qa');
await fs.mkdir(OUTPUT, { recursive: true });
const ORIGIN = new URL(process.env.SUTRA_READER_QA_ORIGIN || 'http://127.0.0.1:8782').origin;
const originURL = new URL(ORIGIN);
assert(originURL.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(originURL.hostname), 'QA origin must be a loopback HTTP origin');
const runId = new Date().toISOString().replace(/[:.]/g, '-');
const reportPath = path.join(OUTPUT, `report-${runId}.json`);
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
let fault = {}, requestLedger = [];
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
async function mutatedText(name) {
  const bytes = await fs.readFile(path.join(ROOT, name));
  if (fault.textPath !== name) return bytes;
  const text = JSON.parse(bytes);
  if (fault.badVersion) text.contentVersion = 'invalid-stale-version-for-qa';
  if (fault.badSha) text.paragraphs[0].zhHant = 'QA-CORRUPT-TEXT-MUST-NOT-RENDER ' + (text.paragraphs[0].zhHant || '');
  return Buffer.from(JSON.stringify(text));
}
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, ORIGIN);
    let name = decodeURIComponent(url.pathname);
    if (name.endsWith('/')) name += 'index.html';
    if (name.includes('..')) { res.writeHead(400); res.end(); return; }
    if (name === '/sutra-reader/sw.js' && fault.swDelay) await delay(fault.swDelay);
    if (name === fault.delayedTextPath) await delay(fault.textDelay || 0);
    if (name.startsWith('/sutra-reader/data/texts/') && fault.deployOnTextRequest) {
      fault.deployment = fault.deployOnTextRequest; delete fault.deployOnTextRequest;
    }
    if (name === '/sutra-reader/data/index.json' && fault.indexFailures > 0) {
      fault.indexFailures--; requestLedger.push({ path: url.pathname, query: url.search, status: 503 });
      res.writeHead(503, { 'Cache-Control': 'no-store' }); res.end('Injected catalog failure'); return;
    }
    let bytes;
    if (name === '/sutra-reader/data/index.json') {
      bytes = fault.deployment?.indexBytes || await fs.readFile(path.join(ROOT, name));
      if (fault.indexVersion || fault.updateSha) {
        const index = JSON.parse(bytes);
        if (fault.indexVersion) index.version = fault.indexVersion;
        if (fault.updateSha) {
          const entry = Object.values(index.texts).find(item => item.path === fault.textPath);
          assert(entry, 'fault target exists'); entry.sha256 = hash(await mutatedText(fault.textPath));
        }
        bytes = Buffer.from(JSON.stringify(index));
      }
    } else if (name.startsWith('/sutra-reader/data/texts/')) bytes = fault.deployment?.texts.get(name) || await mutatedText(name);
    else bytes = await fs.readFile(path.join(ROOT, name));
    if (name === '/sutra-reader/sw.js' && fault.quotaTextWrites) {
      bytes = Buffer.concat([Buffer.from(`
const qaNativePut = Cache.prototype.put;
Cache.prototype.put = function(request, response) {
  const url = new URL(request instanceof Request ? request.url : String(request), self.location.href);
  if (url.pathname.startsWith('/sutra-reader/data/texts/')) return Promise.reject(new DOMException('Injected QA quota failure', 'QuotaExceededError'));
  return qaNativePut.call(this, request, response);
};
`), bytes]);
    }
    requestLedger.push({ path: url.pathname, query: url.search, status: 200 });
    res.writeHead(200, { 'Content-Type': mime[path.extname(name)] || 'application/octet-stream', 'Content-Length': bytes.length, 'Cache-Control': 'no-store' });
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch (error) {
    requestLedger.push({ path: req.url, status: 404, error: error.message });
    res.writeHead(404); res.end('Not found');
  }
});
await new Promise((resolve, reject) => { server.once('error', reject); server.listen(Number(originURL.port || 80), originURL.hostname, resolve); });
const index = JSON.parse(await fs.readFile(path.join(ROOT, 'sutra-reader/data/index.json')));
const DEPLOYMENT_MARKER = ' [QA DEPLOYMENT REVISION B]';
let deploymentFixture;
async function nextDeployment() {
  if (deploymentFixture) return deploymentFixture;
  const next = structuredClone(index), texts = new Map();
  next.version = `reader-qa-next-${index.version.replace(/^reader-/, '')}`;
  for (const [id, manifest] of Object.entries(index.texts)) {
    const original = await fs.readFile(path.join(ROOT, manifest.path));
    assert.equal(hash(original), manifest.sha256, `fixture source checksum: ${id}`);
    const oldText = JSON.parse(original), text = structuredClone(oldText);
    assert.equal(text.id, id); assert.equal(text.contentVersion, index.version);
    text.contentVersion = next.version;
    for (const language of ['zhHant','zhHans','en','ja']) {
      if (typeof text.paragraphs[0]?.[language] === 'string') text.paragraphs[0][language] += DEPLOYMENT_MARKER;
    }
    assert.deepEqual(text.paragraphs.map(p => p.id), oldText.paragraphs.map(p => p.id));
    const bytes = Buffer.from(JSON.stringify(text)); next.texts[id].sha256 = hash(bytes); texts.set(manifest.path, bytes);
  }
  deploymentFixture = { index: next, indexBytes: Buffer.from(JSON.stringify(next)), texts, metadata: { previousVersion: index.version, version: next.version, texts: texts.size, allChecksumsValid: true, allTextAndParagraphIdsPreserved: true, inMemoryOnly: true } };
  return deploymentFixture;
}
const variants = index.topics.flatMap(topic => topic.entries.flatMap(entry => entry.variants.map(variant => ({ topic, entry, variant }))));
const agama = variants.filter(item => item.variant.kind === 'agama');
const bilingual = variants.filter(item => item.variant.kind === 'bilingual');
const japanese = variants.filter(item => item.variant.kind === 'japanese');
const chosen = { 'zh-Hant': agama[0], 'zh-Hans': agama[1], en: bilingual[0], ja: japanese[0] };
const route = (item, lang = 'zh-Hant') => `${ORIGIN}/sutra-reader/?${new URLSearchParams({ topic: item.topic.id, entry: item.entry.id, text: item.variant.textId, lang })}`;
const textUrl = (item, version = index.version) => `${ORIGIN}${index.texts[item.variant.textId].path}?v=${version}`;
const sourceHashes = async () => Object.fromEntries(await Promise.all([
  'sw.js','offline.js','reader.js','reader.css','i18n.js','state.js','index.html',
  'manifest.webmanifest','manifest.zh-Hans.webmanifest','manifest.en.webmanifest','manifest.ja.webmanifest','data/index.json',
].map(async name => [name, hash(await fs.readFile(path.join(ROOT, 'sutra-reader', name)))])));
const report = { runId, origin: ORIGIN, startedAt: new Date().toISOString(), runnerSha256: hash(await fs.readFile(fileURLToPath(import.meta.url))), sourceHashesBefore: await sourceHashes(), indexVersion: index.version, browser: process.env.CHROMIUM_EXECUTABLE || '/usr/bin/chromium', cases: [], limitations: ['Chromium headless on Linux only. No physical iPhone/iPad Safari, operating-system PWA installation, or actual storage-quota exhaustion tested.', 'Storage denial is injected through browser API overrides; text-cache quota failure is injected in the worker. Network and offline tests use actual Chromium service workers, Cache Storage, and context.setOffline.', 'A local root HTTP server with no-store and correct JS/manifest MIME types is used. No production CDN or GitHub Pages behavior is implied.'] };
let browser;
const contexts = new Set();
async function newContext(options = {}) {
  const context = await browser.newContext(options); contexts.add(context);
  context.on('close', () => contexts.delete(context)); return context;
}
async function watchPage(context) {
  const page = await context.newPage();
  page.qaErrors = []; page.qaResponses = [];
  page.on('pageerror', error => page.qaErrors.push(error.message));
  page.on('response', response => { if (response.url().includes('/data/texts/')) page.qaResponses.push({ url: response.url(), status: response.status(), fromServiceWorker: response.fromServiceWorker() }); });
  return page;
}
async function controlled(page) {
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15000 });
  return page.evaluate(async () => ({ controller: navigator.serviceWorker.controller.scriptURL, registrations: (await navigator.serviceWorker.getRegistrations()).map(r => ({ scope: r.scope, state: r.active?.state })) }));
}
async function cached(page, item, version = index.version) {
  return page.evaluate(async url => {
    const keys = await caches.keys();
    for (const name of keys) {
      const cache = await caches.open(name), response = await cache.match(url);
      if (response) {
        const bytes = await response.arrayBuffer();
        const sha256 = [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(value => value.toString(16).padStart(2, '0')).join('');
        return { name, status: response.status, text: JSON.parse(new TextDecoder().decode(bytes)), sha256 };
      }
    }
    return null;
  }, textUrl(item, version));
}
async function waitCached(page, item, expectedIndex = index) {
  const until = Date.now() + 15000; let value;
  while (Date.now() < until) { value = await cached(page, item, expectedIndex.version); if (value) break; await delay(50); }
  assert(value, `verified Cache Storage entry exists for ${item.variant.textId}`);
  assert.equal(value.text.contentVersion, expectedIndex.version); assert.equal(value.text.id, item.variant.textId);
  assert.equal(value.sha256, expectedIndex.texts[item.variant.textId].sha256);
  return { cache: value.name, version: value.text.contentVersion, textId: value.text.id, sha256: value.sha256 };
}
async function article(page) {
  await page.locator('.scripture-unit').first().waitFor({ timeout: 15000 });
  assert.equal(await page.locator('.error-panel').count(), 0);
  return { title: await page.locator('.article-heading h1').innerText(), paragraphs: await page.locator('.scripture-unit').count(), first: (await page.locator('.scripture-unit').first().innerText()).slice(0, 180) };
}
async function save() { await fs.writeFile(reportPath, JSON.stringify(report, null, 2)); }
async function testcase(name, work) {
  const filter = process.env.SUTRA_READER_QA_FILTER || process.env.QA_FILTER;
  if (filter && !new RegExp(filter).test(name)) return;
  fault = {}; requestLedger = [];
  const result = { name, startedAt: new Date().toISOString() }; report.cases.push(result);
  try { result.evidence = await work(); result.status = 'PASS'; }
  catch (error) {
    result.status = 'FAIL'; result.error = error.stack;
    result.failureState = [];
    for (const context of contexts) for (const page of context.pages()) {
      try {
        const state = await page.evaluate(async () => ({
          url: location.href, controller: navigator.serviceWorker?.controller?.scriptURL || null,
          textReadyEvents: window.qaTextReady,
          cacheKeys: Object.fromEntries(await Promise.all((await caches.keys()).map(async name => [name, (await (await caches.open(name)).keys()).map(r => r.url)]))),
          visibleText: document.querySelector('#content')?.innerText.slice(0, 300),
        }));
        result.failureState.push(state);
      } catch {}
    }
  }
  result.durationMs = Date.now() - Date.parse(result.startedAt);
  result.serverRequests = requestLedger.length;
  await save(); console.log(`${result.status} ${name}`);
  for (const context of [...contexts]) await context.close();
}
try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE || '/usr/bin/chromium', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  report.browserVersion = browser.version();

  await testcase('library-install-cached-article-offline-reload-and-new-client', async () => {
    const context = await newContext(), page = await watchPage(context);
    await page.goto(`${ORIGIN}/sutra-reader/?lang=zh-Hant`);
    await page.locator('.topic-card').first().waitFor();
    const registration = await controlled(page);
    assert.deepEqual(registration.registrations.map(r => new URL(r.scope).pathname), ['/sutra-reader/']);
    await page.goto(route(chosen['zh-Hant'])); const online = await article(page);
    const cache = await waitCached(page, chosen['zh-Hant']);
    await context.setOffline(true); await page.reload(); const offlineReload = await article(page);
    assert.deepEqual(offlineReload, online);
    const fresh = await watchPage(context); await fresh.goto(route(chosen['zh-Hant']));
    const offlineNewPage = await article(fresh); assert.deepEqual(offlineNewPage, online);
    return { registration, cache, online, offlineReload, offlineNewPage, responses: page.qaResponses, pageErrors: page.qaErrors };
  });

  await testcase('first-direct-article-before-worker-control-caches-after-claim', async () => {
    fault = { swDelay: 1200 };
    const context = await newContext();
    await context.addInitScript(() => {
      window.qaTextReady = []; window.qaInitialController = navigator.serviceWorker?.controller?.scriptURL || null;
      addEventListener('sutra-reader:text-ready', event => window.qaTextReady.push({ detail: event.detail, controlled: !!navigator.serviceWorker.controller }));
    });
    const page = await watchPage(context); await page.goto(route(chosen['zh-Hant']));
    const online = await article(page); await controlled(page);
    const event = await page.evaluate(() => ({ initial: window.qaInitialController, events: window.qaTextReady }));
    assert.equal(event.initial, null); assert(event.events.length >= 1, 'text-ready event emitted'); assert.equal(event.events[0].controlled, false);
    assert.equal(event.events[0].detail.version, index.version); assert.equal(event.events[0].detail.textId, chosen['zh-Hant'].variant.textId);
    const cache = await waitCached(page, chosen['zh-Hant']);
    await context.setOffline(true); await page.reload(); assert.deepEqual(await article(page), online);
    return { event, cache, online, responses: page.qaResponses, pageErrors: page.qaErrors };
  });

  await testcase('first-install-rapid-navigation-retains-visible-article-offline', async () => {
    fault = { swDelay: 3500, delayedTextPath: index.texts[agama[0].variant.textId].path, textDelay: 1500 };
    const context = await newContext();
    await context.addInitScript(() => { window.qaTextReady = []; addEventListener('sutra-reader:text-ready', event => window.qaTextReady.push({ detail: event.detail, controlled: !!navigator.serviceWorker.controller })); });
    const page = await watchPage(context); await page.goto(`${ORIGIN}/sutra-reader/?lang=zh-Hant`);
    await page.locator('.topic-card').first().click();
    await page.locator('.entry-button').nth(0).click();
    await page.locator('.initial-loading').waitFor();
    await page.locator('#back-button').click();
    await page.locator('.entry-button').nth(1).click();
    const online = await article(page);
    assert.equal(new URL(page.url()).searchParams.get('entry'), agama[1].entry.id);
    await controlled(page);
    const event = await page.evaluate(() => window.qaTextReady);
    const cache = await waitCached(page, agama[1]);
    await context.setOffline(true); await page.reload(); assert.deepEqual(await article(page), online);
    return { online, event, cache };
  });

  for (const lang of ['zh-Hant','zh-Hans','en','ja']) {
    await testcase(`uncached-offline-localized-error-and-online-retry-${lang}`, async () => {
      const context = await newContext(), page = await watchPage(context);
      await page.goto(`${ORIGIN}/sutra-reader/?lang=${lang}`); await page.locator('.topic-card').first().waitFor(); await controlled(page);
      assert.equal(await cached(page, chosen[lang]), null);
      await context.setOffline(true); await page.goto(route(chosen[lang], lang));
      await page.locator('.error-panel').waitFor(); assert.equal(await page.locator('.scripture-unit').count(), 0);
      const offline = await page.locator('.error-panel').innerText();
      const expected = { 'zh-Hant': '這篇經文尚未下載', 'zh-Hans': '这篇经文尚未下载', en: 'This text has not been downloaded', ja: 'この経典は未保存です' }[lang];
      assert(offline.includes(expected), offline);
      await context.setOffline(false); await page.locator('.error-panel .primary-button').click();
      const recovered = await article(page), cache = await waitCached(page, chosen[lang]);
      return { lang, offline, recovered, cache, responses: page.qaResponses };
    });
  }

  await testcase('tampered-SHA-rejected-by-worker-no-stale-article-and-retry-recovers', async () => {
    const context = await newContext(), page = await watchPage(context);
    await page.goto(route(agama[0])); await article(page); await controlled(page); await waitCached(page, agama[0]);
    fault = { textPath: index.texts[agama[1].variant.textId].path, badSha: true };
    await page.goto(route(agama[1])); await page.locator('.error-panel').waitFor();
    assert.equal(await page.locator('.scripture-unit').count(), 0);
    assert(!(await page.locator('#content').innerText()).includes('QA-CORRUPT'));
    assert.equal(await cached(page, agama[1]), null);
    const badResponse = page.qaResponses.find(r => r.status === 502); assert(badResponse?.fromServiceWorker, 'actual SW rejects corrupted response with HTTP 502');
    fault = {}; await page.locator('.error-panel .primary-button').click();
    const recovered = await article(page); await waitCached(page, agama[1]);
    return { rejected: badResponse, recovered, responses: page.qaResponses };
  });

  await testcase('same-document-TOC-corrupt-transition-removes-old-article', async () => {
    const context = await newContext(), page = await watchPage(context);
    await page.goto(route(agama[0])); await article(page); await controlled(page); await waitCached(page, agama[0]);
    fault = { textPath: index.texts[agama[1].variant.textId].path, badSha: true };
    await page.locator('#toc-button').click();
    await page.locator('#toc-dialog .toc-links button').nth(1).click();
    await page.locator('.error-panel').waitFor();
    assert.equal(await page.locator('.scripture-unit').count(), 0); assert.equal(await page.locator('.scripture').count(), 0);
    assert(!(await page.locator('#content').innerText()).includes('QA-CORRUPT'));
    assert.equal(await cached(page, agama[1]), null);
    const rejected = page.qaResponses.find(r => r.status === 502); assert(rejected?.fromServiceWorker);
    fault = {}; await page.locator('.error-panel .primary-button').click(); const recovered = await article(page);
    return { sameDocumentNavigation: true, oldScriptureRemoved: true, rejected, recovered };
  });

  await testcase('body-version-mismatch-with-matching-checksum-rejected-by-worker', async () => {
    fault = { textPath: index.texts[agama[1].variant.textId].path, badVersion: true, updateSha: true };
    const context = await newContext(), page = await watchPage(context);
    await page.goto(`${ORIGIN}/sutra-reader/`); await page.locator('.topic-card').first().waitFor(); await controlled(page);
    await page.goto(route(agama[1])); await page.locator('.error-panel').waitFor();
    assert.equal(await page.locator('.scripture-unit').count(), 0); assert.equal(await cached(page, agama[1]), null);
    const response = page.qaResponses.find(r => r.status === 502); assert(response?.fromServiceWorker);
    return { fault: { badVersion: true, manifestChecksumMatchesBadBody: true }, rejected: response, error: await page.locator('.error-panel').innerText() };
  });

  await testcase('page-integrity-checks-with-service-workers-disabled', async () => {
    const evidence = [];
    for (const mutation of [{ badSha: true }, { badVersion: true, updateSha: true }]) {
      fault = { textPath: index.texts[agama[0].variant.textId].path, ...mutation };
      const context = await newContext({ serviceWorkers: 'block' });
      await context.addInitScript(() => { window.qaTextReady = []; addEventListener('sutra-reader:text-ready', event => window.qaTextReady.push(event.detail)); });
      const page = await watchPage(context);
      await page.goto(route(agama[0])); await page.locator('.error-panel').waitFor();
      assert.equal(await page.locator('.scripture-unit').count(), 0);
      assert(!(await page.locator('#content').innerText()).includes('QA-CORRUPT'));
      const textReadyEvents = await page.evaluate(() => window.qaTextReady); assert.deepEqual(textReadyEvents, []);
      evidence.push({ mutation, textReadyEvents, error: await page.locator('.error-panel').innerText(), responses: page.qaResponses });
      await context.close();
    }
    return evidence;
  });

  await testcase('new-index-version-cannot-display-old-cached-body', async () => {
    const context = await newContext(), page = await watchPage(context);
    await page.goto(`${ORIGIN}/sutra-reader/`); await page.locator('.topic-card').first().waitFor(); await controlled(page);
    await page.goto(route(agama[0])); const previous = await article(page); await waitCached(page, agama[0]);
    fault = { indexVersion: 'reader-qa-new-version' };
    await page.reload(); await page.locator('.error-panel').waitFor();
    assert.equal(await page.locator('.scripture-unit').count(), 0);
    const response = page.qaResponses.find(r => r.url.includes('reader-qa-new-version')); assert.equal(response?.status, 502);
    const staleCacheStillPresent = !!await cached(page, agama[0]); assert(staleCacheStillPresent);
    fault = {}; await page.reload(); const recovered = await article(page); assert.deepEqual(recovered, previous);
    return { previous, rejected: response, staleCacheStillPresent, recovered };
  });

  await testcase('deployment-retry-refreshes-catalog-and-old-memory-articles', async () => {
    const deployment = await nextDeployment(), evidence = [];
    for (const worker of [true, false]) {
      fault = {}; requestLedger = [];
      const context = await newContext(worker ? {} : { serviceWorkers: 'block' });
      await context.addInitScript(() => { window.qaTextReady = []; addEventListener('sutra-reader:text-ready', event => window.qaTextReady.push(event.detail)); });
      const page = await watchPage(context); await page.goto(route(agama[0]));
      const oldArticle = await article(page); assert(!(await page.locator('.scripture').innerText()).includes(DEPLOYMENT_MARKER));
      if (worker) { await controlled(page); await waitCached(page, agama[0]); }
      const deploymentStart = requestLedger.length; fault.deployment = deployment;
      await page.locator('#toc-button').click(); await page.locator('#toc-dialog .toc-links button').nth(1).click();
      await page.locator('.error-panel').waitFor(); const selectedRoute = page.url();
      assert.equal(await page.locator('.scripture-unit').count(), 0);
      await page.locator('.error-panel .primary-button').click(); const recovered = await article(page);
      assert.equal(page.url(), selectedRoute); assert((await page.locator('.scripture').innerText()).includes(DEPLOYMENT_MARKER));
      assert(requestLedger.slice(deploymentStart).some(r => r.path === '/sutra-reader/data/index.json'), 'Retry refreshes the catalog');
      const recoveredCache = worker ? await waitCached(page, agama[1], deployment.index) : null;
      await page.locator('#toc-button').click(); await page.locator('#toc-dialog .toc-links button').nth(0).click();
      await article(page); assert((await page.locator('.scripture').innerText()).includes(DEPLOYMENT_MARKER), 'Returning to an earlier text renders the new deployment rather than an old in-memory body');
      const revisitedCache = worker ? await waitCached(page, agama[0], deployment.index) : null;
      const events = await page.evaluate(() => window.qaTextReady); assert.equal(events.at(-1).version, deployment.index.version); assert.equal(events.at(-1).textId, agama[0].variant.textId);
      evidence.push({ worker, fixture: deployment.metadata, oldArticle, selectedRoute, recovered, recoveredCache, revisitedCache, events, deploymentRequests: requestLedger.slice(deploymentStart), responses: page.qaResponses });
      await context.close();
    }
    return evidence;
  });

  await testcase('deployment-retry-preserves-explicit-body-text-anchor-and-preferences', async () => {
    const deployment = await nextDeployment(), target = bilingual[1];
    const text = JSON.parse(deployment.texts.get(index.texts[target.variant.textId].path));
    const paragraphId = text.paragraphs[Math.floor(text.paragraphs.length / 2)].id, fraction = 0.25;
    const url = new URL(route(target, 'ja')); url.searchParams.set('body', 'en'); url.searchParams.set('p', paragraphId); url.searchParams.set('fraction', String(fraction)); url.searchParams.set('return', 'ag');
    fault = { deployOnTextRequest: deployment };
    const context = await newContext({ serviceWorkers: 'block' }), page = await watchPage(context);
    await page.goto(url.href); await page.locator('.error-panel').waitFor(); const selectedRoute = page.url();
    await page.locator('#appearance-button').click(); await page.locator('#appearance-dialog [data-value="24"]').click(); await page.locator('#appearance-dialog [data-value="night"]').click(); await page.locator('#appearance-dialog .icon-button').click();
    await page.locator('.error-panel .primary-button').click(); const recovered = await article(page);
    await page.waitForFunction(() => document.getElementById('reading-scroll').scrollTop > 0);
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(page.url(), selectedRoute); assert.equal(await page.locator('html').getAttribute('lang'), 'ja');
    assert.equal(await page.locator('.scripture .text-ja').count(), 0); assert(await page.locator('.scripture .text-en').count() > 0);
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'night');
    assert.equal(await page.locator('html').evaluate(el => el.style.getPropertyValue('--body-size')), '24px');
    const anchor = await page.evaluate(({ paragraphId, fraction }) => {
      const scroller = document.getElementById('reading-scroll'), node = [...document.querySelectorAll('[data-paragraph-id]')].find(el => el.dataset.paragraphId === paragraphId);
      const rect = node.getBoundingClientRect(); return { paragraphId, fraction, scrollTop: scroller.scrollTop, deltaPx: rect.top + fraction * rect.height - scroller.getBoundingClientRect().top - Math.min(90, scroller.clientHeight / 4) };
    }, { paragraphId, fraction }); assert(Math.abs(anchor.deltaPx) < 4, `restored paragraph anchor delta ${anchor.deltaPx}`);
    const sourceLinks = await page.locator('.article-heading .source-details a').evaluateAll(links => links.map(a => ({ label: a.textContent, href: a.href }))); assert(sourceLinks.length > 0);
    await page.locator('#toc-button').click(); assert.equal(await page.locator('#toc-dialog .toc-links button[aria-current="page"]').count(), 1);
    const tocCurrent = await page.locator('#toc-dialog .toc-links button[aria-current="page"]').innerText(); assert(tocCurrent.includes(target.entry.number || target.entry.id));
    return { fixture: deployment.metadata, selectedRoute, recovered, bodyLanguage: 'en', uiLanguage: 'ja', font: '24px', theme: 'night', anchor, sourceLinks, tocCurrent, requests: requestLedger, responses: page.qaResponses };
  });

  await testcase('catalog-network-error-retry-source-only-route-and-library', async () => {
    const deployment = await nextDeployment(); fault = { deployment, indexFailures: 1 };
    const context = await newContext({ serviceWorkers: 'block' }), page = await watchPage(context);
    const only = index.topics.flatMap(topic => topic.entries.map(entry => ({ topic, entry }))).find(item => !item.entry.variants.length); assert(only);
    const url = `${ORIGIN}/sutra-reader/?${new URLSearchParams({ lang: 'en', topic: only.topic.id, entry: only.entry.id })}`;
    await page.goto(url); await page.locator('.error-panel').waitFor(); const initialError = await page.locator('.error-panel').innerText();
    await page.locator('.error-panel .primary-button').click(); await page.locator('.missing-panel').waitFor();
    assert.equal(page.url(), url); assert.equal(await page.locator('.scripture-unit').count(), 0);
    const sourceLinks = await page.locator('.source-details a').evaluateAll(links => links.map(a => ({ label: a.textContent, href: a.href }))); assert(sourceLinks.length > 0);
    await page.locator('#toc-button').click(); await page.locator('#toc-dialog button').filter({ hasText: 'All topics' }).click(); await page.locator('.topic-card').first().waitFor();
    assert.equal(await page.locator('.topic-card').count(), 14); assert.equal(page.qaResponses.length, 0);
    const retryRecovery = { selectedRoute: url, initialError, sourceLinks, libraryTopics: 14, articleRequests: 0, requests: [...requestLedger] };
    await context.close();
    fault = { deployment, indexFailures: 1 }; requestLedger = [];
    const directContext = await newContext({ serviceWorkers: 'block' }), directPage = await watchPage(directContext);
    await directPage.goto(url); await directPage.locator('.error-panel').waitFor();
    await directPage.locator('.error-panel .secondary-button').click(); await directPage.locator('.topic-card').first().waitFor();
    assert.equal(await directPage.locator('.topic-card').count(), 14); assert.equal(directPage.qaResponses.length, 0);
    const directUrl = new URL(directPage.url()); assert.equal(directUrl.searchParams.get('topic'), null); assert.equal(directUrl.searchParams.get('entry'), null); assert.equal(directUrl.searchParams.get('lang'), 'en');
    return { fixture: deployment.metadata, retryRecovery, directAllTopicsRecovery: { url: directPage.url(), libraryTopics: 14, articleRequests: 0, requests: requestLedger } };
  });

  await testcase('blocked-storage-and-registration-graceful-online-reading', async () => {
    const context = await newContext();
    await context.addInitScript(() => {
      const denied = () => { throw new DOMException('Storage blocked for QA', 'SecurityError'); };
      for (const key of ['localStorage','sessionStorage']) Object.defineProperty(window, key, { get: denied, configurable: true });
      if (navigator.serviceWorker) Object.defineProperty(navigator.serviceWorker, 'register', { value: () => Promise.reject(new DOMException('Registration blocked for QA', 'SecurityError')) });
      if (window.caches) for (const key of ['open','match','keys']) Object.defineProperty(window.caches, key, { value: () => Promise.reject(new DOMException('Cache Storage blocked for QA', 'SecurityError')) });
    });
    const page = await watchPage(context); await page.goto(route(chosen.en, 'en')); const online = await article(page);
    await page.locator('#appearance-button').click();
    await page.locator('[data-value="24"]').click();
    assert.equal(await page.locator('html').evaluate(el => el.style.getPropertyValue('--body-size')), '24px');
    assert.deepEqual(page.qaErrors, []);
    return { online, changedFontWithoutStorage: '24px', controller: await page.evaluate(() => navigator.serviceWorker?.controller?.scriptURL || null), pageErrors: page.qaErrors };
  });

  await testcase('worker-text-cache-quota-write-denial-preserves-online-reading', async () => {
    fault = { quotaTextWrites: true };
    const context = await newContext(), page = await watchPage(context);
    await page.goto(`${ORIGIN}/sutra-reader/`); await page.locator('.topic-card').first().waitFor(); const registration = await controlled(page);
    await page.goto(route(chosen.en, 'en')); const online = await article(page);
    assert(page.qaResponses.some(response => response.status === 200 && response.fromServiceWorker));
    assert.equal(await cached(page, chosen.en), null);
    await context.setOffline(true); await page.reload(); await page.locator('.error-panel').waitFor();
    assert((await page.locator('.error-panel').innerText()).includes('This text has not been downloaded'));
    await context.setOffline(false); await page.locator('.error-panel .primary-button').click(); assert.deepEqual(await article(page), online);
    assert.deepEqual(page.qaErrors, []);
    return { registration, online, injection: 'Cache.prototype.put rejects QuotaExceededError for /sutra-reader/data/texts/ only', textCacheEntry: null, offlineUncachedErrorShown: true, onlineRetryRecovered: true, responses: page.qaResponses, pageErrors: page.qaErrors };
  });

  await testcase('worker-scope-excludes-actual-game-and-antigravity-clients', async () => {
    const context = await newContext(), reader = await watchPage(context);
    await reader.goto(`${ORIGIN}/sutra-reader/`); await reader.locator('.topic-card').first().waitFor(); const registration = await controlled(reader);
    const evidence = [];
    for (const target of ['/game/?screen=title','/game_antigravity/?screen=title']) {
      const page = await watchPage(context); let serviceWorkerResponses = 0;
      page.on('response', response => { if (response.fromServiceWorker()) serviceWorkerResponses++; });
      await page.goto(`${ORIGIN}${target}`, { waitUntil: 'domcontentloaded', timeout: 20000 });
      const controller = await page.evaluate(() => navigator.serviceWorker?.controller?.scriptURL || null);
      assert.equal(controller, null); assert.equal(serviceWorkerResponses, 0);
      evidence.push({ target, controller, serviceWorkerResponses }); await page.close();
    }
    return { registration, evidence };
  });

  await testcase('four-localized-manifests-start-urls-and-icons-valid-offline-shells', async () => {
    const context = await newContext(), page = await watchPage(context);
    await page.goto(`${ORIGIN}/sutra-reader/`); await page.locator('.topic-card').first().waitFor(); await controlled(page);
    const evidence = [];
    for (const lang of ['zh-Hant','zh-Hans','en','ja']) {
      const suffix = { 'zh-Hant': '', 'zh-Hans': '.zh-Hans', en: '.en', ja: '.ja' }[lang];
      const manifest = JSON.parse(await fs.readFile(path.join(ROOT, `sutra-reader/manifest${suffix}.webmanifest`)));
      assert.equal(manifest.lang, lang); assert.equal(manifest.scope, '/sutra-reader/'); assert.equal(manifest.display, 'standalone');
      assert.equal(new URL(manifest.start_url, ORIGIN).searchParams.get('lang'), lang);
      const icons = [];
      for (const icon of manifest.icons) {
        const bytes = await fs.readFile(path.join(ROOT, new URL(icon.src, `${ORIGIN}/sutra-reader/manifest${suffix}.webmanifest`).pathname));
        assert.equal(bytes.subarray(1,4).toString(), 'PNG');
        const dimensions = `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`; assert.equal(dimensions, icon.sizes); icons.push({ src: icon.src, dimensions, bytes: bytes.length });
      }
      await context.setOffline(true); await page.goto(`${ORIGIN}${manifest.start_url}`);
      await page.locator('.topic-card').first().waitFor(); assert.equal(await page.locator('.topic-card').count(), 14);
      const actualManifest = await page.locator('#reader-manifest').getAttribute('href');
      assert.equal(new URL(actualManifest, page.url()).pathname, `/sutra-reader/manifest${suffix}.webmanifest`);
      const offlineManifest = await page.evaluate(async href => { const r = await fetch(href); return { status: r.status, manifest: await r.json() }; }, actualManifest);
      assert.equal(offlineManifest.status, 200); assert.equal(offlineManifest.manifest.lang, lang);
      evidence.push({ lang, manifest: actualManifest, startUrl: manifest.start_url, offlineTopics: 14, icons });
      await context.setOffline(false);
    }
    return evidence;
  });

  await testcase('cover-cache-only-manifest-exact-paths-no-other-images', async () => {
    const context = await newContext(), page = await watchPage(context);
    await page.goto(`${ORIGIN}/sutra-reader/`); await page.locator('.topic-card').first().waitFor(); await controlled(page); await page.reload();
    const cover = new URL(index.topics[0].image, ORIGIN).href;
    await page.evaluate(async url => { const img = new Image(); img.src = url; document.body.append(img); await img.decode(); }, cover);
    await page.waitForFunction(async url => !!await caches.match(url), cover);
    const foreign = `${ORIGIN}/game/icons/icon-192.png`;
    await page.evaluate(async url => { const img = new Image(); img.src = url; document.body.append(img); await img.decode(); }, foreign);
    const cacheKeys = await page.evaluate(async () => Object.fromEntries(await Promise.all((await caches.keys()).filter(name => name.includes('covers')).map(async name => [name, (await (await caches.open(name)).keys()).map(request => request.url)]))));
    const allowed = new Set(index.topics.map(topic => new URL(topic.image, ORIGIN).href));
    const keys = Object.values(cacheKeys).flat(); assert(keys.includes(cover)); assert(!keys.includes(foreign)); assert(keys.every(url => allowed.has(url)));
    return { cover, foreign, cacheKeys };
  });
} finally {
  for (const context of [...contexts]) await context.close();
  await browser?.close(); await new Promise(resolve => server.close(resolve));
  report.completedAt = new Date().toISOString(); report.sourceHashesAfter = await sourceHashes();
  report.sourceChangedDuringRun = JSON.stringify(report.sourceHashesBefore) !== JSON.stringify(report.sourceHashesAfter);
  report.summary = { passed: report.cases.filter(c => c.status === 'PASS').length, failed: report.cases.filter(c => c.status === 'FAIL').length };
  await save(); console.log(JSON.stringify({ reportPath, ...report.summary, sourceChangedDuringRun: report.sourceChangedDuringRun }));
}
process.exitCode = report.summary.failed ? 1 : 0;
