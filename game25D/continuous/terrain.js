// One physical atlas, assembled from the original authored regional floors.
// Regions and semantic bridge/island pieces are translated, never scaled.
import {createWisdomTerrain} from '../wisdom/terrain.js?v=continuous-world-1';
import {createBambooTerrain} from '../bamboo/terrain.js?v=peninsula-journey-1';
import {createEffortTerrain} from '../effort/terrain.js?v=peninsula-journey-1';
import {createSandseaTerrain} from '../sandsea/terrain.js?v=half-mirrors-1';
import {createFjordSailingTerrain} from '../fjord/sailing-terrain.js?v=continuous-world-1';
import {createPeninsulaTerrain,UNIFIED_EFFORT_BRIDGE_LOGICAL_WIDTH} from '../peninsula/terrain.js?v=unified-effort-bridge-1';
import {createNorthseaTerrain} from '../northsea/terrain.js?v=northern-sea-row-2';
import {CONTINUOUS_LAYOUT,CONTINUOUS_SCENE,CONTINUOUS_PIECES,sourceToAtlas,sourcePiece,atlasToSourceCandidates} from './layout.js?v=continuous-world-1';
export {CONTINUOUS_LAYOUT,CONTINUOUS_SCENE,sourceToAtlas};
const EPS=1e-8,PPU=24,SIN=Math.SQRT1_2,COS=Math.SQRT1_2;
const factories={wisdom:createWisdomTerrain,bamboo:createBambooTerrain,effort:createEffortTerrain,sandsea:createSandseaTerrain,fjord:createFjordSailingTerrain,peninsula:createPeninsulaTerrain,northsea:createNorthseaTerrain};
const finite=(n,name)=>{if(!Number.isFinite(n))throw new TypeError('Finite '+name+' required');return n;};
const clamp=n=>Math.max(0,Math.min(1,n));
const project=p=>({x:p.x*PPU,y:(p.z*SIN-(p.y??p.height??0)*COS)*PPU});
const unproject=(p,h=0)=>({x:p.x/PPU,y:h,z:(p.y/PPU+h*COS)/SIN});
const inside=(p,r,margin=0)=>p.x>=r.left-margin&&p.x<=r.right+margin&&p.y>=r.top-margin&&p.y<=r.bottom+margin;
function closest(p,a,b){const dx=b.x-a.x,dz=b.z-a.z,length=dx*dx+dz*dz,t=length?clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/length):0;return{t,distance:Math.hypot(p.x-a.x-dx*t,p.z-a.z-dz*t)};}
export function createContinuousTerrain(options={}){
 const regions=Object.fromEntries(Object.entries(factories).map(([id,create])=>[id,create(id==='peninsula'?{...options,unifiedEffortBridge:true}:options)])),counters={samples:0,motions:0},connections=[];
 function localToWorld(regionId,p){
  const terrain=regions[regionId];if(!terrain||!p)return null;
  const source=terrain.project({...p,y:p.y??p.height??0}),atlas=sourceToAtlas(regionId,source);
  return atlas?{...unproject(atlas,p.y??p.height??0),regionId,pieceId:atlas.pieceId}:null;
 }
 function worldToLocal(regionId,p,{pieceId}={}){
  const h=p.y??p.height??0,pixel=project({...p,y:h}),parts=atlasToSourceCandidates(pixel,{margin:.001}).filter(c=>c.regionId===regionId&&(!pieceId||c.pieceId===pieceId));
  const part=parts[0];return part?regions[regionId].pixelToWorld(part.pixel,h):null;
 }
 function mapAccess(regionId,access){
  if(!access)return null;const result={...access,regionId};
  for(const key of ['point','anchor','interaction','approach','arrival','boarding','labelPoint','waterPosition'])if(access[key]&&Number.isFinite(access[key].x)&&Number.isFinite(access[key].z))result[key]=localToWorld(regionId,access[key]);
  if(typeof access.containsPosition==='function')result.containsPosition=p=>{const local=worldToLocal(regionId,p);return Boolean(local&&access.containsPosition(local));};
  if(access.pixel)result.pixel=sourceToAtlas(regionId,access.pixel);
  return result;
 }
 function localPixelFoot(regionId,pixel){
  const t=regions[regionId],projection=t.geography.projection,ppu=projection.pixelsPerWorldUnit,sin=Math.sin(projection.pitch),cos=Math.cos(projection.pitch);
  let h=0,q;for(let i=0;i<15;i++){q={x:(pixel.x-projection.origin.x)/ppu,z:((pixel.y-projection.origin.y)/ppu+h*cos)/sin};const next=t.heightAt(q.x,q.z);if(!Number.isFinite(next))break;if(Math.abs(next-h)<1e-8){h=next;break;}h=next;}
  return{x:(pixel.x-projection.origin.x)/ppu,z:((pixel.y-projection.origin.y)/ppu+h*cos)/sin,y:h};
 }
 function addConnection(id,kind,fromRegion,toRegion,worldPoints,width=4){
  if(worldPoints.some(p=>!p||![p.x,p.y,p.z].every(Number.isFinite)))throw new Error('Invalid atlas connector '+id);
  const points=worldPoints.map(project),from={...worldPoints[0]},to={...worldPoints.at(-1)};
  const connection={id,kind,fromRegion,toRegion,from,to,worldPoints:worldPoints.map(p=>({...p})),points,width,pixelWidth:width*PPU};
  connections.push(connection);return connection;
 }
 const endpoint=(regionId,other)=>localToWorld(regionId,regions[regionId].portalAccess(other).point);
 for(const [west,east]of[['fjord','sandsea'],['sandsea','effort'],['effort','bamboo'],['bamboo','wisdom']])addConnection(west+'-'+east,'road',west,east,[endpoint(west,east),endpoint(east,west)],3.6);
 for(const regionId of ['wisdom','effort']){
  const connection=addConnection(regionId+'-peninsula','road',regionId,'peninsula',[endpoint(regionId,'peninsula'),endpoint('peninsula',regionId)],4.2);
  if(regionId==='effort'){connection.width=UNIFIED_EFFORT_BRIDGE_LOGICAL_WIDTH/PPU;connection.pixelWidth=UNIFIED_EFFORT_BRIDGE_LOGICAL_WIDTH;connection.landingProfile=Object.freeze({
   // The north street keeps its broad unobstructed painted mouth, then
   // narrows within 140 logical pixels to the consistent full timber deck.
   // These are clear paving widths, excluding the stone kerbs and flowers.
   artwork:'effort-unified-timber-1',startPixelWidth:260,taperPixelLength:140,
  });}
 }
 const far=endpoint('fjord','peninsula'),west=endpoint('peninsula','fjord'),farPixel=project(far),westPixel=project(west);
 addConnection('fjord-peninsula','road','fjord','peninsula',[far,unproject({x:160,y:farPixel.y},far.y),unproject({x:160,y:westPixel.y},west.y),west],3.6);
 // The four original bridge/plaza pieces keep native size. New plain, broad
 // coastal road spans only the added horizontal gaps between their cuts.
 const peninsulaPieces=CONTINUOUS_PIECES.filter(p=>p.regionId==='peninsula');
 for(let i=1;i<peninsulaPieces.length;i++){
  const left=peninsulaPieces[i-1],right=peninsulaPieces[i],cut=right.sourceRect.left,sourceY=530*1.25;
  const fromSource=localPixelFoot('peninsula',{x:cut-8,y:sourceY}),toSource=localPixelFoot('peninsula',{x:cut+8,y:sourceY});
  const road=addConnection('peninsula-'+left.id+'-'+right.id,'coastal-road','peninsula','peninsula',[localToWorld('peninsula',fromSource),localToWorld('peninsula',toSource)],9.2);
  // The original native road mouths remain the original width. An explicit
  // two-unit shoulder widens the added clear midspan without opening a garden.
  road.endpointWidth=2;road.taperLength=5;
 }
 const fjordSea=endpoint('fjord','northsea'),northSea=localToWorld('northsea',regions.northsea.entry),seaPixel=project(fjordSea);
 addConnection('fjord-northsea','sea','fjord','northsea',[fjordSea,unproject({x:seaPixel.x,y:1475}),unproject({x:project(northSea).x,y:1400}),northSea],6);
 const routes=[];
 for(const [regionId,t]of Object.entries(regions))for(const route of t.routes||[]){
  const points=(route.points||[]).map(p=>localToWorld(regionId,p)).filter(Boolean);
  if(points.length>1)routes.push({...route,id:regionId+':'+route.id,regionId,points});
 }
 for(const c of connections)routes.push({id:c.id,regionId:c.fromRegion,kind:c.kind,transit:true,points:c.worldPoints.map(p=>({...p}))});
 const candidates=(x,z,y=0)=>{const flat=project({x,z,y:0}),result=[];for(const part of atlasToSourceCandidates(flat,{margin:80})){
  const localProjection=regions[part.regionId].geography.projection,offsetX=(part.piece.offset.x+localProjection.origin.x)/PPU,offsetZ=(part.piece.offset.y+localProjection.origin.y)/(PPU*SIN),local={x:x-offsetX,z:z-offsetZ,y};
  // The piece decision is made from X only; its painted Y can vary with height.
  const sourceX=localProjection.origin.x+local.x*PPU;
  if(sourceX<part.piece.sourceRect.left-EPS||sourceX>part.piece.sourceRect.right+EPS)continue;
  result.push({...part,local});
 }return result;};
 function connectionAt(x,z,radius=0){
  let best=null;
  for(const connection of connections){for(let i=1;i<connection.worldPoints.length;i++){
   const a=connection.worldPoints[i-1],b=connection.worldPoints[i],q=closest({x,z},a,b),length=Math.hypot(b.x-a.x,b.z-a.z),end=connection.endpointWidth;
   let width=end?end+(connection.width-end)*Math.min(1,Math.min(q.t,1-q.t)*length/connection.taperLength):connection.width;
   const landing=connection.landingProfile;
   if(landing&&i===1){
    const p=connection.points[i-1],r=connection.points[i],along=q.t*Math.hypot(r.x-p.x,r.y-p.y);
    width+=(landing.startPixelWidth/PPU-width)*(1-clamp(along/landing.taperPixelLength));
   }
   const half=width/2;
   if(q.distance+radius>half+EPS)continue;
   const height=a.y+(b.y-a.y)*q.t,record={connection,...q,height};
   if(!best||q.distance<best.distance)best=record;
  }}return best;
 }
 function rawAt(x,z,{radius=0,ignoreLocks=false}={}){
  const records=candidates(x,z).map(c=>({...c,sample:regions[c.regionId].sample(c.local.x,c.local.z,{radius,ignoreLocks})}));
  const valid=records.filter(r=>r.sample.walkable).sort((a,b)=>Number(b.sample.transport==='walk')-Number(a.sample.transport==='walk'))[0];
  if(valid){const q=valid.sample;return{...q,x,z,y:q.height,height:q.height,regionId:valid.regionId,pieceId:valid.pieceId,localPosition:{...valid.local,y:q.height},transport:q.transport||(regions[valid.regionId].isSailing?.(valid.local)?'boat':'walk'),pixel:project({x,z,y:q.height})};}
  const connector=connectionAt(x,z,radius);
  if(connector){
   const c=connector.connection,locked=records.find(r=>r.sample.lockedLandmark),wall=records.find(r=>r.sample.blockedReason==='wall');
   if(!locked&&!wall){const regionId=connector.t<.5?c.fromRegion:c.toRegion,height=connector.height;return{x,z,y:height,height,normal:{x:0,y:1,z:0},walkable:true,kind:c.kind==='sea'?'sea':'road',transport:c.kind==='sea'?'boat':'walk',regionId,surfaceId:c.id,pathId:c.id,connectionId:c.id,blockedReason:null,pixel:project({x,z,y:height})};}
  }
  // Only the added *ocean* between the rigid northern chart pieces is water.
  // A clipped island/rock failure is never converted to sea support.
  const pixel=project({x,z,y:0});
  if(inside(pixel,CONTINUOUS_LAYOUT.northseaBounds)&&!records.some(r=>r.regionId==='northsea'))return{x,z,y:0,height:0,normal:{x:0,y:1,z:0},walkable:true,kind:'sea',transport:'boat',regionId:'northsea',surfaceId:'northern-open-ocean',pathId:'northern-open-ocean',blockedReason:null,pixel};
  const failure=records[0]?.sample;
  return{...failure,x,z,y:failure?.height??0,height:failure?.height??0,walkable:false,kind:failure?.kind??'void',transport:null,regionId:records[0]?.regionId??null,blockedReason:failure?.blockedReason??'atlas-shore-or-edge',pixel};
 }
 function sample(x,z,{radius=0,...rest}={}){
  finite(x,'x');finite(z,'z');finite(radius,'radius');if(radius<0)throw new RangeError('Nonnegative radius required');counters.samples++;
  const q=rawAt(x,z,{radius,...rest});if(!q.walkable)return q;
  // Original modules check their full sole/hull themselves. Connector/ocean
  // support additionally checks a real ring, including its seam junctions.
  if((q.connectionId||q.surfaceId==='northern-open-ocean')&&radius>0){
   const effective=q.transport==='boat'?Math.max(radius,2.15):radius;
   for(let i=0;i<12;i++){const a=i*Math.PI/6,p=rawAt(x+Math.cos(a)*effective,z+Math.sin(a)*effective,{...rest,radius:0});if(!p.walkable||Math.abs(p.height-q.height)>.34||q.transport==='boat'&&p.transport!=='boat')return{...q,walkable:false,blockedReason:'atlas-sole-or-hull-clearance'};}
  }
  return q;
 }
 const isWalkable=(x,z,radius=.2,rest={})=>Number.isFinite(x)&&Number.isFinite(z)&&Number.isFinite(radius)&&radius>=0&&sample(x,z,{...rest,radius}).walkable;
 const heightAt=(x,z)=>Number.isFinite(x)&&Number.isFinite(z)?rawAt(x,z).height:null;
 function solveMotion(start,delta,{radius=.2,...rest}={}){
  for(const[k,v]of Object.entries({x:start?.x,z:start?.z,dx:delta?.x,dz:delta?.z,radius}))finite(v,k);if(radius<0)throw new RangeError('Nonnegative radius required');counters.motions++;
  let current={x:start.x,z:start.z},blocked=false,slid=false,reason=null,substeps=0;
  const finish=invalidStart=>({...sample(current.x,current.z,{radius,...rest}),blocked,slid,substeps,blockedReason:reason,...(invalidStart?{invalidStart:true}:{})});
  if(!isWalkable(current.x,current.z,radius,rest)){blocked=true;reason=sample(current.x,current.z,{radius,...rest}).blockedReason;return finish(true);}
  const count=Math.max(1,Math.ceil(Math.hypot(delta.x,delta.z)/.055));if(count>50000)throw new RangeError('Motion exceeds finite atlas');const dx=delta.x/count,dz=delta.z/count;
  for(let i=0;i<count;i++){
   substeps++;const q=sample(current.x+dx,current.z+dz,{radius,...rest});
   if(q.walkable){current=q;continue;}blocked=true;reason=q.blockedReason;const before={...current};
   for(const axis of Math.abs(dx)>Math.abs(dz)?['x','z']:['z','x']){const p={x:current.x+(axis==='x'?dx:0),z:current.z+(axis==='z'?dz:0)};if(isWalkable(p.x,p.z,radius,rest))current=p;}
   if(Math.hypot(current.x-before.x,current.z-before.z)<EPS)break;slid=true;
  }return finish();
 }
 function nearestWalkable(p,{radius=.2,maxRadius=5,...rest}={}){if(isWalkable(p.x,p.z,radius,rest))return{...sample(p.x,p.z,{radius,...rest}),distance:0};for(let r=.08;r<=maxRadius;r+=.08)for(let i=0;i<48;i++){const a=i*Math.PI/24,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(isWalkable(x,z,radius,rest))return{...sample(x,z,{radius,...rest}),distance:r};}return null;}
 const landmarkRegion=new Map(Object.entries(regions).flatMap(([id,t])=>(t.geography.landmarks||[]).map(m=>[m.id,id])));
 const landmarkAccess=id=>{const regionId=landmarkRegion.get(id);return regionId?mapAccess(regionId,regions[regionId].landmarkAccess(id)):null;};
 const serviceAccess=id=>{for(const[regionId,t]of Object.entries(regions)){const a=t.serviceAccess?.(id);if(a)return mapAccess(regionId,a);}return null;};
 let legacyPeninsula=null;
 // Only this bridge's retired market / shifted timber shoulders are eligible.
 // A position already supported by the new drawing never moves on reload.
 function recoverRetiredBridgePosition(saved){
  if(!Number.isFinite(saved?.x)||!Number.isFinite(saved?.z)||isWalkable(saved.x,saved.z,.2))return null;
  legacyPeninsula??=createPeninsulaTerrain({...options,unifiedEffortBridge:false});
  const local=worldToLocal('peninsula',saved);
  if(local){
   const previous=legacyPeninsula.sample(local.x,local.z,{radius:.2});
   const apron=['market-west-apron','market-east-apron'].includes(previous.pathId);
   const shiftedTimber=previous.surfaceId==='north-timber-street'&&previous.pathId==='effort-approach';
   if(previous.walkable&&(apron||shiftedTimber)){
    const bridge=regions.peninsula.geography.surfaces.find(s=>s.id==='north-timber-street'),v=previous.pixel.y,xs=[];
    for(let i=0;i<bridge.polygon.length;i++){
     const a=bridge.polygon[i],b=bridge.polygon[(i+1)%bridge.polygon.length];
     if((a[1]<=v&&v<b[1])||(b[1]<=v&&v<a[1]))xs.push(a[0]+(b[0]-a[0])*(v-a[1])/(b[1]-a[1]));
    }
    if(xs.length>=2){
     const target=localToWorld('peninsula',regions.peninsula.pixelToWorld({x:(Math.min(...xs)+Math.max(...xs))/2,y:v}));
     if(target&&isWalkable(target.x,target.z,.2))return{...sample(target.x,target.z,{radius:.2}),recoveredFrom:apron?'retired-peninsula-market-apron':'realigned-peninsula-timber-shoulder'};
    }
   }
  }
  const c=connections.find(v=>v.id==='effort-peninsula');if(!c)return null;
  const a=c.from,b=c.to,pixelLength=Math.hypot(c.points[1].x-c.points[0].x,c.points[1].y-c.points[0].y);
  const oldBand=(x,z,radius=0)=>{
   const q=closest({x,z},a,b),width=(100.8+(260-100.8)*(1-clamp(q.t*pixelLength/180)))/PPU;
   return q.distance+radius<=width/2+EPS?{...q,height:a.y+(b.y-a.y)*q.t}:null;
  };
  const q=oldBand(saved.x,saved.z,.2);if(!q)return null;
  // Reproduce the original complete-foot clearance within that one old band;
  // old building walls / locked ground cannot turn into a migration shortcut.
  const oldSupport=(x,z,radius=0)=>{
   const records=candidates(x,z).map(r=>({regionId:r.regionId,sample:(r.regionId==='peninsula'?legacyPeninsula:regions[r.regionId]).sample(r.local.x,r.local.z,{radius})}));
   const valid=records.find(r=>r.sample.walkable);if(valid)return{walkable:true,height:valid.sample.height};
   if(records.some(r=>r.sample.lockedLandmark||r.sample.blockedReason==='wall'))return null;
   const band=oldBand(x,z,radius);return band?{walkable:true,height:band.height}:null;
  };
  const old=oldSupport(saved.x,saved.z,.2);if(!old)return null;
  for(let i=0;i<12;i++){
   const angle=i*Math.PI/6,tip=oldSupport(saved.x+Math.cos(angle)*.2,saved.z+Math.sin(angle)*.2);
   if(!tip||Math.abs(tip.height-old.height)>.34)return null;
  }
  const target={x:a.x+(b.x-a.x)*q.t,z:a.z+(b.z-a.z)*q.t};
  return isWalkable(target.x,target.z,.2)?{...sample(target.x,target.z,{radius:.2}),recoveredFrom:'retired-effort-connector-shoulder'}:null;
 }
 const entry=localToWorld('wisdom',regions.wisdom.entry);
 function locate(p){const q=sample(p.x,p.z,{radius:0});const local=q.localPosition||worldToLocal(q.regionId,p);return{regionId:q.regionId,localPosition:local,pieceId:q.pieceId??null,connectionId:q.connectionId??null,transport:q.transport};}
 function inspect(){return{version:CONTINUOUS_LAYOUT.version,nativeModules:7,pieces:CONTINUOUS_PIECES.length,logicalSize:[CONTINUOUS_SCENE.width,CONTINUOUS_SCENE.height],sharedCoordinates:true,projection:CONTINUOUS_SCENE.projection,footRadius:.2,speed:5.6,seaSpeed:16.8,connections:connections.map(c=>({id:c.id,kind:c.kind,fromRegion:c.fromRegion,toRegion:c.toRegion,width:c.width,points:c.points,...(c.landingProfile?{landingProfile:c.landingProfile}:{})})),routes:routes.length,regionModules:Object.fromEntries(Object.entries(regions).map(([id,t])=>[id,t.inspect()])),counters:{...counters}};}
 return{entry,routes,paths:routes,connections,recoverRetiredBridgePosition,sourceToAtlas,localToWorld,worldToLocal,locate,regionTerrain:id=>regions[id],sample,heightAt,normalAt:(x,z)=>rawAt(x,z).normal??{x:0,y:1,z:0},pixelToWorld:unproject,unprojectGround:unproject,worldToPixel:project,project,landmarkAccess,serviceAccess,portalAccess:id=>serviceAccess(id),isWalkable,nearestWalkable,solveMotion,isSailing:p=>rawAt(p.x,p.z).transport==='boat',speedAt:p=>{const q=rawAt(p.x,p.z);return q.transport==='boat'||q.regionId==='peninsula'?16.8:5.6;},isGateOpen:id=>regions[landmarkRegion.get(id)]?.isGateOpen?.(id)??true,inspect,geography:{...CONTINUOUS_SCENE,version:CONTINUOUS_LAYOUT.version,landmarks:[...landmarkRegion.keys()].map(id=>({id})),portals:[],services:[],seaSpeed:16.8,notes:{support:'Original full authored floors plus visible connection roads; ocean support always uses the boat.'}}};
}
export const createTerrain=createContinuousTerrain;
