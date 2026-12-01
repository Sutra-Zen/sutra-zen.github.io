// Directional travel uses the original standing traveller and a supplied ground
// sampler. It never awards progress or chooses which chapter is eligible.
function groundHeight(sample){
  if(typeof sample==='number')return Number.isFinite(sample)?sample:null;
  if(sample&&sample.walkable!==false&&Number.isFinite(sample.height))return sample.height;
  return null;
}

export function solveGroundMotion(start,delta,groundAt,{radius=.26,maxStep=.42}={}){
  const read=(x,z)=>{try{return groundHeight(groundAt(x,z));}catch{return null;}};
  const originalY=Number.isFinite(start.y)?start.y:read(start.x,start.z);
  if(originalY===null)return {...start,moved:false,blocked:true,distance:0,steps:0};
  let x=start.x,z=start.z,y=originalY,distance=0,blocked=false;
  const count=Math.max(1,Math.ceil(Math.hypot(delta.x,delta.z)/.13)),dx=delta.x/count,dz=delta.z/count;
  const supported=(xx,zz)=>{
    const center=read(xx,zz);if(center===null||Math.abs(center-y)>maxStep)return null;
    const feet=[[radius,0],[-radius,0],[0,radius],[0,-radius]].map(([u,v])=>read(xx+u,zz+v));
    if(feet.some(h=>h===null)||Math.max(...feet,center)-Math.min(...feet,center)>.60)return null;
    return center;
  };
  for(let i=0;i<count;i++){
    let xx=x+dx,zz=z+dz,next=supported(xx,zz);
    if(next===null){
      blocked=true;const candidates=Math.abs(dx)>=Math.abs(dz)?[[x+dx,z],[x,z+dz]]:[[x,z+dz],[x+dx,z]];
      const slide=candidates.find(([u,v])=>Math.hypot(u-x,v-z)>1e-9&&supported(u,v)!==null);
      if(!slide)break;[xx,zz]=slide;next=supported(xx,zz);
    }
    distance+=Math.hypot(xx-x,zz-z);x=xx;z=zz;y=next;
  }
  return {x,y,z,moved:distance>1e-8,blocked,distance,steps:count};
}

export function createExploration({THREE,scene,camera,controls,kitten,host,groundAt,onActivity,onTravel,onFocusQuest,onEnterQuest,quest=null}={}){
  if(!THREE||!scene||!camera||!controls||!kitten||!host||typeof groundAt!=='function')throw Error('Exploration requires the existing traveller, camera and ground sampler.');
  const styleURL=new URL('./exploration.css?v=integrated-world-1',import.meta.url).href;
  if(![...document.querySelectorAll('link[rel="stylesheet"]')].some(link=>link.href===styleURL)){
    const link=document.createElement('link');link.rel='stylesheet';link.href=styleURL;document.head.append(link);
  }
  const ui=document.createElement('section');ui.className='p3d-exploration';ui.setAttribute('aria-label','方向探索與當前任務');
  ui.innerHTML='<section class="p3d-quest" aria-labelledby="p3d-quest-heading"><p class="p3d-quest__eyebrow">當前任務</p><h2 id="p3d-quest-heading"></h2><p class="p3d-quest__status"></p><div class="p3d-quest__direction"><span class="p3d-quest__arrow" aria-hidden="true">↑</span><span class="p3d-quest__hint">跟著青色光點前進</span></div><div class="p3d-quest__actions"><button type="button" data-quest-focus>查看方向</button><a data-quest-enter></a></div></section><div class="p3d-direction-pad" role="group" aria-label="小貓移動方向" hidden><button type="button" data-walk="up" aria-label="向前走">↑</button><button type="button" data-walk="left" aria-label="向左走">←</button><span class="p3d-direction-pad__center" aria-hidden="true">●</span><button type="button" data-walk="right" aria-label="向右走">→</button><button type="button" data-walk="down" aria-label="向後走">↓</button><p class="p3d-direction-pad__hint">按住方向移動</p></div>';
  host.append(ui);
  const card=ui.querySelector('.p3d-quest'),title=ui.querySelector('h2'),status=ui.querySelector('.p3d-quest__status'),arrow=ui.querySelector('.p3d-quest__arrow'),hint=ui.querySelector('.p3d-quest__hint'),direction=ui.querySelector('.p3d-quest__direction'),pad=ui.querySelector('.p3d-direction-pad'),focusButton=ui.querySelector('[data-quest-focus]'),entry=ui.querySelector('[data-quest-enter]');
  const buttons=[...pad.querySelectorAll('button')],keys=new Set(),pointers=new Map(),removeListeners=[];
  const forward=new THREE.Vector3(),right=new THREE.Vector3(),travel=new THREE.Vector3(),previousPosition=new THREE.Vector3(),offset=new THREE.Vector3(),target=new THREE.Vector3(),questPoint=new THREE.Vector3(),projected=new THREE.Vector3();
  const beacon=new THREE.Group();beacon.name='next-chapter-cyan-waypoint';beacon.visible=false;
  const glowMaterial=new THREE.MeshBasicMaterial({color:'#7fe8df',transparent:true,opacity:.45,depthWrite:false}),edgeMaterial=new THREE.MeshBasicMaterial({color:'#c4fff5',transparent:true,opacity:.94,depthWrite:false});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.82,.055,8,40),edgeMaterial);ring.rotation.x=-Math.PI/2;beacon.add(ring);
  const aura=new THREE.Mesh(new THREE.CylinderGeometry(.65,1.02,2.8,24,1,true),glowMaterial);aura.position.y=1.44;beacon.add(aura);
  const marker=new THREE.Mesh(new THREE.ConeGeometry(.38,.65,6),edgeMaterial);marker.rotation.z=Math.PI;marker.position.y=3.0;beacon.add(marker);scene.add(beacon);
  let currentQuest=null,active=false,disposed=false,moving=false,totalDistance=0,blocked=false,pressedSince=0,lastNow=0,lastDirectionUpdate=-Infinity;
  const motionPreference=matchMedia('(prefers-reduced-motion: reduce)'),reduced=()=>motionPreference.matches;
  const listen=(node,type,listener,options)=>{node.addEventListener(type,listener,options);removeListeners.push(()=>node.removeEventListener(type,listener,options));};
  const keyDirections={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
  const inputTarget=node=>Boolean(node?.closest?.('input,textarea,select,[contenteditable="true"],button,a,[role="menu"]'));
  const modalOpen=()=>Boolean(document.querySelector('dialog[open],.story-dialogue:not([hidden]),.train-opening,.game-prologue,.game-ending:not([hidden])'));
  const available=()=>!disposed&&!document.hidden&&!host.closest('[inert],[hidden],[aria-hidden="true"]')&&!modalOpen();
  const allowed=()=>active&&available();
  const heldDirections=()=>new Set([...keys].map(key=>keyDirections[key]||key.split(':')[1]).concat([...pointers.values()]));
  function refreshPressed(){const down=heldDirections();buttons.forEach(button=>button.classList.toggle('is-held',down.has(button.dataset.walk)));}
  function stop(){keys.clear();pointers.clear();moving=false;refreshPressed();}
  function begin(directionName,event){
    if(!allowed())return;event.preventDefault();event.stopPropagation();pointers.set(event.pointerId,directionName);event.currentTarget.setPointerCapture?.(event.pointerId);pressedSince=performance.now();refreshPressed();onActivity?.({kind:'walk-input',active:true});
  }
  buttons.forEach(button=>{
    listen(button,'pointerdown',event=>begin(button.dataset.walk,event));
    for(const name of ['pointerup','pointercancel','lostpointercapture'])listen(button,name,event=>{pointers.delete(event.pointerId);refreshPressed();});
    listen(button,'click',event=>{event.preventDefault();event.stopPropagation();});
    // Native keyboard activation on a focused direction button moves for the
    // key's duration, matching the pointer hold rather than an automatic walk.
    listen(button,'keydown',event=>{if([' ','Enter'].includes(event.key)&&allowed()){event.preventDefault();keys.add('button:'+button.dataset.walk+':'+event.key);refreshPressed();onActivity?.({kind:'walk-input',active:true});}});
    listen(button,'keyup',event=>{if([' ','Enter'].includes(event.key)){event.preventDefault();keys.delete('button:'+button.dataset.walk+':'+event.key);refreshPressed();}});
  });
  listen(window,'keydown',event=>{
    const name=keyDirections[event.code];if(!name||!allowed()||(inputTarget(event.target)&&!pad.contains(event.target))||event.altKey||event.ctrlKey||event.metaKey)return;
    event.preventDefault();keys.add(event.code);refreshPressed();onActivity?.({kind:'walk-input',active:true});
  });
  listen(window,'keyup',event=>{const name=keyDirections[event.code];if(name){keys.delete(event.code);refreshPressed();}});
  listen(window,'blur',stop);listen(document,'visibilitychange',stop);
  listen(window,'pointerup',event=>{pointers.delete(event.pointerId);refreshPressed();});
  listen(window,'pointercancel',stop);
  listen(document,'focusin',event=>{if(inputTarget(event.target)&&!pad.contains(event.target))stop();});
  listen(focusButton,'click',()=>{stop();if(currentQuest)onFocusQuest?.(currentQuest);});
  listen(entry,'click',event=>{stop();if(!currentQuest?.href){event.preventDefault();return;}if(onEnterQuest){event.preventDefault();onEnterQuest(currentQuest,event);}});
  const lockObserver=new MutationObserver(()=>{if(!allowed())stop();});lockObserver.observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden','inert','open','aria-hidden']});
  function setQuest(next){
    currentQuest=next?{...next,anchor:next.anchor?Array.isArray(next.anchor)?{x:next.anchor[0],y:next.anchor[1],z:next.anchor[2]}:{x:next.anchor.x,y:next.anchor.y,z:next.anchor.z}:null}:null;
    const hasAnchor=currentQuest?.anchor&&['x','y','z'].every(k=>Number.isFinite(currentQuest.anchor[k]));
    title.textContent=currentQuest?.title||'自由探索山海';status.textContent=currentQuest?.status||'可以重訪地標，複習已讀的繪本。';
    entry.textContent=currentQuest?.label||'接續旅程';entry.hidden=!currentQuest?.href;if(currentQuest?.href)entry.href=currentQuest.href;else entry.removeAttribute('href');
    focusButton.hidden=!hasAnchor;direction.hidden=!hasAnchor;beacon.visible=Boolean(hasAnchor);
    if(hasAnchor){questPoint.set(currentQuest.anchor.x,currentQuest.anchor.y,currentQuest.anchor.z);beacon.position.copy(questPoint);beacon.position.y+=.08;}
    card.dataset.quest=currentQuest?.id||'';lastDirectionUpdate=-Infinity;
  }
  function enter({focus=true}={}){
    if(disposed)return;stop();active=true;pad.hidden=false;ui.dataset.walking='true';host.classList.add('has-directional-exploration');
    onActivity?.({kind:'walk-enter',active:true});
    if(focus){
      target.copy(kitten.position).add(new THREE.Vector3(0,1.35,0));offset.copy(camera.position).sub(controls.target);offset.y=0;
      if(offset.lengthSq()<.00001)offset.set(0,0,1);offset.normalize();offset.y=.72;offset.normalize().multiplyScalar(camera.aspect<.8?23:19);
      controls.target.copy(target);camera.position.copy(target).add(offset);camera.lookAt(target);controls.update();
    }
    host.querySelector('canvas')?.focus({preventScroll:true});
  }
  function leave(){stop();active=false;pad.hidden=true;ui.dataset.walking='false';host.classList.remove('has-directional-exploration');}
  function update(now,dt){
    if(disposed)return false;const seconds=Math.max(0,Math.min(.05,Number.isFinite(dt)?dt:(now-lastNow)/1000));lastNow=now;
    if(!available()){if(moving||keys.size||pointers.size)stop();return false;}
    if(!active&&(moving||keys.size||pointers.size))stop();
    let changed=false;
    const held=heldDirections(),dx=Number(held.has('right'))-Number(held.has('left')),dz=Number(held.has('up'))-Number(held.has('down'));
    if(active&&(dx||dz)){
      camera.getWorldDirection(forward);forward.y=0;if(forward.lengthSq()<1e-7)forward.set(0,0,-1);forward.normalize();right.set(-forward.z,0,forward.x);
      travel.copy(forward).multiplyScalar(dz).addScaledVector(right,dx).normalize().multiplyScalar(5.2*seconds);
      previousPosition.copy(kitten.position);const solved=solveGroundMotion(kitten.position,travel,groundAt);blocked=solved.blocked;moving=solved.moved;
      if(moving){
        kitten.position.set(solved.x,solved.y,solved.z);travel.copy(kitten.position).sub(previousPosition);camera.position.add(travel);controls.target.add(travel);
        const yaw=Math.atan2(travel.x,travel.z),turn=THREE.MathUtils.euclideanModulo(yaw-kitten.rotation.y+Math.PI,Math.PI*2)-Math.PI;
        kitten.rotation.y+=turn*Math.min(1,seconds*10);totalDistance+=solved.distance;changed=true;onTravel?.(kitten.position,{distance:solved.distance,blocked});
      }
    }else{moving=false;blocked=false;}
    if(beacon.visible){
      // Deliberate reduced motion keeps the destination still and readable.
      const wave=reduced()?0:Math.sin(now/720);marker.position.y=3.0+wave*.18;glowMaterial.opacity=.31+(reduced()?0:(wave+1)*.06);
      if(now-lastDirectionUpdate>100){
        travel.copy(questPoint).sub(kitten.position);const distance=Math.hypot(travel.x,travel.z);
        camera.getWorldDirection(forward);forward.y=0;forward.normalize();right.set(-forward.z,0,forward.x);
        const bearing=Math.atan2(travel.dot(right),travel.dot(forward));arrow.style.transform='rotate('+bearing+'rad)';
        projected.copy(questPoint).project(camera);card.dataset.offscreen=String(Math.abs(projected.x)>1||Math.abs(projected.y)>1||projected.z< -1||projected.z>1);
        hint.textContent=distance<5.5?'已到附近，可接續旅程':'跟著青色光點前進';lastDirectionUpdate=now;
      }
    }
    return changed;
  }
  function dispose(){
    if(disposed)return;leave();disposed=true;lockObserver.disconnect();removeListeners.forEach(remove=>remove());ui.remove();scene.remove(beacon);beacon.traverse(node=>node.geometry?.dispose());glowMaterial.dispose();edgeMaterial.dispose();
  }
  setQuest(quest);
  return {update,setQuest,enter,leave,stop,dispose,ui,beacon,inspect:()=>({active,moving,blocked,position:kitten.position.toArray(),totalDistance,quest:currentQuest?.id||null,beaconVisible:beacon.visible,held:[...heldDirections()],pressedSince})};
}
