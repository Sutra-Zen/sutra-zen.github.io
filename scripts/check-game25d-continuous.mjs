// Run: node scripts/check-game25d-continuous.mjs
// Independent CPU terrain/progress checks; browser/compositor evidence is separate.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {routeOrder} from '../play/route/data.js';
import {CATALOG} from '../play/collection/catalog.js';
import {getGameBookAccess} from '../play/route/eligibility.js';
import {LANDMARKS,PRIMARY_BOOK_LANDMARK} from '../play/worldmap-v4/data.js';

const root=fileURLToPath(new URL('../',import.meta.url));
const output=path.resolve(process.env.SUTRAZEN_CONTINUOUS_CHECK_OUTPUT||'/tmp/sutrazen-continuous-cpu');
fs.mkdirSync(output,{recursive:true});
const baseline='d433ae2f843ed2bb6f03e4d6610f5eaad28e4df5';
const sha=data=>crypto.createHash('sha256').update(data).digest('hex');
const report={result:'running',baseline,scope:'Actual authored geometry and original eligibility in Node. No DOM/GPU/physical Safari or rendered seam claim.',tests:[],sourceSHA256:{}};
const check=async(name,fn)=>{const data=await fn();report.tests.push({name,result:'pass',...(data===undefined?{}:{evidence:data})});console.log('PASS',name);};
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const canonical=new Map(LANDMARKS.map(m=>[m.id,m]));
const git=(...args)=>execFileSync('git',args,{cwd:root,maxBuffer:64*1024*1024});
const baselineBlobs=new Map(git('ls-tree','-rz',baseline).toString().split('\0').filter(Boolean).map(row=>{const [meta,file]=row.split('\t');return[file,meta.split(' ')[2]];}));
const allFiles=[...baselineBlobs.keys()];
const runtimeSources=()=>[...fs.readdirSync(path.join(root,'game25D'),{recursive:true}).map(p=>'game25D/'+p).filter(p=>fs.statSync(path.join(root,p)).isFile()&&/\.(js|css|html|png)$/.test(p))];
const snapshot=()=>Object.fromEntries(runtimeSources().map(p=>[p,sha(fs.readFileSync(path.join(root,p)))]));
report.sourceSHA256=snapshot();
const bookRoots=new Set(CATALOG.map(book=>new URL(book.reader,'https://example.test/play/collection/catalog.js').pathname.split('/')[1]));
const protectedFiles=allFiles.filter(file=>bookRoots.has(file.split('/')[0])||/^(scripture-bilingual|play\/(collection|story|route))\//.test(file)||/^(game3D\/(kitten|walk-cycle|journey)\.js|googlee0c995331ec518ae\.html)$/.test(file));
try{
 await check('original-fourteen-books-scripture-and-progress-source-stays-identical',()=>{
  const result=[];
  for(const file of protectedFiles){const actual=fs.readFileSync(path.join(root,file)),blob=crypto.createHash('sha1').update('blob '+actual.length+'\0').update(actual).digest('hex');assert.equal(blob,baselineBlobs.get(file),'Protected original source changed: '+file);result.push({file,sha256:sha(actual)});}
  assert(result.length>200,'book/source guard unexpectedly empty');
  report.protectedSources=result;return {count:result.length,baseline};
 });
 await check('existing-two-dimensional-three-dimensional-and-pwa-sources-stay-unchanged',()=>{
  const changed=git('diff','--name-only',baseline,'--','game','game3D').toString().trim();assert.equal(changed,'','Original 2D/3D/PWA source changed');return{paths:['game/','game3D/'],baseline};
 });
 await check('original-reading-prefixes-remain-read-only-and-not-geography-unlocks',()=>{
  const result=[];
  for(let prefix=0;prefix<=routeOrder.length;prefix++){
   const completed=routeOrder.slice(0,prefix),snapshot=JSON.stringify(completed);
   for(let i=0;i<routeOrder.length;i++){
    const book=routeOrder[i],a=getGameBookAccess(book,completed,{});
    assert.equal(a.canRead,i<=prefix);assert.equal(a.canReview,i<prefix);assert.equal(a.canStart,i===prefix);
    assert.equal(a.canComplete,i===prefix);assert(canonical.get(PRIMARY_BOOK_LANDMARK[book]),book);
    result.push({prefix,book,canRead:a.canRead,canComplete:a.canComplete});
   }
   assert.equal(JSON.stringify(completed),snapshot);
  }
  report.readingPrefixes=result;return {prefixes:routeOrder.length+1,bookInstances:result.length};
 });
 if(!process.argv.includes('--sources-only')){
  const {CONTINUOUS_PIECES:pieces,CONTINUOUS_COLUMNS:columns,sourceToAtlas,CONTINUOUS_SCENE:scene}=await import(new URL('../game25D/continuous/layout.js',import.meta.url));
  await check('seven-original-scale-modules-and-five-un-staggered-islands',()=>{
   assert.equal(new Set(pieces.map(p=>p.regionId)).size,7);assert.equal(scene.projection.pixelsPerWorldUnit,24);assert.equal(scene.projection.pitch,Math.PI/4);
   for(const p of pieces){assert.equal(p.atlasRect.width,p.sourceRect.width,p.regionId+' rigid width');assert.equal(p.atlasRect.height,p.sourceRect.height,p.regionId+' rigid height');}
   const ids=['faith','mindfulness','energy','concentration','wisdom'],centers=ids.map((id,i)=>({id,...sourceToAtlas('northsea',{x:(1100+i*1000)*1.25,y:600*1.25})}));
   assert.equal(new Set(centers.map(p=>p.y)).size,1,'North islands must not stagger vertically');
   for(const p of centers)assert.equal(p.x,columns[p.id]);
   const rows=pieces.filter(p=>p.regionId==='northsea').sort((a,b)=>a.atlasRect.left-b.atlasRect.left);
   for(let i=1;i<rows.length;i++)assert(rows[i].atlasRect.left>rows[i-1].atlasRect.right,'island modules need genuine separated horizontal water gaps');
   return{centers,pieces:pieces.length,worldSize:[scene.width,scene.height]};
  });
  await check('same-real-boat-has-no-wake-and-retains-a-solid-turning-hull',async()=>{
   const THREE=await import(new URL('../game3D/vendor/three.module.min.js',import.meta.url));
   const {createNorthseaBoatModel}=await import(new URL('../game25D/northsea/boat-model.js',import.meta.url));
   const boat=createNorthseaBoatModel(THREE,{kitten:new THREE.Group()}),parts=[];boat.root.traverse(node=>{if(node.isMesh)parts.push({name:node.name,vertices:node.geometry.getAttribute('position')?.count,transparent:[].concat(node.material).some(m=>m.transparent)});});
   assert.equal(boat.inspect().wake,false);assert(parts.length>10);assert(parts.every(p=>!/wake|white line/i.test(p.name)));assert(parts.every(p=>!p.transparent),'boat water/wake mesh must be absent');
   assert(boat.root.getObjectByName('solid rounded wood hull').geometry.getAttribute('position').count>50);
   const headings=[];for(let i=0;i<8;i++){const angle=i*Math.PI/4;boat.update({position:{x:2,y:0,z:3},yaw:angle,dt:0,reducedMotion:true});const a=boat.inspect();assert(Math.abs(a.forward[0]-Math.sin(angle))<1e-10);assert(Math.abs(a.forward[2]-Math.cos(angle))<1e-10);assert(boat.root.scale.x>0);headings.push({angle,forward:a.forward});}
   return{parts,headings};
  });
  await check('both-fjord-ports-automatically-board-and-land-on-real-physical-steps',async()=>{
   const {createFjordSailingTerrain,createFjordSailingNavigation}=await import(new URL('../game25D/fjord/sailing-terrain.js',import.meta.url));
   const t=createFjordSailingTerrain({isRegionOpen:()=>true}),nav=createFjordSailingNavigation(t),cases=[];
   for(const dock of t.sailingDocks)for(const reverse of [false,true]){
    let cursor={...(reverse?dock.water:dock.land)},target=reverse?dock.land:dock.water,mode=t.isSailing(cursor),changes=0,steps=0,index=0;const plan=nav.plan(cursor,target);assert(plan,dock.id);
    while(index<plan.waypoints.length&&steps<20000){const q=nav.step(cursor,plan.waypoints[index],1/60,{speed:t.speedAt(cursor)});assert(!q.blocked||q.arrived,dock.id+' blocked');assert(t.isWalkable(q.position.x,q.position.z,.2));cursor=q.position;steps++;if(q.arrived)index++;const next=t.isSailing(cursor);if(next!==mode){changes++;mode=next;}}
    assert.equal(index,plan.waypoints.length);assert(distance(cursor,target)<.09);assert.equal(changes,1);assert.equal(t.speedAt(dock.land),5.6);assert.equal(t.speedAt(dock.water),16.8);cases.push({id:dock.id,reverse,steps,changes,error:distance(cursor,target)});
   }
   assert.equal(cases.length,4);return cases;
  });
  const {createContinuousTerrain}=await import(new URL('../game25D/continuous/terrain.js',import.meta.url));
  const terrain=createContinuousTerrain({isRegionOpen:()=>true,isGateOpen:()=>true});
  assert(terrain&&Array.isArray(terrain.routes),'Composite terrain unavailable');
  await check('every-visible-seam-has-full-foot-bidirectional-physical-support',()=>{
   const edges=[];assert.equal(terrain.connections.length,12);
   for(const c of terrain.connections)for(let i=1;i<c.worldPoints.length;i++)for(const reverse of [false,true]){
    const a=c.worldPoints[reverse?i:i-1],b=c.worldPoints[reverse?i-1:i],q=terrain.solveMotion(a,{x:b.x-a.x,z:b.z-a.z},{radius:.2});
    assert(!q.invalidStart&&!q.blocked,c.id+' '+i+' '+reverse+': '+q.blockedReason);assert(q.walkable);assert(distance(q,b)<.012,c.id+' target');
    edges.push({id:c.id,leg:i,reverse,error:distance(q,b),transport:q.transport});
   }
   for(const c of terrain.connections.filter(c=>c.kind==='coastal-road')){
    assert(c.width>=8.8,'fast coastal road must match its broad painted clear band');const a=c.worldPoints[0],b=c.worldPoints[1],len=distance(a,b),n={x:-(b.z-a.z)/len,z:(b.x-a.x)/len};
    for(const side of[-1,1]){const p={x:(a.x+b.x)/2+n.x*side*4.2,z:(a.z+b.z)/2+n.z*side*4.2};assert(terrain.isWalkable(p.x,p.z,.2),c.id+' shoulder');}
   }
   report.connectionEdges=edges;return{connections:terrain.connections.length,directedLegs:edges.length};
  });
  await check('all-original-landmark-feet-survive-rigid-module-translation',()=>{
   const result=[];
   for(const id of['wisdom','bamboo','effort','sandsea','fjord','peninsula','northsea']){
    const local=terrain.regionTerrain(id);for(const m of local.geography.landmarks){const a=local.landmarkAccess(m.id),q=terrain.landmarkAccess(m.id);assert(a?.interaction&&q?.interaction,m.id);const expected=terrain.localToWorld(id,a.interaction);assert(distance(expected,q.interaction)<1e-10,m.id);assert(terrain.isWalkable(q.interaction.x,q.interaction.z,.2),m.id+' original foot');assert.equal(q.unlocked,true,m.id);result.push({id:m.id,regionId:id,point:q.interaction,canonicalBookId:canonical.get(m.id)?.bookId});}
   }
   assert(result.length>=25);report.landmarks=result;return{count:result.length};
  });
  await check('visible-original-solid-centres-stay-blocked-after-atlas-joins',()=>{
   const results=[];
   for(const id of['wisdom','bamboo','effort','sandsea','fjord','peninsula','northsea']){
    const local=terrain.regionTerrain(id);
    for(const solid of local.geography.solids||[]){const polygon=solid.polygon;if(!polygon?.length)continue;const pixel={x:polygon.reduce((s,p)=>s+p[0],0)/polygon.length,y:polygon.reduce((s,p)=>s+p[1],0)/polygon.length,height:solid.height??polygon[0][2]??0},p=local.pixelToWorld(pixel,pixel.height);if(local.isWalkable(p.x,p.z,0))continue;const world=terrain.localToWorld(id,p);if(!world)continue;assert.equal(terrain.isWalkable(world.x,world.z,0),false,id+' '+solid.id+' original solid became a road');results.push({regionId:id,id:solid.id,world});}
   }
   assert(results.length>25);report.originalSolids=results;return{count:results.length};
  });
  const {createContinuousNavigation}=await import(new URL('../game25D/continuous/navigation.js',import.meta.url));
  const nav=createContinuousNavigation(terrain);
  await check('all-fourteen-primary-chapters-have-real-continuous-walk-or-sail-plans',()=>{
   const results=[];
   for(const bookId of routeOrder){const id=PRIMARY_BOOK_LANDMARK[bookId],target=terrain.landmarkAccess(id)?.interaction;assert(target,id+' missing');let cursor={...terrain.entry},index=0,steps=0,modes=0,previous=terrain.isSailing(cursor);const started=Date.now(),plan=nav.plan(cursor,target);assert(plan,id+' no plan');assert(Number.isFinite(plan.seconds));
    while(index<plan.waypoints.length&&steps<50000){const q=nav.step(cursor,plan.waypoints[index],.05,{speed:terrain.speedAt(cursor)});assert(!q.blocked||q.arrived,id+' blocked: '+q.reason);assert(terrain.isWalkable(q.position.x,q.position.z,.2));cursor=q.position;steps++;if(q.arrived)index++;const mode=terrain.isSailing(cursor);if(mode!==previous){modes++;previous=mode;}}
    assert.equal(index,plan.waypoints.length,id+' timeout');assert(distance(cursor,target)<.09,id+' missed');results.push({bookId,id,steps,modeChanges:modes,error:distance(cursor,target),seconds:plan.seconds,distance:plan.distance,routesUsed:plan.routesUsed,elapsedMs:Date.now()-started});
   }
   report.primaryJourneys=results;return{books:results.length,steps:results.reduce((sum,r)=>sum+r.steps,0)};
  });
  await check('fastest-route-can-use-fast-peninsula-and-real-boat-without-teleporting',()=>{
   const start=terrain.landmarkAccess('path_station').interaction,target=terrain.landmarkAccess('confidence_lagoon').interaction,plan=nav.plan(start,target);assert(plan);assert(plan.routesUsed.some(id=>id.startsWith('peninsula:')));assert(plan.routesUsed.includes('fjord:harbor-automatic-boarding'));assert(plan.routesUsed.includes('fjord:faith-ferry-automatic-boarding'));let seconds=0,cursor=start;for(const p of plan.waypoints){const d=distance(cursor,p),mid={x:(cursor.x+p.x)/2,z:(cursor.z+p.z)/2};seconds+=d/terrain.speedAt(mid);cursor=p;}assert(Math.abs(plan.seconds-seconds)<.15,'time cost must follow actual local pace');return{seconds:plan.seconds,independentMidpointSeconds:seconds,routes:plan.routesUsed};
  });
  report.composite=terrain.inspect();
 }
 report.result='pass';
}catch(error){report.result='fail';report.error=error.stack;process.exitCode=1;}
report.count=report.tests.length;
const finalSnapshot=snapshot();report.sourceStable=JSON.stringify(report.sourceSHA256)===JSON.stringify(finalSnapshot);
if(!report.sourceStable){report.result='fail';report.sourceChanges=Object.keys({...report.sourceSHA256,...finalSnapshot}).filter(p=>report.sourceSHA256[p]!==finalSnapshot[p]);process.exitCode=1;}
fs.writeFileSync(path.join(output,'validation.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({result:report.result,count:report.count,sourceStable:report.sourceStable,error:report.error,report:path.join(output,'validation.json')}));
