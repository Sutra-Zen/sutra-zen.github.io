#!/usr/bin/env node
// PREPARED ONLY. Run after root confirms the exact F merge's Pages deployment.
// Public normal TLS; no ignored certificates, routes, response replacement or
// manual ocean-helper mounting. Only fixture placement is seeded, not movement.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

const args = process.argv.slice(2);
const option = (name, fallback) => { const at = args.indexOf(name); return at < 0 ? fallback : args[at + 1]; };
if (args.includes('--help')) {
  console.log('node public-sea-F.mjs --expected-merge FULL_F_MERGE_SHA [--repo DIR] [--output DIR] [--base-url https://sutra-zen.github.io] [--physics-base FULL_E_SHA] [--certificate-db FILE]');
  process.exit(0);
}
const merge = option('--expected-merge', process.env.SUTRAZEN_EXPECTED_MERGE);
assert(/^[0-9a-f]{40}$/.test(merge || ''), '--expected-merge must name the exact published F merge; do not run before Pages F is ready.');
const repo = path.resolve(option('--repo', process.env.SUTRAZEN_REPO || '/workspace/sutrazen-map'));
const requestedOutput = path.resolve(option('--output', '/workspace/artifacts/sutra-reader-20261212/release-F'));
const base = new URL(option('--base-url', 'https://sutra-zen.github.io')).origin;
assert.equal(new URL(base).protocol, 'https:', 'Public proof requires normal HTTPS.');
const physicsBase = option('--physics-base', 'fee5dcff297f3e7dbe700999ad6cd9a4a4d8a2ec');
assert(/^[0-9a-f]{40}$/.test(physicsBase), 'Physics baseline must be an exact E commit.');
const certificateDB = option('--certificate-db', '/workspace/artifacts/mindfulness-fruits-multilingual/tls-probe/single-root-profile/Default/ServerCertificate');
const googleFile = 'googlee0c995331ec518ae.html';
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const git = (ref, file) => execFileSync('git', ['show', ref + ':' + file], {cwd: repo, maxBuffer: 32 * 1024 * 1024});
execFileSync('git', ['cat-file', '-e', merge + '^{commit}'], {cwd: repo});
execFileSync('git', ['cat-file', '-e', physicsBase + '^{commit}'], {cwd: repo});
let output = requestedOutput;
try { await fs.access(path.join(output, 'public-sea-F.json')); output = path.join(output, 'run-' + Date.now()); } catch {}
await fs.mkdir(output, {recursive: true});
const expected = new Map();
function expectedFile(file) { if (!expected.has(file)) { const bytes = git(merge, file); expected.set(file, {sha256: hash(bytes), bytes: bytes.length}); } return expected.get(file); }
function localImports(source, file) {
  const result = [];
  for (const match of source.matchAll(/\b(?:import|export)\s+(?:[^'";]*?\s+from\s*)?['"]([^'"]+)['"]/g)) {
    const spec = match[1];
    if (!spec.startsWith('.')) continue;
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), spec.split(/[?#]/)[0]));
    if (/\.(?:js|mjs|json)$/.test(resolved)) result.push(resolved);
  }
  return result;
}
function physicsClosure() {
  const files = new Set(), queue = ['game25D/continuous/terrain.js', 'game25D/continuous/navigation.js', 'game_antigravity/terrain-patch.js'];
  while (queue.length) {
    const file = queue.shift(); if (files.has(file)) continue; files.add(file);
    const bytes = git(merge, file);
    assert(bytes.equals(git(physicsBase, file)), 'F unexpectedly contains physics changes outside E: ' + file);
    expectedFile(file); queue.push(...localImports(bytes.toString('utf8'), file));
  }
  return [...files].sort();
}
function importURL(file, symbol) {
  const source = git(merge, file).toString('utf8');
  const escaped = symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = source.match(new RegExp('import\\s*\\{[^}]*\\b' + escaped + '\\b[^}]*\\}\\s*from\\s*[\'"]([^\'"]+)[\'"]'));
  assert(match, 'Missing expected product import ' + symbol + ' in ' + file);
  return new URL(match[1], base + '/' + file).href;
}
const FIXTURES = [
  {name: 'mindfulness-south', native: [2400, 920], viewport: {width: 1440, height: 900}},
  {name: 'camp-portrait', native: [2100, 400], viewport: {width: 820, height: 1180}},
  {name: 'wisdom-south', native: [5200, 1050], viewport: {width: 1440, height: 1080}},
];
const CONTEXT_IDS = ['northern-peak-mindfulness','northern-peak-effort','northern-peak-effort-west-junction','northern-peak-calm-four','northern-peak-calm-west-junction','northern-peak-calm-east-junction','northern-peak-discrimination','northern-peak-discrimination-west-junction','northern-peak-discrimination-east-junction','coast-fjord-north','coast-sandsea-north','coast-effort-north','coast-bamboo-north','coast-wisdom-north','coast-join-fjord-sandsea-north','coast-join-sandsea-effort-north','coast-join-effort-bamboo-north','coast-join-bamboo-wisdom-north'];
const report = {
  expectedMerge: merge, physicsBaseline: physicsBase, startedAt: new Date().toISOString(), base,
  scope: 'Three stationary public F camera fixtures. All14 completed/all authored story IDs seen, to isolate the visual layer. No playthrough, movement, route quality or physical Safari claim.',
  normalTLS: true, ignoreHTTPSErrors: false, responseReplacement: false, manualOceanHelperMount: false,
  claimLimits: ['36 DOM masks prove mounting, not a fresh protected-pixel safety analysis.', 'Getter preservation flags are self-reports; actual public bytes and computed base UV are separately checked.', 'Root must visually inspect the three viewport JPGs; this runner does not automatically certify seam aesthetics.'],
  expectedFiles: {}, physicsFilesIdenticalToE: [], responses: [], cases: [], pageErrors: [], httpErrors: [], requestFailures: [], sourceErrors: [],
};
const flush = async () => fs.writeFile(path.join(output, 'public-sea-F.json'), JSON.stringify(report, null, 2) + '\n');
let context, profile, phase = 'preparing';
const pending = new Set(), responseRecords = new Map();
function responseFile(url) {
  const pathname = new URL(url).pathname;
  if (pathname === '/game_antigravity/') return 'game_antigravity/index.html';
  return decodeURIComponent(pathname).replace(/^\//, '');
}
function track(response) {
  if (new URL(response.url()).origin !== base) return;
  if (response.status() >= 400) report.httpErrors.push({url: response.url(), status: response.status()});
  const file = responseFile(response.url());
  const relevant = /\.(?:js|mjs)$/.test(file) || ['game_antigravity/index.html', googleFile, 'game_antigravity/assets/uniform-ocean-tile.png', 'game_antigravity/assets/webp/local/uniform-ocean-tile.webp',MOUTH_PNG,MOUTH_WEBP].includes(file);
  if (!relevant || response.status() !== 200) return;
  const task = (async () => {
    try {
      const actual = await response.body(), wanted = expectedFile(file), sha256 = hash(actual);
      const security = await response.securityDetails();
      const key = response.url() + '\n' + sha256, prior = responseRecords.get(key);
      if (prior) prior.observations++;
      else { const record = {url: response.url(), file, sha256, bytes: actual.length, expectedSHA256: wanted.sha256, matchesGit: sha256 === wanted.sha256, observations: 1, security}; report.responses.push(record); responseRecords.set(key, record); }
      report.validatedResponseCount = (report.validatedResponseCount || 0) + 1;
      if (sha256 !== wanted.sha256) report.sourceErrors.push({file, url: response.url(), expected: wanted.sha256, actual: sha256});
    } catch (error) { report.sourceErrors.push({file, url: response.url(), error: String(error)}); }
  })();
  pending.add(task); task.finally(() => pending.delete(task));
}
async function settleResponses() { while (pending.size) await Promise.allSettled([...pending]); }
async function publicDigest(page, url) {
  return page.evaluate(async url => {
    const response = await fetch(url, {cache: 'no-store'});
    if (!response.ok) throw Error('Public fetch failed: ' + response.status + ' ' + url);
    const bytes = await response.arrayBuffer(), digest = await crypto.subtle.digest('SHA-256', bytes);
    return {sha256: [...new Uint8Array(digest)].map(value => value.toString(16).padStart(2, '0')).join(''), bytes: bytes.byteLength};
  }, url);
}
const storeSnapshot = () => Object.fromEntries(Object.keys(localStorage).filter(key => !key.includes('.music.')).sort().map(key => [key, localStorage.getItem(key)]));
const MOUTH_PNG='game25D/earth-roads/prepared/scenery-fjord-sea-mouth.db6daf0575218129.png';
const MOUTH_WEBP='game_antigravity/assets/webp/prepared/scenery-fjord-sea-mouth.db6daf0575218129.webp';
async function originalMouth(page,mustIntersect=false){
  const rows=await page.locator('.continuous-art').evaluateAll(roots=>roots.map((root,index)=>{const node=root.querySelector('img[data-scenery-id="fjord-sea-mouth"]');if(!node)return{copy:index,missing:true};const css=getComputedStyle(node),rect=node.getBoundingClientRect(),overview=!!node.closest('#wisdom-map-image');return{copy:index,overview,source:node.currentSrc||node.src,complete:node.complete,natural:[node.naturalWidth,node.naturalHeight],registration:{left:node.style.left,top:node.style.top,width:node.style.width,height:node.style.height},inlineMask:node.style.getPropertyValue('mask-image'),inlineWebkitMask:node.style.getPropertyValue('-webkit-mask-image'),mask:css.maskImage,webkitMask:css.webkitMaskImage,clip:css.clipPath,display:css.display,visibility:css.visibility,opacity:Number(css.opacity),rendered:node.getClientRects().length>0,viewportIntersection:Math.max(0,Math.min(innerWidth,rect.right)-Math.max(0,rect.left))*Math.max(0,Math.min(innerHeight,rect.bottom)-Math.max(0,rect.top))>0,rect:{left:rect.left,top:rect.top,width:rect.width,height:rect.height}}}));
  assert.equal(rows.length,2);assert.equal(rows.filter(row=>!row.overview).length,1);
  for(const row of rows){assert(!row.missing);assert(row.complete);assert.deepEqual(row.natural,[1283,1226]);assert.deepEqual(row.registration,{left:'1250px',top:'1150px',width:'1150px',height:'1100px'});assert.equal(row.inlineMask,'');assert.equal(row.inlineWebkitMask,'');assert.equal(row.mask,'none');assert.equal(row.webkitMask,'none');assert.equal(row.clip,'none');assert([MOUTH_PNG,MOUTH_WEBP].includes(new URL(row.source).pathname.slice(1)));if(!row.overview){assert.notEqual(row.display,'none');assert.notEqual(row.visibility,'hidden');assert(row.opacity>0);assert(row.rendered);if(mustIntersect)assert(row.viewportIntersection,'Live original mouth should intersect the near-port camera');}}
  return{copies:rows,mouthExcludedFromExtraAlpha:true,overviewVisibilityNote:'Overview source is mounted with original mask none; its closed dialog may hide rendering, which is not claimed visible.'};
}

try {
  report.physicsFilesIdenticalToE = physicsClosure();
  const critical = ['game_antigravity/index.html','game_antigravity/app.js','game_antigravity/world.js','game_antigravity/ocean-context.js','game_antigravity/ocean-context-data.js','game_antigravity/northern-water-gates.js','game_antigravity/webp-accel.js','game_antigravity/assets/uniform-ocean-tile.png','game_antigravity/assets/webp/local/uniform-ocean-tile.webp',MOUTH_PNG,MOUTH_WEBP,googleFile];
  for (const file of critical) expectedFile(file);
  const allowedF=['game_antigravity/index.html','game_antigravity/app.js','game_antigravity/world.js','game_antigravity/ocean-context.js','game_antigravity/ocean-context-data.js'];
  const fDelta=execFileSync('git',['diff','--name-only',physicsBase,merge,'--','game_antigravity','game25D'],{cwd:repo,encoding:'utf8'}).trim().split('\n').filter(Boolean);assert(fDelta.every(file=>allowedF.includes(file)),'Unexpected F runtime delta '+fDelta.join(','));report.runtimeDeltaFromE=fDelta;
  for(const file of [MOUTH_PNG,MOUTH_WEBP])assert(git(merge,file).equals(git(physicsBase,file)),'Original mouth source changed: '+file);
  const oceanURL=importURL('game_antigravity/world.js','applyOceanContextMasks'),dataURL=importURL('game_antigravity/ocean-context.js','OCEAN_CONTEXT_RECORDS');for(const url of [oceanURL,dataURL])assert.equal(new URL(url).searchParams.get('v'),'ocean-context-20261212-2');
  const appSpec=git(merge,'game_antigravity/index.html').toString().match(/<script\b[^>]*src=['"]([^'"]*app\.js\?[^'"]+)['"]/)?.[1],worldSpec=git(merge,'game_antigravity/app.js').toString().match(/import\(['"]([^'"]*world\.js[^'"]*)['"]\)/)?.[1];assert(appSpec&&worldSpec);const appURL=new URL(appSpec,base+'/game_antigravity/index.html').href,worldURL=new URL(worldSpec,base+'/game_antigravity/app.js').href;for(const url of [appURL,worldURL])assert.equal(new URL(url).searchParams.get('v'),'ocean-context-20261212-2');report.visualRuntimeURLs={appURL,worldURL,oceanURL,dataURL};
  assert(git(merge, googleFile).equals(git(physicsBase, googleFile)), 'Permanent Google verification differs from E.');
  report.uniformImagesIdenticalToE = {};
  for (const file of ['game_antigravity/assets/uniform-ocean-tile.png','game_antigravity/assets/webp/local/uniform-ocean-tile.webp']) { assert(git(merge, file).equals(git(physicsBase, file)), 'Original uniform water image changed: ' + file); report.uniformImagesIdenticalToE[file] = expectedFile(file); }
  const terrainURL = importURL('game_antigravity/world.js', 'createContinuousTerrain');
  const wrapperURL = importURL('game_antigravity/world.js', 'createAntigravityTerrain');
  const displayURL = importURL('game_antigravity/world.js', 'withContinuousDisplayAccess');
  const catalogURL = importURL('game_antigravity/world.js', 'CATALOG');
  const storyURL = base + '/play/story/data.js?v=joy-walk-game-1';
  report.fixtureModuleURLs = {terrainURL, wrapperURL, displayURL, catalogURL, storyURL};
  const cert = await fs.readFile(certificateDB); assert(cert.length > 0 && cert.length <= 65536, 'Expected a small trusted ServerCertificate DB.');
  report.certificateDB = {source: certificateDB, sha256: hash(cert), bytes: cert.length};
  profile = await fs.mkdtemp(path.join(os.tmpdir(), 'sutrazen-public-sea-F-'));
  await fs.mkdir(path.join(profile, 'Default'), {recursive: true}); await fs.copyFile(certificateDB, path.join(profile, 'Default', 'ServerCertificate'));
  let playwright;
  if (process.env.PLAYWRIGHT_MODULE) playwright = await import(path.isAbsolute(process.env.PLAYWRIGHT_MODULE) ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : process.env.PLAYWRIGHT_MODULE);
  else { try { playwright = await import('playwright'); } catch { playwright = await import('/opt/codex/cua_node/lib/node_modules/playwright/index.mjs'); } }
  context = await playwright.chromium.launchPersistentContext(profile, {executablePath: process.env.SUTRAZEN_BROWSER_PATH || '/usr/bin/chromium', headless: true, ignoreHTTPSErrors: false, serviceWorkers: 'block', reducedMotion: 'reduce', viewport: FIXTURES[0].viewport, args: ['--no-sandbox','--disable-dev-shm-usage','--disk-cache-size=1','--media-cache-size=1','--disable-gpu-shader-disk-cache']});
  const page = context.pages()[0] || await context.newPage();
  page.on('pageerror', error => report.pageErrors.push(String(error)));
  page.on('response', track); page.on('requestfailed', request => report.requestFailures.push({url: request.url(), error: request.failure()?.errorText, phase}));
  phase = 'loading-cover';
  await page.goto(base + '/game_antigravity/?screen=title&release=' + merge, {waitUntil: 'domcontentloaded'});
  await page.locator('#ag-title-start').waitFor({state: 'visible'});
  const googleBefore = await publicDigest(page, base + '/' + googleFile + '?release=' + merge);
  assert.equal(googleBefore.sha256, expectedFile(googleFile).sha256); report.googleBefore = googleBefore;
  // Fetch and bind the actual public factory bytes before using them for fixtures.
  for (const url of [terrainURL, wrapperURL, displayURL, catalogURL, storyURL]) assert.equal((await publicDigest(page, url)).sha256, expectedFile(responseFile(url)).sha256);
  for (const file of [...Object.keys(report.uniformImagesIdenticalToE),MOUTH_PNG,MOUTH_WEBP]) assert.equal((await publicDigest(page, base + '/' + file + '?release=' + merge)).sha256, expectedFile(file).sha256);
  const fixture = await page.evaluate(async ({fixtures, terrainURL, wrapperURL, displayURL, catalogURL, storyURL}) => {
    const [{createContinuousTerrain},{createAntigravityTerrain},{withContinuousDisplayAccess},{CATALOG},{STORY_SCENES}] = await Promise.all([import(terrainURL),import(wrapperURL),import(displayURL),import(catalogURL),import(storyURL)]);
    const terrain = createAntigravityTerrain(withContinuousDisplayAccess(createContinuousTerrain({isRegionOpen: () => true, isGateOpen: () => true})));
    const points = {};
    for (const item of fixtures) {
      const [x,y] = item.native;
      const point = terrain.localToWorld('northsea', terrain.regionTerrain('northsea').pixelToWorld({x: x * 1.25, y: y * 1.25}));
      const sample = terrain.sample(point.x, point.z, {radius: .2, boatYaw: 0, allowDockOverlap: false});
      if (!sample.walkable || sample.transport !== 'boat' || sample.hullShape !== 'actual-rounded-hull' || sample.hullYaw !== 0) throw Error('Illegal actual full-hull fixture ' + item.name + ': ' + JSON.stringify(sample));
      points[item.name] = {point, sample: {walkable: sample.walkable, transport: sample.transport, hullShape: sample.hullShape, hullYaw: sample.hullYaw, hullMaximumRadius: sample.hullMaximumRadius, blockedReason: sample.blockedReason ?? null}};
    }
    return {points, books: CATALOG.map(book => book.id), stories: Object.keys(STORY_SCENES)};
  }, {fixtures: FIXTURES, terrainURL, wrapperURL, displayURL, catalogURL, storyURL});
  assert.equal(fixture.books.length, 14); report.fixture = fixture;
  await settleResponses(); assert.deepEqual(report.sourceErrors, []);
  await context.addInitScript(({points, books, stories}) => {
    const name = new URL(location.href).searchParams.get('qa'); if (!points[name]) return;
    const point = points[name].point;
    localStorage.setItem('sutrazen.play.collection.v1', JSON.stringify({version: 1, positionsRevision: 2, completed: books, positions: {}, activeBook: 'four-truths'}));
    localStorage.setItem('sutrazen.play.story.v1', JSON.stringify({version: 1, seenSceneIds: stories}));
    localStorage.setItem('sutrazen.play.continuous-position.v1', JSON.stringify({version: 1, x: point.x, z: point.z, yaw: 0}));
    localStorage.setItem('sutrazen.play.painted-region.v1', JSON.stringify({version: 1, id: 'northsea', bookAtVisit: null}));
    localStorage.setItem('sutrazen.ag.prefs.v1', JSON.stringify({lang: 'zh-Hant', sfx: false, joystick: false, readerFit: 'contain'}));
    localStorage.setItem('sutrazen.play.music.settings.v1', JSON.stringify({version: 1, enabled: false}));
    window.__seaFixtureSaveBefore = Object.fromEntries(Object.keys(localStorage).filter(key => !key.includes('.music.')).sort().map(key => [key, localStorage.getItem(key)]));
  }, fixture);
  for (const item of FIXTURES) {
    await page.setViewportSize(item.viewport);
    phase='draining-before-camera:'+item.name;
    await page.waitForLoadState('networkidle',{timeout:30000});await settleResponses();
    const drainedScreen=await page.evaluate(()=>SutraZenAntigravityApp.getState().screen);
    assert.equal(drainedScreen,report.cases.length===0?'title':'world');
    (report.prefetchDrains??=[]).push({nextCamera:item.name,networkIdle:true,phase,screen:drainedScreen});
    phase = 'loading-camera:' + item.name;
    await page.goto(base + '/game_antigravity/?region=northsea&qa=' + item.name + '&fieldcheck=1&release=' + merge + '#map', {waitUntil: 'domcontentloaded'});
    await page.waitForFunction(() => window.SutraZenAntigravityWorld?.getState().ready, null, {timeout: 120000});
    await page.waitForFunction(() => { const state = window.SutraZenAntigravityApp?.getState(); return state?.screen === 'world' && !state.storyOpen && !state.cutscenePlaying; });
    await page.evaluate(async () => { await document.fonts.ready; for (let frame = 0; frame < 4; frame++) await new Promise(requestAnimationFrame); });
    phase = 'stable-camera:' + item.name;
    const actual = await page.evaluate(() => { const state = window.SutraZenAntigravityWorld.getState(); return {position: state.position, transport: state.transport, view: state.view, moving: state.moving, autoWalk: state.autoWalk}; });
    const target = fixture.points[item.name].point;
    assert(Math.abs(actual.position.x - target.x) < .001 && Math.abs(actual.position.y - target.y) < .001 && Math.abs(actual.position.z - target.z) < .001, 'Saved camera was recovered or moved: ' + item.name);
    assert.equal(actual.transport, 'boat'); assert.equal(actual.moving, false); assert.equal(actual.autoWalk?.active, false);
    const savesBefore = await page.evaluate(() => window.__seaFixtureSaveBefore), savesAfter = await page.evaluate(storeSnapshot);
    assert.deepEqual(savesAfter, savesBefore, 'Visual-only fixture changed game/book saves before screenshot.');
    const baseBefore = await page.locator('.continuous-art').evaluateAll(roots => roots.map(node => { const css = getComputedStyle(node); return {background: css.backgroundImage, size: css.backgroundSize, position: css.backgroundPosition, style: node.getAttribute('style')}; }));
    assert.equal(baseBefore.length, 2); assert(baseBefore.every(value => value.background.includes('uniform-ocean-tile') && value.size === '1567.5px auto' && value.position === '0% 0%'));
    const mounted = await page.evaluate(() => window.SutraZenAntigravityWorld.getState().oceanContexts);
    assert(mounted && !mounted.disposed); assert.equal(mounted.version, 'ocean-context-20261212-2'); assert.deepEqual(mounted.skipped, []); assert.equal(mounted.applied.length, 36);
    assert(!mounted.applied.some(record=>record.id==='fjord-sea-mouth'));
    for (const flag of ['sourceImagesChanged','sourceRGBChanged','baseWaterUVChanged']) assert.equal(mounted[flag], false);
    const counts = Object.fromEntries(CONTEXT_IDS.map(id => [id, mounted.applied.filter(record => record.id === id).length]));
    assert.deepEqual(Object.keys(counts).sort(), [...new Set(mounted.applied.map(record => record.id))].sort()); assert(Object.values(counts).every(count => count === 2));
    const masks = await page.locator('.continuous-art').evaluateAll(roots => roots.map(root => [...root.querySelectorAll('img')].filter(node => node.style.maskImage.includes('data:image/svg+xml')).map(node => ({id: node.dataset.paintingId || node.dataset.sceneryId, natural: [node.naturalWidth,node.naturalHeight], source: node.currentSrc || node.src}))));
    assert(masks.every(copy => copy.length === 18 && copy.every(node => node.natural.every(value => value > 0))));
    const expectedSizes = Object.fromEntries(mounted.applied.map(record => [record.id, record.nativeSize]));
    for (const copy of masks) { assert.deepEqual(copy.map(node => node.id).sort(), [...CONTEXT_IDS].sort()); for (const node of copy) assert.deepEqual(node.natural, expectedSizes[node.id], 'Native source crop changed: ' + node.id); }
    const mouth=await originalMouth(page);
    const jpg = item.name + '-public-F.jpg'; await page.screenshot({path: path.join(output, jpg), type: 'jpeg', quality: 84});
    const baseAfter = await page.locator('.continuous-art').evaluateAll(roots => roots.map(node => { const css = getComputedStyle(node); return {background: css.backgroundImage, size: css.backgroundSize, position: css.backgroundPosition, style: node.getAttribute('style')}; }));
    assert.deepEqual(baseAfter, baseBefore); assert.deepEqual(await page.evaluate(storeSnapshot), savesBefore);
    report.cases.push({name: item.name, nativePixel: item.native, viewport: item.viewport, expectedPosition: target, actual, fullHull: fixture.points[item.name].sample, originalMouth:mouth, contexts: {version: mounted.version, counts, applied: mounted.applied.length, skipped: mounted.skipped}, masks, baseUV: baseBefore, baseUVUnchanged: true, gameSavesBefore: savesBefore, gameSavesAfter: await page.evaluate(storeSnapshot), gameSavesUnchanged: true, screenshot: jpg, result: 'pass'});
    await settleResponses(); assert.deepEqual(report.sourceErrors, []); await flush(); console.log('PASS public F stationary camera: ' + item.name);
  }
  const googleAfter = await publicDigest(page, base + '/' + googleFile + '?after=' + merge);
  assert.deepEqual(googleAfter, googleBefore); report.googleAfter = googleAfter; report.googleUnchanged = true;
  await settleResponses();
  for (const file of critical) assert(report.responses.some(response => response.file === file && response.matchesGit), 'Critical public source not observed: ' + file);
  assert.deepEqual(report.pageErrors, []); assert.deepEqual(report.httpErrors, []); assert.deepEqual(report.sourceErrors, []);
  report.result = 'pass'; report.visualReviewRequired = true;
} catch (error) { report.result = 'fail'; report.error = String(error.stack || error); process.exitCode = 1; }
finally {
  phase = 'closing-profile';
  await context?.close(); await settleResponses();
  const optionalExploreURL=base+'/play/audio/assets/explore-80bpm.mp3?v=seamless-80bpm-2';report.knownExploreMediaCancellations=report.requestFailures.filter(row=>row.error==='net::ERR_ABORTED'&&row.url===optionalExploreURL);report.unexpectedRequestFailures=report.requestFailures.filter(row=>!(row.error==='net::ERR_ABORTED'&&row.url===optionalExploreURL));if(report.result==='pass'&&report.unexpectedRequestFailures.length){report.result='fail';report.error='Unexpected request failure includingteardown';process.exitCode=1;}
  if (profile) await fs.rm(profile, {recursive: true, force: true});
  report.expectedFiles = Object.fromEntries(expected); report.finishedAt = new Date().toISOString(); await flush();
}
