// One physical atlas, assembled from the original authored regional floors.
// Regions and semantic bridge/island pieces are translated, never scaled.
import {createWisdomTerrain} from '../wisdom/terrain.js?v=continuous-world-1';
import {createBambooTerrain} from '../bamboo/terrain.js?v=peninsula-journey-1';
import {createEffortTerrain} from '../effort/terrain.js?v=peninsula-journey-1';
import {createSandseaTerrain} from '../sandsea/terrain.js?v=half-mirrors-1';
import {createFjordSailingTerrain} from '../fjord/sailing-terrain.js?v=title-north-books-1';
import {createPeninsulaTerrain,UNIFIED_EFFORT_BRIDGE_LOGICAL_WIDTH} from '../peninsula/terrain.js?v=unified-effort-bridge-1';
import {createNorthseaTerrain} from '../northsea/terrain.js?v=title-north-books-1';
import {CONTINUOUS_LAYOUT,CONTINUOUS_SCENE,CONTINUOUS_PIECES,sourceToAtlas,sourcePiece,atlasToSourceCandidates} from './layout.js?v=continuous-world-1';
import {NORTHSEA_HULL_OUTLINE,NORTHSEA_HULL_MAX_RADIUS} from '../northsea/boat-footprint.js?v=title-north-books-1';
import {COASTAL_OBJECT_REVISIONS} from '../earth-roads/coastal-object-revisions.js?v=title-north-books-1';
import {PAINTED_ROADS_VERSION,CONTINUOUS_TRAVEL_SPEED,CONTINUOUS_SEA_SPEED,CONTINUOUS_BOAT_CLEARANCE,PAINTED_NATIVE_ROADS,PAINTED_ATLAS_ROADS,PAINTED_NATIVE_GUIDES,RETIRED_PAINTED_SOLIDS,PAINTED_RETIRED_FLOOR_ZONES,PAINTED_NO_ENTRY,PAINTED_CHANNEL_OWNERS,PAINTED_ATLAS_SURFACE_OWNERS,PAINTED_ATLAS_WATERS,FRUITION_TRAIL_REVISION,fruitionSourceToWisdomNative,insidePaintedPolygon,atlasRoadPolygon} from './painted-roads.js?v=title-north-books-1';
export {CONTINUOUS_LAYOUT,CONTINUOUS_SCENE,sourceToAtlas};
const EPS=1e-8,PPU=24,SIN=Math.SQRT1_2,COS=Math.SQRT1_2;
const factories={wisdom:createWisdomTerrain,bamboo:createBambooTerrain,effort:createEffortTerrain,sandsea:createSandseaTerrain,fjord:createFjordSailingTerrain,peninsula:createPeninsulaTerrain,northsea:createNorthseaTerrain};
const finite=(n,name)=>{if(!Number.isFinite(n))throw new TypeError('Finite '+name+' required');return n;};
const clamp=n=>Math.max(0,Math.min(1,n));
const project=p=>({x:p.x*PPU,y:(p.z*SIN-(p.y??p.height??0)*COS)*PPU});
const unproject=(p,h=0)=>({x:p.x/PPU,y:h,z:(p.y/PPU+h*COS)/SIN});
const inside=(p,r,margin=0)=>p.x>=r.left-margin&&p.x<=r.right+margin&&p.y>=r.top-margin&&p.y<=r.bottom+margin;
function closest(p,a,b){const dx=b.x-a.x,dz=b.z-a.z,length=dx*dx+dz*dz,t=length?clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/length):0;return{t,distance:Math.hypot(p.x-a.x-dx*t,p.z-a.z-dz*t)};}
function polygonEdgeDistance(x,y,polygon){let distance=Infinity;for(let i=0;i<polygon.length;i++){const a=polygon[i],b=polygon[(i+1)%polygon.length],dx=b[0]-a[0],dy=b[1]-a[1],den=dx*dx+dy*dy,t=den?clamp(((x-a[0])*dx+(y-a[1])*dy)/den):0;distance=Math.min(distance,Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t));}return distance;}
const HULL_PROBES=[...NORTHSEA_HULL_OUTLINE];
for(let i=0;i<NORTHSEA_HULL_OUTLINE.length;i++){const a=NORTHSEA_HULL_OUTLINE[i],b=NORTHSEA_HULL_OUTLINE[(i+1)%NORTHSEA_HULL_OUTLINE.length],count=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.65);for(let n=1;n<count;n++)HULL_PROBES.push([a[0]+(b[0]-a[0])*n/count,a[1]+(b[1]-a[1])*n/count]);}
// Interior probes follow the restored small model, not the retired large hull.
for(const z of [-1.5,-1,-.5,0,.5,1,1.5])HULL_PROBES.push([0,z]);
for(const z of [-1,0,.75])HULL_PROBES.push([-.4,z],[.4,z]);
export function createContinuousTerrain(options={}){
 const regions=Object.fromEntries(Object.entries(factories).map(([id,create])=>[id,create(id==='peninsula'?{...options,unifiedEffortBridge:true}:id==='northsea'?{...options,boatClearance:CONTINUOUS_BOAT_CLEARANCE,dockApproachRadius:7,deferBoatHull:true}:id==='fjord'?{...options,expandedDocking:true,boatClearance:CONTINUOUS_BOAT_CLEARANCE,deferBoatHull:true}:options)])),counters={samples:0,motions:0,hullChecks:0,hullCacheHits:0},connections=[];
 const hullCache=new Map(),genericHullCache=new Map();
 const retiredSolids=Object.fromEntries(Object.entries(RETIRED_PAINTED_SOLIDS).map(([id,ids])=>[id,new Set(ids)]));
 const nativeSolids=Object.fromEntries(Object.entries(regions).map(([id,t])=>[id,(t.geography.solids||[]).filter(s=>!retiredSolids[id]?.has(s.id)).map(s=>({...s,polygon:s.polygon.map(([x,y])=>[x/t.geography.sourceScale,y/t.geography.sourceScale])}))]));
 const retiredNativeSolids=Object.fromEntries(Object.entries(regions).map(([id,t])=>[id,(t.geography.solids||[]).filter(s=>retiredSolids[id]?.has(s.id)).map(s=>({...s,polygon:s.polygon.map(([x,y])=>[x/t.geography.sourceScale,y/t.geography.sourceScale])}))]));
 const paintedWater=PAINTED_ATLAS_WATERS.map(r=>({...r,atlasPolygon:atlasRoadPolygon(r)}));
 const paintedAtlas=PAINTED_ATLAS_ROADS.map(r=>{const p=atlasRoadPolygon(r);return{...r,atlasPolygon:p,bounds:{left:Math.min(...p.map(v=>v[0])),right:Math.max(...p.map(v=>v[0])),top:Math.min(...p.map(v=>v[1])),bottom:Math.max(...p.map(v=>v[1]))}};});
 const fruitionSoil=PAINTED_NATIVE_ROADS.wisdom.find(r=>r.id==='wisdom-current-fruition-soil');
 const wisdomPiece=CONTINUOUS_PIECES.find(p=>p.regionId==='wisdom');
 const wisdomWood=PAINTED_NATIVE_ROADS.wisdom.find(r=>r.id==='wisdom-continuous-waterfall-wood'),woodReferenceContains=(x,y)=>wisdomWood.gradePolygons.some(p=>insidePaintedPolygon(x,y,p));
 const bwPainting=COASTAL_OBJECT_REVISIONS['coast-join-bamboo-wisdom-north'];
 function fruitionHeightAtNativeY(y){const profile=regions.wisdom.geography.heightProfiles['flower-grade'],v=y*regions.wisdom.geography.sourceScale;if(v<=profile[0][0])return profile[0][1];for(let i=1;i<profile.length;i++)if(v<=profile[i][0]){const a=profile[i-1],b=profile[i];return a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0]);}return profile.at(-1)[1];}
 function paintedGrade(regionId,local,original){
  const t=regions[regionId],g=t.geography,p=g.projection,ppu=p.pixelsPerWorldUnit,sin=Math.sin(p.pitch),cos=Math.cos(p.pitch);
  // The low front timber tread owns its plane ahead of the raised flower
  // bed behind it. Otherwise projecting a higher bed onto the same X/Z can
  // make the real plank top look like a protected background plant.
  if(regionId==='wisdom'){const nx=(p.origin.x+local.x*ppu)/g.sourceScale,ny=(p.origin.y+ppu*(local.z*sin-wisdomWood.fixedHeight*cos))/g.sourceScale;if(insidePaintedPolygon(nx,ny,wisdomWood.polygon))return{height:wisdomWood.fixedHeight,normal:{x:0,y:1,z:0}};}
  for(const floor of PAINTED_NATIVE_ROADS[regionId]||[])if(floor.gradeNodes){
   // All six northern paths ascend monotonically in painted Y. Solve each
   // linear grade analytically; nearest-segment fans used to introduce tiny
   // height jumps at turns and made the inverse project a sole onto a rim.
   const flatY=(p.origin.y+ppu*local.z*sin)/g.sourceScale;
   let grade=null;for(let i=1;i<floor.gradeNodes.length;i++){const [,ay,ah]=floor.gradeNodes[i-1],[,by,bh]=floor.gradeNodes[i],slope=(bh-ah)/(by-ay),height=(ah+slope*(flatY-ay))/(1+slope*ppu*cos/g.sourceScale),nativeY=flatY-height*ppu*cos/g.sourceScale;if(nativeY>=Math.min(ay,by)-EPS&&nativeY<=Math.max(ay,by)+EPS){grade={height,slope};break;}}
   if(!grade){const ends=[floor.gradeNodes[0],floor.gradeNodes.at(-1)],end=ends.sort((a,b)=>Math.abs(flatY-a[1])-Math.abs(flatY-b[1]))[0];grade={height:end[2],slope:0};}
   const nativeX=(p.origin.x+local.x*ppu)/g.sourceScale,nativeY=flatY-grade.height*ppu*cos/g.sourceScale;
   if(insidePaintedPolygon(nativeX,nativeY,floor.polygon)||floor.gradePolygons?.some(p=>insidePaintedPolygon(nativeX,nativeY,p))){const gz=grade.slope*ppu*sin/g.sourceScale/(1+grade.slope*ppu*cos/g.sourceScale),n=Math.hypot(1,gz);return{height:grade.height,normal:{x:0,y:1/n,z:-gz/n}};}
  }
  for(const floor of PAINTED_NATIVE_ROADS[regionId]||[])if(Number.isFinite(floor.fixedHeight)){const nativeX=(p.origin.x+local.x*ppu)/g.sourceScale,nativeY=(p.origin.y+ppu*(local.z*sin-floor.fixedHeight*cos))/g.sourceScale;if([floor.polygon,...(floor.gradePolygons||[])].some(v=>insidePaintedPolygon(nativeX,nativeY,v)))return{height:floor.fixedHeight,normal:{x:0,y:1,z:0}};}
  const profileId=({effort:'plains-grade',sandsea:'sandsea-grade',peninsula:'peninsula-grade'})[regionId]||(regionId==='fjord'?((original.pixel?.y??0)/g.sourceScale<350?'far':'near')+'-shore-grade':null),profile=g.heightProfiles?.[profileId];
  if(!profile)return{height:original.height,normal:original.normal};
  const at=v=>{if(v<=profile[0][0])return{height:profile[0][1],slope:0};for(let i=1;i<profile.length;i++)if(v<=profile[i][0]){const a=profile[i-1],b=profile[i],slope=(b[1]-a[1])/(b[0]-a[0]);return{height:a[1]+slope*(v-a[0]),slope};}return{height:profile.at(-1)[1],slope:0};};
  let height=original.height??0,grade;for(let i=0;i<24;i++){grade=at(p.origin.y+ppu*(local.z*sin-height*cos));if(Math.abs(grade.height-height)<1e-9){height=grade.height;break;}height=grade.height;}
  const slope=grade.slope*ppu*sin/(1+grade.slope*ppu*cos),length=Math.hypot(1,slope);
  return{height,normal:{x:0,y:1/length,z:-slope/length}};
 }
 // The wide FS painting crosses the 180px gap between the original Fjord and
 // Sand Sea mothers. Evaluate their actual analytic grades across that gap;
 // choosing the nearest old narrow connector made the new lower soil jump
 // height when a foot crossed a source boundary or missing original floor.
 const fsFjordPiece=CONTINUOUS_PIECES.find(p=>p.regionId==='fjord'),fsSandseaPiece=CONTINUOUS_PIECES.find(p=>p.regionId==='sandsea');
 function fjordSandseaGradeAtWorld(x,z){
  const left=fsFjordPiece.atlasRect.right,right=fsSandseaPiece.atlasRect.left,atlasX=x*PPU,weight=clamp((atlasX-left)/(right-left));
  const at=(profile,y)=>{if(y<=profile[0][0])return{height:profile[0][1],slope:0};for(let i=1;i<profile.length;i++)if(y<=profile[i][0]){const a=profile[i-1],b=profile[i],slope=(b[1]-a[1])/(b[0]-a[0]);return{height:a[1]+slope*(y-a[0]),slope};}return{height:profile.at(-1)[1],slope:0};};
  let height=0,fjord,sandsea,slope;
  for(let i=0;i<24;i++){
   const atlasY=z*PPU*SIN-height*PPU*COS;
   fjord=at(regions.fjord.geography.heightProfiles['near-shore-grade'],atlasY-fsFjordPiece.offset.y);
   sandsea=at(regions.sandsea.geography.heightProfiles['sandsea-grade'],atlasY-fsSandseaPiece.offset.y);
   const next=fjord.height+(sandsea.height-fjord.height)*weight;
   slope=fjord.slope+(sandsea.slope-fjord.slope)*weight;
   if(Math.abs(next-height)<1e-10){height=next;break;}height=next;
  }
  const denominator=1+slope*PPU*COS,gx=atlasX>left&&atlasX<right?(sandsea.height-fjord.height)/(right-left)*PPU/denominator:0,gz=slope*PPU*SIN/denominator,length=Math.hypot(gx,1,gz);
  return{height,normal:{x:-gx/length,y:1/length,z:-gz/length}};
 }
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
 function paintedLocalFoot(regionId,pixel){
  const t=regions[regionId],p=t.geography.projection,ppu=p.pixelsPerWorldUnit,sin=Math.sin(p.pitch),cos=Math.cos(p.pitch);
  if(regionId==='wisdom'&&[fruitionSoil.polygon,...fruitionSoil.gradePolygons].some(p=>insidePaintedPolygon(pixel.x/t.geography.sourceScale,pixel.y/t.geography.sourceScale,p)))return t.pixelToWorld(pixel,fruitionHeightAtNativeY(pixel.y/t.geography.sourceScale));
  if(regionId==='wisdom'&&woodReferenceContains(pixel.x/t.geography.sourceScale,pixel.y/t.geography.sourceScale))return t.pixelToWorld(pixel,wisdomWood.fixedHeight);
  if(regionId==='wisdom'){
   const atlas=sourceToAtlas(regionId,pixel),r=FRUITION_TRAIL_REVISION,fx=(atlas.x-r.frame[0])/r.frame[2]*r.native[0],fy=(atlas.y-r.frame[1])/r.frame[3]*r.native[1];
   if(insidePaintedPolygon(fx,fy,r.inverseApproach)){
    // The old bilinear approach can have derivative below -1 along the
    // inverse ray. Fixed-point iteration then oscillates despite a unique
    // continuous ground solution. Bracket that same height field locally;
    // this neither moves the source pixel nor creates walking support.
    const at=h=>{const w=t.pixelToWorld(pixel,h),q=t.sample(w.x,w.z,{radius:0}),height=paintedGrade(regionId,w,q).height;return{...w,y:h,error:height-h};};
    let lo=at(0),hi=at(2.1);
    if(lo.error*hi.error<=0){for(let i=0;i<40;i++){const mid=at((lo.y+hi.y)/2);if(Math.abs(mid.error)<1e-10)return mid;if(lo.error*mid.error<=0)hi=mid;else lo=mid;}return at((lo.y+hi.y)/2);}
   }
  }
  let h=0,q;for(let i=0;i<24;i++){q={x:(pixel.x-p.origin.x)/ppu,z:((pixel.y-p.origin.y)/ppu+h*cos)/sin};const original=t.sample(q.x,q.z,{radius:0}),next=paintedGrade(regionId,q,original).height;if(!Number.isFinite(next))break;if(Math.abs(next-h)<1e-8){h=next;break;}h=next;}
  return{x:(pixel.x-p.origin.x)/ppu,z:((pixel.y-p.origin.y)/ppu+h*cos)/sin,y:h};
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
 const ownedGrades=[[2000,far.y],[farPixel.y,far.y],[3700,regions.peninsula.geography.heightProfiles['peninsula-grade'][0][1]],...regions.peninsula.geography.heightProfiles['peninsula-grade'].map(([y,h])=>[y+3850,h])];
 function ownedHeightAtPixel(y){if(y<=ownedGrades[0][0])return ownedGrades[0][1];for(let i=1;i<ownedGrades.length;i++){const a=ownedGrades[i-1],b=ownedGrades[i];if(y<=b[0])return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);}return ownedGrades.at(-1)[1];}
 function ownedGradeAtWorld(z){const flatY=z*PPU*SIN;for(let i=1;i<ownedGrades.length;i++){const [ay,ah]=ownedGrades[i-1],[by,bh]=ownedGrades[i],slope=(bh-ah)/(by-ay),height=(ah+slope*(flatY-ay))/(1+slope*PPU*COS),y=flatY-height*PPU*COS;if(y>=ay-EPS&&y<=by+EPS){const gz=slope*PPU*SIN/(1+slope*PPU*COS),len=Math.hypot(1,gz);return{height,normal:{x:0,y:1/len,z:-gz/len}};}}return{height:ownedHeightAtPixel(flatY),normal:{x:0,y:1,z:0}};}
 const causewaySource=[[260,129],[201,126],[150,127],[114,141],[101,172],[101,250],[101,450],[101,650],[97,850],[97,1050],[97.5,1124.6153846]],headSource=[[100,20],[100,150],[130,220],[200,250],[400,250],[550,245]],causewayPixels=causewaySource.map(([x,y])=>({x:x/914*1100,y:2000+y/1720*2600})).concat(headSource.map(([x,y])=>({x:x/1677*2500,y:3700+y/938*1400}))),causewayPoints=causewayPixels.map(p=>unproject(p,ownedHeightAtPixel(p.y)));
 addConnection('fjord-peninsula','road','fjord','peninsula',[far,...causewayPoints,west],3.6);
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
 addConnection('fjord-northsea','sea','fjord','northsea',[fjordSea,unproject({x:seaPixel.x,y:1475}),unproject({x:project(northSea).x,y:1400}),northSea],14.4);
 const routes=[];
 for(const [regionId,t]of Object.entries(regions))for(const route of t.routes||[]){
  if(regionId==='wisdom'&&route.id==='flower-climb')continue;
  const points=(route.points||[]).map(p=>localToWorld(regionId,p)).filter(Boolean);
  if(points.length>1)routes.push({...route,id:regionId+':'+route.id,regionId,points});
 }
 for(const[regionId,guides]of Object.entries(PAINTED_NATIVE_GUIDES))for(const guide of guides){const scale=regions[regionId].geography.sourceScale;routes.push({id:regionId+':'+guide.id,kind:'painted-road',transit:true,regionId,points:guide.points.map(([x,y])=>localToWorld(regionId,paintedLocalFoot(regionId,{x:x*scale,y:y*scale})))});}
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
 function rawAt(x,z,{radius=0,ignoreLocks=false,ignoreBoarding=false}={}){
  const records=candidates(x,z).map(c=>{
   const rawOriginal=regions[c.regionId].sample(c.local.x,c.local.z,{radius:0,ignoreLocks,ignoreBoarding:ignoreBoarding||c.regionId==='fjord'}),grade=paintedGrade(c.regionId,c.local,rawOriginal),original=rawOriginal.transport==='boat'||rawOriginal.dock?rawOriginal:{...rawOriginal,height:grade.height,y:grade.height,normal:grade.normal},scale=regions[c.regionId].geography.sourceScale,pixel=regions[c.regionId].project({...c.local,y:grade.height??0}),nx=pixel.x/scale,ny=pixel.y/scale;
   let excluded=PAINTED_NO_ENTRY[c.regionId]?.some(p=>insidePaintedPolygon(nx,ny,p)),invisibleFlowerOverWood=false;
   if(excluded&&c.regionId==='wisdom'&&insidePaintedPolygon(nx,ny,wisdomWood.polygon)){
    const atlas=sourceToAtlas('wisdom',{x:nx*scale,y:ny*scale}),bx=(atlas.x-bwPainting.frame[0])/bwPainting.frame[2]*bwPainting.native[0],by=(atlas.y-bwPainting.frame[1])/bwPainting.frame[3]*bwPainting.native[1];
    // The approved BW mask is transparent over this native W plank top.
    // Its unseen flower bed cannot override the source that actually owns
    // these pixels. Visible BW plants and the complete ring remain solid.
    invisibleFlowerOverWood=insidePaintedPolygon(bx,by,FRUITION_TRAIL_REVISION.flowers)&&!bwPainting.nativeOwnership.polygonsNative.some(p=>insidePaintedPolygon(bx,by,p));
    if(invisibleFlowerOverWood)excluded=false;
   }
   const solid=nativeSolids[c.regionId]?.find(s=>insidePaintedPolygon(nx,ny,s.polygon));
   const extra=PAINTED_NATIVE_ROADS[c.regionId]?.find(p=>insidePaintedPolygon(nx,ny,p.polygon));
   const retired=PAINTED_RETIRED_FLOOR_ZONES[c.regionId]?.some(p=>insidePaintedPolygon(nx,ny,p));
   const removedObject=!['effort','northsea'].includes(c.regionId)&&retiredNativeSolids[c.regionId]?.some(s=>insidePaintedPolygon(nx,ny,s.polygon));
   const atlasPixel=project({x,z,y:original.height??0}),channel=PAINTED_CHANNEL_OWNERS.find(o=>inside(atlasPixel,o)),channelFloor=channel&&paintedAtlas.find(f=>channel.floors.includes(f.id)&&insidePaintedPolygon(atlasPixel.x,atlasPixel.y,f.atlasPolygon));
   let sample=original;
   if(excluded)sample={...original,height:grade.height,y:grade.height,normal:grade.normal,walkable:false,kind:'landmark-object',blockedReason:'protected-painted-landmark'};
   else if(extra?.gateId&&!ignoreLocks&&!regions[c.regionId].isGateOpen(extra.gateId))sample={...original,height:grade.height,y:grade.height,normal:grade.normal,walkable:false,lockedLandmark:extra.gateId,gateId:extra.gateId,blockedReason:'locked-landmark'};
   else if(channel&&!channelFloor)sample={...original,walkable:false,kind:'water',blockedReason:'painted-bridge-water-opening'};
   else if(c.regionId==='peninsula'&&original.kind==='bridge')sample={...original,walkable:false,blockedReason:'retired-stone-deck'};
   else if(original.dock&&original.transport==='boat')sample=original;
   else if(extra&&!solid)sample={...original,height:grade.height,y:grade.height,normal:grade.normal,walkable:true,kind:extra.kind||'path',surfaceId:extra.id,pathId:extra.id,transport:'walk',paintedFloor:true,lockedLandmark:null,gateId:null,blockedReason:null};
   else if(removedObject&&!solid&&original.surfaceId&&original.kind!=='water')sample={...original,walkable:true,transport:'walk',paintedFloor:true,blockedReason:null};
   else if(retired&&!extra)sample={...original,walkable:false,blockedReason:'retired-painted-floor'};
   if(sample===original&&radius>0&&original.walkable){const full=regions[c.regionId].sample(c.local.x,c.local.z,{radius,ignoreLocks});sample={...full,height:original.height,y:original.height,normal:original.normal};}
   if(sample.paintedFloor){let clearance=extra?polygonEdgeDistance(nx,ny,extra.polygon):0;for(const s of nativeSolids[c.regionId]||[])clearance=Math.min(clearance,polygonEdgeDistance(nx,ny,s.polygon));for(const p of PAINTED_NO_ENTRY[c.regionId]||[])clearance=Math.min(clearance,polygonEdgeDistance(nx,ny,p));sample={...sample,paintedClearance:invisibleFlowerOverWood?0:clearance*scale/(PPU*1.5)};}
   return{...c,sample,original,native:{x:nx,y:ny},paintedGrade:grade,paintedSolid:solid,paintedExcluded:excluded};
  });
  // A whole later painting owns its actual visible soil/water. Older region
  // floors and the old narrow connector may not manufacture ground on its
  // rocks. The open peninsula head is painted after the causeway at Y3700.
  const ownerGrade=ownedGradeAtWorld(z),ownerHeight=ownerGrade.height,ownerPixel=project({x,z,y:ownerHeight}),owner=PAINTED_ATLAS_SURFACE_OWNERS.find(o=>inside(ownerPixel,o));
  if(owner){
   const floor=paintedAtlas.find(f=>owner.floors.includes(f.id)&&insidePaintedPolygon(ownerPixel.x,ownerPixel.y,f.atlasPolygon));
   const excluded=records.find(r=>r.paintedSolid||r.paintedExcluded||r.sample.lockedLandmark);
   if(floor&&!excluded){let clearance=polygonEdgeDistance(ownerPixel.x,ownerPixel.y,floor.atlasPolygon)/(PPU*1.5);for(const r of records)for(const p of[...(nativeSolids[r.regionId]||[]).map(s=>s.polygon),...(PAINTED_NO_ENTRY[r.regionId]||[])])clearance=Math.min(clearance,polygonEdgeDistance(r.native.x,r.native.y,p)*regions[r.regionId].geography.sourceScale/(PPU*1.5));return{x,z,y:ownerHeight,height:ownerHeight,normal:ownerGrade.normal,walkable:true,kind:'path',transport:'walk',regionId:floor.regionId,surfaceId:floor.id,pathId:floor.id,paintedFloor:true,paintedClearance:clearance,blockedReason:null,pixel:ownerPixel};}
   const water=paintedWater.find(w=>owner.waters.includes(w.id)&&insidePaintedPolygon(x*PPU,z*PPU*SIN,w.atlasPolygon));
   if(water&&!excluded)return{x,z,y:0,height:0,normal:{x:0,y:1,z:0},walkable:true,kind:'sea',transport:'boat',regionId:water.regionId,surfaceId:water.id,pathId:water.id,paintedSea:true,blockedReason:null,pixel:project({x,z,y:0})};
   return{x,z,y:ownerHeight,height:ownerHeight,normal:{x:0,y:1,z:0},walkable:false,kind:excluded?'landmark-object':'rock',transport:null,regionId:floor?.regionId??'fjord',surfaceId:owner.id,blockedReason:excluded?'protected-painted-landmark':'current-painting-coast-or-verge',pixel:ownerPixel};
  }
  const valid=records.filter(r=>r.sample.walkable).sort((a,b)=>Number(b.sample.transport==='walk')-Number(a.sample.transport==='walk'))[0];
  const regionalResult=r=>{const q=r.sample;return{...q,x,z,y:q.height,height:q.height,regionId:r.regionId,pieceId:r.pieceId,localPosition:{...r.local,y:q.height},transport:q.transport||(regions[r.regionId].isSailing?.(r.local)?'boat':'walk'),pixel:project({x,z,y:q.height})};};
  if(valid&&valid.sample.transport!=='boat')return regionalResult(valid);
  // Atlas paintings own dry land in the added gaps. The original source floor
  // and retained physical objects remain authoritative wherever they exist.
  const flat=project({x,z,y:0});
  for(const painting of paintedAtlas){
   if(painting.gateId&&!ignoreLocks&&!regions[painting.regionId].isGateOpen(painting.gateId))continue;
   const b=painting.bounds;if(flat.x<b.left||flat.x>b.right||flat.y<b.top-100||flat.y>b.bottom+100)continue;
   const corresponding=connections.find(c=>painting.id.includes(c.id));
   let nearest=null;for(const c of corresponding?[corresponding]:connections.filter(c=>c.kind!=='sea'))for(let i=1;i<c.worldPoints.length;i++){const a=c.worldPoints[i-1],b=c.worldPoints[i],v=closest({x,z},a,b);if(!nearest||v.distance<nearest.distance)nearest={...v,connection:c,height:a.y+(b.y-a.y)*v.t};}
   const fsGrade=painting.id.startsWith('clear-fjord-sandsea')?fjordSandseaGradeAtWorld(x,z):null;
   const height=fsGrade?.height??records[0]?.paintedGrade.height??nearest?.height??0,pixel=project({x,z,y:height});
   if(!insidePaintedPolygon(pixel.x,pixel.y,painting.atlasPolygon))continue;
   const channel=PAINTED_CHANNEL_OWNERS.find(o=>inside(pixel,o));if(channel&&!channel.floors.includes(painting.id))continue;
   if(records.some(r=>r.paintedExcluded||r.paintedSolid||r.sample.lockedLandmark))continue;
   const regionId=records[0]?.regionId??nearest?.connection[nearest.t<.5?'fromRegion':'toRegion']??painting.regionId;
   let clearance=polygonEdgeDistance(pixel.x,pixel.y,painting.atlasPolygon)/(PPU*1.5);for(const r of records){for(const s of nativeSolids[r.regionId]||[])clearance=Math.min(clearance,polygonEdgeDistance(r.native.x,r.native.y,s.polygon)*regions[r.regionId].geography.sourceScale/(PPU*1.5));for(const p of PAINTED_NO_ENTRY[r.regionId]||[])clearance=Math.min(clearance,polygonEdgeDistance(r.native.x,r.native.y,p)*regions[r.regionId].geography.sourceScale/(PPU*1.5));}
   return{x,z,y:height,height,normal:fsGrade?.normal??records[0]?.sample.normal??{x:0,y:1,z:0},walkable:true,kind:painting.kind||'path',transport:'walk',regionId,surfaceId:painting.id,pathId:painting.id,paintedFloor:true,paintedClearance:clearance,blockedReason:null,pixel};
  }
  if(valid?.sample.dock)return regionalResult(valid);
  const seaPixel=project({x,z,y:0}),seaPainting=paintedWater.find(p=>insidePaintedPolygon(seaPixel.x,seaPixel.y,p.atlasPolygon));
  if(seaPainting&&!records.some(r=>r.paintedExcluded||r.paintedSolid||r.sample.lockedLandmark))return{x,z,y:0,height:0,normal:{x:0,y:1,z:0},walkable:true,kind:'sea',transport:'boat',regionId:seaPainting.regionId,surfaceId:seaPainting.id,pathId:seaPainting.id,paintedSea:true,blockedReason:null,pixel:seaPixel};
  if(valid)return regionalResult(valid);
  const deniedChannel=records.find(r=>r.sample.blockedReason==='painted-bridge-water-opening');
  if(deniedChannel)return{...deniedChannel.sample,x,z,y:deniedChannel.sample.height,height:deniedChannel.sample.height,walkable:false,transport:null,regionId:deniedChannel.regionId,pixel:project({x,z,y:deniedChannel.sample.height})};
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
  return{...failure,x,z,y:failure?.height??0,height:failure?.height??0,walkable:false,kind:failure?.kind??'void',transport:null,regionId:records[0]?.regionId??null,blockedReason:failure?.blockedReason??'atlas-shore-or-edge',pixel:failure?project({x,z,y:failure.height??0}):pixel};
 }
 function hullFits(x,z,yaw,allowDockOverlap=false){
  const key=x.toFixed(5)+':'+z.toFixed(5)+':'+Math.atan2(Math.sin(yaw),Math.cos(yaw)).toFixed(5)+':'+Number(allowDockOverlap);if(hullCache.has(key)){counters.hullCacheHits++;return hullCache.get(key);}counters.hullChecks++;
  if(certifiedHullDisk(x,z)){if(hullCache.size>40000)hullCache.clear();hullCache.set(key,true);return true;}
  const nearDock=allowDockOverlap&&boardingAreas.some(d=>d.edges?d.edges.some(e=>closest({x,z},e.land,e.water).distance<d.worldWidth/2+.25):closest({x,z},d.land,d.water).distance<1.5);
  const c=Math.cos(yaw),s=Math.sin(yaw);let valid=true;
  for(const[localX,localZ]of HULL_PROBES){const q=rawAt(x+localX*c+localZ*s,z-localX*s+localZ*c,{radius:0,ignoreBoarding:!allowDockOverlap});if(!q.walkable||q.transport!=='boat'&&!(nearDock&&q.transport==='walk'&&q.height<=.8)){valid=false;break;}}
  if(hullCache.size>40000)hullCache.clear();hullCache.set(key,valid);return valid;
 }
 function hullOrientation(x,z,preferred,allowDockOverlap=false){
  if(Number.isFinite(preferred))return hullFits(x,z,preferred,allowDockOverlap)?preferred:null;
  const key=x.toFixed(5)+':'+z.toFixed(5)+':'+Number(allowDockOverlap);if(genericHullCache.has(key)){counters.hullCacheHits++;return genericHullCache.get(key);}
  let yaw=null;for(const a of [0,Math.PI/2,Math.PI,-Math.PI/2,Math.PI/4,3*Math.PI/4,-3*Math.PI/4,-Math.PI/4,Math.PI/8,3*Math.PI/8,5*Math.PI/8,7*Math.PI/8,-Math.PI/8,-3*Math.PI/8,-5*Math.PI/8,-7*Math.PI/8])if(hullFits(x,z,a,allowDockOverlap)){yaw=a;break;}
  if(genericHullCache.size>15000)genericHullCache.clear();genericHullCache.set(key,yaw);return yaw;
 }
 function sample(x,z,{radius=0,boatYaw,allowDockOverlap=false,...rest}={}){
  finite(x,'x');finite(z,'z');finite(radius,'radius');if(radius<0)throw new RangeError('Nonnegative radius required');counters.samples++;
  const q=rawAt(x,z,{radius,...rest});if(!q.walkable)return q;
  if(q.transport==='boat'){const heading=hullOrientation(x,z,boatYaw,allowDockOverlap);return{...q,walkable:heading!==null,blockedReason:heading===null?'oriented-boat-hull-clearance':null,hullYaw:heading,hullShape:'actual-rounded-hull',hullMaximumRadius:NORTHSEA_HULL_MAX_RADIUS};}
  // A footprint strictly contained by one explicit floor, and clear of every
  // retained object/exclusion, needs no twelve repeated regional queries.
  // The 1.5 projection bound above is conservative for the authored grades.
  if(q.transport==='walk'&&q.paintedClearance>=radius+1e-8)return q;
  // Original modules check their full sole/hull themselves. Connector/ocean
  // support additionally checks a real ring, including its seam junctions.
  if((q.paintedFloor||q.paintedSea||q.connectionId||q.surfaceId==='northern-open-ocean')&&radius>0){
   const effective=q.transport==='boat'?Math.max(radius,CONTINUOUS_BOAT_CLEARANCE):radius;
   for(let i=0;i<12;i++){const a=i*Math.PI/6,p=rawAt(x+Math.cos(a)*effective,z+Math.sin(a)*effective,{...rest,radius:0});if(!p.walkable||Math.abs(p.height-q.height)>.34||q.transport==='boat'&&p.transport!=='boat')return{...q,walkable:false,blockedReason:'atlas-sole-or-hull-clearance'};}
  }
  return q;
 }
 const isWalkable=(x,z,radius=.2,rest={})=>Number.isFinite(x)&&Number.isFinite(z)&&Number.isFinite(radius)&&radius>=0&&sample(x,z,{...rest,radius}).walkable;
 const heightAt=(x,z)=>Number.isFinite(x)&&Number.isFinite(z)?rawAt(x,z).height:null;
 function pixelToWorld(p,h){
  if(h!==undefined||Number.isFinite(p.height))return unproject(p,h??p.height);
  const flowerPixel=[(p.x-FRUITION_TRAIL_REVISION.frame[0])/FRUITION_TRAIL_REVISION.frame[2]*FRUITION_TRAIL_REVISION.native[0],(p.y-FRUITION_TRAIL_REVISION.frame[1])/FRUITION_TRAIL_REVISION.frame[3]*FRUITION_TRAIL_REVISION.native[1]];
  if([FRUITION_TRAIL_REVISION.soil,FRUITION_TRAIL_REVISION.ring,FRUITION_TRAIL_REVISION.flowers].some(p=>insidePaintedPolygon(flowerPixel[0],flowerPixel[1],p)))return unproject(p,fruitionHeightAtNativeY(fruitionSourceToWisdomNative(flowerPixel)[1]));
  const woodPixel=fruitionSourceToWisdomNative(flowerPixel);if(woodReferenceContains(...woodPixel))return unproject(p,wisdomWood.fixedHeight);
  if(insidePaintedPolygon(flowerPixel[0],flowerPixel[1],FRUITION_TRAIL_REVISION.inverseApproach))return localToWorld('wisdom',paintedLocalFoot('wisdom',{x:p.x-wisdomPiece.offset.x,y:p.y-wisdomPiece.offset.y}));
  let q=unproject(p,0);for(let i=0;i<24;i++){const height=rawAt(q.x,q.z).height;if(!Number.isFinite(height))break;const next=unproject(p,height);if(Math.hypot(next.x-q.x,next.z-q.z)<1e-8){q=next;break;}q=next;}return q;
 }
 function solveMotion(start,delta,{radius=.2,...rest}={}){
  for(const[k,v]of Object.entries({x:start?.x,z:start?.z,dx:delta?.x,dz:delta?.z,radius}))finite(v,k);if(radius<0)throw new RangeError('Nonnegative radius required');counters.motions++;
  let current={x:start.x,z:start.z},blocked=false,slid=false,reason=null,substeps=0,heldBoatYaw;
  let motionDelta={...delta};
  const distance=Math.hypot(delta.x,delta.z),proposedYaw=Number.isFinite(rest.boatYaw)?rest.boatYaw:distance>EPS?Math.atan2(delta.x,delta.z):rest.fromYaw;
  let activeYaw=Number.isFinite(rest.fromYaw)?rest.fromYaw:proposedYaw;
  const motionOptions=()=>({...rest,boatYaw:activeYaw});
  const finish=invalidStart=>({...sample(current.x,current.z,{radius,...motionOptions()}),blocked,slid,substeps,blockedReason:reason,proposedYaw,...(Number.isFinite(heldBoatYaw)?{heldBoatYaw}:{}),...(invalidStart?{invalidStart:true}:{})});
  if(!isWalkable(current.x,current.z,radius,motionOptions())){blocked=true;reason=sample(current.x,current.z,{radius,...motionOptions()}).blockedReason;return finish(true);}
  if(rawAt(current.x,current.z).transport==='boat'&&Number.isFinite(activeYaw)&&Number.isFinite(proposedYaw)){
   const turn=Math.atan2(Math.sin(proposedYaw-activeYaw),Math.cos(proposedYaw-activeYaw)),steps=Math.max(1,Math.ceil(Math.abs(turn)/(Math.PI/18)));
   let safeTurn=true;for(let i=1;i<=steps;i++)if(!hullFits(current.x,current.z,activeYaw+turn*i/steps)){safeTurn=false;break;}
   if(!safeTurn){
    const backwards=-(delta.x*Math.sin(activeYaw)+delta.z*Math.cos(activeYaw));
    if(distance>EPS&&backwards/distance>=.9){
     // Reversing out of a tight shore does not require first turning the
     // long hull through that shore. Keep the checked pose and test every
     // backward step with the SAME complete hull; normal steering resumes
     // once the requested turn has sufficient real water around it.
     heldBoatYaw=activeYaw;motionDelta={x:-Math.sin(activeYaw)*distance,z:-Math.cos(activeYaw)*distance};
    }else{blocked=true;reason='boat-turn-shore-clearance';return finish();}
   }
  }
  if(!Number.isFinite(heldBoatYaw))activeYaw=proposedYaw;
  const count=Math.max(1,Math.ceil(Math.hypot(motionDelta.x,motionDelta.z)/.055));if(count>50000)throw new RangeError('Motion exceeds finite atlas');const dx=motionDelta.x/count,dz=motionDelta.z/count;
  for(let i=0;i<count;i++){
   substeps++;const q=sample(current.x+dx,current.z+dz,{radius,...motionOptions()});
   if(q.walkable){current=q;continue;}blocked=true;reason=q.blockedReason;const before={...current};
   if(rawAt(current.x,current.z).transport==='boat')break;
   for(const axis of Math.abs(dx)>Math.abs(dz)?['x','z']:['z','x']){const p={x:current.x+(axis==='x'?dx:0),z:current.z+(axis==='z'?dz:0)};if(isWalkable(p.x,p.z,radius,motionOptions()))current=p;}
   if(Math.hypot(current.x-before.x,current.z-before.z)<EPS)break;slid=true;
  }return finish();
 }
 function nearestWalkable(p,{radius=.2,maxRadius=5,...rest}={}){if(isWalkable(p.x,p.z,radius,rest))return{...sample(p.x,p.z,{radius,...rest}),distance:0};for(let r=.08;r<=maxRadius;r+=.08)for(let i=0;i<48;i++){const a=i*Math.PI/24,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(isWalkable(x,z,radius,rest))return{...sample(x,z,{radius,...rest}),distance:r};}return null;}
 const landmarkRegion=new Map(Object.entries(regions).flatMap(([id,t])=>(t.geography.landmarks||[]).map(m=>[m.id,id])));
 const landmarkAccess=id=>{
  const regionId=landmarkRegion.get(id),original=regionId?mapAccess(regionId,regions[regionId].landmarkAccess(id)):null;if(!original)return null;
  const revised=paintedAtlas.find(p=>p.landmarkId===id);if(!revised)return original;
  const atlasPoint=p=>({x:revised.left+p[0]/revised.nativeWidth*revised.width,y:revised.top+p[1]/revised.nativeHeight*revised.height}),pixel=atlasPoint(revised.interaction),interaction=pixelToWorld(pixel),approach=revised.preserveApproach?original.approach:pixelToWorld(atlasPoint(revised.approach));
  return{...original,pixel,anchor:interaction,interaction,point:interaction,approach,accessible:original.unlocked&&isWalkable(interaction.x,interaction.z,.2),paintedAccessRevision:PAINTED_ROADS_VERSION};
 };
 const serviceAccess=id=>{for(const[regionId,t]of Object.entries(regions)){const a=t.serviceAccess?.(id);if(a)return mapAccess(regionId,a);}return null;};
 const legacyPositionTerrains=new Map();
 function wasLegacyCausewayFoot(saved){
  // Exact retired continuous connector, not a nearest-floor guess. This
  // central interval has no regional painting underneath: old3.6-wide floor
  // was its only support. Preserve its old constant-X160 registration here.
  if(candidates(saved.x,saved.z).length)return false;
  const points=[unproject({x:160,y:farPixel.y},far.y),unproject({x:160,y:westPixel.y},west.y),west],support=p=>{let best=null;for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],v=closest(p,a,b);if(!best||v.distance<best.distance)best={...v,height:a.y+(b.y-a.y)*v.t};}return best;},q=support(saved),p=project({x:saved.x,z:saved.z,y:q.height});
  if(p.y<2400||q.distance+.2>1.8+EPS)return false;
  for(let i=0;i<12;i++){const angle=i*Math.PI/6,tip={x:saved.x+Math.cos(angle)*.2,z:saved.z+Math.sin(angle)*.2},v=support(tip);if(v.distance>1.8+EPS||Math.abs(v.height-q.height)>.34)return false;}
  return true;
 }
 function recoverPaintedPosition(saved,{maxRadius=6}={}){
  if(!Number.isFinite(saved?.x)||!Number.isFinite(saved?.z)||!Number.isFinite(maxRadius)||maxRadius<=0||maxRadius>6||isWalkable(saved.x,saved.z,.2,{boatYaw:saved.yaw}))return null;
  const originalRecords=candidates(saved.x,saved.z);let prior=null;
  for(const record of originalRecords){if(!legacyPositionTerrains.has(record.regionId))legacyPositionTerrains.set(record.regionId,factories[record.regionId](record.regionId==='peninsula'?{...options,unifiedEffortBridge:true}:options));const original=legacyPositionTerrains.get(record.regionId);if(original.isWalkable(record.local.x,record.local.z,.2)){prior={regionId:record.regionId,transport:original.isSailing?.(record.local)?'boat':'walk'};break;}}
  if(!prior&&wasLegacyCausewayFoot(saved))prior={regionId:project({x:saved.x,z:saved.z,y:0}).y<3950?'fjord':'peninsula',transport:'walk',connectorId:'retired-fjord-peninsula-width'};
  if(!prior)return null;
  for(let distance=.1;distance<=maxRadius+1e-8;distance+=.1){let best=null;for(let i=0;i<64;i++){const angle=i*Math.PI/32,x=saved.x+Math.cos(angle)*distance,z=saved.z+Math.sin(angle)*distance,q=sample(x,z,{radius:.2,boatYaw:saved.yaw});if(!q.walkable||q.transport!==prior.transport)continue;const sameRegion=q.regionId===prior.regionId;if(!best||sameRegion&&!best.sameRegion)best={...q,sameRegion};}if(best)return{...best,recoveredFrom:'revised-painted-road-or-hull-clearance',recoveryDistance:distance,originalRegion:prior.regionId,originalTransport:prior.transport,...(Number.isFinite(saved.yaw)?{yaw:saved.yaw}:Number.isFinite(best.hullYaw)?{yaw:best.hullYaw}:{})};}
  return null;
 }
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
 for(const r of paintedAtlas.filter(p=>p.landmarkId)){const center=r.interaction,guide=r.guide||[[Math.min(...r.polygon.map(p=>p[0]))-45,center[1]+8],center,[Math.max(...r.polygon.map(p=>p[0]))+45,center[1]+8]],points=guide.map(([x,y])=>pixelToWorld({x:r.left+x/r.nativeWidth*r.width,y:r.top+y/r.nativeHeight*r.height}));routes.push({id:r.id,kind:r.guide?'painted-road':'bridge',regionId:r.regionId,transit:!r.gateId,gateId:r.gateId,points});}
 {const r=paintedAtlas.find(p=>p.id==='clear-peninsula-open-west-road'),points=[[580,255],[620,280],[615,320],[585,390],[615,450],[730,490],[1200,520],[1677,540]].map(([x,y])=>pixelToWorld({x:r.left+x/r.nativeWidth*r.width,y:r.top+y/r.nativeHeight*r.height}));routes.push({id:'peninsula-current-open-head-road',kind:'painted-road',regionId:'peninsula',transit:true,points});}
 const navigationSignature=()=>JSON.stringify(Object.fromEntries(Object.entries(regions).flatMap(([regionId,t])=>(t.gates||[]).map(g=>{let open=false;try{open=Boolean(g.open?.());}catch{}return[regionId+':'+g.id,open];}))));
 const entry=localToWorld('wisdom',regions.wisdom.entry);
 const dockPolygon=(a,b,width)=>{const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)||1,nx=-dz/len*width/2,nz=dx/len*width/2;return[[a.x+nx,a.z+nz],[b.x+nx,b.z+nz],[b.x-nx,b.z-nz],[a.x-nx,a.z-nz]];};
 const boardingAreas=[
  ...regions.fjord.sailingDocks.map(d=>{const safeDry=p=>{const original=localToWorld('fjord',p);return d.id==='harbor'?pixelToWorld({x:original.x*PPU,y:2000+72/1720*2600}):original;},land=safeDry(d.land),water=localToWorld('fjord',d.water),edges=d.edges.map(e=>({land:safeDry(e.land),water:localToWorld('fjord',e.water)}));return{id:d.id,regionId:'fjord',label:d.label,kind:'automatic-boarding',land,water,point:land,worldWidth:d.radius*2,triggerRadius:4,worldPolygon:dockPolygon(land,water,d.radius*2),edges};}),
  ...regions.northsea.geography.docks.map(d=>{const land=localToWorld('northsea',regions.northsea.pixelToWorld(d.land,d.land.height)),water=localToWorld('northsea',regions.northsea.pixelToWorld(d.point,0));return{id:'northsea-'+d.id,regionId:'northsea',label:({faith:'信島碼頭',mindfulness:'念島碼頭',energy:'精進島碼頭',concentration:'定島碼頭',wisdom:'慧島碼頭',snow:'北境碼頭'})[d.id],kind:'automatic-boarding',land,water,point:land,worldWidth:2.15,triggerRadius:4,worldPolygon:dockPolygon(land,water,2.15)};}),
 ];
 // A complete 4.4-world disk contained by one known water polygon and clear
 // of every dry-floor bounding box certifies ALL actual hull headings. This
 // is a positive geometric proof, not a coarser collision sampling rule.
 const waterCertificates=[...paintedWater.map(p=>p.atlasPolygon.map(([x,y])=>{const q=unproject({x,y},0);return[q.x,q.z];})),regions.fjord.sailingWaterPolygon.map(([x,z])=>{const q=localToWorld('fjord',{x,z,y:0});return[q.x,q.z];})];
 const dangerBoxes=[];
 for(const id of['fjord','northsea']){const g=regions[id].geography,p=g.projection;for(const source of[...(g.landMasses||[]),...(g.surfaces||[]),...(PAINTED_NATIVE_ROADS[id]||[]).map(f=>({polygon:f.polygon.map(([x,y])=>[x*g.sourceScale,y*g.sourceScale])}))]){
  const points=source.polygon.flatMap(([x,y,h])=>[Number.isFinite(h)?h:0,Number.isFinite(h)?h:2].map(height=>localToWorld(id,regions[id].pixelToWorld({x,y},height)))).filter(Boolean);if(points.length)dangerBoxes.push({left:Math.min(...points.map(p=>p.x)),right:Math.max(...points.map(p=>p.x)),top:Math.min(...points.map(p=>p.z)),bottom:Math.max(...points.map(p=>p.z))});
 }}
 const northWaterBounds={left:628.75/PPU,right:CONTINUOUS_LAYOUT.northseaBounds.right/PPU,top:350/(PPU*SIN),bottom:1475/(PPU*SIN)};
 function certifiedHullDisk(x,z){
  const r=NORTHSEA_HULL_MAX_RADIUS,b=northWaterBounds,north=x>b.left+r&&x<b.right-r&&z>b.top+r&&z<b.bottom-r;
  if(PAINTED_ATLAS_SURFACE_OWNERS.some(o=>x>o.left/PPU-r&&x<o.right/PPU+r&&z>o.top/(PPU*SIN)-r-2&&z<o.bottom/(PPU*SIN)+r+2))return false;
  if(!north&&!waterCertificates.some(p=>insidePaintedPolygon(x,z,p)&&polygonEdgeDistance(x,z,p)>r))return false;
  return !dangerBoxes.some(b=>Math.hypot(Math.max(b.left-x,0,x-b.right),Math.max(b.top-z,0,z-b.bottom))<=r);
 }
 const nativeWater=(regionId,x,y)=>localToWorld(regionId,regions[regionId].pixelToWorld({x:x*regions[regionId].geography.sourceScale,y:y*regions[regionId].geography.sourceScale},0));
 const transportLinks=[];
 for(const dock of boardingAreas){
  const water=dock.regionId==='fjord'?(dock.id==='faith-ferry'?nativeWater('fjord',820,490):unproject({x:730/914*1100,y:2000+180/1720*2600},0)):{...dock.water,z:dock.water.z+5};
  const outYaw=dock.id==='faith-ferry'?-Math.PI/2:0;
  dock.safeWater={...water,y:0,mode:'boat',yaw:outYaw};dock.safeLand={...dock.land,mode:'walk'};
  dock.transferAssistance=true;dock.directionalIntentRequired=true;
  const northDock=dock.regionId==='northsea'?regions.northsea.geography.docks.find(d=>'northsea-'+d.id===dock.id):null;
  const approach=dock.regionId==='fjord'?(dock.id==='faith-ferry'?nativeWater('fjord',835,450):nativeWater('fjord',850,335)):localToWorld('northsea',regions.northsea.pixelToWorld({x:northDock.point.x,y:(dock.id==='northsea-snow'?360:1050)*regions.northsea.geography.sourceScale},0)),bayTurn=dock.id==='harbor'?[[780,160],[820,147],[950,145],[1050,145]].map(([x,y])=>unproject({x:x/914*1100,y:2000+y/1720*2600},0)):[];
  routes.push({id:dock.id+'-safe-water-approach',regionId:dock.regionId,kind:'sea',transit:true,points:[dock.safeWater,...bayTurn,approach]});
  const edges=dock.edges||[{land:dock.land,water:dock.water}];
  for(let i=0;i<edges.length;i++){
   const edge=edges[i],land={...edge.land,y:heightAt(edge.land.x,edge.land.z),mode:'walk'},dx=edge.water.x-edge.land.x,dz=edge.water.z-edge.land.z,length=Math.hypot(dx,dz)||1,normal={x:dx/length,z:dz/length};
   const common={dockId:dock.id,regionId:dock.regionId,edgeIndex:i,triggerRadius:dock.regionId==='fjord'?1.6:1.2,waterTriggerWidth:dock.regionId==='fjord'?3.6:2.3,normal,kind:'port-transfer'};
   transportLinks.push({...common,id:dock.id+':'+i+':out',from:land,to:dock.safeWater,modeFrom:'walk',modeTo:'boat',yaw:outYaw,reason:'automatic-port-boarding'});
   transportLinks.push({...common,id:dock.id+':'+i+':in',from:dock.safeWater,to:land,modeFrom:'boat',modeTo:'walk',yaw:Math.atan2(land.x-water.x,land.z-water.z),reason:'automatic-port-landing'});
  }
 }
 function validTransportLink(link){return isWalkable(link.modeFrom==='walk'?link.from.x:link.to.x,link.modeFrom==='walk'?link.from.z:link.to.z,.2)&&sample(link.modeFrom==='boat'?link.from.x:link.to.x,link.modeFrom==='boat'?link.from.z:link.to.z,{radius:.2,boatYaw:link.modeFrom==='boat'?link.from.yaw:link.to.yaw,allowDockOverlap:false}).transport==='boat'&&hullFits(link.modeFrom==='boat'?link.from.x:link.to.x,link.modeFrom==='boat'?link.from.z:link.to.z,link.modeFrom==='boat'?link.from.yaw:link.to.yaw,false);}
 function transportTransition(from,target,{mode,transitionId}={}){
  if(![from?.x,from?.z,target?.x,target?.z].every(Number.isFinite))return null;
  const currentMode=mode||rawAt(from.x,from.z).transport,dx=target.x-from.x,dz=target.z-from.z,length=Math.hypot(dx,dz);if(length<EPS)return null;
  const matches=transportLinks.filter(link=>(!transitionId||link.id===transitionId)&&link.modeFrom===currentMode).sort((a,b)=>Math.hypot(from.x-a.from.x,from.z-a.from.z)-Math.hypot(from.x-b.from.x,from.z-b.from.z));
  for(const link of matches){
   if(currentMode==='walk'){
    const distance=Math.hypot(from.x-link.from.x,from.z-link.from.z);if(distance>link.triggerRadius)continue;
    // Merely strolling alongside a quay never causes a mode change.
    if(!transitionId&&(dx*link.normal.x+dz*link.normal.z)/length<.3)continue;
   }else{
    const fan=closest(from,link.from,link.to),maxDistance=Math.hypot(link.from.x-link.to.x,link.from.z-link.to.z)+.75;
    if(fan.distance>link.waterTriggerWidth||Math.hypot(from.x-link.to.x,from.z-link.to.z)>maxDistance)continue;
    const lx=link.to.x-from.x,lz=link.to.z-from.z,den=Math.hypot(lx,lz);if(!transitionId&&den>EPS&&(dx*lx+dz*lz)/(length*den)<.45)continue;
   }
   if(!validTransportLink(link))continue;
   return{...link,from:{...from,mode:currentMode},to:{...link.to,mode:link.modeTo,yaw:link.yaw},directionalIntent:true};
  }return null;
 }
 function locate(p){const q=sample(p.x,p.z,{radius:0});const local=q.localPosition||worldToLocal(q.regionId,p);return{regionId:q.regionId,localPosition:local,pieceId:q.pieceId??null,connectionId:q.connectionId??null,transport:q.transport};}
 function inspect(){return{version:CONTINUOUS_LAYOUT.version,paintedRoadVersion:PAINTED_ROADS_VERSION,nativeModules:7,pieces:CONTINUOUS_PIECES.length,logicalSize:[CONTINUOUS_SCENE.width,CONTINUOUS_SCENE.height],sharedCoordinates:true,projection:CONTINUOUS_SCENE.projection,footRadius:.2,speed:CONTINUOUS_TRAVEL_SPEED,seaSpeed:CONTINUOUS_SEA_SPEED,boatClearance:CONTINUOUS_BOAT_CLEARANCE,paintedNativeFloors:Object.fromEntries(Object.entries(PAINTED_NATIVE_ROADS).map(([id,p])=>[id,p.length])),paintedAtlasFloors:paintedAtlas.map(r=>r.id),connections:connections.map(c=>({id:c.id,kind:c.kind,fromRegion:c.fromRegion,toRegion:c.toRegion,width:c.width,points:c.points,...(c.landingProfile?{landingProfile:c.landingProfile}:{})})),routes:routes.length,regionModules:Object.fromEntries(Object.entries(regions).map(([id,t])=>[id,t.inspect()])),counters:{...counters}};}
 return{entry,routes,paths:routes,connections,boardingAreas,sailingDocks:boardingAreas,transportLinks,transportTransition,validTransportLink,navigationSignature,recoverPaintedPosition,recoverRetiredBridgePosition,sourceToAtlas,localToWorld,worldToLocal,locate,regionTerrain:id=>regions[id],sample,heightAt,normalAt:(x,z)=>rawAt(x,z).normal??{x:0,y:1,z:0},pixelToWorld,unprojectGround:pixelToWorld,nativeToWorld:(id,p)=>localToWorld(id,paintedLocalFoot(id,{x:p.x*regions[id].geography.sourceScale,y:p.y*regions[id].geography.sourceScale})),worldToPixel:project,project,landmarkAccess,serviceAccess,portalAccess:id=>serviceAccess(id),isWalkable,nearestWalkable,solveMotion,isSailing:p=>rawAt(p.x,p.z).transport==='boat',speedAt:p=>rawAt(p.x,p.z).transport==='boat'?CONTINUOUS_SEA_SPEED:CONTINUOUS_TRAVEL_SPEED,isGateOpen:id=>regions[landmarkRegion.get(id)]?.isGateOpen?.(id)??true,inspect,geography:{...CONTINUOUS_SCENE,version:CONTINUOUS_LAYOUT.version,speed:CONTINUOUS_TRAVEL_SPEED,landmarks:[...landmarkRegion.keys()].map(id=>({id})),portals:[],services:[],seaSpeed:CONTINUOUS_SEA_SPEED,notes:{support:'Original protected architectural floors plus explicit full-width current painted roads; ocean support always uses the boat.'}}};
}
export const createTerrain=createContinuousTerrain;
