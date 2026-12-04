// A small solid wooden boat in the same world axes as the approved traveller.
// The bow is +Z; rotation is a real Y rotation, never a mirrored picture.
export const NORTHSEA_BOAT_HULL_SCALE=1;
export const NORTHSEA_BOAT_PASSENGER_SCALE=.48;
export const NORTHSEA_BOAT_CLEARANCE_RADIUS=2.2;
// Conservative all-heading projection envelope in world units at the existing
// 45-degree painted camera. The original small hull/passenger return unchanged;
// the locomotion root stays at unit scale.
export const NORTHSEA_BOAT_FOOTPRINT=Object.freeze({halfWidth:2.3,above:2.9,below:1.7});
export function createNorthseaBoatModel(THREE,{kitten}={}){
 if(!THREE||!kitten?.clone)throw new TypeError('The North Sea boat needs Three.js and the approved kitten');
 const root=new THREE.Group();root.name='North Sea · simple turning wooden boat';
 const body=new THREE.Group();body.name='boat body and passenger';root.add(body);
 const hullGroup=new THREE.Group();hullGroup.name='original-size passenger wooden hull';hullGroup.scale.setScalar(NORTHSEA_BOAT_HULL_SCALE);hullGroup.position.y=0;body.add(hullGroup);
 const materials={
  wood:new THREE.MeshStandardMaterial({color:'#bc824e',roughness:.86,metalness:0}),
  inside:new THREE.MeshStandardMaterial({color:'#ddb179',roughness:.92,metalness:0}),
  trim:new THREE.MeshStandardMaterial({color:'#387d73',roughness:.74,metalness:0}),
  cream:new THREE.MeshStandardMaterial({color:'#f0dfb9',roughness:.95,metalness:0}),
 };
 // Loft a closed U cross-section. The sides have real thickness and an open
 // interior, so the bow, stern and rim retain their form from all headings.
 const sections=[[-1.72,.50],[-1.54,.70],[-1.05,.82],[-.35,.86],[.45,.79],[1.10,.59],[1.62,.27],[1.96,.018]];
 const ring=w=>[[-w*.22,.045],[w*.22,.045],[w*.81,.25],[w,.63],[w*.91,.70],[w*.78,.54],[w*.47,.30],[-w*.47,.30],[-w*.78,.54],[-w*.91,.70],[-w,.63],[-w*.81,.25]];
 const vertices=[],byMaterial=[[],[]];
 sections.forEach(([z,w])=>ring(w).forEach(([x,y])=>vertices.push(x,y,z)));
 const count=ring(1).length;
 for(let s=1;s<sections.length;s++)for(let i=0;i<count;i++){
  const j=(i+1)%count,a=(s-1)*count+i,b=(s-1)*count+j,c=s*count+j,d=s*count+i;
  byMaterial[i>=3&&i<=8?1:0].push(a,b,d,b,c,d);
 }
 for(const side of [0,sections.length-1])for(let i=1;i<count-1;i++){
  const a=side*count,b=a+i,c=b+1;
  byMaterial[0].push(...(side===0?[a,c,b]:[a,b,c]));
 }
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setIndex(byMaterial.flat());geometry.computeVertexNormals();
 geometry.addGroup(0,byMaterial[0].length,0);geometry.addGroup(byMaterial[0].length,byMaterial[1].length,1);
 // Double-sided protects the deliberately thin inner lip at glancing angles;
 // all visible silhouettes still come from the solid loft, not a flat plane.
 materials.wood.side=materials.inside.side=THREE.DoubleSide;
 const hull=new THREE.Mesh(geometry,[materials.wood,materials.inside]);hull.name='solid rounded wood hull';hullGroup.add(hull);
 const line=(points,radius,material,name)=>{
  const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
  const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,28,radius,6,false),material);mesh.name=name;hullGroup.add(mesh);return mesh;
 };
 for(const sign of [-1,1])line(sections.map(([z,w])=>[sign*w*.95,.705,z]),.052,materials.trim,'teal curved gunwale');
 const box=(name,size,position,material)=>{const mesh=new THREE.Mesh(new THREE.BoxGeometry(...size),material);mesh.name=name;mesh.position.set(...position);hullGroup.add(mesh);return mesh;};
 box('stern transom',[1.01,.39,.10],[0,.42,-1.71],materials.wood);
 box('stern seat',[1.27,.10,.29],[0,.57,-1.20],materials.inside);
 box('passenger seat',[1.46,.10,.31],[0,.55,-.23],materials.inside);
 box('bow seat',[.70,.10,.31],[0,.55,1.17],materials.inside);
 for(const x of [-.22,0,.22])box('quiet deck plank seam',[.014,.012,2.38],[x,.31,-.05],materials.wood);
 const cushion=box('folded cream travel cloth',[.64,.11,.22],[0,.67,-1.21],materials.cream);cushion.rotation.y=-.08;
 const rider=kitten.clone(true);rider.name='approved dot-eyed kitten boat passenger';rider.position.set(0,.44,-.22);rider.rotation.set(0,0,0);rider.scale.setScalar(NORTHSEA_BOAT_PASSENGER_SCALE);rider.visible=true;
 const oldContact=rider.getObjectByName('running-kitten-contact-shadow');if(oldContact)oldContact.visible=false;
 body.add(rider);
 // The user prefers a clean silhouette: no trailing wake lines or water geometry.
 root.traverse(node=>{if(node.isMesh){node.castShadow=false;node.receiveShadow=false;}});
 root.updateWorldMatrix(true,true);
 const bounds=new THREE.Box3().setFromObject(root),bodyBounds=new THREE.Box3().setFromObject(body),bodySize=bodyBounds.getSize(new THREE.Vector3()),hullBounds=new THREE.Box3().setFromObject(hullGroup),hullSize=hullBounds.getSize(new THREE.Vector3());
 const projectionFootprint=()=>{
  // Eight body-bounds corners are a safe envelope even when the long bow turns
  // across the view. Match the existing camera rather than the boat's heading.
  let left=0,right=0,top=0,bottom=0;
  for(const x of [bodyBounds.min.x,bodyBounds.max.x])for(const y of [bodyBounds.min.y,bodyBounds.max.y])for(const z of [bodyBounds.min.z,bodyBounds.max.z]){
   const c=Math.cos(root.rotation.y),s=Math.sin(root.rotation.y),px=x*c+z*s,pz=-x*s+z*c,py=(pz-y)*Math.SQRT1_2;
   left=Math.min(left,px);right=Math.max(right,px);top=Math.min(top,py);bottom=Math.max(bottom,py);
  }
  return{halfWidth:Math.max(-left,right)+.08,above:-top+.08,below:bottom+.08};
 };
 let elapsed=0,lastYaw=0,moving=false,reducedMotion=false;
 function update({position,yaw=lastYaw,moving:nextMoving=false,dt=0,reducedMotion:reduced=false,paused=false}={}){
  const before={x:root.position.x,y:root.position.y,z:root.position.z,yaw:root.rotation.y,bob:body.position.y,roll:body.rotation.z,pitch:body.rotation.x};
  if(position)root.position.set(position.x,position.y??0,position.z);
  if(Number.isFinite(yaw)){root.rotation.y=yaw;lastYaw=yaw;}
  reducedMotion=Boolean(reduced);moving=Boolean(nextMoving);
  if(!paused&&!reducedMotion)elapsed+=Math.max(0,Math.min(.1,dt));
  body.position.y=reducedMotion?0:Math.sin(elapsed*2.05)*.018;
  body.rotation.z=reducedMotion?0:Math.sin(elapsed*1.55)*.009;
  body.rotation.x=reducedMotion?0:Math.sin(elapsed*1.81)*.007;
  return before.x!==root.position.x||before.y!==root.position.y||before.z!==root.position.z||before.yaw!==root.rotation.y||before.bob!==body.position.y||before.roll!==body.rotation.z||before.pitch!==body.rotation.x;
 }
 function inspect(){
  root.updateWorldMatrix(true,true);const forward=new THREE.Vector3(0,0,1).applyQuaternion(root.quaternion);
  return{kind:'solid Three.js wooden boat',bowAxis:'+Z',yaw:root.rotation.y,forward:forward.toArray(),position:root.position.toArray(),moving,reducedMotion,bob:body.position.y,roll:body.rotation.z,pitch:body.rotation.x,passenger:{approvedKittenClone:true,scale:NORTHSEA_BOAT_PASSENGER_SCALE,relativeToWalkingKitten:NORTHSEA_BOAT_PASSENGER_SCALE,sharedGeometryAndMaterials:true},hullScale:NORTHSEA_BOAT_HULL_SCALE,hullSize:hullSize.toArray(),hullClearanceRadius:NORTHSEA_BOAT_CLEARANCE_RADIUS,projectionFootprint:projectionFootprint(),allHeadingFootprint:NORTHSEA_BOAT_FOOTPRINT,localBounds:{min:bounds.min.toArray(),max:bounds.max.toArray()},bodySize:bodySize.toArray(),sprite:false,negativeScale:false,wake:false};
 }
 return{root,body,rider,update,inspect};
}
