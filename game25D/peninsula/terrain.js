// Pure full-width floor geometry for the painted Eightfold Path peninsula region.
// Routes are navigation guides only; explicit floor polygons own support.
import {buildHeightGrid,createRuinTerrain} from '../terrain-path.js?v=hires-ruin-1';
const EPS=1e-8,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const finite=(v,k)=>{if(!Number.isFinite(v))throw new TypeError(k+' must be finite');return v;};
function insidePolygon(x,z,p){let yes=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;}
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function bary(x,z,t){const[a,b,c]=t,d=cross(a,b,c);if(Math.abs(d)<EPS)return null;const u=cross([x,z],b,c)/d,v=cross(a,[x,z],c)/d,w=1-u-v;return{inside:u>=-EPS&&v>=-EPS&&w>=-EPS,height:a[2]*u+b[2]*v+c[2]*w};}
function triangulate(p){const order=p.map((_,i)=>i),out=[],area=p.reduce((a,v,i)=>a+v[0]*p[(i+1)%p.length][1]-p[(i+1)%p.length][0]*v[1],0);if(area<0)order.reverse();let guard=p.length*p.length;while(order.length>3&&guard--){let cut=false;for(let i=0;i<order.length;i++){const a=order[(i+order.length-1)%order.length],b=order[i],c=order[(i+1)%order.length],t=[p[a],p[b],p[c]];if(cross(...t)<=EPS)continue;if(order.some(k=>k!==a&&k!==b&&k!==c&&bary(p[k][0],p[k][1],t)?.inside))continue;out.push(t);order.splice(i,1);cut=true;break;}if(!cut)throw new Error('Peninsula floor is not a simple polygon');}if(order.length===3)out.push(order.map(i=>p[i]));return out;}
function closestEdge(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz,t=l2?clamp(((x-a[0])*dx+(z-a[1])*dz)/l2):0;return{distance:Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t),height:a[2]+(b[2]-a[2])*t};}
function createFloorGeometry(G){
 const P=G.projection,S=Math.SQRT1_2,PPU=P.pixelsPerWorldUnit;
 function pixelAtHeight(p,h=0){const x=finite(p.x??p.u,'pixel x'),y=finite(p.y??p.v,'pixel y');finite(h,'height');return{x:(x-P.origin.x)/PPU,z:(y-P.origin.y)/(PPU*S)+h,y:h,height:h};}
 const surfaces=G.surfaces.map(s=>{const world=s.polygon.map(([x,y,h])=>{const w=pixelAtHeight({x,y},h);return[w.x,w.z,h];});return{...s,world,profileAxis:G.profileAxes?.[s.heightProfile]??'z',profileMinX:s.heightMinX===undefined?null:(s.heightMinX-P.origin.x)/PPU,profileBlendX:s.heightBlendX?.map(v=>(v-P.origin.x)/PPU),profile:(G.heightProfiles?.[s.heightProfile]||[]).map(([v,h])=>({z:G.profileAxes?.[s.heightProfile]==='x'?(v-P.origin.x)/PPU:(v-P.origin.y)/(PPU*S)+h,height:h})).sort((a,b)=>a.z-b.z),triangles:triangulate(world),pixelTriangles:triangulate(s.polygon)};});
 const solids=G.solids.map(s=>({...s,world:s.polygon.map(([x,y,h=s.height??0])=>{const w=pixelAtHeight({x,y},h);return[w.x,w.z,h];})}));
 const triangles=surfaces.flatMap(s=>s.triangles),bins=new Map(),profileBins=new Map(),BIN=2;
 function index(item,points,map){const xs=points.map(p=>p[0]),zs=points.map(p=>p[1]);for(let x=Math.floor((Math.min(...xs)-1)/BIN);x<=Math.floor((Math.max(...xs)+1)/BIN);x++)for(let z=Math.floor((Math.min(...zs)-1)/BIN);z<=Math.floor((Math.max(...zs)+1)/BIN);z++){const k=x+':'+z;if(!map.has(k))map.set(k,[]);map.get(k).push(item);}}
 for(const t of triangles)index(t,t,bins);for(const s of surfaces)if(s.profile.length)index(s,s.world,profileBins);
 function profileHeight(s,x,z){if(s.profileMinX!==null&&x<s.profileMinX)return null;const p=s.profile,v=s.profileAxis==='x'?x:z;let h;if(v<=p[0].z)h=p[0].height;else if(v>=p.at(-1).z)h=p.at(-1).height;else for(let i=1;i<p.length;i++)if(v<=p[i].z){const a=p[i-1],b=p[i];h=a.height+(b.height-a.height)*(v-a.z)/(b.z-a.z);break;}if(s.profileBlendX){const[a,b]=s.profileBlendX,t=clamp((x-a)/(b-a)),base=s.heightBase??0;h=base+(h-base)*t;}return h;}
 function authoredHeight(x,z){const key=Math.floor(x/BIN)+':'+Math.floor(z/BIN);for(const s of profileBins.get(key)||[])if(insidePolygon(x,z,s.world)){const h=profileHeight(s,x,z);if(h!==null)return h;}let best=null;for(const t of bins.get(key)||[]){const q=bary(x,z,t);if(q?.inside)return q.height;for(let i=0;i<3;i++){const v=closestEdge(x,z,t[i],t[(i+1)%3]);if(!best||v.distance<best.distance)best=v;}}return best?.height??0;}
 const all=surfaces.flatMap(s=>s.world),minX=Math.min(...all.map(p=>p[0]))-2,maxX=Math.max(...all.map(p=>p[0]))+2,minZ=Math.min(...all.map(p=>p[1]))-2,maxZ=Math.max(...all.map(p=>p[1]))+2,minHeight=Math.min(...all.map(p=>p[2])),maxHeight=Math.max(...all.map(p=>p[2]));
 const heightGrid=buildHeightGrid({minX,maxX,minZ,maxZ,cellSize:.12,heightAt:authoredHeight});
 const base=createRuinTerrain({projection:{origin:{u:P.origin.x,v:P.origin.y},pixelsPerUnit:PPU,angleDegrees:45},heightGrid,footRadius:G.footRadius,maxSlope:.72,maxStep:.30,walkablePolygons:surfaces.map(s=>({id:s.id,polygon:s.world})),blockedPolygons:solids.map(s=>({id:s.id,polygon:s.world}))});
 const physicalAt=(x,z)=>surfaces.filter(s=>insidePolygon(x,z,s.world));
 function heightAt(x,z){return Number.isFinite(x)&&Number.isFinite(z)&&physicalAt(x,z).length?base.sample(x,z).height:null;}
 function project(p){const x=finite(p.x,'x'),z=finite(p.z,'z'),h=p.y??p.height??heightAt(x,z)??0;finite(h,'height');const u=P.origin.x+PPU*x,v=P.origin.y+PPU*S*(z-h);return{x:u,y:v,u,v,height:h};}
 function pixelToWorld(p,h){if(h!==undefined)return pixelAtHeight(p,h);const u=finite(p.x??p.u,'pixel x'),v=finite(p.y??p.v,'pixel y'),candidates=[];for(const s of surfaces)for(const t of s.pixelTriangles){const q=bary(u,v,t);if(q?.inside)candidates.push(q.height);}let best=null;const evaluate=h=>{const w=pixelAtHeight({x:u,y:v},h),q=base.sample(w.x,w.z),error=q.height-h;return{...w,y:q.height,height:q.height,error,projectError:Math.abs(error)*PPU*S};};for(const seed of candidates.length?candidates:[0]){let q=evaluate(seed);for(let i=0;i<20&&q.projectError>1e-6;i++){const next=evaluate(q.height);if(next.projectError>=q.projectError&&i>2)break;q=next;}if(!best||q.projectError<best.projectError)best=q;if(q.projectError<1e-5)break;}if(best.projectError>1e-5){let previous=evaluate(minHeight-.5);for(let h=minHeight-.45;h<=maxHeight+.55;h+=.05){const q=evaluate(h);if(previous.error*q.error<=0){let lo=h-.05,hi=h,a=previous;for(let i=0;i<30;i++){const mid=(lo+hi)/2,m=evaluate(mid);if(a.error*m.error<=0)hi=mid;else{lo=mid;a=m;}}const result=evaluate((lo+hi)/2);if(result.projectError<best.projectError)best=result;}previous=q;}}return{x:best.x,z:best.z,y:best.height,height:best.height,converged:best.projectError<1e-5};}
 function foot(p){const q=pixelToWorld(p);if(q.converged&&heightAt(q.x,q.z)!==null)return q;const w=pixelAtHeight(p,p.height??0),h=base.sample(w.x,w.z).height;return{x:w.x,z:w.z,y:h,height:h};}
 return{base,surfaces,solids,physicalAt,heightAt,project,pixelToWorld,pixelAtHeight,foot,triangleCount:triangles.length};
}

import {PENINSULA_GEOGRAPHY,PENINSULA_SCENE,peninsulaHeightAtNativeY} from './geography.js?v=peninsula-journey-1';
export {PENINSULA_GEOGRAPHY,PENINSULA_SCENE};
const originalGeometry=createFloorGeometry(PENINSULA_GEOGRAPHY);
// Continuous mode replaces the cut-out side market with open sea and one
// consistent timber bridge. The untouched native painting / standalone scene
// still uses its original geometry and foregrounds.
export const UNIFIED_EFFORT_BRIDGE_LOGICAL_WIDTH=100;
// Measured centre of the native unified-effort-bridge.png. Its rigid placement
// is left5563.125/top3350/scale.75; Peninsula source offset is4853.125/3850.
const paintedTimberCentre=[[128,538],[320,512],[480,495.5],[600,484],[850,470.5],[1100,454.5],[1280,452],[1367,452]];
export function unifiedEffortBridgeNativeCentreAt(y){
 const imageY=(500+PENINSULA_SCENE.sourceScale*Math.min(y,411))/.75;
 let imageX=paintedTimberCentre[0][1];
 for(let i=1;i<paintedTimberCentre.length;i++)if(imageY<=paintedTimberCentre[i][0]){const a=paintedTimberCentre[i-1],b=paintedTimberCentre[i];imageX=a[1]+(b[1]-a[1])*clamp((imageY-a[0])/(b[0]-a[0]));break;}else imageX=paintedTimberCentre[i][1];
 const nativeX=(710+.75*imageX)/PENINSULA_SCENE.sourceScale;
 return nativeX+(841-nativeX)*clamp((y-411)/(439-411));
}
const timberCentre=[95,110,143,187,242,300,360,368,411,439,452].map(y=>[y,unifiedEffortBridgeNativeCentreAt(y)]);
export function unifiedEffortBridgeNativeWidthAt(y){
 const body=UNIFIED_EFFORT_BRIDGE_LOGICAL_WIDTH/PENINSULA_SCENE.sourceScale;
 if(y<=411)return body;
 if(y<=439)return body+(80-body)*(y-411)/(439-411);
 return 80+(64-80)*clamp((y-439)/(452-439));
}
const removedMarketFloors=new Set(['north-market-west-apron','north-market-east-apron']);
const removedMarketRoutes=new Set(['market-west-apron','market-east-apron']);
const removedMarketPosts=new Set(['market-west-front-post','market-east-front-post','market-west-mid-post','market-east-mid-post','market-west-upper-post','market-east-upper-post']);
const unifiedTimberPolygon=()=>{
 const left=timberCentre.map(([y,x])=>[(x-unifiedEffortBridgeNativeWidthAt(y)/2)*PENINSULA_SCENE.sourceScale,y*PENINSULA_SCENE.sourceScale,peninsulaHeightAtNativeY(y)]);
 const right=[...timberCentre].reverse().map(([y,x])=>[(x+unifiedEffortBridgeNativeWidthAt(y)/2)*PENINSULA_SCENE.sourceScale,y*PENINSULA_SCENE.sourceScale,peninsulaHeightAtNativeY(y)]);
 return Object.freeze(left.concat(right).map(p=>Object.freeze(p)));
};
function unifiedBridgeGeography(){
 return Object.freeze({...PENINSULA_GEOGRAPHY,
  surfaces:Object.freeze(PENINSULA_GEOGRAPHY.surfaces.filter(s=>!removedMarketFloors.has(s.id)).map(s=>s.id==='north-timber-street'?Object.freeze({...s,polygon:unifiedTimberPolygon()}):s)),
  solids:Object.freeze(PENINSULA_GEOGRAPHY.solids.filter(s=>!removedMarketPosts.has(s.id))),
  routes:Object.freeze(PENINSULA_GEOGRAPHY.routes.filter(r=>!removedMarketRoutes.has(r.id))),
 });
}
let unifiedGeometry=null,unifiedGeography=null;
export function createPeninsulaTerrain({isRegionOpen=()=>true,unifiedEffortBridge=false}={}){
 if(unifiedEffortBridge&&!unifiedGeometry){unifiedGeography=unifiedBridgeGeography();unifiedGeometry=createFloorGeometry(unifiedGeography);}
 const G=unifiedEffortBridge?unifiedGeography:PENINSULA_GEOGRAPHY,geometry=unifiedEffortBridge?unifiedGeometry:originalGeometry;
 const {base,surfaces,solids,physicalAt,heightAt,project,pixelToWorld,pixelAtHeight,foot}=geometry;
 const counters={samples:0,motions:0},eligible=id=>{try{return Boolean(isRegionOpen(id));}catch{return false;}};
 const publicPrecincts=new Set(G.publicPrecincts||[]),canonical=id=>G.landmarks.find(m=>m.id===id)?.aliasOf??id,readingOpen=id=>eligible(canonical(id)),physicalOpen=id=>publicPrecincts.has(id)||readingOpen(id);
 function normalAt(x,z){finite(x,'x');finite(z,'z');return base.sample(x,z).normal;}
 const worldToPixel=project,heightAtPixel=p=>{const w=pixelToWorld(p);return heightAt(w.x,w.z);};
 function lockedAt(x,z){const matches=physicalAt(x,z);if(matches.some(s=>!s.gateId||publicPrecincts.has(s.gateId)))return null;return matches.find(s=>s.gateId&&!physicalOpen(s.gateId))?.gateId??null;}
 function sample(x,z,{radius=0,ignoreLocks=false}={}){
  finite(x,'x');finite(z,'z');finite(radius,'radius');if(radius<0)throw new RangeError('radius must be nonnegative');counters.samples++;
  const q=base.sample(x,z,{radius}),matches=physicalAt(x,z),floor=matches.find(s=>!s.gateId||publicPrecincts.has(s.gateId))??matches[0],locked=ignoreLocks?null:lockedAt(x,z),solid=solids.find(s=>insidePolygon(x,z,s.world)),pixel=project({x,z,height:q.height});
  return{...q,x,z,y:q.height,height:q.height,walkable:q.walkable&&!locked,kind:solid?.kind==='water'?'water':floor?.kind??'water',surfaceId:floor?.id??q.surfaceId,pathId:floor?.pathId??null,pixel:{x:pixel.x,y:pixel.y},lockedLandmark:locked,gateId:locked,blockedReason:locked?'locked-landmark':q.walkable?null:solid?.kind==='water'?'water':solid?'wall':floor?'shore-or-slope':'water'};
 }
 function isWalkable(x,z,radius=G.footRadius,options={}){return Number.isFinite(x)&&Number.isFinite(z)&&Number.isFinite(radius)&&radius>=0&&sample(x,z,{...options,radius}).walkable;}
 function nearestWalkable(p,{radius=G.footRadius,maxRadius=5,ignoreLocks=false}={}){finite(p.x,'x');finite(p.z,'z');if(isWalkable(p.x,p.z,radius,{ignoreLocks}))return{...sample(p.x,p.z,{radius,ignoreLocks}),distance:0};for(let r=.06;r<=maxRadius;r+=.06)for(let i=0;i<48;i++){const a=i*Math.PI/24,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(isWalkable(x,z,radius,{ignoreLocks}))return{...sample(x,z,{radius,ignoreLocks}),distance:r};}return null;}
 function solveMotion(start,delta,{radius=G.footRadius,ignoreLocks=false}={}){
  for(const[k,v]of Object.entries({x:start?.x,z:start?.z,dx:delta?.x,dz:delta?.z,radius}))finite(v,k);if(radius<0)throw new RangeError('radius must be nonnegative');counters.motions++;
  let current={x:start.x,z:start.z},blocked=false,slid=false,reason=null,lockedLandmark=null,substeps=0;
  const finish=invalidStart=>({...sample(current.x,current.z,{radius,ignoreLocks}),blocked,slid,blockedReason:lockedLandmark?'locked-landmark':reason,lockedLandmark,substeps,...(invalidStart?{invalidStart:true}:{})});
  if(!isWalkable(current.x,current.z,radius,{ignoreLocks})){const q=sample(current.x,current.z,{radius,ignoreLocks});blocked=true;reason=q.blockedReason;lockedLandmark=q.lockedLandmark;return finish(true);}
  const count=Math.max(1,Math.ceil(Math.hypot(delta.x,delta.z)/.055));if(count>40000)throw new RangeError('Motion exceeds finite peninsula scene');const step={x:delta.x/count,z:delta.z/count};
  function move(dx,dz){const next=base.solveMotion(current,{x:dx,z:dz},{radius}),q=sample(next.x,next.z,{radius,ignoreLocks});if(!q.walkable){reason=q.blockedReason;lockedLandmark=q.lockedLandmark;return null;}if(next.blocked){reason=q.blockedReason??'edge-or-wall';return next;}return next;}
  for(let i=0;i<count;i++){substeps++;const next=move(step.x,step.z);if(next&&!next.blocked){current=next;continue;}blocked=true;if(next&&Math.hypot(next.x-current.x,next.z-current.z)>EPS){current=next;slid=true;continue;}const old={...current};for(const axis of Math.abs(step.x)>Math.abs(step.z)?['x','z']:['z','x']){const q=move(axis==='x'?step.x:0,axis==='z'?step.z:0);if(q)current=q;}if(Math.hypot(current.x-old.x,current.z-old.z)<EPS)break;slid=true;}
  return finish();
 }
 function landmarkAccess(id){const m=G.landmarks.find(m=>m.id===id);if(!m)return null;const anchor=pixelAtHeight(m.pixel,m.height),interaction=nearestWalkable(foot({...m.pixel,height:m.height}),{ignoreLocks:true}),approach=nearestWalkable(foot(m.approach)),unlocked=readingOpen(id);return{id,label:m.label,bookId:m.bookId,aliasOf:m.aliasOf??null,pathId:m.pathId,pixel:{...m.pixel},anchor,interaction,approach:approach??foot(m.approach),unlocked,accessible:Boolean(unlocked&&interaction)};}
 function serviceAccess(id){const s=G.services?.find(s=>s.id===id);if(!s)return null;const point=foot(s.point),arrival=foot(s.arrival);return{...s,point,interaction:point,approach:arrival,arrival,available:s.available!==false,accessible:s.available!==false,unlocked:s.available!==false};}
 function portalAccess(id){const p=G.portals?.find(p=>p.id===id);return p?{...p,point:foot(p.point),arrival:foot(p.arrival),available:p.available!==false}:serviceAccess(id);}
 function bankForPoint(p){if(!Number.isFinite(p?.x)||!Number.isFinite(p?.z)||!isWalkable(p.x,p.z,G.footRadius))return null;return physicalAt(p.x,p.z).find(s=>s.bank)?.bank??null;}
 function ferryAccess(id){const f=G.ferries?.find(f=>f.id===id);if(!f)return null;const boarding=foot(f.boardingPixel),arrival=foot(f.arrivalPixel),waterWaypoints=f.waterWaypoints.map(p=>pixelAtHeight(p,G.waterHeight??0));return{...f,point:boarding,boarding,arrival,waterWaypoints,waypoints:waterWaypoints,available:f.available!==false};}
 const arrivals=Object.fromEntries((G.portals||[]).map(p=>[p.id,portalAccess(p.id).arrival])),entry=foot(G.entryPixel);
 const routes=G.routes.map(r=>({...r,sourcePoints:r.nodes.map(n=>[n.x,n.y]),points:r.nodes.map(n=>({...foot(n),id:n.id,pixel:{x:n.x,y:n.y}}))}));
 const gateIds=new Set([...surfaces.filter(s=>s.gateId).map(s=>s.gateId),...publicPrecincts]);
 const gates=[...gateIds].map(id=>({id,pathId:G.landmarks.find(m=>m.id===id)?.pathId,approach:landmarkAccess(id)?.approach,open:()=>physicalOpen(id),readingUnlocked:()=>readingOpen(id)}));
 function inspect(){return{version:G.version,unifiedEffortBridge:Boolean(unifiedEffortBridge),...(unifiedEffortBridge?{unifiedTimberWidthLogical:UNIFIED_EFFORT_BRIDGE_LOGICAL_WIDTH}:{}),projection:G.projection,nativeSize:[G.artworkWidth,G.artworkHeight],logicalSize:[G.width,G.height],footRadius:G.footRadius,speed:G.speed,routes:routes.length,floorPolygons:surfaces.length,heightTriangles:geometry.triangleCount,heightSampler:'shared bilinear field from full-width authored floor triangles',publicMainRoad:true,publicThroughRoads:true,publicShorePaths:true,publicReadingPrecincts:[...publicPrecincts],serviceIds:(G.services||[]).map(s=>s.id),portalIds:(G.portals||[]).map(p=>p.id),precinctGates:gates.map(g=>({id:g.id,open:g.open(),readingUnlocked:g.readingUnlocked()})),terrain:base.inspect(),counters:{...counters}};}
 return{entry,arrivals,portalAccess,serviceAccess,ferryAccess,bankForPoint,paths:routes,routes,gates,sample,heightAt,normalAt,heightAtPixel,pixelToWorld,worldToPixel,project,unprojectGround:pixelToWorld,isWalkable,nearestWalkable,solveMotion,landmarkAccess,isGateOpen:physicalOpen,inspect,geography:G};
}
export const createTerrain=createPeninsulaTerrain;
