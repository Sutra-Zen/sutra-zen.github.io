// CPU route/save checks for the single painted entry. Browser/story presentation
// is verified separately; these assertions do not stand in for rendered pixels.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {publicGameDestination} from '../play/journey/routing.js';
import {routeOrder} from '../play/route/data.js';
import {CATALOG} from '../play/collection/catalog.js';
import {getGameBookAccess} from '../play/route/eligibility.js';
import {getRequiredStoryEvent} from '../play/story/flow.js';
import {BOOK_FLOWS} from '../play/story/handoff.js';
import {STORY_SCENES} from '../play/story/data.js';

const root=fileURLToPath(new URL('../',import.meta.url));
const output=process.env.SUTRAZEN_ENTRY_OUTPUT||'/tmp/sutrazen-single-entry-cpu';fs.mkdirSync(output,{recursive:true});
const baseline='2a19c58fa5b417c476b507f00b8f707d4da2510d',sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const ownedSources=['game/index.html','play/journey/entry.js','play/journey/routing.js','play/journey/journey.js','play/journey/journey.css','play/title-screen.js','scripts/build-game-entry.py','scripts/check-single-game-entry.mjs'];
const snapshot=()=>Object.fromEntries(ownedSources.map(file=>[file,sha(fs.readFileSync(path.join(root,file)))]));
const report={result:'running',baseline,scope:'CPU URL and save/progress guard; no browser/rendered or physical device claim',sourceSHA256:snapshot(),tests:[]};
const check=(name,fn)=>{const data=fn();report.tests.push({name,result:'pass',data});console.log('PASS',name);};
const memory=()=>{const data=new Map();return{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k),snapshot:()=>JSON.stringify([...data])};};
try{
 check('public-entry-keeps-title-and-forwards-explicit-bookmarks-without-a-mode-menu',()=>{
  const examples=[
   ['/game/','/game/',{}],['/game/?mapMode=2d#map','/game25D/continuous/',{}],['/game/?screen=title','/game/',{screen:'title'}],
   ['/game/?mapMode=3d','/game/',{}],['/game/?screen=title#map','/game/',{screen:'title'}],
   ['/game/?region=fjord&entry=sandsea&auto=next','/game25D/continuous/',{region:'fjord',entry:'sandsea',auto:'next'}],
   ['/game/?story=required&enterBook=six-senses#map','/play/journey/',{story:'required',enterBook:'six-senses'}],
   ['/game/?completed=four-truths#map','/play/journey/',{completed:'four-truths'}],['/game/#opening','/play/journey/',{}],
   ['/game/#city','/play/city/',{}],['/game/#shelf','/play/visual-v2/shelf.html',{}],
  ];
  return examples.map(([input,pathname,params])=>{const actual=new URL(publicGameDestination('https://example.test'+input));assert.equal(actual.pathname,pathname);assert.equal(actual.origin,'https://example.test');assert(!actual.searchParams.has('mapMode'));assert.equal(actual.searchParams.has('screen'),params.screen==='title');for(const[k,v]of Object.entries(params))assert.equal(actual.searchParams.get(k),v);return{input,destination:actual.pathname+actual.search+actual.hash};});
 });
 check('active-title-reuses-original-prologue-art-music-and-one-painted-entry',()=>{
  const game=fs.readFileSync(path.join(root,'game/index.html'),'utf8'),title=fs.readFileSync(path.join(root,'play/title-screen.js'),'utf8'),journey=fs.readFileSync(path.join(root,'play/journey/journey.js'),'utf8'),entry=fs.readFileSync(path.join(root,'play/journey/entry.js'),'utf8');
  assert.equal((game.match(/data-title-start(?:>|\s)/g)||[]).length,1);assert.equal((game.match(/data-title-settings(?:>|\s)/g)||[]).length,1);
  assert(game.includes('/play/assets/CC1A7C32-0620-4DB2-BCD2-A9457A83C259.jpeg'));assert(!/data-title-3d|data-title-25d|data-title-mode/.test(game));
  assert(title.includes("singlePainted=false"));assert(title.includes("startJourney({mode:'25d'})"));assert(title.includes("prologue=initializePrologue"));
  assert(journey.includes('initializeGameShell({active:\'map\'})'));assert(journey.includes('singlePainted:true'));assert(journey.includes('onEnterMap:()=>{shell.setVisible(false);beginStory();}'));
  const journeyStateListener=journey.slice(journey.indexOf("window.addEventListener('sutrazen:journey-state'"),journey.indexOf("window.addEventListener('pageshow'"));assert(journeyStateListener.includes('if(publicEntry)return;'));assert(journeyStateListener.indexOf('if(publicEntry)return;')<journeyStateListener.indexOf('navigate('),'title settings must preserve temporary restore/reset in this document');
  assert(entry.includes("destination.pathname==='/game/'"));assert(entry.includes("import('./journey.js"));
  return{singleEnterButton:true,originalTitleArt:true,originalPrologueAndMusicOwner:true,originalTrainAndStoryGate:true,titleSettingsPreserveTemporaryRestoreAndReset:true,scope:'Source/DOM contract only; original trusted browser actions and visible image/music/settings behavior are checked separately.'};
 });
 const local=memory(),session=memory();globalThis.localStorage=local;globalThis.sessionStorage=session;globalThis.location={pathname:'/play/city/'};
 const mode=await import('../play/map-mode.js');
 check('active-map-ignores-both-old-display-preferences-without-changing-progress',()=>{
  const saved={version:1,positions:{'four-truths':5},completed:[],activeBook:'four-truths'};
  local.setItem('sutrazen.play.collection.v1',JSON.stringify(saved));local.setItem('sutrazen.play.continuous-position.v1',JSON.stringify({version:1,x:21.4,z:66.2,yaw:1}));
  const before=[local.getItem('sutrazen.play.collection.v1'),local.getItem('sutrazen.play.continuous-position.v1')];
  const rows=[];
  for(const pathname of ['/game/','/game25D/continuous/','/play/city/','/play/visual-v2/shelf.html','/four-truths/book/'])for(const old of ['2d','3d','25d']){
   globalThis.location.pathname=pathname;local.setItem(mode.MAP_MODE_KEY,old);session.setItem(mode.MAP_MODE_SESSION_KEY,old);
   assert.equal(mode.getMapMode(),'25d');for(const requested of ['2d','3d','25d'])assert(new URL(mode.getMapURL(requested)).pathname.endsWith('/game25D/continuous/'));
   assert.equal(mode.setMapMode(old).mode,'25d');assert.equal(local.getItem(mode.MAP_MODE_KEY),'25d');assert.equal(session.getItem(mode.MAP_MODE_SESSION_KEY),null);rows.push({pathname,old,active:'25d'});
  }
  assert.deepEqual([local.getItem('sutrazen.play.collection.v1'),local.getItem('sutrazen.play.continuous-position.v1')],before);
  globalThis.localStorage={getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}};globalThis.sessionStorage=globalThis.localStorage;
  assert.equal(mode.getMapMode(),'25d');assert.equal(mode.setMapMode('3d').mode,'25d');assert.throws(()=>mode.setMapMode('unknown'),TypeError);
  return{combinations:rows.length,blockedStorageStill25D:true,bookAndWorldPositionBytesUnchanged:true};
 });
 check('legacy-direct-archives-remain-separate-without-active-links',()=>{
  globalThis.localStorage=local;globalThis.sessionStorage=session;globalThis.location.pathname='/game2D/';assert.equal(mode.getMapMode(),'2d');assert(new URL(mode.getMapURL()).pathname.endsWith('/game2D/'));
  globalThis.location.pathname='/game3D/';assert.equal(mode.getMapMode(),'3d');assert(new URL(mode.getMapURL()).pathname.endsWith('/game3D/'));
  globalThis.location.pathname='/play/city/';assert.equal(mode.getMapMode(),'25d');assert(new URL(mode.getMapURL('3d')).pathname.endsWith('/game25D/continuous/'));
  const old=execFileSync('git',['show',baseline+':game/index.html'],{cwd:root});const archived=fs.readFileSync(path.join(root,'game2D/index.html'));assert(old.equals(archived));
  const game=fs.readFileSync(path.join(root,'game/index.html'),'utf8'),shell=fs.readFileSync(path.join(root,'play/game-shell.js'),'utf8'),host=fs.readFileSync(path.join(root,'play/journey/index.html'),'utf8');
  assert(!/worldmap-v4\/worldmap\.js|data-title-3d|data-title-25d/.test(game));assert(!/data-game-map-settings|name="game-map-mode"|game-map-menu/.test(shell));assert(!/worldmap-v4\/worldmap\.js|worldmap-master-concept|game3D\//.test(host));
  return{archiveSHA256:sha(archived),noAssetsCopied:true,smallPublicEntryBytes:Buffer.byteLength(game)};
 });
 check('all-fourteen-mainline-entry-outro-and-reward-orders-remain-original',()=>{
  const rows=[];
  for(let prefix=0;prefix<routeOrder.length;prefix++){
   const book=routeOrder[prefix],completed=routeOrder.slice(0,prefix),seen=routeOrder.slice(0,prefix).flatMap(id=>[...BOOK_FLOWS[id].entry,...BOOK_FLOWS[id].outro]);
   const saved={version:1,completed,positions:{},activeBook:book},before=JSON.stringify(saved);
   assert.equal(getRequiredStoryEvent(saved,seen,null,{includeEntry:true}),BOOK_FLOWS[book].entry.find(id=>!seen.includes(id))??null);
   for(let i=0;i<routeOrder.length;i++){const a=getGameBookAccess(routeOrder[i],completed,{});assert.equal(a.canRead,i<=prefix);assert.equal(a.canComplete,i===prefix);}
   const after={...saved,completed:[...completed,book]},outro=BOOK_FLOWS[book].outro;
   let rewardCount=0;
   if(outro.length){
    assert.equal(getRequiredStoryEvent(after,seen,null,{includeEntry:false}),outro[0]);
    for(const id of outro){assert(STORY_SCENES[id]);if(STORY_SCENES[id].phase==='reward')assert(!STORY_SCENES[id].actorId,'module notice must not introduce portrait');}
    const notice=STORY_SCENES[STORY_SCENES[outro.at(-1)].nextSceneId];
    if(prefix<13){assert.equal(notice?.phase,'reward');assert(!notice.actorId);assert.equal(notice.action,'return-map');rewardCount=1;}
    else{assert.equal(STORY_SCENES[outro.at(-1)].action,'start-ending');assert.equal(STORY_SCENES[outro.at(-1)].nextLabel,'觀看結局');}
   }
   assert.equal(JSON.stringify(saved),before);rows.push({book,entry:BOOK_FLOWS[book].entry.length,outro:outro.length,rewardCount});
  }
  return rows;
 });
 check('original-book-art-text-and-save-engines-not-migrated',()=>{
  const bookRoots=CATALOG.map(b=>new URL(b.reader,'https://example.test/play/collection/catalog.js').pathname.split('/')[1]);
  const paths=[...bookRoots,'play/collection/store.js','play/collection/migrations.js','play/story','play/route','play/ending','play/opening','play/prologue','game/manifest.webmanifest','game/icons','googlee0c995331ec518ae.html'];
  const files=execFileSync('git',['ls-tree','-rz','--name-only',baseline,'--',...paths],{cwd:root}).toString().split('\0').filter(Boolean);let bytes=0;const readerCacheQueryExceptions=[];
  const oldTag=Buffer.from('../../play/collection/reader-bridge.js?v=painted-world-game-1'),newTag=Buffer.from('../../play/collection/reader-bridge.js?v=title-north-books-1');
  for(const file of files){
   const before=execFileSync('git',['show',baseline+':'+file],{cwd:root,maxBuffer:128*1024*1024}),after=fs.readFileSync(path.join(root,file));let comparable=after;
   if(bookRoots.some(id=>file===id+'/book/index.html')){
    assert.equal(after.toString().split(newTag.toString()).length-1,1,file+' exactly one new bridge query');
    assert.equal(before.toString().split(oldTag.toString()).length-1,1,file+' exactly one original bridge query');
    comparable=Buffer.from(after.toString().replace(newTag.toString(),oldTag.toString()));
    readerCacheQueryExceptions.push({file,exception:'Exact bridge script query replacement only',beforeSHA256:sha(before),actualSHA256:sha(after),normalizedSHA256:sha(comparable)});
   }
   assert(before.equals(comparable),'protected source changed beyond exact query exception '+file);bytes+=before.length;
  }
  assert.equal(readerCacheQueryExceptions.length,14);
  return{files:files.length,bytes,baseline,byteIdenticalFiles:files.length-14,readerCacheQueryExceptions};
 });
 report.result='pass';
}catch(error){report.result='fail';report.error=String(error.stack||error);throw error;}finally{report.sourceStable=JSON.stringify(report.sourceSHA256)===JSON.stringify(snapshot());if(!report.sourceStable){report.result='fail';process.exitCode=1;}fs.writeFileSync(path.join(output,'report.json'),JSON.stringify(report,null,2)+'\n');}
