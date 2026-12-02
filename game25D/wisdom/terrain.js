import {WISDOM_GEOGRAPHY,WISDOM_SCENE} from './geography.js?v=peninsula-journey-1';
import {createFloorGeometry,insidePolygon} from './floor-geometry.js?v=wide-paths-1';
export {WISDOM_GEOGRAPHY,WISDOM_SCENE};
const G=WISDOM_GEOGRAPHY,geometry=createFloorGeometry(G),{base,surfaces,solids,physicalAt,heightAt,project,pixelToWorld,pixelAtHeight,foot}=geometry,EPS=1e-8;
const finite=(v,k)=>{if(!Number.isFinite(v))throw new TypeError(k+' must be finite');return v;};
export function createWisdomTerrain({isRegionOpen=()=>true}={}){
 const counters={samples:0,motions:0},eligible=id=>{try{return Boolean(isRegionOpen(id));}catch{return false;}};
 const publicPrecincts=new Set(G.publicPrecincts||[]),physicalOpen=id=>publicPrecincts.has(id)||eligible(id);
 function normalAt(x,z){finite(x,'x');finite(z,'z');return base.sample(x,z).normal;}
 const worldToPixel=project,heightAtPixel=p=>{const w=pixelToWorld(p);return heightAt(w.x,w.z);};
 function lockedAt(x,z){const matches=physicalAt(x,z);if(matches.some(s=>!s.gateId||publicPrecincts.has(s.gateId)))return null;return matches.find(s=>s.gateId&&!physicalOpen(s.gateId))?.gateId??null;}
 function sample(x,z,{radius=0,ignoreLocks=false}={}){
  finite(x,'x');finite(z,'z');finite(radius,'radius');if(radius<0)throw new RangeError('radius must be nonnegative');counters.samples++;
  const q=base.sample(x,z,{radius}),matches=physicalAt(x,z),floor=matches.find(s=>!s.gateId||publicPrecincts.has(s.gateId))??matches[0],locked=ignoreLocks?null:lockedAt(x,z),solid=solids.find(s=>insidePolygon(x,z,s.world)),pixel=project({x,z,height:q.height});
  return{...q,x,z,y:q.height,height:q.height,walkable:q.walkable&&!locked,kind:floor?.kind??'water',surfaceId:floor?.id??q.surfaceId,pathId:floor?.pathId??null,pixel:{x:pixel.x,y:pixel.y},lockedLandmark:locked,gateId:locked,blockedReason:locked?'locked-landmark':q.walkable?null:solid?'wall':floor?'shore-or-slope':'water'};
 }
 function isWalkable(x,z,radius=G.footRadius,options={}){return Number.isFinite(x)&&Number.isFinite(z)&&Number.isFinite(radius)&&radius>=0&&sample(x,z,{...options,radius}).walkable;}
 function nearestWalkable(p,{radius=G.footRadius,maxRadius=5,ignoreLocks=false}={}){finite(p.x,'x');finite(p.z,'z');if(isWalkable(p.x,p.z,radius,{ignoreLocks}))return{...sample(p.x,p.z,{radius,ignoreLocks}),distance:0};for(let r=.06;r<=maxRadius;r+=.06)for(let i=0;i<48;i++){const a=i*Math.PI/24,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(isWalkable(x,z,radius,{ignoreLocks}))return{...sample(x,z,{radius,ignoreLocks}),distance:r};}return null;}
 function solveMotion(start,delta,{radius=G.footRadius,ignoreLocks=false}={}){
  for(const[k,v]of Object.entries({x:start?.x,z:start?.z,dx:delta?.x,dz:delta?.z,radius}))finite(v,k);if(radius<0)throw new RangeError('radius must be nonnegative');counters.motions++;
  let current={x:start.x,z:start.z},blocked=false,slid=false,reason=null,lockedLandmark=null,substeps=0;
  const finish=invalidStart=>({...sample(current.x,current.z,{radius,ignoreLocks}),blocked,slid,blockedReason:lockedLandmark?'locked-landmark':reason,lockedLandmark,substeps,...(invalidStart?{invalidStart:true}:{})});
  if(!isWalkable(current.x,current.z,radius,{ignoreLocks})){const q=sample(current.x,current.z,{radius,ignoreLocks});blocked=true;reason=q.blockedReason;lockedLandmark=q.lockedLandmark;return finish(true);}
  const count=Math.max(1,Math.ceil(Math.hypot(delta.x,delta.z)/.055));if(count>40000)throw new RangeError('Motion exceeds finite wisdom scene');const step={x:delta.x/count,z:delta.z/count};
  function move(dx,dz){const next=base.solveMotion(current,{x:dx,z:dz},{radius}),q=sample(next.x,next.z,{radius,ignoreLocks});if(!q.walkable){reason=q.blockedReason;lockedLandmark=q.lockedLandmark;return null;}if(next.blocked){reason=q.blockedReason??'edge-or-wall';return next;}return next;}
  for(let i=0;i<count;i++){substeps++;const next=move(step.x,step.z);if(next&&!next.blocked){current=next;continue;}blocked=true;if(next&&Math.hypot(next.x-current.x,next.z-current.z)>EPS){current=next;slid=true;continue;}const old={...current};for(const axis of Math.abs(step.x)>Math.abs(step.z)?['x','z']:['z','x']){const q=move(axis==='x'?step.x:0,axis==='z'?step.z:0);if(q)current=q;}if(Math.hypot(current.x-old.x,current.z-old.z)<EPS)break;slid=true;}
  return finish();
 }
 function landmarkAccess(id){const m=G.landmarks.find(m=>m.id===id);if(!m)return null;const anchor=pixelAtHeight(m.pixel,m.height),interaction=nearestWalkable(foot({...m.pixel,height:m.height}),{ignoreLocks:true}),approach=nearestWalkable(foot(m.approach)),unlocked=eligible(id);return{id,label:m.label,bookId:m.bookId,pathId:m.pathId,pixel:{...m.pixel},anchor,interaction,approach:approach??foot(m.approach),unlocked,accessible:Boolean(unlocked&&interaction)};}
 function serviceAccess(id){const s=G.services?.find(s=>s.id===id);if(!s)return null;const point=foot(s.point),arrival=foot(s.arrival),surfaceIds=new Set(s.interactionSurfaceIds||[]);const containsPosition=p=>Boolean(Number.isFinite(p?.x)&&Number.isFinite(p?.z)&&isWalkable(p.x,p.z,G.footRadius)&&physicalAt(p.x,p.z).some(surface=>surfaceIds.has(surface.id)));return{...s,point,interaction:point,approach:arrival,arrival,...(s.labelPoint?{labelPoint:foot(s.labelPoint)}:{}),...(surfaceIds.size?{containsPosition}:{}),available:s.available!==false,accessible:s.available!==false,unlocked:s.available!==false};}
 function portalAccess(id){const p=G.portals?.find(p=>p.id===id);return p?{...p,point:foot(p.point),arrival:foot(p.arrival),available:p.available!==false}:serviceAccess(id);}
 const arrivals=Object.fromEntries((G.portals||[]).map(p=>[p.id,portalAccess(p.id).arrival])),entry=foot(G.entryPixel);
 const routes=G.routes.map(r=>({...r,sourcePoints:r.nodes.map(n=>[n.x,n.y]),points:r.nodes.map(n=>({...foot(n),id:n.id,pixel:{x:n.x,y:n.y}}))}));
 const gateIds=new Set([...surfaces.filter(s=>s.gateId).map(s=>s.gateId),...publicPrecincts]);
 const gates=[...gateIds].map(id=>({id,pathId:G.landmarks.find(m=>m.id===id)?.pathId,approach:landmarkAccess(id)?.approach,open:()=>physicalOpen(id),readingUnlocked:()=>eligible(id)}));
 function inspect(){return{version:G.version,projection:G.projection,nativeSize:[G.artworkWidth,G.artworkHeight],logicalSize:[G.width,G.height],footRadius:G.footRadius,speed:G.speed,routes:routes.length,floorPolygons:surfaces.length,heightTriangles:geometry.triangleCount,heightSampler:'shared bilinear field from full-width authored floor triangles',publicMainRoad:true,publicCourtTraversal:publicPrecincts.has('dependent_origination_court'),archPassageRemoved:true,serviceIds:(G.services||[]).map(s=>s.id),portalIds:(G.portals||[]).map(p=>p.id),precinctGates:gates.map(g=>({id:g.id,open:g.open(),readingUnlocked:g.readingUnlocked()})),terrain:base.inspect(),counters:{...counters}};}
 return{entry,arrivals,portalAccess,serviceAccess,paths:routes,routes,gates,sample,heightAt,normalAt,heightAtPixel,pixelToWorld,worldToPixel,project,unprojectGround:pixelToWorld,isWalkable,nearestWalkable,solveMotion,landmarkAccess,isGateOpen:physicalOpen,inspect,geography:G};
}
export const createTerrain=createWisdomTerrain;
