// Pure labels/alias/boarding metadata checks; final DOM placement is separate.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {REGIONAL_LANDMARKS} from '../game25D/regions.js';
import {LANDMARKS} from '../play/worldmap-v4/data.js';
import {routeOrder} from '../play/route/data.js';
import {getGameBookAccess} from '../play/route/eligibility.js';
import {NORTHSEA_PEAK_COLUMNS} from '../game25D/northsea/layout.js';
import {createContinuousTerrain} from '../game25D/continuous/terrain.js';
import {createContinuousDisplayLandmarks,withContinuousDisplayAccess,getContinuousBoardingMarkers,NORTHSEA_DISPLAY_PEAKS,NORTHSEA_ISLAND_READING_AREAS,FOUR_PLAZA_DISPLAY_LANDMARKS,FOUR_PLAZA_ART_FRAME} from '../game25D/continuous/display-landmarks.js';
import {sourceToAtlas} from '../game25D/continuous/layout.js';

const output=path.resolve(process.env.SUTRAZEN_DISPLAY_CHECK_OUTPUT||'/tmp/sutrazen-display-landmarks');fs.mkdirSync(output,{recursive:true});
const report={result:'running',scope:'Pure active-world display data, original reading aliases and physical dock metadata. No rendered overlap or browser interaction claim.',tests:[]};
const test=(name,fn)=>{const evidence=fn();report.tests.push({name,result:'pass',evidence});console.log('PASS',name);};
const original=JSON.stringify(REGIONAL_LANDMARKS),marks=createContinuousDisplayLandmarks(REGIONAL_LANDMARKS),canonical=new Map(LANDMARKS.map(m=>[m.id,m]));
try{
 test('all-canonical-reading-identities-survive-display-overrides',()=>{
  assert.equal(JSON.stringify(REGIONAL_LANDMARKS),original);
  assert.equal(marks.length,REGIONAL_LANDMARKS.length+8);assert.equal(new Set(marks.map(m=>m.id)).size,marks.length);
  for(const before of REGIONAL_LANDMARKS){const after=marks.find(m=>m.id===before.id);assert(after,before.id);assert.equal(after.bookId,before.bookId);assert.equal(after.accessLandmarkId,before.accessLandmarkId);}
  assert.equal(marks.find(m=>m.id==='awakening_overview').label,'念覺支峰');
  const aggregate=marks.find(m=>m.id==='path_bridge_effort_ethics');assert(aggregate.manualHidden&&aggregate.overviewHidden);assert.equal(aggregate.bookId,'eightfold-path');
  const rows=[];
  for(const mark of FOUR_PLAZA_DISPLAY_LANDMARKS){
   const source=canonical.get(mark.accessLandmarkId);assert(source&&source.bookId===mark.bookId);
   for(let prefix=0;prefix<=routeOrder.length;prefix++){
    const completed=routeOrder.slice(0,prefix);const a=getGameBookAccess(mark.bookId,completed,{}),b=getGameBookAccess(source.bookId,completed,{});
    assert.deepEqual(a,b);rows.push({id:mark.id,prefix,bookId:source.bookId,canRead:a.canRead,canComplete:a.canComplete});
   }
  }
  return{originalIDs:REGIONAL_LANDMARKS.length,addedDisplayOnly:8,readingInstances:rows};
 });
 test('four-independent-plaza-labels-register-to-four-painted-quadrants',()=>{
  assert.deepEqual(FOUR_PLAZA_DISPLAY_LANDMARKS.map(m=>m.label),['正精進','正語','正業','正命']);
  const file='game25D/earth-roads/revisions/coasts/'+FOUR_PLAZA_ART_FRAME.source,png=fs.readFileSync(file);
  assert.equal(png.readUInt32BE(16),FOUR_PLAZA_ART_FRAME.nativeWidth);assert.equal(png.readUInt32BE(20),FOUR_PLAZA_ART_FRAME.nativeHeight);
  const [nw,ne,sw,se]=FOUR_PLAZA_DISPLAY_LANDMARKS.map(m=>m.displayPixel);
  assert(nw.x<ne.x&&sw.x<se.x&&nw.y<sw.y&&ne.y<se.y);
  for(const mark of FOUR_PLAZA_DISPLAY_LANDMARKS){assert(mark.displayOnly&&mark.alwaysLabel);assert(mark.displayPixel.x>5320&&mark.displayPixel.x<6520);assert(mark.displayPixel.y>3800&&mark.displayPixel.y<5200);}
  return{artFile:file,artSHA256:crypto.createHash('sha256').update(png).digest('hex'),native:[png.readUInt32BE(16),png.readUInt32BE(20)],markers:FOUR_PLAZA_DISPLAY_LANDMARKS};
 });
 test('plaza-label-centres-never-become-new-flowerbed-walking-or-reading-stops',()=>{
  const interaction={x:100,y:2,z:200},approach={x:101,y:2,z:199},calls=[];
  const access={interaction,approach,unlocked:false,pathId:'ethics-plaza',bookId:'eightfold-path'};
  const terrain={landmarkAccess:id=>{calls.push(id);return id==='path_bridge_effort_ethics'?access:null;},sample:()=>({walkable:false})};
  const wrapped=withContinuousDisplayAccess(terrain);
  for(const mark of FOUR_PLAZA_DISPLAY_LANDMARKS){const value=wrapped.landmarkAccess(mark.id);assert.strictEqual(value.interaction,interaction);assert.strictEqual(value.approach,approach);assert.equal(value.unlocked,false);assert.deepEqual(value.displayPixel,mark.displayPixel);assert.equal(value.sourceLandmarkId,'path_bridge_effort_ethics');}
  assert(calls.every(id=>id==='path_bridge_effort_ethics'));assert.strictEqual(wrapped.sample,terrain.sample);assert.deepEqual(access,{interaction,approach,unlocked:false,pathId:'ethics-plaza',bookId:'eightfold-path'});
  return{canonicalPhysicalAccessUnchanged:true,newGardenFootDestinations:0};
 });
 test('four-northern-names-keep-original-peak-positions-and-share-one-reading-gate',()=>{
  assert.deepEqual(NORTHSEA_DISPLAY_PEAKS.map(m=>m.label),['念覺支峰','精進覺支峰','喜・息・定・捨覺支山群','擇法覺支峰']);
  NORTHSEA_DISPLAY_PEAKS.forEach((m,i)=>{assert.equal(m.id,NORTHSEA_PEAK_COLUMNS[i].id);assert.equal(m.x,NORTHSEA_PEAK_COLUMNS[i].x);assert.equal(m.y,NORTHSEA_PEAK_COLUMNS[i].y);});
  assert.equal(marks.filter(m=>m.bookId==='seven-factors').length,REGIONAL_LANDMARKS.filter(m=>m.bookId==='seven-factors').length+4);
  for(const m of NORTHSEA_DISPLAY_PEAKS){assert.equal(m.accessLandmarkId,'awakening_overview');assert.equal(m.sourceLandmarkId,'awakening_overview');assert(m.alwaysLabel&&m.alwaysNamed&&m.enterOnLabelNear);}
  return{peaks:NORTHSEA_DISPLAY_PEAKS,extraSevenFactorsReadingAliases:4,extraSevenFactorsEligibilityGates:0};
 });
 test('all-nine-northern-entrances-use-real-local-proximity-and-original-book-gates',()=>{
  const physical=createContinuousTerrain({isRegionOpen:()=>true,isGateOpen:()=>true}),wrapped=withContinuousDisplayAccess(physical),rows=[];
  const world=([x,y])=>physical.pixelToWorld(sourceToAtlas('northsea',{x:x*1.25,y:y*1.25}),0);
  for(const mark of [...NORTHSEA_ISLAND_READING_AREAS,...NORTHSEA_DISPLAY_PEAKS]){
   const value=wrapped.landmarkAccess(mark.id),m=marks.find(m=>m.id===mark.id),canonicalId=m.accessLandmarkId;
   assert(value&&typeof value.containsPosition==='function',mark.id+' missing reading area');assert(m.alwaysLabel&&m.alwaysNamed&&m.enterOnLabelNear);
   const point=mark.readingArea?world([mark.x,334]):value.interaction,surface=physical.sample(point.x,point.z,{radius:.2});
   assert(surface.walkable,mark.id+' physical positive');assert.equal(surface.transport,mark.readingArea?'boat':'walk');assert(value.containsPosition(point),mark.id+' nearby area rejected');
   assert.equal(value.unlocked,true);assert.equal(value.bookId,m.bookId);assert.equal(canonical.get(canonicalId).bookId,m.bookId);
   const far=world([mark.readingArea?mark.x:1100,1050]);assert(physical.sample(far.x,far.z,{radius:.2}).walkable);assert(!value.containsPosition(far),mark.id+' far ocean permitted');
   let qualifications=0;for(let prefix=0;prefix<=routeOrder.length;prefix++){
    const completed=routeOrder.slice(0,prefix),a=getGameBookAccess(m.bookId,completed,{}),b=getGameBookAccess(canonical.get(canonicalId).bookId,completed,{});assert.deepEqual(a,b);qualifications++;
   }
   rows.push({id:mark.id,canonicalId,bookId:m.bookId,point,surface:surface.transport,qualificationPrefixes:qualifications});
  }
  const locked=withContinuousDisplayAccess(createContinuousTerrain({isRegionOpen:()=>false,isGateOpen:()=>false}));
  for(const m of rows){const a=locked.landmarkAccess(m.id);assert.equal(a.unlocked,false,m.id+' incorrectly unlocked');assert.equal(a.accessible,false,m.id+' locked accessible');}
  assert.equal(rows.length,9);return{rows,unchangedEligibilityPrefixesPerAlias:15,lockedControls:9,newWalkingSurfaces:0};
 });
 test('northern-reading-areas-reject-other-components-rocks-and-distant-open-water',()=>{
  const physical=createContinuousTerrain({isRegionOpen:()=>true,isGateOpen:()=>true}),wrapped=withContinuousDisplayAccess(physical),world=([x,y])=>physical.pixelToWorld(sourceToAtlas('northsea',{x:x*1.25,y:y*1.25}),0),rows=[];
  for(const mark of NORTHSEA_DISPLAY_PEAKS){
   const access=wrapped.landmarkAccess(mark.id),gap=world([mark.x+400,334]),snowObject=world([mark.x,150]);
   assert(!access.containsPosition(gap),mark.id+' adjacent gap selectable');assert(!access.containsPosition(snowObject),mark.id+' mountain object selectable');
   for(const island of NORTHSEA_ISLAND_READING_AREAS){const other=wrapped.landmarkAccess(island.id).interaction;assert(!access.containsPosition(other),mark.id+' selectable from island');}
   rows.push({id:mark.id,intergroupGapRejected:true,snowObjectRejected:true,islandControls:5});
  }
  for(const mark of NORTHSEA_ISLAND_READING_AREAS){const access=wrapped.landmarkAccess(mark.id);for(const other of NORTHSEA_ISLAND_READING_AREAS.filter(other=>other.id!==mark.id))assert(!access.containsPosition(wrapped.landmarkAccess(other.id).interaction),mark.id+' selectable from '+other.id);}
  return{peaks:rows,islandCrossComponentControls:20};
 });
 test('port-hints-use-actual-wide-boarding-zone-and-mode-without-changing-physics',()=>{
  const docks=[
   {id:'faith-ferry',regionId:'fjord',label:'四不壞淨港',land:{x:0,y:2,z:0},water:{x:0,y:0,z:6},worldWidth:12,triggerRadius:6,worldPolygon:[[-6,-1],[6,-1],[6,7],[-6,7]]},
   {id:'snow',regionId:'northsea',land:{x:100,y:1,z:100},water:{x:100,y:0,z:106},worldWidth:8,triggerRadius:4},
  ];
  const saved=JSON.stringify(docks),terrain={boardingAreas:docks,isSailing:point=>point.z>3};
  const walking=getContinuousBoardingMarkers(terrain,{position:{x:4,z:0},transport:'walk'});assert.equal(walking.length,2);assert(walking.every(m=>m.label==='登船出海'&&m.visible&&m.icon==='boat'&&m.interactive===false));
  assert.deepEqual(walking[0].point,docks[0].land);assert.deepEqual(walking[0].targetPoint,docks[0].water);
  const side=getContinuousBoardingMarkers(terrain,{position:{x:5.8,z:5},transport:'boat'});assert(side[0].near&&side[0].visible);assert.equal(side[0].label,'靠岸下船');assert.deepEqual(side[0].point,docks[0].water);assert.deepEqual(side[0].targetPoint,docks[0].land);assert.equal(side[1].visible,false);
  const far=getContinuousBoardingMarkers(terrain,{position:{x:50,z:50},transport:'boat'});assert(far.every(m=>!m.visible));
  const overview=getContinuousBoardingMarkers(terrain,{position:{x:50,z:50},transport:'boat',overview:true});assert(overview.every(m=>m.visible&&m.label==='登船出海'));
  const objectPolygon=getContinuousBoardingMarkers({...terrain,boardingAreas:[{...docks[0],worldPolygon:docks[0].worldPolygon.map(([x,z])=>({x,z}))}]},{position:{x:-5.8,z:4},transport:'boat'});assert(objectPolygon[0].near);
  assert.equal(JSON.stringify(docks),saved);assert.equal(getContinuousBoardingMarkers({sailingDocks:[]}).length,0);assert.throws(()=>getContinuousBoardingMarkers(terrain,{nearDistance:-1}),RangeError);
  return{walk:walking.map(({id,label,point,visible})=>({id,label,point,visible})),sideNear:side.map(({id,label,visible,near})=>({id,label,visible,near})),farVisible:far.filter(m=>m.visible).length,physicsUnchanged:true};
 });
 test('safe-boat-anchors-and-actual-inbound-fans-override-retired-wet-dock-points',()=>{
  const dock={id:'safe-port',regionId:'fjord',land:{x:0,y:1,z:0},water:{x:0,y:0,z:1},safeLand:{x:90,y:1,z:100},safeWater:{x:100,y:0,z:100},worldPolygon:[[-1,-1],[1,-1],[1,2],[-1,2]]};
  const link={dockId:'safe-port',modeFrom:'boat',from:dock.safeWater,to:dock.safeLand,waterTriggerWidth:3.6};
  const terrain={boardingAreas:[dock],transportLinks:[link]};
  const atAnchor=getContinuousBoardingMarkers(terrain,{position:dock.safeWater,transport:'boat',nearDistance:0})[0];
  assert(atAnchor.visible&&atAnchor.near);assert.deepEqual(atAnchor.point,dock.safeWater);assert.deepEqual(atAnchor.targetPoint,dock.safeLand);
  const onFan=getContinuousBoardingMarkers(terrain,{position:{x:96,z:103.5},transport:'boat',nearDistance:0})[0];assert(onFan.visible&&onFan.near,'inbound width must cover the actual transfer fan');
  const retired=getContinuousBoardingMarkers(terrain,{position:dock.water,transport:'boat',nearDistance:0})[0];assert.equal(retired.visible,false,'old wet-dock rectangle must not locate the new water hint');
  const walking=getContinuousBoardingMarkers(terrain,{position:dock.safeLand,transport:'walk'})[0];assert.deepEqual(walking.point,dock.safeLand);assert.deepEqual(walking.targetPoint,dock.safeWater);
  const directWidth=getContinuousBoardingMarkers({boardingAreas:[{...dock,waterTriggerWidth:4}]},{position:{x:100,z:103.9},transport:'boat',nearDistance:0})[0];assert(directWidth.visible);
  return{safeWaterHint:atAnchor.point,safeLandTarget:atAnchor.targetPoint,inboundFanVisible:onFan.visible,oldWetPointVisible:retired.visible,fallbackWithoutSafeAnchorsCoveredByPreviousTest:true};
 });
 test('real-fjord-safe-boat-markers-are-visible-at-legal-full-hull-water-anchors',()=>{
  const terrain=createContinuousTerrain({isRegionOpen:()=>true,isGateOpen:()=>true}),ports=terrain.boardingAreas.filter(d=>d.regionId==='fjord'),rows=[];
  assert.equal(ports.length,2);
  for(const dock of ports){
   const marker=getContinuousBoardingMarkers(terrain,{position:dock.safeWater,transport:'boat',nearDistance:0}).find(m=>m.dockId===dock.id);
   assert(marker.visible&&marker.near,dock.id+' safe water hint hidden');assert.equal(marker.label,'靠岸下船');assert.deepEqual(marker.point,dock.safeWater);assert.deepEqual(marker.targetPoint,dock.safeLand);
   const surface=terrain.sample(marker.point.x,marker.point.z,{radius:.2,boatYaw:dock.safeWater.yaw,allowDockOverlap:false});assert(surface.walkable&&surface.transport==='boat',dock.id+' hint is not on a full-hull-safe water point');
   assert(terrain.isWalkable(marker.targetPoint.x,marker.targetPoint.z,.2),dock.id+' target is not safe land');
   rows.push({dock:dock.id,label:marker.label,point:marker.point,targetPoint:marker.targetPoint,visible:marker.visible,actualSurface:surface.transport,hullYaw:surface.hullYaw});
  }
  return{actualPorts:rows};
 });
 report.result='pass';
}catch(error){report.result='fail';report.error={message:error.message,stack:error.stack};console.error(error.message);process.exitCode=1;}
report.sourceSHA256=Object.fromEntries(['game25D/continuous/display-landmarks.js','game25D/continuous/terrain.js','scripts/check-game25d-display-landmarks.mjs'].map(file=>[file,crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')]));
fs.writeFileSync(path.join(output,'report.json'),JSON.stringify(report,null,2)+'\n');
