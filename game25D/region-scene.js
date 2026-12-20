import {preparedEarthSource} from './earth-roads/paint.js?v=title-north-books-1';
import {EARTH_ROAD_ASSETS,retainRoadForeground} from './earth-roads/material.js?v=title-north-books-1';
import * as THREE from 'three';
import {initializeGameShell} from '../play/game-shell.js?v=game-four-languages-20261212-1';
import {setMapMode} from '../play/map-mode.js?v=title-north-books-1';
import {journeyFor,MAINLINE_URL,store} from '../game3D/journey.js?v=singleton-store-20261220-2';
import {createJoystick} from '../game3D/joystick.js?v=joy-walk-world-1';
import {createPaintedProjection,createPaintedTraveller} from './painted-traveller.js?v=title-north-books-1';
import {TRAIN_SCENE_IDS} from '../play/opening/data.js?v=joy-walk-game-1';
import {storyStore} from '../play/story/store.js?v=joy-walk-game-1';
import {getLiveWorldProgress} from './world/progression.js?v=singleton-store-20261220-2';
import {createWisdomNavigation} from './wisdom/navigation.js?v=wisdom-traversal-2';
import {createWaterShimmer} from './water-shimmer.js?v=continuous-world-1';
import {createAmbientDrift} from './ambient-drift.js?v=peninsula-journey-1';
import {createRegionFerry} from './ferry-ride.js?v=peninsula-journey-1';
import {getArrivalRegionYaw,getSavedRegionYaw} from './arrival-facing.js?v=region-continuity-1';
import {createRegionControlLayout} from './region-controls-layout.js?v=peninsula-journey-1';
import {getCoveredRegionView} from './region-camera.js?v=faith-fjord-1';
import {isOnRegionExitApron,getRegionExitLabelPlacement} from './region-wayfinding.js?v=edge-wayfinding-1';

// Shared region controller. Config callbacks own regional routing; original
// journey, mandatory presentation and storage policies retain their URL identity.
export function startRegionScene(config){
const C=config.scene,WISDOM_LANDMARKS=config.landmarks,WORLD_URL=config.worldURL;
if(!C||!WISDOM_LANDMARKS?.length||!config.createTerrain)throw new TypeError('Region scene, landmarks and terrain are required.');
const $=s=>document.querySelector(s),stage=$('#wisdom-stage'),world=$('#wisdom-world'),actor=$('#wisdom-actor'),loading=$('#wisdom-loading'),overview=$('#wisdom-map');
const POSITION_KEY=config.positionKey,POSITION_LAYOUT=typeof config.positionLayout==='string'?config.positionLayout:null,params=new URLSearchParams(location.search);
const progressSignature=state=>JSON.stringify({collection:store.get(),story:storyStore.get?.()??null,currentBookId:state.currentBookId,requiredEvent:state.requiredEvent??null});
const accessCache=new Map(),exitRoadSurfaces=new Map();
let uiBoxes=[],exitLabelBounds=null,lastUIAt=-Infinity,autoWalk=null,autoPlanning=false,autoToken=0,autoRequest=null,portals=[],afterOverviewClose=null,lastModalOpen=false;
let regionArtURL=config.artURL;
let ferry=null,ferryAfterDestination=null,ferrySignature=null,autoRoute=null,artwork=null;
let progress=getLiveWorldProgress(),ready=false,disposed=false,navigating=false,shell=null,traveller=null,waterEffects=null,ambientEffects=null,frame=0,lastTime=0,totalDistance=0,moving=false,blocked=false,fitView=false,toastUntil=0;
let observedProgressSignature=progressSignature(progress);
let selected=config.selectEntry(progress,params.get('landmark'))||WISDOM_LANDMARKS[0].id,mapSelected=selected,view={x:0,y:0,width:innerWidth,height:innerHeight,scale:1};
const accessIdFor=id=>{const m=WISDOM_LANDMARKS.find(m=>m.id===id);return m?.accessLandmarkId||m?.alias||id;};
const terrain=config.createTerrain({isRegionOpen:id=>progress.canEnter(accessIdFor(id)),isGateOpen:id=>progress.canEnter(accessIdFor(id))}),projection=createPaintedProjection(C.projection),position={...terrain.entry},keys=new Set(),labels=new Map(),occluders=[];
const navigation=(config.createNavigation||createWisdomNavigation)(terrain),decorations=[];
const context=extra=>({terrain,progress,landmarks:WISDOM_LANDMARKS,portals,position:{...position},search:location.search,...extra});
const movementSpeed=()=>{const speed=config.movementSpeed?.(context());return Number.isFinite(speed)&&speed>0?speed:C.speed;};
const boatMotionOptions=(dx,dz,dt)=>{const fromYaw=traveller?.getYaw?.();if(!Number.isFinite(fromYaw)||Math.hypot(dx,dz)<1e-8)return{};const heading=Math.atan2(dx,dz);return{fromYaw,boatYaw:traveller.getProposedYaw?.(heading,dt)??heading};};
const entity=id=>WISDOM_LANDMARKS.find(m=>m.id===id)||portals.find(p=>p.id===id);
const isPortal=id=>portals.some(p=>p.id===id);
const isRegionalExit=id=>portals.some(p=>p.id===id&&(!p.kind||p.kind==='voyage')&&p.available!==false&&Boolean(p.href));
const finitePoint=p=>Number.isFinite(p?.x)&&Number.isFinite(p?.z)&&Number.isFinite(p?.y??p?.height);
const entities=()=>[...WISDOM_LANDMARKS,...portals];
const displayLabel=m=>(m.kind==='service'||m.kind==='ferry')?m.label:isPortal(m.id)?(m.available===false?'通往'+m.label+'（道路預留）':'前往'+m.label):m.label;
const revealedLabel=(m,access)=>access.revealed||m.alwaysNamed===true?displayLabel(m):'尚未揭曉';
function updatePortals(){portals=(typeof config.portals==='function'?config.portals(context()):config.portals||[]).map(p=>({...p}));}
function regionAccess(id){
 if(!accessCache.has(id)){
  const portal=portals.find(p=>p.id===id);
  accessCache.set(id,portal?((portal.kind==='ferry'?terrain.ferryAccess?.(id):portal.kind==='service'?terrain.serviceAccess?.(id):null)||terrain.portalAccess?.(id)||{interaction:portal.point,unlocked:portal.available!==false}):terrain.landmarkAccess(id));
 }
 return accessCache.get(id);
}
function physicalPoint(id){const a=regionAccess(id);return a?.interaction||a?.approach||a?.point||(Number.isFinite(a?.x)?a:null)||(isPortal(id)?entity(id)?.point:null);}
function logicalAccess(id){
 const portal=portals.find(p=>p.id===id);
 if(portal)return {revealed:true,canEnter:portal.available!==false&&(portal.kind==='ferry'?Boolean(config.ferryEnabled&&terrain.ferryAccess?.(id)?.available):Boolean(portal.href))&&finitePoint(physicalPoint(id))&&regionAccess(id)?.unlocked!==false,status:portal.available===false?'locked':'available'};
 return progress.accessFor(accessIdFor(id));
}
const lockedReason=id=>isPortal(id)?(entity(id).copy||'這段道路仍在準備中。'):progress.lockedReason(accessIdFor(id));
updatePortals();
const labelSafeArea=document.createElement('i');labelSafeArea.dataset.regionLabelBounds='';labelSafeArea.setAttribute('aria-hidden','true');
Object.assign(labelSafeArea.style,{position:'absolute',inset:'max(8px, env(safe-area-inset-top)) max(8px, env(safe-area-inset-right)) max(8px, env(safe-area-inset-bottom)) max(8px, env(safe-area-inset-left))',visibility:'hidden',pointerEvents:'none'});stage.append(labelSafeArea);
world.style.width=C.width+'px';world.style.height=C.height+'px';world.style.setProperty('--scene-width',C.width+'px');world.style.setProperty('--scene-height',C.height+'px');
setMapMode('25d');
if(config.artURL){const url=new URL(config.artURL,location.href).href;$('#wisdom-art').src=url;$('#wisdom-map-image img').src=url;document.documentElement.style.setProperty('--region-art','url('+JSON.stringify(url)+')');}
$('#wisdom-map-image').style.aspectRatio=(C.artworkWidth||C.width)+' / '+(C.artworkHeight||C.height);
const modalOpen=()=>Boolean(document.querySelector('dialog[open]'));
const joystick=createJoystick({host:$('#wisdom-stick'),enabled:()=>ready&&!disposed&&!navigating&&!ferry?.active&&!document.hidden&&!modalOpen(),onStart:()=>{cancelAuto();fitView=false;stage.focus({preventScroll:true});},label:'拖曳圓盤行走，拖得越遠走得越快。也可使用方向鍵或 W A S D。'});
function stop(){keys.clear();joystick.stop();moving=false;cancelAuto();}
function savePosition(){if(!ready||navigating)return;try{const safe=ferry?.active?ferry.boardingCheckpoint:position;if(!safe)return;const yaw=traveller?.inspect().yaw;localStorage.setItem(POSITION_KEY,JSON.stringify({version:1,x:safe.x,z:safe.z,selected,...(POSITION_LAYOUT?{layoutVersion:POSITION_LAYOUT}:{}),...(Number.isFinite(yaw)?{yaw}:{} )}));}catch{}}
function handoff(href){savePosition();navigating=true;ready=false;stop();stage.inert=true;if(overview.open)overview.close();overview.inert=true;shell?.setVisible(false);window.SutraZenGameMusic?.prepareNavigation?.();location.replace(href);}
function delegateRequired(){const saved=store.get();if(!saved.completed.length&&!Number.isInteger(saved.positions?.['four-truths'])&&!TRAIN_SCENE_IDS.every(id=>storyStore.hasSeen(id))){handoff('/play/journey/?v=title-north-books-1'+(TRAIN_SCENE_IDS.some(id=>storyStore.hasSeen(id))?'#opening':''));return true;}if(progress.requiredEvent){handoff(MAINLINE_URL);return true;}return false;}
function refresh(){if(disposed||navigating)return;stop();progress=getLiveWorldProgress();observedProgressSignature=progressSignature(progress);accessCache.clear();if(delegateRequired())return;updatePortals();if(!isPortal(selected)&&!logicalAccess(selected).canEnter)selected=config.selectEntry(progress)||WISDOM_LANDMARKS[0].id;if(ready&&!ferry?.active&&!terrain.isWalkable(position.x,position.z,C.footRadius,{boatYaw:traveller?.getYaw?.()})){Object.assign(position,terrain.entry);traveller.reset(position);}if(ready){updatePlace();updateDecorations();updateView();updateAutoButton();}if(overview.open)renderOverview();}
for(const name of ['sutrazen:collection-progress','sutrazen:journey-state'])window.addEventListener(name,refresh);
window.addEventListener('pageshow',event=>{
 if(disposed||navigating)return;
 const next=getLiveWorldProgress(),signature=progressSignature(next);
 if(event.persisted||signature!==observedProgressSignature){refresh();return;}
 // A same-state initial pageshow may follow cached image decoding. It is not
 // manual takeover, but mandatory presentation still wins before continuation.
 progress=next;accessCache.clear();updatePortals();if(delegateRequired())return;
 if(ready){updatePlace();updateDecorations();updateAutoButton();}if(overview.open)renderOverview();
});
const keyMap={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down'};
const inputTarget=node=>node?.closest?.('input,textarea,select,button,a,[contenteditable="true"]');
window.addEventListener('keydown',e=>{if(!keyMap[e.code]||!ready||disposed||navigating||ferry?.active||modalOpen()||inputTarget(e.target)||e.ctrlKey||e.altKey||e.metaKey)return;e.preventDefault();cancelAuto();fitView=false;keys.add(e.code);});window.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('blur',()=>{stop();savePosition();});document.addEventListener('visibilitychange',()=>{stop();savePosition();lastTime=0;});window.addEventListener('pagehide',()=>{savePosition();waterEffects?.setPaused(true);ambientEffects?.setPaused(true);});document.addEventListener('focusin',e=>{if(inputTarget(e.target)&&e.target.id!=='wisdom-auto')stop();});stage.addEventListener('pointerdown',e=>{if(!e.target.closest('button,a,.sz-joystick'))stage.focus({preventScroll:true});});
function input(){const down=new Set([...keys].map(k=>keyMap[k])),stick=joystick.getVector();let x=Number(down.has('right'))-Number(down.has('left'))+stick.x,z=Number(down.has('down'))-Number(down.has('up'))-stick.y;const length=Math.hypot(x,z);if(length>1){x/=length;z/=length;}return{x,z,magnitude:Math.min(length,1)};}
function defaultScale(){return stage.clientWidth<650?1.35:Math.max(.9,Math.min(1.3,stage.clientHeight/C.height*1.25));}
function actorFootprint(){const f=ferry?.footprint;if(ferry?.active)return{halfWidth:Math.max(3,f?.halfWidth||0),above:Math.max(4,f?.height||0),below:Math.max(.25,f?.bottom||0)};const custom=config.actorFootprint?.(context());return custom&&['halfWidth','above','below'].every(k=>Number.isFinite(custom[k])&&custom[k]>=0)?custom:{halfWidth:1.1,above:2.5,below:.2};}
function actorScreenRect(){const p=projection.project(position),x=view.x+p.x*view.scale,y=view.y+p.y*view.scale,s=C.projection.pixelsPerWorldUnit*view.scale,f=actorFootprint();return{left:x-f.halfWidth*s,right:x+f.halfWidth*s,top:y-f.above*s,bottom:y+f.below*s};}
const controlLayout=createRegionControlLayout({stage,getActorRect:actorScreenRect});
function updateView(){
 const width=stage.clientWidth,height=stage.clientHeight;
 if(width<=0||height<=0)return;
 view.width=width;view.height=height;
 // Exploration always covers the viewport; the complete painting stays in
 // the existing overview dialog rather than exposing blurred outside strips.
 const box=stage.getBoundingClientRect();
 const obstacles=[...document.querySelectorAll('#wisdom-stick,.wisdom-tools,.game-hud__settings,#wisdom-enter')].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return{left:r.left-box.left,right:r.right-box.left,top:r.top-box.top,bottom:r.bottom-box.top};});
 const next=getCoveredRegionView({width:view.width,height:view.height,sceneWidth:C.width,sceneHeight:C.height,scale:view.scale,foot:projection.project(position),pixelsPerWorldUnit:C.projection.pixelsPerWorldUnit,obstacles,footprint:actorFootprint()});
 Object.assign(view,{x:next.x,y:next.y,scale:next.scale});
 world.style.setProperty('--label-scale',String(1/view.scale));
 world.style.transform='translate('+view.x+'px,'+view.y+'px) scale('+view.scale+')';
 traveller?.setDisplayScale(view.scale);controlLayout.update();placeLabels();
}
function placeActor(){const p=ferry?.active?projection.project(position):traveller.getProjectedFoot();actor.style.transform='translate('+p.x+'px,'+p.y+'px)';const actorDepth=position.z*projection.cos+position.y*projection.sin;for(const o of occluders){const foot=terrain.pixelToWorld(o.foot,o.height??0),depth=foot.z*projection.cos+foot.y*projection.sin;const front=actorDepth<depth;o.element.hidden=!front;o.element.dataset.depth=front?'front':'back';}for(const d of decorations)d.element.style.zIndex=actorDepth<d.depth?'4':'1';artwork?.update?.(context({view:{...view},actorRect:actorScreenRect(),labelBounds:exitLabelBounds,labelObstacles:uiBoxes,modal:modalOpen(),now:performance.now()}));}
function labelPoint(id){const a=regionAccess(id),display=entity(id)?.displayPixel||a?.displayPixel,custom=entity(id)?.kind==='service'&&finitePoint(a?.labelPoint),p=display||projection.project(custom?a.labelPoint:pointFor(id));return {...p,y:p.y-(custom?12:isPortal(id)?110/Math.max(view.scale,.1):12)};}
function placeLabels(){
 if(!labels.size||stage.clientWidth<=0||stage.clientHeight<=0)return;
 const now=performance.now();if(now-lastUIAt>250){const origin=stage.getBoundingClientRect(),local=r=>({left:r.left-origin.left,right:r.right-origin.left,top:r.top-origin.top,bottom:r.bottom-origin.top});uiBoxes=[...document.querySelectorAll('.wisdom-task,.wisdom-tools,#wisdom-enter,.game-side-left,.game-side-right .game-hud,#wisdom-stick,#wisdom-auto,.game-hud__settings')].filter(n=>n.getClientRects().length).map(n=>local(n.getBoundingClientRect()));const safe=labelSafeArea.getBoundingClientRect();exitLabelBounds=safe.width>0&&safe.height>0?local(safe):null;lastUIAt=now;}
 for(const m of entities()){
  const label=labels.get(m.id);if(!label)continue;
  const p=labelPoint(m.id),x=view.x+p.x*view.scale,y=view.y+p.y*view.scale,width=Math.max(44,label.textContent.length*13+26),r={left:x-width/2,right:x+width/2,top:y-44,bottom:y};
  label.style.left=p.x+'px';label.style.top=p.y+'px';
  const regional=isRegionalExit(m.id),alwaysLabel=m.alwaysLabel===true||m.kind==='service'&&regionAccess(m.id)?.alwaysLabel===true,outsideProximity=alwaysLabel?false:isPortal(m.id)?distanceTo(m.id)>5.5&&!(regional&&onExitApron(m.id)):distanceTo(m.id)<2.8;
  if(alwaysLabel&&(x<0||x>view.width||y<0||y>view.height)){label.hidden=true;continue;}
  if((regional||alwaysLabel)&&!outsideProximity&&exitLabelBounds){
   label.hidden=false;const measured=label.getBoundingClientRect(),placement=getRegionExitLabelPlacement({anchor:{x,y},width:measured.width,height:measured.height,bounds:exitLabelBounds,obstacles:uiBoxes,avoid:actorScreenRect()});
   label.dataset.exitPlacement=placement?'visible':'limited';label.hidden=!placement;
   if(placement){label.style.left=((placement.left+placement.width/2-view.x)/view.scale)+'px';label.style.top=((placement.bottom-view.y)/view.scale)+'px';}
   continue;
  }
  if(regional)label.dataset.exitPlacement='distant';
  label.hidden=outsideProximity||r.left<8||r.right>view.width-8||r.top<8||r.bottom>view.height-8||uiBoxes.some(a=>r.left<a.right+6&&r.right>a.left-6&&r.top<a.bottom+6&&r.bottom>a.top-6);
 }
}
function pointFor(id){
 const a=regionAccess(id),p=a?.interaction||a?.approach||a?.point||(Number.isFinite(a?.x)?a:null)||entity(id)?.point||terrain.entry;
 return {...p,y:Number.isFinite(p.y)?p.y:Number.isFinite(p.height)?p.height:terrain.heightAt(p.x,p.z)??terrain.entry.y};
}
function distanceTo(id){const p=pointFor(id);return Math.hypot(position.x-p.x,position.z-p.z);}
function onExitApron(id){
 if(!isRegionalExit(id))return false;const access=regionAccess(id);
 if(!exitRoadSurfaces.has(id)&&finitePoint(access?.point))exitRoadSurfaces.set(id,terrain.sample(access.point.x,access.point.z,{radius:C.footRadius}));
 return isOnRegionExitApron({position,access,exitSurface:exitRoadSurfaces.get(id),samplePosition:()=>terrain.sample(position.x,position.z,{radius:C.footRadius})});
}
function nearPoint(id){const a=regionAccess(id),m=entity(id);if((m?.kind==='service'||m?.enterOnLabelNear===true)&&typeof a?.containsPosition==='function')return Boolean(a.containsPosition(position));return (distanceTo(id)<2.0||onExitApron(id))&&Math.abs(position.y-pointFor(id).y)<.8;}
function isNear(id){const a=regionAccess(id);if(isPortal(id))return Boolean(finitePoint(physicalPoint(id))&&logicalAccess(id).canEnter&&nearPoint(id));return Boolean(a&&a.unlocked===true&&logicalAccess(id).canEnter&&nearPoint(id));}
function select(id){if(!entity(id))return;selected=id;updatePlace();updateDecorations();}
function updatePlace(){
 let nearest=null;for(const m of entities())if(!m.manualHidden&&(isPortal(m.id)?nearPoint(m.id):isNear(m.id))&&(!nearest||distanceTo(m.id)<distanceTo(nearest)))nearest=m.id;
 if(nearest&&!autoWalk&&!autoPlanning&&!ferry?.active)selected=nearest;
 const m=entity(selected),access=logicalAccess(selected),near=isNear(selected),quest=WISDOM_LANDMARKS.find(m=>m.id===progress.currentLandmarkId)||WISDOM_LANDMARKS.find(m=>accessIdFor(m.id)===progress.currentLandmarkId);
 $('#quest-title').textContent=quest?quest.label:config.title;
 $('#quest-copy').textContent=quest?'下一站：'+quest.label+'。'+(config.questPrompt||'循著小徑前進。'):progress.currentBookId?'下一站在其他區域，可按下方按鍵接續旅程。':(config.explorePrompt||'沿著小徑，繼續探索與複習。');
 const enter=$('#wisdom-enter'),available=near&&access.canEnter&&!autoWalk&&!autoPlanning&&!ferry?.active&&!modalOpen()&&!navigating&&!disposed;
 const visibilityChanged=enter.hidden===available;if(visibilityChanged)lastUIAt=-Infinity;
 enter.hidden=!available;enter.disabled=!available;
 enter.textContent=available?(m.kind==='ferry'?m.actionLabel:isPortal(selected)?displayLabel(m):journeyFor(m.bookId).label):'';
 if(available){const actionLabel=isPortal(selected)?enter.textContent:enter.textContent+'：'+m.label;enter.setAttribute('aria-label',actionLabel);enter.setAttribute('title',actionLabel);}
 if(visibilityChanged)updateView();
}
function updateDecorations(){for(const m of entities()){const p=labelPoint(m.id),a=logicalAccess(m.id),b=labels.get(m.id);if(!b)continue;b.style.left=p.x+'px';b.style.top=p.y+'px';b.className='wisdom-label'+(isPortal(m.id)?' wayfinding':'')+(m.kind==='service'?' service':'')+(a.canEnter?'':' locked')+(accessIdFor(m.id)===progress.currentLandmarkId?' current':'');b.textContent=revealedLabel(m,a);}for(const d of decorations)d.element.hidden=typeof d.visible==='function'?!d.visible(progress):false;placeLabels();}
function toast(message){$('#wisdom-status').textContent=message;$('#wisdom-status').hidden=false;toastUntil=performance.now()+3000;}
function startFerry(id,afterDestination=null){
 if(!ferry||ferry.active||!ready||disposed||navigating||modalOpen())return false;
 progress=getLiveWorldProgress();accessCache.clear();updatePortals();if(delegateRequired()||!logicalAccess(id).canEnter||!isNear(id))return false;
 stop();savePosition();
 if(!ferry.start(id,position)){toast('請先走近渡口，再搭船前往對岸。');return false;}
 Object.assign(position,ferry.getState().position);
 ferryAfterDestination=afterDestination?{...afterDestination}:null;ferrySignature=progressSignature(progress);
 actor.style.visibility='hidden';selected=id;updatePlace();updateAutoButton();updateView();
 toast('正在搭船，抵達碼頭後就能繼續行走。');return true;
}
function finishFerry(sailing,now){
 const next=ferryAfterDestination,signature=ferrySignature;ferryAfterDestination=null;ferrySignature=null;
 Object.assign(position,sailing.arrival);actor.style.visibility='';
 const from=sailing.waterPosition||sailing.arrival,dx=position.x-from.x,dz=position.z-from.z;
 const yaw=Math.hypot(dx,dz)>1e-8?Math.atan2(dx,dz):traveller.inspect().yaw;
 traveller.update({position,yaw,teleport:true,dt:0,now,displayScale:view.scale});
 progress=getLiveWorldProgress();accessCache.clear();updatePortals();if(delegateRequired())return;
 updatePlace();updateDecorations();updateAutoButton();updateView();savePosition();
 toast(sailing.toBank==='far'?'已抵達三十七道品海陸港。':'已回到四不壞淨港。');
 if(next&&signature===progressSignature(progress)&&!modalOpen()&&!document.hidden)beginAuto(next);
}
async function destinationForNext(signal){
 if(config.resolveAutoDestination){const destination=await config.resolveAutoDestination(context({signal}));return entity(destination?.id)?.kind==='service'?{type:'world',href:WORLD_URL}:destination;}
 const target=WISDOM_LANDMARKS.find(m=>m.id===progress.currentLandmarkId)||WISDOM_LANDMARKS.find(m=>accessIdFor(m.id)===progress.currentLandmarkId);
 return target?{type:'landmark',id:target.id}:{type:'world',href:WORLD_URL};
}
function updateAutoButton(){
 const button=$('#wisdom-auto');if(!button)return;
 button.disabled=!ready||navigating||disposed||Boolean(ferry?.active)||(!progress.currentBookId&&!autoWalk&&!autoPlanning);
 button.setAttribute('aria-pressed',String(Boolean(autoWalk||autoPlanning)));
 button.textContent=ferry?.active?'渡船航行中…':autoPlanning?'正在找路…':autoWalk?'停止自動行走':!progress.currentBookId?'旅程已完成':'自動前往下一關';
}
function cancelAuto(){autoRequest?.abort();autoRequest=null;const active=autoWalk||autoPlanning;autoWalk=null;autoPlanning=false;autoToken++;if(active){updateAutoButton();if(ready&&!navigating&&!disposed)updatePlace();}}
function finishAuto(destination){
 cancelAuto();progress=getLiveWorldProgress();accessCache.clear();updatePortals();if(delegateRequired())return;
 const id=destination.id;selected=id;updatePlace();updateDecorations();updateAutoButton();savePosition();
 const m=entity(id);
 if(destination.type==='ferry'||m?.kind==='ferry'){startFerry(id,destination.afterDestination);return;}
 if(destination.type==='portal'){
  if(logicalAccess(id).canEnter&&isNear(id)&&destination.href){if(m.kind==='service')config.onRegionVisit?.(progress);handoff(destination.href);return;}
  toast(logicalAccess(id).canEnter?'已到道路口，可按下方按鍵換區。':lockedReason(id));return;
 }
 toast('已抵達'+m.label+'，可按下方按鍵閱讀。');
}
function beginAuto(destination){
 if(!destination||!ready||disposed||navigating||ferry?.active||modalOpen())return;
 if(destination.type==='world'){handoff(destination.href||WORLD_URL);return;}
 progress=getLiveWorldProgress();accessCache.clear();updatePortals();if(delegateRequired())return;
 destination=config.resolveLocalDestination?.(destination,context())||destination;
 const id=destination.id;if(!entity(id)||!logicalAccess(id).canEnter)return;
 stop();if(isNear(id)){finishAuto(destination);return;}
 const token=++autoToken;autoPlanning=true;select(id);updateAutoButton();stage.focus({preventScroll:true});
 requestAnimationFrame(()=>setTimeout(()=>{
  if(token!==autoToken||!ready||disposed||navigating)return;
  try{const plan=navigation.plan(position,pointFor(id));if(token!==autoToken)return;autoPlanning=false;
   if(!plan?.waypoints?.length){cancelAuto();updateAutoButton();toast('暫時找不到通路，請拖曳圓盤接手。');return;}
   autoWalk={target:id,destination:{...destination},waypoints:plan.waypoints,index:0,distance:plan.distance,stuck:0};updateAutoButton();toast('正在前往'+entity(id).label+'；拖曳圓盤可接手。');
  }catch(error){console.error(error);cancelAuto();updateAutoButton();toast('暫時找不到通路，請拖曳圓盤接手。');}
 },0));
}
async function startAutoNext(){
 if(!ready||disposed||navigating||ferry?.active||modalOpen())return;
 if(autoWalk||autoPlanning){stop();toast('已停止自動行走。');stage.focus({preventScroll:true});return;}
 progress=getLiveWorldProgress();accessCache.clear();updatePortals();if(delegateRequired()||!progress.currentBookId)return;
 const signature=progressSignature(progress),token=++autoToken;
 autoRequest=new AbortController();autoPlanning=true;updateAutoButton();
 try{
  const destination=await destinationForNext(autoRequest.signal);
  if(token!==autoToken||!ready||disposed||navigating||document.hidden||modalOpen())return;
  progress=getLiveWorldProgress();if(signature!==progressSignature(progress)){cancelAuto();refresh();return;}
  if(delegateRequired())return;
  autoPlanning=false;autoRoute=destination?.routeEstimate??null;
  if(destination)beginAuto(destination);else{updateAutoButton();toast('暫時找不到通路，請拖曳圓盤接手。');}
 }catch(error){if(token!==autoToken||disposed||navigating)return;console.error(error);cancelAuto();toast('暫時找不到通路，請拖曳圓盤接手。');}
}
$('#wisdom-auto').addEventListener('click',startAutoNext);
async function enterSelected(id=selected){
 if(!ready||disposed||navigating||modalOpen())return;progress=getLiveWorldProgress();accessCache.clear();updatePortals();
 if(delegateRequired()||!entity(id)||!isNear(id)||!logicalAccess(id).canEnter)return;
 selected=id;stop();savePosition();const m=entity(id);
 if(m.kind==='ferry'){
  if(config.chooseFerryDestination){
   const signature=progressSignature(progress);let choice;
   try{choice=await config.chooseFerryDestination(context({ferryId:m.id}));}catch(error){console.error(error);toast('船班暫時無法選擇，請再試一次。');return;}
   if(!choice||!ready||disposed||navigating||document.hidden||modalOpen())return;
   progress=getLiveWorldProgress();accessCache.clear();updatePortals();
   if(signature!==progressSignature(progress)){refresh();return;}
   if(delegateRequired()||!isNear(m.id)||!logicalAccess(m.id).canEnter)return;
   if(choice.type==='portal'){
    const destination=portals.find(p=>p.id===choice.id);
    if(destination?.href&&logicalAccess(destination.id).canEnter&&isNear(destination.id))handoff(destination.href);
    return;
   }
   if(choice.type!=='ferry'||choice.id!==m.id)return;
  }
  startFerry(m.id);return;
 }
 if(isPortal(id)){if(m.kind==='service')config.onRegionVisit?.(progress);handoff(m.href);return;}
 window.SutraZenGameMusic?.prepareNavigation?.();location.assign(journeyFor(m.bookId).href);
}
$('#wisdom-enter').addEventListener('click',()=>enterSelected());
function openOverview(){if(!ready||disposed||navigating)return;afterOverviewClose=null;stop();mapSelected=selected;renderOverview();overview.showModal();overview.scrollTop=0;updatePlace();}
function renderOverview(){
 if(entity(mapSelected)?.overviewHidden){const alias=WISDOM_LANDMARKS.find(m=>!m.overviewHidden&&m.sourceLandmarkId===mapSelected);if(alias)mapSelected=alias.id;}
 const marks=$('#map-marks'),choices=$('#map-destination');marks.replaceChildren();choices.replaceChildren();
 for(const m of entities().filter(m=>!m.overviewHidden)){const anchor=m.displayPixel||projection.project(pointFor(m.id)),p={x:anchor.x+(m.overviewDisplayOffset?.x||0),y:anchor.y+(m.overviewDisplayOffset?.y||0)},a=logicalAccess(m.id),b=document.createElement('button');b.type='button';b.className='map-mark';b.dataset.destination=m.id;b.textContent=revealedLabel(m,a);b.style.left=p.x/C.width*100+'%';b.style.top=p.y/C.height*100+'%';b.addEventListener('click',()=>{mapSelected=m.id;mapDetail();});marks.append(b);const opt=document.createElement('option');opt.value=m.id;opt.textContent=revealedLabel(m,a)+(a.canEnter?'':'（尚未開放）');choices.append(opt);}
 const p=projection.project(position);$('#map-you').style.left=p.x/C.width*100+'%';$('#map-you').style.top=p.y/C.height*100+'%';mapDetail();
}
function mapDetail(){const m=entity(mapSelected),a=logicalAccess(mapSelected);$('#map-destination').value=mapSelected;$('#map-place').textContent=a.revealed||m.alwaysNamed===true?displayLabel(m):'尚未揭曉的旅程';$('#map-copy').textContent=a.canEnter?(isPortal(mapSelected)?((m.kind==='service'||m.kind==='ferry')?(m.copy||'沿路走到入口。'):'沿路走到出口，再前往另一區。'):'標示位置後，沿著小徑走近這一站。'):lockedReason(mapSelected);$('#map-track').textContent=isPortal(mapSelected)?'沿路前往':'標示位置';$('#map-track').disabled=!a.canEnter||Boolean(ferry?.active);}
$('#map-destination').addEventListener('change',e=>{mapSelected=e.target.value;mapDetail();});$('#map-close').addEventListener('click',()=>overview.close());
$('#map-track').addEventListener('click',()=>{if(ferry?.active||!logicalAccess(mapSelected).canEnter)return;const id=mapSelected;select(id);if(isPortal(id)){const destination={type:entity(id).kind==='ferry'?'ferry':'portal',id,href:entity(id).href};afterOverviewClose=()=>beginAuto(destination);}overview.close();if(!isPortal(id))toast('已標示：'+entity(selected).label);});
overview.addEventListener('close',()=>{stop();updatePlace();stage.focus({preventScroll:true});const follow=afterOverviewClose;afterOverviewClose=null;const token=autoToken;if(follow)requestAnimationFrame(()=>{if(token===autoToken&&ready&&!disposed&&!navigating)follow();});});
$('#wisdom-overview')?.addEventListener('click',openOverview);$('#wisdom-locate')?.addEventListener('click',()=>{stop();fitView=false;view.scale=defaultScale();updateView();stage.focus({preventScroll:true});});for(const b of document.querySelectorAll('[data-zoom]'))b.addEventListener('click',()=>{stop();fitView=false;view.scale=THREE.MathUtils.clamp(view.scale*(b.dataset.zoom==='in'?1.18:1/1.18),Math.min(view.width/C.width,view.height/C.height),1.7);updateView();stage.focus({preventScroll:true});});
const worldLink=$('#wisdom-world-link');if(worldLink)worldLink.href=WORLD_URL;for(const a of document.querySelectorAll('a[href*="view=world"]'))a.addEventListener('click',()=>{stop();savePosition();window.SutraZenGameMusic?.prepareNavigation?.();});
const stageSize=()=>({width:stage.clientWidth,height:stage.clientHeight});
const viewportSize=()=>({width:window.visualViewport?.width??innerWidth,height:window.visualViewport?.height??innerHeight,scale:window.visualViewport?.scale??1});
const sizeChanged=(a,b)=>Object.keys(a).some(key=>a[key]!==b[key]);
let lastStageSize=stageSize(),lastViewportSize=viewportSize();
new ResizeObserver(()=>{const size=stageSize(),changed=sizeChanged(size,lastStageSize);lastStageSize=size;if(changed){stop();lastUIAt=-Infinity;}if(ready)updateView();}).observe(stage);
window.visualViewport?.addEventListener('resize',()=>{const size=viewportSize(),changed=sizeChanged(size,lastViewportSize);lastViewportSize=size;if(changed){stop();lastUIAt=-Infinity;}if(ready)updateView();});
async function start(){
 if(delegateRequired())return;shell=initializeGameShell({active:'map',mapMode:'25d',onMap:openOverview});
 const settingsButton=$('.game-hud__settings');if(settingsButton){settingsButton.setAttribute('aria-label','設定');settingsButton.setAttribute('title','設定');}
 const art=$('#wisdom-art');if(!config.skipInitialArtwork){await art.decode();const assetSize=EARTH_ROAD_ASSETS[config.regionId]||config.assetNativeSize||{width:C.artworkWidth||C.width,height:C.artworkHeight||C.height};if(art.naturalWidth!==assetSize.width||art.naturalHeight!==assetSize.height)throw Error(config.title+'圖像尺寸不符。');}
 if(config.regionId){const paint=await preparedEarthSource(document,config.regionId);regionArtURL=paint.url;art.src=paint.url;await art.decode();$('#wisdom-map-image>img').src=paint.url;}
 if(config.prepareArtwork)artwork=await config.prepareArtwork(context({worldHost:world,overviewHost:$('#wisdom-map-image'),sourceImage:art}));
 if(disposed||navigating)return;progress=getLiveWorldProgress();accessCache.clear();updatePortals();if(delegateRequired())return;
 if(config.regionId){waterEffects=createWaterShimmer({host:world,scene:C,region:config.regionId});ambientEffects=createAmbientDrift({host:stage,region:config.regionId});}
 if(config.ferryEnabled){ferry=createRegionFerry({host:world,scene:C,terrain,boatURL:config.boatURL,appearance:config.ferryAppearance});if(!(await ferry.ready))throw Error('渡船圖像無法載入。');}
 const arrival=config.resolveArrival?.(context());let autoOnReady=false,arrivedViaPortal=false,initialYaw=.22;
 let restored=null,positionLayoutChanged=false;try{restored=JSON.parse(localStorage.getItem(POSITION_KEY)||'null');}catch{}
 if(POSITION_LAYOUT&&restored&&restored.layoutVersion!==POSITION_LAYOUT){positionLayoutChanged=true;restored=typeof config.migratePosition==='function'?config.migratePosition(restored,context()):null;}
 if(arrival?.point&&Number.isFinite(arrival.point.x)&&Number.isFinite(arrival.point.z)){
  const p=arrival.point;if(terrain.isWalkable(p.x,p.z,C.footRadius,{boatYaw:arrival.yaw})){Object.assign(position,{x:p.x,z:p.z,y:terrain.heightAt(p.x,p.z)});initialYaw=Number.isFinite(arrival.yaw)?arrival.yaw:getArrivalRegionYaw(terrain.portalAccess(params.get('entry')),position);autoOnReady=arrival.autoNext===true;arrivedViaPortal=true;}else Object.assign(position,terrain.entry);
  if(arrival.selected&&entity(arrival.selected))selected=arrival.selected;
 }else if(restored?.version===1&&Number.isFinite(restored.x)&&Number.isFinite(restored.z)&&terrain.isWalkable(restored.x,restored.z,C.footRadius,{boatYaw:restored.yaw})){Object.assign(position,{x:restored.x,z:restored.z,y:terrain.heightAt(restored.x,restored.z)});initialYaw=getSavedRegionYaw(restored);}
 // Choose a legal hull pose for legacy saves that predate stored headings.
 if(terrain.isSailing?.(position)&&!terrain.isWalkable(position.x,position.z,C.footRadius,{boatYaw:initialYaw})){const hull=terrain.sample(position.x,position.z,{radius:C.footRadius});if(Number.isFinite(hull.hullYaw))initialYaw=hull.hullYaw;}
 // Optional existing atlas actors are scenic only: no new story/progress state.
 for(const d of config.decorations||[]){
  const foot=terrain.pixelToWorld(d.foot,d.baseHeight??0),p=projection.project(foot),e=document.createElement('div');
  e.className='region-companion';e.dataset.regionCompanion=d.id;e.setAttribute('aria-hidden','true');e.innerHTML=d.markup;
  Object.assign(e.style,{left:p.x+'px',top:p.y+'px',width:d.width+'px',height:d.height+'px'});world.append(e);
  decorations.push({...d,element:e,depth:foot.z*projection.cos+foot.y*projection.sin});
 }
 for(const o of (config.occluders||[]).filter(o=>o.enabled!==false&&retainRoadForeground(config.regionId,o))){const e=document.createElement('div');e.className='wisdom-occluder';e.dataset.occluder=o.id;e.style.clipPath=config.occluderClipPath(o);if(regionArtURL)e.style.backgroundImage='url("'+(config.regionId==='sandsea'&&(o.artOffset||o.artSize)?new URL('./sandsea/assets/sand-sea-region.png',import.meta.url).href:regionArtURL)+'")';if(o.opacity!==undefined)e.style.opacity=String(o.opacity);if(o.artSize&&['width','height'].every(k=>Number.isFinite(o.artSize[k])&&o.artSize[k]>0))e.style.backgroundSize=o.artSize.width+'px '+o.artSize.height+'px';if(o.artOffset&&['x','y'].every(k=>Number.isFinite(o.artOffset[k])))e.style.backgroundPosition=o.artOffset.x+'px '+o.artOffset.y+'px';$('#wisdom-foreground').append(e);occluders.push({...o,element:e});}
 for(const m of entities().filter(m=>!m.manualHidden)){const b=document.createElement('button');b.type='button';b.className='wisdom-label';b.dataset.landmark=m.id;b.addEventListener('click',()=>{stop();select(m.id);if(m.enterOnLabelNear===true){if(isNear(m.id))void enterSelected(m.id);else if(!logicalAccess(m.id).canEnter)toast(lockedReason(m.id));}});$('#wisdom-labels').append(b);labels.set(m.id,b);}
 traveller=(config.createTraveller||createPaintedTraveller)(THREE,{host:actor,projection,heightAt:(x,z)=>terrain.heightAt(x,z)??position.y,initialPosition:position,initialYaw,phone:innerWidth<650,maxPixelRatio:2},{terrain,scene:C});traveller.element.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!disposed)fail('小貓暫時無法顯示，請重新載入。');});
 view.scale=defaultScale();updateView();updatePlace();updateDecorations();placeActor();placeLabels();const now=performance.now();traveller.update({position,distance:0,moving:false,dt:0,now,displayScale:view.scale});traveller.render(now);ready=true;updateAutoButton();loading.hidden=true;document.body.dataset[config.stateAttribute]='ready';
 if(positionLayoutChanged)savePosition();
 if(arrivedViaPortal){savePosition();try{const url=new URL(location.href);for(const key of ['entry','auto',...(config.consumeArrivalParams||[])])if(typeof key==='string')url.searchParams.delete(key);history.replaceState(history.state,'',url.href);}catch{}}
 config.onRegionVisit?.(progress);stage.focus({preventScroll:true});
 window[config.apiName]=Object.freeze({getState:()=>({version:config.version,ready,moving,blocked,totalDistance,position:{...position},projectedFoot:projection.project(position),view:{...view},uiLayout:controlLayout.inspect(),selected,currentBookId:progress.currentBookId,currentLandmarkId:progress.currentLandmarkId,completedIds:progress.completedIds,joystick:joystick.getVector(),actor:traveller.inspect(),ferry:ferry?.getState()??null,artwork:artwork?.inspect?.()??null,water:waterEffects?.inspect()??null,ambient:ambientEffects?.inspect()??null,movementSpeed:movementSpeed(),surface:terrain.sample(position.x,position.z,{radius:C.footRadius,boatYaw:traveller.getYaw?.()}),terrain:terrain.inspect(),occluders:occluders.map(o=>({id:o.id,foot:o.foot,depth:o.element.dataset.depth})),overviewOpen:overview.open,autoRoute,autoWalk:{active:Boolean(autoWalk),planning:autoPlanning,target:autoWalk?.target??null,index:autoWalk?.index??0,waypoints:autoWalk?.waypoints.length??0},landmarks:WISDOM_LANDMARKS.map(m=>({...m,access:logicalAccess(m.id),point:pointFor(m.id),pixel:projection.project(pointFor(m.id))})),portals:portals.map(p=>({...p,access:logicalAccess(p.id),point:pointFor(p.id)}))}),openOverview});
 let lastSave=0,lastControlLayout=0;
 function tick(now){
  if(disposed||navigating)return;
  try{
   if(document.hidden){lastTime=0;frame=requestAnimationFrame(tick);return;}
   const modal=modalOpen();if(modal!==lastModalOpen){lastModalOpen=modal;updatePlace();}
   waterEffects?.setPaused(modal);ambientEffects?.setPaused(modal);
   if(now-lastControlLayout>200){controlLayout.update();lastUIAt=-Infinity;placeLabels();lastControlLayout=now;}
   const dt=Math.min(.05,Math.max(0,lastTime?(now-lastTime)/1000:0));lastTime=now;let distance=0,steeringHeading,transportTransition=null;const c=input();
   if(ready&&!modal&&ferry?.active){
    const sailing=ferry.step(dt);if(sailing){Object.assign(position,sailing.position);updateView();if(sailing.arrived)finishFerry(sailing,now);}
   }else if(ready&&!modal&&c.magnitude>.001){
    if(autoWalk||autoPlanning)cancelAuto();
    const speed=movementSpeed(),delta={x:c.x*speed*dt,z:c.z*speed*dt},intended={x:position.x+delta.x,z:position.z+delta.z};
    transportTransition=dt>0?terrain.transportTransition?.(position,intended,{yaw:traveller.getYaw?.()})??null:null;
    if(transportTransition){Object.assign(position,transportTransition.to);blocked=false;}
    else{const step=terrain.solveMotion(position,delta,{radius:C.footRadius,...boatMotionOptions(c.x,c.z,dt)});blocked=step.blocked;distance=Math.hypot(step.x-position.x,step.z-position.z);if(distance>1e-8&&terrain.isSailing(step))steeringHeading=Number.isFinite(step.heldBoatYaw)?step.heldBoatYaw:Math.atan2(c.x,c.z);
     if(distance>1e-8){Object.assign(position,{x:step.x,z:step.z,y:step.height});totalDistance+=distance;}
     else if(step.lockedLandmark&&now>toastUntil)toast(lockedReason(step.lockedLandmark));}
   }else if(ready&&!modal&&autoWalk){
    const goal=autoWalk.waypoints[autoWalk.index],dx=goal.x-position.x,dz=goal.z-position.z,step=navigation.step(position,goal,dt,{speed:movementSpeed(),...boatMotionOptions(dx,dz,dt)});
    transportTransition=step.transportTransition??null;distance=transportTransition?0:Math.hypot(step.position.x-position.x,step.position.z-position.z);blocked=step.blocked;if(distance>1e-8&&terrain.isSailing(step.position))steeringHeading=Number.isFinite(step.heldBoatYaw)?step.heldBoatYaw:Math.atan2(dx,dz);
    Object.assign(position,step.position);totalDistance+=distance;
    if(step.arrived){autoWalk.index++;autoWalk.stuck=0;if(autoWalk.index>=autoWalk.waypoints.length)finishAuto(autoWalk.destination);}
    else{autoWalk.stuck=distance<1e-7?autoWalk.stuck+dt:0;if(autoWalk.stuck>.8){cancelAuto();updateAutoButton();toast('這段路暫時無法通過，請拖曳圓盤接手。');}}
   }else blocked=false;
   // Place screen-aware dock hints after this frame's camera/controls settle.
   if(navigating||disposed)return;moving=distance>1e-8;actor.style.visibility=ferry?.active?'hidden':'';if(!ferry?.active)traveller.update({position,distance,moving,dt,now,displayScale:view.scale,...(transportTransition?{teleport:true,yaw:transportTransition.yaw}:Number.isFinite(steeringHeading)?{heading:steeringHeading}:{})});if(moving||transportTransition){updateView();updatePlace();}placeActor();if(!ferry?.active)traveller.render(now);
   if(toastUntil&&now>toastUntil){$('#wisdom-status').hidden=true;toastUntil=0;}if(transportTransition||moving&&now-lastSave>1500){savePosition();lastSave=now;}
   frame=requestAnimationFrame(tick);
  }catch(error){console.error(error);fail(config.title+'顯示中斷，請重新載入。');}
 }
 frame=requestAnimationFrame(tick);
 if(autoOnReady){const token=autoToken;requestAnimationFrame(()=>{if(token===autoToken&&ready&&!disposed&&!navigating){progress=getLiveWorldProgress();if(!delegateRequired())startAutoNext();}});}
}
function fail(message){disposed=true;ready=false;stop();waterEffects?.destroy();ambientEffects?.destroy();ferry?.dispose();artwork?.dispose?.();cancelAnimationFrame(frame);loading.hidden=false;loading.replaceChildren();const h=document.createElement('h2');h.textContent=message;const retry=document.createElement('button');retry.type='button';retry.textContent='重新載入';retry.addEventListener('click',()=>location.reload());const back=document.createElement('a');back.href='/play/visual-v2/shelf.html?v=title-north-books-1#shelf';back.textContent='前往繪本書架';loading.append(h,retry,back);document.body.dataset[config.stateAttribute]='unavailable';try{traveller?.dispose();}catch(error){console.error(error);}}
start().catch(error=>{console.error(error);fail(config.title+'暫時無法載入，請重新載入。');});

return Object.freeze({openOverview});
}
