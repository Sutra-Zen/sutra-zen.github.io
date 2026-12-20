import * as THREE from 'three';
import {createJoystick} from '../../game3D/joystick.js?v=joy-walk-world-1';
import {journeyFor} from '../../game3D/journey.js?v=singleton-store-20261220-2';
import {createPaintedProjection,createPaintedTraveller} from '../painted-traveller.js?v=title-north-books-1';
import {SCENE as C,terrain,entry,interaction,routeWaypoints,sprites} from './scene.js?v=hires-ruin-1';

const stage=document.querySelector('#painted-stage'),world=document.querySelector('#painted-world'),actor=document.querySelector('#painted-actor'),loading=document.querySelector('#painted-loading'),talk=document.querySelector('#painted-talk'),nearby=document.querySelector('#painted-nearby');
const position={...entry},keys=new Set(),projection=createPaintedProjection();
const assetURLs=Object.fromEntries(Object.entries(C.assets).map(([id,path])=>[id,new URL(path,import.meta.url).href]));
let ready=false,disposed=false,moving=false,blocked=false,lastTime=0,totalDistance=0,overview=false,frame=0,traveller=null;
let view={x:0,y:0,scale:1,width:0,height:0},nearWheel=false,visibleLastFrame=true;
world.style.width=C.width+'px';world.style.height=C.height+'px';
const spriteLayers=sprites.map(sprite=>{
  const element=document.createElement('img');element.className='painted-sprite';element.alt='';element.src=assetURLs[sprite.asset];element.dataset.sprite=sprite.id;
  element.style.width=sprite.width+'px';element.style.height=sprite.width+'px';element.style.left=(sprite.foot.pixel.x-sprite.width*sprite.anchor.x)+'px';element.style.top=(sprite.foot.pixel.y-sprite.width*sprite.anchor.y)+'px';world.append(element);
  return {...sprite,element};
});
const canMove=()=>ready&&!disposed&&!document.hidden&&!document.querySelector('dialog[open]');
const joystick=createJoystick({host:document.querySelector('#painted-movement'),enabled:canMove,onStart:()=>{overview=false;},label:'拖曳圓盤行走，也可使用方向鍵或 W A S D。'});
const keyMap={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down'};
const inputTarget=node=>Boolean(node?.closest?.('input,textarea,select,button,a,[contenteditable="true"]'));
function stop(){keys.clear();joystick.stop();moving=false;}
window.addEventListener('keydown',event=>{if(!keyMap[event.code]||!canMove()||inputTarget(event.target)||event.ctrlKey||event.altKey||event.metaKey)return;event.preventDefault();overview=false;keys.add(event.code);});
window.addEventListener('keyup',event=>{if(keyMap[event.code])keys.delete(event.code);});
window.addEventListener('blur',stop);document.addEventListener('visibilitychange',stop);document.addEventListener('focusin',event=>{if(inputTarget(event.target))stop();});
stage.addEventListener('pointerdown',event=>{if(!event.target.closest('button,a,.sz-joystick'))stage.focus({preventScroll:true});});
function input(){const down=new Set([...keys].map(k=>keyMap[k])),stick=joystick.getVector();let x=Number(down.has('right'))-Number(down.has('left'))+stick.x,z=Number(down.has('down'))-Number(down.has('up'))-stick.y;const length=Math.hypot(x,z);if(length>1){x/=length;z/=length;}return {x,z,magnitude:Math.min(1,length)};}
function updateView(){
  const width=stage.clientWidth,height=stage.clientHeight,portrait=width<height,foot=projection.project(position);
  // Portrait pans a 1:1 logical scene instead of shrinking the landscape to a
  // card. On tablet the whole scene stays visible, with fixed camera direction.
  const fit=Math.min(width/C.width,height/C.height),scale=portrait&&!overview?Math.max(fit,.88,height/C.height):fit;
  const extentX=C.width*scale,extentY=C.height*scale,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const x=extentX<=width?(width-extentX)/2:clamp(width*.50-foot.x*scale,width-extentX,0);
  const y=extentY<=height?(height-extentY)/2:clamp(height*.60-foot.y*scale,height-extentY,0);
  view={width,height,scale,x,y};world.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';traveller?.setDisplayScale(scale);
}
function placeActor(){
  const foot=traveller.getProjectedFoot();actor.style.transform='translate('+foot.x+'px,'+foot.y+'px)';
  // Compare camera-space foot depth, not elevated screen Y. A high terrace
  // must not suddenly put the traveller behind a foreground pillar.
  const depth=(p)=>p.z*projection.cos+p.y*projection.sin;
  for(const sprite of spriteLayers){const behind=depth(position)<depth(sprite.foot);sprite.element.style.zIndex=behind?'3':'1';sprite.element.dataset.depth=behind?'front':'back';}
}
function updateInteraction(){
  nearWheel=Math.hypot(position.x-interaction.x,position.z-interaction.z)<=1.15&&Math.abs(position.y-interaction.y)<.1;
  talk.disabled=!nearWheel;talk.textContent=nearWheel?'與旅人對話':'走近法輪';
  nearby.textContent=nearWheel?'已到法輪前，可以接續旅程。':position.y>.4?'走上高台，來到法輪前。':'沿小徑繞過斷柱，走上石階。';stage.dataset.nearWheel=String(nearWheel);
}
talk.addEventListener('click',()=>{stop();updateInteraction();if(!nearWheel)return;const next=journeyFor('four-truths');window.SutraZenGameMusic?.prepareNavigation?.();location.assign(next.href);});
document.querySelector('[data-painted-overview]').addEventListener('click',event=>{stop();overview=!overview;event.currentTarget.textContent=overview?'跟隨小貓':'完整構圖';updateView();stage.focus({preventScroll:true});});
document.querySelector('[data-painted-reset]').addEventListener('click',()=>{stop();Object.assign(position,entry);totalDistance=0;blocked=false;overview=false;document.querySelector('[data-painted-overview]').textContent='完整構圖';traveller?.reset(position);if(traveller){placeActor();traveller.render(performance.now());}updateView();updateInteraction();stage.focus({preventScroll:true});});
new ResizeObserver(()=>{stop();updateView();}).observe(stage);window.visualViewport?.addEventListener('resize',()=>{stop();updateView();});
async function start(){
  await Promise.all(Object.entries(assetURLs).map(async([id,url])=>{const image=new Image();image.src=url;await image.decode();const expected=C.nativeSizes[id];if(image.naturalWidth!==expected[0]||image.naturalHeight!==expected[1])throw Error('圖層尺寸不符：'+id);}));
  if(!terrain.isWalkable(position.x,position.z,C.footRadius))throw Error('入口不在安全小徑上。');
  traveller=createPaintedTraveller(THREE,{host:actor,projection,heightAt:(x,z)=>terrain.sample(x,z).height,initialPosition:position,phone:stage.clientWidth<650});
  traveller.element.addEventListener('webglcontextlost',event=>{event.preventDefault();stop();disposed=true;cancelAnimationFrame(frame);showError('角色繪圖暫時中斷，請重新載入預覽。');});
  ready=true;placeActor();updateView();updateInteraction();traveller.render(0);loading.hidden=true;document.body.dataset.previewState='ready';stage.focus({preventScroll:true});
  window.SutraZen25D=Object.freeze({getState:()=>({version:'hires-ruin-1',ready,position:{...position},projectedFoot:projection.project(position),moving,blocked,totalDistance,nearWheel,view:{...view},joystick:joystick.getVector(),actor:traveller.inspect(),terrain:terrain.inspect(),surface:terrain.sample(position.x,position.z,{radius:C.footRadius}),sprites:spriteLayers.map(s=>({id:s.id,foot:s.foot,depth:s.element.dataset.depth})),routeWaypoints,source:{assets:assetURLs,nativeSizes:C.nativeSizes,newPurposeDrawnModules:true}}),reset:()=>document.querySelector('[data-painted-reset]').click()});
  function tick(now){
    if(disposed)return;frame=requestAnimationFrame(tick);if(document.hidden){visibleLastFrame=false;return;}if(!visibleLastFrame){lastTime=now;visibleLastFrame=true;}
    const dt=Math.max(0,Math.min(.05,lastTime?(now-lastTime)/1000:0));lastTime=now;let distance=0;const control=input();
    if(canMove()&&control.magnitude>.0001){const solved=terrain.solveMotion(position,{x:control.x*C.speed*dt,z:control.z*C.speed*dt});blocked=solved.blocked;distance=Math.hypot(solved.x-position.x,solved.z-position.z);if(distance>1e-8){Object.assign(position,{x:solved.x,z:solved.z,y:solved.height});totalDistance+=distance;}}
    else blocked=false;
    moving=distance>1e-8;traveller.update({position,distance,moving,dt,now,displayScale:view.scale});placeActor();if(moving){updateView();updateInteraction();}traveller.render(now);stage.dataset.moving=String(moving);
  }
  frame=requestAnimationFrame(tick);
}
function showError(message){loading.hidden=false;loading.replaceChildren();const p=document.createElement('p');p.textContent=message;const retry=document.createElement('button');retry.type='button';retry.textContent='重新載入';retry.addEventListener('click',()=>location.reload());const back=document.createElement('a');back.href='../../game/';back.textContent='回到原遊戲';loading.append(p,retry,back);document.body.dataset.previewState='unavailable';}
start().catch(error=>{console.error(error);showError('法輪遺跡暫時無法載入。'+error.message);});
