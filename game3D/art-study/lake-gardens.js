/** Water gardens follow the existing six freshwater holes. Their leaves are
 * cupped, notched surfaces with a closed thin edge; flowers have curved petals.
 * Everything is fed into the landmark material batches and keeps its pick ID.
 */
export function buildLakeGarden(THREE,{id,center,world,geography,append,ball,curve,phone=false}){
  const water=world.group.children.find(n=>n.isMesh&&n.userData.landmarkId===id&&n.name.includes('enclosed fresh water'));
  if(!water)return null;
  const holes=geography.regions.flatMap(r=>r.holes),distance=p=>p.reduce((n,q)=>n+Math.hypot(q[0]-center.x,q[1]-center.z),0)/p.length;
  const boundary=holes.reduce((best,p)=>!best||distance(p)<distance(best)?p:best,null);
  if(!boundary)return null;
  const xs=boundary.map(p=>p[0]),zs=boundary.map(p=>p[1]),bounds={minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs)};
  const rx=(bounds.maxX-bounds.minX)/2,rz=(bounds.maxZ-bounds.minZ)/2,waterY=water.position.y,localWaterY=waterY-center.y;
  let seed=733+Array.from(id).reduce((n,c)=>Math.imul(n,31)+c.charCodeAt(0),0);const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const pi=Math.PI,tau=pi*2,V=(x,y,z)=>new THREE.Vector3(x,y,z);
  function inside(x,z){let hit=false;for(let i=0,j=boundary.length-1;i<boundary.length;j=i++){const a=boundary[i],b=boundary[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
  function fits(x,z,r=0){return inside(center.x+x,center.z+z)&&geography.distanceToPath(center.x+x,center.z+z,boundary)>r+.10;}
  function reserved(x,z,pad=0){
    if(id==='endeavor_boathouse')return Math.hypot(x+1.4,z-.5)<2.15+pad||(Math.abs(x)<2.65+pad&&z< -2.1+pad)||(Math.abs(x-2.4)<.82+pad&&z<1.0+pad);
    if(id==='confidence_lagoon')return Math.hypot(x+9.5,z+3.3)<1.55+pad||(z<-.65*rz&&Math.abs(x)<rx*.92);
    if(id==='wholesome_lake')return Math.abs(x+4.6)<1.7+pad&&z< -2.7+pad;
    if(id==='senses_lake')for(let j=0;j<6;j++){const a=(j+.3)/6*tau;if(Math.hypot(x-Math.cos(a)*rx*.82,z-Math.sin(a)*rz*.82)<.68+pad)return true;}
    return false;
  }
  function geometry(points,uv,indices){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();return g;}
  const leafSides=phone?18:26,leafRings=phone?3:4,leafShape={p:[],uv:[],ix:[]},notch=.22;
  // Radial chart has a single centre, avoiding the degenerate fan that repeated
  // zero-radius vertices would create. UVs follow the actual X/Z leaf surface.
  leafShape.p.push(0,0,0);leafShape.uv.push(.5,.5);
  for(let row=1;row<=leafRings;row++)for(let j=0;j<=leafSides;j++){
    const r=row/leafRings,a=notch+j/leafSides*(tau-notch*2),w=1+.04*Math.sin(a*7),x=Math.sin(a)*r*w,z=Math.cos(a)*r*w;
    leafShape.p.push(x,.105*Math.pow(r,1.65)+.025*Math.cos(a*5)*r*r,z);leafShape.uv.push(.5+x*.45,.5+z*.45);
  }
  for(let j=0;j<leafSides;j++)leafShape.ix.push(0,1+j,2+j);
  for(let row=0;row<leafRings-1;row++)for(let j=0;j<leafSides;j++){const a=1+row*(leafSides+1)+j,b=a+leafSides+1;leafShape.ix.push(a,b,a+1,a+1,b,b+1);}
  const leafTop=geometry(leafShape.p,leafShape.uv,leafShape.ix),leafBottom=leafTop.clone();
  leafBottom.translate(0,-.022,0);const bix=leafBottom.index;for(let i=0;i<bix.count;i+=3){const a=bix.getX(i);bix.setX(i,bix.getX(i+2));bix.setX(i+2,a);}leafBottom.computeVertexNormals();
  const edgeP=[],edgeUV=[],edgeIx=[],edge=[];
  // Include both sides of the V-shaped notch in the closed rim.
  edge.push(0);for(let j=0;j<=leafSides;j++)edge.push(1+(leafRings-1)*(leafSides+1)+j);edge.push(0);
  for(let i=0;i<edge.length;i++){const at=edge[i]*3,x=leafShape.p[at],y=leafShape.p[at+1],z=leafShape.p[at+2];edgeP.push(x,y,z,x,y-.022,z);edgeUV.push(i/(edge.length-1),1,i/(edge.length-1),0);if(i){const a=(i-1)*2;edgeIx.push(a,a+1,a+2,a+2,a+1,a+3);}}
  const leafEdge=geometry(edgeP,edgeUV,edgeIx);
  const petalRows=phone?5:8,petalCols=phone?4:6,petalP=[],petalUV=[],petalIx=[];
  for(let j=0;j<=petalRows;j++)for(let k=0;k<=petalCols;k++){
    const t=j/petalRows,s=k/petalCols-.5,w=.30*Math.pow(Math.sin(pi*t),.68)+.012;
    petalP.push(s*2*w,.50*Math.pow(t,1.45)+.09*(1-4*s*s)*Math.sin(pi*t),t*.85);petalUV.push(k/petalCols,t);
  }
  for(let j=0;j<petalRows;j++)for(let k=0;k<petalCols;k++){const a=j*(petalCols+1)+k,b=a+petalCols+1;petalIx.push(a,b,a+1,a+1,b,b+1);}
  const petal=geometry(petalP,petalUV,petalIx),stamen=new THREE.SphereGeometry(1,6,4),bladeP=[],bladeUV=[],bladeIx=[];
  for(let j=0;j<5;j++){const t=j/4,w=.07*Math.sin(pi*t)+.008;bladeP.push(-w,t*.90,t*t*.22,w,t*.90,t*t*.22);bladeUV.push(0,t,1,t);if(j){const a=(j-1)*2;bladeIx.push(a,a+2,a+1,a+1,a+2,a+3);}}
  const blade=geometry(bladeP,bladeUV,bladeIx),records=[],blooms=[],shore=[],rippleRecords=[];
  const targets={aggregates_lake:34,senses_lake:34,confidence_lagoon:65,endeavor_boathouse:28,wholesome_lake:46,jhana_water_garden:28};
  const target=Math.round((targets[id]||32)*(phone?.63:1));
  const cream=id==='jhana_water_garden',warm=id==='wholesome_lake';
  function stem(x,z,h,leanX=0,leanZ=0){curve('lotusStem',[[x,localWaterY-.15,z],[x+leanX*.32,localWaterY+h*.52,z+leanZ*.32],[x+leanX,localWaterY+h,z+leanZ]],.023,phone?5:8);}
  function leaf(x,z,r,lift,ry,index){
    const y=localWaterY+.07+lift,key=index%3?'lotusLeaf':'lotusLeafLight';
    append(leafTop,key,x,y,z,r,r,r*.86,0,ry);append(leafBottom,'lotusLeafDark',x,y,z,r,r,r*.86,0,ry);append(leafEdge,'lotusLeafDark',x,y,z,r,r,r*.86,0,ry);
    const veins=phone?5:7;for(let j=0;j<veins;j++){const a=notch+.17+j/(veins-1)*(tau-notch*2-.34),pts=[.10,.43,.76,.95].map(t=>{const xx=Math.sin(a)*t*r,zz=Math.cos(a)*t*r*.86,yy=(.105*Math.pow(t,1.65)+.025*Math.cos(a*5)*t*t)*r+.009;return V(x+xx*Math.cos(ry)+zz*Math.sin(ry),y+yy,z+zz*Math.cos(ry)-xx*Math.sin(ry));});const vein=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),4,phone?.007:.009,3,false);append(vein,'lotusVein');vein.dispose();}
    if(lift>.20)stem(x,z,lift+.065);
    records.push({x:center.x+x,z:center.z+z,waterY,radius:r,height:waterY+.07+lift,rimHeight:r*.13,notchRadians:notch*2});
  }
  function flower(x,z,r,index){
    const h=.43+random()*.70,y=localWaterY+h,leanX=(random()-.5)*.12,leanZ=(random()-.5)*.12;stem(x,z,h,leanX,leanZ);x+=leanX;z+=leanZ;
    const base=cream||index%5===0?'lotusCream':warm&&index%4===0?'lotusPeach':'lotusRose';
    for(let layer=0;layer<(phone?2:3);layer++){
      const count=layer===0?8:layer===1?6:5,scale=r*(layer===0?.90:layer===1?.69:.43);
      for(let j=0;j<count;j++){const a=j/count*tau+layer*.38;append(petal,layer===0?base:base==='lotusRose'?'lotusBlush':base,x+Math.sin(a)*.04,y+layer*.06,z+Math.cos(a)*.04,scale,scale,scale,-layer*.19,a);}
    }
    ball('lotusGold',r*.17,.10*r,r*.17,x,y+.17*r,z);
    const stamens=phone?5:8;for(let j=0;j<stamens;j++){const a=j/stamens*tau;append(stamen,'lotusGold',x+Math.sin(a)*r*.13,y+.18*r,z+Math.cos(a)*r*.13,.025,.05,.025);}
    blooms.push({x:center.x+x,z:center.z+z,waterY,height:waterY+h,kind:'flower'});
  }
  function bud(x,z,r){const h=.75+random()*.65,y=localWaterY+h;stem(x,z,h);ball(cream?'lotusCream':'lotusRose',r*.19,r*.36,r*.19,x,y,z);for(let j=0;j<3;j++){const a=j/3*tau;append(petal,'lotusLeafDark',x,y-r*.28,z,r*.18,r*.34,r*.18,-.65,a);}blooms.push({x:center.x+x,z:center.z+z,waterY,height:waterY+h,kind:'bud'});}
  for(let attempt=0;attempt<target*90&&records.length<target;attempt++){
    const a=random()*tau,t=.28+Math.sqrt(random())*.64,x=Math.cos(a)*rx*t,z=Math.sin(a)*rz*t;
    const r=.43+random()*.34;
    if(!fits(x,z,r*1.08)||reserved(x,z,r*.8)||records.some(p=>Math.hypot(p.x-center.x-x,p.z-center.z-z)<(p.radius+r)*.72))continue;
    const index=records.length,lift=index%8===0?.39+random()*.34:random()*.075;
    leaf(x,z,r,lift,random()*tau,index);
    if(index%4===0&&fits(x+.10,z-.10,.45)&&!reserved(x+.10,z-.10,.3))flower(x+.1,z-.1,r,index);
    else if(index%7===0)bud(x-.10,z+.08,r);
  }
  // Small broken ripple arcs are attached to the same water plane and avoid
  // the banks. The lake's original textured water geometry is left untouched.
  for(let n=0;n<(phone?12:20);n++){
    const a=random()*tau,t=random()*.7,x=Math.cos(a)*rx*t,z=Math.sin(a)*rz*t,r=.38+random()*.42;
    if(!fits(x,z,r+.08)||reserved(x,z,r))continue;
    const pts=[],uv=[],ix=[],steps=phone?10:16,start=random()*tau,arc=.65+random()*.85;
    for(let j=0;j<=steps;j++)for(const side of [0,1]){const aa=start+j/steps*arc,rr=r+side*.018;pts.push(x+Math.sin(aa)*rr,localWaterY+.027,z+Math.cos(aa)*rr*.55);uv.push(j/steps,side);if(j&&side===1){const k=(j-1)*2;ix.push(k,k+2,k+1,k+1,k+2,k+3);}}
    const g=geometry(pts,uv,ix);append(g,'lotusRipple');g.dispose();rippleRecords.push({x:center.x+x,z:center.z+z,radius:r});
  }
  // New stones and reeds sit on the actual land-side height, never on water.
  const count=phone?14:22;
  for(let n=0;n<count;n++){
    const at=Math.floor(n/count*boundary.length),p=boundary[at],x=p[0]-center.x,z=p[1]-center.z,len=Math.hypot(x/rx,z/rz),ox=x/(len||1),oz=z/(len||1);
    const px=center.x+x+ox/rx*.48,pz=center.z+z+oz/rz*.48;
    const y=geography.heightAt(px,pz);if(y===null||geography.roadAt(px,pz)||reserved(px-center.x,pz-center.z,.45))continue;
    const lx=px-center.x,lz=pz-center.z,ly=y-center.y;
    if(n%3===0){const s=.15+random()*.18;ball(n%2?'pale':'darkStone',s*1.20,s*.55,s*.83,lx,ly+s*.25,lz);shore.push({x:px,z:pz,y,kind:'stone'});}
    else{const h=.65+random()*.55;for(let j=0;j<(phone?4:6);j++){const a=j/(phone?4:6)*tau+random()*.3;append(blade,j%2?'lotusReed':'lotusLeafLight',lx+(random()-.5)*.15,ly,lz+(random()-.5)*.15,h,h,h,0,a);}shore.push({x:px,z:pz,y,kind:'reeds'});}
  }
  for(const g of [leafTop,leafBottom,leafEdge,petal,stamen,blade])g.dispose();
  return {id,leaves:records.length,flowers:blooms.filter(p=>p.kind==='flower').length,buds:blooms.filter(p=>p.kind==='bud').length,ripples:rippleRecords.length,shoreClusters:shore.length,waterY,originalWaterGeometry:true,notchedClosedLeaves:true,layeredPetals:true,plants:records,blooms,shore,rippleRecords,bounds,phone};
}
