import {createKitten} from '../game3D/kitten.js?v=dot-eyes-1';
import {applyArtCharacters} from '../game3D/art-study/characters.js?v=joy-walk-world-1';
import {applyArtMaterials} from '../game3D/art-study/materials.js?v=joy-walk-world-1';
import {createActorShadow} from '../game3D/art-study/actor-shadow.js?v=joy-walk-world-1';
import {createWalkCycle} from '../game3D/walk-cycle.js?v=joy-walk-world-1';

const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const smooth=n=>{const t=clamp(n);return t*t*(3-2*t);};
const finite=(n,fallback=0)=>Number.isFinite(n)?n:fallback;
const fraction=n=>((n%1)+1)%1;

/** Logical art pixels, independent of the image's native resolution or CSS
 * scale. Positive X goes right, positive Z comes toward the viewer, and Y is up.
 * Camera elevation is measured above the horizontal ground plane. */
export function createPaintedProjection({origin={x:768,y:512},pixelsPerWorldUnit=64,pitch=Math.PI/4}={}){
  if(!Number.isFinite(pixelsPerWorldUnit)||pixelsPerWorldUnit<=0||!Number.isFinite(pitch)||pitch<=0||pitch>=Math.PI/2)throw Error('Painted projection needs a positive scale and an oblique camera.');
  const ppu=pixelsPerWorldUnit,sin=Math.sin(pitch),cos=Math.cos(pitch),anchor={x:finite(origin.x,768),y:finite(origin.y,512)};
  const project=point=>({x:anchor.x+finite(point.x)*ppu,y:anchor.y+(finite(point.z)*sin-finite(point.y)*cos)*ppu});
  const unproject=(point,height=0)=>({x:(point.x-anchor.x)/ppu,y:height,z:((point.y-anchor.y)/ppu+height*cos)/sin});
  const deltaToWorld=delta=>({x:finite(delta.x)/ppu,z:finite(delta.y)/(ppu*sin)});
  return Object.freeze({origin:Object.freeze(anchor),pixelsPerWorldUnit:ppu,pitch,sin,cos,project,unproject,deltaToWorld});
}

function readHeight(heightAt,x,z,fallback=0){
  let sample;try{sample=heightAt(x,z);}catch{return fallback;}
  if(typeof sample==='number')return Number.isFinite(sample)?sample:fallback;
  return Number.isFinite(sample?.height)?sample.height:fallback;
}

/** Terrain correction stays outside the approved shared walk-cycle. Its base
 * pose is restored before each gait update, so slope quaternions and elevation
 * never accumulate while an idle renderer continues to sample the same pose. */
export function createTerrainFootContacts(THREE,{kitten,gait,heightAt=()=>0}={}){
  const feet=['walking-left-foot','walking-right-foot'].map(name=>{
    const pivot=kitten.getObjectByName(name);if(!pivot)throw Error('Terrain contact requires the approved walking pivots.');
    return {pivot,rest:pivot.position.clone(),basePosition:pivot.position.clone(),baseQuaternion:pivot.quaternion.clone(),
      wasContact:true,hasFloor:false,liftoffFloor:0,lastFloor:0,lastWorld:new THREE.Vector3(),normal:new THREE.Vector3(0,1,0),liftoffNormal:new THREE.Vector3(0,1,0),clearance:0,contact:true};
  });
  const up=new THREE.Vector3(0,1,0),world=new THREE.Vector3(),landing=new THREE.Vector3(),forward=new THREE.Vector3(),rootQuaternion=new THREE.Quaternion(),baseWorldQuaternion=new THREE.Quaternion(),parentQuaternion=new THREE.Quaternion(),tilt=new THREE.Quaternion(),local=new THREE.Vector3();
  let updates=0,lastState=null;
  function normalAt(x,z,fallback){
    const h=.11,dx=(readHeight(heightAt,x+h,z,fallback)-readHeight(heightAt,x-h,z,fallback))/(2*h),dz=(readHeight(heightAt,x,z+h,fallback)-readHeight(heightAt,x,z-h,fallback))/(2*h);
    // A sharp painted terrace edge is not a vertical ankle pose. Walkable ramps
    // may tilt the sole; ledge collision remains the terrain solver's decision.
    const steepness=Math.hypot(dx,dz),scale=steepness>.8?.8/steepness:1;
    return new THREE.Vector3(-dx*scale,1,-dz*scale).normalize();
  }
  function beforeGait(){
    for(const foot of feet){foot.pivot.position.copy(foot.basePosition);foot.pivot.quaternion.copy(foot.baseQuaternion);}
  }
  function update(state=gait.inspect()){
    kitten.updateWorldMatrix(true,true);kitten.getWorldQuaternion(rootQuaternion);
    forward.set(0,0,1).applyQuaternion(rootQuaternion);forward.y=0;forward.normalize();
    feet.forEach((foot,index)=>{
      const step=state.feet[index];foot.basePosition.copy(foot.pivot.position);foot.baseQuaternion.copy(foot.pivot.quaternion);
      foot.pivot.getWorldPosition(world);foot.pivot.getWorldQuaternion(baseWorldQuaternion);
      const surface=readHeight(heightAt,world.x,world.z,kitten.position.y),groundNormal=normalAt(world.x,world.z,surface);
      const contact=Boolean(step.contact||state.weight<1e-6),restHeight=foot.rest.y;
      let desiredFloor=surface,lift=0;
      if(!contact){
        if(foot.wasContact||!foot.hasFloor){foot.liftoffFloor=foot.hasFloor?foot.lastFloor:surface;foot.liftoffNormal.copy(foot.hasFloor?foot.normal:groundNormal);}
        const phase=fraction(state.phase+index*.5),t=clamp((phase-.62)/.38),remaining=Math.max(0,1-phase)*state.strideLength;
        landing.copy(foot.rest);landing.z+=state.strideLength*.62/2;kitten.localToWorld(landing);landing.addScaledVector(forward,remaining);
        const landingFloor=readHeight(heightAt,landing.x,landing.z,surface),landingNormal=normalAt(landing.x,landing.z,landingFloor);
        desiredFloor=THREE.MathUtils.lerp(foot.liftoffFloor,landingFloor,smooth(t));lift=step.lift;
        groundNormal.copy(foot.liftoffNormal).lerp(landingNormal,smooth(t)).normalize();
      }
      // Rest height is the original foot centre above its sole, with its
      // original .005 clearance retained. A sloped sole needs normal clearance.
      const offset=restHeight/Math.max(.6,groundNormal.y);
      const desiredY=Math.max(surface+offset,desiredFloor+offset+lift);
      world.y=desiredY;local.copy(world);foot.pivot.parent.worldToLocal(local);foot.pivot.position.copy(local);
      tilt.setFromUnitVectors(up,groundNormal);baseWorldQuaternion.premultiply(tilt);
      foot.pivot.parent.getWorldQuaternion(parentQuaternion).invert();foot.pivot.quaternion.copy(parentQuaternion).multiply(baseWorldQuaternion);
      foot.lastWorld.copy(world);foot.normal.copy(groundNormal);foot.lastFloor=contact?surface:desiredFloor;foot.hasFloor=true;foot.wasContact=contact;foot.contact=contact;foot.clearance=desiredY-offset-surface;
    });
    updates++;lastState=state;
  }
  function reset(){
    for(const foot of feet){foot.basePosition.copy(foot.pivot.position);foot.baseQuaternion.copy(foot.pivot.quaternion);foot.wasContact=true;foot.hasFloor=false;foot.liftoffFloor=foot.lastFloor=0;}
  }
  function inspect(){return {updates,terrainFootCorrection:true,basePoseRestoredBeforeGait:true,phase:lastState?.phase??null,
    feet:feet.map(foot=>({name:foot.pivot.name,contact:foot.contact,world:foot.lastWorld.toArray(),normal:foot.normal.toArray(),clearance:foot.clearance,terrainHeight:readHeight(heightAt,foot.lastWorld.x,foot.lastWorld.z,0)}))};}
  return {beforeGait,update,reset,inspect};
}

/** One transparent actor canvas over the painted world. Both the camera and
 * the real model root translate in world coordinates; placing this canvas at
 * project(root) exactly cancels camera-follow and preserves planted feet.
 * update() changes transforms; render(now) draws explicitly. */
export function createPaintedTraveller(THREE,{
  host,projection=createPaintedProjection(),heightAt=()=>0,phone=false,
  canvasSize={width:320,height:320},pixelRatio=globalThis.devicePixelRatio||1,
  maxPixelRatio=3,initialPosition={x:0,z:0},initialYaw=.22,
  sunDirection={x:-4,y:16,z:6},shadowOpacity=.24,shadowSoftness=2.4,createAttachment=null,
}={}){
  if(!THREE||!host?.append)throw Error('Painted traveller requires Three.js and a canvas host.');
  const width=Math.max(128,Math.round(finite(canvasSize.width,320))),height=Math.max(128,Math.round(finite(canvasSize.height,320))),ppu=projection.pixelsPerWorldUnit;
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(clamp(pixelRatio,1,maxPixelRatio));renderer.setSize(width,height,false);
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=1;
  renderer.setClearColor(0x000000,0);renderer.shadowMap.enabled=false;
  const element=renderer.domElement;element.style.width=width+'px';element.style.height=height+'px';element.style.position='absolute';element.style.pointerEvents='none';element.setAttribute('aria-hidden','true');host.append(element);
  const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-width/(ppu*2),width/(ppu*2),height/(ppu*2),-height/(ppu*2),.1,80);
  const hemisphere=new THREE.HemisphereLight('#fff6d9','#58724f',2.3),sun=new THREE.DirectionalLight('#fff0c5',2.6),fill=new THREE.DirectionalLight('#bfe0d4',.65);
  sun.position.set(finite(sunDirection.x,-4),finite(sunDirection.y,16),finite(sunDirection.z,6));
  if(sun.position.lengthSq()<1e-8)sun.position.set(-4,16,6);
  fill.position.set(4,2,4);scene.add(hemisphere,sun,sun.target,fill);
  const kitten=createKitten(THREE);kitten.rotation.y=initialYaw;scene.add(kitten);
  const characters=applyArtCharacters(THREE,{kitten,companionGroup:null});
  const materials=applyArtMaterials(THREE,{scene,kitten,world:null,ruin:null,companionGroup:null,phone});
  const artInfo={characters:characters.inspect(),materials:materials.inspect()};
  const gait=createWalkCycle(THREE,{kitten,strideLength:1.65,lift:.22,lockFeet:true});
  const contacts=createTerrainFootContacts(THREE,{kitten,gait,heightAt});
  kitten.traverse(node=>{if(node.isMesh){node.castShadow=false;node.receiveShadow=false;}});
  const shadow=createActorShadow(THREE,{scene,renderer,sun,companionGroup:kitten,phone});
  const receiver=scene.getObjectByName('actual moving-kitten ground shadow'),oldGeometry=receiver.geometry;
  const opacity=clamp(finite(shadowOpacity,.24)),softness=clamp(finite(shadowSoftness,2.4),.1,8);
  receiver.material.uniforms.opacity.value=opacity;receiver.material.uniforms.texel.value.multiplyScalar(softness);
  receiver.geometry=new THREE.PlaneGeometry(6,6,phone?16:24,phone?16:24);oldGeometry.dispose();
  const receiverPosition=receiver.geometry.getAttribute('position'),receiverBase=receiverPosition.array.slice();
  const attachment=typeof createAttachment==='function'?createAttachment({THREE,scene,kitten,receiver,phone}):null;
  const previous=new THREE.Vector3(),cameraAim=new THREE.Vector3(),projectedOrigin=new THREE.Vector3(),localPoint=new THREE.Vector3();
  let disposed=false,dirty=true,active=false,frames=0,lastDraw=-Infinity,lastNow=0,lastDistance=0,lastFootError=0,currentYaw=initialYaw,currentRatio=clamp(pixelRatio,1,maxPixelRatio),displayScale=1;

  function fitCamera(){
    cameraAim.copy(kitten.position);cameraAim.y+=1.05;
    camera.position.copy(cameraAim).add(new THREE.Vector3(0,Math.sin(projection.pitch)*18,Math.cos(projection.pitch)*18));camera.lookAt(cameraAim);camera.updateMatrixWorld();
    projectedOrigin.copy(kitten.position).project(camera);
    element.style.left=(-((projectedOrigin.x*.5+.5)*width))+'px';element.style.top=(-((1-(projectedOrigin.y*.5+.5))*height))+'px';
  }
  function fitReceiver(){
    receiver.position.set(kitten.position.x,kitten.position.y+.008,kitten.position.z);
    for(let i=0;i<receiverPosition.count;i++){
      const x=receiverBase[i*3],z=-receiverBase[i*3+1];
      receiverPosition.setZ(i,readHeight(heightAt,kitten.position.x+x,kitten.position.z+z,kitten.position.y)-kitten.position.y);
    }
    receiverPosition.needsUpdate=true;receiver.geometry.computeBoundingBox();receiver.geometry.computeBoundingSphere();
  }
  function getProjectedFoot(){return projection.project(kitten.position);}
  function update({position,heading,yaw,distance,moving,dt=1/60,now=lastNow+dt*1000,teleport=false,displayScale:nextScale}={}){
    if(disposed)return false;
    contacts.beforeGait();previous.copy(kitten.position);const previousYaw=kitten.rotation.y;
    const next=position||kitten.position,x=finite(next.x,kitten.position.x),z=finite(next.z,kitten.position.z),y=finite(next.y,readHeight(heightAt,x,z,kitten.position.y));
    kitten.position.set(x,y,z);
    const actualXZ=Math.hypot(x-previous.x,z-previous.z),seconds=clamp(finite(dt,1/60),0,.1);
    let desiredYaw=Number.isFinite(yaw)?yaw:Number.isFinite(heading)?heading:null;
    if(desiredYaw===null&&heading&&Number.isFinite(heading.x)&&Number.isFinite(heading.z)&&Math.hypot(heading.x,heading.z)>1e-8)desiredYaw=Math.atan2(heading.x,heading.z);
    if(desiredYaw===null&&teleport)desiredYaw=initialYaw;
    if(desiredYaw===null&&!teleport&&actualXZ>1e-8)desiredYaw=Math.atan2(x-previous.x,z-previous.z);
    if(desiredYaw!==null){const turn=THREE.MathUtils.euclideanModulo(desiredYaw-currentYaw+Math.PI,Math.PI*2)-Math.PI;currentYaw+=turn*(teleport?1:Math.min(1,seconds*14));kitten.rotation.y=currentYaw;}
    if(teleport){gait.reset();contacts.reset();}
    lastDistance=teleport?0:Math.max(0,finite(distance,actualXZ));
    active=Boolean(!teleport&&(moving===undefined?lastDistance>1e-8:moving)&&lastDistance>1e-8);
    const gaitChanged=gait.update({distance:lastDistance,moving:active,dt:seconds});contacts.update(gait.inspect());
    const attachmentChanged=attachment?.update?.({position:kitten.position,yaw:kitten.rotation.y,targetYaw:desiredYaw,actualDistance:actualXZ,distance:lastDistance,moving:active,dt:seconds,now,teleport})===true;
    const translated=previous.distanceToSquared(kitten.position)>1e-14,turned=Math.abs(kitten.rotation.y-previousYaw)>1e-10;
    if(Number.isFinite(nextScale)&&nextScale>0)setDisplayScale(nextScale);
    fitCamera();lastNow=now;dirty=dirty||translated||turned||gaitChanged||attachmentChanged||teleport;
    // Check the composed DOM+canvas projection against the same map projection.
    localPoint.copy(kitten.position).project(camera);const map=getProjectedFoot();
    const composed={x:map.x+parseFloat(element.style.left)+(localPoint.x*.5+.5)*width,y:map.y+parseFloat(element.style.top)+(1-(localPoint.y*.5+.5))*height};
    lastFootError=Math.hypot(composed.x-map.x,composed.y-map.y);
    return dirty;
  }
  function setDisplayScale(scale){
    displayScale=Math.max(.1,finite(scale,1));const ratio=clamp(pixelRatio*displayScale,1,maxPixelRatio);
    if(Math.abs(ratio-currentRatio)<.01)return;currentRatio=ratio;renderer.setPixelRatio(ratio);renderer.setSize(width,height,false);dirty=true;
  }
  function render(now=lastNow){
    if(disposed||(!dirty&&now-lastDraw<250))return false;
    if(attachment?.usesGroundShadow?.()!==false){shadow.tick(now,active||dirty);fitReceiver();}else receiver.visible=false;
    attachment?.beforeRender?.({now});renderer.render(scene,camera);frames++;lastDraw=now;dirty=false;return true;
  }
  function reset(position=initialPosition){return update({position,teleport:true,dt:0,now:lastNow});}
  function inspect(){return {kind:'approved single 3D traveller projected over painted terrain',position:kitten.position.toArray(),yaw:kitten.rotation.y,
    projectedFoot:getProjectedFoot(),projection:{origin:projection.origin,pixelsPerWorldUnit:ppu,pitch:projection.pitch},
    camera:{fixed:true,position:camera.position.toArray(),quaternion:camera.quaternion.toArray(),frustum:[camera.left,camera.right,camera.top,camera.bottom]},
    canvas:{width,height,pixelRatio:currentRatio,displayScale,offset:{x:parseFloat(element.style.left),y:parseFloat(element.style.top)}},
    composedRootProjectionError:lastFootError,gait:gait.inspect(),terrainContacts:contacts.inspect(),shadow:{...shadow.inspect(),terrainReceiver:true,vertices:receiverPosition.count,opacity,softness,sunDirection:sun.position.toArray()},
    art:artInfo,...(attachment?{attachment:attachment.inspect?.()??null}:{}),render:{frames,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles},distance:lastDistance,moving:active,disposed};}
  function dispose(){
    if(disposed)return;disposed=true;
    const geometries=new Set(),materialSet=new Set(),textures=new Set();
    scene.traverse(node=>{if(node.geometry)geometries.add(node.geometry);for(const material of [].concat(node.material||[])){materialSet.add(material);for(const value of Object.values(material))if(value?.isTexture)textures.add(value);}});
    textures.add(receiver.material.uniforms.silhouette.value);for(const geometry of geometries)geometry.dispose();for(const material of materialSet)material.dispose();for(const texture of textures)texture.dispose();attachment?.dispose?.();renderer.dispose();renderer.forceContextLoss();element.remove();
  }
  update({position:initialPosition,teleport:true,dt:0,now:0});
  return {element,update,render,reset,getProjectedFoot,setDisplayScale,inspect,dispose};
}
