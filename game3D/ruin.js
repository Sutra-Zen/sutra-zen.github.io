/** Sculpted sandstone Dharma-wheel diorama. All silhouettes and openings are geometry.
 * The wheel is in the XY plane, its face toward +Z; feet of the group sit at Y=0.
 * No changes or dependencies on the production 2D renderer.
 */
export function createRuin(THREE) {
  const group = new THREE.Group();
  group.name = '法輪遺跡';
  const rand = seeded(314159);
  const stoneMap = paintStone(THREE);
  const stone = new THREE.MeshStandardMaterial({color:0xd6bd94,map:stoneMap,bumpMap:stoneMap,bumpScale:0.019,roughness:0.96});
  const pale = stone.clone(); pale.color.set(0xe6d1ad); pale.bumpScale=0.012;
  const worn = stone.clone(); worn.color.set(0xc4a77e);
  const dark = new THREE.MeshStandardMaterial({color:0x92764e,roughness:1});
  const ochre = new THREE.MeshStandardMaterial({color:0xb28c51,roughness:0.91});
  const moss = new THREE.MeshStandardMaterial({color:0x758b48,roughness:1});
  const mossLight = new THREE.MeshStandardMaterial({color:0x8c9d53,roughness:1});
  const leaf = new THREE.MeshStandardMaterial({color:0x648846,roughness:1,side:THREE.DoubleSide});
  const leafLight = leaf.clone();leafLight.color.set(0x9bb363);
  const mesh = (geo, mat, parent=group) => {
    const m=new THREE.Mesh(geo,mat);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  };
  const block=(w,h,d,x,y,z,mat=stone,r=.09)=>{
    const m=mesh(roundedBlock(THREE,w,h,d,r),mat);m.position.set(x,y+h/2,z);return m;
  };

  // Dress-stone footing: distinct ledges, a recessed shaft, a soft cap and neck.
  const foundation=block(2.95,.20,2.16,0,.025,0,worn,.12);
  foundation.rotation.y=-.018;
  block(2.58,.19,1.92,0,.225,.015,pale,.10);
  block(1.96,.83,1.48,0,.415,0,stone,.09);
  block(2.21,.18,1.72,0,1.245,0,pale,.08);
  block(.68,.42,.75,0,1.425,0,worn,.08);

  // Recessed front relief, carved into the pedestal instead of pasted text.
  const relief=mesh(roundedBlock(THREE,1.45,.49,.025,.06),worn);
  relief.position.set(0,.83,.752);
  const inset=mesh(roundedBlock(THREE,1.28,.35,.018,.045),stone);
  inset.position.set(0,.83,.77);
  for(let i=-1;i<=1;i++){
    const petal=new THREE.Shape();
    petal.moveTo(0,0);petal.bezierCurveTo(-.12,.08,-.16,.21,0,.29);petal.bezierCurveTo(.16,.21,.12,.08,0,0);
    const p=mesh(new THREE.ExtrudeGeometry(petal,{depth:.014,steps:1,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:10}),dark);
    p.position.set(0,.68,.789);p.rotation.z=i*.69;p.scale.setScalar(i===0?.82:.72);
  }

  const wheel = new THREE.Group();wheel.name='鏤空八輻石法輪';wheel.position.set(0,3.37,0);group.add(wheel);
  const outline=new THREE.Shape();outline.absarc(0,0,1.65,0,Math.PI*2,false);
  const opening=new THREE.Path();opening.absarc(0,0,1.335,0,Math.PI*2,true);outline.holes.push(opening);
  const ringGeo=new THREE.ExtrudeGeometry(outline,{depth:.44,steps:1,bevelEnabled:true,bevelSize:.055,bevelThickness:.075,bevelSegments:4,curveSegments:112});
  ringGeo.translate(0,0,-.22);
  weatherRing(ringGeo);
  mesh(ringGeo,stone,wheel);

  // Each spoke has its own tapered, bevelled solid. The eight openings are empty.
  const spokeShape=new THREE.Shape();
  spokeShape.moveTo(-.104,.245);spokeShape.quadraticCurveTo(-.095,.83,-.155,1.405);
  spokeShape.quadraticCurveTo(0,1.455,.155,1.405);spokeShape.quadraticCurveTo(.095,.83,.104,.245);
  spokeShape.quadraticCurveTo(0,.215,-.104,.245);
  const spokeGeo=new THREE.ExtrudeGeometry(spokeShape,{depth:.33,steps:1,bevelEnabled:true,bevelSize:.036,bevelThickness:.04,bevelSegments:3,curveSegments:12});spokeGeo.translate(0,0,-.165);
  for(let i=0;i<8;i++){
    const spoke=mesh(spokeGeo,i%3===0?pale:stone,wheel);spoke.rotation.z=i*Math.PI/4;
    // A small, genuine stone joint at the rim catches raking light.
    const joint=mesh(new THREE.SphereGeometry(.078,12,8),pale,wheel);
    joint.position.set(Math.sin(-i*Math.PI/4)*1.50,Math.cos(i*Math.PI/4)*1.50,.297);joint.scale.set(1,.86,.25);
  }
  const hub=mesh(new THREE.CylinderGeometry(.34,.34,.65,64,1),pale,wheel);hub.rotation.x=Math.PI/2;
  const boss=mesh(new THREE.SphereGeometry(.235,32,18),stone,wheel);boss.position.z=.34;boss.scale.set(1,1,.30);
  const backBoss=mesh(new THREE.SphereGeometry(.23,28,14),stone,wheel);backBoss.position.z=-.34;backBoss.scale.set(1,1,.24);
  for(const side of [-1,1]){
    const line=mesh(new THREE.TorusGeometry(1.515,.0105,5,128),ochre,wheel);line.position.z=side*.301;line.castShadow=false;
    const hubRing=mesh(new THREE.TorusGeometry(.266,.018,8,64),dark,wheel);hubRing.position.z=side*.337;
    // Incised radial seams remain understated and readable from oblique views.
    for(let i=0;i<8;i++){
      const a=(i+.5)*Math.PI/4;
      const crease=mesh(roundedBlock(THREE,.013,.164,.009,.004),dark,wheel);
      crease.position.set(Math.sin(a)*1.50,Math.cos(a)*1.50,side*.307);crease.rotation.z=-a;crease.castShadow=false;
    }
  }

  // The broken stone posts echo the original illustrated ruins, placed behind
  // the sculpture. The front right remains open for the kitten.
  for(const [x,z,levels] of [[-2.83,-1.04,4],[2.80,-1.16,3]]){
    block(.95,.14,.94,x,.02,z,worn,.10);
    let y=.16;
    for(let i=0;i<levels;i++){
      const h=.43+(i===levels-1?.075:0);
      const b=block(.64+(i%2)*.035,h,.68,x+(i%2?.023:-.016),y,z, i%2?pale:stone,.065);
      b.rotation.y=(i%2?1:-1)*.025;y+=h+.023;
    }
    const cap=block(.79,.16,.81,x,y-.01,z,pale,.08);cap.rotation.z=(x<0?-.03:.045);
    // Weathered joint streaks live on the masonry rather than in billboards.
    for(let k=0;k<2;k++){
      const p=mesh(new THREE.SphereGeometry(.12,10,7),moss);
      p.position.set(x+(rand()-.5)*.34,.25+k*.5,z+.35);p.scale.set(1,.28,.35);p.castShadow=false;
    }
  }
  const fallen=block(1.10,.37,.63,-3.35,.04,-.02,worn,.11);fallen.rotation.set(.07,.37,-.06);
  const chip=block(.59,.28,.60,3.45,.04,-.42,stone,.10);chip.rotation.y=-.4;

  // Worn approach stones, with gaps that leave the grass visible.
  for(let i=0;i<7;i++){
    const z=1.56+i*.34, x=Math.sin(i*1.7)*.30;
    const b=block(.63+rand()*.30,.075+rand()*.025,.36+rand()*.16,x,.015,z,i%2?worn:pale,.09);
    b.rotation.y=(rand()-.5)*.28;
  }

  const rockGeo=rockGeometry(THREE);
  const pebblePositions=[[-3.7,1.28,.46],[-3.3,1.67,.27],[-3.9,-1.76,.38],[-2.12,-2.1,.22],[-1.4,-1.65,.20],[1.70,-1.8,.24],[3.6,-1.75,.38],[3.9,.18,.25],[3.7,2.0,.20],[-2.1,.79,.15],[-1.65,.61,.18],[1.67,.61,.14]];
  for(const [x,z,size] of pebblePositions){
    const p=mesh(rockGeo,rand()>.45?stone:worn);p.position.set(x,.04+size*.23,z);p.scale.set(size*1.25,size*.63,size*.95);p.rotation.set(rand()*.3,rand()*6.28,rand()*.2);
  }

  const grassGeo=grassGeometry(THREE);
  const tufts=[[-3.5,1.4],[-3.8,-1.6],[-2.3,-1.8],[-2.1,-.7],[-1.52,-.69],[1.58,-.72],[2.1,-1.8],[3.3,-1.6],[3.72,.5],[3.65,2.2],[-1.12,2.1],[-.8,3.5],[1,3.1],[-2.8,2.6]];
  for(const [x,z] of tufts){
    const p=mesh(grassGeo,rand()>.6?leafLight:leaf);p.position.set(x,.02,z);p.rotation.y=rand()*6.28;p.scale.setScalar(.78+rand()*.55);p.castShadow=false;
  }
  // Soft lichen volumes settle into the lower ledges and rear-facing stone.
  for(const [x,y,z,sx,sy,sz] of [[-1.14,.43,.63,.22,.025,.13],[.8,.43,.71,.30,.026,.12],[-.88,1.26,.67,.20,.02,.10],[.43,1.43,-.58,.32,.02,.16],[-.19,.22,-.98,.54,.018,.13]]){
    const p=mesh(new THREE.SphereGeometry(1,12,8),rand()>.5?moss:mossLight);p.position.set(x,y,z);p.scale.set(sx,sy,sz);p.castShadow=false;
  }
  group.userData={kind:'stone-dharma-wheel-ruin',wheelRadius:1.705,wheelThickness:.59,wheelCentreY:3.37,recommendedKittenPosition:{x:2.4,y:0,z:1.2},geometryOpenings:8};
  return group;
}

function seeded(seed){return ()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
function paintStone(THREE){
  const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d'),rand=seeded(5512);
  ctx.fillStyle='#ddd1b8';ctx.fillRect(0,0,512,512);
  for(let i=0;i<8000;i++){
    const x=rand()*512,y=rand()*512,r=.25+rand()*1.5;ctx.fillStyle=rand()>.55?'rgba(112,83,46,.075)':'rgba(255,250,222,.20)';ctx.beginPath();ctx.ellipse(x,y,r,r*.7,rand()*3.14,0,6.283);ctx.fill();
  }
  for(let i=0;i<90;i++){
    const x=rand()*512,y=rand()*512;ctx.strokeStyle='rgba(133,110,69,.035)';ctx.lineWidth=.5+rand()*3;ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+18,y-6,x+30,y+5,x+55,y-2);ctx.stroke();
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;
}
function roundedBlock(THREE,w,h,d,r){
  const s=new THREE.Shape(),x=-w/2,y=-h/2;r=Math.min(r,w*.2,h*.3);const b=Math.min(.025,h*.09,d*.13);
  s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
  const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.001,d-b*2),steps:1,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:5});g.translate(0,0,-(d-b*2)/2);return g;
}
function weatherRing(g){
  const p=g.getAttribute('position');
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=Math.hypot(x,y),a=Math.atan2(y,x),n=.004*Math.sin(a*17)+.003*Math.sin(a*29+.7);
    p.setXYZ(i,x*(1+n/r),y*(1+n/r),z+.003*Math.sin(a*13)*Math.sin(r*8));
  }
  p.needsUpdate=true;g.computeVertexNormals();
}
function rockGeometry(THREE){
  const g=new THREE.SphereGeometry(1,12,9),p=g.getAttribute('position');
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const n=1+.10*Math.sin(x*4+y*3+z*5)+.055*Math.cos(x*9-z*6);p.setXYZ(i,x*n,y*n,z*n);
  }
  g.computeVertexNormals();return g;
}
function grassGeometry(THREE){
  const positions=[],normals=[],uvs=[],indices=[],rand=seeded(911);
  for(let i=0;i<8;i++){
    const angle=i*2.4,dx=Math.cos(angle),dz=Math.sin(angle),h=.23+rand()*.24,bend=.10+rand()*.13,base=positions.length/3;
    for(let j=0;j<=5;j++){
      const t=j/5,w=.029*(1-t)+.001,y=t*h,b=t*t*bend;
      for(const side of [-1,1]){positions.push(dx*b+dz*w*side,y,dz*b-dx*w*side);uvs.push((side+1)/2,t);}
    }
    for(let j=0;j<5;j++){const k=base+j*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.setIndex(indices);g.computeVertexNormals();return g;
}
