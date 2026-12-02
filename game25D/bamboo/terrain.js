import {buildHeightGrid,createRuinTerrain} from '../terrain-path.js?v=hires-ruin-1';
import {BAMBOO_GEOGRAPHY,BAMBOO_SCENE} from './geography.js?v=region-continuity-1';
export {BAMBOO_GEOGRAPHY,BAMBOO_SCENE};
const G=BAMBOO_GEOGRAPHY,P=G.projection,S=Math.SQRT1_2,PPU=P.pixelsPerWorldUnit,EPS=1e-8;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const finite=(v,k)=>{if(!Number.isFinite(v))throw new TypeError(k+' must be finite');return v;};
function pixelAtHeight(p,h=0){const x=finite(p.x??p.u,'pixel x'),y=finite(p.y??p.v,'pixel y');finite(h,'height');return {x:(x-P.origin.x)/PPU,z:(y-P.origin.y)/(PPU*S)+h,y:h,height:h};}
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function inside(x,z,p){let yes=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;}
function bary(x,z,t){const[a,b,c]=t,d=cross(a,b,c);if(Math.abs(d)<EPS)return null;const u=cross([x,z],b,c)/d,v=cross(a,[x,z],c)/d,w=1-u-v;return {u,v,w,inside:u>=-EPS&&v>=-EPS&&w>=-EPS,height:a[2]*u+b[2]*v+c[2]*w};}
function triangulate(p){const order=p.map((_,i)=>i),out=[],area=p.reduce((a,v,i)=>a+v[0]*p[(i+1)%p.length][1]-p[(i+1)%p.length][0]*v[1],0);if(area<0)order.reverse();let guard=p.length*p.length;while(order.length>3&&guard--){let cut=false;for(let i=0;i<order.length;i++){const a=order[(i+order.length-1)%order.length],b=order[i],c=order[(i+1)%order.length],t=[p[a],p[b],p[c]];if(cross(...t)<=EPS)continue;if(order.some(k=>k!==a&&k!==b&&k!==c&&bary(p[k][0],p[k][1],t)?.inside))continue;out.push(t);order.splice(i,1);cut=true;break;}if(!cut)throw new Error('Bamboo floor is not a simple polygon');}if(order.length===3)out.push(order.map(i=>p[i]));return out;}
function closestEdge(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz,t=l2?clamp(((x-a[0])*dx+(z-a[1])*dz)/l2):0,qx=a[0]+dx*t,qz=a[1]+dz*t;return {distance:Math.hypot(x-qx,z-qz),height:a[2]+(b[2]-a[2])*t};}
const surfaces=G.surfaces.map(s=>{const world=s.polygon.map(([x,y,h])=>{const w=pixelAtHeight({x,y},h);return[w.x,w.z,h];});return {...s,world,profile:(G.heightProfiles?.[s.heightProfile]||[]).map(([v,h])=>({z:(v-P.origin.y)/(PPU*S)+h,height:h})).sort((a,b)=>a.z-b.z),triangles:triangulate(world),pixelTriangles:triangulate(s.polygon)};});
const solids=G.solids.map(s=>({...s,world:s.polygon.map(([x,y,h=s.height??0])=>{const w=pixelAtHeight({x,y},h);return[w.x,w.z,h];})}));
const triangles=surfaces.flatMap(s=>s.triangles);
// A sparse spatial index keeps startup proportional to the actual footpaths,
// rather than testing every triangle across the whole bamboo/water image.
const bins=new Map(),BIN=2;
for(const t of triangles){const xs=t.map(p=>p[0]),zs=t.map(p=>p[1]);for(let x=Math.floor((Math.min(...xs)-1)/BIN);x<=Math.floor((Math.max(...xs)+1)/BIN);x++)for(let z=Math.floor((Math.min(...zs)-1)/BIN);z<=Math.floor((Math.max(...zs)+1)/BIN);z++){const k=x+':'+z;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(t);}}
function authoredHeight(x,z){for(const s of surfaces)if(s.profile.length&&inside(x,z,s.world)){const p=s.profile;if(z<=p[0].z)return p[0].height;if(z>=p.at(-1).z)return p.at(-1).height;for(let i=1;i<p.length;i++)if(z<=p[i].z){const a=p[i-1],b=p[i];return a.height+(b.height-a.height)*(z-a.z)/(b.z-a.z);}}let best=null;for(const t of bins.get(Math.floor(x/BIN)+':'+Math.floor(z/BIN))||[]){const q=bary(x,z,t);if(q?.inside)return q.height;for(let i=0;i<3;i++){const v=closestEdge(x,z,t[i],t[(i+1)%3]);if(!best||v.distance<best.distance)best=v;}}return best?.height??0;}
const all=surfaces.flatMap(s=>s.world);
// Preserve the existing sample lattice when reshaping only the eastern road.
// Otherwise a new floor boundary resamples heights and normals across the region.
const minX=-43.666666666666664,maxX=45.125,minZ=-21.960258433892808,maxZ=26.564594950595165;
const minHeight=Math.min(...all.map(p=>p[2])),maxHeight=Math.max(...all.map(p=>p[2]));
const heightGrid=buildHeightGrid({minX,maxX,minZ,maxZ,cellSize:.12,heightAt:authoredHeight});
const base=createRuinTerrain({projection:{origin:{u:P.origin.x,v:P.origin.y},pixelsPerUnit:PPU,angleDegrees:45},heightGrid,footRadius:G.footRadius,maxSlope:.72,maxStep:.30,
 walkablePolygons:surfaces.map(s=>({id:s.id,polygon:s.world})),blockedPolygons:solids.map(s=>({id:s.id,polygon:s.world}))});
const physicalAt=(x,z)=>surfaces.filter(s=>inside(x,z,s.world));

export function createBambooTerrain({isRegionOpen=()=>true}={}){
 const counters={samples:0,motions:0},eligible=id=>{try{return Boolean(isRegionOpen(id));}catch{return false;}};
 const canonical=id=>G.landmarks.find(m=>m.id===id)?.aliasOf??id,open=id=>eligible(canonical(id));
 function heightAt(x,z){return Number.isFinite(x)&&Number.isFinite(z)&&physicalAt(x,z).length?base.sample(x,z).height:null;}
 function normalAt(x,z){finite(x,'x');finite(z,'z');return base.sample(x,z).normal;}
 function project(p){const x=finite(p.x,'x'),z=finite(p.z,'z'),h=p.y??p.height??heightAt(x,z)??0;finite(h,'height');const u=P.origin.x+PPU*x,v=P.origin.y+PPU*S*(z-h);return{x:u,y:v,u,v,height:h};}
 function pixelToWorld(p,h){
  if(h!==undefined)return pixelAtHeight(p,h);
  const u=finite(p.x??p.u,'pixel x'),v=finite(p.y??p.v,'pixel y');
  // Start on the authored projected floor, rather than a flat-water Newton
  // seed. A safeguarded one-dimensional solve keeps steep edges unambiguous.
  const candidates=[];for(const s of surfaces)for(const t of s.pixelTriangles){const q=bary(u,v,t);if(q?.inside)candidates.push(q.height);}
  let guess=candidates[0]??0,best=null;
  const evaluate=h=>{const w=pixelAtHeight({x:u,y:v},h),q=base.sample(w.x,w.z),error=q.height-h;return{...w,y:q.height,height:q.height,error,projectError:Math.abs(error)*PPU*S};};
  for(const seed of candidates.length?candidates:[guess]){let q=evaluate(seed);for(let i=0;i<20&&q.projectError>1e-6;i++){const next=evaluate(q.height);if(next.projectError>=q.projectError&&i>2)break;q=next;}if(!best||q.projectError<best.projectError)best=q;if(q.projectError<1e-5)break;}
  if(best.projectError>1e-5){let previous=evaluate(minHeight-.5);for(let h=minHeight-.45;h<=maxHeight+.55;h+=.05){const q=evaluate(h);if(previous.error*q.error<=0){let lo=h-.05,hi=h,a=previous;for(let i=0;i<30;i++){const mid=(lo+hi)/2,m=evaluate(mid);if(a.error*m.error<=0)hi=mid;else{lo=mid;a=m;}}const result=evaluate((lo+hi)/2);if(!best||result.projectError<best.projectError)best=result;}previous=q;}}
  return {x:best.x,z:best.z,y:best.height,height:best.height,converged:best.projectError<1e-5};
 }
 const worldToPixel=project,heightAtPixel=p=>{const w=pixelToWorld(p);return heightAt(w.x,w.z);};
 function lockedAt(x,z){const matches=physicalAt(x,z);if(matches.some(s=>!s.gateId))return null;return matches.find(s=>s.gateId&&!open(s.gateId))?.gateId??null;}
 function sample(x,z,{radius=0,ignoreLocks=false}={}){
  finite(x,'x');finite(z,'z');finite(radius,'radius');if(radius<0)throw new RangeError('radius must be nonnegative');counters.samples++;
  const q=base.sample(x,z,{radius}),matches=physicalAt(x,z),floor=matches.find(s=>!s.gateId)??matches[0],locked=ignoreLocks?null:lockedAt(x,z),solid=solids.find(s=>inside(x,z,s.world)),pixel=project({x,z,height:q.height});
  return {...q,x,z,y:q.height,height:q.height,walkable:q.walkable&&!locked,kind:floor?.kind??'water',surfaceId:floor?.id??q.surfaceId,pathId:floor?.pathId??null,pixel:{x:pixel.x,y:pixel.y},lockedLandmark:locked,gateId:locked,blockedReason:locked?'locked-landmark':q.walkable?null:solid?'wall':floor?'shore-or-slope':'water'};
 }
 function isWalkable(x,z,radius=G.footRadius,options={}){return Number.isFinite(x)&&Number.isFinite(z)&&Number.isFinite(radius)&&radius>=0&&sample(x,z,{...options,radius}).walkable;}
 function nearestWalkable(p,{radius=G.footRadius,maxRadius=5,ignoreLocks=false}={}){finite(p.x,'x');finite(p.z,'z');if(isWalkable(p.x,p.z,radius,{ignoreLocks}))return{...sample(p.x,p.z,{radius,ignoreLocks}),distance:0};for(let r=.06;r<=maxRadius;r+=.06)for(let i=0;i<48;i++){const a=i*Math.PI/24,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(isWalkable(x,z,radius,{ignoreLocks}))return{...sample(x,z,{radius,ignoreLocks}),distance:r};}return null;}
 function solveMotion(start,delta,{radius=G.footRadius,ignoreLocks=false}={}){
  for(const[k,v]of Object.entries({x:start?.x,z:start?.z,dx:delta?.x,dz:delta?.z,radius}))finite(v,k);if(radius<0)throw new RangeError('radius must be nonnegative');counters.motions++;
  let current={x:start.x,z:start.z},blocked=false,slid=false,reason=null,lockedLandmark=null,substeps=0;
  const finish=invalidStart=>({...sample(current.x,current.z,{radius,ignoreLocks}),blocked,slid,blockedReason:lockedLandmark?'locked-landmark':reason,lockedLandmark,substeps,...(invalidStart?{invalidStart:true}:{})});
  if(!isWalkable(current.x,current.z,radius,{ignoreLocks})){const q=sample(current.x,current.z,{radius,ignoreLocks});blocked=true;reason=q.blockedReason;lockedLandmark=q.lockedLandmark;return finish(true);}
  const count=Math.max(1,Math.ceil(Math.hypot(delta.x,delta.z)/.055));if(count>40000)throw new RangeError('Motion exceeds finite bamboo scene');const step={x:delta.x/count,z:delta.z/count};
  function move(dx,dz){const next=base.solveMotion(current,{x:dx,z:dz},{radius}),q=sample(next.x,next.z,{radius,ignoreLocks});if(!q.walkable){reason=q.blockedReason;lockedLandmark=q.lockedLandmark;return null;}if(next.blocked){reason=q.blockedReason??'edge-or-wall';return next;}return next;}
  for(let i=0;i<count;i++){substeps++;const next=move(step.x,step.z);if(next&&!next.blocked){current=next;continue;}blocked=true;if(next&&Math.hypot(next.x-current.x,next.z-current.z)>EPS){current=next;slid=true;continue;}const old={...current};for(const axis of Math.abs(step.x)>Math.abs(step.z)?['x','z']:['z','x']){const q=move(axis==='x'?step.x:0,axis==='z'?step.z:0);if(q)current=q;}if(Math.hypot(current.x-old.x,current.z-old.z)<EPS)break;slid=true;}
  return finish();
 }
 function foot(p){const w=pixelAtHeight(p,p.height),h=base.sample(w.x,w.z).height;return{x:w.x,z:w.z,y:h,height:h};}
 function landmarkAccess(id){const m=G.landmarks.find(m=>m.id===id);if(!m)return null;const anchor=pixelAtHeight(m.pixel,m.height),interaction=nearestWalkable(anchor,{ignoreLocks:true}),approach=nearestWalkable(pixelAtHeight(m.approach,m.approach.height)),unlocked=open(id);return{id,label:m.label,bookId:m.bookId,aliasOf:m.aliasOf??null,pathId:m.pathId,pixel:{...m.pixel},anchor,interaction,approach:approach??foot(m.approach),unlocked,accessible:Boolean(unlocked&&interaction)};}
 function portalAccess(id){const p=G.portals.find(p=>p.id===id);return p?{...p,point:foot(p.point),arrival:foot(p.arrival),available:p.available!==false}:null;}
 const arrivals=Object.fromEntries(G.portals.map(p=>[p.id,portalAccess(p.id).arrival])),entry=foot(G.entryPixel);
 const routes=G.routes.map(r=>({...r,sourcePoints:r.nodes.map(n=>[n.x,n.y]),points:r.nodes.map(n=>({...foot(n),id:n.id,pixel:{x:n.x,y:n.y}}))}));
 const gates=G.landmarks.filter(m=>surfaces.some(s=>s.gateId===m.id)).map(m=>({id:m.id,pathId:m.pathId,approach:landmarkAccess(m.id).approach,open:()=>open(m.id),readingUnlocked:()=>open(m.id)}));
 function inspect(){return{version:G.version,projection:P,nativeSize:[G.artworkWidth,G.artworkHeight],logicalSize:[G.width,G.height],footRadius:G.footRadius,speed:G.speed,routes:routes.length,floorPolygons:surfaces.length,heightTriangles:triangles.length,heightSampler:'shared bilinear field from full-width authored floor triangles',publicMainRoad:true,publicBridgeDecks:2,portalIds:G.portals.map(p=>p.id),precinctGates:gates.map(g=>({id:g.id,open:g.open()})),terrain:base.inspect(),counters:{...counters}};}
 return{entry,arrivals,portalAccess,paths:routes,routes,gates,sample,heightAt,normalAt,heightAtPixel,pixelToWorld,worldToPixel,project,unprojectGround:pixelToWorld,isWalkable,nearestWalkable,solveMotion,landmarkAccess,isGateOpen:open,inspect,geography:G};
}
export const createTerrain=createBambooTerrain;
