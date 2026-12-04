// Active-world display data. Book IDs, reading eligibility and physical access
// remain owned by the existing canonical landmarks and live terrain.
import {NORTHSEA_PEAK_COLUMNS,NORTHSEA_ISLAND_LAYOUT} from '../northsea/layout.js?v=northern-sea-row-2';
import {sourceToAtlas} from './layout.js?v=continuous-world-1';

const freeze=value=>{
 if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.freeze(value);for(const child of Object.values(value))freeze(child);}
 return value;
};
export const ACTIVE_LANDMARK_OVERRIDES=freeze({
 awakening_overview:{label:'念覺支峰',manualHidden:true,overviewHidden:true},
 path_bridge_effort_ethics:{manualHidden:true,overviewHidden:true},
});
const peakNames={
 'mindfulness-awakening':'念覺支峰',
 'effort-awakening':'精進覺支峰',
 'concentration-awakening-group':'喜・息・定・捨覺支山群',
 'discrimination-awakening':'擇法覺支峰',
};
// The four visible entrances share the original Seven Factors reading gate.
// Their bounded coastal reading areas create no new dry walking surfaces.
export const NORTHSEA_DISPLAY_PEAKS=freeze(NORTHSEA_PEAK_COLUMNS.map(peak=>({
 ...peak,label:peakNames[peak.id]??peak.label,bookId:'seven-factors',regionId:'northsea',
 accessLandmarkId:'awakening_overview',sourceLandmarkId:'awakening_overview',
 displayPixel:sourceToAtlas('northsea',{x:peak.x*1.25,y:230*1.25}),
 interactionNative:{x:peak.x,y:370},
 readingArea:{left:peak.x-330,right:peak.x+330,top:170,bottom:410,boatTop:285,walkBottom:310},
 alwaysLabel:true,alwaysNamed:true,enterOnLabelNear:true,displayOnly:true,northernReadingKind:'peak',
})));
const islandIds={faith:'faith-root-power',mindfulness:'mindfulness-root-power',energy:'effort-root-power',concentration:'concentration-root-power',wisdom:'wisdom-root-power'};
export const NORTHSEA_ISLAND_READING_AREAS=freeze(NORTHSEA_ISLAND_LAYOUT.map(component=>({
 id:islandIds[component.id],componentId:component.id,bookId:'five-roots-powers',
 polygon:component.sourcePolygon.map(([x,y])=>[x+component.offset.x,y+component.offset.y]),
})));
const northernById=new Map([...NORTHSEA_DISPLAY_PEAKS,...NORTHSEA_ISLAND_READING_AREAS].map(mark=>[mark.id,mark]));
function inPolygon(point,polygon){
 let inside=false;
 for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
  const a=polygon[j],b=polygon[i];
  if((a[1]>point.y)!==(b[1]>point.y)&&point.x<(b[0]-a[0])*(point.y-a[1])/(b[1]-a[1])+a[0])inside=!inside;
 }
 return inside;
}
function northseaReadingContains(terrain,mark,position){
 if(!Number.isFinite(position?.x)||!Number.isFinite(position?.z))return false;
 const sample=terrain.sample(position.x,position.z,{radius:.2});
 if(!sample.walkable||sample.regionId!=='northsea')return false;
 const local=sample.localPosition??terrain.worldToLocal('northsea',{...position,y:sample.height??0});
 if(!local)return false;
 const region=terrain.regionTerrain('northsea'),pixel=region.project(local),native={x:pixel.x/region.geography.sourceScale,y:pixel.y/region.geography.sourceScale};
 if(mark.polygon)return sample.transport==='walk'&&inPolygon(native,mark.polygon);
 const area=mark.readingArea;
 return native.x>=area.left&&native.x<=area.right&&native.y>=area.top&&native.y<=area.bottom&&
  (sample.transport==='boat'?native.y>=area.boatTop:sample.transport==='walk'&&native.y<=area.walkBottom);
}

export const FOUR_PLAZA_ART_FRAME=freeze({
 left:5320,top:3800,width:1200,height:1400,nativeWidth:1073,nativeHeight:1466,
 source:'peninsula-ethics-four-plaza-v1.png',
});
const frame=FOUR_PLAZA_ART_FRAME;
const plazaPixel=([x,y])=>({x:frame.left+x/frame.nativeWidth*frame.width,y:frame.top+y/frame.nativeHeight*frame.height});
// These are label anchors at the four low garden beds in the complete new
// plaza painting, not four extra foot destinations inside planted objects.
export const FOUR_PLAZA_DISPLAY_LANDMARKS=freeze([
 ['path_plaza_right_effort','正精進','north-west',[409,692]],
 ['path_plaza_right_speech','正語','north-east',[616,692]],
 ['path_plaza_right_action','正業','south-west',[412,809]],
 ['path_plaza_right_livelihood','正命','south-east',[615,805]],
].map(([id,label,quadrant,nativePoint])=>({
 id,label,bookId:'eightfold-path',regionId:'peninsula',quadrant,
 accessLandmarkId:'path_bridge_effort_ethics',sourceLandmarkId:'path_bridge_effort_ethics',
 displayPixel:plazaPixel(nativePoint),overviewDisplayOffset:{x:quadrant.endsWith('west')?-110:110,y:quadrant.startsWith('north')?-100:100},nativePoint,alwaysLabel:true,displayOnly:true,
})));
const plazaById=new Map(FOUR_PLAZA_DISPLAY_LANDMARKS.map(mark=>[mark.id,mark]));

export function createContinuousDisplayLandmarks(originals){
 if(!Array.isArray(originals))throw new TypeError('Display landmarks require the original landmark list.');
 const result=originals.map(mark=>({...mark,...ACTIVE_LANDMARK_OVERRIDES[mark.id],...(northernById.has(mark.id)?{alwaysLabel:true,alwaysNamed:true,enterOnLabelNear:true,northernReadingKind:'island'}:{})}));
 for(const mark of [...FOUR_PLAZA_DISPLAY_LANDMARKS,...NORTHSEA_DISPLAY_PEAKS]){
  if(result.some(record=>record.id===mark.id))throw new Error('Duplicate display landmark '+mark.id);
  result.push({...mark});
 }
 return Object.freeze(result.map(record=>Object.freeze(record)));
}

export function getContinuousDisplayAccess(terrain,id){
 if(typeof terrain?.landmarkAccess!=='function')throw new TypeError('Display access requires the live landmark terrain.');
 const northern=northernById.get(id),mark=plazaById.get(id),sourceId=mark?.sourceLandmarkId??northern?.sourceLandmarkId??id,access=terrain.landmarkAccess(sourceId);
 if(!access)return access;
 if(northern){
  const interaction=northern.interactionNative?terrain.pixelToWorld(sourceToAtlas('northsea',{x:northern.interactionNative.x*1.25,y:northern.interactionNative.y*1.25}),0):access.interaction;
  return{...access,...(northern.label?{label:northern.label}:{}),displayLandmarkId:id,sourceLandmarkId:sourceId,
   ...(northern.displayPixel?{displayPixel:{...northern.displayPixel}}:{}),
   interaction,point:interaction,approach:interaction,alwaysLabel:true,
   accessible:access.unlocked&&terrain.isWalkable(interaction.x,interaction.z,.2),
   containsPosition:position=>northseaReadingContains(terrain,northern,position),
  };
 }
 // Only the label location is visual. Interaction/approach/gates stay exactly
 // at the original safe central plaza access returned by the physical terrain.
 const override=ACTIVE_LANDMARK_OVERRIDES[id];
 if(!mark&&!override)return access;
 return{...access,...(override?.label?{label:override.label}:{}),...(mark?{
  displayLandmarkId:id,sourceLandmarkId:mark.sourceLandmarkId,label:mark.label,
  displayPixel:{...mark.displayPixel},alwaysLabel:true,
 }:{} )};
}

export function withContinuousDisplayAccess(terrain){
 return{...terrain,landmarkAccess:id=>getContinuousDisplayAccess(terrain,id)};
}

export const BOARDING_BOAT_ICON_SVG='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13h18l-3 6H6zM7 13V8h10v5M12 8V4M3 21c2-2 4 2 6 0s4 2 6 0 4 2 6 0"/></svg>';
const dockLabels={faith:'信島碼頭',mindfulness:'念島碼頭',energy:'精進島碼頭',concentration:'定島碼頭',wisdom:'慧島碼頭',snow:'北境雪峰碼頭'};
const validPoint=p=>Number.isFinite(p?.x)&&Number.isFinite(p?.z);
const polygonPoint=p=>Array.isArray(p)?{x:p[0],z:p[1]}:p;
function segmentDistance(point,a,b){
 const dx=b.x-a.x,dz=b.z-a.z,length=dx*dx+dz*dz,t=length?Math.max(0,Math.min(1,((point.x-a.x)*dx+(point.z-a.z)*dz)/length)):0;
 return Math.hypot(point.x-a.x-dx*t,point.z-a.z-dz*t);
}
function areaDistance(point,dock){
 if(!validPoint(point))return Infinity;
 const polygon=(dock.worldPolygon??[]).map(polygonPoint).filter(validPoint);
 if(polygon.length>=3){
  let inside=false,nearest=Infinity;
  for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
   const a=polygon[j],b=polygon[i];nearest=Math.min(nearest,segmentDistance(point,a,b));
   if((a.z>point.z)!==(b.z>point.z)&&point.x<(b.x-a.x)*(point.z-a.z)/(b.z-a.z)+a.x)inside=!inside;
  }
  return inside?0:nearest;
 }
 const radius=Number.isFinite(dock.triggerRadius)?dock.triggerRadius:Number.isFinite(dock.worldWidth)?dock.worldWidth/2:0;
 return Math.max(0,segmentDistance(point,dock.land,dock.water)-radius);
}
function safeWaterDistance(point,dock,links){
 if(!validPoint(point))return Infinity;
 if(!validPoint(dock.safeWater))return areaDistance(point,dock);
 const inbound=links.filter(link=>link.dockId===dock.id&&link.modeFrom==='boat'&&validPoint(link.from)&&validPoint(link.to));
 const widths=[dock.waterTriggerWidth,...inbound.map(link=>link.waterTriggerWidth)].filter(Number.isFinite);
 const radius=widths.length?Math.max(0,...widths):Number.isFinite(dock.triggerRadius)?Math.max(0,dock.triggerRadius):0;
 // The safe full-hull water anchor can be well outside the former wet-dock
 // rectangle. Its actual transfer fan, rather than that obsolete rectangle,
 // determines whether a sailing player is close enough to see the hint.
 let nearest=Math.max(0,Math.hypot(point.x-dock.safeWater.x,point.z-dock.safeWater.z)-radius);
 for(const link of inbound){const width=Number.isFinite(link.waterTriggerWidth)?Math.max(0,link.waterTriggerWidth):radius;nearest=Math.min(nearest,Math.max(0,segmentDistance(point,link.from,link.to)-width));}
 return nearest;
}

export function getContinuousBoardingMarkers(terrain,{position=null,transport=null,overview=false,nearDistance=6}={}){
 const docks=terrain?.boardingAreas??terrain?.sailingDocks??[];
 if(!Array.isArray(docks))throw new TypeError('Boarding marker areas must be an array.');
 if(!Number.isFinite(nearDistance)||nearDistance<0)throw new RangeError('Boarding marker proximity must be nonnegative.');
 const sailing=transport==='boat'||transport===null&&validPoint(position)&&terrain.isSailing?.(position)===true;
 const links=Array.isArray(terrain?.transportLinks)?terrain.transportLinks:[];
 return docks.filter(dock=>validPoint(dock.land)&&validPoint(dock.water)).map(dock=>{
  const land=validPoint(dock.safeLand)?dock.safeLand:dock.land,water=validPoint(dock.safeWater)?dock.safeWater:dock.water;
  const near=(sailing?safeWaterDistance(position,dock,links):areaDistance(position,dock))<=nearDistance,label=!overview&&sailing?'靠岸下船':'登船出海',point=!overview&&sailing?water:land;
  const place=dock.label??dockLabels[dock.id]??'碼頭';
  return{
   id:'boarding:'+String(dock.regionId??'world')+':'+dock.id,kind:'boarding-marker',dockId:dock.id,regionId:dock.regionId??null,
   label,place,ariaLabel:place+'，'+label,icon:'boat',iconSVG:BOARDING_BOAT_ICON_SVG,
   point:{...point},targetPoint:{...(!overview&&sailing?land:water)},
   visible:overview||!sailing||near,near,sailing:Boolean(sailing),interactive:false,
   worldWidth:dock.worldWidth??null,triggerRadius:dock.triggerRadius??null,
  };
 });
}
