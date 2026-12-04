// A small contact shadow belongs to the foot surface, not the scenery around
// a narrow causeway. Only samples inside the walking sole determine its tilt.
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const finite=(value,fallback)=>Number.isFinite(value)?value:fallback;

export const PAINTED_CONTACT_SHADOW=Object.freeze({width:1.7,depth:1.3,opacity:.14,softness:2.4,sampleRadius:.12,maximumSlope:.65,clearance:.012});

export function contactShadowFrame(position,heightAt=()=>position.y??0){
 const x=finite(position?.x,0),y=finite(position?.y,0),z=finite(position?.z,0),step=PAINTED_CONTACT_SHADOW.sampleRadius;
 const at=(u,v)=>{
  let value;try{value=heightAt(u,v);}catch{return y;}
  return finite(typeof value==='number'?value:value?.height,y);
 };
 let dx=(at(x+step,z)-at(x-step,z))/(2*step),dz=(at(x,z+step)-at(x,z-step))/(2*step);
 const slope=Math.hypot(dx,dz),limit=PAINTED_CONTACT_SHADOW.maximumSlope;
 if(slope>limit){dx*=limit/slope;dz*=limit/slope;}
 const length=Math.hypot(dx,1,dz);
 return{position:{x,y:y+PAINTED_CONTACT_SHADOW.clearance,z},normal:{x:-dx/length,y:1/length,z:-dz/length}};
}

export function createPaintedContactShadow(THREE,{scene,kitten,heightAt=()=>0,opacity=PAINTED_CONTACT_SHADOW.opacity,softness=PAINTED_CONTACT_SHADOW.softness}={}){
 if(!THREE||!scene?.add||!kitten?.position)throw new TypeError('Contact shadow requires the existing actor scene and kitten.');
 const strength=clamp(finite(opacity,PAINTED_CONTACT_SHADOW.opacity),0,1),edge=clamp(finite(softness,PAINTED_CONTACT_SHADOW.softness),.1,8);
 const material=new THREE.ShaderMaterial({
  transparent:true,depthWrite:false,depthTest:true,toneMapped:false,
  uniforms:{opacity:{value:strength},falloff:{value:2.6+edge*.35}},
  vertexShader:'varying vec2 contactUV; void main(){contactUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:'uniform float opacity; uniform float falloff; varying vec2 contactUV; void main(){float r=length((contactUV-.5)*2.0);if(r>=1.0)discard;float a=exp(-r*r*falloff)*(1.0-smoothstep(.55,1.0,r))*opacity;if(a<.001)discard;gl_FragColor=vec4(.20,.16,.105,a);}',
 });
 const receiver=new THREE.Mesh(new THREE.PlaneGeometry(PAINTED_CONTACT_SHADOW.width,PAINTED_CONTACT_SHADOW.depth),material);
 receiver.name='painted traveller soft foot contact shadow';receiver.renderOrder=3;scene.add(receiver);
 const oldContact=kitten.getObjectByName('running-kitten-contact-shadow');if(oldContact)oldContact.visible=false;
 const up=new THREE.Vector3(0,1,0),normal=new THREE.Vector3(),tilt=new THREE.Quaternion(),flat=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-Math.PI/2);
 let updates=0,lastFrame=null;
 function tick(){
  const frame=contactShadowFrame(kitten.position,heightAt);lastFrame=frame;
  receiver.position.set(frame.position.x,frame.position.y,frame.position.z);
  normal.set(frame.normal.x,frame.normal.y,frame.normal.z);tilt.setFromUnitVectors(up,normal);receiver.quaternion.copy(tilt).multiply(flat);
  receiver.visible=true;updates++;
 }
 function inspect(){return{kind:'soft foot-anchored analytic contact ellipse',updates,opacity:strength,softness:edge,width:PAINTED_CONTACT_SHADOW.width,depth:PAINTED_CONTACT_SHADOW.depth,terrainReceiver:true,normalSampleRadius:PAINTED_CONTACT_SHADOW.sampleRadius,maximumSlope:PAINTED_CONTACT_SHADOW.maximumSlope,receiverY:receiver.position.y,position:receiver.position.toArray(),normal:lastFrame?.normal??{x:0,y:1,z:0},directionalProjection:false,privateRenderTargets:0,extraRenderPasses:0,animatedSilhouette:false};}
 tick();
 return{receiver,tick,inspect};
}
