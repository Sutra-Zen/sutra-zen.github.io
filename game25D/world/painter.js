// Viewport-only Canvas2D scenery for the independent painted world. Terrain is
// sampled in the same X/Z/Y space as collision and the approved 3D traveller.
// No full-world backing bitmap, game progress writes or image generation.
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const finite=(v,f=0)=>Number.isFinite(v)?v:f;
const intersect=(a,b)=>a.minX<=b.maxX&&a.maxX>=b.minX&&a.minY<=b.maxY&&a.maxY>=b.minY;
const boundsOf=points=>({minX:Math.min(...points.map(p=>p.x)),maxX:Math.max(...points.map(p=>p.x)),minY:Math.min(...points.map(p=>p.y)),maxY:Math.max(...points.map(p=>p.y))});
const extend=(b,n)=>({minX:b.minX-n,maxX:b.maxX+n,minY:b.minY-n,maxY:b.maxY+n});
const point=p=>Array.isArray(p)?{x:p[0],y:p[1]}:p;
const mix=(a,b,t)=>a+(b-a)*t;
function seeded(seed){let s=seed>>>0;return()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);}
function pathOf(points,close=true){const path=new Path2D();if(points.length){path.moveTo(points[0].x,points[0].y);for(let i=1;i<points.length;i++)path.lineTo(points[i].x,points[i].y);if(close)path.closePath();}return path;}
function inPolygon(x,y,points){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=point(points[i]),b=point(points[j]);if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside;}return inside;}

/** Kits accept {image,rects}, {asset,rects}, a loaded image, or an image-map key.
 * Rectangles stay native image pixels. Frames are inset before sampling, so a
 * neighbouring atlas cell never bleeds into grass, roofs or alpha foliage. */
export function createWorldPainter({background,foreground,terrain,modules=[],images={},textureKit=null,floraKit=null,
  canvasFactory=null,chunkSize=512,cacheBytes=24*1024*1024,drawLabels=false,pixelRatio=globalThis.devicePixelRatio||1,
}={}){
  if(!background?.getContext||!foreground?.getContext||!terrain)throw Error('World painter requires two viewport canvases and the shared terrain.');
  const geography=terrain.GEOGRAPHY||terrain.geography||{},ppu=geography.projection?.pixelsPerWorldUnit||64;
  const sin=Math.sin(geography.projection?.pitch??Math.PI/4),cos=Math.cos(geography.projection?.pitch??Math.PI/4);
  const origin=geography.projection?.origin||{x:5120,y:2036.4675298};
  const makeCanvas=(w,h)=>{
    // Safari can expose OffscreenCanvas without a usable 2D context. These
    // small, detached HTML canvases work with the same drawImage/pattern path
    // as the visible canvases and do not depend on OffscreenCanvas support.
    const canvas=canvasFactory?canvasFactory(w,h):(background.ownerDocument||document).createElement('canvas');
    canvas.width=Math.max(1,Math.ceil(w));canvas.height=Math.max(1,Math.ceil(h));
    if(!canvas.getContext('2d'))throw Error('無法建立地景畫布。');
    return canvas;
  };
  const back=background.getContext('2d',{alpha:false}),front=foreground.getContext('2d'),dpr=clamp(pixelRatio,1,2);
  if(!back||!front)throw Error('無法建立地圖畫布。');
  const imageFor=asset=>typeof asset==='string'?(images instanceof Map?images.get(asset):images[asset]):asset;
  const sourceToWorld=source=>{
    const p=point(source);return terrain.sourceToWorld?terrain.sourceToWorld(p):{x:(p.x-800)/10,z:(p.y-450)/10};
  };
  const worldToSource=world=>terrain.worldToSource?terrain.worldToSource(world):{x:world.x*10+800,y:world.z*10+450};
  const heightCache=new Map();
  const heightAt=(x,z,fallback=0)=>{
    const key=x.toFixed(6)+':'+z.toFixed(6);let value;
    if(heightCache.has(key))value=heightCache.get(key);else{try{const sample=terrain.heightAt?terrain.heightAt(x,z):terrain.sample(x,z)?.height;value=Number.isFinite(sample)?sample:Number.isFinite(sample?.height)?sample.height:null;}catch{value=null;}heightCache.set(key,value);if(heightCache.size>24000)heightCache.delete(heightCache.keys().next().value);}
    return value===null?fallback:value;
  };
  const project=(x,z,y=heightAt(x,z))=>{
    if(terrain.project){const p=terrain.project({x,z,y,height:y});return {x:p.x??p.u,y:p.y??p.v};}
    return {x:origin.x+x*ppu,y:origin.y+(z*sin-y*cos)*ppu};
  };
  function normalAt(x,z){
    try{const n=terrain.normalAt?.(x,z);if(n&&Number.isFinite(n.y))return n;}catch{}
    const step=.14,dx=(heightAt(x+step,z)-heightAt(x-step,z))/(2*step),dz=(heightAt(x,z+step)-heightAt(x,z-step))/(2*step),length=Math.hypot(dx,1,dz);return {x:-dx/length,y:1/length,z:-dz/length};
  }
  const textureCanvases=[],patterns=new Map(),kitFrames=new Map();
  function kitImage(kit){return imageFor(kit?.image||kit?.asset||kit);}
  function frameFor(kit,name,index){
    const entry=kit?.sources?.[name],image=entry?imageFor(entry.image||entry.asset):kitImage(kit);if(!image||!(image.naturalWidth||image.width)||image.complete===false)return null;const qw=(image.naturalWidth||image.width)/2,qh=(image.naturalHeight||image.height)/2;
    const supplied=entry?.rect||entry?.sourceRect||kit?.rects?.[name]||kit?.frames?.[name],r=supplied||[index%2*qw,Math.floor(index/2)*qh,qw,qh];
    const gutter=Math.min(kit?.gutter??8,r[2]*.025,r[3]*.025);return {image,rect:[r[0]+gutter,r[1]+gutter,r[2]-gutter*2,r[3]-gutter*2]};
  }
  function patternFor(context,name,world=false){
    const key=name+':'+world;if(patterns.has(key))return patterns.get(key);
    const names=['grass','path','sea','cliff'],frame=frameFor(textureKit,name,names.indexOf(name));if(!frame)return null;
    // Mirrored quarters match at every outer edge even if generated art was
    // not pixel-perfect seamless. No quad boundary is sampled in this tile.
    let tile=kitFrames.get(name);
    if(!tile){tile=makeCanvas(512,512);const c=tile.getContext('2d'),r=frame.rect;c.imageSmoothingEnabled=true;for(let y=0;y<2;y++)for(let x=0;x<2;x++){c.save();c.translate(x?512:0,y?512:0);c.scale(x?-1:1,y?-1:1);c.drawImage(frame.image,...r,0,0,256,256);c.restore();}
      if(name==='grass'){c.fillStyle='rgba(151,196,99,.62)';c.fillRect(0,0,512,512);}if(name==='path'){c.fillStyle='rgba(237,216,172,.30)';c.fillRect(0,0,512,512);}
      kitFrames.set(name,tile);textureCanvases.push(tile);}
    const pattern=context.createPattern(tile,'repeat'),scale=world?({grass:.55,path:.75}[name]||1)/ppu:({grass:.55,path:.75,sea:1.1,cliff:.82}[name]||1);
    pattern?.setTransform?.({a:scale,b:0,c:0,d:scale,e:0,f:0});patterns.set(key,pattern);return pattern;
  }
  function denseLoop(source,heightOverride){
    const output=[];for(let i=0;i<source.length;i++){
      const a=point(source[i]),b=point(source[(i+1)%source.length]),count=Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/6));
      for(let n=0;n<count;n++){const t=n/count,s={x:mix(a.x,b.x,t),y:mix(a.y,b.y,t)},w=sourceToWorld(s),h=heightOverride===undefined?heightAt(w.x,w.z):heightOverride;output.push({...project(w.x,w.z,h),world:w,height:h});}
    }return output;
  }
  const seaHeight=geography.seaHeight??-.28,visualCoastBottom=Math.min(seaHeight,-1.08);
  const regions=(geography.regions||[]).map(region=>{
    const source=region.outer||region.polygon||[],top=denseLoop(source),sea=denseLoop(source,visualCoastBottom),shape=pathOf(top);
    for(const hole of region.holes||[])shape.addPath(pathOf(denseLoop(hole)));
    return {...region,source,top,sea,shape,shore: pathOf(sea),bounds:extend(boundsOf([...top,...sea]),180)};
  });
  const lakeRecords=(geography.lakes||[]).map(lake=>{
    const source=lake.outer||Array.from({length:64},(_,n)=>[lake.cx+Math.cos(n*Math.PI/32)*lake.rx,lake.cy+Math.sin(n*Math.PI/32)*lake.ry]);
    const waterHeight=lake.waterHeight??-.12,water=denseLoop(source,waterHeight),edge=denseLoop(source,0),center=sourceToWorld({x:lake.cx,y:lake.cy});
    return {...lake,source,waterHeight,shape:pathOf(water),edge:pathOf(edge),center:project(center.x,center.z,waterHeight),bounds:extend(boundsOf(water),100)};
  });
  const regionShape=new Path2D();for(const r of regions)regionShape.addPath(r.shape);
  const meshCells=[],meshBuckets=new Map(),bucketSize=256,worldStep=1.35;
  function addBucket(item){
    const b=item.bounds;for(let y=Math.floor(b.minY/bucketSize);y<=Math.floor(b.maxY/bucketSize);y++)for(let x=Math.floor(b.minX/bucketSize);x<=Math.floor(b.maxX/bucketSize);x++){const key=x+':'+y;if(!meshBuckets.has(key))meshBuckets.set(key,[]);meshBuckets.get(key).push(item);}
  }
  for(const region of regions){
    const sources=region.source.map(point),minX=Math.min(...sources.map(p=>p.x)),maxX=Math.max(...sources.map(p=>p.x)),minY=Math.min(...sources.map(p=>p.y)),maxY=Math.max(...sources.map(p=>p.y));
    const lo=sourceToWorld({x:minX,y:minY}),hi=sourceToWorld({x:maxX,y:maxY});
    for(let z=Math.floor(lo.z/worldStep)*worldStep;z<hi.z;z+=worldStep)for(let x=Math.floor(lo.x/worldStep)*worldStep;x<hi.x;x+=worldStep){
      const center=worldToSource({x:x+worldStep/2,z:z+worldStep/2});if(!inPolygon(center.x,center.y,region.source))continue;if((region.holes||[]).some(hole=>inPolygon(center.x,center.y,hole)))continue;
      const coordinates=[[x,z],[x+worldStep,z],[x+worldStep,z+worldStep],[x,z+worldStep]],heights=coordinates.map(([u,v])=>heightAt(u,v,null));
      // Border cells retain the correctly clipped coast fill. Interior mesh
      // triangles need only their tiny local clip, never a mainland-sized mask.
      if(heights.some(h=>h===null))continue;
      const p=coordinates.map(([u,v],index)=>project(u,v,heights[index])),normal=normalAt(x+worldStep/2,z+worldStep/2);
      const cell={x,z,size:worldStep,p,normal,bounds:extend(boundsOf(p),3),region};meshCells.push(cell);addBucket(cell);
    }
  }
  function visibleCells(rect){
    const found=new Set();for(let y=Math.floor(rect.minY/bucketSize);y<=Math.floor(rect.maxY/bucketSize);y++)for(let x=Math.floor(rect.minX/bucketSize);x<=Math.floor(rect.maxX/bucketSize);x++)for(const cell of meshBuckets.get(x+':'+y)||[])if(intersect(cell.bounds,rect))found.add(cell);
    return [...found].sort((a,b)=>a.z-b.z);
  }
  function triangleTexture(context,points,source,pattern){
    const [s0,s1,s2]=source,[p0,p1,p2]=points,det=(s1.x-s0.x)*(s2.z-s0.z)-(s2.x-s0.x)*(s1.z-s0.z);if(Math.abs(det)<1e-8)return;
    const a=((p1.x-p0.x)*(s2.z-s0.z)-(p2.x-p0.x)*(s1.z-s0.z))/det,b=((p1.y-p0.y)*(s2.z-s0.z)-(p2.y-p0.y)*(s1.z-s0.z))/det;
    const c=((s1.x-s0.x)*(p2.x-p0.x)-(s2.x-s0.x)*(p1.x-p0.x))/det,d=((s1.x-s0.x)*(p2.y-p0.y)-(s2.x-s0.x)*(p1.y-p0.y))/det;
    const xs=source.map(p=>p.x),zs=source.map(p=>p.z);context.save();context.clip(pathOf(points));context.transform(a,b,c,d,p0.x-a*s0.x-c*s0.z,p0.y-b*s0.x-d*s0.z);context.fillStyle=pattern;context.fillRect(Math.min(...xs)-.02,Math.min(...zs)-.02,Math.max(...xs)-Math.min(...xs)+.04,Math.max(...zs)-Math.min(...zs)+.04);context.restore();
  }
  function quadTexture(context,points,source,pattern){
    const error=Math.hypot(points[0].x+points[2].x-points[1].x-points[3].x,points[0].y+points[2].y-points[1].y-points[3].y);
    if(error>1.5){triangleTexture(context,[points[0],points[1],points[2]],[source[0],source[1],source[2]],pattern);triangleTexture(context,[points[0],points[2],points[3]],[source[0],source[2],source[3]],pattern);return;}
    const [s0,s1,,s3]=source,[p0,p1,,p3]=points,det=(s1.x-s0.x)*(s3.z-s0.z)-(s3.x-s0.x)*(s1.z-s0.z);if(Math.abs(det)<1e-8)return;
    const a=((p1.x-p0.x)*(s3.z-s0.z)-(p3.x-p0.x)*(s1.z-s0.z))/det,b=((p1.y-p0.y)*(s3.z-s0.z)-(p3.y-p0.y)*(s1.z-s0.z))/det,c=((s1.x-s0.x)*(p3.x-p0.x)-(s3.x-s0.x)*(p1.x-p0.x))/det,d=((s1.x-s0.x)*(p3.y-p0.y)-(s3.x-s0.x)*(p1.y-p0.y))/det;
    const xs=source.map(p=>p.x),zs=source.map(p=>p.z);context.save();context.clip(pathOf(points));context.transform(a,b,c,d,p0.x-a*s0.x-c*s0.z,p0.y-b*s0.x-d*s0.z);context.fillStyle=pattern;context.fillRect(Math.min(...xs)-.05,Math.min(...zs)-.05,Math.max(...xs)-Math.min(...xs)+.10,Math.max(...zs)-Math.min(...zs)+.10);context.restore();
  }
  function drawGrassMesh(context,rect,region){
    const texture=patternFor(context,'grass',true);if(!texture)return;
    for(const cell of visibleCells(rect).filter(cell=>!region||cell.region===region)){
      const {x,z,size:s,p,normal:n}=cell;
      quadTexture(context,p,[{x,z},{x:x+s,z},{x:x+s,z:z+s},{x,z:z+s}],texture);
      const light=n.x*-.42+n.y*.85+n.z*.32,delta=light-.85;
      if(Math.abs(delta)>.008){context.fillStyle=delta>0?'rgba(255,243,169,'+Math.min(.30,delta*.8)+')':'rgba(25,72,38,'+Math.min(.35,-delta*.9)+')';context.fill(pathOf(p));}
    }
  }
  const paths=(terrain.paths||geography.paths||[]).map(path=>{
    const points=(path.points||path.sourcePoints?.map(sourceToWorld)||[]).map(p=>Array.isArray(p)?{x:p[0],z:p[1]}:p);
    return {...path,points};
  });
  function roundedPath(points,width){
    if(points.length<2)return points;
    const output=[{...points[0]}];
    const lineTo=end=>{const a=output[output.length-1],length=Math.hypot(end.x-a.x,end.z-a.z),count=Math.max(1,Math.ceil(length/.55));for(let n=1;n<=count;n++)output.push({x:mix(a.x,end.x,n/count),z:mix(a.z,end.z,n/count)});};
    for(let i=1;i<points.length-1;i++){
      const previous=points[i-1],p=points[i],next=points[i+1],inLength=Math.hypot(p.x-previous.x,p.z-previous.z),outLength=Math.hypot(next.x-p.x,next.z-p.z);if(inLength<1e-6||outLength<1e-6)continue;
      const ux=(p.x-previous.x)/inLength,uz=(p.z-previous.z)/inLength,vx=(next.x-p.x)/outLength,vz=(next.z-p.z)/outLength;
      if(ux*vx+uz*vz>.985){lineTo(p);continue;}
      const radius=Math.min(width*.8,inLength*.32,outLength*.32),a={x:p.x-ux*radius,z:p.z-uz*radius},b={x:p.x+vx*radius,z:p.z+vz*radius};lineTo(a);
      for(let n=1;n<=8;n++){const t=n/8,s=1-t;output.push({x:s*s*a.x+2*s*t*p.x+t*t*b.x,z:s*s*a.z+2*s*t*p.z+t*t*b.z});}
    }lineTo(points[points.length-1]);return output;
  }
  function groundPatch(center,radius,seed=0){
    const floor=heightAt(center.x,center.z,null);if(floor===null)return null;
    const ring=scale=>Array.from({length:36},(_,n)=>{const a=n/36*Math.PI*2,r=radius*scale*(1+.055*Math.sin(a*3+seed)+.035*Math.cos(a*5-seed)),x=center.x+Math.cos(a)*r,z=center.z+Math.sin(a)*r;return project(x,z,heightAt(x,z,floor)+.024);});
    const core=ring(1),middle=ring(1.10),edge=ring(1.21),source=[{x:center.x-radius*1.14,z:center.z-radius*1.14},{x:center.x+radius*1.14,z:center.z-radius*1.14},{x:center.x+radius*1.14,z:center.z+radius*1.14},{x:center.x-radius*1.14,z:center.z+radius*1.14}],corners=source.map(p=>project(p.x,p.z,heightAt(p.x,p.z,floor)+.024));
    return {core:pathOf(core),middle:pathOf(middle),edge:pathOf(edge),corePoints:core,middlePoints:middle,edgePoints:edge,source,corners,bounds:boundsOf(edge)};
  }
  for(const path of paths){
    path.cells=[];if(path.kind==='unlockable-bridge'||path.kind==='bridge')continue;
    const points=roundedPath(path.points,path.width||1.35);if(points.length<2)continue;
    const half=(path.width||1.35)/2,offsets=points.map((p,i)=>{const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],length=Math.hypot(b.x-a.x,b.z-a.z)||1;return {x:-(b.z-a.z)/length,z:(b.x-a.x)/length};});
    path.caps=[groundPatch(points[0],half),groundPatch(points[points.length-1],half)].filter(Boolean);
    for(let i=1;i<points.length;i++){
        const p=points[i-1],q=points[i],a=offsets[i-1],b=offsets[i];
        const middle={x:(p.x+q.x)/2,z:(p.z+q.z)/2},floor=heightAt(middle.x,middle.z,null);if(floor===null)continue;
        if(terrain.sample?.(middle.x,middle.z)?.kind==='bridge')continue;
        const outline=radius=>[{x:p.x+a.x*radius,z:p.z+a.z*radius},{x:q.x+b.x*radius,z:q.z+b.z*radius},{x:q.x-b.x*radius,z:q.z-b.z*radius},{x:p.x-a.x*radius,z:p.z-a.z*radius}];
        const source=outline(half),corners=source.map(({x,z})=>project(x,z,heightAt(x,z,floor)+.022)),rim=outline(half+.13).map(({x,z})=>project(x,z,heightAt(x,z,floor)+.021)),edge=outline(half+.26).map(({x,z})=>project(x,z,heightAt(x,z,floor)+.020));
        const normal=normalAt(middle.x,middle.z),shade=clamp((.85-(normal.x*-.42+normal.y*.85+normal.z*.32))*.65,0,.3);
        path.cells.push({corners,rimCorners:rim,edgeCorners:edge,source,shape:pathOf(corners),rim:pathOf(rim),edge:pathOf(edge),bounds:boundsOf(edge),shade});
    }
  }
  function drawPatch(context,patch,rect){
    if(!patch||rect&&!intersect(patch.bounds,rect))return;
    context.fillStyle='rgba(180,174,112,.25)';context.fill(patch.edge);context.fillStyle='rgba(207,188,137,.54)';context.fill(patch.middle);context.fillStyle='#e7d4aa';context.fill(patch.core);
    const texture=patternFor(context,'path',true);if(texture){context.save();context.clip(patch.core);quadTexture(context,patch.corners,patch.source,texture);context.restore();}
  }
  const clearings=modules.filter(module=>module.clearing!==false&&(['ruin','court','pavilion'].includes(module.kind)||module.id==='mindfulness_pavilion')).map(module=>{
    const foot=module.foot||sourceToWorld(module),radius=module.clearing?.radius||clamp((module.width||380)*.38/ppu,1.8,4.1);return groundPatch(foot,radius,(module.id.length%9)*.4);
  }).filter(Boolean);
  function drawPath(context,path,rect){
    const texture=patternFor(context,'path',true);
    for(const patch of path.caps||[])drawPatch(context,patch,rect);
    for(const cell of path.cells||[]){
      if(rect&&!intersect(cell.bounds,rect))continue;context.fillStyle='rgba(178,174,111,.24)';context.fill(cell.edge);context.fillStyle='rgba(203,186,128,.50)';context.fill(cell.rim);context.fillStyle='#e6d1a2';context.fill(cell.shape);
      if(texture)quadTexture(context,cell.corners,cell.source,texture);
      if(cell.shade){context.fillStyle='rgba(73,73,31,'+cell.shade+')';context.fill(cell.shape);}
    }
  }
  const random=seeded(419026),decorations=[];
  function addDecoration(kind,x,z,width,seed){
    const height=heightAt(x,z,null);if(height===null)return;
    const at=project(x,z,height),h=width*(kind==='rockFlowers'?.63:1.18);
    decorations.push({id:'flora-'+seed,kind,foot:{x,z,y:height},x:at.x-width/2,y:at.y-h*.94,width,height:h,anchor:{x:.5,y:.94},bounds:{minX:at.x-width*.55,maxX:at.x+width*.55,minY:at.y-h,maxY:at.y+8},seed});
  }
  function pathDistance(x,z){
    let minimum=Infinity;for(const path of paths)for(let i=1;i<path.points.length;i++){
      const a=path.points[i-1],b=path.points[i],dx=b.x-a.x,dz=b.z-a.z,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1));minimum=Math.min(minimum,Math.hypot(x-a.x-t*dx,z-a.z-t*dz)-(path.width||1.3)/2);
    }return minimum;
  }
  const landmarks=geography.landmarks||[];
  for(let i=0;i<1250;i++){
    const source={x:285+random()*1300,y:330+random()*380},w=sourceToWorld(source);
    if(heightAt(w.x,w.z,null)===null||pathDistance(w.x,w.z)<1.4)continue;
    if(landmarks.some(mark=>Math.hypot(source.x-mark.x,source.y-mark.y)<(mark.id==='truth_wheel_ruin'?65:43)))continue;
    if(random()>.55&&source.y>470)continue;
    const kind=source.x>1400&&source.y<445?'bamboo':random()<.24?'pinkTree':'tree';addDecoration(kind,w.x,w.z,64+random()*80,i);
  }
  for(const region of regions.filter(region=>region.kind==='island')){
    const center=region.source.map(point).reduce((a,p)=>({x:a.x+p.x/region.source.length,y:a.y+p.y/region.source.length}),{x:0,y:0});
    for(let n=0;n<8;n++){const angle=n*Math.PI/4,s={x:center.x+Math.cos(angle)*(35+random()*12),y:center.y+Math.sin(angle)*(20+random()*6)},w=sourceToWorld(s);if(pathDistance(w.x,w.z)>1.3)addDecoration(n%4===1?'pinkTree':'tree',w.x,w.z,62+random()*42,1500+decorations.length);}
  }
  for(const lake of lakeRecords)for(let n=0;n<18;n++){
    const angle=n/18*Math.PI*2,s={x:lake.cx+Math.cos(angle)*(lake.rx+8),y:lake.cy+Math.sin(angle)*(lake.ry+8)},w=sourceToWorld(s);if(pathDistance(w.x,w.z)>.6)addDecoration('rockFlowers',w.x,w.z,48+random()*40,2000+decorations.length);
  }
  const wheel=landmarks.find(mark=>mark.id==='truth_wheel_ruin');
  if(wheel){const center=sourceToWorld(wheel),spots=[[-4,-2],[-4.2,1.5],[-3.8,-4.4],[4.5,-2.2],[5.5,.8],[7,-3.6],[-6.8,4],[6.4,4.6],[-2.7,.2],[2.9,.5],[-3.4,3.8],[4,-4.7]];
    spots.forEach(([dx,dz],index)=>{const x=center.x+dx,z=center.z+dz;if(pathDistance(x,z)<1.05||heightAt(x,z,null)===null)return;const flowers=index>=8;addDecoration(flowers?'rockFlowers':index%3===1?'pinkTree':'tree',x,z,flowers?88:176+(index%3)*18,4000+index);});
  }
  const cache=new Map(),bakeTimings=[];let usedBytes=0,hits=0,misses=0,evictions=0,draws=0,lastGateKey='',disposed=false,lastView=null,lastCounts={},coarse=null,coarseBakeMs=0;
  function clearCache(){for(const entry of cache.values()){entry.canvas.width=1;entry.canvas.height=1;}cache.clear();usedBytes=0;if(coarse){coarse.canvas.width=1;coarse.canvas.height=1;coarse=null;}}
  function evictFor(bytes){while(usedBytes+bytes>cacheBytes&&cache.size){const oldest=cache.keys().next().value,value=cache.get(oldest);usedBytes-=value.bytes;value.canvas.width=1;value.canvas.height=1;cache.delete(oldest);evictions++;}}
  function drawCoast(context,region,rect,overview=false){
    context.save();context.lineJoin='round';context.strokeStyle='rgba(37,156,194,.54)';context.lineWidth=130;context.stroke(region.shore);context.strokeStyle='rgba(91,214,208,.66)';context.lineWidth=68;context.stroke(region.shore);context.strokeStyle='rgba(186,241,218,.66)';context.lineWidth=18;context.stroke(region.shore);
    // A blur of the whole mainland makes some Canvas engines allocate an
    // 8500px intermediate for every viewport tile. Narrow coast strokes stay
    // local to the tile clip and retain the shelf shadow without that bitmap.
    context.strokeStyle='rgba(19,67,77,.22)';context.lineWidth=14;context.stroke(region.shore);context.restore();
    const cliff=patternFor(context,'cliff');
    if(overview){context.fillStyle=cliff||'#c7aa71';context.fill(region.shore);context.fillStyle='rgba(67,85,66,.15)';context.fill(region.shore);}
    else for(let n=0;n<region.top.length;n++){
      const next=(n+1)%region.top.length,p=region.top[n],q=region.top[next],a=region.sea[n],b=region.sea[next];if(!a||!b)continue;
      if(rect&&!intersect(boundsOf([p,q,b,a]),rect))continue;const face=pathOf([p,q,b,a]);context.fillStyle=cliff||'#c7aa71';context.fill(face);
      const gradient=context.createLinearGradient(p.x,p.y,a.x,a.y);gradient.addColorStop(0,'rgba(255,230,156,.12)');gradient.addColorStop(.75,'rgba(88,91,57,.13)');gradient.addColorStop(1,'rgba(49,82,70,.50)');context.fillStyle=gradient;context.fill(face);
    }
    context.strokeStyle='rgba(228,249,219,.72)';context.lineWidth=2.2;context.stroke(region.shore);
    context.fillStyle=patternFor(context,'grass')||'#85b94b';context.fill(region.shape,'evenodd');
    context.strokeStyle='rgba(223,223,142,.80)';context.lineWidth=5;context.stroke(pathOf(region.top));
  }
  function drawLake(context,lake){
    context.strokeStyle='#d9cc91';context.lineWidth=15;context.stroke(lake.edge);context.strokeStyle='rgba(98,135,80,.55)';context.lineWidth=24;context.stroke(lake.edge);
    context.save();context.clip(lake.shape);const radius=Math.max(lake.rx||60,lake.ry||30)/10*ppu;
    const gradient=context.createRadialGradient(lake.center.x,lake.center.y,5,lake.center.x,lake.center.y,radius);gradient.addColorStop(0,'#178fa4');gradient.addColorStop(.6,'#35b7ba');gradient.addColorStop(1,'#a0e2c0');context.fillStyle=gradient;context.fill(lake.shape);
    context.globalAlpha=.22;context.fillStyle=patternFor(context,'sea')||'#49bcc2';context.fill(lake.shape);context.globalAlpha=1;
    const count=lake.id==='confidence_lagoon'?26:13;
    for(let n=0;n<count;n++){
      const angle=n*2.399963,r=.55+.22*Math.sin(n*4.2),source={x:lake.cx+Math.cos(angle)*(lake.rx||50)*r,y:lake.cy+Math.sin(angle)*(lake.ry||28)*r},w=sourceToWorld(source),p=project(w.x,w.z,lake.waterHeight+.015),size=12+(n%5)*3;
      context.fillStyle='rgba(12,115,97,.22)';context.beginPath();context.ellipse(p.x+3,p.y+5,size,size*.45,0,0,Math.PI*2);context.fill();
      const leaf=context.createLinearGradient(p.x-size,p.y-size*.5,p.x+size,p.y+size*.5);leaf.addColorStop(0,'#a5d65f');leaf.addColorStop(1,'#3d9b72');context.fillStyle=leaf;context.beginPath();context.ellipse(p.x,p.y,size,size*.48,-.12,0,Math.PI*2);context.fill();context.strokeStyle='rgba(213,235,147,.58)';context.lineWidth=1;context.beginPath();context.moveTo(p.x,p.y);context.lineTo(p.x+size*.8,p.y-size*.12);context.stroke();
      if(n%4===0){context.fillStyle='#f3a9bc';for(let petal=0;petal<5;petal++){const a=petal/5*Math.PI*2;context.beginPath();context.ellipse(p.x+Math.cos(a)*5,p.y-5+Math.sin(a)*2,4,7,a*.4,0,Math.PI*2);context.fill();}context.fillStyle='#f6dfa0';context.beginPath();context.ellipse(p.x,p.y-5,3,2,0,0,Math.PI*2);context.fill();}
    }context.restore();
  }
  function drawBridge(context,bridge){
    const heading=bridge.heading||0,half=(bridge.walkWidth||bridge.width||2.06)/2,length=bridge.deckLength||6.4,cx=bridge.x,cz=bridge.z,dx=Math.cos(heading),dz=-Math.sin(heading),nx=Math.sin(heading),nz=Math.cos(heading);
    const deckHeight=heightAt(cx,cz,.04),steps=Math.max(5,Math.ceil(length/.35));
    for(let i=0;i<steps;i++){
      const a=-length/2+i/steps*length,b=-length/2+(i+1)/steps*length,quad=[[a,-half],[b,-half],[b,half],[a,half]].map(([along,side])=>{const x=cx+dx*along+nx*side,z=cz+dz*along+nz*side;return project(x,z,heightAt(x,z,deckHeight)+.018);});
      context.save();context.shadowColor='rgba(18,56,66,.35)';context.shadowBlur=5;context.shadowOffsetY=12;context.fillStyle=i%3?'#c49a58':'#dbb66e';context.fill(pathOf(quad));context.restore();context.strokeStyle='#806b40';context.lineWidth=1.5;context.stroke(pathOf(quad));
    }
    for(const side of[-1,1]){
      const posts=[];for(let i=0;i<=4;i++){const along=-length/2+i/4*length,x=cx+dx*along+nx*half*side,z=cz+dz*along+nz*half*side,h=heightAt(x,z,deckHeight),a=project(x,z,h+.018),b=project(x,z,h+.64);context.strokeStyle='#8f6e3c';context.lineWidth=6;context.beginPath();context.moveTo(a.x,a.y);context.lineTo(b.x,b.y);context.stroke();context.strokeStyle='#e3bf79';context.lineWidth=2;context.stroke();posts.push(b);}
      context.strokeStyle='#a27e46';context.lineWidth=4;context.stroke(pathOf(posts,false));
    }
  }
  function drawOcean(context,rect,lod){
    const ocean=context.createLinearGradient(0,0,0,4073);ocean.addColorStop(0,'#1888b6');ocean.addColorStop(.55,'#087ab0');ocean.addColorStop(1,'#0768a2');context.fillStyle=ocean;context.fillRect(rect.minX,rect.minY,rect.maxX-rect.minX,rect.maxY-rect.minY);
    context.globalAlpha=.055+.145*clamp((lod-.125)/.875);context.fillStyle=patternFor(context,'sea')||'#168fc2';context.fillRect(rect.minX,rect.minY,rect.maxX-rect.minX,rect.maxY-rect.minY);context.globalAlpha=1;
  }
  function drawOpenBridges(context){
    for(const bridge of geography.bridges||[])drawBridge(context,bridge);
    for(const path of paths.filter(p=>p.kind==='unlockable-bridge'&&terrain.isGateOpen?.(p.gateId||p.id)))for(let i=1;i<path.points.length;i++){const a=path.points[i-1],b=path.points[i];drawBridge(context,{x:(a.x+b.x)/2,z:(a.z+b.z)/2,heading:Math.atan2(-(b.z-a.z),b.x-a.x),deckLength:Math.hypot(b.x-a.x,b.z-a.z),walkWidth:path.width||2.2});}
  }
  function overviewPath(context,path){
    const edge=new Path2D(),rim=new Path2D(),body=new Path2D();
    const contour=(target,points)=>{target.moveTo(points[0].x,points[0].y);for(let i=1;i<points.length;i++)target.lineTo(points[i].x,points[i].y);target.closePath();};
    for(const cell of path.cells||[]){contour(edge,cell.edgeCorners);contour(rim,cell.rimCorners);contour(body,cell.corners);}
    // Road strips run counter-clockwise; match cap winding so overlapping
    // contours form a union rather than cancelling into an end-cap hole.
    for(const patch of path.caps||[]){contour(edge,patch.edgePoints.slice().reverse());contour(rim,patch.middlePoints.slice().reverse());contour(body,patch.corePoints.slice().reverse());}
    context.fillStyle='rgba(178,174,111,.24)';context.fill(edge);context.fillStyle='rgba(203,186,128,.50)';context.fill(rim);context.fillStyle='#e6d1a2';context.fill(body);
    context.globalAlpha=.55;context.fillStyle=patternFor(context,'path')||'#e6d1a2';context.fill(body);context.globalAlpha=1;
  }
  function overviewSurface(){
    if(coarse){hits++;return coarse;}
    const started=globalThis.performance?.now?.()||Date.now(),scale=.2,width=2048,height=815,bytes=width*height*4;evictFor(bytes);
    const canvas=makeCanvas(width,height),context=canvas.getContext('2d'),rect={minX:0,minY:0,maxX:width/scale,maxY:height/scale};context.scale(scale,scale);drawOcean(context,rect,.125);
    for(const region of regions)drawCoast(context,region,rect,true);
    // The coast outlines and road ribbons already contain their true sampled
    // height. Sub-pixel grass triangles provide no detail at this zoom.
    for(const patch of clearings)drawPatch(context,patch,rect);
    for(const path of paths)overviewPath(context,path);
    for(const lake of lakeRecords)drawLake(context,lake);drawOpenBridges(context);
    coarse={canvas,bytes,logicalWidth:width/scale,logicalHeight:height/scale};coarseBakeMs=(globalThis.performance?.now?.()||Date.now())-started;misses++;return coarse;
  }
  function bake(rect,lod){
    const stamp=()=>globalThis.performance?.now?.()||Date.now(),timing={};let at=stamp();
    const pad=36,canvas=makeCanvas((chunkSize+pad*2)*lod,(chunkSize+pad*2)*lod),context=canvas.getContext('2d');context.scale(lod,lod);context.translate(-rect.minX+pad,-rect.minY+pad);
    const area=extend(rect,pad);drawOcean(context,area,lod);
    timing.sea=stamp()-at;at=stamp();
    const visibleRegions=regions.filter(region=>intersect(region.bounds,area));for(const region of visibleRegions)drawCoast(context,region,area);
    timing.coast=stamp()-at;at=stamp();
    drawGrassMesh(context,area);
    timing.grass=stamp()-at;at=stamp();
    for(const patch of clearings)drawPatch(context,patch,area);
    for(const path of paths)drawPath(context,path,area);
    timing.path=stamp()-at;at=stamp();
    for(const lake of lakeRecords)if(intersect(lake.bounds,area))drawLake(context,lake);
    timing.lake=stamp()-at;at=stamp();
    drawOpenBridges(context);
    timing.bridge=stamp()-at;bakeTimings.push(timing);if(bakeTimings.length>32)bakeTimings.shift();
    return {canvas,pad,rect,lod,bytes:canvas.width*canvas.height*4};
  }
  function tile(x,y,lod){
    const key=x+':'+y+':'+lod;let entry=cache.get(key);if(entry){hits++;cache.delete(key);cache.set(key,entry);return entry;}
    misses++;entry=bake({minX:x*chunkSize,minY:y*chunkSize,maxX:(x+1)*chunkSize,maxY:(y+1)*chunkSize},lod);cache.set(key,entry);usedBytes+=entry.bytes;
    while(usedBytes+(coarse?.bytes||0)>cacheBytes&&cache.size>1){const oldest=cache.keys().next().value,value=cache.get(oldest);usedBytes-=value.bytes;value.canvas.width=1;value.canvas.height=1;cache.delete(oldest);evictions++;}return entry;
  }
  function moduleRecord(module){
    const foot={...(module.foot||{...sourceToWorld({x:module.x,y:module.y}),y:undefined})};if(!Number.isFinite(foot.y))foot.y=heightAt(foot.x,foot.z);
    const at=project(foot.x,foot.z,foot.y),width=module.width||160,height=module.height||width,anchor=module.anchor||{x:.5,y:.94};
    return {...module,foot,x:at.x-width*anchor.x,y:at.y-height*anchor.y,width,height,anchor,bounds:{minX:at.x-width*anchor.x-30,maxX:at.x+width*(1-anchor.x)+30,minY:at.y-height*anchor.y-10,maxY:at.y+height*(1-anchor.y)+25}};
  }
  function drawSprite(context,sprite,progress){
    const frame=sprite.flora?frameFor(floraKit,sprite.kind,['tree','pinkTree','bamboo','rockFlowers'].indexOf(sprite.kind)):null;
    const image=frame?.image||(sprite.flora?kitImage(floraKit):imageFor(sprite.asset));if(!image||!(image.naturalWidth||image.width)||image.complete===false)return false;
    const rect=frame?.rect||sprite.sourceRect||[0,0,image.naturalWidth||image.width,image.naturalHeight||image.height];
    const at=project(sprite.foot.x,sprite.foot.z,sprite.foot.y),access=progress?.accessFor?.(sprite.id),fog=Boolean(access?.fogged);
    context.save();context.globalAlpha=sprite.opacity??1;
    context.fillStyle='rgba(45,73,38,'+(sprite.shadowOpacity??(sprite.flora?.18:.21))+')';context.beginPath();context.ellipse(at.x+sprite.width*.05,at.y+2,sprite.width*(sprite.flora?.24:.29),sprite.width*.075,0,0,Math.PI*2);context.fill();
    if(fog)context.globalAlpha*=.67;
    context.drawImage(image,...rect,sprite.x,sprite.y,sprite.width,sprite.height);context.restore();
    if(drawLabels&&sprite.label&&!sprite.flora){context.font='600 20px system-ui,sans-serif';context.textAlign='center';const text=sprite.label,w=context.measureText(text).width+28;context.fillStyle='rgba(19,54,57,.86)';context.beginPath();context.roundRect?.(at.x-w/2,at.y+12,w,34,8);context.fill();context.fillStyle='#fff3ce';context.fillText(text,at.x,at.y+36);}
    return true;
  }
  let fogScratch=null;
  function drawFog(context,sprite,rect){
    const at=project(sprite.foot.x,sprite.foot.z,sprite.foot.y),radius=clamp(sprite.width*.78,210,390),box={minX:at.x-radius,minY:at.y-radius*1.1,maxX:at.x+radius,maxY:at.y+radius*.40};
    if(!intersect(box,rect))return false;
    if(!fogScratch)fogScratch=makeCanvas(512,384);
    const c=fogScratch.getContext('2d'),w=box.maxX-box.minX,h=box.maxY-box.minY;
    c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,512,384);c.setTransform(512/w,0,0,384/h,-box.minX*512/w,-box.minY*384/h);
    // Five soft local cloud puffs, never a world-size blur/mask allocation.
    for(const puff of[{x:0,y:-.28,r:.96,a:.58},{x:-.44,y:-.32,r:.62,a:.40},{x:.42,y:-.35,r:.64,a:.40},{x:-.18,y:-.64,r:.56,a:.32},{x:.22,y:.03,r:.54,a:.38}]){
      const x=at.x+puff.x*radius,y=at.y+puff.y*radius,r=radius*puff.r,gradient=c.createRadialGradient(x,y,0,x,y,r);gradient.addColorStop(0,'rgba(247,253,250,'+puff.a+')');gradient.addColorStop(.55,'rgba(238,248,243,'+(puff.a*.7)+')');gradient.addColorStop(1,'rgba(229,246,238,0)');c.fillStyle=gradient;c.fillRect(x-r,y-r,r*2,r*2);
    }
    c.globalCompositeOperation='destination-out';c.fillStyle='#000';
    for(const path of paths.filter(path=>path.transit&&path.kind!=='unlockable-bridge'))for(const cell of path.cells||[])if(intersect(cell.bounds,box))c.fill(cell.shape);
    c.globalCompositeOperation='source-over';context.drawImage(fogScratch,box.minX,box.minY,w,h);return true;
  }
  function draw({view,position={x:0,y:0,z:0},progress=null,now=0}={}){
    if(disposed||!view||view.scale<=0)return;const {width,height,scale}=view;
    for(const canvas of[background,foreground]){
      const w=Math.round(width*dpr),h=Math.round(height*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}if(canvas.style){canvas.style.width=width+'px';canvas.style.height=height+'px';canvas.style.pointerEvents='none';}
    }
    back.setTransform(dpr,0,0,dpr,0,0);front.setTransform(dpr,0,0,dpr,0,0);back.clearRect(0,0,width,height);front.clearRect(0,0,width,height);
    const gateKey=paths.filter(path=>path.kind==='unlockable-bridge').map(path=>path.id+':'+Boolean(terrain.isGateOpen?.(path.gateId||path.id))).join('|');if(gateKey!==lastGateKey){clearCache();heightCache.clear();lastGateKey=gateKey;}
    const rect={minX:-view.x/scale,minY:-view.y/scale,maxX:(width-view.x)/scale,maxY:(height-view.y)/scale},target=Math.min(1,scale*dpr),lod=[.125,.25,.5,1].find(value=>value>=target)||1;
    back.save();front.save();for(const context of[back,front]){context.translate(view.x,view.y);context.scale(scale,scale);context.imageSmoothingEnabled=true;context.imageSmoothingQuality='high';}
    let tileCount=0;
    if(scale<.20){const surface=overviewSurface();drawOcean(back,rect,.125);back.drawImage(surface.canvas,0,0,surface.logicalWidth,surface.logicalHeight);tileCount=1;}
    else for(let y=Math.floor(rect.minY/chunkSize);y<=Math.floor(rect.maxY/chunkSize);y++)for(let x=Math.floor(rect.minX/chunkSize);x<=Math.floor(rect.maxX/chunkSize);x++){
      const entry=tile(x,y,lod);back.drawImage(entry.canvas,entry.rect.minX-entry.pad,entry.rect.minY-entry.pad,chunkSize+entry.pad*2,chunkSize+entry.pad*2);tileCount++;
    }
    const actorDepth=finite(position.z)*cos+finite(position.y)*sin,visible=[...decorations.filter(d=>intersect(d.bounds,rect)).map(d=>({...d,flora:true})),...modules.map(moduleRecord).filter(module=>module.visible!==false&&intersect(module.bounds,rect))].sort((a,b)=>(a.foot.z*cos+a.foot.y*sin)-(b.foot.z*cos+b.foot.y*sin));
    let behind=0,ahead=0,fogCount=0;
    for(const sprite of visible){const isAhead=sprite.foot.z*cos+sprite.foot.y*sin>actorDepth;if(drawSprite(isAhead?front:back,sprite,progress)){if(isAhead)ahead++;else behind++;}}
    for(const module of modules.map(moduleRecord))if(progress?.accessFor?.(module.id)?.fogged&&drawFog(front,module,rect))fogCount++;
    back.restore();front.restore();draws++;lastView={...view};lastCounts={tiles:tileCount,spritesBehind:behind,spritesForeground:ahead,visibleSprites:visible.length,fogCount,lod,coarseOverview:scale<.20,now};
  }
  function inspect(){return {kind:'height-matched textured Canvas2D world with alpha depth layers',draws,logicalSize:{width:10240,height:4073},viewport:lastView,dpr,regions:regions.length,lakes:lakeRecords.length,terrainCells:meshCells.length,decorations:decorations.length,moduleCount:modules.length,coast:{visualBottom:visualCoastBottom,physicalSeaHeight:seaHeight,waterPatternOpacityRange:[.055,.20],physicsUnchanged:true},cache:{entries:cache.size+(coarse?1:0),chunkEntries:cache.size,bytes:usedBytes+(coarse?.bytes||0),chunkBytes:usedBytes,coarseBytes:coarse?.bytes||0,coarseSize:coarse?[coarse.canvas.width,coarse.canvas.height]:null,coarseBakeMs,maximumBytes:cacheBytes,hits,misses,evictions,chunkSize,fullWorldBackingCanvas:false},kits:{terrain:Boolean(kitImage(textureKit)),flora:Boolean(kitImage(floraKit)||floraKit?.sources),gutterProtected:true},lastDraw:lastCounts,bakeTimings:bakeTimings.slice(),sourceGeometryUnchanged:true};}
  function dispose(){if(disposed)return;disposed=true;clearCache();for(const canvas of textureCanvases){canvas.width=1;canvas.height=1;}if(fogScratch){fogScratch.width=1;fogScratch.height=1;}patterns.clear();kitFrames.clear();heightCache.clear();}
  return {draw,inspect,dispose,invalidate:clearCache};
}
