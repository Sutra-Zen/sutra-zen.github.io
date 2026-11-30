/** Read-only geography derived from the volume-built world's original shapes.
 * Coordinates are already the game's 160x90 world, with north at negative Z.
 * Includes authored peninsula bank fragments when terrain channels are applied.
 * No outline, lake opening, anchor or world geometry is created or changed here.
 */
export function createWorldGeography(THREE,world,{landmarks=[]}={}){
  const landmasses=[],surfaces=[],shorePaths=[];
  const toPoints=path=>path.getPoints(6).map(p=>[p.x,-p.y]);
  function makeRegion(shape,height,kind,name){
    const outer=toPoints(shape),holes=shape.holes.map(toPoints);
    const xs=outer.map(p=>p[0]),zs=outer.map(p=>p[1]);
    return {name,kind,height,outer,holes,bounds:{minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs)}};
  }
  let landIndex=0;
  for(const node of world.group.children){
    if(!node.isMesh)continue;
    const g=node.geometry,p=g.parameters||{},shape=p.shapes;
    if(!shape||Array.isArray(shape))continue;
    if(g.type==='ExtrudeGeometry'){
      const depth=p.options?.depth;
      if(depth!==3.8&&depth!==.07)continue;
      if(!g.boundingBox)g.computeBoundingBox();
      const height=g.boundingBox.max.y+node.position.y;
      let kind='bank',name='lake-bank-'+surfaces.length;
      if(depth===3.8){kind=node.userData.terrainKind||(landIndex===0?'mainland':landIndex===1?'peninsula':landIndex===2?'harbor':'island');name=node.userData.terrainName||(kind==='island'?'north-island-'+(landIndex-3):kind);landIndex++;}
      const region=makeRegion(shape,height,kind,name);surfaces.push(region);
      if(depth===3.8){landmasses.push(region);shorePaths.push({points:region.outer,kind:'sea',region:name,height});for(const hole of region.holes)shorePaths.push({points:hole,kind:'freshwater',region:name,height});}
    }else if(g.type==='ShapeGeometry'&&node.position.y>=.95){surfaces.push(makeRegion(shape,node.position.y,'road','southern-road'));}
  }
  function inside(x,z,points){let result=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[i],b=points[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])result=!result;}return result;}
  function distanceToPath(x,z,points){let minimum=Infinity;for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));minimum=Math.min(minimum,Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz));}return minimum;}
  function contains(region,x,z,margin=0){const b=region.bounds;if(x<b.minX+margin||x>b.maxX-margin||z<b.minZ+margin||z>b.maxZ-margin||!inside(x,z,region.outer)||region.holes.some(h=>inside(x,z,h)))return false;if(margin>0&&(distanceToPath(x,z,region.outer)<margin||region.holes.some(h=>distanceToPath(x,z,h)<margin)))return false;return true;}
  function classify(x,z){return landmasses.find(region=>contains(region,x,z))||null;}
  function containsLand(x,z,margin=0){return landmasses.some(region=>contains(region,x,z,margin));}
  function heightAt(x,z){let height=null;for(const region of surfaces)if(contains(region,x,z)&&(height===null||region.height>height))height=region.height;return height;}
  const centers=landmarks.filter(l=>l.label!==false).map(mark=>{
    const x=(mark.x-800)/10,z=(mark.y-450)/10;
    const radius=mark.id==='harbor'?6.3:mark.id==='effort_garden'?6.0:mark.id==='path_road'?3.6:mark.type==='bridge'?4.5:mark.y<300?2.8:mark.y>740?2.3:4.5;
    return {id:mark.id,x,z,radius};
  });
  function clearOfLandmark(x,z,pad=0){return centers.every(mark=>{
    if(mark.id==='path_road'&&Math.abs(x-mark.x)<1.7+pad&&z-mark.z> -.9-pad&&z-mark.z<2.6+pad)return false;
    return Math.hypot(x-mark.x,z-mark.z)>mark.radius+pad;
  });}
  function roadAt(x,z){return surfaces.some(region=>region.kind==='road'&&contains(region,x,z));}
  function isWater(x,z){return !containsLand(x,z);}
  const shoreSamples=[];
  // Actual water-facing edges only; overlaps between mainland/harbor/road are
  // internal joins and must never receive foam or a beach painted across land.
  for(const path of shorePaths){let carried=0;const spacing=1.05;for(let i=0;i<path.points.length;i++){
    const a=path.points[i],b=path.points[(i+1)%path.points.length],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);if(length<.02)continue;
    for(let at=spacing-carried;at<length;at+=spacing){
      const t=at/length,x=a[0]+dx*t,z=a[1]+dz*t,nx=-dz/length,nz=dx/length;
      const left=containsLand(x+nx*.38,z+nz*.38),right=containsLand(x-nx*.38,z-nz*.38);
      if(left===right)continue;
      const outward=left?-1:1;shoreSamples.push({x,z,nx:nx*outward,nz:nz*outward,tx:dx/length,tz:dz/length,kind:path.kind,region:path.region,height:path.height,length:spacing});
    }
    carried=(carried+length)%spacing;
  }}
  return {regions:landmasses,surfaces,shorePaths,shoreSamples,landmarkCenters:centers,classify,containsLand,heightAt,clearOfLandmark,roadAt,isWater,distanceToPath,
    inspect:()=>({landRegions:landmasses.length,northIslands:landmasses.filter(r=>r.kind==='island').length,lakeHoles:landmasses.reduce((n,r)=>n+r.holes.length,0),terrainSurfaces:surfaces.length,shoreSamples:shoreSamples.length,source:'read-only existing world shape paths and baked heights'})};
}

/** Shallow-water and damp-bank colour layers follow the existing 3D shores.
 * They sit below the original land volumes, so terrain still occludes water and
 * no island is enlarged, no bridge is made, and every freshwater hole stays open.
 */
export function createWorldShore(THREE,geography,{phone=false}={}){
  const group=new THREE.Group();group.name='全世界水岸深淺層次';
  const pools={sea:{p:[],c:[]},fresh:{p:[],c:[]},foam:{p:[],c:[]}};
  const color=new THREE.Color();let seaSegments=0,freshSegments=0;
  function strip(pool,s,inner,outer,y,hex,a0,a1,length=1.06){
    const half=length/2,ax=s.x-s.tx*half,az=s.z-s.tz*half,bx=s.x+s.tx*half,bz=s.z+s.tz*half;
    const q=[[ax+s.nx*inner,y,az+s.nz*inner],[bx+s.nx*inner,y,bz+s.nz*inner],[ax+s.nx*outer,y,az+s.nz*outer],[bx+s.nx*outer,y,bz+s.nz*outer]];
    color.set(hex);for(const i of [0,1,2,1,3,2]){pool.p.push(...q[i]);pool.c.push(color.r,color.g,color.b,i<2?a0:a1);}
  }
  for(let i=0;i<geography.shoreSamples.length;i++){
    const s=geography.shoreSamples[i];
    if(s.kind==='sea'){
      if(phone&&i%2)continue;
      const span=phone?2.11:1.065;
      strip(pools.sea,s,.10,.78,-1.624,'#8ab4ad',.19,.11,span);
      strip(pools.sea,s,.78,1.70,-1.626,'#76a5aa',.11,0,span);seaSegments++;
      if(i%5===0)strip(pools.foam,s,.45,.49,-1.611,'#d7dfca',.20,0,span*.70);
    }else{
      const span=1.065;strip(pools.fresh,s,.04,.66,.585,'#9fbfae',.17,0,span);freshSegments++;
    }
  }
  for(const [name,pool]of Object.entries(pools)){
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pool.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(pool.c,4));g.computeVertexNormals();
    const material=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
    const mesh=new THREE.Mesh(g,material);mesh.name=name==='sea'?'全域淺海漸層':name==='fresh'?'淡水岸邊漸層':'稀疏岸邊細浪';mesh.renderOrder=1;group.add(mesh);
  }
  return {group,inspect:()=>({seaSegments,freshSegments,triangles:Object.values(pools).reduce((n,p)=>n+p.p.length/9,0),drawObjects:3,geographyChanged:false})};
}
