#!/usr/bin/env node
/**
 * Repeatable guide/book browser checks. Start a static server at the repo root.
 *
 * node scripts/check-guide-readers.mjs --base-url http://127.0.0.1:3074
 * node scripts/check-guide-readers.mjs --smoke --base-url http://127.0.0.1:3074
 *
 * Default: 14 guides x four languages, 14 native books x four languages,
 * responsive/locale checks, and native book source protection. Original
 * guide prose/quotes are parsed from `git show 00ca93cf:<topic>/index.html` in
 * an inert DOMParser; no copied historical HTML or private artifacts are used.
 *
 * Options: --suite all|guides|books|targeted|locale; --topics comma,separated,ids;
 * --langs zh-Hant,zh-Hans,en,ja; --baseline git-ref; --output directory;
 * --screenshots. --smoke runs one English Five Aggregates guide case only.
 * Environment: GUIDE_QA_BASE_URL, GUIDE_QA_OUTPUT, GUIDE_QA_BASELINE,
 * PLAYWRIGHT_MODULE (package name or index.mjs path), CHROMIUM_EXECUTABLE.
 * Reports describe only the selected checks actually executed. Chromium
 * viewport simulation does not establish physical Safari/PWA behavior.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const at = args.indexOf('--' + name);
  if (at < 0) return fallback;
  if (!args[at + 1] || args[at + 1].startsWith('--')) throw Error('--' + name + ' requires a value');
  return args[at + 1];
};
const smoke = args.includes('--smoke');
const BASE = new URL(option('base-url', process.env.GUIDE_QA_BASE_URL || 'http://127.0.0.1:3074')).origin;
const OUTPUT = path.resolve(option('output', process.env.GUIDE_QA_OUTPUT || path.join(os.tmpdir(), 'sutrazen-guide-readers-qa')));
const BASELINE = option('baseline', process.env.GUIDE_QA_BASELINE || '00ca93cf');
const SUITE = smoke ? 'guides' : option('suite', 'all');
const LANGS = smoke ? ['en'] : option('langs', 'zh-Hant,zh-Hans,en,ja').split(',');
const assets = JSON.parse(fs.readFileSync(path.join(ROOT, 'guide-book-assets.json')));
const IDS = smoke ? ['five-aggregates'] : option('topics', Object.keys(assets.books).join(',')).split(',');
if (!['all', 'guides', 'books', 'targeted', 'locale'].includes(SUITE)) throw Error('Invalid --suite');
if (IDS.some(id => !Object.hasOwn(assets.books, id))) throw Error('Unknown --topics ID');
if (LANGS.some(lang => !['zh-Hant', 'zh-Hans', 'en', 'ja'].includes(lang))) throw Error('Unsupported --langs value');
fs.mkdirSync(OUTPUT, {recursive: true});
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const gitFile = name => execFileSync('git', ['show', `${BASELINE}:${name}`], {cwd: ROOT, maxBuffer: 16 * 1024 * 1024});
const report = {
  timestamp: new Date().toISOString(), baseURL: BASE, baseline: BASELINE,
  selection: {suite: SUITE, topics: IDS, languages: LANGS, smoke},
  scope: 'Chromium guide phone 393x852; native book 1180x820; targeted phone/iPad viewports. No physical Safari, native pinch, or installed PWA claim.',
  assetVersion: assets.version,
  sourceHashes: Object.fromEntries(['guide-reader.js', 'guide-reader.css', 'guide-book-assets.json', 'reader-layout.js'].map(name => [name, sha(fs.readFileSync(path.join(ROOT, name)))])),
  guideCases: [], bookCases: [], targetedChecks: [], sourceChecks: [], errors: [],
};
const check = (list, name, pass, detail = {}) => {
  list.push({name, pass: Boolean(pass), ...detail});
  if (!pass) console.error('FAIL:', name);
};
let playwright;
try { playwright = await import(process.env.PLAYWRIGHT_MODULE || 'playwright'); }
catch (error) {
  if (process.env.PLAYWRIGHT_MODULE) throw error;
  try { playwright = await import('/opt/codex/cua_node/lib/node_modules/playwright/index.mjs'); }
  catch { throw Error('Install Playwright or set PLAYWRIGHT_MODULE to its index.mjs path.'); }
}
const browser = await playwright.chromium.launch({
  headless: true, executablePath: process.env.CHROMIUM_EXECUTABLE || '/usr/bin/chromium',
  args: ['--no-sandbox', '--disk-cache-size=1', '--media-cache-size=1'],
});
const newContext = viewport => browser.newContext({viewport, serviceWorkers: 'block'});
async function newPage(context, detail = {}) {
  const page = await context.newPage();
  page.on('pageerror', error => report.errors.push({...detail, error: String(error)}));
  // External video playback is outside this runner's interface/content scope.
  await page.route('**/*youtube*/**', route => route.fulfill({status: 200, contentType: 'text/html', body: ''}));
  return page;
}
async function loadGuide(page, id, lang) {
  await page.goto(`${BASE}/${id}/?lang=${lang}`);
  await page.waitForSelector('#guide-language');
  await page.waitForFunction(() => document.querySelector('.book-cover img')?.complete && document.querySelector('.book-cover img')?.naturalWidth > 2000);
  await page.waitForTimeout(60);
}
// The same inert DOM extraction is used for historical HTML and rendered guides.
// Exclusions identify localized interface/preview copy; analytical/source prose
// and all canonical blockquotes remain subject to exact whitespace-normalized comparison.
function textSnapshot({html, base}) {
  const doc = html === null ? document : new DOMParser().parseFromString(html, 'text/html');
  const normalize = value => value.replace(/\s+/gu, ' ').trim();
  return {
    paragraphs: [...doc.querySelectorAll('p')].filter(p => !p.closest('.book-preview') && p.id !== 'guide-original-language-note' && !(p.classList.contains('eyebrow') && (p.parentElement.tagName === 'MAIN' || p.parentElement.classList.contains('page-intro')))).map(p => normalize(p.textContent)),
    quotes: [...doc.querySelectorAll('blockquote')].map(p => normalize(p.textContent)),
    bookLinks: [...doc.querySelectorAll('a[href]')].filter(link => new URL(link.getAttribute('href'), base).pathname.includes('/book/')).map(link => link.getAttribute('href')),
  };
}
const equal = (left, right) => JSON.stringify(left) === JSON.stringify(right);
async function runGuides() {
  const context = await newContext({width: 393, height: 852});
  const parser = await newPage(context);
  for (const id of IDS) {
    const baseline = await parser.evaluate(textSnapshot, {html: gitFile(`${id}/index.html`).toString(), base: `${BASE}/${id}/`});
    for (const lang of LANGS) {
      const page = await newPage(context, {suite: 'guides', id, lang});
      try {
        await loadGuide(page, id, lang);
        const original = await page.evaluate(textSnapshot, {html: null, base: page.url()});
        const state = await page.evaluate(() => {
          const image = document.querySelector('.book-cover img'), r = image.getBoundingClientRect();
          const select = document.querySelector('#guide-language'), sr = select.getBoundingClientRect();
          const note = document.querySelector('#guide-original-language-note');
          return {lang: document.documentElement.lang, selection: select.value, selectLabel: select.getAttribute('aria-label'), title: document.title, heading: document.querySelector('h1').textContent, sourceHeading: document.querySelector('#source-heading,#sources-heading,#sources > h2,#sources-view .source-intro h2')?.textContent, action: document.querySelector('.book-cover-action').textContent.trim(), image: {src: image.currentSrc, x: r.x, right: r.right, ratio: r.width / r.height}, note: {text: note?.textContent, hidden: note?.hidden}, docWidth: document.documentElement.scrollWidth, viewport: innerWidth, select: {x: sr.x, right: sr.right}, bodyLanguage: document.querySelector('main')?.lang, sourceActions: [...document.querySelectorAll('.source-actions .source-button > span')].map(n => n.textContent)};
        });
        const topic = assets.books[id], image = new URL(state.image.src);
        const action = {'zh-Hant': '開始翻閱', 'zh-Hans': '开始翻阅', en: 'Open the picture book', ja: '絵本を読む'}[lang];
        const sourceHeading = {'zh-Hans': '阅读原经｜经典出处与原文对读', en: 'Read the scriptures · Sources and parallel texts', ja: '経典を読む · 出典と原文の対照'}[lang];
        const heading = {'zh-Hans': topic.title[lang], en: topic.title[lang] + ' · Topic guide', ja: topic.title[lang] + ' · テーマガイド'}[lang];
        const checks = {
          language: state.lang === lang && state.selection === lang && Boolean(state.selectLabel),
          uiText: state.action === action && (lang === 'zh-Hant' || state.heading === heading && state.sourceHeading === sourceHeading && state.title.includes(topic.title[lang])),
          sourceActions: lang !== 'en' || state.sourceActions.every(label => !/\p{Script=Han}/u.test(label)),
          cover: image.pathname + image.search === topic.image && Math.abs(state.image.ratio - topic.width / topic.height) < .01,
          noOverflow: state.docWidth <= state.viewport + 1 && state.image.x >= 0 && state.image.right <= state.viewport + 1 && state.select.x >= 0 && state.select.right <= state.viewport + 1,
          originalNotice: state.note.hidden === (lang === 'zh-Hant') && Boolean(state.note.text) && state.bodyLanguage === 'zh-Hant',
          paragraphs: equal(original.paragraphs, baseline.paragraphs), quotes: equal(original.quotes, baseline.quotes),
          bookLinks: original.bookLinks.length === baseline.bookLinks.length && original.bookLinks.every(link => new URL(link, page.url()).searchParams.get('lang') === lang),
        };
        check(report.guideCases, `${id} ${lang}`, Object.values(checks).every(Boolean), {checks, state, comparedParagraphs: baseline.paragraphs.length, comparedBlockquotes: baseline.quotes.length});
        if (args.includes('--screenshots') && id === 'five-aggregates' && lang === 'en') await page.screenshot({path: path.join(OUTPUT, 'guide-five-aggregates-en-phone.png')});
      } catch (error) { check(report.guideCases, `${id} ${lang}`, false, {error: error.stack}); }
      finally { await page.close(); }
    }
  }
  await context.close();
}
const bookReady = () => {
  const image = document.querySelector('#wide-art');
  return !image || !image.getAttribute('src') || document.querySelector('#art-frame')?.hidden || (image.dataset.readerWideState === 'ready' && !image.hidden && getComputedStyle(image).visibility !== 'hidden' && document.querySelector('.scene')?.classList.contains('has-wide-art'));
};
function bookState() {
  const visible = node => {const s = getComputedStyle(node), r = node.getBoundingClientRect(); return !node.closest('[hidden]') && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity !== 0 && r.width > 0 && r.height > 0;};
  const image = document.querySelector('#wide-art');
  return {lang: document.documentElement.lang, title: document.title, position: document.querySelector('#position-text')?.textContent, wide: image ? {src: image.getAttribute('src'), width: image.naturalWidth, height: image.naturalHeight, visible: visible(image)} : null, labels: [...document.querySelectorAll('#art-scene-labels,#overlay-labels,#outside-labels')].flatMap(node => [...node.children].filter(visible).map(n => n.textContent)), collectionActive: document.body.classList.contains('collection-reading')};
}
async function runBooks() {
  const context = await newContext({width: 1180, height: 820});
  for (const id of IDS) {
    const name = `${id}/book/index.html`, previous = gitFile(name);
    const normalizeQuery = source => source.replace(/reader-layout\.js\?v=[^"\s>]+/gu, 'reader-layout.js?v=SHARED-UI-VERSION');
    check(report.sourceChecks, name, normalizeQuery(previous.toString()) === normalizeQuery(fs.readFileSync(path.join(ROOT, name), 'utf8')), {scope: 'Only shared reader-layout query may differ from baseline; authored book bytes remain protected.'});
    for (const lang of LANGS) {
      const page = await newPage(context, {suite: 'books', id, lang});
      try {
        await page.goto(`${BASE}/${id}/book/?lang=${lang}`);
        await page.waitForFunction(() => typeof showPage === 'function');
        await page.waitForFunction(bookReady, null, {timeout: 15000});
        const first = await page.evaluate(bookState);
        const firstIndex = await page.evaluate(() => (typeof pages === 'undefined' ? [] : pages).findIndex(p => p.image || (p.sceneIndex !== undefined && (typeof localizedScenes !== 'undefined' ? localizedScenes : typeof scenes !== 'undefined' ? scenes : [])[p.sceneIndex]?.image)));
        if (firstIndex >= 0) await page.evaluate(index => showPage(index), firstIndex);
        await page.waitForFunction(bookReady, null, {timeout: 15000});
        const illustrated = await page.evaluate(bookState);
        const image = illustrated.wide?.src ? new URL(illustrated.wide.src, page.url()) : null;
        const candidates = await page.evaluate(() => {
          const api = Object.entries(window).find(([key]) => key.endsWith('_I18N'))?.[1];
          return (typeof pages === 'undefined' ? [] : pages).flatMap((p, index) => {
            const scene = p.sceneIndex !== undefined ? (typeof localizedScenes !== 'undefined' ? localizedScenes : typeof scenes !== 'undefined' ? scenes : [])[p.sceneIndex] : p;
            const names = [p.scene, p.image, scene?.image, scene?.id].filter(x => x !== undefined && x !== null).flatMap(x => [x, String(x).split('/').pop().replace(/\.(webp|jpe?g|png)$/iu, '')]);
            let labels = []; for (const key of names) {try {labels = api?.getSceneArtLabels?.(key, document.documentElement.lang) || []; if (labels.length) break;} catch {}}
            return labels.length || (p.overlays || p.labels || p.artOverlay || []).length ? [index] : [];
          });
        });
        let selected = null, scene = null;
        const total = await page.evaluate(() => typeof pages === 'undefined' ? 0 : pages.length);
        for (const index of [...new Set([...candidates, ...Array.from({length: total}, (_, i) => i)])]) {
          await page.evaluate(index => showPage(index), index);
          await page.waitForFunction(bookReady, null, {timeout: 15000});
          scene = await page.evaluate(bookState);
          if (scene.labels.length) {selected = index; break;}
        }
        const expectedToggle = await page.evaluate(lang => {
          const ui = Object.entries(window).find(([key]) => key.endsWith('_I18N'))?.[1]?.getUI?.(lang) || {};
          const fallback = {'zh-Hant': ['關閉字幕', '打開字幕'], 'zh-Hans': ['关闭字幕', '打开字幕'], en: ['Hide Captions', 'Show Captions'], ja: ['字幕を隠す', '字幕を表示']}[lang];
          return [ui.closeSubtitles || fallback[0], ui.openSubtitles || fallback[1]];
        }, lang);
        const toggle = page.locator('#toggle-subtitles'), initial = await toggle.innerText();
        await toggle.click(); await page.waitForTimeout(40);
        const hidden = {text: await toggle.innerText(), expanded: await toggle.getAttribute('aria-expanded')};
        await toggle.click(); await page.waitForTimeout(40);
        const restored = {text: await toggle.innerText(), expanded: await toggle.getAttribute('aria-expanded')};
        const checks = {
          language: first.lang === lang || lang === 'zh-Hant' && first.lang === 'zh-Hant-TW',
          standalone: !first.collectionActive,
          cover: image && image.pathname + image.search === assets.books[id].image,
          labels: selected !== null && scene.labels.length > 0 && scene.wide?.visible && scene.wide.width / scene.wide.height > 2.1,
          subtitles: initial === expectedToggle[0] && hidden.text === expectedToggle[1] && hidden.expanded === 'false' && restored.text === expectedToggle[0] && restored.expanded === 'true',
        };
        check(report.bookCases, `${id} ${lang}`, Object.values(checks).every(Boolean), {checks, first, firstIllustrated: {index: firstIndex, state: illustrated}, labelScene: {index: selected, state: scene}, subtitles: {initial, hidden, restored}});
        if (args.includes('--screenshots') && lang === 'en' && ['four-truths', 'six-senses', 'four-jhanas', 'seven-factors'].includes(id)) await page.screenshot({path: path.join(OUTPUT, `book-${id}-en-labels.png`)});
      } catch (error) {check(report.bookCases, `${id} ${lang}`, false, {error: error.stack});}
      finally {await page.close();}
    }
  }
  await context.close();
}
async function runTargeted() {
  const context = await newContext({width: 393, height: 852});
  for (const [name, width, height] of [['phone-landscape', 852, 393], ['ipad-portrait', 820, 1180], ['ipad-landscape', 1180, 820]]) {
    const page = await newPage(context); await page.setViewportSize({width, height}); await loadGuide(page, 'six-senses', 'ja');
    const state = await page.evaluate(() => {const im = document.querySelector('.book-cover img').getBoundingClientRect(), s = document.querySelector('#guide-language').getBoundingClientRect(); return {docWidth: document.documentElement.scrollWidth, imageX: im.x, imageRight: im.right, selectX: s.x, selectRight: s.right};});
    check(report.targetedChecks, name + ' Japanese guide fits', state.docWidth <= width + 1 && state.imageX >= 0 && state.imageRight <= width + 1 && state.selectX >= 0 && state.selectRight <= width + 1, {state}); await page.close();
  }
  for (const [width, height, lang] of [[393, 852, 'en'], [852, 393, 'ja'], [820, 1180, 'en'], [1180, 820, 'ja']]) {
    const page = await newPage(context); await page.setViewportSize({width, height}); await loadGuide(page, 'five-aggregates', lang);
    const state = await page.evaluate(() => {const s = document.querySelector('#guide-language').getBoundingClientRect(), b = document.querySelector('.book-cover-action > span').getBoundingClientRect(), im = document.querySelector('.book-cover img').getBoundingClientRect(); return {docWidth: document.documentElement.scrollWidth, selectHeight: s.height, actionHeight: b.height, imageRatio: im.width / im.height, imageRight: im.right};});
    check(report.targetedChecks, `44px controls ${width}x${height}`, state.docWidth <= width + 1 && state.selectHeight >= 44 && state.actionHeight >= 44 && Math.abs(state.imageRatio - 2612 / 1080) < .01 && state.imageRight <= width + 1, {state}); await page.close();
  }
  await context.close();
  const roundTrip = await newContext({width: 393, height: 852}), page = await newPage(roundTrip);
  await page.addInitScript(origin => {
    if (window.top !== window || location.origin !== origin) return;
    if (!sessionStorage.getItem('guide-qa-seeded')) {localStorage.setItem('sutrazen.ag.prefs.v1', JSON.stringify({lang: 'zh-Hant', music: false})); sessionStorage.setItem('guide-qa-seeded', '1');}
  }, BASE);
  await loadGuide(page, 'five-aggregates', 'zh-Hant');
  await page.locator('#guide-language').selectOption('en'); await page.locator('.book-cover').click();
  await page.waitForFunction(() => document.documentElement.lang === 'en' && typeof showPage === 'function');
  await page.locator('.top > a').click(); await page.waitForFunction(() => document.querySelector('#guide-language')?.value === 'en');
  check(report.targetedChecks, 'guide EN -> book EN -> native back -> guide EN', await page.locator('#guide-language').inputValue() === 'en');
  check(report.targetedChecks, 'explicit guide choice preserves game preferences', await page.evaluate(() => localStorage.getItem('sutrazen.ag.prefs.v1')) === JSON.stringify({lang: 'zh-Hant', music: false}));
  await roundTrip.close();
  await runDirectQuery();
}
async function runDirectQuery() {
  // Each isolated context starts with stale guide/game preferences. Loading a
  // valid explicit query must survive the native book's query-free Back link
  // without requiring any interaction with the guide's language dropdown.
  const locales = ['zh-Hant', 'zh-Hans', 'en', 'ja'].map(lang => ({query: lang, lang}));
  locales.push({query: 'zh-TW', lang: 'zh-Hant'}, {query: 'zh-CN', lang: 'zh-Hans'});
  for (const {query, lang} of locales) {
    const context = await newContext({width: 393, height: 852});
    const page = await newPage(context, {suite: 'direct-query-locale', lang});
    const other = lang === 'ja' ? 'en' : 'ja';
    const gamePrefs = JSON.stringify({lang: other, sfx: false, readerFit: 'contain'});
    await context.addInitScript(({other, gamePrefs, origin}) => {
      if (window.top !== window || location.origin !== origin) return;
      if (sessionStorage.getItem('guide-qa-query-seeded')) return;
      localStorage.setItem('sutrazen.ag.prefs.v1', gamePrefs);
      localStorage.setItem('sutrazen.guide.lang.v1', other);
      sessionStorage.setItem('guide-qa-query-seeded', '1');
    }, {other, gamePrefs, origin: BASE});
    try {
      const baseline = await page.evaluate(textSnapshot, {html: gitFile('five-aggregates/index.html').toString(), base: `${BASE}/five-aggregates/`});
      await loadGuide(page, 'five-aggregates', query);
      const before = await page.evaluate(textSnapshot, {html: null, base: page.url()});
      const initial = await page.locator('#guide-language').inputValue();
      await page.locator('.book-cover').click();
      await page.waitForFunction(lang => (document.documentElement.lang === lang || lang === 'zh-Hant' && document.documentElement.lang === 'zh-Hant-TW') && typeof showPage === 'function', lang);
      await page.locator('.top > a').click();
      await page.waitForFunction(lang => document.querySelector('#guide-language')?.value === lang, lang);
      const after = await page.evaluate(textSnapshot, {html: null, base: page.url()});
      const storage = await page.evaluate(() => ({guide: localStorage.getItem('sutrazen.guide.lang.v1'), game: localStorage.getItem('sutrazen.ag.prefs.v1')}));
      const checks = {
        initialQueryWins: initial === lang, returnLocale: await page.locator('#guide-language').inputValue() === lang,
        guidePreference: storage.guide === lang, gamePreferenceUntouched: storage.game === gamePrefs,
        originalParagraphs: equal(before.paragraphs, baseline.paragraphs) && equal(after.paragraphs, baseline.paragraphs),
        canonicalQuotes: equal(before.quotes, baseline.quotes) && equal(after.quotes, baseline.quotes),
      };
      check(report.targetedChecks, `direct query ${query} -> native book -> query-free Back`, Object.values(checks).every(Boolean), {checks, expectedLocale: lang, opposingPreference: other, dropdownChanged: false});
    } catch (error) {check(report.targetedChecks, `direct query ${query} -> native book -> query-free Back`, false, {error: error.stack});}
    finally {await context.close();}
  }
  await runReferrerChecks();
}
async function runReferrerChecks() {
  const blocked = await newContext({width: 393, height: 852});
  await blocked.addInitScript(() => {
    if (window.top === window) Object.defineProperty(window, 'localStorage', {get() {throw new DOMException('QA storage denied', 'SecurityError');}});
  });
  const page = await newPage(blocked, {suite: 'blocked-storage-referrer'});
  try {
    const baseline = await page.evaluate(textSnapshot, {html: gitFile('five-aggregates/index.html').toString(), base: `${BASE}/five-aggregates/`});
    await loadGuide(page, 'five-aggregates', 'ja');
    await page.locator('.book-cover').click();
    await page.waitForFunction(() => document.documentElement.lang === 'ja' && typeof showPage === 'function');
    await page.locator('.top > a').click();
    await page.waitForFunction(() => document.querySelector('#guide-language')?.value === 'ja');
    const after = await page.evaluate(textSnapshot, {html: null, base: page.url()});
    const state = await page.evaluate(() => ({lang: document.documentElement.lang, referrer: document.referrer, url: location.href}));
    check(report.targetedChecks, 'denied localStorage: actual native Back keeps Japanese via same-topic referrer', state.lang === 'ja' && !new URL(state.url).searchParams.has('lang') && equal(after.paragraphs, baseline.paragraphs) && equal(after.quotes, baseline.quotes), {state});
  } catch (error) {check(report.targetedChecks, 'denied localStorage: actual native Back keeps Japanese via same-topic referrer', false, {error: error.stack});}
  finally {await blocked.close();}
  for (const [name, referrer] of [['foreign origin', 'https://example.invalid/five-aggregates/book/?lang=ja'], ['unrelated topic', `${BASE}/six-senses/book/?lang=ja`]]) {
    const context = await newContext({width: 393, height: 852});
    await context.addInitScript(origin => {
      if (window.top !== window || location.origin !== origin) return;
      localStorage.setItem('sutrazen.guide.lang.v1', 'en');
      localStorage.setItem('sutrazen.ag.prefs.v1', JSON.stringify({lang: 'zh-Hant'}));
    }, BASE);
    const target = await newPage(context, {suite: 'ignored-referrer', name});
    try {
      await target.goto(`${BASE}/five-aggregates/`, {referer: referrer});
      await target.waitForFunction(() => document.querySelector('#guide-language')?.value === 'en');
      const state = await target.evaluate(() => ({lang: document.documentElement.lang, referrer: document.referrer, guidePreference: localStorage.getItem('sutrazen.guide.lang.v1')}));
      check(report.targetedChecks, `${name} referrer does not override guide preference`, state.lang === 'en' && state.guidePreference === 'en', {state});
    } catch (error) {check(report.targetedChecks, `${name} referrer does not override guide preference`, false, {error: error.stack});}
    finally {await context.close();}
  }
}
try {
  if (SUITE === 'all' || SUITE === 'guides') await runGuides();
  if (SUITE === 'all' || SUITE === 'books') await runBooks();
  if (SUITE === 'all' || SUITE === 'targeted') await runTargeted();
  if (SUITE === 'locale') await runDirectQuery();
} catch (error) {report.errors.push({fatal: error.stack || String(error)});}
finally {
  await browser.close();
  report.sourceHashesAfter = Object.fromEntries(Object.keys(report.sourceHashes).map(name => [name, sha(fs.readFileSync(path.join(ROOT, name)))]));
  report.sourceHashesStable = equal(report.sourceHashes, report.sourceHashesAfter);
  const results = [...report.guideCases, ...report.bookCases, ...report.targetedChecks, ...report.sourceChecks];
  report.pass = report.errors.length === 0 && report.sourceHashesStable && results.length > 0 && results.every(row => row.pass);
  const reportPath = path.join(OUTPUT, 'report-' + report.timestamp.replace(/[:.]/gu, '-') + '.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({pass: report.pass, guides: report.guideCases.length, books: report.bookCases.length, targeted: report.targetedChecks.length, source: report.sourceChecks.length, errors: report.errors.length, report: reportPath}));
  if (!report.pass) process.exitCode = 1;
}
