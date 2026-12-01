import {LANDMARKS} from '../../play/worldmap-v4/data.js?v=integrated-game-1';
import {createWorldGeography,createWorldShore} from './world-environment.js?v=integrated-world-1';
import {createBambooGrove} from './flora-detail.js?v=integrated-world-1';

/** Illustrated whole-world environment. Read the current terrain after the study
 * channel cuts, so paint, roots and flowers always follow the actual land volumes.
 * Original tree anchors and the source map's eastern flowering valley are reused.
 */
export function createArtEnvironment(THREE,{world,ruinAnchor,phone=false,scenicTerrain=null}){
  const group=new THREE.Group();group.name='手繪草木與石路樣板';
  const geography=createWorldGeography(THREE,world,{landmarks:LANDMARKS});
  let seed=841990;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const V=(x,y,z)=>new THREE.Vector3(x,y,z),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t);};
  const ox=ruinAnchor.x,oz=ruinAnchor.z;
  const effortMark=LANDMARKS.find(mark=>mark.id==='effort_garden'),effort={x:(effortMark.x-800)/10,z:(effortMark.y-450)/10};
  const bambooMark=LANDMARKS.find(mark=>mark.id==='breathing_grove'),bambooCenter={x:(bambooMark.x-800)/10,z:(bambooMark.y-450)/10};
  const effortBeds=[[-3.6,-2.7,0],[3.6,-2.7,2],[-3.6,2.7,3],[3.6,2.7,1]].map(([x,z,palette])=>({x:effort.x+x,z:effort.z+z,rx:2.75,rz:1.8,palette}));
  function effortBedAt(x,z){return effortBeds.find(b=>Math.pow((x-b.x)/b.rx,2)+Math.pow((z-b.z)/b.rz,2)<1)||null;}
  function inEffortHut(x,z,pad=0){return Math.hypot(x-effort.x-5.8,z-effort.z-2.2)<1.60+pad;}
  function bambooArea(x,z,pad=0){return Math.pow((x-bambooCenter.x)/(9+pad),2)+Math.pow((z-bambooCenter.z)/(6.5+pad),2)<1;}
  function expandedTreeClearing(x,z){
    if(bambooArea(x,z,1.35))return'bamboo';
    if(Math.pow((x-effort.x)/8.5,2)+Math.pow((z-effort.z)/6.6,2)<1)return'effort';
    if(scenicTerrain?.contains(x,z))return'flowering-slope';
    if(Math.abs(x-68)<6.8&&z>18.2&&z<27.0)return'grand-station';
    if(x>55.6&&z>3.4&&Math.hypot((x-57.6)/6.4,(z-5.4)/6.4)<1)return'wheel-approach';
    if(Math.pow((x+67.2)/9.2,2)+Math.pow((z+2.7)/5.3,2)<1)return'grand-harbor';
    // Leave a view across the lotus water from each lake's approach; retain
    // the northern woodland and all authored bamboo instead of a full clearcut.
    const shore=geography.regions.find(region=>region.kind==='mainland');
    if(shore?.holes.some(h=>{const xs=h.map(p=>p[0]),zs=h.map(p=>p[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cz=(Math.min(...zs)+Math.max(...zs))/2,rx=(Math.max(...xs)-Math.min(...xs))/2,rz=(Math.max(...zs)-Math.min(...zs))/2;return x>cx-2&&z>cz-2&&Math.hypot((x-cx)/(rx+5.3),(z-cz)/(rz+5.3))<1;}))return'lake-approach';
    return null;
  }
  const mainland=geography.regions.find(region=>region.kind==='mainland');
  const outline=mainland.outer,holes=mainland.holes;
  function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
  function tex(c){const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
  function hash(x,y){let n=Math.imul(x,374761393)+Math.imul(y,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;}
  function noise(x,y){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return (hash(ix,iy)*(1-u)+hash(ix+1,iy)*u)*(1-v)+(hash(ix,iy+1)*(1-u)+hash(ix+1,iy+1)*u)*v;}
  const paintSize=1024,span=38;
  const pixel=([x,z])=>[(x-ox+span/2)/span*paintSize,(z-oz+span/2)/span*paintSize];
  function path(ctx,points){const a=points.map(pixel);ctx.moveTo(...a[0]);for(let i=1;i<a.length;i++)ctx.lineTo(...a[i]);ctx.closePath();}
  function paintedGround(){
    const c=canvas(paintSize,paintSize),ctx=c.getContext('2d'),image=ctx.createImageData(paintSize,paintSize);
    for(let y=0;y<paintSize;y++)for(let x=0;x<paintSize;x++){
      const wx=(x/paintSize-.5)*span,wz=(y/paintSize-.5)*span;
      const broad=noise(wx*.20+41,wz*.20+87),middle=noise(wx*.85+12,wz*.85+6),fine=noise(wx*5.2+7,wz*5.2+19),fibre=hash(x,y)-.5;
      const pathX=-.10*wz+.28*Math.sin(wz*.73),pathD=Math.abs(wx-pathX);
      const worn=(1-smooth(.42,1.32,pathD))*smooth(1.9,3.5,wz)*(1-smooth(6.3,8,wz));
      const resting=Math.exp(-Math.pow((wx-4.2)/2.2,2)-Math.pow((wz-3.1)/1.5,2))*.15;
      const soil=clamp(worn*.60+resting+(1-smooth(.18,.42,broad))*.2),moss=smooth(.58,.87,broad)*.4;
      const grain=(middle-.5)*15+(fine-.5)*9+fibre*6;
      const green=[83+grain-moss*18,178+grain-moss*20,49+grain-moss*13],earth=[203+grain*.7,174+grain*.7,101+grain*.7];
      const at=(y*paintSize+x)*4;
      for(let k=0;k<3;k++)image.data[at+k]=green[k]*(1-soil)+earth[k]*soil;
      image.data[at+3]=Math.round((1-smooth(11.5,18.5,Math.hypot(wx,wz)))*230);
    }
    ctx.putImageData(image,0,0);
    // Very short hand-painted fibres supplement the low-frequency moss and dirt.
    for(let i=0;i<18500;i++){
      const x=rnd()*paintSize,y=rnd()*paintSize,a=.08+rnd()*.10;
      ctx.strokeStyle=rnd()>.46?'rgba(204,238,120,'+a+')':'rgba(36,116,42,'+a+')';ctx.lineWidth=.35+rnd()*.5;
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+.3,y-1.2,x+(rnd()-.5)*1.9,y-1.4-rnd()*2);ctx.stroke();
    }
    // Apply the authored coast/lake boundaries after painting. No paint bridges water.
    const mask=canvas(paintSize,paintSize),m=mask.getContext('2d');m.fillStyle='#fff';m.beginPath();path(m,outline);holes.forEach(h=>path(m,h));m.fill('evenodd');
    ctx.globalCompositeOperation='destination-in';ctx.drawImage(mask,0,0);ctx.globalCompositeOperation='source-over';
    // Shore paint is clipped inward. It changes material, never the shoreline.
    ctx.save();ctx.beginPath();path(ctx,outline);holes.forEach(h=>path(ctx,h));ctx.clip('evenodd');
    const stroke=(points,color,width)=>{ctx.strokeStyle=color;ctx.lineWidth=width/span*paintSize;ctx.beginPath();path(ctx,points);ctx.stroke();};
    stroke(outline,'rgba(176,162,125,.24)',1.9);holes.forEach(h=>stroke(h,'rgba(185,177,139,.32)',.70));ctx.restore();
    // Retain the feathered edge even after shore brush strokes.
    const fade=canvas(paintSize,paintSize),f=fade.getContext('2d'),g=f.createRadialGradient(512,512,310,512,512,505);g.addColorStop(0,'#fff');g.addColorStop(1,'transparent');f.fillStyle=g;f.fillRect(0,0,1024,1024);ctx.globalCompositeOperation='destination-in';ctx.drawImage(fade,0,0);ctx.globalCompositeOperation='source-over';
    return tex(c);
  }
  const groundMaterial=new THREE.MeshStandardMaterial({color:'#ffffff',map:paintedGround(),roughness:1,metalness:0,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const groundPaint=new THREE.Mesh(new THREE.PlaneGeometry(span,span),groundMaterial);groundPaint.rotation.x=-Math.PI/2;groundPaint.position.set(ox,1.024,oz);groundPaint.receiveShadow=true;groundPaint.name='苔色短草與乾土・原岸線裁切';group.add(groundPaint);
  function onLand(x,z){return geography.containsLand(x,z,.38)&&!geography.roadAt(x,z)&&!(scenicTerrain?.contains(x,z)&&!scenicTerrain.clearDecor(x,z,.18));}
  function clearHero(x,z,pad=0){const a=x-ox,b=z-oz;return Math.hypot(a,b)>4.3+pad&&Math.hypot(a-2.4,b-1.2)>1.2+pad&&Math.hypot(a-4.4,b-3.55)>2.05+pad;}
  const obj=new THREE.Object3D(),color=new THREE.Color();
  function instances(geometry,material,specs,name){const m=new THREE.InstancedMesh(geometry,material,specs.length);m.name=name;m.receiveShadow=true;specs.forEach((s,i)=>{obj.position.set(s.x,s.y,s.z);obj.rotation.set(s.rx||0,s.ry||0,s.rz||0);obj.scale.set(s.sx??s.scale??1,s.sy??s.scale??1,s.sz??s.scale??1);obj.updateMatrix();m.setMatrixAt(i,obj.matrix);if(s.color)m.setColorAt(i,color.set(s.color));});m.instanceMatrix.needsUpdate=true;group.add(m);return m;}
  function geometryBuilder(){const p=[],n=[],uv=[],colors=[];return {append(geo,matrix=new THREE.Matrix4(),tint=new THREE.Color('#ffffff')){const pos=geo.getAttribute('position'),nor=geo.getAttribute('normal'),u=geo.getAttribute('uv'),ix=geo.index,normalMatrix=new THREE.Matrix3().getNormalMatrix(matrix);for(let i=0;i<(ix?ix.count:pos.count);i++){const at=ix?ix.getX(i):i,v=new THREE.Vector3().fromBufferAttribute(pos,at).applyMatrix4(matrix),nn=nor?new THREE.Vector3().fromBufferAttribute(nor,at).applyMatrix3(normalMatrix).normalize():V(0,1,0);p.push(v.x,v.y,v.z);n.push(nn.x,nn.y,nn.z);uv.push(u?u.getX(at):0,u?u.getY(at):0);colors.push(tint.r,tint.g,tint.b);}},finish(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeBoundingSphere();return g;}};}
  function leaf(length,width){const c=[0,.045,0],a=[0,0,-length*.5],b=[-width*.5,.012,-.02],d=[0,0,length*.5],e=[width*.5,.012,-.02],p=[...c,...a,...b,...c,...b,...d,...c,...d,...e,...c,...e,...a],uv=[.5,.5,.5,0,0,.45,.5,.5,0,.45,.5,1,.5,.5,.5,1,1,.45,.5,.5,1,.45,.5,0];const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;}
  function treeBark(){const c=canvas(256,512),g=c.getContext('2d');g.fillStyle='#d2c8ad';g.fillRect(0,0,256,512);for(let i=0;i<380;i++){const x=rnd()*256;g.strokeStyle=i%3?'rgba(80,66,43,.13)':'rgba(253,243,211,.20)';g.lineWidth=.35+rnd()*1.6;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+8,140,x-12,370,x+7,512);g.stroke();}return tex(c);}
  function leafPaint(){const c=canvas(128,128),g=c.getContext('2d');g.fillStyle='#f1ffdc';g.fillRect(0,0,128,128);const shade=g.createLinearGradient(0,0,128,0);shade.addColorStop(0,'rgba(73,146,44,.13)');shade.addColorStop(.5,'rgba(255,255,218,.14)');shade.addColorStop(1,'rgba(67,150,46,.10)');g.fillStyle=shade;g.fillRect(0,0,128,128);g.strokeStyle='rgba(83,157,48,.18)';g.lineWidth=.8;g.beginPath();g.moveTo(64,0);g.lineTo(64,128);for(let y=20;y<125;y+=22){g.moveTo(64,y);g.lineTo(15,y+22);g.moveTo(64,y);g.lineTo(112,y+22);}g.stroke();
    // An almond-shaped alpha contour rounds the folded leaf's straight envelope.
    // The leaf itself remains a stationary, world-oriented three-dimensional fold.
    const mask=canvas(128,128),m=mask.getContext('2d'),pixels=m.createImageData(128,128);
    for(let y=0;y<128;y++)for(let x=0;x<128;x++){const half=49*Math.pow(Math.sin(Math.PI*(y+.5)/128),1.8),a=clamp(half-Math.abs(x+.5-64)+.5),at=(y*128+x)*4;pixels.data[at]=pixels.data[at+1]=pixels.data[at+2]=255;pixels.data[at+3]=a*255;}m.putImageData(pixels,0,0);g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);return tex(c);}
  const barkMap=treeBark(),branchMaterial=new THREE.MeshStandardMaterial({color:'#84745a',map:barkMap,bumpMap:barkMap,bumpScale:.018,roughness:1,vertexColors:true});
  const foliageMaterial=new THREE.MeshStandardMaterial({color:'#ffffff',map:leafPaint(),alphaTest:.35,roughness:1,metalness:0,side:THREE.DoubleSide,vertexColors:true});
  const canopyMaterial=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.91,metalness:0,vertexColors:true});
  function tapered(points,rows,sides,lower,upper){const curve=new THREE.CatmullRomCurve3(points),g=new THREE.TubeGeometry(curve,rows,1,sides,false),p=g.attributes.position;for(let row=0;row<=rows;row++){const t=row/rows,center=curve.getPoint(t),r=lower*(1-t)+upper*t;for(let j=0;j<=sides;j++){const i=row*(sides+1)+j;p.setXYZ(i,center.x+(p.getX(i)-center.x)*r,center.y+(p.getY(i)-center.y)*r,center.z+(p.getZ(i)-center.z)*r);}}g.computeVertexNormals();return g;}
  function treeGeometry(variant,detailed=true){const bark=geometryBuilder(),leaves=geometryBuilder(),canopy=geometryBuilder(),ends=[];const lean=(variant-1)*.12;bark.append(tapered([V(0,0,0),V(lean,.9,.03),V(-.08,2.0,-.06),V(.18+lean,3.45,.08)],detailed?10:6,detailed?6:5,.19,.033),undefined,new THREE.Color('#ffffff'));
    const branches=detailed?5:3;
    for(let j=0;j<branches;j++){const a=j/branches*Math.PI*2+variant*.62,r=1.0+rnd()*.40,start=V(0,1.20+j*.20,0),end=V(Math.sin(a)*r,2.65+rnd()*1.0,Math.cos(a)*r);bark.append(tapered([start,start.clone().lerp(end,.47).add(V(0,.36,0)),end],detailed?6:3,detailed?4:3,.075,.012));ends.push(end);}
    ends.push(V(.12,3.55,.04));
    // Closed, gently lobed crowns keep every tree lush from all camera angles;
    // the smaller folded leaves add the sculpted edge rather than carrying its volume.
    const crownShape=new THREE.SphereGeometry(1,8,5);
    for(let j=0;j<ends.length;j++){obj.position.copy(ends[j]);obj.rotation.set(.12*Math.sin(j),j*.71,.13*Math.cos(j));obj.scale.set(.86+(j%2)*.11,.61+(j%3)*.055,.83+(j%2)*.10);obj.updateMatrix();canopy.append(crownShape,obj.matrix,new THREE.Color().setScalar(.87+(j%3)*.055));}
    const count=detailed?(phone?110:150):(phone?36:54),leafScale=detailed?1:2.2;
    for(let j=0;j<count;j++){const center=ends[j%ends.length],a=rnd()*Math.PI*2,yy=rnd()*2-1,r=Math.pow(rnd(),.42),horizontal=Math.sqrt(1-yy*yy),at=center.clone().add(V(Math.cos(a)*horizontal*r*.92,yy*r*.63,Math.sin(a)*horizontal*r*.92));const normal=V(Math.cos(a)*.55,.45+rnd()*.75,Math.sin(a)*.55).normalize();obj.position.copy(at);obj.quaternion.setFromUnitVectors(V(0,1,0),normal);obj.rotateY(rnd()*Math.PI*2);obj.scale.setScalar((.85+rnd()*.45)*leafScale);obj.updateMatrix();leaves.append(leaf(.36+rnd()*.24,.20+rnd()*.15),obj.matrix,new THREE.Color().setScalar(.78+rnd()*.33));}
    return {bark:bark.finish(),leaves:leaves.finish(),canopy:canopy.finish()};
  }
  const treeSources=[],clearedTrees={bamboo:0,effort:0,'flowering-slope':0,'grand-station':0,'grand-harbor':0};let trunks=null,crowns=null,relocatedTrees=0,removedTrees=0,originalTreeCount=0;
  world.group.traverse(n=>{if(!n.isInstancedMesh)return;const p=n.geometry.parameters||{};if(n.geometry.type==='CylinderGeometry'&&p.radialSegments===7)trunks=n;if(n.geometry.type==='SphereGeometry'&&p.widthSegments===8&&p.heightSegments===6)crowns=n;});
  function safeTree(x,z){return !expandedTreeClearing(x,z)&&geography.containsLand(x,z,.58)&&geography.clearOfLandmark(x,z,.45)&&!geography.roadAt(x,z)&&clearHero(x,z,1);}
  if(trunks&&crowns){originalTreeCount=trunks.count;const matrix=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();for(let i=0;i<trunks.count;i++){
    trunks.getMatrixAt(i,matrix);matrix.decompose(p,q,s);let x=p.x,z=p.z,region=geography.classify(x,z),pink=false;
    if(crowns.instanceColor){crowns.getColorAt(i*2,color);pink=color.r>color.g*1.13;}
    const reserved=expandedTreeClearing(x,z);
    if(reserved){region=null;removedTrees++;clearedTrees[reserved]++;}
    else if(!safeTree(x,z)){
      let found=false;for(let attempt=0;attempt<34;attempt++){const a=attempt*2.399+i*.17,r=1.1+attempt*.15,xx=p.x+Math.cos(a)*r,zz=p.z+Math.sin(a)*r;if(safeTree(xx,zz)&&geography.classify(xx,zz)?.name===region?.name){x=xx;z=zz;found=true;relocatedTrees++;break;}}
      if(!found){region=null;removedTrees++;}
    }
    if(region)treeSources.push({x,y:geography.heightAt(x,z)+.005,z,scale:s.x*(.96+rnd()*.17),ry:new THREE.Euler().setFromQuaternion(q).y,pink,biome:region.kind,origin:'original'});
    matrix.makeScale(0,0,0);trunks.setMatrixAt(i,matrix);crowns.setMatrixAt(i*2,matrix);crowns.setMatrixAt(i*2+1,matrix);
  }trunks.instanceMatrix.needsUpdate=true;crowns.instanceMatrix.needsUpdate=true;}
  const peninsula=geography.regions.find(region=>region.kind==='peninsula');let addedRoadTrees=0;
  if(peninsula)for(let attempt=0;attempt<2400&&addedRoadTrees<(phone?16:24);attempt++){
    const b=peninsula.bounds,x=b.minX+rnd()*(b.maxX-b.minX),z=b.minZ+rnd()*(b.maxZ-b.minZ),region=geography.classify(x,z);
    if(region?.kind!=='peninsula'||!safeTree(x,z)||treeSources.some(tree=>Math.hypot(x-tree.x,z-tree.z)<6.5))continue;
    treeSources.push({x,y:geography.heightAt(x,z)+.005,z,scale:.67+rnd()*.24,ry:rnd()*Math.PI*2,pink:false,biome:'peninsula',origin:'roadside'});addedRoadTrees++;
  }
  const valleyMark=LANDMARKS.find(mark=>mark.id==='fruition_valley'),valley={x:(valleyMark.x-800)/10,z:(valleyMark.y-450)/10};
  function clearValley(x,z,pad=.2){
    if(!geography.containsLand(x,z,.48)||geography.roadAt(x,z)||!clearHero(x,z,.65))return false;
    if(Math.abs(x-68)<6.05+pad&&z>18.9-pad&&z<26.4+pad)return false;
    if(scenicTerrain?.contains(x,z)&&!scenicTerrain.clearDecor(x,z,pad))return false;
    return geography.landmarkCenters.every(mark=>mark.id==='fruition_valley'||Math.hypot(x-mark.x,z-mark.z)>mark.radius+pad);
  }
  // The eastern valley now has one connected sculpted relief, supplied by
  // scenicTerrain. Keep only the unrelated low meadow banks in this decorator.
  const hillSpecs=[];
  function hillFits(x,z,sx,sz){
    for(let j=0;j<16;j++){const a=j/16*Math.PI*2,xx=x+Math.cos(a)*sx,zz=z+Math.sin(a)*sz;if(!geography.containsLand(xx,zz,.55)||scenicTerrain?.contains(xx,zz)||expandedTreeClearing(xx,zz))return false;}
    return true;
  }
  const floweringBanks=0;
  for(let attempt=0;attempt<260&&hillSpecs.length<floweringBanks+(phone?6:11);attempt++){
    const x=-43+rnd()*116,z=-9+rnd()*18,region=geography.classify(x,z),sx=3.3+rnd()*2.3,sz=1.2+rnd()*1.1;
    if(region?.kind!=='mainland'||!geography.clearOfLandmark(x,z,3.2)||Math.hypot(x-ox,z-oz)<17||treeSources.some(t=>Math.hypot(t.x-x,t.z-z)<2.0)||hillSpecs.some(h=>Math.hypot(h.x-x,h.z-z)<8)||!hillFits(x,z,sx,sz))continue;
    hillSpecs.push({x,y:region.height-.20,z,sx,sy:.43+rnd()*.22,sz,ry:0,color:['#ffffff','#efffc9','#e7ffd0'][hillSpecs.length%3],biome:'meadow'});
  }
  const grassSurface=world.group.children.find(n=>n.geometry?.type==='ExtrudeGeometry'&&n.geometry.parameters.options?.depth===3.8)?.material?.[0];
  const moundMaterial=grassSurface?.clone()||new THREE.MeshStandardMaterial({color:'#58b72a',roughness:.95});
  if(moundMaterial.map){moundMaterial.map=moundMaterial.map.clone();moundMaterial.map.repeat.set(1.25,1.25);}if(moundMaterial.bumpMap){moundMaterial.bumpMap=moundMaterial.bumpMap.clone();moundMaterial.bumpMap.repeat.set(1.25,1.25);}
  const bankGeometry=new THREE.SphereGeometry(1,phone?16:20,phone?8:10);
  const banks=instances(bankGeometry,moundMaterial,hillSpecs,'綠色低草坡・保留原岸線');banks.castShadow=true;
  function upperFaces(geometry){const result=[],p=geometry.attributes.position,ix=geometry.index;for(let i=0;i<ix.count;i+=3){const face=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)].map(at=>[p.getX(at),p.getY(at),p.getZ(at)]);if(face.some(v=>v[1]<-1e-6))continue;const [a,b,c]=face,area=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]);if(Math.abs(area)>1e-8)result.push({a,b,c,area});}return result;}
  const bankFaces=upperFaces(bankGeometry),supportHills=hillSpecs.map(h=>({...h,faces:bankFaces}));
  for(const mesh of world.group.children){const p=mesh.geometry?.parameters;if(mesh.geometry?.type==='SphereGeometry'&&p.widthSegments===14&&p.heightSegments===10)supportHills.push({x:mesh.position.x,y:mesh.position.y,z:mesh.position.z,sx:mesh.scale.x,sy:mesh.scale.y,sz:mesh.scale.z,faces:upperFaces(mesh.geometry)});}
  function decorHeight(x,z){
    let y=geography.heightAt(x,z);if(y===null)return null;
    const scenicY=scenicTerrain?.heightAt(x,z);if(Number.isFinite(scenicY))y=Math.max(y,scenicY);
    if(effortBedAt(x,z)&&!inEffortHut(x,z))y=Math.max(y,geography.heightAt(effort.x,effort.z)+.10);
    for(const hill of supportHills){const u=(x-hill.x)/hill.sx,v=(z-hill.z)/hill.sz;if(u*u+v*v>=1)continue;
      // Interpolate the rendered triangles, not the ideal sphere: roots touch
      // the actual low-poly slope even when its facets differ from the equation.
      for(const {a,b,c,area}of hill.faces){const bb=((u-a[0])*(c[2]-a[2])-(v-a[2])*(c[0]-a[0]))/area,cc=((b[0]-a[0])*(v-a[2])-(b[2]-a[2])*(u-a[0]))/area,aa=1-bb-cc;if(aa>=-1e-6&&bb>=-1e-6&&cc>=-1e-6){y=Math.max(y,hill.y+hill.sy*(aa*a[1]+bb*b[1]+cc*c[1]));break;}}
    }return y;
  }
  // Trees encountered by the new relief remain rooted in its upper surface.
  for(const source of treeSources)source.y=decorHeight(source.x,source.z)+.005;
  const treeBatches=[];
  for(let variant=0;variant<3;variant++){
    const specs=treeSources.filter((_,i)=>i%3===variant),high=treeGeometry(variant,true),low=treeGeometry(variant,false);
    const branchSpecs=specs.map(s=>({...s,color:'#ffffff'})),leafSpecs=specs.map((s,i)=>({...s,color:s.pink?['#ff78aa','#ffb3cf','#f56ba1'][i%3]:s.biome==='island'?['#279b47','#4fbd49','#73c846'][i%3]:['#329f43','#48b84b','#80c641','#248e46'][i%4]}));
    const fullCrown=instances(high.canopy,canopyMaterial,leafSpecs,'全域飽滿綠冠與粉花冠・'+variant);fullCrown.castShadow=true;fullCrown.computeBoundingSphere();
    const highB=instances(high.bark,branchMaterial,branchSpecs,'全域近景分枝・'+variant),highL=instances(high.leaves,foliageMaterial,leafSpecs,'全域近景葉簇・'+variant),lowB=instances(low.bark,branchMaterial,branchSpecs,'全域遠景分枝・'+variant),lowL=instances(low.leaves,foliageMaterial,leafSpecs,'全域遠景葉簇・'+variant);
    for(const mesh of [highB,highL,lowB,lowL]){mesh.castShadow=true;mesh.computeBoundingSphere();}
    highB.count=highL.count=0;treeBatches.push({specs,branchSpecs,leafSpecs,highB,highL,lowB,lowL,near:specs.map(()=>false)});
  }
  const bambooGrove=createBambooGrove(THREE,{phone,geography,heightAt:decorHeight,center:bambooCenter});group.add(bambooGrove.group);
  const flowerBatches=[];
  let nearTrees=0,lodUpdates=0,nearFlowers=0,flowerLODUpdates=0,lastCamera=null,lastTarget=null;
  function tick(camera,target){
    if(!camera?.position||!target)return false;
    if(lastCamera&&camera.position.distanceToSquared(lastCamera)<.25&&target.distanceToSquared(lastTarget)<.25)return false;
    lastCamera=camera.position.clone();lastTarget=target.clone();let changed=false;nearTrees=0;
    for(const batch of treeBatches){let highCount=0,lowCount=0,batchChanged=false;
      for(let i=0;i<batch.specs.length;i++){
        const s=batch.specs[i],toCamera=Math.hypot(s.x-camera.position.x,s.y-camera.position.y,s.z-camera.position.z),toTarget=Math.hypot(s.x-target.x,s.z-target.z),was=batch.near[i];
        const near=toCamera<(phone?40:53)+(was?4:0)&&toTarget<(phone?22:31)+(was?3:0);batchChanged||=near!==was;batch.near[i]=near;
        const at=near?highCount++:lowCount++,b=near?batch.highB:batch.lowB,l=near?batch.highL:batch.lowL;
        obj.position.set(s.x,s.y,s.z);obj.rotation.set(0,s.ry,0);obj.scale.setScalar(s.scale);obj.updateMatrix();b.setMatrixAt(at,obj.matrix);l.setMatrixAt(at,obj.matrix);l.setColorAt(at,color.set(batch.leafSpecs[i].color));b.setColorAt(at,color.set('#ffffff'));
      }
      batch.highB.count=batch.highL.count=highCount;batch.lowB.count=batch.lowL.count=lowCount;nearTrees+=highCount;
      if(batchChanged){for(const mesh of [batch.highB,batch.highL,batch.lowB,batch.lowL]){mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;}changed=true;}
    }
    if(changed)lodUpdates++;
    nearFlowers=0;let flowersChanged=false;
    for(const batch of flowerBatches){let highCount=0,lowCount=0,batchChanged=false;
      for(let i=0;i<batch.specs.length;i++){const s=batch.specs[i],was=batch.near[i],toCamera=Math.hypot(s.x-camera.position.x,s.y-camera.position.y,s.z-camera.position.z),toTarget=Math.hypot(s.x-target.x,s.z-target.z),near=toCamera<(phone?43:57)+(was?4:0)&&toTarget<(phone?18:27)+(was?3:0);batchChanged||=near!==was;batch.near[i]=near;const mesh=near?batch.high:batch.low,at=near?highCount++:lowCount++;obj.position.set(s.x,s.y,s.z);obj.rotation.set(0,s.ry,0);obj.scale.setScalar(s.scale);obj.updateMatrix();mesh.setMatrixAt(at,obj.matrix);}
      batch.high.count=highCount;batch.low.count=lowCount;nearFlowers+=highCount;
      if(batchChanged){batch.high.instanceMatrix.needsUpdate=true;batch.low.instanceMatrix.needsUpdate=true;flowersChanged=true;}
    }
    if(flowersChanged)flowerLODUpdates++;const bambooChanged=bambooGrove.tick(camera,target);return changed||flowersChanged||bambooChanged;
  }
  // Curved short grasses are sparse near the actors, denser at natural margins.
  const bladeBuilder=geometryBuilder();
  for(let j=0;j<6;j++){const angle=j*2.399,height=.16+rnd()*.18,width=.018+rnd()*.018,bend=.045+rnd()*.08,p=[],u=[],ix=[];for(let k=0;k<=3;k++){const t=k/3,w=width*(1-t)+.0005;for(const side of [-1,1]){p.push(Math.cos(angle)*t*t*bend-Math.sin(angle)*w*side,t*height,Math.sin(angle)*t*t*bend+Math.cos(angle)*w*side);u.push((side+1)/2,t);}}for(let k=0;k<3;k++){const a=k*2;ix.push(a,a+2,a+1,a+1,a+2,a+3);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();bladeBuilder.append(g,undefined,new THREE.Color().setScalar(.84+rnd()*.16));}
  const grasses=[];for(let tries=0;tries<2200&&grasses.length<(phone?180:270);tries++){const x=ox+(rnd()-.5)*35,z=oz+(rnd()-.5)*31;if(!onLand(x,z)||!clearHero(x,z,.25)||Math.hypot(x-ox,z-oz)>17||noise((x-ox)*.43+22,(z-oz)*.43+17)<.42)continue;const soilDistance=Math.abs(x-ox+.10*(z-oz));if(z>oz&&soilDistance<1.5)continue;grasses.push({x,y:decorHeight(x,z)+.004,z,ry:rnd()*Math.PI*2,scale:.65+rnd()*.6,color:['#65bb45','#43a64c','#278e3f','#82c849'][grasses.length%4]});}
  const grass=instances(bladeBuilder.finish(),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,side:THREE.DoubleSide,vertexColors:true}),grasses,'疏密短草叢');grass.castShadow=false;
  // Each flower has a stem, folded leaves and plump petal volumes, all instanced.
  function flowerGeometry(petalColor,distant=false){const b=geometryBuilder(),stem=new THREE.CylinderGeometry(.010,.014,.36,4,1);stem.translate(0,.18,0);b.append(stem,undefined,new THREE.Color('#318f39'));for(let j=0;j<2;j++){obj.position.set((j?1:-1)*.045,.10+j*.07,0);obj.rotation.set(.20,0,(j?1:-1)*.55);obj.scale.setScalar(1);obj.updateMatrix();b.append(leaf(.18,.09),obj.matrix,new THREE.Color('#51ac3e'));}
    const petal=new THREE.SphereGeometry(1,distant?3:5,distant?2:3);for(let j=0;j<5;j++){const a=j/5*Math.PI*2;obj.position.set(Math.sin(a)*.075,.368+Math.cos(j)*.006,Math.cos(a)*.075);obj.rotation.set(.10,a,0);obj.scale.set(.064,.030,.100);obj.updateMatrix();b.append(petal,obj.matrix,new THREE.Color(petalColor));}obj.position.set(0,.389,0);obj.rotation.set(0,0,0);obj.scale.set(.041,.027,.041);obj.updateMatrix();b.append(new THREE.SphereGeometry(1,distant?3:5,distant?2:3),obj.matrix,new THREE.Color('#ffcc30'));return b.finish();}
  const flowerPatches=[[-5.2,3.9],[-9.1,-2.4],[8.4,-2.5],[10.8,4.1],[-11.0,6.2]];
  const flowers=[];for(let tries=0;tries<800&&flowers.length<(phone?38:64);tries++){const patch=flowerPatches[tries%flowerPatches.length],a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*(1.2+rnd()),x=ox+patch[0]+Math.cos(a)*r,z=oz+patch[1]+Math.sin(a)*r;if(!onLand(x,z)||!clearHero(x,z,.5))continue;flowers.push({x,y:decorHeight(x,z)+.002,z,ry:rnd()*6.28,scale:.75+rnd()*.65,palette:flowers.length%4});}
  function roundedStone(){const shape=new THREE.Shape();shape.moveTo(-.38,-.28);shape.lineTo(.34,-.27);shape.quadraticCurveTo(.46,-.26,.45,-.15);shape.lineTo(.44,.18);shape.quadraticCurveTo(.43,.27,.32,.28);shape.lineTo(-.35,.24);shape.quadraticCurveTo(-.47,.24,-.46,.10);shape.lineTo(-.45,-.16);shape.quadraticCurveTo(-.46,-.28,-.38,-.28);const g=new THREE.ExtrudeGeometry(shape,{depth:.065,bevelEnabled:true,bevelSize:.025,bevelThickness:.015,bevelSegments:2,curveSegments:4});g.rotateX(-Math.PI/2);g.translate(0,.025,0);return g;}
  const stoneCanvas=canvas(256,256),stoneContext=stoneCanvas.getContext('2d'),stonePixels=stoneContext.createImageData(256,256);
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){const n=(noise(x*.06+6,y*.06+12)-.5)*24+(hash(x,y)-.5)*8,at=(y*256+x)*4;stonePixels.data[at]=232+n;stonePixels.data[at+1]=225+n;stonePixels.data[at+2]=206+n;stonePixels.data[at+3]=255;}stoneContext.putImageData(stonePixels,0,0);const stoneMap=tex(stoneCanvas);
  const pavers=[];for(let i=0;i<5;i++){const z=3.95+i*.37,x=-.05*z+.14*Math.sin(i*1.8);pavers.push({x:ox+x,y:1.025,z:oz+z,ry:(rnd()-.5)*.28,sx:.72+rnd()*.18,sy:.65+rnd()*.4,sz:.65+rnd()*.2,color:['#c0b292','#b5aa8e','#c7b999'][i%3]});}
  const paving=instances(roundedStone(),new THREE.MeshStandardMaterial({color:'#ffffff',map:stoneMap,bumpMap:stoneMap,bumpScale:.012,roughness:1}),pavers,'風化石板・石路延續');paving.castShadow=true;
  const pebbleGeo=new THREE.SphereGeometry(1,10,6),pebbles=[];for(let i=0;i<55;i++){const x=ox+(rnd()-.5)*28,z=oz+(rnd()-.5)*23;if(!onLand(x,z)||!clearHero(x,z,.6)||Math.hypot(x-ox,z-oz)>16)continue;const size=.07+rnd()*.13;pebbles.push({x,y:1.02+size*.35,z,ry:rnd()*6.28,rx:rnd()*.25,sx:size*(1+rnd()*.6),sy:size*.5,sz:size*(.8+rnd()*.7),color:['#afa58d','#bcb196','#9e9c89'][i%3]});}const stones=instances(pebbleGeo,new THREE.MeshStandardMaterial({color:'#ffffff',map:stoneMap,bumpMap:stoneMap,bumpScale:.012,roughness:1}),pebbles,'岸邊與草間小石');stones.castShadow=true;
  function clearWorld(x,z,pad=0){return geography.containsLand(x,z,.32)&&geography.clearOfLandmark(x,z,pad)&&!geography.roadAt(x,z)&&clearHero(x,z,.4)&&!expandedTreeClearing(x,z)&&!inEffortHut(x,z,.4)&&!bambooArea(x,z,.20)&&!effortBedAt(x,z)&&!(scenicTerrain?.contains(x,z));}
  const worldGrasses=[],worldFlowers=[],worldPebbles=[],biomes={};
  for(const region of geography.regions){
    const target=region.kind==='mainland'?(phone?300:600):region.kind==='peninsula'?(phone?150:290):region.kind==='harbor'?(phone?22:45):(phone?14:28);
    const b=region.bounds;let count=0;
    for(let attempt=0;attempt<target*26&&count<target;attempt++){
      const x=b.minX+rnd()*(b.maxX-b.minX),z=b.minZ+rnd()*(b.maxZ-b.minZ);
      if(geography.classify(x,z)?.name!==region.name||!clearWorld(x,z,.15)||Math.hypot(x-ox,z-oz)<16||noise(x*.32+12,z*.32+29)<.41)continue;
      const palette=region.kind==='island'?['#4dbb52','#269a47','#89cf4c']:region.kind==='peninsula'?['#83c638','#5db63b','#b2d64c']:['#43a64c','#65bb45','#278e3f'];
      worldGrasses.push({x,y:decorHeight(x,z)+.004,z,ry:rnd()*6.28,scale:.65+rnd()*.70,color:palette[count%palette.length]});count++;
    }
    biomes[region.name]={kind:region.kind,grass:count,flowers:0};
    const flowerTarget=region.kind==='mainland'?(phone?70:140):region.kind==='peninsula'?(phone?12:25):region.kind==='harbor'?(phone?8:14):(phone?12:24),shore=geography.shoreSamples.filter(s=>s.region===region.name);
    for(let attempt=0;attempt<flowerTarget*32&&biomes[region.name].flowers<flowerTarget&&shore.length;attempt++){
      const s=shore[(attempt*37+region.name.length*13)%shore.length],inward=.7+rnd()*1.3,x=s.x-s.nx*inward+(rnd()-.5)*.8,z=s.z-s.nz*inward+(rnd()-.5)*.8;
      if(!clearWorld(x,z,.2)||Math.hypot(x-ox,z-oz)<16)continue;
      worldFlowers.push({x,y:decorHeight(x,z)+.002,z,ry:rnd()*6.28,scale:.80+rnd()*.65,palette:(attempt+region.name.length)%4});biomes[region.name].flowers++;
    }
  }
  const bladeFull=bladeBuilder.finish(),farGrassGeometry=new THREE.BufferGeometry();
  for(const [name,attribute]of Object.entries(bladeFull.attributes))farGrassGeometry.setAttribute(name,new THREE.BufferAttribute(attribute.array.slice(0,attribute.array.length/2),attribute.itemSize));
  farGrassGeometry.computeBoundingSphere();
  const worldGrass=instances(farGrassGeometry,grass.material,worldGrasses,'全世界短草・分區疏密');worldGrass.castShadow=false;
  // Flowing pink/white/lilac ribbons cover the eastern slopes. Sampling is tied
  // to the original valley anchor, while every stem is planted on rendered land.
  const valleyFlowers=[],flowerCells=new Set(),valleyTarget=phone?1500:2550;
  for(let attempt=0;attempt<valleyTarget*40&&valleyFlowers.length<valleyTarget;attempt++){
    const x=valley.x-8.8+rnd()*14.6,z=valley.z-9.5+rnd()*18.3;
    if(!clearValley(x,z,.15))continue;
    const ribbon=(z-valley.z+8.4+1.15*Math.sin((x-valley.x)*.48))/2.8,band=Math.floor(ribbon),fraction=ribbon-band;
    if(fraction>.88||noise(x*.53+81,z*.53+18)<.15)continue;
    const cell=Math.floor(x/.20)+':'+Math.floor(z/.20);if(flowerCells.has(cell))continue;flowerCells.add(cell);
    const palette=[0,1,0,2,0,3,1,0][((band%8)+8)%8];
    valleyFlowers.push({x,y:decorHeight(x,z)+.002,z,ry:rnd()*6.28,scale:(phone?1.10:1.02)+rnd()*.52,palette});
  }
  // Four broad organic beds share the hillside's saturated bloom palette.
  // Borders/channels/hut come from the landmark model; every root is on soil.
  const effortFlowers=[],effortCells=new Set(),effortTarget=phone?900:1450;
  for(let attempt=0;attempt<effortTarget*100&&effortFlowers.length<effortTarget;attempt++){
    const b=effortBeds[attempt%effortBeds.length],a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*.985,x=b.x+Math.cos(a)*b.rx*r,z=b.z+Math.sin(a)*b.rz*r;
    if(!geography.containsLand(x,z,.5)||geography.roadAt(x,z)||inEffortHut(x,z,.12))continue;
    const cell=Math.floor(x/.17)+':'+Math.floor(z/.17);if(effortCells.has(cell))continue;effortCells.add(cell);
    const accent=(Math.floor((x-b.x)*3.1+Math.sin((z-b.z)*2)*.6)%7+7)%7===0,palette=accent?1:b.palette;
    effortFlowers.push({x,y:decorHeight(x,z)+.002,z,ry:rnd()*6.28,scale:(phone?1.08:1.00)+rnd()*.44,palette});
  }
  const flowerPalette=['#ff3f94','#fff9e8','#9e68f4','#ffd32f'],allFlowers=[...flowers,...worldFlowers,...valleyFlowers,...effortFlowers];
  const flowerMaterial=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.86,metalness:0,vertexColors:true});
  for(let i=0;i<flowerPalette.length;i++){
    const specs=allFlowers.filter(s=>s.palette===i),high=instances(flowerGeometry(flowerPalette[i]),flowerMaterial,specs,'近景立體花瓣・'+i),low=instances(flowerGeometry(flowerPalette[i],true),flowerMaterial,specs,'遠景彩色花海・'+i);
    high.castShadow=low.castShadow=false;high.computeBoundingSphere();low.computeBoundingSphere();high.count=0;flowerBatches.push({specs,high,low,near:specs.map(()=>false)});
  }
  const pebbleLimit=phone?45:80,shore=geography.shoreSamples;
  for(let i=0;i<shore.length&&worldPebbles.length<pebbleLimit;i++){
    const s=shore[(i*31)%shore.length],inward=.36+rnd()*.45,x=s.x-s.nx*inward,z=s.z-s.nz*inward;
    if(!clearWorld(x,z,.35)||Math.hypot(x-ox,z-oz)<16)continue;
    const size=.07+rnd()*.14;worldPebbles.push({x,y:geography.heightAt(x,z)+size*.35,z,ry:rnd()*6.28,rx:rnd()*.2,sx:size*(1+rnd()*.5),sy:size*.5,sz:size*(.9+rnd()*.5),color:['#a7a48e','#b8ad91','#9d9f8c'][i%3]});
  }
  const shoreStones=instances(pebbleGeo,stones.material,worldPebbles,'全世界岸石・陸側');shoreStones.castShadow=true;
  const shoreLayers=createWorldShore(THREE,geography,{phone});group.add(shoreLayers.group);
  group.userData={kind:'full-world-illustrated-environment',version:'integrated-world-1',groundPlaneY:1.024,geographyMask:'current terrain shape paths after channel cuts; original mainland and six lake holes',treeAnchorsReused:originalTreeCount-removedTrees-relocatedTrees,originalTreeCount,treeReplacements:treeSources.length,relocatedTrees,removedTrees,clearedTrees:{...clearedTrees},addedRoadTrees,treeVariants:3,solidCanopies:treeSources.length,heroGrassClumps:grasses.length,worldGrassClumps:worldGrasses.length,flowers:allFlowers.length,floweringValley:{landmarkId:'fruition_valley',anchor:valley,flowers:valleyFlowers.length,raisedBanks:floweringBanks,continuousSculptedTerrain:Boolean(scenicTerrain),sourcePixels:{minX:1424,maxX:1570,minY:490,maxY:673},rootSupport:'rendered sculpted hillside and bank triangles'},effortFlowerField:{anchor:effort,flowers:effortFlowers.length,beds:effortBeds.map(b=>({...b})),soilSurfaceOffset:.10,hutReservedRadius:1.60},bambooGrove:bambooGrove.inspect(),pebbles:pebbles.length+worldPebbles.length,pavers:pavers.length,lowMeadowBanks:hillSpecs.length,biomes};
  function inspect(){let triangles=0,drawObjects=0;group.traverse(n=>{if(!n.isMesh)return;drawObjects++;triangles+=(n.geometry.index?n.geometry.index.count:n.geometry.attributes.position.count)/3*(n.isInstancedMesh?n.count:1);});return {...group.userData,triangles,drawObjects,treeLOD:{near:nearTrees,far:treeSources.length-nearTrees,updates:lodUpdates,phone,worldFixedLeaves:true},flowerLOD:{near:nearFlowers,far:allFlowers.length-nearFlowers,updates:flowerLODUpdates,phone,worldFixedPetals:true},geography:geography.inspect(),shore:shoreLayers.inspect(),bambooGrove:bambooGrove.inspect()};}
  return {group,tick,inspect,geography,decorHeight,bambooGrove};
}
