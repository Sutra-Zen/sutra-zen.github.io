// World-space geometry for the independent painted 2.5D study only.
// Coordinates are X/Z on the ground, H upward, and U/V in logical artwork pixels.
// No DOM, image, storage, production map or actor-material side effects.
export const STANDARD_PROJECTION = Object.freeze({
  origin:Object.freeze({u:768,v:512}), pixelsPerUnit:64, angleDegrees:45,
});
const EPS=1e-10;
const finite=(n,label)=>{if(!Number.isFinite(n))throw new TypeError(label+' must be finite.');return n;};
const nonnegative=(n,label)=>{finite(n,label);if(n<0)throw new RangeError(label+' must be nonnegative.');return n;};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const vector=p=>Array.isArray(p)?[finite(p[0],'x'),finite(p[1],'z')]:[finite(p?.x,'x'),finite(p?.z,'z')];
const edgeDistance2=(x,z,a,b)=>{
  const dx=b[0]-a[0],dz=b[1]-a[1],length=dx*dx+dz*dz;
  const t=length?clamp(((x-a[0])*dx+(z-a[1])*dz)/length,0,1):0;
  return (x-a[0]-t*dx)**2+(z-a[1]-t*dz)**2;
};
function inPolygon(x,z,p){
  let inside=false;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
    const a=p[j],b=p[i];if(edgeDistance2(x,z,a,b)<EPS*EPS)return true;
    if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside;
  }
  return inside;
}
function regions(items,prefix){
  return (items||[]).map((item,i)=>{
    const p=(Array.isArray(item)?item:item.polygon||item.points).map(vector);
    if(p.length<3)throw new RangeError('A ground polygon needs at least three vertices.');
    return {id:item.id||prefix+'-'+i,polygon:p};
  });
}
function circle(cx,cz,r){return Array.from({length:24},(_,i)=>[cx+Math.cos(i*Math.PI/12)*r,cz+Math.sin(i*Math.PI/12)*r]);}
function corridorRegions(items){
  const output=[];
  for(const [index,c]of(items||[]).entries()){
    const points=c.points.map(vector),r=nonnegative((c.width??1.8)/2,'corridor width');
    if(points.length<2||!r)throw new RangeError('A corridor needs two points and positive width.');
    const id=c.id||'corridor-'+index;
    points.forEach(([x,z])=>output.push({id,polygon:circle(x,z,r)}));
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],length=Math.hypot(b[0]-a[0],b[1]-a[1]);if(length<EPS)continue;
      const nx=-(b[1]-a[1])/length*r,nz=(b[0]-a[0])/length*r;
      output.push({id,polygon:[[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]]});
    }
  }
  return output;
}
function unionBoundary(regions,contains){
  const edges=regions.flatMap(({polygon:p})=>p.map((a,i)=>[a,p[(i+1)%p.length]]));
  const cross=(a,b)=>a[0]*b[1]-a[1]*b[0],output=[];
  for(const[a,b]of edges){
    const d=[b[0]-a[0],b[1]-a[1]],length=Math.hypot(...d),cuts=[0,1];if(length<EPS)continue;
    for(const[c,e]of edges){
      const s=[e[0]-c[0],e[1]-c[1]],q=[c[0]-a[0],c[1]-a[1]],den=cross(d,s);
      if(Math.abs(den)>EPS){const t=cross(q,s)/den,u=cross(q,d)/den;if(t>=0&&t<=1&&u>=0&&u<=1)cuts.push(t);}
      else if(Math.abs(cross(q,d))<=EPS)for(const p of[c,e]){const t=((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/(length*length);if(t>0&&t<1)cuts.push(t);}
    }
    cuts.sort((x,y)=>x-y);
    for(let i=1;i<cuts.length;i++){
      const lo=cuts[i-1],hi=cuts[i];if(hi-lo<EPS)continue;
      const t=(lo+hi)/2,x=a[0]+t*d[0],z=a[1]+t*d[1],nx=-d[1]/length*1e-5,nz=d[0]/length*1e-5;
      if(contains(x+nx,z+nz)===contains(x-nx,z-nz))continue;
      output.push([[a[0]+lo*d[0],a[1]+lo*d[1]],[a[0]+hi*d[0],a[1]+hi*d[1]]]);
    }
  }
  return output;
}

export function buildHeightGrid({minX,maxX,minZ,maxZ,cellSize=.5,heightAt}={}){
  for(const[n,v]of Object.entries({minX,maxX,minZ,maxZ,cellSize}))finite(v,n);
  if(maxX<=minX||maxZ<=minZ||cellSize<=0||typeof heightAt!=='function')throw new RangeError('A height grid needs positive bounds, cell size and a sampler.');
  const columns=Math.ceil((maxX-minX)/cellSize)+1,rows=Math.ceil((maxZ-minZ)/cellSize)+1;
  const stepX=(maxX-minX)/(columns-1),stepZ=(maxZ-minZ)/(rows-1);
  const values=Array.from({length:rows*columns},(_,i)=>finite(heightAt(minX+i%columns*stepX,minZ+Math.floor(i/columns)*stepZ),'height'));
  return {originX:minX,originZ:minZ,stepX,stepZ,columns,rows,values};
}
function heightSampler(input){
  if(!input)return {sample:()=>({height:0,gradient:{x:0,z:0},normal:{x:0,y:1,z:0},slope:0}),stepX:1,stepZ:1,info:{columns:0,rows:0,minHeight:0,maxHeight:0}};
  const columns=input.columns??input.width,rows=input.rows??input.depth;
  const originX=input.originX??input.origin?.x??0,originZ=input.originZ??input.origin?.z??0;
  const stepX=input.stepX??input.cellSize,stepZ=input.stepZ??input.cellSize;
  const values=Array.isArray(input.values?.[0])?input.values.flat():Array.from(input.values||[]);
  if(!Number.isInteger(columns)||!Number.isInteger(rows)||columns<2||rows<2||values.length!==columns*rows)throw new RangeError('Height-grid dimensions and values disagree.');
  for(const v of[originX,originZ,stepX,stepZ])finite(v,'height-grid value');
  for(const v of values)finite(v,'height-grid value');
  if(stepX<=0||stepZ<=0)throw new RangeError('Height-grid spacing must be positive.');
  function sample(x,z){
    const rawX=(x-originX)/stepX,rawZ=(z-originZ)/stepZ,gx=clamp(rawX,0,columns-1),gz=clamp(rawZ,0,rows-1);
    const i=Math.min(columns-2,Math.floor(gx)),j=Math.min(rows-2,Math.floor(gz)),u=gx-i,v=gz-j;
    const a=values[j*columns+i],b=values[j*columns+i+1],c=values[(j+1)*columns+i],d=values[(j+1)*columns+i+1];
    const height=a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+d*u*v;
    const dx=rawX<0||rawX>columns-1?0:((b-a)*(1-v)+(d-c)*v)/stepX;
    const dz=rawZ<0||rawZ>rows-1?0:((c-a)*(1-u)+(d-b)*u)/stepZ;
    const length=Math.hypot(dx,1,dz);
    return {height,gradient:{x:dx,z:dz},normal:{x:-dx/length,y:1/length,z:-dz/length},slope:Math.hypot(dx,dz)};
  }
  return {sample,stepX,stepZ,info:{originX,originZ,stepX,stepZ,columns,rows,minHeight:values.reduce((a,b)=>Math.min(a,b),Infinity),maxHeight:values.reduce((a,b)=>Math.max(a,b),-Infinity)}};
}
function projectionMatrix(input=STANDARD_PROJECTION){
  const origin={u:input.origin?.u??768,v:input.origin?.v??512};
  const ppu=input.pixelsPerUnit??input.ppu??64,angle=(input.angleDegrees??45)*Math.PI/180;
  const basis=(v,fallback)=>v?Array.isArray(v)?v:[v.u,v.v]:fallback;
  const x=basis(input.basisX,[ppu,0]),z=basis(input.basisZ,[0,ppu*Math.sin(angle)]),h=basis(input.basisHeight,[0,-ppu*Math.cos(angle)]);
  for(const n of[origin.u,origin.v,...x,...z,...h])finite(n,'projection coefficient');
  const determinant=x[0]*z[1]-z[0]*x[1];if(Math.abs(determinant)<EPS)throw new RangeError('The ground projection is singular.');
  return {origin,x,z,h,determinant};
}

export function createRuinTerrain(config={}){
  const ground=[...regions(config.walkablePolygons,'ground'),...corridorRegions(config.corridors)];
  if(!ground.length)throw new RangeError('The terrain needs walkable polygons or corridors.');
  const blocked=regions(config.blockedPolygons,'blocked'),field=heightSampler(config.heightGrid),projection=projectionMatrix(config.projection);
  const footRadius=nonnegative(config.footRadius??.32,'foot radius'),defaultStep=nonnegative(config.maxStep??.35,'maximum step'),defaultSlope=nonnegative(config.maxSlope??.42,'maximum slope');
  const contains=(x,z)=>ground.some(r=>inPolygon(x,z,r.polygon)),boundary=unionBoundary(ground,contains);
  function canStand(x,z,radius,maxSlope=defaultSlope){
    if(![x,z,radius].every(Number.isFinite)||radius<0||!contains(x,z)||field.sample(x,z).slope>maxSlope+1e-7)return false;
    if(radius>0)for(const[a,b]of boundary)if(edgeDistance2(x,z,a,b)<(radius+1e-8)**2)return false;
    for(const{polygon:p}of blocked){
      if(inPolygon(x,z,p))return false;
      if(radius>0)for(let i=0;i<p.length;i++)if(edgeDistance2(x,z,p[i],p[(i+1)%p.length])<=radius*radius+EPS)return false;
    }
    return true;
  }
  function sample(x,z,{radius=0,maxSlope=defaultSlope}={}){
    finite(x,'x');finite(z,'z');nonnegative(radius,'foot radius');nonnegative(maxSlope,'maximum slope');
    return {x,z,...field.sample(x,z),walkable:canStand(x,z,radius,maxSlope),surfaceId:ground.find(r=>inPolygon(x,z,r.polygon))?.id??null};
  }
  function project(pointOrX,zArgument,heightArgument){
    const x=typeof pointOrX==='number'?pointOrX:pointOrX?.x,z=typeof pointOrX==='number'?zArgument:pointOrX?.z;
    const explicit=typeof pointOrX==='number'?heightArgument:pointOrX?.height;
    finite(x,'x');finite(z,'z');const height=explicit===undefined?field.sample(x,z).height:finite(explicit,'height');
    const p=projection;return {u:p.origin.u+p.x[0]*x+p.z[0]*z+p.h[0]*height,v:p.origin.v+p.x[1]*x+p.z[1]*z+p.h[1]*height,height};
  }
  function unprojectGround(uOrPoint,vArgument){
    const u=typeof uOrPoint==='number'?uOrPoint:uOrPoint?.u,v=typeof uOrPoint==='number'?vArgument:uOrPoint?.v;
    finite(u,'u');finite(v,'v');const p=projection,du=u-p.origin.u,dv=v-p.origin.v;
    let x=(du*p.z[1]-dv*p.z[0])/p.determinant,z=(dv*p.x[0]-du*p.x[1])/p.determinant,iterations=0,error=Infinity;
    for(;iterations<24;iterations++){
      const a=field.sample(x,z),q=project({x,z,height:a.height}),eu=q.u-u,ev=q.v-v;error=Math.hypot(eu,ev);if(error<1e-7)break;
      const ax=p.x[0]+p.h[0]*a.gradient.x,az=p.z[0]+p.h[0]*a.gradient.z,bx=p.x[1]+p.h[1]*a.gradient.x,bz=p.z[1]+p.h[1]*a.gradient.z,det=ax*bz-az*bx;
      if(Math.abs(det)<EPS)throw new RangeError('The elevated surface cannot be uniquely unprojected here.');
      x-=(eu*bz-ev*az)/det;z-=(ev*ax-eu*bx)/det;
    }
    const q=project({x,z});error=Math.hypot(q.u-u,q.v-v);
    return {...sample(x,z),iterations,error,converged:error<1e-5};
  }
  function solveMotion(start,delta,{radius=footRadius,maxStep=defaultStep,maxSlope=defaultSlope}={}){
    for(const[n,v]of Object.entries({x:start?.x,z:start?.z,dx:delta?.x,dz:delta?.z,radius,maxStep,maxSlope}))finite(v,n);
    for(const[n,v]of Object.entries({radius,maxStep,maxSlope}))nonnegative(v,n);
    let x=start.x,z=start.z,blockedMotion=false,slid=false,substeps=0;
    const result=invalidStart=>({...sample(x,z,{radius,maxSlope}),blocked:blockedMotion,slid,substeps,...(invalidStart?{invalidStart:true}:{})});
    if(!canStand(x,z,radius,maxSlope)){blockedMotion=true;return result(true);}
    const distance=Math.hypot(delta.x,delta.z);if(!distance)return result();
    const length=Math.min(.125,Math.max(.015,radius*.35),field.stepX*.2,field.stepZ*.2),count=Math.ceil(distance/length);
    if(!Number.isFinite(count))throw new RangeError('Motion exceeds the finite terrain.');
    const dx=delta.x/count,dz=delta.z/count;
    function acceptable(nx,nz){
      if(!canStand(nx,nz,radius,maxSlope))return false;
      const rise=Math.abs(field.sample(nx,nz).height-field.sample(x,z).height),run=Math.hypot(nx-x,nz-z);
      return rise<=maxStep+1e-8&&(!run||rise/run<=maxSlope+1e-6);
    }
    for(let i=0;i<count;i++){
      substeps++;if(acceptable(x+dx,z+dz)){x+=dx;z+=dz;continue;}
      blockedMotion=true;const oldX=x,oldZ=z;
      for(const axis of Math.abs(dx)>=Math.abs(dz)?['x','z']:['z','x']){
        const nx=x+(axis==='x'?dx:0),nz=z+(axis==='z'?dz:0);if(acceptable(nx,nz)){x=nx;z=nz;}
      }
      if(x!==oldX||z!==oldZ)slid=true;else break;
    }
    return result();
  }
  return Object.freeze({sample,project,unprojectGround,solveMotion,isWalkable:(x,z,radius=footRadius)=>canStand(x,z,radius),
    inspect:()=>({coordinateSpace:'world-XZ-height-H',projection:{origin:{...projection.origin},basisX:[...projection.x],basisZ:[...projection.z],basisHeight:[...projection.h]},footRadius,maxStep:defaultStep,maxSlope:defaultSlope,heightGrid:{...field.info},groundRegionCount:ground.length,blockedRegionCount:blocked.length,boundarySegmentCount:boundary.length})});
}
