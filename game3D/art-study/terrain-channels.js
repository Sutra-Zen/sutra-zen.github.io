/** Cut the four authored Eightfold crossings through the existing peninsula.
 * Only the southern ribbon is rebuilt. Original mainland, lakes, harbor,
 * islands, landmark coordinates and material identities remain untouched.
 */
export function applyTerrainChannels(THREE,{world,landmarks,phone=false}){
  if(world.terrainChannels)return world.terrainChannels;
  const children=[...world.group.children],land=children.filter(n=>n.isMesh&&n.geometry.type==='ExtrudeGeometry'&&n.geometry.parameters.options?.depth===3.8);
  const peninsula=land[1];
  if(!peninsula)throw new Error('Eightfold peninsula volume was not found');
  land.forEach((n,i)=>{n.userData.terrainKind=i===0?'mainland':i===1?'peninsula':i===2?'harbor':'island';n.userData.terrainName=i<3?n.userData.terrainKind:'north-island-'+(i-3);});
  const sourceShape=peninsula.geometry.parameters.shapes,road=children.find(n=>n.isMesh&&n.geometry.type==='ShapeGeometry'&&n.position.y>=.95),curbs=children.filter(n=>n.isMesh&&n.geometry.type==='TubeGeometry');
  if(!road||curbs.length!==2)throw new Error('Original Eightfold road surfaces were not found');
  const curve=curbs[0].geometry.parameters.path;
  const halfWidth=2.6,deckLength=6.4;
  const channels=landmarks.filter(m=>m.type==='bridge'&&m.id.startsWith('path_bridge_')).map(mark=>{
    const x=(mark.x-800)/10;
    // Average the two curb paths at this X to recover the actual road centre.
    const atX=path=>{let lo=.35,hi=1;for(let i=0;i<45;i++){const mid=(lo+hi)/2;if(path.getPoint(mid).x<x)lo=mid;else hi=mid;}return path.getPoint((lo+hi)/2);};
    const a=atX(curbs[0].geometry.parameters.path),b=atX(curbs[1].geometry.parameters.path),z=(a.z+b.z)/2;
    let lo=.35,hi=1;for(let i=0;i<45;i++){const mid=(lo+hi)/2;if(curve.getPoint(mid).x<x)lo=mid;else hi=mid;}
    const tangent=curve.getTangent((lo+hi)/2),heading=-Math.atan2(tangent.z,tangent.x);
    return {id:mark.id,x,z,anchorZ:(mark.y-450)/10,halfWidth,clearWidth:4.8,deckLength,heading,bankTop:.99};
  }).sort((a,b)=>a.x-b.x);
  if(channels.length!==4)throw new Error('Expected the four original Eightfold bridge landmarks');
  const intervals=[[-Infinity,channels[0].x-halfWidth],...channels.slice(0,-1).map((c,i)=>[c.x+halfWidth,channels[i+1].x-halfWidth]),[channels.at(-1).x+halfWidth,Infinity]];
  const clip=(points,bound,keepGreater)=>{
    if(!Number.isFinite(bound))return points;
    const result=[];
    for(let i=0;i<points.length;i++){
      const a=points[i],b=points[(i+1)%points.length],ina=keepGreater?a.x>=bound:a.x<=bound,inb=keepGreater?b.x>=bound:b.x<=bound;
      if(ina)result.push(a.clone());
      if(ina!==inb){const t=(bound-a.x)/(b.x-a.x);result.push(new THREE.Vector2(bound,a.y+(b.y-a.y)*t));}
    }
    return result;
  };
  const shapeFor=(shape,min,max)=>{
    const points=clip(clip(shape.getPoints(12),min,true),max,false),fragment=new THREE.Shape();
    if(points.length<3)return null;
    fragment.moveTo(points[0].x,points[0].y);for(const p of points.slice(1))fragment.lineTo(p.x,p.y);fragment.closePath();return fragment;
  };
  const replace=(source,meshes)=>{world.group.remove(source);source.geometry.dispose();for(const mesh of meshes){mesh.castShadow=source.castShadow;mesh.receiveShadow=source.receiveShadow;mesh.position.copy(source.position);mesh.rotation.copy(source.rotation);mesh.scale.copy(source.scale);world.group.add(mesh);}};
  peninsula.geometry.computeBoundingBox();const top=peninsula.geometry.boundingBox.max.y,options=peninsula.geometry.parameters.options;
  const banks=intervals.map(([min,max],i)=>{
    const shape=shapeFor(sourceShape,min,max),g=new THREE.ExtrudeGeometry(shape,{...options,curveSegments:1});g.rotateX(-Math.PI/2);g.translate(0,top-options.depth-options.bevelThickness,0);
    const mesh=new THREE.Mesh(g,peninsula.material);mesh.name='Eightfold peninsula bank '+(i+1);mesh.userData.terrainKind='peninsula';mesh.userData.terrainName='peninsula-bank-'+(i+1);return mesh;
  });
  replace(peninsula,banks);
  const roadPieces=intervals.map(([min,max],i)=>{const g=new THREE.ShapeGeometry(shapeFor(road.geometry.parameters.shapes,min,max),1);g.rotateX(-Math.PI/2);const mesh=new THREE.Mesh(g,road.material);mesh.name='Eightfold coast road '+(i+1);return mesh;});replace(road,roadPieces);
  // The original shallow ribbon must also open to the open-sea water surface.
  const shallow=children[children.indexOf(peninsula)-1];
  if(shallow?.geometry.type==='ShapeGeometry'&&shallow.position.y<0){const pieces=intervals.map(([min,max],i)=>{const g=new THREE.ShapeGeometry(shapeFor(shallow.geometry.parameters.shapes,min,max),1);g.rotateX(-Math.PI/2);const mesh=new THREE.Mesh(g,shallow.material);mesh.name='Eightfold shallow coast '+(i+1);return mesh;});replace(shallow,pieces);}
  // Retain the two thin road edges only where the road has a real bank beneath.
  for(const curb of curbs){
    const path=curb.geometry.parameters.path,segments=intervals.map(()=>[]),samples=900;
    for(let i=0;i<samples;i++){
      const a=path.getPoint(i/samples),b=path.getPoint((i+1)/samples);
      for(let j=0;j<intervals.length;j++){
        const [min,max]=intervals[j],dx=b.x-a.x;let t0=0,t1=1;
        if(Math.abs(dx)<1e-10){if(a.x<min||a.x>max)continue;}
        else{const tmin=(min-a.x)/dx,tmax=(max-a.x)/dx;t0=Math.max(0,Math.min(tmin,tmax));t1=Math.min(1,Math.max(tmin,tmax));if(t0>t1)continue;}
        const ps=segments[j],start=a.clone().lerp(b,t0),end=a.clone().lerp(b,t1);if(!ps.length||ps.at(-1).distanceToSquared(start)>1e-10)ps.push(start);ps.push(end);
      }
    }
    const pieces=segments.filter(ps=>ps.length>1).map((ps,i)=>{const path=new THREE.CatmullRomCurve3(ps,false,'centripetal'),g=new THREE.TubeGeometry(path,Math.max(8,Math.round(ps.length/6)),.045,5,false),mesh=new THREE.Mesh(g,curb.material);mesh.name='Eightfold road edge '+(i+1);return mesh;});replace(curb,pieces);
  }
  world.terrainChannels={channels,banks,roadPieces,inspect:()=>({channels:channels.map(c=>({...c})),peninsulaBanks:banks.length,roadPieces:roadPieces.length,realWaterPassages:true,originalWorldFactory:true,phone})};
  return world.terrainChannels;
}
