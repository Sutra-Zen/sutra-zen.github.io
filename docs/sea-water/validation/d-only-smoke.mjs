import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

// Run from the repository root with its static server running. The overlay
// serves exactly two base-C JS files from git memory; it never checks out or
// rewrites the uncommitted E files. Everything else proxies to the current site.
let playwright;
try { playwright = await import(process.env.PLAYWRIGHT_MODULE || 'playwright'); }
catch (error) { if (process.env.PLAYWRIGHT_MODULE) throw error; playwright = await import('/opt/codex/cua_node/lib/node_modules/playwright/index.mjs'); }
const {chromium} = playwright;
const ROOT = path.resolve(process.env.SUTRAZEN_QA_ROOT || process.cwd());
const OUT = path.resolve(process.env.OCEAN_D_QA_OUTPUT || '/tmp/ocean-d-only-qa');
const UPSTREAM = new URL(process.env.OCEAN_D_QA_UPSTREAM || 'http://127.0.0.1:3074');
const ORIGIN = new URL(process.env.OCEAN_D_QA_ORIGIN || 'http://127.0.0.1:8791');
for (const origin of [UPSTREAM, ORIGIN]) assert(origin.protocol === 'http:' && ['127.0.0.1','localhost'].includes(origin.hostname), 'Loopback HTTP origins required');
await fs.mkdir(OUT, {recursive:true});
const BASE_C = execFileSync('git', ['rev-parse','3767f6d'], {cwd:ROOT}).toString().trim();
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const hashFile = async name => sha(await fs.readFile(path.join(ROOT,name)));
const overlays = Object.fromEntries(['game_antigravity/terrain-patch.js','game25D/continuous/navigation.js'].map(name => {
  const bytes = execFileSync('git', ['show', BASE_C + ':' + name], {cwd:ROOT,maxBuffer:8*1024*1024});
  return ['/' + name, {file:name,bytes,sha256:sha(bytes),size:bytes.length}];
}));
const D_FILES = ['game_antigravity/index.html','game_antigravity/app.js','game_antigravity/world.js','game_antigravity/ocean-context.js','game_antigravity/ocean-context-data.js','game_antigravity/northern-water-gates.js'];
const {OCEAN_CONTEXT_RECORDS} = await import(new URL('file://' + path.join(ROOT,'game_antigravity/ocean-context-data.js')).href);
const imageFiles = OCEAN_CONTEXT_RECORDS.map(r => 'game25D/earth-roads/prepared/' + r.source);
const hashes = async names => Object.fromEntries(await Promise.all(names.map(async name => [name,await hashFile(name)])));
const stamp = new Date().toISOString().replace(/[:.]/g,'-');
const reportFile = path.join(OUT, 'd-only-' + stamp + '.json');
const report = {
  startedAt:new Date().toISOString(),runnerSHA256:sha(await fs.readFile(fileURLToPath(import.meta.url))),
  scope:'D-only cold browser proof: current ocean D files with only terrain-patch.js and continuous/navigation.js served as exact base-C git bytes; E filesystem files untouched. Disposable all-complete/all-story-seen fixtures, not a playthrough.',
  origin:ORIGIN.origin,upstream:UPSTREAM.origin,baseCCommit:BASE_C,
  overrides:Object.fromEntries(Object.entries(overlays).map(([url,r])=>[url,{gitObject:BASE_C+':'+r.file,sha256:r.sha256,bytes:r.size}])),
  dFilesBefore:await hashes(D_FILES),workingEFilesBefore:await hashes(Object.values(overlays).map(r=>r.file)),originalImagesBefore:await hashes(imageFiles),
  cases:[],serverErrors:[],limitations:['Linux Chromium headless only; no physical Safari/OS installation/FPS or production claim.','Each of the three cases uses a fresh browser context with service workers blocked and no-store HTTP responses. The isolated overlay serves the exact two base-C JS files from git memory.'],
};
for (const record of OCEAN_CONTEXT_RECORDS) assert.equal(report.originalImagesBefore['game25D/earth-roads/prepared/'+record.source],record.sourceSHA256);
for (const record of Object.values(overlays)) assert.notEqual(report.workingEFilesBefore[record.file],record.sha256,'Working E bytes differ from selected base-C overlay');
let requests=[];
const server = http.createServer((req,res)=>{
  const url=new URL(req.url,ORIGIN),overlay=overlays[url.pathname];
  requests.push({url:url.pathname+url.search,overlay:Boolean(overlay)});
  if(overlay){res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8','Content-Length':overlay.bytes.length,'Cache-Control':'no-store','X-Ocean-QA-Base-C':BASE_C});res.end(req.method==='HEAD'?undefined:overlay.bytes);return;}
  const proxy=http.request(new URL(req.url,UPSTREAM),{method:req.method,headers:{...req.headers,host:UPSTREAM.host,connection:'close'}},upstream=>{
    res.writeHead(upstream.statusCode,{...upstream.headers,'cache-control':'no-store'});upstream.pipe(res);
  });
  proxy.on('error',error=>{report.serverErrors.push(error.message);res.writeHead(502);res.end('QA proxy unavailable');});req.pipe(proxy);
});
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(Number(ORIGIN.port||80),ORIGIN.hostname,resolve);});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disk-cache-size=1']});
report.browserVersion=browser.version();
const cameras=[['mindfulness-south',2400,920,1440,900],['camp-portrait',2100,400,820,1180],['wisdom-south',5200,1050,1440,1080]];
try{
  const prep=await browser.newContext({serviceWorkers:'block'}),prePage=await prep.newPage();
  await prePage.goto(ORIGIN.origin+'/googlee0c995331ec518ae.html');
  const fixtures=await prePage.evaluate(async cameras=>{
    const{CATALOG}=await import('/play/collection/catalog.js');const{STORY_SCENES}=await import('/play/story/data.js?v=joy-walk-game-1');const{createContinuousTerrain}=await import('/game25D/continuous/terrain.js?v=title-north-books-1');
    const terrain=createContinuousTerrain(),points={};
    for(const[name,x,y]of cameras){const q=terrain.localToWorld('northsea',terrain.regionTerrain('northsea').pixelToWorld({x:x*1.25,y:y*1.25})),sample=terrain.sample(q.x,q.z,{radius:.2,boatYaw:0});if(!sample.walkable||sample.transport!=='boat')throw Error('Illegal full-hull fixture '+name);points[name]=q;}
    return{points,books:CATALOG.map(r=>r.id),stories:Object.keys(STORY_SCENES)};
  },cameras);await prep.close();
  for(const[name,x,y,width,height]of cameras){
    requests=[];
    const context=await browser.newContext({viewport:{width,height},serviceWorkers:'block',reducedMotion:'reduce'});
    await context.addInitScript(({point,books,stories})=>{
      localStorage.setItem('sutrazen.play.collection.v1',JSON.stringify({version:1,completed:books,positions:{},activeBook:'four-truths'}));localStorage.setItem('sutrazen.play.story.v1',JSON.stringify({version:1,seenSceneIds:stories}));localStorage.setItem('sutrazen.play.continuous-position.v1',JSON.stringify({version:1,x:point.x,z:point.z,yaw:0}));
    },{point:fixtures.points[name],books:fixtures.books,stories:fixtures.stories});
    const page=await context.newPage(),errors=[],network=[],reads=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.on('response',response=>{
      const url=new URL(response.url()),file=url.pathname==='/game_antigravity/'?'game_antigravity/index.html':url.pathname.slice(1);
      if(overlays[url.pathname]||D_FILES.includes(file))reads.push((async()=>{const bytes=await response.body();network.push({url:url.pathname+url.search,status:response.status(),sha256:sha(bytes),fromServiceWorker:response.fromServiceWorker(),baseCHeader:response.headers()['x-ocean-qa-base-c']||null,file});})());
    });
    await page.goto(ORIGIN.origin+'/game_antigravity/?region=northsea&qaD='+name+'#map');
    await page.waitForFunction(()=>window.SutraZenAntigravityWorld?.getState().ready,null,{timeout:90000});await page.waitForFunction(()=>!document.querySelector('.ag-story-overlay:not([hidden])'));
    const state=await page.evaluate(()=>{const s=window.SutraZenAntigravityWorld.getState();return{position:s.position,transport:s.transport,view:s.view,oceanContexts:s.oceanContexts};});
    assert(Math.abs(state.position.x-fixtures.points[name].x)<.001&&Math.abs(state.position.z-fixtures.points[name].z)<.001);assert.equal(state.transport,'boat');
    const masks=state.oceanContexts;assert(masks);assert.equal(masks.disposed,false);assert.equal(masks.applied.length,38);assert.equal(masks.skipped.length,0);
    const ids=Object.values(masks.applied.reduce((out,r)=>(out[r.id]=(out[r.id]||0)+1,out),{}));assert.equal(ids.length,19);assert(ids.every(n=>n===2));
    const bases=await page.locator('.continuous-art').evaluateAll(roots=>roots.map(n=>({image:getComputedStyle(n).backgroundImage,size:getComputedStyle(n).backgroundSize,position:getComputedStyle(n).backgroundPosition})));
    assert.equal(bases.length,2);assert(bases.every(r=>r.image.includes('uniform-ocean-tile')&&r.size==='1567.5px auto'&&r.position==='0% 0%'));
    const actualMaskedNodes=await page.locator('.continuous-art img').evaluateAll(nodes=>nodes.filter(n=>n.style.maskImage.includes('data:image/svg+xml')).length);assert.equal(actualMaskedNodes,38);
    await page.screenshot({path:path.join(OUT,name+'-D-after.jpg'),type:'jpeg',quality:86});
    await Promise.all(reads);
    for(const[url,overlay]of Object.entries(overlays)){const received=network.filter(r=>r.file===overlay.file);assert.equal(received.length,1);assert.equal(received[0].sha256,overlay.sha256);assert.equal(received[0].baseCHeader,BASE_C);}
    for(const file of D_FILES){const received=network.find(r=>r.file===file);assert(received,'Current D file downloaded: '+file);assert.equal(received.sha256,report.dFilesBefore[file]);}
    for(const file of ['game_antigravity/app.js','game_antigravity/world.js'])assert(network.find(r=>r.file===file).url.endsWith('?v=ocean-context-20261212-1'));
    assert(network.every(r=>r.status===200&&!r.fromServiceWorker));assert.deepEqual(errors,[]);
    report.cases.push({name,nativePixel:[x,y],viewport:[width,height],freshContext:true,expected:fixtures.points[name],state,bases,actualMaskedNodes,receivedBindings:network,requests:requests.length,overlayRequests:requests.filter(r=>r.overlay),errors});
    await fs.writeFile(reportFile,JSON.stringify(report,null,2));console.log('PASS cold D '+name);await context.close();
  }
  assert.deepEqual(report.serverErrors,[]);report.result='PASS';
}catch(error){report.result='FAIL';report.error=error.stack;process.exitCode=1;console.log(error.stack);}
finally{
  await browser.close();await new Promise(resolve=>server.close(resolve));report.completedAt=new Date().toISOString();
  report.dFilesAfter=await hashes(D_FILES);report.workingEFilesAfter=await hashes(Object.values(overlays).map(r=>r.file));report.originalImagesAfter=await hashes(imageFiles);
  report.dFilesChangedDuringRun=JSON.stringify(report.dFilesBefore)!==JSON.stringify(report.dFilesAfter);report.workingEFilesChangedDuringRun=JSON.stringify(report.workingEFilesBefore)!==JSON.stringify(report.workingEFilesAfter);report.originalImagesChangedDuringRun=JSON.stringify(report.originalImagesBefore)!==JSON.stringify(report.originalImagesAfter);
  await fs.writeFile(reportFile,JSON.stringify(report,null,2));console.log(JSON.stringify({report:reportFile,result:report.result,cases:report.cases.length,dFilesChangedDuringRun:report.dFilesChangedDuringRun,workingEFilesChangedDuringRun:report.workingEFilesChangedDuringRun,originalImagesChangedDuringRun:report.originalImagesChangedDuringRun}));
}
