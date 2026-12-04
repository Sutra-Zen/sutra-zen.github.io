import {NORTHSEA_GEOGRAPHY,NORTHSEA_SCENE} from './geography.js?v=northern-sea-row-2';
export {NORTHSEA_GEOGRAPHY,NORTHSEA_SCENE};
export {createNorthseaNavigation as createNavigation} from './navigation.js?v=northern-sea-row-2';
const G=NORTHSEA_GEOGRAPHY,P=G.projection,S=Math.sin(P.pitch),C=Math.cos(P.pitch),EPS=1e-8;
const finite=(v,name)=>{if(!Number.isFinite(v))throw new TypeError('Finite '+name+' required');return v;};
function inside(x,y,poly){let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;}
function bary(x,z,t){const[a,b,c]=t,d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(d)<EPS)return null;const u=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(z-c[1]))/d,v=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(z-c[1]))/d,w=1-u-v;return u>=-EPS&&v>=-EPS&&w>=-EPS?u*a[2]+v*b[2]+w*c[2]:null;}
const fromPixel=(p,h=p.height??0)=>({x:(p.x-P.origin.x)/P.pixelsPerWorldUnit,z:((p.y-P.origin.y)/P.pixelsPerWorldUnit+h*C)/S,y:h,height:h});
const project=p=>({x:P.origin.x+p.x*P.pixelsPerWorldUnit,y:P.origin.y+(p.z*S-(p.y??p.height??0)*C)*P.pixelsPerWorldUnit});
const worldPoly=(polygon,defaultHeight=0)=>polygon.map(([x,y,h=defaultHeight])=>{const p=fromPixel({x,y},h);return[p.x,p.z,h];});
const bounds=poly=>({left:Math.min(...poly.map(p=>p[0])),right:Math.max(...poly.map(p=>p[0])),top:Math.min(...poly.map(p=>p[1])),bottom:Math.max(...poly.map(p=>p[1]))});
const inBounds=(x,z,b)=>x>=b.left-EPS&&x<=b.right+EPS&&z>=b.top-EPS&&z<=b.bottom+EPS;
const surfaces=G.surfaces.map(s=>{const polygon=worldPoly(s.polygon);return{...s,world:polygon,bounds:bounds(polygon),triangles:polygon.slice(1,-1).map((p,i)=>[polygon[0],p,polygon[i+2]])};});
const solids=G.solids.map(s=>{const polygon=worldPoly(s.polygon);return{...s,world:polygon,bounds:bounds(polygon)};});
const masses=G.landMasses.map(s=>{const polygon=worldPoly(s.polygon);return{...s,world:polygon,bounds:bounds(polygon)};});
const wetDocks=G.wetDockCorridors.map(s=>{const polygon=worldPoly(s.polygon);return{...s,world:polygon,bounds:bounds(polygon)};});
const nativeAt=p=>{const q=project(p);return{x:q.x/G.sourceScale,y:q.y/G.sourceScale};};
const dockWater=G.docks.map(d=>fromPixel(d.point));
// The authored wet strip reaches every actual dock edge, including the long
// concentration pier. It relaxes hull clearance only for this boarding strip.
function isDockApron(x,z,approachRadius=3.6){return dockWater.some(d=>Math.hypot(d.x-x,d.z-z)<approachRadius)||wetDocks.some(d=>inBounds(x,z,d.bounds)&&inside(x,z,d.world));}
function rawAt(x,z){
 let match=null;
 for(const surface of surfaces){if(!inBounds(x,z,surface.bounds))continue;for(const t of surface.triangles){const height=bary(x,z,t);if(height!==null&&(!match||height>match.height))match={surface,height};}}
 if(match){
  const solid=solids.find(s=>inBounds(x,z,s.bounds)&&inside(x,z,s.world));
  return{walkable:!solid,height:match.height,kind:solid?.kind??match.surface.kind,surfaceId:match.surface.id,pathId:match.surface.pathId,transport:'walk',blockedReason:solid?'landmark-object':null};
 }
 const wet=wetDocks.some(s=>inBounds(x,z,s.bounds)&&inside(x,z,s.world));
 const mass=wet?null:masses.find(s=>inBounds(x,z,s.bounds)&&inside(x,z,s.world));
 if(mass)return{walkable:false,height:0,kind:'rock',surfaceId:mass.id,pathId:null,transport:null,blockedReason:'shore-or-cliff'};
 const p=nativeAt({x,z,y:0}),b=G.seaBounds,apron=isDockApron(x,z);
 const walkable=p.x>=b.left&&p.x<=b.right&&p.y<=b.bottom&&(p.y>=b.top||apron);
 const a=G.exitApron,exit=p.x>=a.left&&p.x<=a.right&&p.y>=a.top&&p.y<=a.bottom;
 return{walkable,height:0,kind:'sea',surfaceId:exit?'southwest-sea-exit':'northsea-open-water',pathId:exit?'fjord-approach':'sea-lane',transport:'boat',blockedReason:walkable?null:'chart-edge'};
}
export function createNorthseaTerrain({isRegionOpen=()=>true,boatClearance=G.boatClearance,dockApproachRadius=3.6,deferBoatHull=false}={}){
 if(!Number.isFinite(boatClearance)||boatClearance<=0||!Number.isFinite(dockApproachRadius)||dockApproachRadius<=0)throw new RangeError('Boat and dock clearances must be positive.');
 const counters={samples:0,motions:0};
 const eligible=id=>{try{return Boolean(isRegionOpen(id));}catch{return false;}};
 function sample(x,z,{radius=0}={}){
  finite(x,'x');finite(z,'z');finite(radius,'radius');if(radius<0)throw new RangeError('Nonnegative radius required');counters.samples++;
  const q=rawAt(x,z),effectiveRadius=q.transport==='boat'&&!deferBoatHull&&!isDockApron(x,z,dockApproachRadius)?Math.max(radius,boatClearance):radius;
  let safe=q.walkable,reason=q.blockedReason;
  if(safe&&effectiveRadius>0)for(let i=0;i<8;i++){
   const a=i*Math.PI/4,s=rawAt(x+Math.cos(a)*effectiveRadius,z+Math.sin(a)*effectiveRadius);
   if(!s.walkable||(q.transport==='walk'&&q.kind!=='dock'&&s.transport==='boat')||Math.abs(s.height-q.height)>.34){safe=false;reason=s.blockedReason||'shore-clearance';break;}
  }
  const p=project({x,z,y:q.height});
  return{...q,x,z,y:q.height,walkable:safe,blockedReason:safe?null:reason,normal:{x:0,y:1,z:0},pixel:p,lockedLandmark:null,gateId:null};
 }
 const isWalkable=(x,z,radius=G.footRadius)=>Number.isFinite(x)&&Number.isFinite(z)&&Number.isFinite(radius)&&radius>=0&&sample(x,z,{radius}).walkable;
 const heightAt=(x,z)=>Number.isFinite(x)&&Number.isFinite(z)?(rawAt(x,z).walkable?rawAt(x,z).height:null):null;
 function nearestWalkable(p,{radius=G.footRadius,maxRadius=4}={}){
  if(isWalkable(p.x,p.z,radius))return{...sample(p.x,p.z,{radius}),distance:0};
  for(let r=.08;r<=maxRadius;r+=.08)for(let i=0;i<32;i++){const a=i*Math.PI/16,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(isWalkable(x,z,radius))return{...sample(x,z,{radius}),distance:r};}
  return null;
 }
 function solveMotion(start,delta,{radius=G.footRadius}={}){
  for(const[k,v]of Object.entries({x:start?.x,z:start?.z,dx:delta?.x,dz:delta?.z,radius}))finite(v,k);
  if(radius<0)throw new RangeError('Nonnegative radius required');counters.motions++;
  let point={x:start.x,z:start.z},blocked=false,slid=false,reason=null,substeps=0;
  const finish=invalidStart=>({...sample(point.x,point.z,{radius}),blocked,slid,substeps,blockedReason:reason,lockedLandmark:null,...(invalidStart?{invalidStart:true}:{})});
  if(!isWalkable(point.x,point.z,radius)){blocked=true;reason=sample(point.x,point.z,{radius}).blockedReason;return finish(true);}
  const n=Math.max(1,Math.ceil(Math.hypot(delta.x,delta.z)/.07));if(n>30000)throw new RangeError('Motion exceeds the finite chart');
  const dx=delta.x/n,dz=delta.z/n;
  for(let i=0;i<n;i++){
   substeps++;const next={x:point.x+dx,z:point.z+dz},q=sample(next.x,next.z,{radius});
   if(q.walkable){point=next;continue;}
   blocked=true;reason=q.blockedReason;const old={...point};
   for(const axis of Math.abs(dx)>Math.abs(dz)?['x','z']:['z','x']){const p={x:point.x+(axis==='x'?dx:0),z:point.z+(axis==='z'?dz:0)};if(isWalkable(p.x,p.z,radius))point=p;}
   if(Math.hypot(point.x-old.x,point.z-old.z)<EPS)break;slid=true;
  }
  return finish();
 }
 function pixelToWorld(p,h){
  if(h!==undefined||Number.isFinite(p.height))return fromPixel(p,h??p.height);
  let q=fromPixel(p,0);
  for(let i=0;i<12;i++){const nextHeight=heightAt(q.x,q.z);if(nextHeight===null)break;const next=fromPixel(p,nextHeight);if(Math.hypot(next.x-q.x,next.z-q.z)<1e-7){q=next;break;}q=next;}
  return q;
 }
 function landmarkAccess(id){const m=G.landmarks.find(m=>m.id===id);if(!m)return null;const point=pixelToWorld(m.pixel),approach=pixelToWorld(m.approach),unlocked=eligible(m.aliasOf||m.id);return{id,label:m.label,bookId:m.bookId,aliasOf:m.aliasOf??null,pixel:{x:m.pixel.x,y:m.pixel.y},anchor:point,interaction:point,point,approach,pathId:m.pathId,unlocked,accessible:unlocked&&isWalkable(point.x,point.z,G.footRadius)};}
 function portalAccess(id){const p=G.portals.find(p=>p.id===id);return p?{...p,point:pixelToWorld(p.point),arrival:pixelToWorld(p.arrival)}:null;}
 const entry=pixelToWorld(G.entryPixel),routes=G.routes.map(r=>({...r,points:r.nodes.map(n=>({...pixelToWorld(n),id:n.id,pixel:{x:n.x,y:n.y}}))}));
 const speedAt=p=>rawAt(p.x,p.z).transport==='boat'?G.seaSpeed:G.speed;
 const inspect=()=>({version:G.version,nativeSize:[G.artworkWidth,G.artworkHeight],logicalSize:[G.width,G.height],speed:G.speed,seaSpeed:G.seaSpeed,transport:'automatic only through authored dock corridors',floorPolygons:surfaces.length,landMasses:masses.length,physicalObjects:solids.length,routeCount:routes.length,portalIds:G.portals.map(p=>p.id),bookIds:['five-roots-powers','seven-factors'],readingGatesSeparate:true,counters:{...counters}});
 return{entry,arrivals:{fjord:portalAccess('fjord').arrival},portalAccess,paths:routes,routes,gates:[],sample,heightAt,normalAt:()=>({x:0,y:1,z:0}),pixelToWorld,worldToPixel:project,project,unprojectGround:pixelToWorld,isWalkable,nearestWalkable,solveMotion,landmarkAccess,isGateOpen:()=>true,speedAt,isSailing:p=>rawAt(p.x,p.z).transport==='boat',inspect,geography:G};
}
export const createTerrain=createNorthseaTerrain;
