// Real model/projection checks in Node. Browser pixels are validated separately.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import * as THREE from '../game3D/vendor/three.module.min.js';
import {createKitten} from '../game3D/kitten.js';
import {applyArtCharacters} from '../game3D/art-study/characters.js';
import {createPaintedProjection} from '../game25D/painted-traveller.js';
import {createNorthseaBoatModel,NORTHSEA_BOAT_HULL_SCALE,NORTHSEA_BOAT_CLEARANCE_RADIUS,NORTHSEA_BOAT_FOOTPRINT} from '../game25D/northsea/boat-model.js';
import {createPaintedContactShadow,PAINTED_CONTACT_SHADOW} from '../game25D/contact-shadow.js';

const output=path.resolve(process.env.SUTRAZEN_ACTOR_CHECK_OUTPUT||'/tmp/sutrazen-actor-contact');
fs.mkdirSync(output,{recursive:true});
const report={result:'running',scope:'CPU real approved geometry, orthographic size, hull envelope, foot anchor and terrain sampling. No browser-rendered appearance or physical Safari claim.',tests:[]};
const same=(a,b,tolerance=1e-9)=>assert(Math.abs(a-b)<=tolerance,`${a} != ${b}`);
const test=(name,fn)=>{const evidence=fn();report.tests.push({name,result:'pass',evidence});console.log('PASS',name);};
const kitten=createKitten(THREE);applyArtCharacters(THREE,{kitten,companionGroup:null});
const boat=createNorthseaBoatModel(THREE,{kitten});
const projection=createPaintedProjection({origin:{x:0,y:0},pixelsPerWorldUnit:24,pitch:Math.PI/4});
function projectedBounds(object){
 object.updateWorldMatrix(true,true);let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
 object.traverse(node=>{
  if(!node.isMesh||!node.visible)return;
  node.geometry.computeBoundingBox();const b=node.geometry.boundingBox;
  for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){
   const p=new THREE.Vector3(x,y,z).applyMatrix4(node.matrixWorld),q=projection.project(p);
   left=Math.min(left,q.x);right=Math.max(right,q.x);top=Math.min(top,q.y);bottom=Math.max(bottom,q.y);
  }
 });
 return{width:right-left,height:bottom-top,left,right,top,bottom};
}
const originalBoatSource=execFileSync('git',['show','2a19c58fa5b417c476b507f00b8f707d4da2510d:game25D/northsea/boat-model.js']);
const originalBoatFactory=(await import('data:text/javascript;base64,'+originalBoatSource.toString('base64'))).createNorthseaBoatModel;
try{
 test('all-original-small-boat-and-passenger-world-vertices-restored',()=>{
  const original=originalBoatFactory(THREE,{kitten}),meshes=object=>{const result=[];object.updateWorldMatrix(true,true);object.traverse(n=>{if(n.isMesh){const a=n.geometry.getAttribute('position');result.push({name:n.name,points:Array.from({length:a.count},(_,i)=>new THREE.Vector3().fromBufferAttribute(a,i).applyMatrix4(n.matrixWorld).toArray())});}});return result;},before=meshes(original.root),after=meshes(boat.root);
  assert.equal(before.length,after.length);let vertices=0,maxDelta=0;
  before.forEach((mesh,i)=>{assert.equal(mesh.name,after[i].name);assert.equal(mesh.points.length,after[i].points.length);mesh.points.forEach((p,j)=>{vertices++;for(let k=0;k<3;k++){const delta=Math.abs(p[k]-after[i].points[j][k]);maxDelta=Math.max(maxDelta,delta);assert(delta<1e-12,'restored original model vertex');}});});
  assert.deepEqual(boat.rider.position.toArray(),original.rider.position.toArray());assert.deepEqual(boat.rider.scale.toArray(),original.rider.scale.toArray());
  return{baseline:'2a19c58fa5b417c476b507f00b8f707d4da2510d',originalSourceSHA256:crypto.createHash('sha256').update(originalBoatSource).digest('hex'),meshes:before.length,worldVertices:vertices,maximumCoordinateDelta:maxDelta,originalPassengerPosition:original.rider.position.toArray(),originalPassengerScale:original.rider.scale.toArray()};
 });
 test('restored-original-small-passenger-is-point48-of-standing-kitten-at-eight-headings',()=>{
  const rows=[];
  for(let i=0;i<8;i++){
   const yaw=i*Math.PI/4;kitten.rotation.y=yaw;boat.update({position:{x:30,y:0,z:70},yaw,reducedMotion:true});
   const walking=projectedBounds(kitten),passenger=projectedBounds(boat.rider);
   same(passenger.width,walking.width*.48,1e-8);same(passenger.height,walking.height*.48,1e-8);
   same(boat.rider.scale.x,.48);same(boat.root.scale.x,1);same(boat.root.scale.y,1);same(boat.root.scale.z,1);
   rows.push({yaw,walking:[walking.width,walking.height],passenger:[passenger.width,passenger.height],sizeRatio:passenger.height/walking.height});
  }
  assert.equal(boat.inspect().passenger.relativeToWalkingKitten,.48);
  // Left/right ornaments can share a name. Clone traversal order preserves
  // actual identities without mistaking the other side for the same object.
  const originals=[],clones=[];kitten.traverse(n=>{if(n.isMesh)originals.push(n);});boat.rider.traverse(n=>{if(n.isMesh)clones.push(n);});
  assert.equal(clones.length,originals.length);
  clones.forEach((n,i)=>{assert(n.geometry===originals[i].geometry,'passenger geometry '+i+' '+n.name);assert(n.material===originals[i].material,'passenger material '+i+' '+n.name);});
  return{passengerScale:.48,retiredEnlargedPassengerScale:1,hullScale:NORTHSEA_BOAT_HULL_SCALE,sharedApprovedGeometryAndMaterials:true,headings:rows};
 });
 test('solid-hull-stays-inside-declared-clearance-and-camera-footprint',()=>{
  const rows=[];
  for(let i=0;i<32;i++){
   const yaw=i*Math.PI/16;boat.update({position:{x:0,y:0,z:0},yaw,reducedMotion:true});
   const p=boat.inspect().projectionFootprint;
   for(const key of ['halfWidth','above','below'])assert(p[key]<=NORTHSEA_BOAT_FOOTPRINT[key],key+' envelope');
   boat.root.updateWorldMatrix(true,true);
   let radius=0;
   boat.root.getObjectByName('original-size passenger wooden hull').traverse(n=>{
    if(!n.isMesh)return;const a=n.geometry.getAttribute('position'),v=new THREE.Vector3();
    for(let j=0;j<a.count;j++){v.fromBufferAttribute(a,j).applyMatrix4(n.matrixWorld);radius=Math.max(radius,Math.hypot(v.x,v.z));}
   });
   assert(radius<NORTHSEA_BOAT_CLEARANCE_RADIUS,'hull can hit land beyond declared clearance');
   const forward=boat.inspect().forward;same(forward[0],Math.sin(yaw));same(forward[2],Math.cos(yaw));
   rows.push({yaw,hullRadius:radius,projectedEnvelope:p});
  }
  const meshes=[];boat.root.traverse(n=>{if(n.isMesh)meshes.push(n.name);});
  assert(!meshes.some(name=>/wake|white line/i.test(name)));assert.equal(boat.inspect().wake,false);
  const bounds=boat.inspect().localBounds;assert(bounds.min[1]>=.0449&&bounds.min[1]<=.0451,'restored original hull waterline');
  return{hullSize:boat.inspect().hullSize,clearanceRadius:NORTHSEA_BOAT_CLEARANCE_RADIUS,allHeadingFootprint:NORTHSEA_BOAT_FOOTPRINT,rows};
 });
 test('translation-rotation-and-gentle-bob-do-not-scale-locomotion-root',()=>{
  boat.update({position:{x:200,y:0,z:150},yaw:-1.25,moving:true,dt:.1});
  const s=boat.inspect();assert.deepEqual(s.position,[200,0,150]);same(s.yaw,-1.25);assert(boat.root.scale.equals(new THREE.Vector3(1,1,1)));
  assert(Math.abs(s.bob)<=.018&&Math.abs(s.roll)<=.009&&Math.abs(s.pitch)<=.007);
  return{position:s.position,yaw:s.yaw,bob:s.bob,roll:s.roll,pitch:s.pitch,rootScale:boat.root.scale.toArray()};
 });
 test('contact-shadow-remains-at-foot-on-flat-slope-and-narrow-coastal-edge',()=>{
  const scene=new THREE.Scene(),cat=new THREE.Group();cat.position.set(80,4,120);
  let samples=[];let slope={x:0,z:0};
  const heightAt=(x,z)=>{
   samples.push({x,z});const radius=Math.hypot(x-cat.position.x,z-cat.position.z);
   assert(radius<.2,'shadow sampled scenery beyond the legal walking sole');
   return cat.position.y+(x-cat.position.x)*slope.x+(z-cat.position.z)*slope.z;
  };
  const shadow=createPaintedContactShadow(THREE,{scene,kitten:cat,heightAt}),receiver=shadow.receiver,rows=[];
  for(const gradient of [{x:0,z:0},{x:.2,z:-.3},{x:7,z:-4}]){
   slope=gradient;
   for(const yaw of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
    samples=[];cat.rotation.y=yaw;shadow.tick();
    const s=shadow.inspect();same(s.position[0],cat.position.x);same(s.position[2],cat.position.z);same(s.receiverY,cat.position.y+PAINTED_CONTACT_SHADOW.clearance);
    assert.equal(samples.length,4);for(const p of samples)assert(Math.hypot(p.x-cat.position.x,p.z-cat.position.z)<=PAINTED_CONTACT_SHADOW.sampleRadius+1e-10);
    const normal=new THREE.Vector3(0,0,1).applyQuaternion(receiver.quaternion);same(normal.x,s.normal.x);same(normal.y,s.normal.y);same(normal.z,s.normal.z);
    assert(normal.y>=1/Math.hypot(1,PAINTED_CONTACT_SHADOW.maximumSlope)-1e-9);
    const foot=projection.project(cat.position),centre=projection.project(receiver.position);
    same(centre.x,foot.x);assert(Math.abs(centre.y-foot.y)<.25,'foot contact can visibly drift sideways');
    assert.equal(s.privateRenderTargets,0);assert.equal(s.extraRenderPasses,0);assert.equal(receiver.geometry.getAttribute('position').count,4);
    rows.push({gradient,yaw,anchor:s.position,normal:s.normal,projectionError:Math.hypot(centre.x-foot.x,centre.y-foot.y)});
   }
  }
  const q=receiver.quaternion.clone();for(let i=0;i<1000;i++)shadow.tick();assert(receiver.quaternion.angleTo(q)<1e-8,'slope correction accumulated at idle');
  return{opacity:shadow.inspect().opacity,rows,thousandIdleUpdatesPreserveOrientation:true,sampledOnlyInsideSole:true,extraRenderPasses:0};
 });
 test('original-3d-kitten-gait-and-directional-shadow-sources-remain-unchanged',()=>{
  const files=['game3D/kitten.js','game3D/walk-cycle.js','game3D/art-study/actor-shadow.js'];
  return files.map(file=>{
   const before=execFileSync('git',['show','2a19c58fa5b417c476b507f00b8f707d4da2510d:'+file]),after=fs.readFileSync(file);assert(before.equals(after),file);
   return{file,sha256:crypto.createHash('sha256').update(after).digest('hex')};
  });
 });
 report.result='pass';
}catch(error){report.result='fail';report.error={message:error.message,stack:error.stack};console.error(error.message);process.exitCode=1;}
report.sourceSHA256=Object.fromEntries(['game25D/contact-shadow.js','game25D/painted-traveller.js','game25D/northsea/boat-model.js','scripts/check-game25d-actor-contact.mjs'].map(file=>[file,crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')]));
fs.writeFileSync(path.join(output,'report.json'),JSON.stringify(report,null,2)+'\n');
