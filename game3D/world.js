// A volume-built interpretation of the author's 1600×900 world, not a map plane.
// Inject THREE so the preview owns its renderer, lights and dependency version.
export function createWorld(THREE) {
  const group=new THREE.Group();group.name='SutraZen world terrain';
  let seed=196704;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const X=x=>(x-800)/10,Z=y=>(y-450)/10;
  const point=(x,y,h=1.08)=>new THREE.Vector3(X(x),h,Z(y));
  const standard=(color,extra={})=>new THREE.MeshStandardMaterial({color,roughness:.94,...extra});
  function paint(base,kind){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const c=canvas.getContext('2d');c.fillStyle=base;c.fillRect(0,0,256,256);
    for(let i=0;i<1100;i++){
      const x=random()*256,y=random()*256,v=random();c.fillStyle=v>.5?'rgba(255,244,199,.055)':'rgba(24,72,42,.045)';c.beginPath();c.ellipse(x,y,1+random()*5,.6+random()*2,random()*Math.PI,0,Math.PI*2);c.fill();
    }
    if(kind==='wood')for(let i=0;i<62;i++){
      const x=random()*256;c.strokeStyle=i%3?'rgba(82,40,20,.12)':'rgba(251,209,144,.24)';c.lineWidth=.5+random()*1.1;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+7,65,x-6,174,x+2,256);c.stroke();
    }
    if(kind==='water')for(let i=0;i<125;i++){
      const x=random()*256,y=random()*256;c.strokeStyle='rgba(211,247,241,'+(.04+random()*.07)+')';c.lineWidth=.45+random()*.7;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+5,y-2,x+9+random()*12,y-.4);c.stroke();
    }
    const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;
  }
  const grassMap=paint('#b2c47d','grass');grassMap.repeat.set(.075,.075);
  const ground=standard('#a2bd78',{map:grassMap}),cliff=standard('#9a7959'),cliffLower=standard('#8c8974'),sand=standard('#e5d2a1'),stone=standard('#b9b7a0'),woodMap=paint('#a97548','wood');
  const timber=standard('#ffffff',{map:woodMap}),darkWood=standard('#684b35'),roof=standard('#716255');
  const waterMap=paint('#388dad','water');waterMap.repeat.set(100,100);
  const seaMat=standard('#5d96bc',{map:waterMap,roughness:.48,metalness:.08});
  const seaGeo=new THREE.PlaneGeometry(2000,2000,64,48);seaGeo.rotateX(-Math.PI/2);
  const pos=seaGeo.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);pos.setY(i,-1.78+Math.sin(x*.58+z*.36)*.025+Math.cos(z*.8-x*.2)*.018);}seaGeo.computeVertexNormals();
  const sea=new THREE.Mesh(seaGeo,seaMat);sea.name='Deep open sea';sea.receiveShadow=true;group.add(sea);
  const shallowMat=standard('#6dbfc6',{roughness:.65,metalness:.02});
  function smoothPath(points,shape=true){
    const p=shape?new THREE.Shape():new THREE.Path();
    const a=points.map(([x,y])=>new THREE.Vector2(X(x),-Z(y)));
    const first=a[0].clone().add(a[a.length-1]).multiplyScalar(.5);p.moveTo(first.x,first.y);
    for(let i=0;i<a.length;i++){const next=a[(i+1)%a.length],mid=a[i].clone().add(next).multiplyScalar(.5);p.quadraticCurveTo(a[i].x,a[i].y,mid.x,mid.y);}p.closePath();return p;
  }
  function ellipse(cx,cy,rx,ry,n=28,variation=.055){return Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,r=1+variation*Math.sin(3*a+.7)+variation*.45*Math.cos(5*a);return [cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r];});}
  function slab(shape,top=1.02,depth=3.8,mat=ground,side=cliff){
    const geo=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:.15,bevelSize:.2,bevelSegments:2,steps:1,curveSegments:3});geo.rotateX(-Math.PI/2);geo.translate(0,top-depth-.15,0);
    const mesh=new THREE.Mesh(geo,[mat,side]);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh;
  }
  function shallows(points){
    const center=points.reduce((a,p)=>[a[0]+p[0]/points.length,a[1]+p[1]/points.length],[0,0]);
    const outline=points.map(p=>[center[0]+(p[0]-center[0])*1.027,center[1]+(p[1]-center[1])*1.055]);
    const geo=new THREE.ShapeGeometry(smoothPath(outline),7);geo.rotateX(-Math.PI/2);const mesh=new THREE.Mesh(geo,shallowMat);mesh.position.y=-1.64;mesh.receiveShadow=true;group.add(mesh);
  }
  const mainland=[
    [270,426],[295,383],[355,362],[395,380],[420,394],[451,389],[484,356],[551,344],[621,330],[700,330],[773,318],[840,307],[888,320],[929,308],[986,324],[1050,331],[1118,327],[1180,336],[1245,327],[1310,332],[1370,329],[1440,332],[1510,331],[1565,352],[1590,397],[1576,447],[1590,489],[1579,531],[1590,577],[1583,626],[1571,677],[1534,708],[1477,710],[1415,704],[1354,708],[1288,692],[1221,704],[1151,687],[1081,696],[1009,695],[939,710],[864,710],[789,707],[721,720],[651,708],[588,705],[531,713],[472,695],[418,689],[369,667],[329,631],[288,593],[272,550],[279,509],[265,469]
  ];
  const lakes=[
    {id:'aggregates_lake',cx:1312,cy:414,rx:64,ry:37,color:'#59bab6'},
    {id:'senses_lake',cx:1496,cy:414,rx:65,ry:38,color:'#69c1ba'},
    {id:'confidence_lagoon',cx:432,cy:540,rx:112,ry:57,color:'#69bfc0'},
    {id:'endeavor_boathouse',cx:1152,cy:531,rx:64,ry:30,color:'#70bdb6'},
    {id:'wholesome_lake',cx:912,cy:630,rx:98,ry:34,color:'#75c6b6'},
    {id:'jhana_water_garden',cx:1152,cy:630,rx:67,ry:28,color:'#76c5b4'}
  ];
  const landShape=smoothPath(mainland);for(const lake of lakes)landShape.holes.push(smoothPath(ellipse(lake.cx,lake.cy,lake.rx,lake.ry),false));
  shallows(mainland);slab(landShape);const lowerShape=smoothPath(mainland.map(p=>[925+(p[0]-925)*1.002,525+(p[1]-525)*1.002]));slab(lowerShape,-.6,1.15,cliffLower,cliffLower);
  const landmarkTargets=[];
  const rockGeo=new THREE.SphereGeometry(1,7,4),rockMat=standard('#c5baa1'),rockSpecs=[];
  const grassGeo=new THREE.BufferGeometry();grassGeo.setAttribute('position',new THREE.Float32BufferAttribute([
    -.08,0,0,.02,.55,.015,.10,0,0, 0,0,-.07,-.015,.42,.04,0,0,.1, -.06,0,-.02,-.16,.36,.01,.04,0,.04
  ],3));grassGeo.computeVertexNormals();const grassMat=standard('#72864a',{side:THREE.DoubleSide});const grassSpecs=[];
  const addRock=(x,z,y,sx,sy,sz)=>rockSpecs.push({x,z,y,sx,sy,sz,rot:random()*Math.PI});
  function addGrass(x,z,y=1.05,scale=1){grassSpecs.push({x,z,y,scale,rot:random()*Math.PI*2});}
  for(const lake of lakes){
    const pts=ellipse(lake.cx,lake.cy,lake.rx,lake.ry);const g=new THREE.ShapeGeometry(smoothPath(pts),10);g.rotateX(-Math.PI/2);
    const mesh=new THREE.Mesh(g,standard(lake.color,{roughness:.43,metalness:.06}));mesh.position.y=.58;mesh.receiveShadow=true;mesh.userData.landmarkId=lake.id;mesh.name=lake.id+' enclosed fresh water';group.add(mesh);landmarkTargets.push(mesh);
    const rim=smoothPath(ellipse(lake.cx,lake.cy,lake.rx+4.8,lake.ry+4.8));rim.holes.push(smoothPath(pts,false));slab(rim,1.045,.07,sand,sand);
    const ripplePoints=ellipse(lake.cx,lake.cy,lake.rx*.85,lake.ry*.85).map(([x,z])=>point(x,z,.60));
    const rippleGeo=new THREE.BufferGeometry().setFromPoints(ripplePoints);const ripple=new THREE.LineLoop(rippleGeo,new THREE.LineBasicMaterial({color:'#b9e2ca',transparent:true,opacity:.45}));group.add(ripple);
    const count=lake.id==='aggregates_lake'?34:15;
    for(let i=0;i<count;i++){
      const a=i/count*Math.PI*2+(random()-.5)*.2,rr=1.04+random()*.025;
      const x=X(lake.cx+Math.cos(a)*lake.rx*rr),z=Z(lake.cy+Math.sin(a)*lake.ry*rr),s=.17+random()*.27;
      addRock(x,z,1.06,s*(.9+random()*.7),s*.55,s*(.7+random()*.5));
      if(i%2===0)addGrass(X(lake.cx+Math.cos(a)*(lake.rx+10)),Z(lake.cy+Math.sin(a)*(lake.ry+10)),1.06,.7+random()*.7);
    }
  }
  // A continuous, thick southern peninsula supports the original Eightfold road.
  const roadNodes=[[128,423],[80,540],[66,625],[78,703],[128,770],[260,806],[430,813],[600,816],[850,810],[1100,810],[1320,810],[1440,810],[1510,759],[1480,693]].map(([x,z])=>point(x,z,1.04));
  const roadCurve=new THREE.CatmullRomCurve3(roadNodes,false,'centripetal');
  function curveRibbon(width,y,steps=90){
    const a=[],b=[];for(let i=0;i<=steps;i++){const t=i/steps,p=roadCurve.getPoint(t),v=roadCurve.getTangent(t);a.push([800+(p.x-v.z*width/2)*10,450+(p.z+v.x*width/2)*10]);b.push([800+(p.x+v.z*width/2)*10,450+(p.z-v.x*width/2)*10]);}return [...a,...b.reverse()];
  }
  const peninsula=curveRibbon(7.5);shallows(peninsula);slab(smoothPath(peninsula),.99,3.8,ground,cliff);const roadShape=smoothPath(curveRibbon(2.45));const roadGeo=new THREE.ShapeGeometry(roadShape,4);roadGeo.rotateX(-Math.PI/2);const road=new THREE.Mesh(roadGeo,standard('#ddc18d'));road.position.y=1.045;road.receiveShadow=true;group.add(road);
  for(const offset of [-1.32,1.32]){
    const ps=Array.from({length:151},(_,i)=>{const p=roadCurve.getPoint(i/150),v=roadCurve.getTangent(i/150);return new THREE.Vector3(p.x-v.z*offset,1.07,p.z+v.x*offset);});const curb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps),160,.045,5,false),standard('#eaddb9'));curb.receiveShadow=true;group.add(curb);
  }
  const harbor=ellipse(128,423,89,49,24,.07);shallows(harbor);slab(smoothPath(harbor),1.02,3.8);
  const treeSpecs=[];const tree=(x,z,scale=1,pink=false)=>treeSpecs.push({x,z,scale,pink,rot:random()*Math.PI*2});
  const islandCenters=[...[672,912,1152,1392].map(x=>[x,108]),...[432,672,912,1152,1392].map(x=>[x,243])];
  islandCenters.forEach(([cx,cy],i)=>{
    const pts=ellipse(cx,cy,i===2?75:82,43,28,.08);shallows(pts);slab(smoothPath(pts),.98,3.8);
    for(let j=0;j<5;j++){const a=j/5*Math.PI*2;tree(X(cx+Math.cos(a)*39),Z(cy+Math.sin(a)*20),.8+random()*.5,i%3===1);}
    for(let j=0;j<13;j++){const a=j/13*Math.PI*2,s=.25+random()*.35;addRock(X(cx+Math.cos(a)*78),Z(cy+Math.sin(a)*40),.91,s,s*.65,s*.75);}
    // Small stone mounds give distant islands silhouettes without invented labels.
    const mound=new THREE.Mesh(new THREE.SphereGeometry(1,10,7),stone);mound.scale.set(1.1,.9,1);mound.position.copy(point(cx,cy,1.15));mound.castShadow=true;mound.receiveShadow=true;group.add(mound);
  });
  function inside(x,y,points){let c=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[i],b=points[j];if(((a[1]>y)!==(b[1]>y))&&(x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]))c=!c;}return c;}
  for(let i=0;i<1100&&treeSpecs.length<140;i++){
    const x=290+random()*1280,y=random()<.68?345+random()*135:340+random()*352;
    if(!inside(x,y,mainland)||lakes.some(l=>Math.hypot((x-l.cx)/(l.rx+19),(y-l.cy)/(l.ry+19))<1))continue;
    if(Math.hypot((x-1312)/115,(y-630)/100)<1||Math.hypot((x-432)/70,(y-405)/60)<1)continue;
    tree(X(x),Z(y),.7+random()*.55,y>550&&random()>.45);if(random()>.55)addGrass(X(x)+.8,Z(y)+.8,1.07,1.1);
  }
  // Warm rounded inland hills preserve the northern mainland ridge.
  [[825,343,4.6,3.2],[889,333,4.8,4.7],[956,342,3.7,3.0]].forEach(([x,z,w,h])=>{const mesh=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),standard('#93a78c'));mesh.scale.set(w,h,w*.6);mesh.position.copy(point(x,z,.8));mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);});
  // Repeated trees and shore stones share geometry and draw calls.
  const trunkGeo=new THREE.CylinderGeometry(.10,.17,1.5,7,1),trunks=new THREE.InstancedMesh(trunkGeo,darkWood,treeSpecs.length);trunks.castShadow=true;trunks.receiveShadow=true;
  const crownGeo=new THREE.SphereGeometry(1,8,6);const crowns=new THREE.InstancedMesh(crownGeo,standard('#6f9556'),treeSpecs.length*2);crowns.castShadow=true;crowns.receiveShadow=true;
  const dummy=new THREE.Object3D(),color=new THREE.Color();
  treeSpecs.forEach((t,i)=>{
    dummy.position.set(t.x,1.08+.75*t.scale,t.z);dummy.rotation.set(0,t.rot,.04*Math.sin(i));dummy.scale.set(t.scale,t.scale,t.scale);dummy.updateMatrix();trunks.setMatrixAt(i,dummy.matrix);
    for(let j=0;j<2;j++){
      dummy.position.set(t.x+(j-.45)*.62*t.scale,1.08+(1.65+j*.7)*t.scale,t.z+(j-.5)*.25*t.scale);dummy.rotation.set(.1,t.rot,0);dummy.scale.set((1.2-j*.25)*t.scale,(.92-j*.04)*t.scale,(1.03-j*.1)*t.scale);dummy.updateMatrix();crowns.setMatrixAt(i*2+j,dummy.matrix);color.set(t.pink?(j?'#e8b5bc':'#d694a5'):(j?'#91ac63':'#668b4e'));color.offsetHSL((random()-.5)*.035,0,(random()-.5)*.07);crowns.setColorAt(i*2+j,color);
    }
  });group.add(trunks,crowns);
  for(let i=0;i<mainland.length;i++){
    const p=mainland[i];for(let j=0;j<3;j++){const x=X(p[0])+(random()-.5)*1.6,z=Z(p[1])+(random()-.5)*1.6,s=.2+random()*.45;addRock(x,z,.85,s*1.3,s*.8,s);}
  }
  const rocks=new THREE.InstancedMesh(rockGeo,rockMat,rockSpecs.length);rocks.castShadow=true;rocks.receiveShadow=true;rockSpecs.forEach((r,i)=>{dummy.position.set(r.x,r.y,r.z);dummy.rotation.set(.15,r.rot,.13);dummy.scale.set(r.sx,r.sy,r.sz);dummy.updateMatrix();rocks.setMatrixAt(i,dummy.matrix);color.set('#c5baa1').offsetHSL(0,0,(random()-.5)*.14);rocks.setColorAt(i,color);});group.add(rocks);
  const grasses=new THREE.InstancedMesh(grassGeo,grassMat,grassSpecs.length);grasses.castShadow=true;grassSpecs.forEach((g,i)=>{dummy.position.set(g.x,g.y,g.z);dummy.rotation.set(0,g.rot,0);dummy.scale.setScalar(g.scale);dummy.updateMatrix();grasses.setMatrixAt(i,dummy.matrix);});group.add(grasses);
  const lighthouse=new THREE.Group();lighthouse.name='六念燈塔 · timber lantern tower';lighthouse.position.copy(point(432,405));lighthouse.userData.landmarkId='recollection_lighthouse';group.add(lighthouse);landmarkTargets.push(lighthouse);
  function part(geo,mat,x,y,z,rx=0,ry=0,rz=0){const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);mesh.rotation.set(rx,ry,rz);mesh.castShadow=true;mesh.receiveShadow=true;lighthouse.add(mesh);return mesh;}
  part(new THREE.CylinderGeometry(1.42,1.55,.3,8),stone,0,.08,0);
  part(new THREE.CylinderGeometry(.73,.92,2.6,4),timber,0,1.48,0,0,Math.PI/4);
  for(const x of [-.66,.66])for(const z of [-.66,.66])part(new THREE.BoxGeometry(.12,3.05,.12),darkWood,x,1.70,z);
  for(const y of [.45,1.42,2.53]){
    part(new THREE.BoxGeometry(1.53,.12,1.53),darkWood,0,y,0);
    for(const side of [-1,1])part(new THREE.BoxGeometry(.13,.7,.045),darkWood,side*.66,y+.35,.7);
  }
  part(new THREE.BoxGeometry(2.12,.18,2.12),timber,0,2.85,0);
  const glass=standard('#ffd991',{roughness:.22,metalness:.05,emissive:'#ffb94f',emissiveIntensity:.52,transparent:true,opacity:.83});part(new THREE.BoxGeometry(1.1,1.14,1.1),glass,0,3.49,0);
  for(const x of [-.61,.61])for(const z of [-.61,.61])part(new THREE.BoxGeometry(.12,1.27,.12),darkWood,x,3.49,z);
  part(new THREE.BoxGeometry(1.45,.12,1.45),darkWood,0,4.06,0);
  const roofMesh=part(new THREE.ConeGeometry(1.67,.84,4),roof,0,4.50,0,0,Math.PI/4);roofMesh.name='Layered weathered wooden eaves';part(new THREE.CylinderGeometry(.08,.12,.35,8),timber,0,5.03,0);
  for(const side of [-1,1]){
    part(new THREE.BoxGeometry(2.0,.08,.08),darkWood,0,3.29,side*.96);part(new THREE.BoxGeometry(.08,.08,2.0),darkWood,side*.96,3.29,0);
    for(const v of [-.85,0,.85]){part(new THREE.BoxGeometry(.065,.49,.065),timber,v,3.05,side*.96);part(new THREE.BoxGeometry(.065,.49,.065),timber,side*.96,3.05,v);}
  }
  // A boardwalk extends from the coastal tower toward the northern sea.
  for(let i=0;i<19;i++){
    const z=-1.3-i*.21;part(new THREE.BoxGeometry(1.05,.09,.19),timber,0,.03,z);
    if(i%5===0)for(const x of [-.51,.51])part(new THREE.CylinderGeometry(.055,.075,3.2,6),darkWood,x,-1.5,z);
  }
  const anchors={truth_wheel_ruin:{x:X(1312),y:1.08,z:Z(630)},aggregates_lake:{x:X(1312),y:.60,z:Z(414)},recollection_lighthouse:{x:X(432),y:1.08,z:Z(405)}};
  return {group,anchors,landmarkTargets,bounds:{minX:-85,maxX:84,minZ:-43,maxZ:46},tick(time){waterMap.offset.x=Math.sin(time*.025)*.002;waterMap.offset.y=time*.0002;}};
}
