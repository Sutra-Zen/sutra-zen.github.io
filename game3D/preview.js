import * as THREE from 'three';
import {OrbitControls} from './vendor/OrbitControls.js';
import {createWorld} from './world.js?v=preview-1';
import {createRuin} from './ruin.js?v=preview-1';
import {createKitten} from './kitten.js?v=dot-eyes-1';
import {createRunningKitten} from './running-kitten.js?v=running-kitten-1';
import {LANDMARKS,WORLD} from '../play/worldmap-v4/data.js?v=city-detail-1';
import {initializeGameShell} from '../play/game-shell.js?v=city-detail-1';
import {journeyFor,MAINLINE_URL} from './journey.js?v=city-detail-1';

const DESCRIPTIONS={
  truth_wheel_ruin:{title:'法輪遺跡',kicker:'第一站 · 四聖諦',copy:'小貓在法輪旁等你，一起走近旅程的起點。',height:5.7},
  aggregates_lake:{title:'苦諦・五陰湖',kicker:'四諦之地 · 五陰',copy:'石頭與草叢圍著清澈的湖水，在岸邊停一停。',height:2.2},
  recollection_lighthouse:{title:'六念燈塔',kicker:'修學海岸 · 六念',copy:'循著木棧道走向海邊，燈室為旅人留下一點暖光。',height:6.4},
};
export async function startPreview({unavailable,artStudy=false}){
  const host=document.querySelector('#p3d-canvas-host'),stage=document.querySelector('#p3d-stage');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone=matchMedia('(max-width:650px)').matches;
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,phone?1.5:1.8));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','立體山海。拖曳旋轉、雙指或滑鼠滾輪縮放，也可使用旁邊的鏡頭按鈕。');
  host.append(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color('#b8ded9');
  scene.fog=new THREE.Fog('#b8ded9',240,780);
  const camera=new THREE.PerspectiveCamera(40,1,.12,1500);
  const controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true;controls.dampingFactor=.075;controls.rotateSpeed=.52;controls.zoomSpeed=.72;controls.panSpeed=.62;
  controls.minDistance=7;controls.maxDistance=650;controls.minPolarAngle=.18;controls.maxPolarAngle=1.43;
  controls.touches.ONE=THREE.TOUCH.ROTATE;controls.touches.TWO=THREE.TOUCH.DOLLY_PAN;
  controls.mouseButtons.LEFT=THREE.MOUSE.ROTATE;controls.mouseButtons.MIDDLE=THREE.MOUSE.DOLLY;controls.mouseButtons.RIGHT=THREE.MOUSE.PAN;
  scene.add(new THREE.HemisphereLight('#e3f4ff','#c6b685',2.1));
  const sun=new THREE.DirectionalLight('#fff0d0',3.05);sun.castShadow=true;
  sun.shadow.mapSize.set(phone?1024:2048,phone?1024:2048);sun.shadow.normalBias=.045;sun.shadow.bias=-.00018;sun.shadow.radius=4;
  sun.shadow.camera.near=1;sun.shadow.camera.far=320;scene.add(sun,sun.target);
  const fill=new THREE.DirectionalLight('#c8e6e8',1.0);fill.position.set(-30,30,-35);scene.add(fill);
  const world=createWorld(THREE);scene.add(world.group);
  const source=new Map(LANDMARKS.map(mark=>[mark.id,mark]));
  const descriptions={...DESCRIPTIONS};
  const anchor=id=>{const s=source.get(id),h=world.anchors[id].y;return new THREE.Vector3((s.x-WORLD.width/2)/10,h,(s.y-WORLD.height/2)/10);};
  const ruinAnchor=anchor('truth_wheel_ruin');
  const ruin=createRuin(THREE);ruin.position.copy(ruinAnchor);scene.add(ruin);
  const kitten=createKitten(THREE);kitten.position.copy(ruinAnchor).add(new THREE.Vector3(2.4,0,1.2));
  kitten.rotation.y=-.11;scene.add(kitten);
  const companion=createRunningKitten(THREE),companionGroup=companion.group;
  scene.add(companionGroup);
  let artPresentation=null,artEnvironment=null,artMaterials=null,artCharacters=null,artActorShadow=null,artLandmarks=null,createActorShadow=null;
  if(artStudy){
    const [{createArtPresentation},{createArtEnvironment},{applyArtMaterials},characters,shadow,landmarkModule]=await Promise.all([
      import('./art-study/presentation.js?v=full-world-1'),
      import('./art-study/environment.js?v=full-world-1'),
      import('./art-study/materials.js?v=full-world-1'),
      import('./art-study/characters.js?v=full-world-1'),
      import('./art-study/actor-shadow.js?v=full-world-1'),
      import('./art-study/landmarks.js?v=full-world-1'),
    ]);
    artLandmarks=landmarkModule.createWorldLandmarks(THREE,{world,landmarks:LANDMARKS,phone});
    scene.add(artLandmarks.group);Object.assign(world.anchors,artLandmarks.anchors);Object.assign(descriptions,artLandmarks.descriptions);
    artCharacters=characters.applyArtCharacters(THREE,{kitten,companionGroup});
    createActorShadow=shadow.createActorShadow;
    artMaterials=applyArtMaterials(THREE,{scene,world,ruin,kitten,companionGroup,phone});
    artEnvironment=createArtEnvironment(THREE,{scene,world,ruinAnchor,phone});
    scene.add(artEnvironment.group);
    artPresentation=createArtPresentation(THREE,{scene,renderer,sun,fill,phone});
  }
  // The new four-legged companion trots beside the original stationary traveller.
  // A local route keeps both characters clear of the stone wheel and approach.
  const companionRoute={center:ruinAnchor.clone().add(new THREE.Vector3(4.4,-.045,3.55)),radiusX:.85,radiusZ:.85};
  const companionSpeed=.8333333333;
  let companionAngle=.15,companionTime=0,companionLastNow=null,companionRunning=false,companionReduced=reduced;
  const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
  motionPreference.addEventListener('change',event=>{companionReduced=event.matches;companionLastNow=null;});
  // Keep the world shadow map cached. This moving contact shadow cannot leave
  // a frozen silhouette behind or require re-rendering distant trees every frame.
  companionGroup.traverse(node=>{if(node.isMesh){node.castShadow=false;node.receiveShadow=true;}});
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=128;
  const shadowContext=shadowCanvas.getContext('2d'),gradient=shadowContext.createRadialGradient(64,64,8,64,64,63);
  gradient.addColorStop(0,'rgba(47,45,22,.28)');gradient.addColorStop(.55,'rgba(47,45,22,.16)');gradient.addColorStop(1,'rgba(47,45,22,0)');
  shadowContext.fillStyle=gradient;shadowContext.fillRect(0,0,128,128);
  const contactShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.0),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false,toneMapped:false}));
  contactShadow.name='running-kitten-contact-shadow';contactShadow.rotation.x=-Math.PI/2;contactShadow.position.y=-.006;contactShadow.renderOrder=1;companionGroup.add(contactShadow);
  if(artStudy)artActorShadow=createActorShadow(THREE,{scene,renderer,sun,companionGroup,phone});
  function animateCompanion(now){
    const delta=companionLastNow===null?0:Math.min(.05,Math.max(0,(now-companionLastNow)/1000));companionLastNow=now;
    companionRunning=!companionReduced&&camera.position.distanceTo(companionGroup.position)<75;
    if(companionRunning){
      companionTime+=delta;
      const tangentLength=Math.hypot(companionRoute.radiusX*Math.sin(companionAngle),companionRoute.radiusZ*Math.cos(companionAngle));
      companionAngle=(companionAngle+delta*companionSpeed/tangentLength)%(Math.PI*2);
    }
    companionGroup.position.set(companionRoute.center.x+Math.cos(companionAngle)*companionRoute.radiusX,companionRoute.center.y,companionRoute.center.z+Math.sin(companionAngle)*companionRoute.radiusZ);
    companionGroup.rotation.y=Math.atan2(-companionRoute.radiusX*Math.sin(companionAngle),companionRoute.radiusZ*Math.cos(companionAngle));
    companionGroup.updateMatrixWorld(true);companion.tick(companionTime,companionRunning);
  }
  const headRig=kitten.getObjectByName('kitten-head-pose');
  const headSurface=kitten.getObjectByName('sculpted continuous cheek-and-chin head');
  const ears=['kitten-ear-left','kitten-ear-right'].map(name=>kitten.getObjectByName(name));
  // Fixed attention poses turn the actual head/ears. Orbiting never makes the
  // painted eyes track the camera or slide independently across the face.
  const attention={
    overview:{pitch:0,yaw:.04,tilt:-.04,ear:-.02},
    explore:{pitch:.015,yaw:.12,tilt:-.08,ear:-.04},
    close:{pitch:-.025,yaw:.05,tilt:-.11,ear:.025},
    aggregates_lake:{pitch:.045,yaw:-.25,tilt:.035,ear:-.065},
    recollection_lighthouse:{pitch:-.035,yaw:-.32,tilt:-.045,ear:-.08},
  };
  let headGoal=attention.overview,headMoving=false,headTime=performance.now();
  function aimHead(name,instant=false){
    const next=attention[name];if(!next)return;headGoal=next;
    if(instant||reduced){headRig.rotation.set(next.pitch,next.yaw,next.tilt);ears.forEach((ear,i)=>ear.rotation.y=next.ear+(i?-.018:.018));headMoving=false;}
    else headMoving=true;
  }
  function animateHead(now){
    if(!headMoving)return;const alpha=1-Math.exp(-Math.max(0,now-headTime)/150);
    const step=(at,to)=>Math.abs(to-at)<.0002?to:THREE.MathUtils.lerp(at,to,alpha);
    headRig.rotation.x=step(headRig.rotation.x,headGoal.pitch);headRig.rotation.y=step(headRig.rotation.y,headGoal.yaw);headRig.rotation.z=step(headRig.rotation.z,headGoal.tilt);
    ears.forEach((ear,i)=>ear.rotation.y=step(ear.rotation.y,headGoal.ear+(i?-.018:.018)));
    const delta=Math.abs(headRig.rotation.x-headGoal.pitch)+Math.abs(headRig.rotation.y-headGoal.yaw)+Math.abs(headRig.rotation.z-headGoal.tilt)+ears.reduce((sum,ear,i)=>sum+Math.abs(ear.rotation.y-(headGoal.ear+(i?-.018:.018))),0);
    if(delta<.0005){headMoving=false;renderer.shadowMap.needsUpdate=true;}
  }
  aimHead('overview',true);
  for(const object of [ruin,kitten])object.traverse(node=>{if(node.isMesh){node.castShadow=true;node.receiveShadow=true;}});
  // Invisible broad hit volumes make touch selection forgiving without replacing models.
  const hitGeometry=new THREE.SphereGeometry(1,12,8),hitMaterial=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,colorWrite:false});
  const isLake=id=>['aggregates_lake','senses_lake','confidence_lagoon','endeavor_boathouse','wholesome_lake','jhana_water_garden'].includes(id);
  const hitTargets=Object.keys(descriptions).map(id=>{const hit=new THREE.Mesh(hitGeometry,hitMaterial);hit.position.copy(anchor(id));hit.position.y+=isLake(id)?.3:2.2;hit.scale.setScalar(id==='aggregates_lake'?6:(isLake(id)?5:3.4));hit.userData.landmarkId=id;scene.add(hit);return hit;});
  let selected='truth_wheel_ruin',view='overview',tween=null,frame=0,lastVisible=true,disposed=false;
  const projected=new THREE.Vector3(),raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2(),clock=new THREE.Clock();
  const labelHost=document.querySelector('#p3d-labels'),labels=new Map();
  for(const [id,description]of Object.entries(descriptions)){
    const button=document.createElement('button');button.type='button';button.className='p3d-label';button.dataset.landmark=id;
    button.textContent=description.title;let press=null;
    button.addEventListener('pointerdown',event=>{press={x:event.clientX,y:event.clientY,moved:false};});
    button.addEventListener('pointermove',event=>{if(press&&Math.hypot(event.clientX-press.x,event.clientY-press.y)>8)press.moved=true;});
    button.addEventListener('click',event=>{if(event.detail!==0&&press?.moved){event.preventDefault();press=null;return;}press=null;selectLandmark(id);});
    labelHost.append(button);labels.set(id,button);
  }
  const shell=initializeGameShell({active:'map',onMap:()=>showOverview()});
  document.querySelector('[data-game-nav="map"]').href=new URL(artStudy?'./art-study/':'./',import.meta.url).href;
  const primary=document.createElement('div');primary.className='p3d-journey';
  const continueButton=document.createElement('button');continueButton.type='button';continueButton.textContent='接續原有主線';
  continueButton.addEventListener('click',()=>location.assign(MAINLINE_URL));primary.append(continueButton);shell.mountMapControls({primary});
  let placePicker=null;
  if(artStudy){
    const field=document.createElement('label');field.className='p3d-place-picker';field.textContent='全圖地標';
    placePicker=document.createElement('select');placePicker.setAttribute('aria-label','選擇全圖地標並靠近');
    for(const [id,description]of Object.entries(descriptions)){const option=document.createElement('option');option.value=id;option.textContent=description.title;placePicker.append(option);}
    placePicker.addEventListener('change',()=>selectLandmark(placePicker.value));field.append(placePicker);document.querySelector('.p3d-places').append(field);
  }
  function updateCard(){
    const description=descriptions[selected],bookId=source.get(selected).bookId,entry=bookId?journeyFor(bookId):{status:'選擇地標後，可接續原有的對話與閱讀。',label:'接續原有主線',href:MAINLINE_URL,access:{status:'overview'}};
    document.querySelector('.p3d-kicker').textContent=description.kicker;
    document.querySelector('#p3d-place-title').textContent=description.title;
    document.querySelector('#p3d-place-copy').textContent=description.copy;
    document.querySelector('#p3d-access').textContent=entry.status;
    const link=document.querySelector('#p3d-enter');link.textContent=entry.label;link.href=entry.href;
    link.dataset.book=source.get(selected).bookId;link.dataset.access=entry.access.status;
    for(const [id,button]of labels)button.setAttribute('aria-pressed',String(id===selected));
    for(const button of document.querySelectorAll('[data-place]'))button.setAttribute('aria-pressed',String(button.dataset.place===selected));
    if(placePicker)placePicker.value=selected;
    document.body.dataset.selectedLandmark=selected;
  }
  function shadowFocus(center,wide=false){
    const extent=wide?112:22;
    sun.target.position.copy(center);sun.position.copy(center).add(new THREE.Vector3(-58,95,62));
    Object.assign(sun.shadow.camera,{left:-extent,right:extent,top:extent,bottom:-extent});sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.needsUpdate=true;renderer.shadowMap.needsUpdate=true;
  }
  function setViewName(name){view=name;if(name!=='custom')aimHead(name==='landmark'?selected:name);document.body.dataset.cameraView=name;for(const button of document.querySelectorAll('[data-view]'))button.setAttribute('aria-pressed',String(button.dataset.view===name));}
  function cancelTween(){if(!tween)return;tween=null;controls.enabled=true;controls.enableDamping=true;}
  function moveTo(position,target,name,{instant=false}={}){
    cancelTween();setViewName(name);controls.enableDamping=false;controls.update();
    if(instant||reduced){camera.position.copy(position);controls.target.copy(target);camera.lookAt(target);controls.update();controls.enableDamping=true;return;}
    tween={from:camera.position.clone(),to:position.clone(),fromTarget:controls.target.clone(),toTarget:target.clone(),start:performance.now(),duration:1050};controls.enabled=false;
  }
  function overviewPosition(){
    const aspect=camera.aspect,tan=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)),dir=new THREE.Vector3(0,artStudy?1.35:.9,1).normalize();
    const up=new THREE.Vector3(0,dir.z,-dir.y),center=new THREE.Vector3(0,0,0);let distance=0;
    for(const x of [-85,85])for(const y of [0,7])for(const z of [-44,46]){
      const v=new THREE.Vector3(x,y,z);distance=Math.max(distance,v.dot(dir)+Math.max(Math.abs(x)/(tan*aspect),Math.abs(v.dot(up))/tan));
    }
    return {position:center.clone().addScaledVector(dir,distance*(artStudy?1.06:1.17)),target:center};
  }
  function showOverview(instant=false){const fit=overviewPosition();shadowFocus(fit.target,true);moveTo(fit.position,fit.target,'overview',{instant});}
  function ruinView(close=false,instant=false){
    selected='truth_wheel_ruin';updateCard();const target=ruinAnchor.clone().add(new THREE.Vector3(1.0,2.25,.45));
    const offset=close?new THREE.Vector3(9.2,5.1,10.3):new THREE.Vector3(10.8,12.5,20.8);
    // Frame the wheel and both full bodies above the phone information card.
    // Exploration keeps its original distance and composition.
    if(close){target.add(new THREE.Vector3(.822,-1.22,-.13));offset.multiplyScalar(1.28);}
    if(camera.aspect<.8)offset.multiplyScalar(close?1.14:1.1);
    shadowFocus(ruinAnchor);moveTo(target.clone().add(offset),target,close?'close':'explore',{instant});
  }
  function selectLandmark(id){
    if(!descriptions[id])return;
    if(id==='truth_wheel_ruin'){ruinView(false);return;}
    selected=id;updateCard();const target=anchor(id).add(new THREE.Vector3(0,id==='aggregates_lake'?.5:2,0));
    const offset=id==='aggregates_lake'?new THREE.Vector3(12,17,20):new THREE.Vector3(11,10,18);
    if(camera.aspect<.8)offset.multiplyScalar(1.15);
    shadowFocus(target);moveTo(target.clone().add(offset),target,'landmark');
  }
  function zoom(factor){cancelTween();const offset=camera.position.clone().sub(controls.target),distance=THREE.MathUtils.clamp(offset.length()*factor,controls.minDistance,controls.maxDistance);camera.position.copy(controls.target).add(offset.setLength(distance));setViewName('custom');controls.update();}
  for(const button of document.querySelectorAll('[data-view]'))button.addEventListener('click',()=>button.dataset.view==='overview'?showOverview():ruinView(button.dataset.view==='close'));
  for(const button of document.querySelectorAll('[data-place]'))button.addEventListener('click',()=>selectLandmark(button.dataset.place));
  for(const button of document.querySelectorAll('[data-zoom]'))button.addEventListener('click',()=>zoom(button.dataset.zoom==='in'?.82:1.22));
  for(const button of document.querySelectorAll('[data-turn]'))button.addEventListener('click',()=>{cancelTween();const offset=camera.position.clone().sub(controls.target).applyAxisAngle(new THREE.Vector3(0,1,0),button.dataset.turn==='left'?-.24:.24);camera.position.copy(controls.target).add(offset);setViewName('custom');controls.update();});
  document.querySelector('[data-north]').addEventListener('click',()=>showOverview());
  controls.addEventListener('start',()=>{cancelTween();setViewName('custom');});
  // Pointer travel and multi-touch are tracked separately from OrbitControls.
  // An orbit/pinch ending over a landmark never becomes an accidental selection.
  const down=new Map();let multi=false,suppressUntil=0;
  renderer.domElement.addEventListener('pointerdown',event=>{cancelTween();down.set(event.pointerId,{x:event.clientX,y:event.clientY,moved:false});if(down.size>1)multi=true;},{capture:true});
  renderer.domElement.addEventListener('pointermove',event=>{const first=down.get(event.pointerId);if(first&&Math.hypot(event.clientX-first.x,event.clientY-first.y)>8)first.moved=true;},{capture:true});
  renderer.domElement.addEventListener('pointerup',event=>{
    const first=down.get(event.pointerId);down.delete(event.pointerId);
    const skip=!first||first.moved||multi||performance.now()<suppressUntil;
    if(first?.moved||multi)suppressUntil=performance.now()+300;
    if(down.size===0)multi=false;if(skip)return;
    const r=renderer.domElement.getBoundingClientRect();pointer.set((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1);
    raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(hitTargets,false)[0];if(hit)selectLandmark(hit.object.userData.landmarkId);
  },{capture:true});
  renderer.domElement.addEventListener('pointercancel',event=>{down.delete(event.pointerId);multi=false;suppressUntil=performance.now()+300;});
  renderer.domElement.addEventListener('keydown',event=>{if(event.key==='+'||event.key==='='){event.preventDefault();zoom(.85);}if(event.key==='-'){event.preventDefault();zoom(1.15);}if(event.key==='Home'){event.preventDefault();showOverview();}});
  function resize(){
    const r=host.getBoundingClientRect();if(r.width<1||r.height<1)return;
    renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();
    if(view==='overview')showOverview(true);
  }
  new ResizeObserver(resize).observe(host);
  window.visualViewport?.addEventListener('resize',resize);window.addEventListener('pageshow',updateCard);
  window.addEventListener('sutrazen:journey-state',updateCard);
  renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();disposed=true;cancelAnimationFrame(frame);unavailable();});
  function placeLabels(){
    const r=host.getBoundingClientRect(),mobile=r.width<650;
    const obstacles=[...stage.querySelectorAll('.p3d-views,.p3d-places,.p3d-north,.p3d-camera-tools,.p3d-card')].map(n=>n.getBoundingClientRect());
    const occupied=[];
    const labelEntries=artStudy?[...labels].sort(([a],[b])=>(a===selected?-1:b===selected?1:0)):labels;
    for(const [id,button]of labelEntries){
      projected.copy(anchor(id));projected.y+=descriptions[id].height;projected.project(camera);
      const x=(projected.x*.5+.5)*r.width,y=(-projected.y*.5+.5)*r.height;
      button.hidden=projected.z>1||projected.z< -1||x<45||x>r.width-45||y<(mobile?122:65)||y>r.height-(mobile?128:35);
      if(!button.hidden){button.style.left=x+'px';button.style.top=y+'px';const box=button.getBoundingClientRect();const pad=artStudy?4:3;button.hidden=[...obstacles,...(artStudy?occupied:[])].some(o=>box.left<o.right+pad&&box.right>o.left-pad&&box.top<o.bottom+pad&&box.bottom>o.top-pad);if(artStudy&&(box.left<r.left+6||box.right>r.right-6||box.top<r.top+6||box.bottom>r.bottom-6))button.hidden=true;if(!button.hidden&&artStudy)occupied.push(box);}
    }
    document.querySelector('.p3d-north span').style.transform='rotate('+(-controls.getAzimuthalAngle()*180/Math.PI)+'deg)';
  }
  function render(now){
    if(disposed)return;frame=requestAnimationFrame(render);
    if(document.hidden){lastVisible=false;companionLastNow=null;return;}if(!lastVisible){clock.getDelta();lastVisible=true;}
    if(tween){
      const at=Math.min(1,(now-tween.start)/tween.duration),ease=at<.5?4*at*at*at:1-Math.pow(-2*at+2,3)/2;
      camera.position.lerpVectors(tween.from,tween.to,ease);controls.target.lerpVectors(tween.fromTarget,tween.toTarget,ease);camera.lookAt(controls.target);
      if(at===1){tween=null;controls.enabled=true;controls.enableDamping=true;controls.update();}
    }else controls.update();
    controls.target.x=THREE.MathUtils.clamp(controls.target.x,-88,88);controls.target.z=THREE.MathUtils.clamp(controls.target.z,-48,48);controls.target.y=THREE.MathUtils.clamp(controls.target.y,0,12);
    // Keep low-angle exploration above the land even when the target is sea-level.
    if(camera.position.y<1.7){camera.position.y=1.7;camera.lookAt(controls.target);}
    animateHead(now);headTime=now;
    animateCompanion(now);
    artActorShadow?.tick(now,companionRunning);
    const elapsed=clock.getElapsedTime();world.tick?.(elapsed);
    artMaterials?.tick?.(elapsed);if(artEnvironment?.tick?.(camera,controls.target))renderer.shadowMap.needsUpdate=true;artPresentation?.tick?.(camera,controls.target);
    placeLabels();renderer.render(scene,camera);
  }
  updateCard();resize();
  const initialView=new URLSearchParams(location.search).get('view')||null;
  if(initialView==='explore'||initialView==='close')ruinView(initialView==='close',true);else showOverview(true);
  render(performance.now());
  document.querySelector('#p3d-loading').hidden=true;document.body.dataset.previewState='ready';
  window.SutraZen3D=Object.freeze({
    showOverview,showExploration:()=>ruinView(false),showClose:()=>ruinView(true),selectLandmark,
    getState:()=>({selected,view,animating:Boolean(tween),camera:camera.position.toArray(),target:controls.target.toArray(),distance:camera.position.distanceTo(controls.target),
      sourceWorld:WORLD,anchors:Object.fromEntries(Object.keys(descriptions).map(id=>[id,{original:{x:source.get(id).x,y:source.get(id).y},position:anchor(id).toArray()}])),
      wheelThickness:.59,kitten:kitten.userData,render:{calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,geometries:renderer.info.memory.geometries,pixelRatio:renderer.getPixelRatio()},
      headPose:{pitch:headRig.rotation.x,yaw:headRig.rotation.y,tilt:headRig.rotation.z,ears:ears.map(ear=>ear.rotation.y),moving:headMoving,matrixWorld:headSurface.matrixWorld.toArray()},
      companion:{...companion.inspect(),position:companionGroup.position.toArray(),heading:companionGroup.rotation.y,running:companionRunning,elapsed:companionTime,reducedMotion:companionReduced,route:{center:companionRoute.center.toArray(),radiusX:companionRoute.radiusX,radiusZ:companionRoute.radiusZ,speed:companionSpeed}},
      artStudy:artStudy?{landmarks:artLandmarks.inspect(),characters:artCharacters.inspect(),presentation:artPresentation.inspect(),environment:artEnvironment.inspect(),materials:artMaterials.inspect(),actorShadow:artActorShadow.inspect()}:false,
      version:artStudy?'full-world-1':'running-kitten-1',threeRevision:THREE.REVISION,mainlineURL:MAINLINE_URL}),
  });
}
