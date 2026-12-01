import * as THREE from 'three';
import {initializeGameShell} from '../../play/game-shell.js?v=painted-world-game-1';
import {setMapMode} from '../../play/map-mode.js?v=painted-world-game-1';
import {journeyFor,MAINLINE_URL,store} from '../../game3D/journey.js?v=painted-world-game-1';
import {createJoystick} from '../../game3D/joystick.js?v=joy-walk-world-1';
import {createPaintedProjection,createPaintedTraveller} from '../painted-traveller.js?v=hires-ruin-1';
import {TRAIN_SCENE_IDS} from '../../play/opening/data.js?v=joy-walk-game-1';
import {storyStore} from '../../play/story/store.js?v=joy-walk-game-1';
import {getLiveWorldProgress} from '../world/progression.js?v=painted-world-1';
import {WISDOM_LANDMARKS,WORLD_URL,selectWisdomEntry} from './routes.js?v=wisdom-traversal-2';
import {WISDOM_SCENE as C,createWisdomTerrain} from './terrain.js?v=wisdom-traversal-2';
import {createWisdomNavigation} from './navigation.js?v=wisdom-traversal-2';
import {WISDOM_OCCLUDERS,occluderClipPath} from './occlusion.js?v=wisdom-region-1';

const $=s=>document.querySelector(s),stage=$('#wisdom-stage'),world=$('#wisdom-world'),actor=$('#wisdom-actor'),loading=$('#wisdom-loading'),overview=$('#wisdom-map');
const POSITION_KEY='sutrazen.play.wisdom-position.v1';
const accessCache=new Map();
let uiBoxes=[],lastUIAt=-Infinity,autoWalk=null,autoPlanning=false,autoToken=0;
function regionAccess(id){if(!accessCache.has(id))accessCache.set(id,terrain.landmarkAccess(id));return accessCache.get(id);}
let progress=getLiveWorldProgress(),ready=false,disposed=false,navigating=false,shell=null,traveller=null,frame=0,lastTime=0,totalDistance=0,moving=false,blocked=false,fitView=false,toastUntil=0;
let selected=selectWisdomEntry(progress,new URLSearchParams(location.search).get('landmark'))||'truth_wheel_ruin',mapSelected=selected,view={x:0,y:0,width:innerWidth,height:innerHeight,scale:1};
const terrain=createWisdomTerrain({isRegionOpen:id=>progress.canEnter(id),isGateOpen:id=>progress.canEnter(id)}),projection=createPaintedProjection(C.projection),position={...terrain.entry},keys=new Set(),labels=new Map(),occluders=[];
const navigation=createWisdomNavigation(terrain);
world.style.width=C.width+'px';world.style.height=C.height+'px';world.style.setProperty('--scene-width',C.width+'px');world.style.setProperty('--scene-height',C.height+'px');
setMapMode('25d');
const modalOpen=()=>Boolean(document.querySelector('dialog[open]'));
const joystick=createJoystick({host:$('#wisdom-stick'),enabled:()=>ready&&!disposed&&!navigating&&!document.hidden&&!modalOpen(),onStart:()=>{cancelAuto();fitView=false;stage.focus({preventScroll:true});},label:'拖曳圓盤行走，拖得越遠走得越快。也可使用方向鍵或 W A S D。'});
function stop(){keys.clear();joystick.stop();moving=false;cancelAuto();}
function savePosition(){if(!ready||navigating)return;try{localStorage.setItem(POSITION_KEY,JSON.stringify({version:1,x:position.x,z:position.z,selected}));}catch{}}
function handoff(href){savePosition();navigating=true;ready=false;stop();stage.inert=true;if(overview.open)overview.close();overview.inert=true;shell?.setVisible(false);window.SutraZenGameMusic?.prepareNavigation?.();location.replace(href);}
function delegateRequired(){const saved=store.get();if(!saved.completed.length&&!Number.isInteger(saved.positions?.['four-truths'])&&!TRAIN_SCENE_IDS.every(id=>storyStore.hasSeen(id))){handoff('/game/?v=painted-world-game-1'+(TRAIN_SCENE_IDS.some(id=>storyStore.hasSeen(id))?'#opening':''));return true;}if(progress.requiredEvent){handoff(MAINLINE_URL);return true;}return false;}
function refresh(){if(disposed||navigating)return;stop();progress=getLiveWorldProgress();accessCache.clear();if(delegateRequired())return;if(!progress.canEnter(selected))selected=selectWisdomEntry(progress)||'truth_wheel_ruin';if(ready&&!terrain.isWalkable(position.x,position.z,C.footRadius)){Object.assign(position,terrain.entry);traveller.reset(position);}if(ready){updatePlace();updateDecorations();updateView();updateAutoButton();}if(overview.open)renderOverview();}
for(const name of ['pageshow','sutrazen:collection-progress','sutrazen:journey-state'])window.addEventListener(name,refresh);
const keyMap={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down'};
const inputTarget=node=>node?.closest?.('input,textarea,select,button,a,[contenteditable="true"]');
window.addEventListener('keydown',e=>{if(!keyMap[e.code]||!ready||disposed||navigating||modalOpen()||inputTarget(e.target)||e.ctrlKey||e.altKey||e.metaKey)return;e.preventDefault();cancelAuto();fitView=false;keys.add(e.code);});window.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('blur',()=>{stop();savePosition();});document.addEventListener('visibilitychange',()=>{stop();savePosition();lastTime=0;});window.addEventListener('pagehide',savePosition);document.addEventListener('focusin',e=>{if(inputTarget(e.target)&&e.target.id!=='wisdom-auto')stop();});stage.addEventListener('pointerdown',e=>{if(!e.target.closest('button,a,.sz-joystick'))stage.focus({preventScroll:true});});
function input(){const down=new Set([...keys].map(k=>keyMap[k])),stick=joystick.getVector();let x=Number(down.has('right'))-Number(down.has('left'))+stick.x,z=Number(down.has('down'))-Number(down.has('up'))-stick.y;const length=Math.hypot(x,z);if(length>1){x/=length;z/=length;}return{x,z,magnitude:Math.min(length,1)};}
function defaultScale(){return stage.clientWidth<650?1.35:Math.max(.9,Math.min(1.3,stage.clientHeight/C.height*1.25));}
function updateView(){view.width=stage.clientWidth;view.height=stage.clientHeight;const fit=Math.min(view.width/C.width,view.height/C.height);if(fitView)view.scale=fit;const p=projection.project(position),w=C.width*view.scale,h=C.height*view.scale;const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));view.x=w<=view.width?(view.width-w)/2:clamp(view.width*.5-p.x*view.scale,view.width-w-96,96);view.y=h<=view.height?(view.height-h)/2:clamp(view.height*.57-p.y*view.scale,view.height-h-30,30);world.style.setProperty('--label-scale',String(1/view.scale));world.style.transform='translate('+view.x+'px,'+view.y+'px) scale('+view.scale+')';traveller?.setDisplayScale(view.scale);placeLabels();}
function placeActor(){const p=traveller.getProjectedFoot();actor.style.transform='translate('+p.x+'px,'+p.y+'px)';const actorDepth=position.z*projection.cos+position.y*projection.sin;for(const o of occluders){const foot=terrain.pixelToWorld(o.foot,o.height??0),depth=foot.z*projection.cos+foot.y*projection.sin;const front=actorDepth<depth;o.element.hidden=!front;o.element.dataset.depth=front?'front':'back';}}
function placeLabels(){
 if(!labels.size)return;
 const now=performance.now();if(now-lastUIAt>250){uiBoxes=[...document.querySelectorAll('.wisdom-task,.wisdom-tools,.wisdom-place,.game-side-left,.game-side-right,#wisdom-stick,#wisdom-auto')].filter(n=>n.getClientRects().length).map(n=>n.getBoundingClientRect());lastUIAt=now;}
 for(const m of WISDOM_LANDMARKS){const label=labels.get(m.id);if(!label)continue;const p=projection.project(pointFor(m.id)),x=view.x+p.x*view.scale,y=view.y+(p.y-12)*view.scale,width=Math.max(44,label.textContent.length*13+26),r={left:x-width/2,right:x+width/2,top:y-44,bottom:y};label.hidden=distanceTo(m.id)<2.8||r.left<8||r.right>view.width-8||r.top<8||r.bottom>view.height-8||uiBoxes.some(a=>r.left<a.right+6&&r.right>a.left-6&&r.top<a.bottom+6&&r.bottom>a.top-6);}
}
function pointFor(id){const a=regionAccess(id);return a?.interaction||a?.approach||terrain.entry;}
function distanceTo(id){const p=pointFor(id);return Math.hypot(position.x-p.x,position.z-p.z);}
function isNear(id){const access=regionAccess(id);return Boolean(access?.unlocked&&distanceTo(id)<2.0&&Math.abs(position.y-pointFor(id).y)<.8);}
function select(id){if(!WISDOM_LANDMARKS.some(m=>m.id===id))return;selected=id;updatePlace();updateDecorations();}
function updatePlace(){let nearest=null;for(const m of WISDOM_LANDMARKS)if(isNear(m.id)&&(!nearest||distanceTo(m.id)<distanceTo(nearest)))nearest=m.id;if(nearest&&!autoWalk&&!autoPlanning)selected=nearest;const m=WISDOM_LANDMARKS.find(m=>m.id===selected),access=progress.accessFor(selected),near=isNear(selected),quest=WISDOM_LANDMARKS.find(m=>m.id===progress.currentLandmarkId);$('#quest-title').textContent=quest?quest.label:'智慧王都';$('#quest-copy').textContent=quest?'下一站：'+quest.label+'。循著湖岸小徑前進。':progress.currentBookId?'下一站在大地圖，這裡可以繼續探索與複習。':'沿兩側湖岸，可走到瀑布前。';$('#place-title').textContent=access.revealed?m.label:'尚未揭曉的旅程';$('#place-copy').textContent=!access.canEnter?progress.lockedReason(selected):near?'在此停一停，接續這一站。':selected==='fruition_valley'?'花海登山路在左側山腳分岔。':'沿著石徑，走近這處地景。';const enter=$('#wisdom-enter');enter.disabled=!near||!access.canEnter;enter.textContent=near?journeyFor(m.bookId).label:'走近此處';}
function updateDecorations(){for(const m of WISDOM_LANDMARKS){const p=projection.project(pointFor(m.id)),a=progress.accessFor(m.id),b=labels.get(m.id);if(!b)continue;b.style.left=p.x+'px';b.style.top=(p.y-12)+'px';b.className='wisdom-label'+(a.canEnter?'':' locked')+(m.id===progress.currentLandmarkId?' current':'');b.textContent=a.revealed?m.label:'尚未揭曉';}}
function toast(message){$('#wisdom-status').textContent=message;$('#wisdom-status').hidden=false;toastUntil=performance.now()+3000;}
function updateAutoButton(){
 const button=$('#wisdom-auto');if(!button)return;
 button.disabled=!ready||navigating||disposed||!progress.currentBookId;
 button.setAttribute('aria-pressed',String(Boolean(autoWalk||autoPlanning)));
 button.textContent=autoPlanning?'正在找路…':autoWalk?'停止自動行走':!progress.currentBookId?'旅程已完成':WISDOM_LANDMARKS.some(m=>m.id===progress.currentLandmarkId)?'自動前往下一關':'下一關在大地圖';
}
function cancelAuto(){const active=autoWalk||autoPlanning;autoWalk=null;autoPlanning=false;autoToken++;if(active)updateAutoButton();}
function finishAuto(id){cancelAuto();selected=id;updatePlace();updateDecorations();updateAutoButton();savePosition();const m=WISDOM_LANDMARKS.find(m=>m.id===id);toast('已抵達'+m.label+'，可按下方按鍵閱讀。');}
$('#wisdom-auto').addEventListener('click',()=>{
 if(!ready||disposed||navigating||modalOpen())return;
 if(autoWalk||autoPlanning){stop();toast('已停止自動行走。');stage.focus({preventScroll:true});return;}
 progress=getLiveWorldProgress();accessCache.clear();if(delegateRequired()||!progress.currentBookId)return;
 const id=progress.currentLandmarkId;if(!WISDOM_LANDMARKS.some(m=>m.id===id)){handoff(WORLD_URL);return;}
 if(!progress.canEnter(id))return;stop();if(isNear(id)){finishAuto(id);return;}
 const token=++autoToken;autoPlanning=true;select(id);updateAutoButton();stage.focus({preventScroll:true});
 requestAnimationFrame(()=>setTimeout(()=>{
  if(token!==autoToken||!ready||disposed||navigating)return;
  try{const plan=navigation.plan(position,pointFor(id));if(token!==autoToken)return;autoPlanning=false;
   if(!plan?.waypoints?.length){cancelAuto();updateAutoButton();toast('暫時找不到通路，請拖曳圓盤接手。');return;}
   autoWalk={target:id,waypoints:plan.waypoints,index:0,distance:plan.distance,stuck:0};updateAutoButton();toast('正在前往'+WISDOM_LANDMARKS.find(m=>m.id===id).label+'；拖曳圓盤可接手。');
  }catch(error){console.error(error);cancelAuto();updateAutoButton();toast('暫時找不到通路，請拖曳圓盤接手。');}
 },0));
});
$('#wisdom-enter').addEventListener('click',()=>{if(!ready||navigating)return;progress=getLiveWorldProgress();if(delegateRequired()||!isNear(selected)||!progress.canEnter(selected))return;stop();savePosition();const m=WISDOM_LANDMARKS.find(m=>m.id===selected);window.SutraZenGameMusic?.prepareNavigation?.();location.assign(journeyFor(m.bookId).href);});
function openOverview(){if(!ready||disposed||navigating)return;stop();mapSelected=selected;renderOverview();overview.showModal();overview.scrollTop=0;}
function renderOverview(){const marks=$('#map-marks'),choices=$('#map-destination');marks.replaceChildren();choices.replaceChildren();for(const m of WISDOM_LANDMARKS){const p=projection.project(pointFor(m.id)),a=progress.accessFor(m.id),b=document.createElement('button');b.type='button';b.className='map-mark';b.textContent=a.revealed?m.label:'尚未揭曉';b.style.left=p.x/C.width*100+'%';b.style.top=p.y/C.height*100+'%';b.addEventListener('click',()=>{mapSelected=m.id;mapDetail();});marks.append(b);const opt=document.createElement('option');opt.value=m.id;opt.textContent=(a.revealed?m.label:'尚未揭曉')+(a.canEnter?'':'（尚未開放）');choices.append(opt);}const p=projection.project(position);$('#map-you').style.left=p.x/C.width*100+'%';$('#map-you').style.top=p.y/C.height*100+'%';mapDetail();}
function mapDetail(){const m=WISDOM_LANDMARKS.find(m=>m.id===mapSelected),a=progress.accessFor(mapSelected);$('#map-destination').value=mapSelected;$('#map-place').textContent=a.revealed?m.label:'尚未揭曉的旅程';$('#map-copy').textContent=a.canEnter?'標示位置後，沿著小徑走近這一站。':progress.lockedReason(mapSelected);$('#map-track').disabled=!a.canEnter;}
$('#map-destination').addEventListener('change',e=>{mapSelected=e.target.value;mapDetail();});$('#map-close').addEventListener('click',()=>overview.close());$('#map-track').addEventListener('click',()=>{if(!progress.canEnter(mapSelected))return;select(mapSelected);overview.close();toast('已標示：'+WISDOM_LANDMARKS.find(m=>m.id===selected).label);});overview.addEventListener('close',()=>{stop();stage.focus({preventScroll:true});});
$('#wisdom-overview').addEventListener('click',openOverview);$('#wisdom-locate').addEventListener('click',()=>{stop();fitView=false;view.scale=defaultScale();updateView();stage.focus({preventScroll:true});});for(const b of document.querySelectorAll('[data-zoom]'))b.addEventListener('click',()=>{stop();fitView=false;view.scale=THREE.MathUtils.clamp(view.scale*(b.dataset.zoom==='in'?1.18:1/1.18),Math.min(view.width/C.width,view.height/C.height),1.7);updateView();stage.focus({preventScroll:true});});
$('#wisdom-world-link').href=WORLD_URL;for(const a of document.querySelectorAll('a[href*="view=world"]'))a.addEventListener('click',()=>{stop();savePosition();window.SutraZenGameMusic?.prepareNavigation?.();});
new ResizeObserver(()=>{stop();if(ready){lastUIAt=-Infinity;updateView();}}).observe(stage);window.visualViewport?.addEventListener('resize',()=>{stop();if(ready)updateView();});
async function start(){
 if(delegateRequired())return;shell=initializeGameShell({active:'map',mapMode:'25d',onMap:openOverview});
 const art=$('#wisdom-art');await art.decode();if(art.naturalWidth!==(C.artworkWidth||C.width)||art.naturalHeight!==(C.artworkHeight||C.height))throw Error('智慧王都圖像尺寸不符。');
 let restored=null;try{restored=JSON.parse(localStorage.getItem(POSITION_KEY)||'null');}catch{}if(restored?.version===1&&Number.isFinite(restored.x)&&Number.isFinite(restored.z)&&terrain.isWalkable(restored.x,restored.z,C.footRadius))Object.assign(position,{x:restored.x,z:restored.z,y:terrain.heightAt(restored.x,restored.z)});
 for(const o of WISDOM_OCCLUDERS.filter(o=>o.enabled!==false)){const e=document.createElement('div');e.className='wisdom-occluder';e.dataset.occluder=o.id;e.style.clipPath=occluderClipPath(o);if(o.opacity!==undefined)e.style.opacity=String(o.opacity);$('#wisdom-foreground').append(e);occluders.push({...o,element:e});}
 for(const m of WISDOM_LANDMARKS){const b=document.createElement('button');b.type='button';b.className='wisdom-label';b.addEventListener('click',()=>{stop();select(m.id);});$('#wisdom-labels').append(b);labels.set(m.id,b);}
 traveller=createPaintedTraveller(THREE,{host:actor,projection,heightAt:(x,z)=>terrain.heightAt(x,z)??position.y,initialPosition:position,phone:innerWidth<650,maxPixelRatio:2});traveller.element.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!disposed)fail('小貓暫時無法顯示，請重新載入。');});
 view.scale=defaultScale();updateView();updatePlace();updateDecorations();placeActor();placeLabels();const now=performance.now();traveller.update({position,distance:0,moving:false,dt:0,now,displayScale:view.scale});traveller.render(now);ready=true;updateAutoButton();loading.hidden=true;document.body.dataset.wisdomState='ready';stage.focus({preventScroll:true});
 window.SutraZenWisdom=Object.freeze({getState:()=>({version:'wisdom-traversal-2',ready,moving,blocked,totalDistance,position:{...position},projectedFoot:projection.project(position),view:{...view},selected,currentBookId:progress.currentBookId,currentLandmarkId:progress.currentLandmarkId,completedIds:progress.completedIds,joystick:joystick.getVector(),actor:traveller.inspect(),surface:terrain.sample(position.x,position.z,{radius:C.footRadius}),terrain:terrain.inspect(),occluders:occluders.map(o=>({id:o.id,foot:o.foot,depth:o.element.dataset.depth})),overviewOpen:overview.open,autoWalk:{active:Boolean(autoWalk),planning:autoPlanning,target:autoWalk?.target??null,index:autoWalk?.index??0,waypoints:autoWalk?.waypoints.length??0},landmarks:WISDOM_LANDMARKS.map(m=>({...m,access:progress.accessFor(m.id),point:pointFor(m.id),pixel:projection.project(pointFor(m.id))}))}),openOverview});
 let lastSave=0;
 function tick(now){
  if(disposed||navigating)return;
  try{
   if(document.hidden){lastTime=0;frame=requestAnimationFrame(tick);return;}
   const dt=Math.min(.05,Math.max(0,lastTime?(now-lastTime)/1000:0));lastTime=now;let distance=0;const c=input();
   if(ready&&!modalOpen()&&c.magnitude>.001){
    if(autoWalk||autoPlanning)cancelAuto();
    const step=terrain.solveMotion(position,{x:c.x*C.speed*dt,z:c.z*C.speed*dt},{radius:C.footRadius});blocked=step.blocked;distance=Math.hypot(step.x-position.x,step.z-position.z);
    if(distance>1e-8){Object.assign(position,{x:step.x,z:step.z,y:step.height});totalDistance+=distance;}
    else if(step.lockedLandmark&&now>toastUntil)toast(progress.lockedReason(step.lockedLandmark));
   }else if(ready&&!modalOpen()&&autoWalk){
    const goal=autoWalk.waypoints[autoWalk.index],step=navigation.step(position,goal,dt,{speed:C.speed});
    distance=Math.hypot(step.position.x-position.x,step.position.z-position.z);blocked=step.blocked;
    Object.assign(position,step.position);totalDistance+=distance;
    if(step.arrived){autoWalk.index++;autoWalk.stuck=0;if(autoWalk.index>=autoWalk.waypoints.length)finishAuto(autoWalk.target);}
    else{autoWalk.stuck=distance<1e-7?autoWalk.stuck+dt:0;if(autoWalk.stuck>.8){cancelAuto();updateAutoButton();toast('這段路暫時無法通過，請拖曳圓盤接手。');}}
   }else blocked=false;
   moving=distance>1e-8;traveller.update({position,distance,moving,dt,now,displayScale:view.scale});placeActor();if(moving){updateView();updatePlace();}traveller.render(now);
   if(toastUntil&&now>toastUntil){$('#wisdom-status').hidden=true;toastUntil=0;}if(moving&&now-lastSave>1500){savePosition();lastSave=now;}
   frame=requestAnimationFrame(tick);
  }catch(error){console.error(error);fail('智慧王都顯示中斷，請重新載入。');}
 }
 frame=requestAnimationFrame(tick);
}
function fail(message){disposed=true;ready=false;stop();cancelAnimationFrame(frame);loading.hidden=false;loading.replaceChildren();const h=document.createElement('h2');h.textContent=message;const retry=document.createElement('button');retry.type='button';retry.textContent='重新載入';retry.addEventListener('click',()=>location.reload());const back=document.createElement('a');back.href='/game/?mapMode=2d#map';back.textContent='開啟2D地圖';back.addEventListener('click',()=>setMapMode('2d'));loading.append(h,retry,back);document.body.dataset.wisdomState='unavailable';try{traveller?.dispose();}catch(error){console.error(error);}}
start().catch(error=>{console.error(error);fail('智慧王都暫時無法載入，請重新載入。');});
