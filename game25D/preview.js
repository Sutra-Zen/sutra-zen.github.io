import * as THREE from 'three';
import {createKitten} from '../game3D/kitten.js?v=dot-eyes-1';
import {applyArtCharacters} from '../game3D/art-study/characters.js?v=joy-walk-world-1';
import {applyArtMaterials} from '../game3D/art-study/materials.js?v=joy-walk-world-1';
import {createActorShadow} from '../game3D/art-study/actor-shadow.js?v=joy-walk-world-1';
import {createWalkCycle} from '../game3D/walk-cycle.js?v=joy-walk-world-1';
import {createJoystick} from '../game3D/joystick.js?v=joy-walk-world-1';
import {journeyFor} from '../game3D/journey.js?v=singleton-store-20261220-2';
import {RUIN_CONFIG as C,solveRuinMotion,isWalkable,routeWaypoints} from './ruin-ground.js?v=painted-ruin-1';

const stage=document.querySelector('#painted-stage'),world=document.querySelector('#painted-world'),actor=document.querySelector('#painted-actor'),foreground=document.querySelector('#painted-foreground'),loading=document.querySelector('#painted-loading'),talk=document.querySelector('#painted-talk'),nearby=document.querySelector('#painted-nearby');
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),position={...C.entry},keys=new Set();
let disposed=false,ready=false,lastTime=0,totalDistance=0,blocked=false,moving=false,overview=false,frame=0,view={x:0,y:0,scale:1,width:0,height:0},visibleLastFrame=true;
const sourceURL=C.sourceURL||new URL(C.sourcePath,import.meta.url).href;
world.style.width=C.crop.width+'px';world.style.height=C.crop.height+'px';
const background=document.querySelector('.painted-background');
const paint=node=>{node.style.backgroundImage='url("'+sourceURL+'")';node.style.backgroundPosition=(-C.crop.x)+'px '+(-C.crop.y)+'px';node.style.backgroundSize=C.sourceSize.width+'px '+C.sourceSize.height+'px';};paint(background);
const columns=C.pillarOccluders.map(column=>{
  const element=document.createElement('div');element.className='painted-occluder';element.dataset.occluder=column.id;
  element.style.clipPath='polygon('+column.polygon.map(([x,y])=>x+'px '+y+'px').join(',')+')';paint(element);foreground.append(element);
  return {...column,element};
});
const modalOpen=()=>Boolean(document.querySelector('dialog[open]'));
const canMove=()=>ready&&!disposed&&!document.hidden&&!modalOpen();
const joystick=createJoystick({host:document.querySelector('#painted-movement'),enabled:canMove,onStart:()=>{overview=false;},label:'拖曳圓盤讓小貓行走；也可使用方向鍵或 W A S D。'});
function stop(){keys.clear();joystick.stop();moving=false;}
const keyMap={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down'};
const inputTarget=node=>Boolean(node?.closest?.('input,textarea,select,button,a,[contenteditable="true"]'));
window.addEventListener('keydown',event=>{
  if(!keyMap[event.code]||!canMove()||inputTarget(event.target)||event.ctrlKey||event.altKey||event.metaKey)return;
  event.preventDefault();overview=false;keys.add(event.code);
});
window.addEventListener('keyup',event=>{if(keyMap[event.code])keys.delete(event.code);});
window.addEventListener('blur',stop);document.addEventListener('visibilitychange',stop);
document.addEventListener('focusin',event=>{if(inputTarget(event.target))stop();});
stage.addEventListener('pointerdown',event=>{if(!event.target.closest('button,a,.sz-joystick'))stage.focus({preventScroll:true});});
function input(){
  const down=new Set([...keys].map(k=>keyMap[k])),stick=joystick.getVector();
  let x=Number(down.has('right'))-Number(down.has('left'))+stick.x,y=Number(down.has('up'))-Number(down.has('down'))+stick.y;
  const length=Math.hypot(x,y);if(length>1){x/=length;y/=length;}
  return {x,y,magnitude:Math.min(1,length)};
}
function updateWorldTransform(instant=false){
  const width=stage.clientWidth,height=stage.clientHeight,portrait=width<height;
  // Landscape keeps the complete provisional composition. Portrait keeps the
  // traveller readable and follows only by translation; the view never rotates.
  const scale=portrait&&!overview?Math.max(width/C.crop.width,height/C.crop.height,2.65):Math.min(width/C.crop.width,height/C.crop.height);
  const extentX=C.crop.width*scale,extentY=C.crop.height*scale;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const x=extentX<=width?(width-extentX)/2:clamp(width*.5-position.x*scale,width-extentX,0);
  const y=extentY<=height?(height-extentY)/2:clamp(height*.58-position.y*scale,height-extentY,0);
  view={width,height,scale,x,y};world.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
}
function placeActor(){
  actor.style.transform='translate('+position.x+'px,'+position.y+'px)';
  for(const column of columns){const behind=position.y<column.footBaseY;column.element.style.zIndex=behind?'3':'1';column.element.dataset.depth=behind?'front':'back';}
}
function updateInteraction(){
  const distance=Math.hypot(position.x-C.interactionPoint.x,position.y-C.interactionPoint.y);
  const near=distance<=C.nearRadius;
  talk.disabled=!near;
  talk.textContent=near?'與旅人對話':'走近法輪';
  nearby.textContent=near?'已到法輪前，準備接續旅程。':'循著石徑，繞過石柱，走到法輪前。';
  stage.dataset.nearWheel=String(near);return near;
}
talk.addEventListener('click',()=>{
  stop();if(!updateInteraction())return;
  const entry=journeyFor('four-truths');window.SutraZenGameMusic?.prepareNavigation?.();location.assign(entry.href);
});
document.querySelector('[data-painted-overview]').addEventListener('click',()=>{stop();overview=!overview;updateWorldTransform(true);stage.focus({preventScroll:true});});
document.querySelector('[data-painted-reset]').addEventListener('click',()=>{stop();Object.assign(position,C.entry);totalDistance=0;overview=false;gait?.reset();placeActor();updateWorldTransform(true);updateInteraction();stage.focus({preventScroll:true});});
new ResizeObserver(()=>{stop();updateWorldTransform(true);}).observe(stage);
window.visualViewport?.addEventListener('resize',()=>{stop();updateWorldTransform(true);});

let renderer=null,scene=null,camera=null,kitten=null,gait=null,shadow=null,artCharacters=null,artMaterials=null;
const canvasSize={width:60,height:76},pixelsPerWorldUnit=18;
async function start(){
  const image=new Image();image.src=sourceURL;await image.decode();
  if(image.naturalWidth!==C.sourceSize.width||image.naturalHeight!==C.sourceSize.height)throw Error('場景原圖尺寸不符，請重新載入。');
  if(!isWalkable(position.x,position.y,3.5))throw Error('入口不在安全石徑上。');
  renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(canvasSize.width*3,canvasSize.height*3,false);
  renderer.domElement.style.width=canvasSize.width+'px';renderer.domElement.style.height=canvasSize.height+'px';renderer.domElement.setAttribute('aria-hidden','true');
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=1;
  renderer.setClearColor(0x000000,0);renderer.shadowMap.enabled=false;actor.append(renderer.domElement);
  scene=new THREE.Scene();
  camera=new THREE.OrthographicCamera(-1.65,1.65,2.09,-2.09,.1,40);camera.position.set(0,6,10);camera.lookAt(0,1.07,0);camera.updateMatrixWorld();
  const foot=new THREE.Vector3(0,0,0).project(camera);renderer.domElement.style.left=(-(foot.x*.5+.5)*canvasSize.width)+'px';renderer.domElement.style.top=(-(1-(foot.y*.5+.5))*canvasSize.height)+'px';
  scene.add(new THREE.HemisphereLight('#fff6d9','#58724f',2.3));
  const sun=new THREE.DirectionalLight('#fff0c5',2.6);sun.position.set(-4,8,6);scene.add(sun,sun.target);
  const fill=new THREE.DirectionalLight('#bfe0d4',.65);fill.position.set(4,2,4);scene.add(fill);
  kitten=createKitten(THREE);kitten.rotation.y=.22;scene.add(kitten);
  artCharacters=applyArtCharacters(THREE,{kitten,companionGroup:null});
  artMaterials=applyArtMaterials(THREE,{scene,kitten,world:null,ruin:null,companionGroup:null,phone:stage.clientWidth<650});
  const artInfo={characters:artCharacters.inspect(),materials:artMaterials.inspect()};
  gait=createWalkCycle(THREE,{kitten,strideLength:1.65,lift:.22,lockFeet:false});
  kitten.traverse(node=>{if(node.isMesh){node.castShadow=false;node.receiveShadow=false;}});
  shadow=createActorShadow(THREE,{scene,renderer,sun,companionGroup:kitten,phone:stage.clientWidth<650});
  renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();stop();disposed=true;cancelAnimationFrame(frame);showError('角色繪圖暫時中斷，請重新載入預覽。');});
  placeActor();updateWorldTransform(true);updateInteraction();ready=true;loading.hidden=true;document.body.dataset.previewState='ready';stage.focus({preventScroll:true});
  let lastDraw=-Infinity,draws=0;
  function tick(now){
    if(disposed)return;frame=requestAnimationFrame(tick);
    if(document.hidden){visibleLastFrame=false;return;}
    if(!visibleLastFrame){lastTime=now;visibleLastFrame=true;}
    const dt=Math.max(0,Math.min(.05,lastTime?(now-lastTime)/1000:0));lastTime=now;
    let travelled=0;const control=input();
    if(canMove()&&control.magnitude>.0001){
      const step={x:control.x*52*dt,y:-control.y*52*.72*dt};
      const solved=solveRuinMotion(position,step,{radius:3.5});blocked=solved.blocked;
      travelled=Math.hypot(solved.x-position.x,(solved.y-position.y)/.72);
      if(travelled>1e-7){
        Object.assign(position,{x:solved.x,y:solved.y});totalDistance+=travelled;
        const yaw=Math.atan2(control.x,-control.y),angle=THREE.MathUtils.euclideanModulo(yaw-kitten.rotation.y+Math.PI,Math.PI*2)-Math.PI;
        kitten.rotation.y+=angle*Math.min(1,dt*14);placeActor();updateWorldTransform();updateInteraction();
      }
    }else blocked=false;
    moving=travelled>1e-7;
    const gaitChanged=gait.update({distance:travelled/pixelsPerWorldUnit,moving,dt});
    if(moving||gaitChanged||now-lastDraw>250){
      shadow.tick(now,moving||gaitChanged);scene.getObjectByName('actual moving-kitten ground shadow').position.y=.008;
      renderer.render(scene,camera);lastDraw=now;draws++;
    }
    stage.dataset.moving=String(moving);
  }
  window.SutraZen25D=Object.freeze({
    getState:()=>({version:'painted-ruin-1',ready,position:{...position},moving,blocked,totalDistance,view:{...view},camera:{fixed:true,yaw:0,quaternion:camera.quaternion.toArray()},joystick:joystick.getVector(),gait:gait.inspect(),shadow:shadow.inspect(),nearWheel:Math.hypot(position.x-C.interactionPoint.x,position.y-C.interactionPoint.y)<=C.nearRadius,occluders:columns.map(column=>({id:column.id,footBaseY:column.footBaseY,depth:column.element.dataset.depth,polygon:column.polygon})),source:{path:C.sourcePath,crop:C.crop,provenance:C.provenance},art:artInfo,render:{draws,triangles:renderer.info.render.triangles},routeWaypoints}),
    reset:()=>document.querySelector('[data-painted-reset]').click(),
  });
  frame=requestAnimationFrame(tick);
}
function showError(message){
  loading.hidden=false;loading.replaceChildren();const p=document.createElement('p');p.textContent=message;
  const retry=document.createElement('button');retry.type='button';retry.textContent='重新載入';retry.addEventListener('click',()=>location.reload());
  const back=document.createElement('a');back.href='../game/';back.textContent='回到原遊戲';loading.append(p,retry,back);
  document.body.dataset.previewState='unavailable';
}
start().catch(error=>{console.error(error);showError('法輪遺跡暫時無法載入。'+error.message);});
