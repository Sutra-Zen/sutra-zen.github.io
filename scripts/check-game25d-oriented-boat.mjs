// Geometry oracle for direction-aware water clearance. It never grants ground
// or edits a shoreline. Real fjord route/turn acceptance belongs to terrain QA.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import * as THREE from '../game3D/vendor/three.module.min.js';
import {createKitten} from '../game3D/kitten.js';
import {applyArtCharacters} from '../game3D/art-study/characters.js';
import {createNorthseaBoatModel} from '../game25D/northsea/boat-model.js';
import {NORTHSEA_HULL_OUTLINE,NORTHSEA_HULL_MAX_RADIUS,NORTHSEA_HULL_WATERLINE,NORTHSEA_HULL_TILT_TOLERANCE,NORTHSEA_HULL_SOURCE_SHA256,headingConvention} from '../game25D/northsea/boat-footprint.js';

const output=path.resolve(process.env.SUTRAZEN_HULL_CHECK_OUTPUT||'/tmp/sutrazen-oriented-boat');fs.mkdirSync(output,{recursive:true});
const report={result:'running',scope:'Actual model vertex containment, heading convention and an explicit synthetic diagonal-water/turn oracle. Does not claim the real fjord sea mouth is traversable or visually validated.',tests:[]};
const test=(name,fn)=>{const evidence=fn();report.tests.push({name,result:'pass',evidence});console.log('PASS',name);};
const cross=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
const inside=(point,polygon=NORTHSEA_HULL_OUTLINE)=>polygon.every((a,i)=>cross(a,polygon[(i+1)%polygon.length],point)>=-1e-7);
const transformed=(point,yaw,origin={x:0,z:0})=>[origin.x+point[0]*Math.cos(yaw)+point[1]*Math.sin(yaw),origin.z-point[0]*Math.sin(yaw)+point[1]*Math.cos(yaw)];
const cat=createKitten(THREE);applyArtCharacters(THREE,{kitten:cat,companionGroup:null});
const boat=createNorthseaBoatModel(THREE,{kitten:cat}),hull=boat.root.getObjectByName('original-size passenger wooden hull');
function vertices(object){
 const result=[];boat.root.updateWorldMatrix(true,true);
 object.traverse(mesh=>{if(!mesh.isMesh)return;const a=mesh.geometry.getAttribute('position');for(let i=0;i<a.count;i++){const p=new THREE.Vector3().fromBufferAttribute(a,i).applyMatrix4(mesh.matrixWorld);result.push(p);}});
 return result;
}
try{
 test('pure-frozen-outline-is-bound-to-actual-hull-source-and-water-anchor',()=>{
  const source=fs.readFileSync('game25D/northsea/boat-model.js'),sha=crypto.createHash('sha256').update(source).digest('hex');assert.equal(sha,NORTHSEA_HULL_SOURCE_SHA256);
  assert(Object.isFrozen(NORTHSEA_HULL_OUTLINE)&&NORTHSEA_HULL_OUTLINE.every(Object.isFrozen));assert.equal(NORTHSEA_HULL_OUTLINE.length,24);
  const area=NORTHSEA_HULL_OUTLINE.reduce((sum,p,i)=>{const q=NORTHSEA_HULL_OUTLINE[(i+1)%NORTHSEA_HULL_OUTLINE.length];return sum+p[0]*q[1]-p[1]*q[0];},0)/2;assert(area>0);
  const points=vertices(hull);assert.equal(points.length,694);
  points.forEach(p=>assert(inside([p.x,p.z]),'actual hull point outside outline'));
  const minY=Math.min(...points.map(p=>p.y));assert(Math.abs(minY-NORTHSEA_HULL_WATERLINE)<1e-7);
  const radius=Math.max(...NORTHSEA_HULL_OUTLINE.map(p=>Math.hypot(...p)));assert(radius<NORTHSEA_HULL_MAX_RADIUS);
  return{sha256:sha,actualVertices:points.length,enclosingVertices:NORTHSEA_HULL_OUTLINE.length,outlineArea:area,waterAnchor:{root:[0,0,0],lowestHull:minY},outlineMaxRadius:radius,boundingCircle:NORTHSEA_HULL_MAX_RADIUS};
 });
 test('all-actual-wood-trim-and-fixtures-fit-through-maximum-roll-pitch-sweep',()=>{
  const rows=[];let tested=0,maximumOutside=0;
  for(const pitch of [-.007,-.0035,0,.0035,.007])for(const roll of [-.009,-.0045,0,.0045,.009]){
   boat.body.rotation.set(pitch,0,roll);const points=vertices(hull);
   points.forEach(p=>{tested++;assert(inside([p.x,p.z]),'visible rolled hull escaped terrain envelope');});
   rows.push({pitch,roll,actualVertices:points.length});
  }
  boat.body.rotation.set(0,0,0);
  // The real approved passenger is also horizontally inside this water hull.
  const passenger=vertices(boat.rider);passenger.forEach(p=>assert(inside([p.x,p.z]),'passenger body outside boat water envelope'));
  return{tiltTolerance:NORTHSEA_HULL_TILT_TOLERANCE,maximumRoll:.009,maximumPitch:.007,testedHullVertices:tested,passengerVertices:passenger.length,poses:rows};
 });
 test('local-plus-z-bow-and-xz-yaw-match-the-real-model-at-32-headings',()=>{
  const origin={x:30,y:0,z:70},rows=[];
  for(let i=0;i<32;i++){
   const yaw=i*Math.PI/16;boat.update({position:origin,yaw,reducedMotion:true});
   const polygon=NORTHSEA_HULL_OUTLINE.map(p=>transformed(p,yaw,origin));
   for(const p of vertices(hull))assert(inside([p.x,p.z],polygon),'rotated actual hull outside rotated polygon');
   const forward=boat.inspect().forward;assert(Math.abs(forward[0]-Math.sin(yaw))<1e-10&&Math.abs(forward[2]-Math.cos(yaw))<1e-10);
   const dx=Math.sin(yaw),dz=Math.cos(yaw),recovered=Math.atan2(dx,dz);assert(Math.abs(Math.sin(recovered)-dx)<1e-10&&Math.abs(Math.cos(recovered)-dz)<1e-10);
   rows.push({yaw,forward});
  }
  return{headingConvention,rows};
 });
 test('a-real-width-diagonal-boat-fits-where-its-all-heading-circle-cannot',()=>{
  // This explicit synthetic 2.0-wide diagonal water corridor independently
  // demonstrates why the real long hull needs heading-aware checks.
  const direction=Math.PI/4,halfWidth=1.0,normal={x:Math.cos(direction),z:-Math.sin(direction)};
  const water=([x,z])=>Math.abs(x*normal.x+z*normal.z)<=halfWidth;
  const fit=yaw=>NORTHSEA_HULL_OUTLINE.every(p=>water(transformed(p,yaw)));
  assert(fit(direction));assert(fit(direction+Math.PI));assert.equal(fit(direction+Math.PI/2),false);
  assert(NORTHSEA_HULL_MAX_RADIUS>halfWidth,'bounding circle incorrectly fits the same unchanged corridor');
  const turns=Array.from({length:17},(_,i)=>({yaw:direction+i*Math.PI/16,fits:fit(direction+i*Math.PI/16)}));
  assert(turns[0].fits&&turns.at(-1).fits);assert(turns.slice(1,-1).some(row=>!row.fits),'endpoint-only turns miss a real hull collision');
  // Translation along the corridor centre preserves the same support shape.
  for(let step=-20;step<=20;step++)for(const p of NORTHSEA_HULL_OUTLINE){const offset={x:step*Math.sin(direction),z:step*Math.cos(direction)};assert(water(transformed(p,direction,offset)));}
  return{syntheticOnly:true,waterWidth:halfWidth*2,boundingCircleDiameter:NORTHSEA_HULL_MAX_RADIUS*2,alignedBoatFits:true,crosswiseBoatFits:false,turnRequiresSweptHeading:true,turns};
 });
 report.result='pass';
}catch(error){report.result='fail';report.error={message:error.message,stack:error.stack};console.error(error.message);process.exitCode=1;}
report.sourceSHA256=Object.fromEntries(['game25D/northsea/boat-model.js','game25D/northsea/boat-footprint.js','scripts/check-game25d-oriented-boat.mjs'].map(file=>[file,crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')]));
fs.writeFileSync(path.join(output,'report.json'),JSON.stringify(report,null,2)+'\n');
