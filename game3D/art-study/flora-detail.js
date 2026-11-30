/** Dense, volume-built bamboo replaces the old decorative ring. Culms and
 * folded leaf sprays remain in world space; only their geometric detail changes. */
export function createBambooGrove(THREE,{phone=false,geography,heightAt,center={x:35.2,z:-4.5}}){
  const group=new THREE.Group();group.name='安那般那・大片節竹林';
  const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),obj=new THREE.Object3D(),color=new THREE.Color();
  let seed=260511;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const footprint={rx:9.0,rz:6.5},roots=[],cells=new Set();
  const contains=(x,z,pad=0)=>Math.pow((x-center.x)/(footprint.rx+pad),2)+Math.pow((z-center.z)/(footprint.rz+pad),2)<1;
  const clearEntry=(x,z,pad=0)=>Math.hypot(x-center.x,z-center.z)>2.55+pad&&!(Math.abs(x-center.x)<.95+pad&&z-center.z>1.65-pad);
  const safe=(x,z)=>contains(x,z)&&clearEntry(x,z,.12)&&geography.containsLand(x,z,.78)&&!geography.roadAt(x,z)&&geography.landmarkCenters.every(m=>m.id==='breathing_grove'||Math.hypot(x-m.x,z-m.z)>m.radius+.55);
  const clusters=Array.from({length:18},(_,i)=>{const a=i/18*Math.PI*2,r=.58+(i%3)*.14;return {x:center.x+Math.cos(a)*footprint.rx*r,z:center.z+Math.sin(a)*footprint.rz*r};});
  const target=phone?170:290;
  for(let attempt=0;attempt<target*100&&roots.length<target;attempt++){
    const cluster=clusters[attempt%clusters.length],a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*1.8,x=cluster.x+Math.cos(a)*r,z=cluster.z+Math.sin(a)*r;
    const cell=Math.floor(x/.38)+':'+Math.floor(z/.38);if(cells.has(cell)||!safe(x,z))continue;
    const y=heightAt(x,z);if(y===null||!Number.isFinite(y))continue;cells.add(cell);
    roots.push({x,y:y+.003,z,scale:.76+rnd()*.43,ry:rnd()*Math.PI*2,variant:roots.length%3,color:['#47b840','#77c947','#36a747'][roots.length%3]});
  }
  function builder(){const p=[],n=[],uv=[],c=[];return {add(g,m=new THREE.Matrix4(),tint='#ffffff'){const a=g.attributes.position,nn=g.attributes.normal,u=g.attributes.uv,ix=g.index,nm=new THREE.Matrix3().getNormalMatrix(m),t=new THREE.Color(tint);for(let i=0;i<(ix?ix.count:a.count);i++){const at=ix?ix.getX(i):i,v=V().fromBufferAttribute(a,at).applyMatrix4(m),normal=V().fromBufferAttribute(nn,at).applyMatrix3(nm).normalize();p.push(v.x,v.y,v.z);n.push(normal.x,normal.y,normal.z);uv.push(u?u.getX(at):0,u?u.getY(at):0);c.push(t.r,t.g,t.b);}},finish(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeBoundingSphere();return g;}};}
  function leaf(){const p=[0,.022,0,0,0,-.31,-.045,0,-.015, 0,.022,0,-.045,0,-.015,0,0,.31, 0,.022,0,0,0,.31,.045,0,-.015, 0,.022,0,.045,0,-.015,0,0,-.31],uv=[.5,.5,.5,0,0,.48,.5,.5,0,.48,.5,1,.5,.5,.5,1,1,.48,.5,.5,1,.48,.5,0];const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;}
  function template(variant,detailed){const wood=builder(),leaves=builder(),height=5.1+variant*.52,segments=detailed?11:8,sides=detailed?6:4,lean=.30+variant*.09,twig=leaf();
    const point=t=>V(Math.sin(t*1.15+variant*.45)*lean*t,height*t,Math.cos(t*.9+variant)*lean*t*.55);
    function beam(a,b,r,tint){const delta=b.clone().sub(a),g=new THREE.CylinderGeometry(r*.90,r,delta.length(),sides,1),q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),delta.normalize());obj.position.copy(a).add(b).multiplyScalar(.5);obj.quaternion.copy(q);obj.scale.setScalar(1);obj.updateMatrix();wood.add(g,obj.matrix,tint);g.dispose();}
    for(let i=0;i<segments;i++){const t=i/segments,a=point(t),b=point((i+1)/segments),radius=.065*(1-t*.42);beam(a,b,radius,i%3?'#5ebf41':'#8ace4a');
      if(i){const g=new THREE.CylinderGeometry(radius*1.11,radius*1.13,.044,sides,1);obj.position.copy(a);obj.rotation.set(0,0,0);obj.scale.setScalar(1);obj.updateMatrix();wood.add(g,obj.matrix,'#c7dc78');g.dispose();}
    }
    const sprays=detailed?7:4;
    for(let j=0;j<sprays;j++){const t=.48+j/(sprays-1)*.47,a=point(t),angle=j*2.399+variant*.61,length=.68+(j%3)*.16,b=a.clone().add(V(Math.sin(angle)*length,.30+Math.cos(j)*.12,Math.cos(angle)*length));beam(a,b,.015,'#4eaa3c');
      const count=detailed?7:4;
      for(let k=0;k<count;k++){const s=(k+.45)/count,at=a.clone().lerp(b,s),side=k%2?1:-1;obj.position.copy(at).add(V(Math.cos(angle)*side*.13,-.025,Math.sin(angle)*side*.13));obj.rotation.set((.35+Math.sin(j+k)*.18)*side,angle+side*.65,(j%2?-.15:.15));obj.scale.setScalar(.80+(k%3)*.10);obj.updateMatrix();leaves.add(twig,obj.matrix,['#3caa43','#67c449','#94d557'][(j+k)%3]);}
    }
    twig.dispose();return {wood:wood.finish(),leaves:leaves.finish()};}
  const stemMat=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.9,vertexColors:true}),leafMat=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,vertexColors:true,side:THREE.DoubleSide});
  function instances(g,mat,specs,name){const m=new THREE.InstancedMesh(g,mat,specs.length);m.name=name;m.castShadow=m.receiveShadow=true;specs.forEach((s,i)=>{obj.position.set(s.x,s.y,s.z);obj.rotation.set(0,s.ry,0);obj.scale.setScalar(s.scale);obj.updateMatrix();m.setMatrixAt(i,obj.matrix);});m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();group.add(m);return m;}
  const batches=[];
  for(let variant=0;variant<3;variant++){const specs=roots.filter(s=>s.variant===variant),high=template(variant,true),low=template(variant,false),highWood=instances(high.wood,stemMat,specs,'近景節竹竹節・'+variant),highLeaf=instances(high.leaves,leafMat,specs,'近景細葉竹枝・'+variant),lowWood=instances(low.wood,stemMat,specs,'遠景節竹輪廓・'+variant),lowLeaf=instances(low.leaves,leafMat,specs,'遠景竹葉簇・'+variant);highWood.count=highLeaf.count=0;batches.push({specs,highWood,highLeaf,lowWood,lowLeaf,near:specs.map(()=>false)});}
  let nearCount=0,updates=0;
  function tick(camera,target){let changed=false;nearCount=0;
    for(const b of batches){let hi=0,lo=0,altered=false;for(let i=0;i<b.specs.length;i++){const s=b.specs[i],was=b.near[i],near=Math.hypot(s.x-camera.position.x,s.y-camera.position.y,s.z-camera.position.z)<(phone?40:56)+(was?3:0)&&Math.hypot(s.x-target.x,s.z-target.z)<(phone?20:29)+(was?2:0);altered||=near!==was;b.near[i]=near;const at=near?hi++:lo++,wood=near?b.highWood:b.lowWood,leaves=near?b.highLeaf:b.lowLeaf;obj.position.set(s.x,s.y,s.z);obj.rotation.set(0,s.ry,0);obj.scale.setScalar(s.scale);obj.updateMatrix();wood.setMatrixAt(at,obj.matrix);leaves.setMatrixAt(at,obj.matrix);}
      b.highWood.count=b.highLeaf.count=hi;b.lowWood.count=b.lowLeaf.count=lo;nearCount+=hi;if(altered){for(const m of [b.highWood,b.highLeaf,b.lowWood,b.lowLeaf])m.instanceMatrix.needsUpdate=true;changed=true;}}
    if(changed)updates++;return changed;
  }
  return {group,roots,contains,clearEntry,tick,inspect:()=>({anchor:{...center},footprint:{...footprint},culms:roots.length,clumps:clusters.length,near:nearCount,far:roots.length-nearCount,LODUpdates:updates,worldFixedLeaves:true,segmentedVolume:true,centralClearingRadius:2.55,approachHalfWidth:.95,phone})};
}
