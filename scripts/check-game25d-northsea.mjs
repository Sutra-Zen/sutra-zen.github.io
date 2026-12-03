// Run: node scripts/check-game25d-northsea.mjs
// CPU geometry and original eligibility only; no browser, GPU or saved-state writes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createNorthseaTerrain,NORTHSEA_GEOGRAPHY as G} from '../game25D/northsea/terrain.js';
import {createNorthseaNavigation} from '../game25D/northsea/navigation.js';
import {NORTHSEA_LANDMARKS,NORTHSEA_BOOK_IDS} from '../game25D/northsea/routes.js';
import {LANDMARKS,PRIMARY_BOOK_LANDMARK} from '../play/worldmap-v4/data.js';
import {getGameBookAccess} from '../play/route/eligibility.js';
import {routeOrder} from '../play/route/data.js';

const root=fileURLToPath(new URL('../',import.meta.url));
const output=path.resolve(process.env.SUTRAZEN_NORTHSEA_CHECK_OUTPUT||'/tmp/sutrazen-northsea-cpu');
fs.mkdirSync(output,{recursive:true});
const sourceFiles=['scripts/check-game25d-northsea.mjs','game25D/northsea/geography.js','game25D/northsea/terrain.js','game25D/northsea/navigation.js','game25D/northsea/routes.js','game25D/wisdom/navigation.js','play/worldmap-v4/data.js','play/route/eligibility.js','play/route/data.js'];
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');
const sourceSHA256=Object.fromEntries(sourceFiles.map(file=>[file,sha(file)]));
const report={result:'running',scope:'Pure Node CPU checks with the actual authored terrain, physical navigator and original book eligibility. No browser/GPU, user storage or physical Safari claim.',tests:[],sourceSHA256};
const check=(name,run)=>{run();report.tests.push({name,result:'pass'});console.log('PASS',name);};
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const canonical=new Map(LANDMARKS.map(m=>[m.id,m]));
const terrain=createNorthseaTerrain({isRegionOpen:()=>true});
const navigation=createNorthseaNavigation(terrain);
const targets=[['entry',terrain.entry],...G.landmarks.map(m=>[m.id,terrain.landmarkAccess(m.id).interaction])];
const entries=[...targets,...G.docks.map(d=>['dock-'+d.id,terrain.pixelToWorld(d.point)])];

try{
 check('cpu-imports-need-no-window-document-or-renderer',()=>{
  assert.equal(typeof globalThis.window,'undefined');
  assert.equal(typeof globalThis.document,'undefined');
  for(const file of sourceFiles.filter(file=>file.startsWith('game25D/'))){
   const text=fs.readFileSync(path.join(root,file),'utf8');
   assert(!/from\s+['"]three|localStorage|sessionStorage|window\.|document\./.test(text),file);
  }
 });
 check('fourteen-legal-points-with-six-wet-docks-and-real-entry',()=>{
  assert.equal(entries.length,14);
  report.points=entries.map(([id,point])=>{
   const surface=terrain.sample(point.x,point.z,{radius:G.footRadius});
   assert(surface.walkable,id);assert(terrain.isWalkable(point.x,point.z,G.footRadius),id);
   assert(Number.isFinite(surface.height),id);
   if(id==='entry'||id.startsWith('dock-'))assert.equal(surface.transport,'boat',id);
   else assert.equal(surface.transport,'walk',id);
   return{id,point,surface};
  });
  assert.deepEqual(terrain.project(terrain.entry),{x:G.entryPixel.x,y:G.entryPixel.y});
  report.entry={logicalPixel:terrain.project(terrain.entry),nativePixel:{x:G.entryPixel.x/G.sourceScale,y:G.entryPixel.y/G.sourceScale}};
 });
 check('twenty-nine-authored-routes-pass-226-bidirectional-physical-edges',()=>{
  assert.equal(terrain.routes.length,29);
  const routes=[];let checked=0;
  for(const route of terrain.routes){
   let count=0;
   for(let i=1;i<route.points.length;i++)for(const direction of ['forward','reverse']){
    const a=route.points[direction==='forward'?i-1:i],b=route.points[direction==='forward'?i:i-1];
    const step=terrain.solveMotion(a,{x:b.x-a.x,z:b.z-a.z},{radius:G.footRadius});
    const label=route.id+' edge '+i+' '+direction;
    assert(!step.invalidStart,label);assert(!step.blocked,label+': '+step.blockedReason);
    assert(step.walkable,label);assert(distance(step,b)<=.012,label);
    count++;checked++;
   }
   routes.push({id:route.id,checkedEdges:count});
  }
  assert.equal(checked,226);report.routeEdges={routes:routes.length,checkedEdges:checked,directions:['forward','reverse'],byRoute:routes};
 });
 check('all-64-target-pairs-follow-the-actual-terrain-without-teleporting',()=>{
  const pairs=[];
  for(const [from,a]of targets)for(const [to,b]of targets){
   const plan=navigation.plan(a,b),label=from+' -> '+to;
   assert(plan,label+' has no physical plan');assert(Number.isFinite(plan.seconds)&&plan.seconds>=0,label);
   let cursor={...a},index=0,steps=0,modeChanges=0,lastMode=terrain.isSailing(cursor);
   while(index<plan.waypoints.length&&steps<10000){
    const step=navigation.step(cursor,plan.waypoints[index],1/60,{speed:terrain.speedAt(cursor)});
    assert(!step.blocked||step.arrived,label+': '+step.reason);
    assert(terrain.isWalkable(step.position.x,step.position.z,G.footRadius),label+' left supported terrain');
    cursor=step.position;steps++;
    if(step.arrived)index++;
    const mode=terrain.isSailing(cursor);if(mode!==lastMode){modeChanges++;lastMode=mode;}
   }
   assert.equal(index,plan.waypoints.length,label+' did not finish');
   const error=distance(cursor,b);assert(error<.09,label+' missed target');
   if(from==='entry'&&to!=='entry')assert.equal(modeChanges,1,label+' must land once');
   if(from!=='entry'&&to==='entry')assert.equal(modeChanges,1,label+' must board once');
   pairs.push({from,to,steps,modeChanges,error,distance:plan.distance,seconds:plan.seconds,seaDistance:plan.seaDistance,landDistance:plan.landDistance});
  }
  assert.equal(pairs.length,64);report.pairs=pairs;
 });
 check('original-two-books-aliases-and-single-snow-reading-entry',()=>{
  assert.deepEqual(NORTHSEA_BOOK_IDS,['five-roots-powers','seven-factors']);
  assert.equal(NORTHSEA_LANDMARKS.length,7);
  for(const m of NORTHSEA_LANDMARKS){
   assert.equal(canonical.get(m.id)?.bookId,m.bookId,m.id);
   assert.equal(canonical.get(m.accessLandmarkId)?.bookId,m.bookId,m.id);
  }
  const roots=NORTHSEA_LANDMARKS.filter(m=>m.bookId==='five-roots-powers');
  assert.equal(roots.length,6);assert(roots.every(m=>m.accessLandmarkId==='faculties_overview'));
  assert.deepEqual(NORTHSEA_LANDMARKS.filter(m=>m.bookId==='seven-factors').map(m=>m.id),['awakening_overview']);
  assert.equal(PRIMARY_BOOK_LANDMARK['five-roots-powers'],'faculties_overview');
  assert.equal(PRIMARY_BOOK_LANDMARK['seven-factors'],'awakening_overview');
 });
 check('reading-locks-follow-original-prefixes-without-closing-public-paths',()=>{
  const results=[];
  for(const prefix of [10,11,12]){
   const completed=routeOrder.slice(0,prefix),before=JSON.stringify(completed);
   const eligible=id=>{const m=canonical.get(id);return Boolean(m&&getGameBookAccess(m.bookId,completed,{}).canRead);};
   const locked=createNorthseaTerrain({isRegionOpen:eligible});
   for(const m of NORTHSEA_LANDMARKS){
    const access=locked.landmarkAccess(m.id),expected=getGameBookAccess(m.bookId,completed,{}).canRead;
    assert.equal(access.unlocked,expected,prefix+' '+m.id);
    assert(locked.isWalkable(access.interaction.x,access.interaction.z,G.footRadius),m.id+' public path closed');
    results.push({prefix,id:m.id,canRead:expected,physicallyReachable:true});
   }
   assert.equal(JSON.stringify(completed),before);
  }
  assert(results.filter(r=>r.prefix===10).every(r=>!r.canRead));
  assert(results.filter(r=>r.prefix===11&&r.id!=='awakening_overview').every(r=>r.canRead));
  assert.equal(results.find(r=>r.prefix===11&&r.id==='awakening_overview').canRead,false);
  assert(results.filter(r=>r.prefix===12).every(r=>r.canRead));report.readingLocks=results;
 });
 check('sea-is-boat-only-three-times-normal-dry-path-speed',()=>{
  const sea=terrain.pixelToWorld(G.docks[0].point),land=terrain.pixelToWorld(G.docks[0].land);
  assert.equal(terrain.sample(sea.x,sea.z,{radius:G.footRadius}).transport,'boat');
  assert.equal(terrain.sample(land.x,land.z,{radius:G.footRadius}).transport,'walk');
  const seaSpeed=terrain.speedAt(sea),landSpeed=terrain.speedAt(land);
  assert.equal(seaSpeed,16.8);assert.equal(landSpeed,5.6);assert(Math.abs(seaSpeed/landSpeed-3)<1e-12);
  const dt=.1,waterStep=terrain.solveMotion(sea,{x:0,z:seaSpeed*dt},{radius:G.footRadius}),dryStep=terrain.solveMotion(land,{x:0,z:-landSpeed*dt},{radius:G.footRadius});
  assert(!waterStep.blocked&&!dryStep.blocked);assert.equal(waterStep.transport,'boat');assert.equal(dryStep.transport,'walk');
  assert(Math.abs(distance(sea,waterStep)/distance(land,dryStep)-3)<1e-10);
  report.transport={seaSpeed,landSpeed,ratio:seaSpeed/landSpeed,actualEqualTimeDistance:{dt,sea:distance(sea,waterStep),land:distance(land,dryStep)}};
 });
 report.result='pass';
}catch(error){report.result='fail';report.error=error.stack;process.exitCode=1;}
report.count=report.tests.length;
report.sourceStable=Object.entries(sourceSHA256).every(([file,hash])=>sha(file)===hash);
if(!report.sourceStable){report.result='fail';process.exitCode=1;}
fs.writeFileSync(path.join(output,'validation.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({result:report.result,count:report.count,sourceStable:report.sourceStable,legalPoints:report.points?.length,routeEdges:report.routeEdges?.checkedEdges,allPairs:report.pairs?.length,error:report.error,report:path.join(output,'validation.json')}));
