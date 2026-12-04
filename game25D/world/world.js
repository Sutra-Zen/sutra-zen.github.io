import * as THREE from 'three';
import {initializeGameShell} from '../../play/game-shell.js?v=single-painted-world-1';
import {setMapMode} from '../../play/map-mode.js?v=single-painted-world-1';
import {journeyFor,MAINLINE_URL,store} from '../../game3D/journey.js?v=single-painted-world-1';
import {createJoystick} from '../../game3D/joystick.js?v=joy-walk-world-1';
import {createPaintedProjection,createPaintedTraveller} from '../painted-traveller.js?v=single-painted-world-1';
import {createWorldTerrain,WORLD_PROJECTION} from './terrain.js?v=painted-world-1';
import {TRAIN_SCENE_IDS} from '../../play/opening/data.js?v=joy-walk-game-1';
import {storyStore} from '../../play/story/store.js?v=joy-walk-game-1';
import {getLiveWorldProgress} from './progression.js?v=single-painted-world-1';
import {WORLD25D_MANIFEST as manifest} from './manifest.js?v=painted-world-1';
import {createWorldPainter} from './painter.js?v=wisdom-traversal-2';
import {getWisdomEntryURL,selectWisdomEntry} from '../wisdom/routes.js?v=peninsula-journey-1';
import {REGIONAL_LANDMARKS,getWorldRegionRedirect,getRegionURL} from '../regions.js?v=single-painted-world-1';

const $=s=>document.querySelector(s),stage=$('#world-stage'),host=$('#world-actor'),overview=$('#world-overview'),labels=$('#world-labels');
const landmarkAccessCache=new Map();
function landmarkAccess(id){if(!landmarkAccessCache.has(id))landmarkAccessCache.set(id,terrain.landmarkAccess(id));return landmarkAccessCache.get(id);}
const POSITION_KEY='sutrazen.play.painted-position.v1';
const wisdomNames=new Map(REGIONAL_LANDMARKS.filter(m=>m.id!=='wholesome_lake').map(m=>[m.id,m.label]));
let navigating=false;
let progress=getLiveWorldProgress(),position={x:51.2,z:21,y:0},modules=[],selected=progress.currentLandmarkId||'truth_wheel_ruin',mapSelected=selected,traveller,painter,shell,ready=false,disposed=false,lastTime=0,totalDistance=0,moving=false,blocked=false,frame=0,dirty=true,view={x:0,y:0,scale:innerWidth<650?.88:1,width:innerWidth,height:innerHeight};
const terrain=createWorldTerrain({isRegionOpen:id=>progress.canEnter(id),isGateOpen:id=>progress.isGateOpen(id)}),projection=createPaintedProjection(WORLD_PROJECTION),keys=new Set(),labelEntries=new Map();
function lockForHandoff(){navigating=true;ready=false;stop();stage.inert=true;if(overview.open)overview.close();overview.inert=true;shell?.setVisible(false);}
function delegateRequired(){const saved=store.get();if(!saved.completed.length&&!Number.isInteger(saved.positions?.['four-truths'])&&!TRAIN_SCENE_IDS.every(id=>storyStore.hasSeen(id))){lockForHandoff();location.replace('/play/journey/?v=single-painted-world-1'+(TRAIN_SCENE_IDS.some(id=>storyStore.hasSeen(id))?'#opening':''));return true;}if(!progress.requiredEvent)return false;lockForHandoff();window.SutraZenGameMusic?.prepareNavigation?.();location.replace(MAINLINE_URL);return true;}
function delegateRegionalScene(){const href=getWorldRegionRedirect(progress,location.search);if(!href)return false;lockForHandoff();window.SutraZenGameMusic?.prepareNavigation?.();location.replace(href);return true;}
function updateWisdomAction(){$('#world-wisdom').disabled=!ready||navigating||!selectWisdomEntry(progress);$('#world-bamboo').disabled=!ready||navigating;$('#world-effort').disabled=!ready||navigating;$('#world-sandsea').disabled=!ready||navigating;$('#world-fjord').disabled=!ready||navigating;$('#world-peninsula').disabled=!ready||navigating;$('#world-northsea').disabled=!ready||navigating;}
setMapMode('25d');
const joystick=createJoystick({host:$('#world-stick'),enabled:()=>ready&&!disposed&&!document.hidden&&!document.querySelector('dialog[open]'),onStart:()=>stage.focus({preventScroll:true}),label:'拖曳圓盤行走，拖得越遠走得越快。也可使用方向鍵或 W A S D。'});
function stop(){keys.clear();joystick.stop();moving=false;}
function savePosition(){if(!ready)return;try{localStorage.setItem(POSITION_KEY,JSON.stringify({version:1,x:position.x,z:position.z,selected}));}catch{}}
function refresh(){landmarkAccessCache.clear();progress=getLiveWorldProgress();if(delegateRequired()||delegateRegionalScene())return;dirty=true;updateQuest();updatePlace();updateWisdomAction();if(overview.open)renderOverview();}
const map={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down'};
const inputTarget=n=>n?.closest?.('input,textarea,select,button,a,[contenteditable="true"]');
window.addEventListener('keydown',e=>{if(!map[e.code]||!ready||document.querySelector('dialog[open]')||inputTarget(e.target)||e.ctrlKey||e.altKey||e.metaKey)return;e.preventDefault();keys.add(e.code);});window.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('blur',()=>{stop();savePosition();});document.addEventListener('visibilitychange',()=>{stop();savePosition();lastTime=0;});document.addEventListener('focusin',e=>{if(inputTarget(e.target))stop();});window.addEventListener('pagehide',savePosition);
for(const e of ['pageshow','sutrazen:collection-progress','sutrazen:journey-state'])window.addEventListener(e,refresh);
function input(){const a=new Set([...keys].map(k=>map[k])),s=joystick.getVector();let x=Number(a.has('right'))-Number(a.has('left'))+s.x,z=Number(a.has('down'))-Number(a.has('up'))-s.y;const n=Math.hypot(x,z);if(n>1){x/=n;z/=n;}return {x,z,magnitude:Math.min(1,n)};}
function follow(){const p=projection.project(position);view.width=stage.clientWidth;view.height=stage.clientHeight;if(view.scale<=Math.min(view.width/10500,view.height/4500)*1.03){view.x=(view.width-10240*view.scale)/2;view.y=(view.height-4073*view.scale)/2;}else{view.x=view.width*.5-p.x*view.scale;view.y=view.height*.57-p.y*view.scale;}}
function placeActor(){const p=traveller.getProjectedFoot();host.style.transform='translate('+(view.x+p.x*view.scale)+'px,'+(view.y+p.y*view.scale)+'px) scale('+view.scale+')';}
function select(id){if(!modules.some(m=>m.id===id))return;selected=id;dirty=true;updatePlace();}
function updateQuest(){const m=modules.find(m=>m.id===progress.currentLandmarkId);$('#quest-title').textContent=m?m.label:'山海旅程';$('#quest-copy').textContent=m?'下一站：'+m.label+'。沿著小徑，走近地景。':'一路所學，都可以隨時回來複習。';}
function canFastTravel(id){return progress.accessFor(id).canReview||(id==='harbor'&&progress.completedIds.includes('eightfold-path'));}
function near(id){const a=landmarkAccess(id);return Boolean(a?.unlocked&&a.interaction&&Math.hypot(position.x-a.interaction.x,position.z-a.interaction.z)<3.4);}
function updatePlace(){const m=modules.find(m=>m.id===selected);if(!m)return;const access=progress.accessFor(m.id),at=landmarkAccess(m.id);$('#place-title').textContent=access.revealed?m.label:'尚未揭曉的旅程';const n=near(m.id);$('#world-enter').disabled=!access.canEnter||!m.bookId||!n;$('#world-enter').textContent=n&&m.bookId?journeyFor(m.bookId).label:'走近此處';$('#place-copy').textContent=!access.canEnter?progress.lockedReason(m.id):n?'在此停一停，接續這一站。':at?.travelMode==='ferry'?'到港口搭船，可前往已開放的群島。':'沿著小徑走近這處地景。';const source=terrain.worldToSource(position),onIsland=terrain.sample(position.x,position.z).regionId?.includes('island')||source.y<310;const atHarbor=Math.hypot(source.x-128,source.y-423)<115;$('#world-ferry').hidden=!(atHarbor||onIsland)||!(selected==='harbor'||at?.travelMode==='ferry')||!access.canEnter;$('#world-ferry').textContent=selected==='harbor'?'選擇搭船目的地':onIsland?'搭船返回港口':'到港口搭船';}
$('#world-enter').addEventListener('click',()=>{if(!ready||navigating)return;stop();progress=getLiveWorldProgress();if(delegateRequired()||!near(selected)||!progress.canEnter(selected))return;const m=modules.find(m=>m.id===selected);if(!m?.bookId)return;savePosition();window.SutraZenGameMusic?.prepareNavigation?.();location.assign(journeyFor(m.bookId).href);});
$('#world-wisdom').addEventListener('click',()=>{if(!ready||navigating)return;progress=getLiveWorldProgress();if(delegateRequired())return;const id=selectWisdomEntry(progress);if(!id)return;savePosition();lockForHandoff();window.SutraZenGameMusic?.prepareNavigation?.();location.assign(getWisdomEntryURL(id));});
$('#world-bamboo').addEventListener('click',()=>{if(!ready||navigating)return;progress=getLiveWorldProgress();if(delegateRequired())return;savePosition();lockForHandoff();window.SutraZenGameMusic?.prepareNavigation?.();location.assign(getRegionURL('bamboo'));});
$('#world-effort').addEventListener('click',()=>{if(!ready||navigating)return;progress=getLiveWorldProgress();if(delegateRequired())return;savePosition();lockForHandoff();window.SutraZenGameMusic?.prepareNavigation?.();location.assign(getRegionURL('effort'));});
$('#world-sandsea').addEventListener('click',()=>{if(!ready||navigating)return;progress=getLiveWorldProgress();if(delegateRequired())return;savePosition();lockForHandoff();window.SutraZenGameMusic?.prepareNavigation?.();location.assign(getRegionURL('sandsea'));});
$('#world-fjord').addEventListener('click',()=>{if(!ready||navigating)return;progress=getLiveWorldProgress();if(delegateRequired())return;savePosition();lockForHandoff();window.SutraZenGameMusic?.prepareNavigation?.();location.assign(getRegionURL('fjord'));});
$('#world-peninsula').addEventListener('click',()=>{if(!ready||navigating)return;progress=getLiveWorldProgress();if(delegateRequired())return;savePosition();lockForHandoff();window.SutraZenGameMusic?.prepareNavigation?.();location.assign(getRegionURL('peninsula'));});
$('#world-northsea').addEventListener('click',()=>{if(!ready||navigating)return;progress=getLiveWorldProgress();if(delegateRequired())return;savePosition();lockForHandoff();window.SutraZenGameMusic?.prepareNavigation?.();location.assign(getRegionURL('northsea'));});
let statusUntil=0;
function toast(message){$('#world-status').textContent=message;$('#world-status').hidden=false;statusUntil=performance.now()+3200;}
function travel(id){if(!ready||navigating||!progress.canEnter(id))return;const a=landmarkAccess(id);if(!a?.approach)return;stop();Object.assign(position,{x:a.approach.x,z:a.approach.z,y:a.approach.height??a.approach.y??terrain.heightAt(a.approach.x,a.approach.z)});select(id);traveller.reset(position);follow();placeActor();dirty=true;savePosition();overview.close();stage.focus({preventScroll:true});}
function openOverview(){if(!ready)return;stop();mapSelected=selected;renderOverview();overview.showModal();overview.scrollTop=0;}
$('#world-guide').addEventListener('click',()=>{openOverview();mapSelected=progress.currentLandmarkId||selected;overviewDetail();});$('#world-map').addEventListener('click',openOverview);$('#overview-close').addEventListener('click',()=>overview.close());overview.addEventListener('close',()=>{stop();stage.focus({preventScroll:true});dirty=true;});$('#world-locate')?.addEventListener('click',()=>{stop();view.scale=innerWidth<650?.88:1;follow();dirty=true;stage.focus({preventScroll:true});});
for(const b of document.querySelectorAll('[data-zoom]'))b.addEventListener('click',()=>{stop();view.scale=THREE.MathUtils.clamp(view.scale*(b.dataset.zoom==='in'?1.22:1/1.22),Math.min(.14,view.width/10500,view.height/4500),1.5);follow();dirty=true;stage.focus({preventScroll:true});});
function renderOverview(){const marks=$('#overview-marks');marks.replaceChildren();const choices=$('#overview-destination');choices.replaceChildren();for(const m of modules){const access=progress.accessFor(m.id);const choice=document.createElement('option');choice.value=m.id;choice.textContent=(access.revealed?m.label:'尚未揭曉')+(access.canEnter?'':'（尚未開放）');choices.append(choice);const b=document.createElement('button');b.type='button';b.className='overview-mark'+(access.canEnter?'':' locked')+(m.id===progress.currentLandmarkId?' current':'');b.style.left=m.x/16+'%';b.style.top=m.y/9+'%';b.textContent=access.revealed?m.label:'尚未揭曉';b.addEventListener('click',()=>{mapSelected=m.id;overviewDetail();});marks.append(b);}const s=terrain.worldToSource(position);$('#overview-you').style.left=s.x/16+'%';$('#overview-you').style.top=s.y/9+'%';overviewDetail();}
function overviewDetail(){const m=modules.find(m=>m.id===mapSelected);if(!m)return;$('#overview-destination').value=mapSelected;const a=progress.accessFor(m.id),g=landmarkAccess(m.id),source=terrain.worldToSource(position),atHarbor=Math.hypot(source.x-128,source.y-423)<115;$('#overview-title').textContent=a.revealed?m.label:'尚未揭曉的旅程';$('#overview-copy').textContent=!a.canEnter?progress.lockedReason(m.id):g?.travelMode==='ferry'?'從海陸港搭船，抵達這處已開放的地景。':a.canReview?'這一站已到訪，可以快速回去複習。':'標示位置後，沿著小徑走近這一站。';const visit=$('#overview-visit');visit.hidden=!(canFastTravel(m.id)||(g?.travelMode==='ferry'&&a.canEnter&&atHarbor)||(m.id==='harbor'&&source.y<310));visit.textContent=g?.travelMode==='ferry'?'搭船前往':m.id==='harbor'?(source.y<310?'搭船返回港口':'前往海陸港'):'前往已到訪處';$('#overview-track').disabled=!a.canEnter;}
$('#overview-destination').addEventListener('change',e=>{mapSelected=e.target.value;overviewDetail();});$('#overview-track').addEventListener('click',()=>{select(mapSelected);overview.close();toast('已標示：'+modules.find(m=>m.id===selected)?.label);});$('#overview-visit').addEventListener('click',()=>{const a=progress.accessFor(mapSelected),g=landmarkAccess(mapSelected),s=terrain.worldToSource(position);if(canFastTravel(mapSelected)||(g?.travelMode==='ferry'&&a.canEnter&&Math.hypot(s.x-128,s.y-423)<115)||(mapSelected==='harbor'&&s.y<310))travel(mapSelected);});$('#world-ferry').addEventListener('click',()=>{const s=terrain.worldToSource(position);if(!(s.y<310||Math.hypot(s.x-128,s.y-423)<115))return;mapSelected=terrain.worldToSource(position).y<310?'harbor':selected;openOverview();mapSelected=terrain.worldToSource(position).y<310?'harbor':selected;overviewDetail();});
function placeLabels(){const target=modules.find(m=>m.id===progress.currentLandmarkId);const guide=$('#world-guide'),beacon=$('#world-beacon');guide.hidden=!target;beacon.hidden=!target;if(target){const q=terrain.project(target.foot),x=view.x+q.x*view.scale,y=view.y+q.y*view.scale;beacon.style.left=x+'px';beacon.style.top=y+'px';beacon.hidden=x<0||x>view.width||y<0||y>view.height;guide.querySelector('span').style.transform='rotate('+Math.atan2(y-view.height*.57,x-view.width*.5)+'rad)';}const cat=projection.project(position),catX=view.x+cat.x*view.scale,catY=view.y+cat.y*view.scale;const occupied=[{left:catX-75*view.scale,right:catX+75*view.scale,top:catY-165*view.scale,bottom:catY+10*view.scale},...[...document.querySelectorAll('.world-task,.world-tools,.world-place,.game-side-left,.game-side-right,#world-stick')].filter(n=>n.getClientRects().length).map(n=>n.getBoundingClientRect())];for(const m of [...modules].sort((a,b)=>(a.id===selected?-1:b.id===selected?1:0))){const b=labelEntries.get(m.id),p=terrain.project(m.foot),x=view.x+p.x*view.scale,y=view.y+p.y*view.scale+28;const access=progress.accessFor(m.id),width=Math.min(190,m.label.length*14+24),r={left:x-width/2,right:x+width/2,top:y-44,bottom:y};const collide=occupied.some(a=>r.left<a.right&&r.right>a.left&&r.top<a.bottom&&r.bottom>a.top);b.hidden=x<40||x>view.width-40||y<60||y>view.height-24||collide||view.scale<.3;if(!b.hidden){b.style.left=x+'px';b.style.top=y+'px';b.className='landmark-label'+(access.canEnter?'':' locked')+(m.id===progress.currentLandmarkId?' current':'');b.textContent=access.revealed?m.label:'尚未揭曉';occupied.push(r);}}}
async function load(){if(delegateRequired()||delegateRegionalScene())return;shell=initializeGameShell({active:'map',mapMode:'25d',onMap:openOverview});const entries=await Promise.all(manifest.modules.map(async m=>{const r=await fetch(new URL(m.url,import.meta.url),{cache:'no-cache'});if(!r.ok)throw Error('地景設定無法載入：'+m.id);return r.json();}));terrain.setModules(entries);landmarkAccessCache.clear();const images=new Map();const specs=[...manifest.atlases];for(const m of entries)if(m.art.override&&!specs.some(a=>a.id==='override-'+m.id))specs.push({id:'override-'+m.id,url:m.art.override});let count=0;await Promise.all(specs.map(async a=>{const image=new Image();image.src=new URL(a.url,import.meta.url).href;await image.decode();images.set(a.id,image);$('#loading-copy').textContent='地景準備中 '+(++count)+' / '+specs.length;}));
 modules=entries.map(m=>{const a=m.art,foot=terrain.sourceToWorld(m);foot.y=terrain.heightAt(foot.x,foot.z)??0;return {...m,label:wisdomNames.get(m.id)||m.label,width:a.width,height:a.height,asset:a.override?'override-'+m.id:a.asset,sourceRect:a.sourceRect,anchor:a.anchor,foot};});
 terrain.setObstacles(modules.filter(m=>m.obstacle?.radius>0).map(m=>({id:m.id,...m.foot,z:m.foot.z-.5,radius:m.obstacle.radius})));
 for(const m of modules){const b=document.createElement('button');b.type='button';b.className='landmark-label';b.addEventListener('click',()=>{stop();select(m.id);});labels.append(b);labelEntries.set(m.id,b);}
 let restored=null;try{restored=JSON.parse(localStorage.getItem(POSITION_KEY)||'null');}catch{}const origin=landmarkAccess(progress.currentLandmarkId||'truth_wheel_ruin')?.approach;if(restored?.version===1&&Number.isFinite(restored.x)&&Number.isFinite(restored.z)&&terrain.isWalkable(restored.x,restored.z)){Object.assign(position,{x:restored.x,z:restored.z,y:terrain.heightAt(restored.x,restored.z)});if(modules.some(m=>m.id===restored.selected))selected=restored.selected;}else if(origin)Object.assign(position,{x:origin.x,z:origin.z,y:origin.height??origin.y??0});
 traveller=createPaintedTraveller(THREE,{host,projection,heightAt:(x,z)=>terrain.heightAt(x,z)??position.y,initialPosition:position,phone:innerWidth<650});traveller.element.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!disposed)fail('小貓暫時無法顯示，請重新載入。');});
 painter=createWorldPainter({background:$('#world-ground'),foreground:$('#world-front'),terrain,modules,images,textureKit:manifest.textures,floraKit:manifest.flora});
 follow();updateQuest();updatePlace();placeActor();
 // First paint belongs to load(), so a failed renderer cannot announce ready
 // and leave an empty green page with working controls.
 const firstDraw=performance.now();
 traveller.update({position,distance:0,moving:false,dt:0,now:firstDraw,displayScale:view.scale});
 traveller.render(firstDraw);painter.draw({view,position,progress,now:firstDraw});placeLabels();
 ready=true;dirty=false;updateWisdomAction();$('#world-loading').hidden=true;document.body.dataset.worldState='ready';stage.focus({preventScroll:true});
 window.SutraZen25DWorld=Object.freeze({getState:()=>({version:manifest.version,ready,position:{...position},moving,blocked,totalDistance,selected,currentBookId:progress.currentBookId,currentLandmarkId:progress.currentLandmarkId,completedIds:progress.completedIds,view:{...view},surface:terrain.sample(position.x,position.z),joystick:joystick.getVector(),actor:traveller.inspect(),painter:painter.inspect(),terrain:terrain.inspect(),overviewOpen:overview.open,modules:modules.map(m=>({id:m.id,label:m.label,bookId:m.bookId,asset:m.asset,sourceRect:m.sourceRect,foot:m.foot,approach:landmarkAccess(m.id)?.approach,canEnter:progress.canEnter(m.id)}))}),openOverview});
 let lastSave=0,lastDraw=firstDraw;
 function tick(now){
  if(disposed||navigating)return;
  try{
   if(document.hidden){lastTime=0;frame=requestAnimationFrame(tick);return;}
   const dt=Math.min(.05,Math.max(0,lastTime?(now-lastTime)/1000:0));lastTime=now;let distance=0;const c=input();
   if(ready&&!document.querySelector('dialog[open]')&&c.magnitude>.001){
    const step=terrain.solveMotion(position,{x:c.x*5.5*dt,z:c.z*5.5*dt});blocked=step.blocked;distance=Math.hypot(step.x-position.x,step.z-position.z);
    if(distance>1e-8){Object.assign(position,{x:step.x,z:step.z,y:step.height});totalDistance+=distance;dirty=true;follow();updatePlace();}
    else if(step.lockedLandmark&&now>statusUntil)toast(progress.lockedReason(step.lockedLandmark));
   }else blocked=false;
   moving=distance>1e-8;traveller.update({position,distance,moving,dt,now,displayScale:view.scale});placeActor();traveller.render(now);
   if(dirty||now-lastDraw>180){painter.draw({view,position,progress,now});placeLabels();dirty=false;lastDraw=now;}
   if(statusUntil&&now>statusUntil){$('#world-status').hidden=true;statusUntil=0;}
   if(moving&&now-lastSave>1500){savePosition();lastSave=now;}
   frame=requestAnimationFrame(tick);
  }catch(error){console.error(error);fail('地景顯示中斷，請重新載入。');}
 }
 frame=requestAnimationFrame(tick);
}
function fail(message){
 disposed=true;ready=false;cancelAnimationFrame(frame);stop();painter?.dispose();traveller?.dispose();
 $('#world-loading').hidden=false;$('#world-loading').replaceChildren();const h=document.createElement('h2');h.textContent=message;
 const retry=document.createElement('button');retry.textContent='重新載入';retry.addEventListener('click',()=>location.reload());
 const back=document.createElement('a');back.href='/play/visual-v2/shelf.html?v=single-painted-world-1#shelf';back.textContent='前往繪本書架';
 $('#world-loading').append(h,retry,back);document.body.dataset.worldState='unavailable';
}
new ResizeObserver(()=>{stop();if(ready){follow();dirty=true;}}).observe(stage);window.visualViewport?.addEventListener('resize',()=>{stop();follow();dirty=true;});
load().catch(error=>{console.error(error);fail('繪本山海暫時無法載入，請重新載入。');});
