import {createWorldGeography} from './world-environment.js?v=integrated-world-1';

/** A continuous sculpted hillside at the original Four Fruits landmark.
 * The original mainland, shoreline, lake holes and anchors are read-only.
 * Decoration samples the actual rendered triangles, rather than an ideal hill.
 */
export function createScenicTerrain(THREE,{world,landmarks,phone=false}){
  const group=new THREE.Group();group.name='四向四果・連綿山坡與曲徑';
  const geography=createWorldGeography(THREE,world,{landmarks});
  const mainland=geography.regions.find(region=>region.kind==='mainland');
  if(!mainland)throw new Error('The original mainland is required for the flowering hillside');
  const bounds={minX:61.3,maxX:79.3,minZ:3.2,maxZ:22.1},columns=phone?58:86,rows=phone?62:92;
  const dx=(bounds.maxX-bounds.minX)/columns,dz=(bounds.maxZ-bounds.minZ)/rows;
  const smooth=(a,b,v)=>{const t=THREE.MathUtils.clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};
  const sq=v=>v*v,base=1.026;
  const rests=[{x:66.9,z:15.8,rx:.92,rz:.67},{x:68.4,z:13.0,rx:.91,rz:.68},{x:70.6,z:11.1,rx:.88,rz:.66},{x:72.2,z:9.0,rx:.95,rz:.70}];
  function stationDistance(x,z){
    // Round the exclusion corners, and leave the new station's northern apron
    // entirely open. Terrain fades to the original grass before its foundations.
    const qx=Math.abs(x-68)-5.8,qz=Math.abs(z-23.2)-4.7;
    return Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0)-.55;
  }
  function field(x,z){
    const u=(x-70.35)/8.35,v=(z-12.4)/9.1,a=Math.atan2(v,u);
    const edge=1+.045*Math.sin(a*3+.6)+.025*Math.sin(a*5-1.2);
    const radial=edge-Math.hypot(u,v);
    if(radial<-.15)return radial;
    if(!geography.containsLand(x,z))return -1;
    const coast=Math.min(geography.distanceToPath(x,z,mainland.outer),...mainland.holes.map(h=>geography.distanceToPath(x,z,h)));
    return Math.min(radial,(coast-.72)/3,stationDistance(x,z)/8);
  }
  function rise(x,z){
    const feather=smooth(0,.55,field(x,z));if(!feather)return 0;
    const ridgeX=72.2+.70*Math.sin((z-6.3)*.31);
    const ridge=3.70*Math.exp(-sq((x-ridgeX)/3.05)-sq((z-9.0)/6.7));
    const shoulder=1.75*Math.exp(-sq((x-67.4)/4.6)-sq((z-13.3)/5.9));
    const saddle=.24*Math.sin(x*.52+z*.37)+.12*Math.sin(x*.93-z*.41);
    return feather*Math.max(.12,.54+ridge+shoulder+saddle);
  }
  rests.forEach(rest=>{rest.y=base+rise(rest.x,rest.z);});
  function elevation(x,z){
    let y=base+rise(x,z);
    for(const rest of rests){const radius=Math.hypot((x-rest.x)/rest.rx,(z-rest.z)/rest.rz),weight=.65*(1-smooth(.45,1.55,radius));y=THREE.MathUtils.lerp(y,rest.y,weight);}
    return y;
  }
  const top={p:[],n:[],uv:[],c:[]},bottom=[],faces=[],cells=new Map(),normal=new THREE.Vector3(),color=new THREE.Color();
  let minimum=Infinity,maximum=-Infinity,maximumSlope=0;
  function point(x,z){return {x,z,f:field(x,z)};}
  function clip(points){
    const result=[];
    for(let i=0;i<points.length;i++){
      const a=points[i],b=points[(i+1)%points.length],ina=a.f>=0,inb=b.f>=0;
      if(ina)result.push(a);
      if(ina!==inb){const t=a.f/(a.f-b.f);result.push(point(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t));}
    }
    return result;
  }
  function addFace(a,b,c,key){
    const area=(b.x-a.x)*(c.z-a.z)-(b.z-a.z)*(c.x-a.x);if(Math.abs(area)<1e-10)return;
    // Top faces wind upward in X/Y/Z coordinates.
    if(area>0)[b,c]=[c,b];
    const face={a:{x:a.x,z:a.z,y:elevation(a.x,a.z)},b:{x:b.x,z:b.z,y:elevation(b.x,b.z)},c:{x:c.x,z:c.z,y:elevation(c.x,c.z)}};
    face.area=(face.b.x-face.a.x)*(face.c.z-face.a.z)-(face.b.z-face.a.z)*(face.c.x-face.a.x);
    faces.push(face);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(face);
    for(const p of [face.a,face.b,face.c]){
      const ex=.022,ez=.022,gx=(elevation(p.x+ex,p.z)-elevation(p.x-ex,p.z))/(2*ex),gz=(elevation(p.x,p.z+ez)-elevation(p.x,p.z-ez))/(2*ez);
      normal.set(-gx,1,-gz).normalize();maximumSlope=Math.max(maximumSlope,Math.hypot(gx,gz));minimum=Math.min(minimum,p.y);maximum=Math.max(maximum,p.y);
      top.p.push(p.x,p.y,p.z);top.n.push(normal.x,normal.y,normal.z);top.uv.push((p.x-bounds.minX)*.18,(p.z-bounds.minZ)*.18);
      const wash=.94+.035*Math.sin(p.x*.53+p.z*.41)+.020*Math.sin(p.x*1.3-p.z*.71),high=smooth(2.0,5.5,p.y);
      color.setRGB((.86+high*.05)*wash,1*wash,(.76-high*.08)*wash);top.c.push(color.r,color.g,color.b);
    }
    for(const p of [face.c,face.b,face.a])bottom.push(p.x,base-.008,p.z);
  }
  for(let j=0;j<rows;j++)for(let i=0;i<columns;i++){
    const x=bounds.minX+i*dx,z=bounds.minZ+j*dz,a=point(x,z),b=point(x+dx,z),c=point(x,z+dz),d=point(x+dx,z+dz),key=j*columns+i;
    for(const tri of [[a,b,c],[b,d,c]]){const polygon=clip(tri);for(let k=1;k<polygon.length-1;k++)addFace(polygon[0],polygon[k],polygon[k+1],key);}
  }
  const terrainGeometry=new THREE.BufferGeometry();terrainGeometry.setAttribute('position',new THREE.Float32BufferAttribute(top.p,3));terrainGeometry.setAttribute('normal',new THREE.Float32BufferAttribute(top.n,3));terrainGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(top.uv,2));terrainGeometry.setAttribute('color',new THREE.Float32BufferAttribute(top.c,3));terrainGeometry.computeBoundingSphere();
  const grass=new THREE.MeshStandardMaterial({color:'#62bd35',vertexColors:true,roughness:1,metalness:0,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const terrain=new THREE.Mesh(terrainGeometry,grass);terrain.name='連綿綠色花山・平滑曲面';terrain.castShadow=true;terrain.receiveShadow=true;group.add(terrain);
  // A bottom cap, already buried in the original land, gives the relief volume
  // without drawing a rectangular wall or replacing any coast geometry.
  const bottomGeometry=new THREE.BufferGeometry();bottomGeometry.setAttribute('position',new THREE.Float32BufferAttribute(bottom,3));bottomGeometry.computeVertexNormals();
  const cap=new THREE.Mesh(bottomGeometry,new THREE.MeshStandardMaterial({color:'#6aa33b',roughness:1}));cap.name='花山埋入原大陸的底面';group.add(cap);
  function sample(x,z){
    const i=Math.floor((x-bounds.minX)/dx),j=Math.floor((z-bounds.minZ)/dz);if(i<0||i>=columns||j<0||j>=rows)return null;
    for(const f of cells.get(j*columns+i)||[]){const {a,b,c,area}=f,bb=((x-a.x)*(c.z-a.z)-(z-a.z)*(c.x-a.x))/area,cc=((b.x-a.x)*(z-a.z)-(b.z-a.z)*(x-a.x))/area,aa=1-bb-cc;if(aa>=-1e-6&&bb>=-1e-6&&cc>=-1e-6)return aa*a.y+bb*b.y+cc*c.y;}
    return null;
  }
  const nodes=[[64.9,17.5],[66.9,15.8],[70.4,16.9],[71.4,15.6],[68.4,13.0],[67.6,11.4],[70.6,11.1],[73.5,11.0],[74.0,9.9],[72.2,9.0]];
  const curve=new THREE.CatmullRomCurve3(nodes.map(([x,z])=>new THREE.Vector3(x,0,z)),false,'centripetal'),pathSamples=[],pathTop=[],pathUV=[],pathColors=[];
  const steps=phone?188:288,halfWidth=.34;
  for(let i=0;i<=steps;i++){
    const t=i/steps,p=curve.getPointAt(t),v=curve.getTangentAt(t),width=halfWidth*(.96+.045*Math.sin(t*28));
    const left={x:p.x-v.z*width,z:p.z+v.x*width},right={x:p.x+v.z*width,z:p.z-v.x*width},ly=sample(left.x,left.z),ry=sample(right.x,right.z);
    if(ly===null||ry===null){pathSamples.push(null);continue;}
    pathSamples.push({x:p.x,z:p.z,left:{...left,y:ly+.030},right:{...right,y:ry+.030}});
  }
  const pushPath=(p,u,v)=>{pathTop.push(p.x,p.y,p.z);pathUV.push(u,v);const wash=.96+.035*Math.sin(v*1.7);pathColors.push(wash,wash,wash);};
  let pathSegments=0;
  for(let i=0;i<steps;i++){
    const a=pathSamples[i],b=pathSamples[i+1];if(!a||!b)continue;
    for(const [p,u,v]of [[a.left,0,i*.13],[b.left,0,(i+1)*.13],[a.right,1,i*.13],[a.right,1,i*.13],[b.left,0,(i+1)*.13],[b.right,1,(i+1)*.13]])pushPath(p,u,v);
    pathSegments++;
  }
  const pathGeometry=new THREE.BufferGeometry();pathGeometry.setAttribute('position',new THREE.Float32BufferAttribute(pathTop,3));pathGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(pathUV,2));pathGeometry.setAttribute('color',new THREE.Float32BufferAttribute(pathColors,3));pathGeometry.computeVertexNormals();
  const trail=new THREE.Mesh(pathGeometry,new THREE.MeshStandardMaterial({color:'#e4c482',roughness:1,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:THREE.DoubleSide}));trail.name='依山起伏的蜿蜒石徑';trail.receiveShadow=true;group.add(trail);
  const stonePositions=[],stoneNormals=[],stoneUV=[],stoneColors=[],matrix=new THREE.Matrix4(),dummy=new THREE.Object3D(),normalMatrix=new THREE.Matrix3();
  function appendStone(geometry,x,y,z,sx,sy,sz,angle=0){
    dummy.position.set(x,y,z);dummy.rotation.set(0,angle,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();matrix.copy(dummy.matrix);normalMatrix.getNormalMatrix(matrix);
    const p=geometry.attributes.position,n=geometry.attributes.normal,u=geometry.attributes.uv,index=geometry.index,v=new THREE.Vector3(),nn=new THREE.Vector3();
    for(let k=0;k<(index?index.count:p.count);k++){const at=index?index.getX(k):k;v.fromBufferAttribute(p,at).applyMatrix4(matrix);nn.fromBufferAttribute(n,at).applyMatrix3(normalMatrix).normalize();stonePositions.push(v.x,v.y,v.z);stoneNormals.push(nn.x,nn.y,nn.z);stoneUV.push(u?u.getX(at):0,u?u.getY(at):0);stoneColors.push(.95,1,.92);}
  }
  const pebble=new THREE.SphereGeometry(1,phone?8:12,phone?5:7);
  // Four naturally rounded rests punctuate the route. No square terraces or
  // stacked blocks remain; the green surface itself is gently flattened here.
  rests.forEach((rest,index)=>{
    for(let j=0;j<9;j++){const a=j/9*Math.PI*2,x=rest.x+Math.cos(a)*rest.rx*.88,z=rest.z+Math.sin(a)*rest.rz*.88,y=sample(x,z);if(y!==null)appendStone(pebble,x,y+.045,z,.13+(j%3)*.02,.055,.10+(j%2)*.035,a);}
    const x=rest.x+rest.rx*.93,z=rest.z-.12,y=sample(x,z);if(y!==null)for(let j=0;j<index+1;j++)appendStone(pebble,x+.025*Math.sin(j),y+.09+j*.12,z,.16-j*.020,.095,.12-j*.014,j*.9);
  });
  const stonesGeometry=new THREE.BufferGeometry();stonesGeometry.setAttribute('position',new THREE.Float32BufferAttribute(stonePositions,3));stonesGeometry.setAttribute('normal',new THREE.Float32BufferAttribute(stoneNormals,3));stonesGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(stoneUV,2));stonesGeometry.setAttribute('color',new THREE.Float32BufferAttribute(stoneColors,3));
  const stones=new THREE.Mesh(stonesGeometry,new THREE.MeshStandardMaterial({color:'#d9cda9',roughness:1,vertexColors:true}));stones.name='四處圓弧歇腳地與小石堆';stones.castShadow=true;stones.receiveShadow=true;group.add(stones);pebble.dispose();
  const segmentDistance=(x,z,a,b)=>{const vx=b.x-a.x,vz=b.z-a.z,t=THREE.MathUtils.clamp(((x-a.x)*vx+(z-a.z)*vz)/(vx*vx+vz*vz||1),0,1);return Math.hypot(x-a.x-vx*t,z-a.z-vz*t);};
  function pathAt(x,z,pad=0){
    if(rests.some(r=>Math.hypot((x-r.x)/(r.rx+.13+pad),(z-r.z)/(r.rz+.13+pad))<1))return true;
    for(let i=0;i<pathSamples.length-1;i++){const a=pathSamples[i],b=pathSamples[i+1];if(a&&b&&segmentDistance(x,z,a,b)<halfWidth+.13+pad)return true;}
    return false;
  }
  const contains=(x,z)=>sample(x,z)!==null;
  const clearDecor=(x,z,pad=0)=>contains(x,z)&&!pathAt(x,z,pad);
  const protectedAt=(x,z,pad=0)=>stationDistance(x,z)<pad;
  const inspect=()=>({kind:'continuous rounded Four Fruits hillside',landmarkId:'fruition_valley',originalAnchor:{x:71.2,z:13.5},bounds:{...bounds},phone,grid:[columns,rows],topTriangles:faces.length,totalTriangles:(top.p.length+bottom.length+pathTop.length+stonePositions.length)/9,drawObjects:group.children.length,height:{min:minimum,max:maximum,rise:maximum-base,maximumSlope},baseHeight:base,actualTriangleSampler:true,rectangularTerraces:0,connectedSurface:true,path:{segments:pathSegments,samples:steps+1,allSamplesSupported:pathSegments===steps,width:halfWidth*2,nodes:nodes.map(p=>[...p])},restClearings:rests.map(({x,z,rx,rz})=>({x,z,rx,rz,y:sample(x,z)})),originalWorldFactoryUnchanged:true,stationFootprintExcluded:true});
  return {group,heightAt:sample,contains,pathAt,clearDecor,protectedAt,inspect,terrain};
}
