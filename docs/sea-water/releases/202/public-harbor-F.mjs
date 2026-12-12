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
  console.log('node public-harbor-F.mjs --expected-merge FULL_F_MERGE_SHA [--repo DIR] [--output DIR] [--base-url https://sutra-zen.github.io] [--visual-base FULL_E_SHA] [--certificate-db FILE]');
  process.exit(0);
}
const merge = option('--expected-merge', process.env.SUTRAZEN_EXPECTED_MERGE);
assert(/^[0-9a-f]{40}$/.test(merge || ''), '--expected-merge must name the exact published F merge; do not run before Pages F is ready.');
const repo = path.resolve(option('--repo', process.env.SUTRAZEN_REPO || '/workspace/sutrazen-map'));
const requestedOutput = path.resolve(option('--output', '/workspace/artifacts/sutra-reader-20261212/release-F'));
const base = new URL(option('--base-url', 'https://sutra-zen.github.io')).origin;
assert.equal(new URL(base).protocol, 'https:', 'Public proof requires normal HTTPS.');
const physicsBase = option('--visual-base', 'fee5dcff297f3e7dbe700999ad6cd9a4a4d8a2ec');
const EXPECTED_VERSION = 'ocean-context-20261212-2';
const PHYSICS_VERSION='harbor-approach-20261212-1';
assert(/^[0-9a-f]{40}$/.test(physicsBase), 'Visual baseline must be the exact E commit.');
const certificateDB = option('--certificate-db', '/workspace/artifacts/mindfulness-fruits-multilingual/tls-probe/single-root-profile/Default/ServerCertificate');
const googleFile = 'googlee0c995331ec518ae.html';
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const git = (ref, file) => execFileSync('git', ['show', ref + ':' + file], {cwd: repo, maxBuffer: 32 * 1024 * 1024});
execFileSync('git', ['cat-file', '-e', merge + '^{commit}'], {cwd: repo});
execFileSync('git', ['cat-file', '-e', physicsBase + '^{commit}'], {cwd: repo});
let output = requestedOutput;
try { await fs.access(path.join(output, 'public-harbor-F.json')); output = path.join(output, 'run-' + Date.now()); } catch {}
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
  const files = new Set(), queue = ['game25D/continuous/terrain.js'];
  while (queue.length) {
    const file = queue.shift(); if (files.has(file)) continue; files.add(file);
    const bytes = git(merge, file);
    assert(bytes.equals(git(physicsBase, file)), 'F unexpectedly changes shared base terrain from E: ' + file);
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
const FIXTURE = {flatAtlas:[1931,1700],viewport:{width:1280,height:800}};
const ORIGINAL_PORT = {x:80.46875,y:0.32500000174633725,z:142.85121055893381};
const CONTEXT_IDS = ['northern-peak-mindfulness','northern-peak-effort','northern-peak-effort-west-junction','northern-peak-calm-four','northern-peak-calm-west-junction','northern-peak-calm-east-junction','northern-peak-discrimination','northern-peak-discrimination-west-junction','northern-peak-discrimination-east-junction','coast-fjord-north','coast-sandsea-north','coast-effort-north','coast-bamboo-north','coast-wisdom-north','coast-join-fjord-sandsea-north','coast-join-sandsea-effort-north','coast-join-effort-bamboo-north','coast-join-bamboo-wisdom-north'];
const report = {
  expectedMerge:merge,visualBaseline:physicsBase,expectedVersion:EXPECTED_VERSION,startedAt:new Date().toISOString(),base,
  scope:'One real public F CTA journey from near-harbor atlas1931,1700. First5 chapters completed and allstory IDs seen are test fixtures, not a playthrough. Chromium1280x800, not physical Safari.',
  normalTLS:true,ignoreHTTPSErrors:false,responseReplacement:false,manualOceanHelperMount:false,manualNavigationHelperCall:false,
  expectedFiles:{},baseTerrainIdenticalToE:[],responses:[],cases:[],pageErrors:[],httpErrors:[],requestFailures:[],sourceErrors:[]
};
const flush = async () => fs.writeFile(path.join(output, 'public-harbor-F.json'), JSON.stringify(report, null, 2) + '\n');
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
  const relevant = /\.(?:js|mjs)$/.test(file) || ['game_antigravity/index.html', googleFile,MOUTH_PNG,MOUTH_WEBP].includes(file);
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

function oceanCheck(state) {
  const mounted=state.oceanContexts;assert(mounted&&!mounted.disposed);assert.equal(mounted.version,'ocean-context-20261212-2');assert.deepEqual(mounted.skipped,[]);assert.equal(mounted.applied.length,36);
  assert(!mounted.applied.some(row=>row.id==='fjord-sea-mouth'));
  const counts=Object.fromEntries(CONTEXT_IDS.map(id=>[id,mounted.applied.filter(row=>row.id===id).length]));assert.deepEqual(Object.keys(counts).sort(),[...new Set(mounted.applied.map(row=>row.id))].sort());assert(Object.values(counts).every(n=>n===2));return{version:mounted.version,counts,applied:36,skipped:[]};
}
try {
  report.baseTerrainIdenticalToE=physicsClosure();
  const allowed=['game_antigravity/index.html','game_antigravity/app.js','game_antigravity/world.js','game_antigravity/ocean-context.js','game_antigravity/ocean-context-data.js'];
  const runtimeDelta=execFileSync('git',['diff','--name-only',physicsBase,merge,'--','game_antigravity','game25D'],{cwd:repo,encoding:'utf8'}).trim().split('\n').filter(Boolean);assert(runtimeDelta.every(file=>allowed.includes(file)),'Unexpected F runtime scope '+runtimeDelta.filter(file=>!allowed.includes(file)).join(','));report.runtimeDeltaFromE=runtimeDelta;
  const critical=[...allowed,'game_antigravity/terrain-patch.js','game25D/continuous/navigation.js','game_antigravity/northern-water-gates.js',MOUTH_PNG,MOUTH_WEBP,googleFile];for(const file of critical)expectedFile(file);
  for(const file of ['game_antigravity/northern-water-gates.js','game_antigravity/terrain-patch.js','game25D/continuous/navigation.js',MOUTH_PNG,MOUTH_WEBP,googleFile])assert(git(merge,file).equals(git(physicsBase,file)),'E physics/verification source changed in F: '+file);
  const terrainURL=importURL('game_antigravity/world.js','createContinuousTerrain'),wrapperURL=importURL('game_antigravity/world.js','createAntigravityTerrain'),navigationURL=importURL('game_antigravity/world.js','createContinuousNavigation');
  const appSpec=git(merge,'game_antigravity/index.html').toString('utf8').match(/<script\b[^>]*src=['"]([^'"]*app\.js\?[^'"]+)['"]/)?.[1];assert(appSpec);const appURL=new URL(appSpec,base+'/game_antigravity/index.html').href;assert.equal(new URL(appURL).searchParams.get('v'),EXPECTED_VERSION);
  for(const url of [wrapperURL,navigationURL])assert.equal(new URL(url).searchParams.get('v'),PHYSICS_VERSION);
  const oceanURL=importURL('game_antigravity/world.js','applyOceanContextMasks'),dataURL=importURL('game_antigravity/ocean-context.js','OCEAN_CONTEXT_RECORDS');for(const url of [oceanURL,dataURL])assert.equal(new URL(url).searchParams.get('v'),EXPECTED_VERSION);
  const worldSpec=git(merge,'game_antigravity/app.js').toString('utf8').match(/import\(['"]([^'"]*world\.js[^'"]*)['"]\)/)?.[1];assert(worldSpec);const worldURL=new URL(worldSpec,base+'/game_antigravity/app.js').href;assert.equal(new URL(worldURL).searchParams.get('v'),EXPECTED_VERSION);report.runtimeURLs={appURL,worldURL,terrainURL,wrapperURL,navigationURL,oceanURL,dataURL};
  const routeURL=importURL('game_antigravity/world.js','routeOrder'),storyURL=base+'/play/story/data.js?v=joy-walk-game-1';
  const cert=await fs.readFile(certificateDB);assert(cert.length>0&&cert.length<=65536);report.certificateDB={source:certificateDB,sha256:hash(cert),bytes:cert.length};profile=await fs.mkdtemp(path.join(os.tmpdir(),'sutrazen-public-harbor-F-'));await fs.mkdir(path.join(profile,'Default'),{recursive:true});await fs.copyFile(certificateDB,path.join(profile,'Default','ServerCertificate'));
  let playwright;if(process.env.PLAYWRIGHT_MODULE)playwright=await import(path.isAbsolute(process.env.PLAYWRIGHT_MODULE)?pathToFileURL(process.env.PLAYWRIGHT_MODULE).href:process.env.PLAYWRIGHT_MODULE);else{try{playwright=await import('playwright')}catch{playwright=await import('/opt/codex/cua_node/lib/node_modules/playwright/index.mjs')}}
  context=await playwright.chromium.launchPersistentContext(profile,{executablePath:process.env.SUTRAZEN_BROWSER_PATH||'/usr/bin/chromium',headless:true,ignoreHTTPSErrors:false,serviceWorkers:'block',reducedMotion:'reduce',viewport:FIXTURE.viewport,args:['--no-sandbox','--disable-dev-shm-usage','--disk-cache-size=1','--media-cache-size=1','--disable-gpu-shader-disk-cache']});
  const page=context.pages()[0]||await context.newPage();page.on('pageerror',error=>report.pageErrors.push(String(error)));page.on('response',track);page.on('requestfailed',request=>report.requestFailures.push({url:request.url(),error:request.failure()?.errorText,phase}));
  phase='loading-cover';await page.goto(base+'/game_antigravity/?screen=title&release='+merge,{waitUntil:'domcontentloaded'});await page.locator('#ag-title-start').waitFor({state:'visible'});report.googleBefore=await publicDigest(page,base+'/'+googleFile+'?release='+merge);assert.equal(report.googleBefore.sha256,expectedFile(googleFile).sha256);
  for(const file of [MOUTH_PNG,MOUTH_WEBP])assert.equal((await publicDigest(page,base+'/'+file+'?release='+merge)).sha256,expectedFile(file).sha256);
  const fixture=await page.evaluate(async({routeURL,storyURL,flat})=>{const[{routeOrder},{STORY_SCENES}]=await Promise.all([import(routeURL),import(storyURL)]);return{completed:routeOrder.slice(0,5),stories:Object.keys(STORY_SCENES),start:{x:flat[0]/24,z:flat[1]/(24*Math.SQRT1_2),yaw:0,selected:'confidence_lagoon'}}},{routeURL,storyURL,flat:FIXTURE.flatAtlas});assert.deepEqual(fixture.completed,['four-truths','five-aggregates','six-senses','twelve-links','eightfold-path']);report.fixture=fixture;
  // Finish the old cover's optional portrait/story-image prefetch before the
  // intentional document navigation. Do not hide its cancellations in the
  // failure classifier: images must finish loading while this page is alive.
  phase='draining-cover-prefetch';
  await page.waitForLoadState('networkidle',{timeout:30000});
  await settleResponses();
  assert.equal(phase,'draining-cover-prefetch');
  assert.equal(new URL(page.url()).searchParams.get('screen'),'title');
  const drainedScreen=await page.evaluate(()=>SutraZenAntigravityApp.getState().screen);
  assert.equal(drainedScreen,'title');
  report.coverPrefetchDrain={networkIdle:true,beforeFixtureNavigation:true,phase,screen:drainedScreen,completedAt:new Date().toISOString()};
  await context.addInitScript(({completed,stories,start})=>{if(!new URL(location.href).searchParams.has('qa-harbor'))return;localStorage.setItem('sutrazen.play.collection.v1',JSON.stringify({version:1,positionsRevision:2,completed,positions:{},activeBook:'four-purities-six-recollections'}));localStorage.setItem('sutrazen.play.story.v1',JSON.stringify({version:1,seenSceneIds:stories}));localStorage.removeItem('sutrazen.play.story-pending.v1');localStorage.setItem('sutrazen.play.continuous-position.v1',JSON.stringify({version:1,...start}));localStorage.setItem('sutrazen.play.painted-region.v1',JSON.stringify({version:1,id:'northsea',bookAtVisit:'four-purities-six-recollections'}));localStorage.setItem('sutrazen.ag.prefs.v1',JSON.stringify({lang:'zh-Hant',sfx:false,joystick:false,readerFit:'contain'}));localStorage.setItem('sutrazen.play.music.settings.v1',JSON.stringify({version:1,enabled:false}));window.__harborProgressBefore=Object.fromEntries(['sutrazen.play.collection.v1','sutrazen.play.story.v1','sutrazen.play.story-pending.v1'].map(key=>[key,localStorage.getItem(key)]));},fixture);
  phase='loading-near-harbor';await page.goto(base+'/game_antigravity/?region=northsea&qa-harbor=1&release='+merge+'#map',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.SutraZenAntigravityWorld?.getState().ready&&window.SutraZenAntigravityWorld.getState().interactive,null,{timeout:120000});
  const snapshot=()=>page.evaluate(()=>({state:SutraZenAntigravityWorld.getState(),app:SutraZenAntigravityApp.getState(),saves:Object.fromEntries(['sutrazen.play.collection.v1','sutrazen.play.story.v1','sutrazen.play.story-pending.v1'].map(key=>[key,localStorage.getItem(key)])),regionBookmark:localStorage.getItem('sutrazen.play.painted-region.v1'),movementBookmark:localStorage.getItem('sutrazen.play.continuous-position.v1')}));
  const initial=await snapshot();assert(Math.hypot(initial.state.position.x-fixture.start.x,initial.state.position.z-fixture.start.z)<.001);assert.equal(initial.state.transport,'boat');assert.equal(initial.state.currentBookId,'four-purities-six-recollections');assert(initial.state.ctaText.includes('四不壞淨港')&&initial.state.ctaText.includes('前往下一站'));assert.equal(initial.app.storyOpen,false);assert.equal(initial.app.cutscenePlaying,false);assert.equal(initial.app.hostedView.active,false);assert.deepEqual(initial.saves,await page.evaluate(()=>window.__harborProgressBefore));
  const originalTarget=initial.state.landmarks.find(row=>row.id==='confidence_lagoon')?.point;assert(originalTarget);assert(Math.hypot(originalTarget.x-ORIGINAL_PORT.x,originalTarget.y-ORIGINAL_PORT.y,originalTarget.z-ORIGINAL_PORT.z)<.00001,'Original port landmark moved');const oceanBefore=oceanCheck(initial.state),mouthBefore=await originalMouth(page,true);await page.screenshot({path:path.join(output,'near-harbor-start-public-F.jpg'),type:'jpeg',quality:82});
  await page.evaluate(()=>{document.querySelector('#ag-primary-cta').addEventListener('click',event=>{const timing=window.__harborRouteTiming={trusted:event.isTrusted,clickMs:performance.now(),planningMs:null,readyMs:null};const probe=()=>{const s=SutraZenAntigravityWorld.getState();if(s.autoWalk.planning&&timing.planningMs===null)timing.planningMs=performance.now();if(s.autoWalk.active){timing.readyMs=performance.now();return}requestAnimationFrame(probe)};requestAnimationFrame(probe)},{capture:true,once:true})});
  phase='actual-cta-navigation';await page.locator('#ag-primary-cta').click();const trace=[];let observedActive=false;const began=Date.now();while(Date.now()-began<80000){const s=await page.evaluate(()=>SutraZenAntigravityWorld.getState());trace.push({ms:Date.now()-began,position:s.position,foot:s.projectedFoot,transport:s.transport,autoWalk:s.autoWalk,moving:s.moving,blocked:s.blocked});if(s.autoWalk.active||s.autoWalk.planning)observedActive=true;if(observedActive&&!s.autoWalk.active&&!s.autoWalk.planning)break;await page.waitForTimeout(50)}
  const final=await snapshot(),target=final.state.landmarks.find(row=>row.id==='confidence_lagoon')?.point;assert.deepEqual(target,originalTarget);const arrivalError=Math.hypot(final.state.position.x-target.x,final.state.position.z-target.z);assert(observedActive&&!final.state.autoWalk.active&&!final.state.autoWalk.planning&&arrivalError<.4,'Actual CTA did not arrive at original port');assert.equal(final.state.transport,'walk');assert.equal(final.state.moving,false);assert.deepEqual(final.saves,initial.saves);assert.equal(JSON.parse(final.saves['sutrazen.play.collection.v1']).completed.length,5);assert.equal(final.app.screen,'world');assert.equal(final.app.storyOpen,false);assert.equal(final.app.hostedView.active,false);assert.equal(final.app.cutscenePlaying,false);const oceanAfter=oceanCheck(final.state);assert.deepEqual(oceanAfter,oceanBefore);assert.equal(await page.locator('.continuous-art img').evaluateAll(nodes=>nodes.filter(node=>node.style.maskImage.includes('data:image/svg+xml')).length),36);
  const boats=trace.filter(row=>row.transport==='boat'),minimumBoatX=Math.min(initial.state.projectedFoot.x,...boats.map(row=>row.foot.x)),first=trace.find(row=>Math.hypot(row.foot.x-initial.state.projectedFoot.x,row.foot.y-initial.state.projectedFoot.y)>3);assert(first);const firstCourse={dx:first.foot.x-initial.state.projectedFoot.x,dy:first.foot.y-initial.state.projectedFoot.y};assert(firstCourse.dy>0&&firstCourse.dy>Math.abs(firstCourse.dx),'Expected southward diagonal, not literalvertical movement');assert(minimumBoatX>1365,'Expected improvement from frozenC minimumboatX1345');const timing=await page.evaluate(()=>window.__harborRouteTiming);assert(timing?.trusted&&Number.isFinite(timing.readyMs));timing.clickToRouteReadyMs=timing.readyMs-timing.clickMs;
  phase='arrived-original-port';const mouthAfter=await originalMouth(page,true);await page.screenshot({path:path.join(output,'near-harbor-arrived-public-F.jpg'),type:'jpeg',quality:82});report.cases.push({name:'near-harbor-1931-1700',flatAtlas:FIXTURE.flatAtlas,viewport:FIXTURE.viewport,initial,final,originalPort:ORIGINAL_PORT,arrivalError,trace,firstCourse,minimumBoatX,comparisonReference:{frozenCMinimumBoatX:1345,localEMinimumBoatX:1402.3125,scope:'Directional/overshoot check, not exact public timing or a second public C route.'},timing,oceanContextsUnchanged:true,originalMouthBefore:mouthBefore,originalMouthAfter:mouthAfter,protectedProgressUnchanged:true,completedCount:5,result:'pass'});
  report.googleAfter=await publicDigest(page,base+'/'+googleFile+'?after='+merge);assert.deepEqual(report.googleAfter,report.googleBefore);report.googleUnchanged=true;await settleResponses();for(const file of critical)assert(report.responses.some(row=>row.file===file&&row.matchesGit),'Critical public source not observed: '+file);assert.deepEqual(report.pageErrors,[]);assert.deepEqual(report.httpErrors,[]);assert.deepEqual(report.sourceErrors,[]);report.result='pass';report.visualReviewRequired=true;
}catch(error){report.result='fail';report.error=String(error.stack||error);process.exitCode=1}
finally{phase='closing-profile';await context?.close();await settleResponses();const optionalExploreURL=base+'/play/audio/assets/explore-80bpm.mp3?v=seamless-80bpm-2';report.knownExploreMediaCancellations=report.requestFailures.filter(row=>row.error==='net::ERR_ABORTED'&&row.url===optionalExploreURL);report.unexpectedRequestFailures=report.requestFailures.filter(row=>!(row.error==='net::ERR_ABORTED'&&row.url===optionalExploreURL));if(report.result==='pass'&&report.unexpectedRequestFailures.length){report.result='fail';report.error='Unexpected requestfailure includingteardown';process.exitCode=1}if(profile)await fs.rm(profile,{recursive:true,force:true});report.expectedFiles=Object.fromEntries(expected);report.finishedAt=new Date().toISOString();await flush()}
