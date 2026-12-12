#!/usr/bin/env node
// Actual hosted-reader integration. Seed review eligibility, then use trusted UI
// input for overview, book entry, scripture, paging, rotation and map return.
// Default: 4 languages × 14 books × 2 viewports = 112 cases. No physical Safari claim.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CATALOG } from '../play/collection/catalog.js';
import { STORY_SCENES } from '../play/story/data.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const SUPPORTED = ['zh-Hant', 'zh-Hans', 'en', 'ja'];
const sourceScenes = { mindfulness: 'S05', 'four-jhanas': 'S06', 'seven-factors': 'S03' };
const commaList = value => value.split(',').map(item => item.trim()).filter(Boolean);
function parseArgs() {
  const options = {
    baseURL: process.env.SUTRAZEN_BASE_URL || 'http://127.0.0.1:3074',
    output: process.env.SUTRAZEN_DIALOG_OUTPUT || `/tmp/sutrazen-scripture-dialogs-${Date.now()}`,
    langs: SUPPORTED, topics: CATALOG.map(book => book.id), viewports: null,
    expectedVersion: 'game-playtest-20261212-1',
  };
  const names = { '--base-url': 'baseURL', '--output': 'output', '--langs': 'langs', '--topics': 'topics', '--viewports': 'viewports', '--expected-version': 'expectedVersion' };
  for (let index = 2; index < process.argv.length; index++) {
    const [flag, inline] = process.argv[index].split(/=(.*)/s);
    if (flag === '--help') {
      console.log('Usage: node scripts/check-game-scripture-dialogs.mjs [--base-url URL] [--output DIR] [--langs zh-Hant,zh-Hans,en,ja] [--topics book-id,...] [--viewports 393x852,852x393] [--expected-version TOKEN|none]\nSmoke: --langs en --topics five-aggregates --viewports 852x393\nPLAYWRIGHT_MODULE and SUTRAZEN_BROWSER_PATH may select an installed runtime.');
      process.exit(0);
    }
    assert(names[flag], `Unknown option: ${flag}`);
    const value = inline ?? process.argv[++index];
    assert(value && !value.startsWith('--'), `Missing value for ${flag}`);
    options[names[flag]] = ['langs', 'topics', 'viewports'].includes(names[flag]) ? commaList(value) : value;
  }
  assert(options.langs.every(lang => SUPPORTED.includes(lang)), 'Unsupported language');
  assert(options.topics.every(id => CATALOG.some(book => book.id === id)), 'Unknown topic ID');
  options.baseURL = options.baseURL.replace(/\/$/, '');
  if (options.viewports) options.viewports = options.viewports.map(value => {
    const match = /^(\d+)x(\d+)$/.exec(value);
    assert(match && Number(match[1]) >= 250 && Number(match[2]) >= 250, `Invalid viewport: ${value}`);
    return { width: Number(match[1]), height: Number(match[2]) };
  });
  options.output = path.resolve(options.output);
  if (fs.existsSync(path.join(options.output, 'results.json'))) options.output = path.join(options.output, `run-${Date.now()}`);
  fs.mkdirSync(options.output, { recursive: true });
  return options;
}
async function playwrightRuntime() {
  if (process.env.PLAYWRIGHT_MODULE) {
    const module = process.env.PLAYWRIGHT_MODULE;
    return import(path.isAbsolute(module) ? pathToFileURL(module).href : module);
  }
  try { return await import('playwright'); } catch (error) {
    // Environment fallback only; the project does not depend on these locations.
    const fallback = '/opt/codex/cua_node/lib/node_modules/playwright/index.mjs';
    if (fs.existsSync(fallback)) return import(pathToFileURL(fallback).href);
    throw new Error(`Install playwright or set PLAYWRIGHT_MODULE. ${error.message}`);
  }
}
const options = parseArgs();
const catalogURL = new URL('../play/collection/catalog.js', import.meta.url);
const files = ['reader-layout.js', 'game_antigravity/reader.js', 'game_antigravity/reader-host.js', 'game_antigravity/app.js', 'game_antigravity/reader.css', ...CATALOG.map(book => path.relative(ROOT, fileURLToPath(new URL('index.html', new URL(book.reader, catalogURL)))))];
const report = {
  startedAt: new Date().toISOString(), scope: 'Actual AG persistent hosted readers; Chromium touch viewport simulation, not physical Safari. Review eligibility seeded; source text and game completion are not edited.',
  options, sources: Object.fromEntries(files.map(file => [file, crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, file))).digest('hex')])),
  cases: [], pageErrors: [], httpErrors: [], requestFailures: [], setupErrors: [],
};
const flush = () => fs.writeFileSync(path.join(options.output, 'results.json'), JSON.stringify(report, null, 2) + '\n');
const waitFrames = (frame, count) => frame.evaluate(async count => { for (let index = 0; index < count; index++) await new Promise(requestAnimationFrame); }, count);
const readerState = frame => frame.evaluate(() => window.SutraZenAntigravityReader.getState());
let browser, failureScreenshots = 0;
async function worldReady(page) {
  await page.waitForFunction(() => window.SutraZenAntigravityApp?.getState().worldReady, null, { timeout: 120000 });
}
async function noParentModal(page) {
  assert.deepEqual(await page.locator('dialog[open]').evaluateAll(nodes => nodes.map(node => node.id)), []);
  assert(await page.locator('#ag-hosted-view').evaluate(node => document.elementFromPoint(innerWidth / 2, innerHeight / 2) === node), 'Parent layer blocks hosted reader');
}
async function openBook(page, book) {
  await page.locator('#ag-btn-overview').tap();
  await page.locator('#ag-overview-dialog[open]').waitFor();
  const node = page.locator(`#ag-overview-dialog [data-book-id="${book.id}"][data-dharma-destination]:visible`).first();
  await node.scrollIntoViewIfNeeded();
  await node.tap();
  await page.locator('#map-review').tap();
  const iframe = await page.locator('#ag-hosted-view').elementHandle();
  const frame = await iframe.contentFrame();
  await frame.waitForFunction(() => window.SutraZenAntigravityReader, null, { timeout: 45000 });
  assert.equal((await readerState(frame)).bookId, book.id);
  const url = new URL(await iframe.getAttribute('src'), page.url());
  if (options.expectedVersion !== 'none') assert.equal(url.searchParams.get('v'), options.expectedVersion, 'Hosted reader cache cohort');
  await noParentModal(page);
  return { frame, iframe, url: url.href };
}
async function selectSourcePage(frame, book) {
  const scene = sourceScenes[book.id];
  if (scene) {
    const child = await (await frame.locator('#ag-reader-frame').elementHandle()).contentFrame();
    const option = await child.locator('#page-select').evaluate((select, scene) => [...select.options].findIndex(option => option.value === scene), scene);
    assert(option >= 0, `Authored source scene missing: ${book.id}/${scene}`);
    await frame.locator('#ag-reader-toc-btn').tap();
    await frame.locator('#ag-toc-list .ag-toc-item').nth(option).tap();
    await child.waitForFunction(scene => document.querySelector('#page-select').value === scene, scene);
    // The native select changes before the outer AG reader's queued frame sync.
    await waitFrames(frame, 4);
  }
  for (let attempt = 0; attempt < 30; attempt++) {
    if (await frame.locator('#ag-scripture-band').isVisible()) return;
    const before = (await readerState(frame)).index;
    await frame.locator('#ag-next').tap();
    await frame.waitForFunction(index => window.SutraZenAntigravityReader.getState().index > index, before);
  }
  throw new Error(`No scripture at selected authored page: ${book.id}`);
}
async function openSheet(page, frame) {
  await frame.locator('#ag-scripture-band').tap();
  await frame.locator('#ag-scripture-sheet[open]').waitFor();
  await noParentModal(page);
  assert(await frame.locator('#ag-sheet-close').evaluate(node => {
    const rect = node.getBoundingClientRect(), hit = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);
    return rect.top >= 0 && rect.bottom <= innerHeight + 1 && (hit === node || node.contains(hit));
  }), 'Close control is outside viewport or blocked');
}
async function sourceStability(frame) {
  return frame.evaluate(async () => {
    const body = document.querySelector('#ag-sheet-verse'), first = body.firstChild, source = document.querySelector('#ag-sheet-source'), close = document.querySelector('#ag-sheet-close'), inner = document.querySelector('#ag-reader-frame');
    const native = inner.contentDocument, expectedHTML = (native.querySelector('#dialog-verse')?.innerHTML?.trim() || native.querySelector('#verse')?.innerHTML || '').trim();
    const actualHTML = body.innerHTML.trim(), beforeText = body.textContent;
    let mutations = 0;
    const observer = new MutationObserver(records => { mutations += records.length; });
    observer.observe(body, { childList: true, characterData: true, subtree: true });
    for (let index = 0; index < 24; index++) await new Promise(requestAnimationFrame);
    observer.disconnect();
    return { expectedHTML, actualHTML, textLength: beforeText.trim().length, mutations, sameText: body.textContent === beforeText,
      sameNodes: first === body.firstChild && source === document.querySelector('#ag-sheet-source') && close === document.querySelector('#ag-sheet-close') && inner === document.querySelector('#ag-reader-frame'),
      scrollHeight: body.scrollHeight, clientHeight: body.clientHeight, sourceHref: source.href };
  });
}
async function closeSheet(frame, method) {
  if (method === 'x') await frame.locator('#ag-sheet-close').tap();
  else if (method === 'continue') await frame.locator('#ag-sheet-done').tap();
  else await frame.page().keyboard.press('Escape');
  await frame.locator('#ag-scripture-sheet').waitFor({ state: 'hidden' });
  // Native focus can briefly remain on a just-closed button until the next paint.
  await waitFrames(frame, 8);
  const focus = await frame.evaluate(() => ({ activeId: document.activeElement?.id || '', activeTag: document.activeElement?.tagName, inClosedSheet: Boolean(document.activeElement?.closest('#ag-scripture-sheet:not([open])')), openDialogs: [...document.querySelectorAll('dialog[open]')].map(node => node.id) }));
  assert.equal(focus.inClosedSheet, false, 'Focus remains inside a closed scripture sheet');
  assert.deepEqual(focus.openDialogs, []);
  return focus;
}
async function checkBook(page, book, lang, viewport) {
  const parentOrigin = await page.evaluate(() => performance.timeOrigin);
  const { frame, iframe, url } = await openBook(page, book);
  assert.equal((await readerState(frame)).lang, lang);
  await selectSourcePage(frame, book);
  const startIndex = (await readerState(frame)).index;
  await openSheet(page, frame);
  const content = await sourceStability(frame);
  assert(content.textLength > 0);
  assert.equal(content.actualHTML, content.expectedHTML, 'Full native scripture HTML must be retained');
  assert.equal(content.mutations, 0);
  assert(content.sameNodes && content.sameText);
  await page.keyboard.press('ArrowRight');
  assert.equal((await readerState(frame)).index, startIndex, 'Modal must block underlying paging');
  let scrollTop = 0;
  if (content.scrollHeight > content.clientHeight + 1) {
    await frame.locator('#ag-sheet-verse').hover();
    await page.mouse.wheel(0, 900);
    await frame.waitForTimeout(100);
    scrollTop = await frame.locator('#ag-sheet-verse').evaluate(node => node.scrollTop);
    assert(scrollTop > 0, 'Long source must scroll');
  }
  const closures = { x: await closeSheet(frame, 'x') };
  await frame.locator('#ag-next').tap();
  await frame.waitForFunction(index => window.SutraZenAntigravityReader.getState().index === index + 1, startIndex);
  await frame.locator('#ag-prev').tap();
  await frame.waitForFunction(index => window.SutraZenAntigravityReader.getState().index === index, startIndex);
  for (const method of ['continue', 'escape']) { await openSheet(page, frame); closures[method] = await closeSheet(frame, method); }
  await openSheet(page, frame);
  await page.setViewportSize({ width: viewport.height, height: viewport.width });
  await waitFrames(frame, 24);
  assert.equal(await frame.locator('#ag-sheet-verse').evaluate(node => node.innerHTML.trim()), content.actualHTML, 'Rotation must retain full source');
  closures.rotation = await closeSheet(frame, 'continue');
  await frame.locator('#ag-next').tap();
  await frame.waitForFunction(index => window.SutraZenAntigravityReader.getState().index === index + 1, startIndex);
  await frame.locator('#ag-prev').tap();
  await frame.waitForFunction(index => window.SutraZenAntigravityReader.getState().index === index, startIndex);
  assert(await page.locator('#ag-hosted-view').evaluate((node, original) => node === original, iframe), 'Hosted reader iframe replaced during source interaction');
  await page.setViewportSize(viewport);
  await frame.locator('#ag-reader-back').tap();
  await page.locator('#ag-hosted-view').waitFor({ state: 'detached' });
  await page.waitForFunction(() => window.SutraZenAntigravityApp.getState().inWorld);
  assert.equal(await page.evaluate(() => performance.timeOrigin), parentOrigin, 'Main AG document must persist');
  assert.equal(await page.locator('#ag-btn-overview').evaluate(node => !node.closest('[inert]')), true);
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('sutrazen.play.collection.v1')).completed), CATALOG.map(book => book.id));
  return { hostedURL: url, readerIndex: startIndex, sourceScene: sourceScenes[book.id] || null, content, scrollTop, closures, rotationRetainsSource: true, parentPersists: true };
}

flush();
try {
  const { chromium } = await playwrightRuntime();
  const executablePath = process.env.SUTRAZEN_BROWSER_PATH || (fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
  browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--disk-cache-size=1', '--media-cache-size=1', '--disable-gpu-shader-disk-cache'] });
  for (const lang of options.langs) {
    const viewports = options.viewports || (lang === 'ja' ? [{ width: 820, height: 1180 }, { width: 1180, height: 820 }] : [{ width: 393, height: 852 }, { width: 852, height: 393 }]);
    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport, hasTouch: true, deviceScaleFactor: 1, serviceWorkers: 'block' });
      try {
        await context.addInitScript(({ ids, seen, lang }) => {
          if (sessionStorage.getItem('scripture-dialog-qa-seeded')) return;
          localStorage.clear(); sessionStorage.clear();
          localStorage.setItem('sutrazen.play.collection.v1', JSON.stringify({ version: 1, positionsRevision: 2, positions: {}, completed: ids, activeBook: ids.at(-1) }));
          localStorage.setItem('sutrazen.play.story.v1', JSON.stringify({ version: 1, seenSceneIds: seen }));
          localStorage.setItem('sutrazen.ag.prefs.v1', JSON.stringify({ lang, sfx: false, joystick: false, readerFit: 'contain' }));
          localStorage.setItem('sutrazen.play.music.settings.v1', JSON.stringify({ version: 1, enabled: false }));
          sessionStorage.setItem('scripture-dialog-qa-seeded', '1');
        }, { ids: CATALOG.map(book => book.id), seen: Object.keys(STORY_SCENES), lang });
        const page = await context.newPage();
        page.on('pageerror', error => { report.pageErrors.push({ lang, viewport, url: page.url(), message: String(error) }); flush(); });
        page.on('response', response => { if (response.url().startsWith(options.baseURL) && response.status() >= 400) { report.httpErrors.push({ lang, viewport, status: response.status(), url: response.url() }); flush(); } });
        page.on('requestfailed', request => { report.requestFailures.push({ url: request.url(), error: request.failure()?.errorText }); });
        await page.goto(options.baseURL + '/game_antigravity/#map', { waitUntil: 'domcontentloaded' });
        await worldReady(page);
        for (const book of CATALOG.filter(book => options.topics.includes(book.id))) {
          const row = { lang, book: book.id, viewport, result: 'running' };
          report.cases.push(row); flush();
          const errorStart = report.pageErrors.length, httpStart = report.httpErrors.length;
          try {
            Object.assign(row, await checkBook(page, book, lang, viewport));
            assert.equal(report.pageErrors.length, errorStart, 'Unexpected page error');
            assert.equal(report.httpErrors.length, httpStart, 'Unexpected same-origin HTTP error');
            row.result = 'pass';
          } catch (error) {
            row.result = 'fail'; row.error = String(error.stack || error);
            if (failureScreenshots++ < 3) { row.screenshot = `FAIL-${lang}-${book.id}-${viewport.width}x${viewport.height}.png`; await page.screenshot({ path: path.join(options.output, row.screenshot) }).catch(() => {}); }
            // The failure remains recorded. Reload only to continue later cases.
            await page.setViewportSize(viewport);
            await page.goto(options.baseURL + '/game_antigravity/#map', { waitUntil: 'domcontentloaded' });
            await worldReady(page);
          }
          flush(); console.log(row.result.toUpperCase(), lang, book.id, `${viewport.width}x${viewport.height}`);
        }
      } catch (error) { report.setupErrors.push({ lang, viewport, error: String(error.stack || error) }); flush(); }
      finally { await context.close(); }
    }
  }
  report.unexpectedRequestFailures = report.requestFailures.filter(item => !(/\/play\/audio\/assets\/.*\.mp3/.test(item.url) && item.error === 'net::ERR_ABORTED'));
  report.result = report.cases.length > 0 && report.cases.every(row => row.result === 'pass') && !report.pageErrors.length && !report.httpErrors.length && !report.setupErrors.length && !report.unexpectedRequestFailures.length ? 'pass' : 'fail';
  process.exitCode = report.result === 'pass' ? 0 : 1;
} catch (error) { report.result = 'fail'; report.error = String(error.stack || error); process.exitCode = 1; }
finally { await browser?.close(); report.finishedAt = new Date().toISOString(); flush(); console.log(`Report: ${path.join(options.output, 'results.json')}`); }
