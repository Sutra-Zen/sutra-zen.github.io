// Actual AG terrain, five completed chapters, legal sea/hull/dock regression.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createContinuousTerrain} from '../game25D/continuous/terrain.js';
import {createContinuousNavigation} from '../game25D/continuous/navigation.js';
import {createAntigravityTerrain} from '../game_antigravity/terrain-patch.js';
import {withContinuousDisplayAccess,createContinuousDisplayLandmarks} from '../game25D/continuous/display-landmarks.js';
import {REGIONAL_LANDMARKS} from '../game25D/regions.js';
import {LANDMARKS} from '../play/worldmap-v4/data.js';
import {routeOrder} from '../play/route/data.js';
import {getGameBookAccess} from '../play/route/eligibility.js';
const root=fileURLToPath(new URL('../',import.meta.url));
const baseline='bb4bf18b78dce2e9f4e1782daba1378a8dac3a7e';
const watched=['game25D/continuous/navigation.js','game_antigravity/terrain-patch.js','game_antigravity/northern-water-gates.js','scripts/check-harbor-approach.mjs'];
const snapshot=()=>Object.fromEntries(watched.map(file=>[file,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex')]));
const sourceBefore=snapshot();
let source=execFileSync('git',['show',baseline+':game25D/continuous/navigation.js'],{cwd:root,encoding:'utf8'});
source=source.replace("'./painted-roads.js?v=title-north-books-1'",JSON.stringify(new URL('../game25D/continuous/painted-roads.js?v=title-north-books-1',import.meta.url).href));
const {createContinuousNavigation:createBefore}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const completed=routeOrder.slice(0,5),byId=new Map(LANDMARKS.map(m=>[m.id,m]));
const display=createContinuousDisplayLandmarks(REGIONAL_LANDMARKS);
const canEnter=id=>{const d=display.find(m=>m.id===id),m=byId.get(d?.accessLandmarkId||d?.alias||id);return Boolean(m&&(m.bookId===null||getGameBookAccess(m.bookId,completed,{}).canRead));};
const oldPatch=execFileSync('git',['show',baseline+':game_antigravity/terrain-patch.js'],{cwd:root,encoding:'utf8'});
const {createAntigravityTerrain:createBeforePatch}=await import('data:text/javascript;base64,'+Buffer.from(oldPatch).toString('base64'));
const shared=withContinuousDisplayAccess(createContinuousTerrain({isRegionOpen:canEnter,isGateOpen:canEnter}));
const originalTerrain=createBeforePatch(shared),terrain=createAntigravityTerrain(shared);
const options={costSpacing:8,joinLimit:10},before=createBefore(originalTerrain,options),after=createContinuousNavigation(terrain,options);
const target=terrain.landmarkAccess('confidence_lagoon').interaction;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const transitions=p=>p.waypoints.filter(w=>w.transportTransition).map(w=>w.transportTransition.id);
const fixtures=[{id:'above-harbor-near',pixel:{x:1931,y:1700}},
 {id:'above-harbor-offshore',pixel:{x:1931,y:1300}},
 {id:'east-open-north-sea',pixel:{x:8047.5,y:1250}},
 {id:'south-mindfulness-water',pixel:{x:3800,y:1300}},
 {id:'west-open-water',pixel:{x:3000,y:1300}},
 {id:'already-clear-bay-diagonal',pixel:{x:2300,y:1400}},
 {id:'west-bay-headland-stays-protected',pixel:{x:1900,y:1300}}];
const report={status:'running',baseline,scope:'Current AG wrapper and real authored terrain, five completed chapters; CPU geometry/motor evidence, no browser claim.',completed,target,cases:[]};
let improvements=0,refinedCases=0;
for(const f of fixtures){
 const start=terrain.pixelToWorld(f.pixel),sample=terrain.sample(start.x,start.z,{radius:.2});
 assert(sample.walkable&&sample.transport==='boat',f.id+' must be actual open water');
 const old=before.plan(start,target),began=performance.now(),plan=after.plan(start,target),ms=performance.now()-began;
 assert(old&&plan,f.id+' must retain a route');assert(plan.seconds<=old.seconds+1e-7,f.id+' became slower');
 assert(transitions(plan).every(id=>originalTerrain.transportLinks.some(link=>link.id===id)),f.id+' invented docking handoff');
 assert(transitions(plan).some(id=>id.startsWith('faith-ferry:')&&id.endsWith(':in')));
 const refinement=plan.seaApproachRefinement;
 if(refinement){assert(refinement.probes<=refinement.budget);if(refinement.improved){refinedCases++;assert(refinement.afterSeconds<refinement.beforeSeconds);}}
 let cursor=start,yaw=0,segments=0,steps=0;
 for(const waypoint of plan.waypoints){
  if(waypoint.transportTransition){assert(terrain.validTransportLink(waypoint.transportTransition));}
  else {const angle=Math.atan2(waypoint.x-cursor.x,waypoint.z-cursor.z),q=terrain.solveMotion(cursor,{x:waypoint.x-cursor.x,z:waypoint.z-cursor.z},{radius:.2,fromYaw:yaw,boatYaw:angle});assert(!q.invalidStart&&!q.blocked&&q.walkable!==false,f.id+' illegal segment: '+q.blockedReason);assert(dist(q,waypoint)<.012);yaw=angle;segments++;}
  cursor=waypoint;
 }
 cursor=start;yaw=0;let index=0;
 while(index<plan.waypoints.length&&steps<12000){const goal=plan.waypoints[index],angle=Math.atan2(goal.x-cursor.x,goal.z-cursor.z),q=after.step(cursor,goal,.05,{speed:terrain.moveSpeedAt(cursor),fromYaw:yaw,boatYaw:angle});assert(!q.blocked||q.arrived,f.id+' motor blocked: '+q.reason);assert(terrain.isWalkable(q.position.x,q.position.z,.2));cursor=q.position;yaw=Number.isFinite(q.heldBoatYaw)?q.heldBoatYaw:angle;steps++;if(q.arrived)index++;}
 assert.equal(index,plan.waypoints.length,f.id+' motor did not arrive');assert(dist(cursor,target)<.09);
 if(plan.distance<old.distance-1e-5)improvements++;
 const oldBoat=old.waypoints.find(w=>w.transportTransition),newBoat=plan.waypoints.find(w=>w.transportTransition);
 const entry={id:f.id,pixel:f.pixel,start,beforeFirstDelta:{x:terrain.project(old.waypoints[0]).x-f.pixel.x,y:terrain.project(old.waypoints[0]).y-f.pixel.y},afterFirstDelta:{x:terrain.project(plan.waypoints[0]).x-f.pixel.x,y:terrain.project(plan.waypoints[0]).y-f.pixel.y},beforeApproach:oldBoat?.transportTransition?.from,afterApproach:newBoat?.transportTransition?.from,beforeDistance:old.distance,afterDistance:plan.distance,beforeSeconds:old.seconds,afterSeconds:plan.seconds,planningMs:ms,refinement,transportLinks:transitions(plan),segments,steps,arrivalError:dist(cursor,target)};report.cases.push(entry);console.log(JSON.stringify(entry));
}
assert(improvements>=2,'Offshore regressions must actually improve');
const landStart=terrain.landmarkAccess('truth_wheel_ruin').interaction,landTarget=terrain.landmarkAccess('path_station').interaction;
const oldLand=before.plan(landStart,landTarget),newLand=after.plan(landStart,landTarget);
assert(oldLand&&newLand);assert.deepEqual(newLand.waypoints,oldLand.waypoints,'Land planner must remain identical');
const legacyNew=createContinuousNavigation(originalTerrain,options),legacySeaStart=originalTerrain.pixelToWorld({x:3000,y:1300});
assert.deepEqual(legacyNew.plan(legacySeaStart,target).waypoints,before.plan(legacySeaStart,target).waypoints,'Shared legacy sea planner changed without AG opt-in');
const protectedPoints=[];
for(const regionId of ['wisdom','bamboo','effort','sandsea','fjord','peninsula','northsea']){
 const local=shared.regionTerrain(regionId);
 for(const solid of local.geography.solids||[]){
  const polygon=solid.polygon;if(!polygon?.length)continue;
  const pixel={x:polygon.reduce((sum,p)=>sum+p[0],0)/polygon.length,y:polygon.reduce((sum,p)=>sum+p[1],0)/polygon.length};
  const point=shared.localToWorld(regionId,local.pixelToWorld(pixel,solid.height??polygon[0][2]??0));if(!point)continue;
  const old=originalTerrain.sample(point.x,point.z,{radius:.2}),now=terrain.sample(point.x,point.z,{radius:.2});
  if(!old.walkable){assert(!now.walkable,regionId+':'+solid.id+' protected solid opened');protectedPoints.push({regionId,id:solid.id,point,reason:now.blockedReason});}
 }
 for(const mark of local.geography.landmarks||[]){const point=originalTerrain.landmarkAccess(mark.id)?.interaction;if(!point)continue;const old=originalTerrain.sample(point.x,point.z,{radius:.2}),now=terrain.sample(point.x,point.z,{radius:.2});assert.equal(now.walkable,old.walkable,mark.id+' access changed');assert.equal(now.transport,old.transport,mark.id+' transport changed');}
}
assert(protectedPoints.length>25,'Protected solid fixture unexpectedly empty');
const addedWater=[];
for(const pixel of [{x:8047.5,y:1700},{x:8047.5,y:1900},{x:5000,y:1750},{x:3000,y:1600}]){
 const point={x:pixel.x/24,z:pixel.y/(24*Math.SQRT1_2)};assert(!originalTerrain.isWalkable(point.x,point.z,.2),'Fixture already had water support');
 for(let i=0;i<8;i++)assert(terrain.sample(point.x,point.z,{radius:.2,boatYaw:i*Math.PI/4}).walkable,'Added water does not fit full hull '+JSON.stringify(pixel));
 assert.equal(terrain.heightAt(point.x,point.z),0);assert.equal(terrain.speedAt(point),16.8);assert(terrain.isSailing(point));assert.equal(terrain.locate(point).transport,'boat');
 const projected=terrain.pixelToWorld(pixel);assert(dist(point,projected)<1e-8);assert.equal(projected.y,0);
 const near=terrain.nearestWalkable(point,{radius:.2});assert(dist(point,near)<1e-8,'Water pose snapped away');addedWater.push({pixel,point,headings:8});
}
const coastStart={x:8047.5/24,z:1700/(24*Math.SQRT1_2)},coastEnd={x:8047.5/24,z:2600/(24*Math.SQRT1_2)},coastMotion=terrain.solveMotion(coastStart,{x:0,z:coastEnd.z-coastStart.z},{radius:.2,boatYaw:0});
assert(coastMotion.blocked&&coastMotion.transport==='boat','Sea-to-mainland chord bypassed shore');
assert(terrain.project(coastMotion).y<2370,'Boat entered original Bamboo mainland');
report.waterSafety={retainedProtectedSolids:protectedPoints.length,protectedPoints,addedWater,blockedCoastChord:{start:coastStart,end:coastEnd,stopped:terrain.project(coastMotion),reason:coastMotion.blockedReason}};
const output=path.resolve(process.env.SUTRAZEN_HARBOR_REPORT||'/tmp/sutrazen-harbor-approach/validation.json');
assert.deepEqual(terrain.transportLinks,originalTerrain.transportLinks,'Public dock links changed');
assert.equal(terrain.transportTransition,originalTerrain.transportTransition,'Live docking guard changed');
assert.equal(terrain.validTransportLink,originalTerrain.validTransportLink,'Dock clearance validator changed');
assert.deepEqual(snapshot(),sourceBefore,'Test sources changed during execution');
report.status='pass';report.improvedCases=improvements;report.refinedCases=refinedCases;report.landPlanExactlyUnchanged=true;report.legacySharedSeaPlanExactlyUnchanged=true;report.dockLinksAndGuardsExactlyUnchanged=true;report.sourceStable=true;report.sourceSHA256=sourceBefore;
report.navigationSha256=crypto.createHash('sha256').update(fs.readFileSync(new URL('../game25D/continuous/navigation.js',import.meta.url))).digest('hex');
fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({status:report.status,cases:report.cases.length,improvements,landPlanExactlyUnchanged:true,report:output}));
