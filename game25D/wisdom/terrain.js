import {buildHeightGrid,createRuinTerrain} from '../terrain-path.js?v=hires-ruin-1';
import {WISDOM_GEOGRAPHY,WISDOM_SCENE} from './geography.js?v=wisdom-city-3';
export {WISDOM_GEOGRAPHY,WISDOM_SCENE};
const G=WISDOM_GEOGRAPHY,P=WISDOM_SCENE.projection,S=Math.SQRT1_2,PPU=P.pixelsPerWorldUnit,EPS=1e-8;
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const finite=(n,name)=>{if(!Number.isFinite(n))throw new TypeError(name+' must be finite');return n;};
const inside=(x,z,p)=>{let result=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])result=!result;}return result;};
function pixelAtHeight(pixel,height=0){const u=pixel.x??pixel.u,v=pixel.y??pixel.v;finite(u,'pixel x');finite(v,'pixel y');finite(height,'height');return {x:(u-P.origin.x)/PPU,z:(v-P.origin.y)/(PPU*S)+height,y:height,height};}
function segmentPoint(x,z,a,b){const dx=b.x-a.x,dz=b.z-a.z,l2=dx*dx+dz*dz,t=l2?clamp(((x-a.x)*dx+(z-a.z)*dz)/l2):0;return {t,distance:Math.hypot(x-a.x-dx*t,z-a.z-dz*t)};}
const archByStart=new Map(G.arches.map(a=>[a.from,a]));
const pathRecords=G.routes.map(route=>({...route,sourcePoints:route.nodes.map(n=>[n.x,n.y]),points:route.nodes.map(n=>({...pixelAtHeight(n,n.height),id:n.id,pixel:{x:n.x,y:n.y}}))}));
const segments=[];
for(const route of pathRecords)for(let i=1;i<route.points.length;i++){
 const a=route.points[i-1],b=route.points[i],arch=archByStart.get(a.id),width=arch?.width??route.width;
 segments.push({id:arch?.id??route.id+'-'+(i-1),pathId:route.id,gateId:route.gateId??null,transit:Boolean(route.transit),heightIsolated:Boolean(route.heightIsolated),a,b,width,arch:arch?.rise??0});
}
const plazas=G.plazas.map(p=>({...p,world:p.polygon.map(([x,y])=>{const w=pixelAtHeight({x,y},p.height);return [w.x,w.z]})}));
const floors=(G.floors||[]).map(p=>({...p,profile:(G.heightProfiles?.[p.heightProfile]||[]).map(([v,height])=>({z:(v-P.origin.y)/(PPU*S)+height,height})).sort((a,b)=>a.z-b.z),world:p.polygon.map(([x,y,height])=>{const w=pixelAtHeight({x,y},height);return [w.x,w.z]})}));
const solids=G.solids.map(p=>({...p,world:p.polygon.map(([x,y])=>{const w=pixelAtHeight({x,y},p.height);return [w.x,w.z]})}));
const onPhysicalFloor=(x,z)=>plazas.some(p=>inside(x,z,p.world))||floors.some(p=>inside(x,z,p.world))||segments.some(s=>segmentPoint(x,z,s.a,s.b).distance<=s.width/2+EPS);
function authoredHeight(x,z){
 // The four nearest path pieces blend at bends and shared forks. The result is
 // baked once into a continuous bilinear height grid, shared by feet and shade.
 const near=[];for(const s of segments){if(s.heightIsolated)continue;const q=segmentPoint(x,z,s.a,s.b);if(near.length===4&&q.distance>=near[3].distance)continue;const height=s.a.y+(s.b.y-s.a.y)*q.t+s.arch*Math.sin(Math.PI*q.t)**2,record={distance:q.distance,height};let at=0;while(at<near.length&&near[at].distance<q.distance)at++;near.splice(at,0,record);if(near.length>4)near.pop();}
 let total=0,weight=0;
 for(const p of near.slice(0,4)){const w=1/(.045+p.distance*p.distance)**3;total+=p.height*w;weight+=w;}
 let height=weight?total/weight:0;
 for(const p of plazas)if(inside(x,z,p.world)){if(p.id==='palace-upper-landing'||p.blendEdge){let edge=Infinity;for(let i=0;i<p.world.length;i++){const a=p.world[i],b=p.world[(i+1)%p.world.length];edge=Math.min(edge,segmentPoint(x,z,{x:a[0],z:a[1]},{x:b[0],z:b[1]}).distance);}const t=clamp(edge/(p.blendEdge??.60)),blend=t*t*(3-2*t);height+=(p.height-height)*blend;}else height=p.height;break;}
 // A broad painted stair flight shares one transverse grade. Apply this after
 // nearby flat plazas so their blend cannot insert a hidden steep strip.
 for(const floor of floors)if(floor.profile.length&&inside(x,z,floor.world)){
  const profile=floor.profile;if(z<=profile[0].z)height=profile[0].height;else if(z>=profile.at(-1).z)height=profile.at(-1).height;else for(let i=1;i<profile.length;i++)if(z<=profile[i].z){const a=profile[i-1],b=profile[i],t=(z-a.z)/(b.z-a.z);height=a.height+(b.height-a.height)*t;break;}break;
 }
 return height;
}
const heightGrid=buildHeightGrid({minX:-36,maxX:70,minZ:-29,maxZ:34,cellSize:.16,heightAt:authoredHeight});
const base=createRuinTerrain({projection:{origin:{u:P.origin.x,v:P.origin.y},pixelsPerUnit:PPU,angleDegrees:45},heightGrid,
 footRadius:G.footRadius,maxSlope:.72,maxStep:.30,
 corridors:segments.map(s=>({id:s.id,width:s.width,points:[[s.a.x,s.a.z],[s.b.x,s.b.z]]})),
 walkablePolygons:[...plazas,...floors].map(p=>({id:p.id,polygon:p.world})),blockedPolygons:solids.map(p=>({id:p.id,polygon:p.world})),
});

export function createWisdomTerrain({isRegionOpen=()=>true}={}){
 const eligibilityOpen=id=>{try{return Boolean(isRegionOpen(id));}catch{return false;}};
 const physicalPublicIds=new Set([...G.routes,...G.plazas].filter(r=>r.traversalOpen&&r.gateId).map(r=>r.gateId));
 const open=id=>physicalPublicIds.has(id)||eligibilityOpen(id);
 const counters={samples:0,motions:0};
 function heightAt(x,z){if(!Number.isFinite(x)||!Number.isFinite(z)||!onPhysicalFloor(x,z))return null;return base.sample(x,z).height;}
 function normalAt(x,z){finite(x,'x');finite(z,'z');return base.sample(x,z).normal;}
 function project(point){const x=finite(point.x,'x'),z=finite(point.z,'z'),height=point.y??point.height??heightAt(x,z)??0;finite(height,'height');const u=P.origin.x+PPU*x,v=P.origin.y+PPU*S*(z-height);return {x:u,y:v,u,v,height};}
 function pixelToWorld(pixel,height){
  if(height!==undefined)return pixelAtHeight(pixel,height);
  const x=finite(pixel.x??pixel.u,'pixel x'),y=finite(pixel.y??pixel.v,'pixel y');let q;
  try{q=base.unprojectGround(x,y);}catch{q=null;}
  if(!q?.converged){const flat=pixelAtHeight({x,y},0);return {...flat,converged:false};}
  return {x:q.x,z:q.z,y:q.height,height:q.height,converged:true};
 }
 function worldToPixel(point){return project(point);}
 function heightAtPixel(pixel){const w=pixelToWorld(pixel);return heightAt(w.x,w.z);}
 function pathAt(x,z){return segments.reduce((best,s)=>{const q=segmentPoint(x,z,s.a,s.b);return q.distance<s.width/2+.02&&(!best||q.distance<best.distance)?{...q,segment:s}:best;},null)?.segment??null;}
 function lockedAt(x,z,radius=0){
  // The public loop stays neutral. Restricted precincts are short independent
  // branches/platforms, so unopened books never cut the road around the lake.
  if(segments.some(s=>s.transit&&segmentPoint(x,z,s.a,s.b).distance<=Math.max(.08,s.width/2-radius*.35)))return null;
  for(const p of plazas)if(p.gateId&&!open(p.gateId)&&inside(x,z,p.world))return p.gateId;
  for(const s of segments)if(s.gateId&&!open(s.gateId)&&segmentPoint(x,z,s.a,s.b).distance<s.width/2+radius)return s.gateId;
  return null;
 }
 function sample(x,z,{radius=0,ignoreLocks=false}={}){
  finite(x,'x');finite(z,'z');finite(radius,'radius');if(radius<0)throw new RangeError('radius must be nonnegative');counters.samples++;
  const q=base.sample(x,z,{radius}),path=pathAt(x,z),locked=ignoreLocks?null:lockedAt(x,z,radius),pixel=project({x,z,height:q.height}),solid=solids.find(p=>inside(x,z,p.world)),physical=onPhysicalFloor(x,z),floorPatch=floors.find(p=>inside(x,z,p.world))||plazas.find(p=>inside(x,z,p.world));
  return {...q,x,z,y:q.height,height:q.height,walkable:q.walkable&&!locked,kind:path?.arch?'bridge':path?.gateId?'precinct':physical?'path':inside(pixel.x,pixel.y,G.lakePolygon)?'water':'edge',surfaceId:path?.id??floorPatch?.id??q.surfaceId,pathId:path?.pathId??floorPatch?.pathId??null,
   blockedReason:locked?'locked-landmark':q.walkable?null:solid?'wall':physical?'shore-or-slope':inside(pixel.x,pixel.y,G.lakePolygon)?'water':'edge-or-wall',lockedLandmark:locked,gateId:locked,pixel:{x:pixel.x,y:pixel.y}};
 }
 function isWalkable(x,z,radius=G.footRadius,options={}){return Number.isFinite(x)&&Number.isFinite(z)&&Number.isFinite(radius)&&radius>=0&&sample(x,z,{...options,radius}).walkable;}
 function nearestWalkable(point,{radius=G.footRadius,maxRadius=5,ignoreLocks=false}={}){
  finite(point.x,'x');finite(point.z,'z');if(isWalkable(point.x,point.z,radius,{ignoreLocks}))return {...sample(point.x,point.z,{radius,ignoreLocks}),distance:0};
  for(let r=.06;r<=maxRadius;r+=.06)for(let i=0;i<48;i++){const a=i*Math.PI/24,x=point.x+Math.cos(a)*r,z=point.z+Math.sin(a)*r;if(isWalkable(x,z,radius,{ignoreLocks}))return {...sample(x,z,{radius,ignoreLocks}),distance:r};}return null;
 }
 function solveMotion(start,delta,{radius=G.footRadius,ignoreLocks=false}={}){
  for(const[k,v]of Object.entries({x:start?.x,z:start?.z,dx:delta?.x,dz:delta?.z,radius}))finite(v,k);if(radius<0)throw new RangeError('radius must be nonnegative');
  counters.motions++;let current={x:start.x,z:start.z},blocked=false,slid=false,reason=null,lockedLandmark=null,substeps=0;
  const finish=invalidStart=>({...sample(current.x,current.z,{radius,ignoreLocks}),blocked,slid,blockedReason:lockedLandmark?'locked-landmark':reason,lockedLandmark,substeps,...(invalidStart?{invalidStart:true}:{})});
  if(!isWalkable(current.x,current.z,radius,{ignoreLocks})){const q=sample(current.x,current.z,{radius,ignoreLocks});blocked=true;reason=q.blockedReason;lockedLandmark=q.lockedLandmark;return finish(true);}
  const count=Math.max(1,Math.ceil(Math.hypot(delta.x,delta.z)/.055));if(count>40000)throw new RangeError('Motion exceeds finite wisdom scene');const step={x:delta.x/count,z:delta.z/count};
  function move(dx,dz){const next=base.solveMotion(current,{x:dx,z:dz},{radius}),q=sample(next.x,next.z,{radius,ignoreLocks});if(!q.walkable){reason=q.blockedReason;lockedLandmark=q.lockedLandmark;return null;}if(next.blocked){reason=q.blockedReason??'edge-or-wall';return next;}return next;}
  for(let i=0;i<count;i++){
   substeps++;const next=move(step.x,step.z);if(next&&!next.blocked){current=next;continue;}blocked=true;
   if(next&&Math.hypot(next.x-current.x,next.z-current.z)>EPS){current=next;slid=true;continue;}
   const old={...current};for(const axis of Math.abs(step.x)>Math.abs(step.z)?['x','z']:['z','x']){const q=move(axis==='x'?step.x:0,axis==='z'?step.z:0);if(q){current=q;}}
   if(Math.hypot(current.x-old.x,current.z-old.z)<EPS)break;slid=true;
  }
  return finish();
 }
 function landmarkAccess(id){const m=G.landmarks.find(m=>m.id===id);if(!m)return null;const exact=pixelAtHeight(m.pixel,m.height),interaction=nearestWalkable(exact,{ignoreLocks:true}),a=pixelAtHeight(m.approach,m.approach.height),approach=nearestWalkable(a,{ignoreLocks:false}),unlocked=eligibilityOpen(id);
  return {id,label:m.label,bookId:m.bookId,pathId:m.pathId,pixel:{...m.pixel},anchor:exact,interaction,approach:approach??a,unlocked,accessible:Boolean(unlocked&&interaction)};
 }
 const routes=pathRecords.map(route=>({...route,points:route.points.map(p=>({...p,y:base.sample(p.x,p.z).height,height:base.sample(p.x,p.z).height})),sourcePoints:route.sourcePoints.map(p=>p.slice())}));
 const entryPoint=pixelAtHeight(G.entryPixel,G.entryPixel.height),entry={x:entryPoint.x,z:entryPoint.z,y:base.sample(entryPoint.x,entryPoint.z).height};
 function portalAccess(id){const portal=G.portals?.find(p=>p.id===id);if(!portal)return null;const foot=p=>{const w=pixelAtHeight(p,p.height),height=base.sample(w.x,w.z).height;return {x:w.x,z:w.z,y:height,height};};return {...portal,point:foot(portal.point),arrival:foot(portal.arrival),available:portal.available!==false};}
 const arrivals=Object.fromEntries((G.portals||[]).map(p=>[p.id,portalAccess(p.id).arrival]));
 const gates=G.routes.filter(r=>r.gateId).map(r=>({id:r.gateId,pathId:r.id,pixelApproach:r.nodes[0],approach:pixelAtHeight(r.nodes[0],r.nodes[0].height),open:()=>open(r.gateId),readingUnlocked:()=>eligibilityOpen(r.gateId)}));
 function inspect(){return {version:G.version,projection:P,nativeSize:[G.width,G.height],footRadius:G.footRadius,speed:G.speed,routes:routes.length,townFloorPolygons:floors.length,publicCourtTraversal:physicalPublicIds.has('dependent_origination_court'),loopPoints:routes[0].points.length,visibleArchedBridges:G.arches.length,publicLoopAlwaysOpen:true,precinctGates:gates.map(g=>({id:g.id,pathId:g.pathId,open:g.open(),readingUnlocked:g.readingUnlocked()})),heightSampler:'shared continuous bilinear field with blended authored paths and true bridge arches',terrain:base.inspect(),counters:{...counters}};}
 return {entry,arrivals,portalAccess,paths:routes,routes,gates,sample,heightAt,normalAt,heightAtPixel,pixelToWorld,worldToPixel,project,unprojectGround:pixelToWorld,isWalkable,nearestWalkable,solveMotion,landmarkAccess,isGateOpen:open,inspect,geography:G};
}
