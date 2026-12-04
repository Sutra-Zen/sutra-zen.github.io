import {startRegionScene} from '../region-scene.js?v=single-painted-world-1';
import {REGIONAL_LANDMARKS} from '../regions.js?v=single-painted-world-1';
import {CONTINUOUS_SCENE as C,REGION_IDS,sourceToAtlas} from './layout.js?v=continuous-world-1';
import {createContinuousTerrain} from './terrain.js?v=single-painted-world-1';
import {createContinuousNavigation} from './navigation.js?v=single-painted-world-1';
import {createNorthseaTraveller} from '../northsea/traveller.js?v=single-painted-world-1';
import {mountContinuousArtwork} from './artwork.js?v=single-painted-world-1';
import {migrateNorthseaPosition} from '../northsea/position-migration.js?v=northern-sea-row-2';
import {getArrivalRegionYaw} from '../arrival-facing.js?v=region-continuity-1';
import {NORTHSEA_CHART} from '../northsea/layout.js?v=northern-sea-row-2';
import {renderSprite} from '../../play/city/modules/scene.js?v=joy-walk-game-1';
import {storyStore} from '../../play/story/store.js?v=joy-walk-game-1';
import {sandseaHeightAtNativeY} from '../sandsea/geography.js?v=half-mirrors-1';
import {NORTHSEA_BOAT_FOOTPRINT} from '../northsea/boat-model.js?v=single-painted-world-1';
import {createContinuousDisplayLandmarks,withContinuousDisplayAccess} from './display-landmarks.js?v=single-painted-world-1';
const DISPLAY_LANDMARKS=createContinuousDisplayLandmarks(REGIONAL_LANDMARKS);
const POSITION_KEY='sutrazen.play.continuous-position.v1';
const read=key=>{try{return JSON.parse(localStorage.getItem(key)||'null');}catch{return null;}};
function arrival({terrain,search,progress}){
 const params=new URLSearchParams(search),region=REGION_IDS.includes(params.get('region'))?params.get('region'):'wisdom',saved=read(POSITION_KEY);
 if(saved?.version===1&&Number.isFinite(saved.x)&&Number.isFinite(saved.z)&&terrain.isWalkable(saved.x,saved.z,C.footRadius,{boatYaw:saved.yaw})&&params.get('jump')!=='1'&&!params.has('entry'))return null;
 if(saved?.version===1&&Number.isFinite(saved.x)&&Number.isFinite(saved.z)&&params.get('jump')!=='1'&&!params.has('entry')){
  const recovered=terrain.recoverRetiredBridgePosition?.(saved)||terrain.recoverPaintedPosition?.(saved);
  if(recovered)return{point:recovered,...(Number.isFinite(saved.yaw)?{yaw:saved.yaw}:{})};
 }
 const local=terrain.regionTerrain(region);let raw=read('sutrazen.play.'+region+'-position.v1'),point,yaw;
 if(params.has('entry')){const access=local.portalAccess?.(params.get('entry'));point=access?.arrival;if(point)yaw=getArrivalRegionYaw(access,point);}
 if(!point&&raw?.version===1){
  if(region==='northsea'&&raw.layoutVersion!==NORTHSEA_CHART.version)raw=migrateNorthseaPosition(raw,{terrain:local});
  if(raw&&Number.isFinite(raw.x)&&Number.isFinite(raw.z)&&local.isWalkable(raw.x,raw.z,C.footRadius)){point={x:raw.x,z:raw.z,y:local.heightAt(raw.x,raw.z)};yaw=raw.yaw;}
 }
 point=point||local.entry;const worldPoint=terrain.localToWorld(region,point);
 return worldPoint&&terrain.isWalkable(worldPoint.x,worldPoint.z,C.footRadius)?{point:worldPoint,...(Number.isFinite(yaw)?{yaw}:{}),autoNext:params.get('auto')==='next'}:null;
}
const companions=[['sloth','hindrance_sloth',758,520,72,70.5],['restlessness','hindrance_restlessness',930,546,65,63.6]].map(([id,key,x,y,width,height])=>({
 id,markup:renderSprite(key),foot:sourceToAtlas('sandsea',{x:x*1.25,y:y*1.25}),baseHeight:sandseaHeightAtNativeY(y),width:width*1.25,height:height*1.25,
 visible:progress=>progress.currentBookId==='mindfulness'&&!storyStore.hasSeen('mindfulness.enter.01'),
}));
startRegionScene({
 title:'繪本山海',version:C.version,apiName:'SutraZenContinuous',stateAttribute:'continuousState',
 positionKey:POSITION_KEY,consumeArrivalParams:['jump'],scene:C,landmarks:DISPLAY_LANDMARKS.map(m=>m.id==='faculties_overview'?{...m,manualHidden:true}:m),decorations:companions,
 selectEntry:(progress,preferred)=>REGIONAL_LANDMARKS.find(m=>m.id===preferred)?.id||REGIONAL_LANDMARKS.find(m=>m.id===progress.currentLandmarkId)?.id||'truth_wheel_ruin',
 createTerrain:options=>withContinuousDisplayAccess(createContinuousTerrain(options)),createNavigation:createContinuousNavigation,createTraveller:createNorthseaTraveller,
 movementSpeed:({terrain,position})=>terrain.speedAt(position),
 actorFootprint:({terrain,position})=>terrain.isSailing(position)?NORTHSEA_BOAT_FOOTPRINT:{halfWidth:1.1,above:2.5,below:.2},
 skipInitialArtwork:true,
 prepareArtwork:ctx=>mountContinuousArtwork(ctx),
 worldURL:new URL('./?v=single-painted-world-1',import.meta.url).href,
 questPrompt:'沿寬路前進，也可自動前往下一關。',explorePrompt:'循著大道探索山海；碼頭可自動上下船。',
 portals:({terrain})=>{const access=terrain.serviceAccess('city');return access?[{id:'city',kind:'service',label:'小貓的心靈城池',point:access.point,available:true,href:new URL('/play/city/?v=single-painted-world-1',import.meta.url).href,copy:'走進小貓的心靈城池，看看旅途帶來的變化。'}]:[];},
 resolveArrival:arrival,
 resolveAutoDestination:({progress})=>{const target=REGIONAL_LANDMARKS.find(m=>m.id===progress.currentLandmarkId)||REGIONAL_LANDMARKS.find(m=>m.accessLandmarkId===progress.currentLandmarkId);return target?{type:'landmark',id:target.id}:null;},
});
