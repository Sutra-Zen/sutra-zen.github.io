import {T} from '../../play/worldmap-v4/text.js?v=integrated-game-1';
import {createWorldGeography} from './world-environment.js?v=integrated-world-1';
import {buildGrandArchitecture} from './grand-architecture.js?v=integrated-world-1';
import {buildLakeGarden} from './lake-gardens.js?v=integrated-world-1';
import {buildConditionsCourt} from './conditions-court.js?v=integrated-world-1';

/** Complete-map architecture for the opt-in study. All models are true volume;
 * the original map IDs/1600×900 coordinates remain the authority. Geometry is
 * batched by material rather than adding a draw call for every plank or flower.
 */
export function createWorldLandmarks(THREE,{world,landmarks,phone=false,scenicTerrain=null}){
  const group=new THREE.Group();group.name='手繪山海・完整地標建築';group.userData.artLandmarks=true;
  const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),M=new THREE.Matrix4(),N=new THREE.Matrix3(),dummy=new THREE.Object3D();
  let seed=73291;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const batches=new Map(),stats={},anchors={},descriptions={},grandArchitecture={},lakeGardens={},geography=createWorldGeography(THREE,world,{landmarks});let center=V(),heading=0,station='',conditionsCourt=null;
  const sides=phone?8:12;
  function paint(base,kind){
    const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,256,256);
    for(let i=0;i<800;i++){
      const x=rnd()*256,y=rnd()*256;g.strokeStyle=i%3?'rgba(255,246,218,.12)':'rgba(59,52,32,.09)';g.lineWidth=.4+rnd()*.9;
      if(kind==='wood'){g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+2,y+8,x-2,y+22,x+1,y+40+rnd()*35);g.stroke();}
      else{g.fillStyle=i%3?'rgba(255,249,227,.16)':'rgba(74,65,40,.10)';g.beginPath();g.ellipse(x,y,.4+rnd()*2.1,.3+rnd()*1.2,rnd()*6.28,0,6.28);g.fill();}
    }
    const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.anisotropy=phone?2:4;return tex;
  }
  const stoneTex=paint('#d8c6a3','stone'),woodTex=paint('#b27a45','wood'),roofTex=paint('#9d7551','wood');
  function mirrorPaint(){
    const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d'),sky=g.createLinearGradient(0,0,0,256);sky.addColorStop(0,'#b5d8db');sky.addColorStop(.55,'#e3e9d5');sky.addColorStop(.7,'#c9d4ad');sky.addColorStop(1,'#90ac86');g.fillStyle=sky;g.fillRect(0,0,128,256);
    g.fillStyle='rgba(255,251,231,.65)';for(const [x,y,w]of [[28,53,40],[95,90,28],[52,121,23]]){g.beginPath();g.ellipse(x,y,w,7,-.08,0,6.28);g.fill();}
    g.fillStyle='rgba(117,154,117,.48)';g.beginPath();g.moveTo(0,195);g.bezierCurveTo(28,166,39,192,62,176);g.bezierCurveTo(83,162,104,177,128,163);g.lineTo(128,256);g.lineTo(0,256);g.fill();
    g.fillStyle='rgba(255,255,235,.14)';g.beginPath();g.moveTo(18,0);g.lineTo(31,0);g.lineTo(101,256);g.lineTo(82,256);g.fill();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=phone?2:4;return t;
  }
  function material(color,options={}){return new THREE.MeshStandardMaterial({color,roughness:.94,vertexColors:true,...options});}
  const mats={
    stone:material('#ffffff',{map:stoneTex,bumpMap:stoneTex,bumpScale:.018}),pale:material('#f3e5c7',{map:stoneTex}),darkStone:material('#b5aa91',{map:stoneTex}),
    wood:material('#ffffff',{map:woodTex,bumpMap:woodTex,bumpScale:.016}),darkWood:material('#776049',{map:woodTex}),roof:material('#b6ac9b',{map:roofTex}),
    terra:material('#c88852',{map:roofTex}),gold:material('#dab66b',{roughness:.72}),leaf:material('#839b66',{side:THREE.DoubleSide}),lightLeaf:material('#a6b878',{side:THREE.DoubleSide}),
    blossom:material('#e8b6bb',{side:THREE.DoubleSide}),ivory:material('#f2e8d0',{side:THREE.DoubleSide}),purple:material('#b6a2c9',{side:THREE.DoubleSide}),yellow:material('#e1c76b',{side:THREE.DoubleSide}),
    teal:material('#6b9c94'),soil:material('#9c8161'),water:material('#86b9ad',{roughness:.45,metalness:.05}),glass:material('#efd8a2',{emissive:'#e4b569',emissiveIntensity:.12,roughness:.5}),
    mirror:material('#ffffff',{map:mirrorPaint(),roughness:.23,metalness:.08}),cloth:material('#eee1bd',{side:THREE.DoubleSide}),
    slateRoof:material('#ffffff',{map:paint('#537b89','wood')}),copperRoof:material('#ffffff',{map:paint('#d77938','wood')}),warmWall:material('#f5d99b',{map:stoneTex}),bannerRed:material('#d6684c',{side:THREE.DoubleSide}),
    lotusLeaf:material('#3b995c'),lotusLeafLight:material('#64b96e'),lotusLeafDark:material('#26764b'),lotusVein:material('#90c578'),lotusStem:material('#46854f'),lotusReed:material('#62a84e',{side:THREE.DoubleSide}),
    lotusRose:material('#e978a2',{side:THREE.DoubleSide}),lotusBlush:material('#f6b3c9',{side:THREE.DoubleSide}),lotusCream:material('#fff4d5',{side:THREE.DoubleSide}),lotusPeach:material('#f4c27d',{side:THREE.DoubleSide}),lotusGold:material('#e5bb59'),
    lotusRipple:material('#b4e0d0',{transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide,roughness:.55}),
  };
  for(const [key,m]of Object.entries(mats)){m.name='art-landmark:'+key;const role=({stone:'stone',pale:'stone',darkStone:'stone',wood:'wood',darkWood:'wood',roof:'roof',terra:'roof',slateRoof:'roof',copperRoof:'roof',warmWall:'stone',leaf:'leaf',lightLeaf:'leaf',water:'water'})[key];if(role)m.userData.artRole=role;}
  const geo={box:new THREE.BoxGeometry(1,1,1),sphere:new THREE.SphereGeometry(1,phone?8:12,phone?6:8),cylinder:new THREE.CylinderGeometry(1,1,1,sides),cone:new THREE.ConeGeometry(1,1,sides),disc:new THREE.CircleGeometry(1,phone?24:40),torus:new THREE.TorusGeometry(1,.065,6,phone?32:48)};
  function append(g,key,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,tint=null){
    const cosine=Math.cos(heading),sine=Math.sin(heading);dummy.position.set(center.x+x*cosine+z*sine,center.y+y,center.z+z*cosine-x*sine);dummy.rotation.set(rx,ry+heading,rz);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();M.copy(dummy.matrix);N.getNormalMatrix(M);
    let b=batches.get(key);if(!b){b={p:[],n:[],uv:[],c:[],ranges:[]};batches.set(key,b);}const at=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,ix=g.index;
    const color=tint?new THREE.Color(tint):new THREE.Color().setScalar(.95+rnd()*.085),v=V(),nn=V();
    const start=b.p.length/9;
    for(let i=0;i<(ix?ix.count:at.count);i++){const j=ix?ix.getX(i):i;v.fromBufferAttribute(at,j).applyMatrix4(M);nn.fromBufferAttribute(n,j).applyMatrix3(N).normalize();b.p.push(v.x,v.y,v.z);b.n.push(nn.x,nn.y,nn.z);b.uv.push(u?u.getX(j):0,u?u.getY(j):0);b.c.push(color.r,color.g,color.b);}
    const end=b.p.length/9,previous=b.ranges.at(-1);
    if(previous?.id===station&&previous.end===start)previous.end=end;else b.ranges.push({start,end,id:station});
    stats[station]=(stats[station]||0)+(ix?ix.count:at.count)/3;
  }
  const box=(key,w,h,d,x,y,z,ry=0)=>append(geo.box,key,x,y,z,w,h,d,0,ry);
  const ball=(key,rx,ry,rz,x,y,z)=>append(geo.sphere,key,x,y,z,rx,ry,rz);
  function post(key,r,h,x,y,z,rt=r){const g=new THREE.CylinderGeometry(rt,r,h,sides);append(g,key,x,y+h/2,z);g.dispose();}
  function beam(key,a,b,r=.045){const va=V(...a),vb=V(...b),len=va.distanceTo(vb),mid=va.clone().add(vb).multiplyScalar(.5),q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),vb.sub(va).normalize()),e=new THREE.Euler().setFromQuaternion(q);append(geo.cylinder,key,mid.x,mid.y,mid.z,r,len,r,e.x,e.y,e.z);}
  function curve(key,points,r=.045,segments=12){const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>V(...p))),segments,r,phone?5:7,false);append(g,key);g.dispose();}
  function ring(key,r,t,x,y,z,rx=0,ry=0,sz=1){const g=new THREE.TorusGeometry(r,t,6,phone?32:48);append(g,key,x,y,z,1,1,sz,rx,ry);g.dispose();}
  function slab(w,d,x=0,y=.07,z=0,key='stone'){box(key,w,.16,d,x,y,z);box('pale',w+.15,.075,d+.15,x,y+.10,z);}
  function stoneSteps(x,z,width=1.6,count=3,up=.15,depth=.34){for(let i=0;i<count;i++)box(i%2?'pale':'stone',width,up*(i+1),depth,x,up*(i+1)/2,z-i*depth);}
  function leaf(key,x,y,z,scale=1,ry=0,rx=0){
    const p=[],uv=[],idx=[];for(let row=0;row<=4;row++){const t=row/4,w=Math.sin(Math.PI*t)*.18*scale;for(const sign of [-1,1]){p.push(sign*w,Math.sin(Math.PI*t)*.055*scale,(t-.5)*.65*scale);uv.push((sign+1)/2,t);}}
    for(let j=0;j<4;j++){const a=j*2;idx.push(a,a+2,a+1,a+1,a+2,a+3);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();append(g,key,x,y,z,1,1,1,rx,ry);g.dispose();
  }
  function flower(key,x,z,scale=1,y=.01){
    const h=.24*scale;post('leaf',.012*scale,h,x,y,z);leaf('leaf',x-.025*scale,y+h*.5,z,.3*scale,.5,.3);
    for(let j=0;j<5;j++){const a=j/5*Math.PI*2;leaf(key,x+Math.sin(a)*.075*scale,y+h,z+Math.cos(a)*.075*scale,.44*scale,a,-.16);}
    ball('yellow',.035*scale,.026*scale,.035*scale,x,y+h+.005,z);
  }
  function lotus(x,z,scale=1,key='blossom',y=-.39){
    append(geo.disc,'lightLeaf',x,y,z,.51*scale,.51*scale,1,-Math.PI/2);
    for(let layer=0;layer<2;layer++)for(let j=0;j<(layer?6:8);j++){const a=j/(layer?6:8)*Math.PI*2+layer*.4;leaf(key,x+Math.sin(a)*.10*scale,y+.08*scale+layer*.06*scale,z+Math.cos(a)*.10*scale,(layer?.71:1)*scale,a,layer?-.8:-.48);}
    ball('yellow',.1*scale,.08*scale,.1*scale,x,y+.15*scale,z);
  }
  function roof(x,y,z,r=2,h=.75,n=6,key='roof',angle=0){
    const p=[],uv=[],idx=[],rings=7,segments=n*4;
    for(let j=0;j<=rings;j++){const t=j/rings;for(let k=0;k<=segments;k++){const a=k/segments*Math.PI*2+angle,sector=Math.PI*2/n,local=(a-angle+sector)%sector-sector*.5,rr=r*t*Math.cos(Math.PI/n)/Math.cos(local),yy=h*Math.pow(1-t,.75)+Math.pow(Math.max(0,t-.72)/.28,2)*.14;p.push(Math.sin(a)*rr,yy,Math.cos(a)*rr);uv.push(k/segments*4,t*3);}}
    for(let j=0;j<rings;j++)for(let k=0;k<segments;k++){const a=j*(segments+1)+k,b=a+segments+1;idx.push(a,b,a+1,a+1,b,b+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();append(g,key,x,y,z);g.dispose();
    for(let k=0;k<n;k++){const a=k/n*Math.PI*2+angle,aa=(k+1)/n*Math.PI*2+angle;curve('gold',[[x,y+h+.015,z],[x+Math.sin(a)*r*.5,y+h*.53,z+Math.cos(a)*r*.5],[x+Math.sin(a)*r,y+.15,z+Math.cos(a)*r]],.026,7);beam('darkWood',[x+Math.sin(a)*r,y+.12,z+Math.cos(a)*r],[x+Math.sin(aa)*r,y+.12,z+Math.cos(aa)*r],.055);}
    ball('gold',.095,.13,.095,x,y+h+.1,z);
  }
  function pavilion(x=0,z=0,r=1.6,n=6,key='roof',y=0){
    post('stone',r+.17,.18,x,y,z);post('pale',r+.28,.09,x,y+.18,z);post('wood',r,.11,x,y+.30,z);
    for(let j=0;j<n;j++){const a=j/n*Math.PI*2;post('darkWood',.085,2.20,x+Math.sin(a)*r*.76,y+.33,z+Math.cos(a)*r*.76);post('gold',.11,.10,x+Math.sin(a)*r*.76,y+.35,z+Math.cos(a)*r*.76);}
    roof(x,y+2.48,z,r+ .42,.76,n,key);post('darkWood',.085,.16,x,y+2.25,z);ball('glass',.18,.23,.18,x,y+2.02,z);
    stoneSteps(x,z+r+.62,r*.9,3,.11,.25);
  }
  function lantern(x,y,z,scale=1){
    post('darkWood',.055*scale,1.8*scale,x,y,z);box('darkWood',.78*scale,.065*scale,.09*scale,x+.27*scale,y+1.8*scale,z);beam('gold',[x+.56*scale,y+1.8*scale,z],[x+.56*scale,y+1.52*scale,z],.018*scale);
    ball('glass',.16*scale,.24*scale,.16*scale,x+.56*scale,y+1.28*scale,z);post('darkWood',.19*scale,.07*scale,x+.56*scale,y+1.48*scale,z);post('gold',.12*scale,.06*scale,x+.56*scale,y+1.02*scale,z);
  }
  function deck(x,z,w=3,d=2,y=.16){
    for(let j=0;j<Math.ceil(d/.18);j++)box('wood',w,.09,.16,x,y,z-d/2+j*.18);
    for(const dx of [-w*.45,w*.45])for(const dz of [-d*.4,d*.4])post('darkWood',.085,3.5,x+dx,y-3.5,z+dz);
    for(const side of [-1,1]){for(const dx of [-w*.44,0,w*.44])post('wood',.055,.65,x+dx,y,z+side*d*.44);box('darkWood',w,.075,.065,x,y+.65,z+side*d*.44);}
  }
  function maple(x=0,z=0,scale=1,pink=false){
    curve('darkWood',[[x,0,z],[x-.12*scale,1.1*scale,z+.05],[x+.18*scale,2.55*scale,z],[x,3.65*scale,z-.1]],.13*scale,14);
    for(let j=0;j<6;j++){const a=j/6*6.28,tx=x+Math.sin(a)*1.32*scale,tz=z+Math.cos(a)*1.22*scale,ty=(2.2+(j%3)*.31)*scale;curve('wood',[[x,1.25*scale,z],[x+Math.sin(a)*.58*scale,ty-.24*scale,z+Math.cos(a)*.45*scale],[tx,ty,tz]],.055*scale,8);}
    const count=phone?85:125;for(let j=0;j<count;j++){const a=rnd()*6.28,r=Math.sqrt(rnd())*1.55*scale,y=(2.5+rnd()*1.0)*scale;leaf(pink?'blossom':(j%3?'lightLeaf':'yellow'),x+Math.sin(a)*r,y,z+Math.cos(a)*r,.70+rnd()*.55,rnd()*6.28,(rnd()-.5)*1.0);}
  }
  function pine(x,z,scale=1){post('darkWood',.11*scale,2.3*scale,x,0,z);for(let i=0;i<5;i++)append(geo.cone,i%2?'leaf':'lightLeaf',x,(.72+i*.42)*scale,z,(.94-i*.13)*scale,.83*scale,(.94-i*.13)*scale,0,i*.31);}
  function mirror(x,z,scale=1,ry=0){
    append(geo.disc,'mirror',x,1.17*scale,z,.66*scale,1.02*scale,1,0,ry);const g=new THREE.TorusGeometry(1,.065,6,phone?28:48);append(g,'gold',x,1.17*scale,z,.68*scale,1.05*scale,.68*scale,0,ry);g.dispose();
    box('stone',1.4*scale,.18,.65*scale,x,.09,z);beam('darkWood',[x,.1,z-.13],[x,1.8*scale,z-.14],.055*scale);
    for(let i=0;i<4;i++)leaf('ivory',x+Math.sin(i)*.4*scale,1.35*scale+i*.13*scale,z+.012,.24*scale,i*.6,-.6);
  }
  function sailboat(x,z,scale=1,y=-.40){
    const shape=new THREE.Shape();shape.moveTo(-.62,-1.2);shape.quadraticCurveTo(-.94,-.42,-.70,.75);shape.quadraticCurveTo(-.56,1.30,0,1.65);shape.quadraticCurveTo(.56,1.30,.70,.75);shape.quadraticCurveTo(.94,-.42,.62,-1.2);shape.quadraticCurveTo(0,-1.45,-.62,-1.2);
    const g=new THREE.ExtrudeGeometry(shape,{depth:.35,bevelEnabled:true,bevelSize:.08,bevelThickness:.06,bevelSegments:2,curveSegments:phone?6:10});g.rotateX(-Math.PI/2);append(g,'wood',x,y,z,scale,scale,scale);g.dispose();
    box('darkWood',.72*scale,.055,2*scale,x,y+.12,z);for(let j=0;j<5;j++)box('wood',1.1*scale,.055,.16*scale,x,y+.20,z-.84*scale+j*.40*scale);
    post('wood',.048*scale,3.1*scale,x,y+.10,z);curve('cloth',[[x,y+3.0*scale,z],[x-.75*scale,y+2.05*scale,z+.10],[x-1.16*scale,y+.7*scale,z]],.018*scale,8);
    const p=[],uv=[],ix=[];for(let j=0;j<=7;j++){const t=j/7,width=(.11+Math.sin(Math.PI*t*.85)*1.02)*scale;for(let k=0;k<=4;k++){const s=k/4;p.push(x-width*s,y+(.72+2.25*(1-t))*scale,z+Math.sin(Math.PI*s)*Math.sin(Math.PI*t)*.23*scale);uv.push(s,t);}}
    for(let j=0;j<7;j++)for(let k=0;k<4;k++){const a=j*5+k,b=a+5;ix.push(a,b,a+1,a+1,b,b+1);}const sail=new THREE.BufferGeometry();sail.setAttribute('position',new THREE.Float32BufferAttribute(p,3));sail.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));sail.setIndex(ix);sail.computeVertexNormals();append(sail,'cloth');sail.dispose();beam('darkWood',[x,y+3.1*scale,z],[x+.6*scale,y+.18,z+1.1*scale],.012*scale);
  }
  function bridge(x=0,z=0,scale=1,theme='mindfulness'){
    const length=6.4*scale,width=2.45*scale,deckY=t=>.08+Math.sin(t*Math.PI)*.65;
    for(let j=0;j<28;j++){const t=j/27,xx=x+(t-.5)*length;box('wood',length/27-.018,.10,width,xx,deckY(t),z);}
    for(const side of [-1,1]){
      const points=[];for(let j=0;j<=12;j++){const t=j/12;points.push([x+(t-.5)*length,deckY(t)+.74,z+side*width*.49]);if(j%2===0){post('wood',.065,.75,x+(t-.5)*length,deckY(t)-.01,z+side*width*.49);ball('gold',.083,.07,.083,x+(t-.5)*length,deckY(t)+.77,z+side*width*.49);}}
      curve('darkWood',points,.055,20);curve('wood',points.map(p=>[p[0],p[1]-.32,p[2]]),.035,20);
      curve('darkWood',Array.from({length:17},(_,i)=>{const t=i/16;return [x+(t-.5)*length,deckY(t)-.14,z+side*width*.37];}),.10,24);
    }
    for(const side of [-1,1]){
      box('stone',.8,.18,2.8*scale,x+side*length*.51,.015,z);
      for(const dz of [-width*.35,width*.35]){const xx=side*1.78*scale,t=xx/length+.5,top=deckY(t)-.12;post('darkWood',.13,top+4.25,x+xx,-4.25,z+dz);post('stone',.24,.42,x+xx,-3.2,z+dz);}
    }
    if(theme==='mindfulness'){
      append(geo.disc,'teal',x,1.31,z+width*.50,.21,.21,1);ring('gold',.22,.022,x,1.31,z+width*.50+.01);lantern(x-length*.54,.15,z-width*.54,.68);
    }else if(theme==='ethics'){
      for(const side of [-1,1])for(const xx of [-1.7,1.7]){box('darkWood',.62,.22,.28,x+xx,.94,z+side*1.05);for(let j=0;j<3;j++)flower(j%2?'ivory':'yellow',x+xx+(j-1)*.15,z+side*1.05,.55,1.05);}
    }else if(theme==='concentration'){
      for(const side of [-1,1]){post('pale',.35,.35,x+side*length*.58,.0,z+1.12*scale);lotus(x+side*length*.58,z+1.12*scale,.57,'ivory',.40);}
    }else{
      for(const side of [-1,1]){box('pale',.4,1.15,.4,x+side*length*.55,.6,z-1.16*scale);ball('gold',.18,.17,.18,x+side*length*.55,1.27,z-1.16*scale);}for(let j=0;j<2;j++)leaf('yellow',x+(j?-.18:.18),1.44,z+1.02,.40,j?-.5:.5,-.4);
    }
  }
  function roadLandmark(){
    // A compact masonry lookout at the authored coordinate. The short stone
    // approach reaches the near shoulder and stops before the Eightfold road.
    const width=2.7,depth=1.5;
    box('stone',width,.20,depth,0,.04,0);box('pale',width+.08,.06,depth+.08,0,.17,0);
    for(const x of [-1.0,1.0])for(const z of [-.48,.48]){box('darkStone',.42,3.8,.42,x,-1.91,z);box('stone',.61,.25,.61,x,-3.68,z);}
    let bank=1.4;while(bank<2.5&&!geography.containsLand(center.x,center.z+bank,.10))bank+=.1;
    const start=.63,end=bank+.32,length=end-start;
    box('stone',1.05,.20,length,0,.02,(start+end)/2);for(const z of [start+.15,end-.15])box('darkStone',.33,3.6,.33,0,-1.9,z);
    for(const x of [-1.15,0,1.15])post('stone',.055,.55,x,.20,-.69);box('pale',2.4,.07,.075,0,.75,-.69);
    lantern(-1.02,.20,-.40,.80);
  }
  function bookPlatform(){deck(0,0,3.8,2.5,-1.12);slab(1.85,.90,0,-.84,0);box('darkWood',1.8,.12,1.0,0,-.65,0);
    for(const side of [-1,1]){const shape=new THREE.Shape();shape.moveTo(0,0);shape.lineTo(side*.75,.08);shape.lineTo(side*.75,1.05);shape.lineTo(0,.92);shape.closePath();const g=new THREE.ShapeGeometry(shape);append(g,'cloth',0,-.64,0,1,1,1,-Math.PI/3);g.dispose();post('gold',.065,1.1,side*.78,-.63,-.2);}
    lantern(-1.6,-1.12,-.9,.7);}
  function grand(kind){
    return buildGrandArchitecture(THREE,kind,{append,box,ball,post,beam,curve,ring,slab,stoneSteps,lantern,sailboat,phone,anchorY:center.y,
      onLand:(x,z)=>geography.containsLand(center.x+x,center.z+z,.06),onRoad:(x,z)=>geography.roadAt(center.x+x,center.z+z)});
  }
  function harbor(){grandArchitecture.harbor=grand('harbor');}
  function stationBuilding(){grandArchitecture.path_station=grand('station');}
  function court(){
    conditionsCourt=buildConditionsCourt(THREE,{append,box,ball,post,beam,curve,ring,slab,flower,phone});
  }
  function garden(){
    // Four broad curved fields retain the original garden's fourfold layout.
    // Environment flora owns the dense coloured plants and roots exactly at+.10.
    for(const x of [-3.6,3.6])for(const z of [-2.7,2.7]){
      const bed=new THREE.Shape();bed.absellipse(x,-z,3.0,2.0,0,Math.PI*2,false,0);
      const soil=new THREE.ExtrudeGeometry(bed,{depth:.10,bevelEnabled:false,curveSegments:phone?16:24});soil.rotateX(-Math.PI/2);append(soil,'soil');soil.dispose();
      const points=[];for(let j=0;j<=40;j++){const a=j/40*Math.PI*2,xx=x+Math.cos(a)*3.02,zz=z-Math.sin(a)*2.02;
        // The southeast working hut interrupts its bed edge rather than clipping it.
        if(x>0&&z>0&&Math.hypot(xx-5.8,zz-2.2)<1.35){if(points.length>1)curve('stone',points.splice(0),.065,16);else points.length=0;continue;}
        points.push([xx,.105,zz]);
      }if(points.length>1)curve('stone',points,.065,16);
    }
    box('water',.22,.035,11.0,0,.035,0);box('water',14.4,.035,.22,0,.035,0);
    // Thin wooden crossings keep all four field paths visually connected.
    for(const [x,z,ry]of [[0,1.05,0],[1.05,0,Math.PI/2]])for(let j=0;j<5;j++){const offset=(j-2)*.17;box('wood',1.10,.07,.16,x+(ry?offset:0),.10,z+(ry?0:offset),ry);}
    const x=5.8,z=2.2;box('stone',1.85,.16,1.58,x,.08,z);box('wood',1.55,1.25,1.22,x,.81,z);roof(x,1.48,z,1.42,.60,4,'roof',Math.PI/4);box('darkWood',.45,.88,.07,x,.65,z+.64);windowPanelForGarden(x+.49,z+.66);
    function windowPanelForGarden(xx,zz){box('glass',.35,.41,.045,xx,.99,zz);box('darkWood',.42,.045,.06,xx,.99,zz+.01);box('darkWood',.045,.47,.06,xx,.99,zz+.01);}
  }
  function bamboo(){
    // The expanded grove's segmented culms/leaves are batched by environment.js.
    // Keep only its original pavilion and unobstructed southern stepping path here.
    pavilion(0,.2,1.3,6,'terra');for(let j=0;j<6;j++)box('pale',.7,.10,.52,0,.04,2+j*.43,(j%2?1:-1)*.05);
  }
  function boatHouse(){
    deck(0,-3.2,4.3,2.9,.22);box('wood',3.2,1.6,1.7,0,1.1,-3.6);roof(0,1.96,-3.6,2.8,.9,4,'terra',Math.PI/4);box('darkWood',1.65,1.30,.08,0,.95,-2.72);for(const x of [-1.1,1.1])box('glass',.48,.60,.06,x,1.28,-2.72);
    deck(2.4,-1.1,1.15,3.7,.18);sailboat(-1.4,.5,.84,-.48);lantern(1.9,.23,-3.9,.85);
  }
  function lakeEdge(kind){
    const lake=kind==='confidence'?{rx:11.2,rz:5.7}:kind==='senses'?{rx:6.5,rz:3.8}:kind==='jhana'?{rx:6.7,rz:2.8}:{rx:9.8,rz:3.4};
    if(kind==='confidence'){
      for(let j=0;j<26;j++){const a=Math.PI+j/25*Math.PI,x=Math.cos(a)*lake.rx*.88,z=Math.sin(a)*lake.rz*.88;box('wood',.54,.10,.85,x,.16,z,-a);if(j%4===0){post('darkWood',.06,.70,x,.16,z-.38);ball('gold',.08,.07,.08,x,.90,z-.38);}}
      pavilion(-9.5,-3.3,1.24,6,'roof',.05);
    }else if(kind==='senses'){
      for(let j=0;j<6;j++){const a=(j+ .3)/6*Math.PI*2,x=Math.cos(a)*lake.rx*.82,z=Math.sin(a)*lake.rz*.82;for(let k=0;k<4;k++)box('wood',.84,.08,.18,x+Math.cos(a)*k*.18,.18,z+Math.sin(a)*k*.18,a+Math.PI/2);post('gold',.055,.55,x,.16,z);}
    }else if(kind==='jhana'){
      for(const x of [-4.3,0,4.3]){box('pale',1.25,.18,.45,x,.1,3.3);box('stone',.16,.36,.25,x-.45,-.08,3.3);box('stone',.16,.36,.25,x+.45,-.08,3.3);}
    }else{deck(-4.6,-3.5,2.8,1.2,.13);lantern(-5.7,.14,-3.9,.8);}
  }
  function lakeGarden(){const savedSeed=seed;lakeGardens[station]=buildLakeGarden(THREE,{id:station,center,world,geography,append,ball,curve,phone});seed=savedSeed;}
  function fruition(){
    // Continuous rolling ground, winding trail and four resting clearings come
    // from scenic-terrain.js. The old rectangular stacks/rings/pines are retired.
  }
  // Hide only the nine old island-centre placeholders, never stones or actors.
  let hiddenMounds=0;
  const islandXY=[...[672,912,1152,1392].map(x=>[x,108]),...[432,672,912,1152,1392].map(x=>[x,243])];
  world.group.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||n.geometry.type!=='SphereGeometry'||n.geometry.parameters.widthSegments!==10||n.geometry.parameters.heightSegments!==7)return;if(islandXY.some(([x,y])=>Math.abs(n.position.x-(x-800)/10)<.001&&Math.abs(n.position.z-(y-450)/10)<.001&&Math.abs(n.position.y-1.15)<.001)){n.visible=false;hiddenMounds++;}});
  const copy={
    harbor:'重簷港樓與雙塔迎向海面，長廊、石階與有支柱的木碼頭連起陸路和帆船。',awakening_overview:'北方四座島嶼，以花木、燈亭與靜坐小庭連起七覺支。',faculties_overview:'沿近岸的五座島，走近信、念、勤、定、慧的地景。',
    mindfulness_pavilion:'木亭立在石階上，四周草木留出一處安靜的觀照空間。',inversion_grove:'圓鏡映著天色，粉色花木在鏡邊輕輕圍合。',effort_garden:'大片四方花田沿著細水道展開，粉紅、紫、金黃和白花圍著照料花圃的小木屋。',breathing_grove:'大片高低錯落的竹林圍著六角亭，竹節、細葉與小徑留出可以慢慢行走的空間。',endeavor_boathouse:'荷葉與花苞圍著船屋旁的淡水，木船前方留出清楚的航道。',dependent_origination_court:'十二段浮雕石環連起厚實輪輻，中央花瓣圓章與石紋在側光下浮現。',fruition_valley:'花海沿著連綿山坡起伏，彎曲石徑經過四處開闊的小平台，向山脊延伸。',path_station:'重簷驛樓、雙翼廊亭與石階庭院迎接旅人，溫暖的窗光和候車長椅連著八正道公路。',path_road:'沿著南方海岸的石路，走近一座座木橋與驛站。',
  };
  for(const mark of landmarks.filter(m=>m.label!==false)){
    station=mark.id;stats[station]=0;heading=0;const px=(mark.x-800)/10,pz=(mark.y-450)/10,h=geography.heightAt(px,pz)??(mark.type==='island'?.98:mark.id.startsWith('path_')?1.045:1.02);center=V(px,h,pz);
    anchors[mark.id]={x:center.x,y:world.anchors[mark.id]?.y??h,z:center.z};
    const channel=world.terrainChannels?.channels.find(c=>c.id===mark.id);if(channel){center.z=channel.z;heading=channel.heading;}
    descriptions[mark.id]={title:T.names[mark.id]?.replace(/\n/g,' ')||mark.id,kicker:mark.type==='island'?'北方群島':mark.id.startsWith('path_')?'南方・八正道半島':mark.overview?'山海旅程':'修學海岸',copy:copy[mark.id]||'走近原地圖上的這處風景，再接續這一站的對話與繪本。',height:4.4};
    if(mark.id==='truth_wheel_ruin')Object.assign(descriptions[mark.id],{kicker:'第一站・四聖諦',copy:'小貓在法輪旁等你，一起走近旅程的起點。',height:5.7});
    if(mark.id==='aggregates_lake')Object.assign(descriptions[mark.id],{kicker:'四諦之地・五陰',copy:'舒展的荷葉、粉白荷花與花苞高低錯落，細波輕繞岸石和草叢。',height:2.2});
    if(mark.id==='recollection_lighthouse')Object.assign(descriptions[mark.id],{copy:'循著木棧道走向海邊，燈室為旅人留下一點暖光。',height:6.4});
    switch(mark.id){
      case 'harbor':harbor();Object.assign(descriptions[mark.id],{height:8.5,pickRadius:7.2,fitRadius:9.3,targetElevation:3});break;
      case 'awakening_overview':case 'faculties_overview':bookPlatform();anchors[mark.id].y=-.8;descriptions[mark.id].height=2.8;break;
      case 'mindfulness-awakening':pavilion(0,0,1.35,4,'terra');for(const x of [-1.7,1.5])lantern(x,.1,1,.75);break;
      case 'effort-awakening':slab(2,2);maple(0,0,1.12,true);for(let j=0;j<12;j++)flower('blossom',(rnd()-.5)*4,(rnd()-.5)*3,.8);break;
      case 'concentration-awakening-group':for(let j=0;j<4;j++){const a=j/4*6.28,x=Math.sin(a)*1.8,z=Math.cos(a)*1.4;ball('darkStone',.83,.3,.64,x,.15,z);lotus(x,z,1.05,['yellow','ivory','blossom','purple'][j],.39);}break;
      case 'discrimination-awakening':pavilion(0,0,1.5,6,'roof');for(let j=0;j<20;j++){const a=j/20*6.28,x=Math.sin(a)*1.75,z=Math.cos(a)*1.75;for(let k=0;k<4;k++)flower('purple',x,z,.60-k*.055,2.1-k*.20);}break;
      case 'faith-root-power':ball('darkStone',.79,.32,.68,0,.27,0);ball('pale',.57,.31,.50,.08,.78,.02);ball('darkStone',.39,.32,.37,-.03,1.23,0);for(let j=0;j<12;j++)flower('ivory',Math.sin(j)*1.5,Math.cos(j)*1.4,.9);break;
      case 'mindfulness-root-power':mirror(0,0,1.3);pine(-1.6,-1,.8);pine(1.5,-.9,.9);break;
      case 'effort-root-power':maple(0,0,1.1,false);slab(1.6,1.4,0,.04,.5);break;
      case 'concentration-root-power':pavilion(0,0,1.5,6,'roof');maple(-2.3,-1.1,.64,true);break;
      case 'wisdom-root-power':for(const [x,z,s]of [[-1.2,-.5,1.0],[.1,.15,.8],[1.3,-.8,1.15]])pine(x,z,s);ball('pale',.8,.55,.60,0,.25,.8);break;
      case 'mindfulness_pavilion':pavilion(0,0,1.75,6,'roof');for(let j=0;j<12;j++)flower('ivory',Math.sin(j)*2.7,Math.cos(j)*2.5,.9);break;
      case 'inversion_grove':mirror(-1.6,0,.95,-.22);mirror(0,-.4,1.12,.05);mirror(1.7,0,.95,.20);maple(-3,-1.5,.78,true);maple(3,-1.7,.75,true);break;
      case 'effort_garden':garden();Object.assign(descriptions[mark.id],{pickRadius:7.8,fitRadius:9.0,targetElevation:1.5});break;
      case 'breathing_grove':bamboo();Object.assign(descriptions[mark.id],{height:7.0,pickRadius:8.3,fitRadius:10.0,targetElevation:2.8});break;
      case 'endeavor_boathouse':boatHouse();lakeGarden();break;
      case 'confidence_lagoon':lakeEdge('confidence');lakeGarden();break;
      case 'senses_lake':lakeEdge('senses');lakeGarden();break;
      case 'wholesome_lake':lakeEdge('wholesome');lakeGarden();break;
      case 'jhana_water_garden':lakeEdge('jhana');lakeGarden();break;
      case 'aggregates_lake':lakeGarden();break;
      case 'dependent_origination_court':court();descriptions[mark.id].height=2.0;break;
      case 'fruition_valley':fruition();Object.assign(descriptions[mark.id],{height:7.7,pickRadius:9.2,fitRadius:10.5,targetElevation:1.5});break;
      case 'path_station':stationBuilding();Object.assign(descriptions[mark.id],{height:8.5,pickRadius:7.1,fitRadius:8.7,targetElevation:3});break;
      case 'path_road':roadLandmark();break;
      case 'path_bridge_mindfulness':case 'path_bridge_effort_ethics':case 'path_bridge_concentration':case 'path_bridge_wisdom':bridge(0,0,1,mark.id==='path_bridge_mindfulness'?'mindfulness':mark.id==='path_bridge_effort_ethics'?'ethics':mark.id==='path_bridge_concentration'?'concentration':'wisdom');descriptions[mark.id].height=2.5;break;
    }
  }
  // Batched surfaces retain UVs, normals, individual pigment tints and true gaps.
  for(const [key,b]of batches){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));g.computeBoundingSphere();const mesh=new THREE.Mesh(g,mats[key]);mesh.name='手繪地標・'+key;mesh.castShadow=!['water','mirror','glass'].includes(key);mesh.receiveShadow=true;mesh.userData.landmarkFaceRanges=b.ranges.map(range=>({...range}));group.add(mesh);}
  for(const g of Object.values(geo))g.dispose();
  const inspect=()=>({kind:'complete world sculpted architecture',landmarks:Object.keys(anchors).length,originalCoordinates:true,hiddenIslandPlaceholders:hiddenMounds,drawObjects:group.children.length,triangles:Object.values(stats).reduce((a,b)=>a+b,0),byLandmark:{...stats},materials:Object.keys(mats).length,externalAssets:false,grandArchitecture:{...grandArchitecture},lakeGardens:{...lakeGardens},conditionsCourt,expandedGarden:{beds:4,bedCenters:[[-3.6,-2.7],[-3.6,2.7],[3.6,-2.7],[3.6,2.7]],soilTopLocalY:.10,bedRadii:[3,2],hut:[5.8,2.2]},fruitionTerracesOmitted:true,localBambooRingOmitted:true});
  function pickLandmark(hit){
    const ranges=hit?.object?.userData?.landmarkFaceRanges,face=hit?.faceIndex;if(!ranges||!Number.isInteger(face))return null;
    let low=0,high=ranges.length-1;while(low<=high){const at=(low+high)>>1,range=ranges[at];if(face<range.start)high=at-1;else if(face>=range.end)low=at+1;else return range.id;}return null;
  }
  return {group,anchors,descriptions,inspect,pickLandmark};
}
