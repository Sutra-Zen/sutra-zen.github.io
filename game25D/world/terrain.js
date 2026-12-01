import {GEOGRAPHY} from './geography.js?v=world25d-1';
export {GEOGRAPHY};

// Source atlas coordinates identify the places. Physical X/Z/Y alone drive
// walking, slopes, depth sorting and the fixed 45-degree painted projection.
const SIN=Math.SQRT1_2,COS=Math.SQRT1_2,PPU=64,EPS=1e-8;
export const WORLD_PROJECTION=Object.freeze({origin:Object.freeze({...GEOGRAPHY.projection.origin}),pixelsPerWorldUnit:PPU,pitch:Math.PI/4});
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const sq=n=>n*n;
const smooth=(a,b,n)=>{const t=clamp((n-a)/(b-a));return t*t*(3-2*t);};
const finite=(n,name)=>{if(!Number.isFinite(n))throw new TypeError(name+' must be finite');return n;};
const value=(object,a,b)=>object?.[a]??object?.[b];
export function sourceToWorld(point,yArgument){const x=typeof point==='number'?point:value(point,'x','u'),y=typeof point==='number'?yArgument:value(point,'y','v');return {x:(finite(x,'source x')-800)/10,z:(finite(y,'source y')-450)/10};}
export function worldToSource(point,zArgument){const x=typeof point==='number'?point:point?.x,z=typeof point==='number'?zArgument:point?.z;return {x:800+finite(x,'world x')*10,y:450+finite(z,'world z')*10};}
const pointSegment=(x,z,a,b)=>{const dx=b.x-a.x,dz=b.z-a.z,length2=dx*dx+dz*dz,t=length2?clamp(((x-a.x)*dx+(z-a.z)*dz)/length2):0;return {distance:Math.hypot(x-a.x-dx*t,z-a.z-dz*t),t,x:a.x+dx*t,z:a.z+dz*t};};

function ring(sourcePoints){
  const points=sourcePoints.map(([x,y])=>sourceToWorld(x,y)),segments=[],rows=new Map(),cells=new Map(),cellSize=1;
  const bounds={minX:Math.min(...points.map(p=>p.x)),maxX:Math.max(...points.map(p=>p.x)),minZ:Math.min(...points.map(p=>p.z)),maxZ:Math.max(...points.map(p=>p.z))};
  for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length];if(Math.hypot(a.x-b.x,a.z-b.z)<EPS)continue;
    const index=segments.length;segments.push([a,b]);
    for(let row=Math.floor(Math.min(a.z,b.z)/cellSize);row<=Math.floor(Math.max(a.z,b.z)/cellSize);row++){
      if(!rows.has(row))rows.set(row,[]);rows.get(row).push(index);
      for(let column=Math.floor(Math.min(a.x,b.x)/cellSize);column<=Math.floor(Math.max(a.x,b.x)/cellSize);column++){
        const key=column+','+row;if(!cells.has(key))cells.set(key,[]);cells.get(key).push(index);
      }
    }
  }
  function contains(x,z){
    if(x<bounds.minX||x>bounds.maxX||z<bounds.minZ||z>bounds.maxZ)return false;
    let inside=false;
    for(const index of rows.get(Math.floor(z/cellSize))||[]){const[a,b]=segments[index];if((a.z>z)!==(b.z>z)&&x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x)inside=!inside;}
    return inside;
  }
  function nearSegments(x,z,limit=2){
    if(x+limit<bounds.minX||x-limit>bounds.maxX||z+limit<bounds.minZ||z-limit>bounds.maxZ)return [];
    const seen=new Set(),result=[];
    for(let row=Math.floor((z-limit)/cellSize);row<=Math.floor((z+limit)/cellSize);row++)for(let column=Math.floor((x-limit)/cellSize);column<=Math.floor((x+limit)/cellSize);column++)for(const index of cells.get(column+','+row)||[]){
      if(seen.has(index))continue;seen.add(index);result.push(segments[index]);
    }
    return result;
  }
  function distance(x,z,limit=2){let distance=limit;for(const[a,b]of nearSegments(x,z,limit))distance=Math.min(distance,pointSegment(x,z,a,b).distance);return distance;}

  return {points,bounds,contains,distance,nearSegments,segments:segments.length};
}

const regions=GEOGRAPHY.regions.map(source=>({...source,outerRing:ring(source.outer),holeRings:source.holes.map(ring)}));
const lakeRings=GEOGRAPHY.lakes.map(source=>({...source,ring:ring(source.outer)}));
const landmarkMap=new Map(GEOGRAPHY.landmarks.map(m=>[m.id,m]));
const paths=GEOGRAPHY.paths.map(p=>({...p,points:p.points.map(v=>({...v}))}));
const shortcut=paths.find(p=>p.id==='mindfulness-to-concentration');
const lockZones=GEOGRAPHY.landmarks.filter(m=>m.id!=='harbor').map(m=>{
  const p=sourceToWorld(m);return {id:m.id,type:m.type,...p,rx:m.type==='island'?4:m.overview?4.0:4.5,rz:m.type==='island'?3.1:m.overview?3.0:4.0};
});
const fixedObstacles=GEOGRAPHY.obstacles.map(o=>({...o,...sourceToWorld(o.cx,o.cy),rx:o.rx/10,rz:o.ry/10}));
function regionAt(x,z){return regions.find(r=>r.outerRing.contains(x,z)&&!r.holeRings.some(h=>h.contains(x,z)))||null;}
function edgeDistance(region,x,z,limit=2){return Math.min(region.outerRing.distance(x,z,limit),...region.holeRings.map(h=>h.distance(x,z,limit)));}
function pathDistance(path,x,z){let best={distance:Infinity,t:0,segment:0};for(let i=1;i<path.points.length;i++){const q=pointSegment(x,z,path.points[i-1],path.points[i]);if(q.distance<best.distance)best={...q,segment:i-1};}return best;}
function ordinaryPathAt(x,z){return paths.find(p=>p.kind!=='unlockable-bridge'&&pathDistance(p,x,z).distance<=p.width/2)||null;}
function protectedTransit(x,z,radius){return paths.some(p=>p.transit&&p.kind!=='unlockable-bridge'&&pathDistance(p,x,z).distance<=Math.max(.1,p.width/2-radius*.2));}

// The height field is shared by painter triangulation, body, sole contacts and
// shadow. Relief is continuous and broad; no tile can substitute its own floor.
function landHeight(region,x,z){
  if(region.kind==='platform')return region.baseHeight;
  const coast=smooth(0,1.25,edgeDistance(region,x,z,1.25));
  if(region.kind==='mainland'){
    const low=.10+.045*Math.sin(x*.17+z*.11)+.025*Math.cos(x*.31-z*.17);
    const northern=2.35*Math.exp(-sq((x-8.5)/11)-sq((z+11.5)/5.8));
    const northernShoulder=.65*Math.exp(-sq((x-24)/12)-sq((z+10.5)/5.4));
    const fruit=3.12*Math.exp(-sq((x-71.1)/7.4)-sq((z-13.1)/7.7));
    return Math.min(3.5,(low+northern+northernShoulder+fruit)*coast);
  }
  if(region.kind==='island'){
    const b=region.outerRing.bounds,cx=(b.minX+b.maxX)/2,cz=(b.minZ+b.maxZ)/2;
    return (.16+.48*Math.exp(-sq((x-cx)/5.5)-sq((z-cz)/3.8))+.025*Math.sin(x*.8+z*.4))*coast;
  }
  if(region.kind==='harbor')return (.12+.018*Math.sin(x*.3+z*.4))*coast;
  return (.10+.025*Math.sin(x*.12)+.015*Math.cos(z*.32))*coast;
}
function rawLandFloor(x,z){
  let best=null;
  // An internal overlap is not a shore. Taking the upper continuous feathered
  // fields prevents a region-selection step at harbor/peninsula/mainland joins.
  for(const region of regions)if(region.outerRing.contains(x,z)&&!region.holeRings.some(h=>h.contains(x,z))){const height=landHeight(region,x,z);if(!best||height>best.height)best={height,region};}
  if(best&&x>60&&z>22){
    const road=paths.find(p=>p.id==='southern-coast-road');let distance=Infinity;
    for(let i=Math.max(1,road.points.length-42);i<road.points.length;i++)distance=Math.min(distance,pointSegment(x,z,road.points[i-1],road.points[i]).distance);
    const carve=(1-smooth(.60,2.9,distance))*smooth(22,24,z)*smooth(60,62,x);best.height+=(.11-best.height)*carve;
  }
  return best;
}
function bridgeElevation(bridge,x,z){
  const dx=x-bridge.x,dz=z-bridge.z,c=Math.cos(bridge.heading),s=Math.sin(bridge.heading),u=dx*c-dz*s,v=dx*s+dz*c,halfLength=3.664;
  const left=rawLandFloor(bridge.x-c*halfLength+s*v,bridge.z+s*halfLength+c*v)?.height??.10,right=rawLandFloor(bridge.x+c*halfLength+s*v,bridge.z-s*halfLength+c*v)?.height??.10,t=clamp((u+halfLength)/(2*halfLength));
  return left+(right-left)*smooth(0,1,t)+.64*Math.sin(Math.PI*t)**2;
}
function bridgeFloor(bridge,x,z){
  const dx=x-bridge.x,dz=z-bridge.z,c=Math.cos(bridge.heading),s=Math.sin(bridge.heading),u=dx*c-dz*s,v=dx*s+dz*c,halfLength=3.664;
  if(Math.abs(u)>halfLength+EPS||Math.abs(v)>bridge.walkWidth/2+EPS)return null;
  return {height:bridgeElevation(bridge,x,z),kind:'bridge',surfaceId:bridge.id,regionId:bridge.id,bridgeId:bridge.id};
}
const rectangleRing=(points)=>ring(points.map(p=>{const q=worldToSource(p);return [q.x,q.y]}));
const bridgeBoundaryRings=GEOGRAPHY.bridges.map(b=>{const c=Math.cos(b.heading),s=Math.sin(b.heading);return rectangleRing([[-3.664,-b.walkWidth/2],[3.664,-b.walkWidth/2],[3.664,b.walkWidth/2],[-3.664,b.walkWidth/2]].map(([u,v])=>({x:b.x+u*c+v*s,z:b.z-u*s+v*c})));});
const shortcutBoundaryRing=rectangleRing([{x:shortcut.points[0].x-shortcut.width/2,z:shortcut.points[0].z},{x:shortcut.points[0].x+shortcut.width/2,z:shortcut.points[0].z},{x:shortcut.points.at(-1).x+shortcut.width/2,z:shortcut.points.at(-1).z},{x:shortcut.points.at(-1).x-shortcut.width/2,z:shortcut.points.at(-1).z}]);
const floorBoundaryRings=[...regions.flatMap(r=>[r.outerRing,...r.holeRings]),...bridgeBoundaryRings,shortcutBoundaryRing];

function originalBridgeAt(x,z){for(const b of GEOGRAPHY.bridges){const p=bridgeFloor(b,x,z);if(p)return p;}return null;}
function withoutShortcut(x,z){const bridge=originalBridgeAt(x,z);if(bridge)return bridge;const floor=rawLandFloor(x,z);return floor?{height:floor.height,kind:floor.region.kind==='platform'?'platform':'ground',surfaceId:floor.region.id,regionId:floor.region.id}:null;}

export function createWorldTerrain({isRegionOpen=()=>true,isGateOpen=()=>false,footRadius=.32,maxSlope=.50,maxStep=.35,obstacles:initialObstacles=[],isObstacle=null}={}){
  for(const[n,v]of Object.entries({footRadius,maxSlope,maxStep})){finite(v,n);if(v<0)throw new RangeError(n+' must be nonnegative');}
  const counters={samples:0,motions:0,substeps:0};
  let moduleObstacles=[],runtimeLockedZones=lockZones.map(zone=>({...zone}));
  const moduleAnchors=new Map(),managedModuleIds=new Set();
  function setModules(records=[]){
    if(!Array.isArray(records))throw new TypeError('World modules must be an array');
    const next=new Map();
    for(const record of records){
      if(!record||!landmarkMap.has(record.id))throw new RangeError('Unknown world module: '+record?.id);
      finite(record.x,'module source x');finite(record.y,'module source y');
      if(next.has(record.id))throw new RangeError('Duplicate world module: '+record.id);
      next.set(record.id,{x:record.x,y:record.y,world:sourceToWorld(record.x,record.y)});
    }
    moduleAnchors.clear();managedModuleIds.clear();for(const[id,anchor]of next){moduleAnchors.set(id,anchor);managedModuleIds.add(id);}
    runtimeLockedZones=lockZones.map(zone=>({...zone,...moduleAnchors.get(zone.id)?.world}));
    return managedModuleIds.size;
  }
  function setObstacles(input=[]){
    if(!Array.isArray(input))throw new TypeError('Module obstacles must be an array');
    moduleObstacles=input.map((o,index)=>{for(const[n,v]of Object.entries({x:o.x,z:o.z,radius:o.radius}))finite(v,'module obstacle '+n);if(o.radius<0)throw new RangeError('Module obstacle radius must be nonnegative');return {id:o.id??'module-base-'+index,x:o.x,z:o.z,radius:o.radius};});
    return moduleObstacles.length;
  }
  setObstacles(initialObstacles);
  const regionOpen=id=>{try{return Boolean(isRegionOpen(id));}catch{return false;}};
  const gateOpen=id=>{try{return Boolean(isGateOpen(id));}catch{return false;}};
  const shortcutA=shortcut.points[0],shortcutB=shortcut.points.at(-1),shortcutLength=Math.hypot(shortcutB.x-shortcutA.x,shortcutB.z-shortcutA.z);
  const gatePoint={x:shortcutA.x,z:shortcutA.z+.70};
  function shortcutFloor(x,z){
    if(!gateOpen(shortcut.gateId))return null;
    const q=pointSegment(x,z,shortcutA,shortcutB);
    if(q.distance>shortcut.width/2+EPS||z<shortcutA.z-EPS||z>shortcutB.z+EPS)return null;
    const a=withoutShortcut(x,shortcutA.z)?.height??0,b=bridgeElevation(GEOGRAPHY.bridges[0],x,shortcutB.z),t=q.t;
    const base=a+(b-a)*smooth(0,1,t)+.12*Math.sin(Math.PI*t)**2,blend=smooth(shortcutB.z-2.5,shortcutB.z-1.25,z),height=base+(bridgeElevation(GEOGRAPHY.bridges[0],x,z)-base)*blend;
    return {height,kind:'unlockable-bridge',surfaceId:shortcut.id,regionId:shortcut.id,bridgeId:shortcut.id,gateId:shortcut.gateId};
  }
  function floorAt(x,z){return originalBridgeAt(x,z)||shortcutFloor(x,z)||withoutShortcut(x,z);}
  function heightAt(x,z){if(!Number.isFinite(x)||!Number.isFinite(z))return null;return floorAt(x,z)?.height??null;}
  function differential(x,z){const h=heightAt(x,z);if(h===null)return {height:null,normal:{x:0,y:1,z:0},slope:0,gradient:{x:0,z:0}};
    const e=.025,gx=((heightAt(x+e,z)??h)-(heightAt(x-e,z)??h))/(2*e),gz=((heightAt(x,z+e)??h)-(heightAt(x,z-e)??h))/(2*e),n=Math.hypot(gx,1,gz);
    return {height:h,gradient:{x:gx,z:gz},normal:{x:-gx/n,y:1/n,z:-gz/n},slope:Math.hypot(gx,gz)};
  }
  function normalAt(x,z){return differential(x,z).normal;}
  function closedGateAt(x,z,radius=0){if(gateOpen(shortcut.gateId))return null;return Math.abs(x-gatePoint.x)<shortcut.width/2+radius&&Math.abs(z-gatePoint.z)<.20+radius?shortcut.gateId:null;}
  function obstacleAt(x,z,radius=0){
    const module=moduleObstacles.find(o=>Math.hypot(x-o.x,z-o.z)<o.radius+radius);
    if(module)return {...module,moduleBase:true};
    if(typeof isObstacle==='function'){let blocked;try{blocked=isObstacle(x,z,radius);}catch{blocked=true;}if(blocked)return {id:typeof blocked==='string'?blocked:blocked.id??'module-base-callback',moduleBase:true};}
    return fixedObstacles.find(o=>!managedModuleIds.has(o.landmarkId)&&(o.kind==='rect'?Math.abs(x-o.x)<o.rx+radius&&Math.abs(z-o.z)<o.rz+radius:Math.hypot((x-o.x)/(o.rx+radius),(z-o.z)/(o.rz+radius))<1))||null;
  }
  function lockedAt(x,z,radius,{ignoreLocks=false,ignoreLandmark=null}={}){
    if(ignoreLocks)return null;const transit=protectedTransit(x,z,radius);
    return runtimeLockedZones.find(l=>l.id!==ignoreLandmark&&!regionOpen(l.id)&&(l.type==='bridge'||!transit)&&Math.hypot((x-l.x)/(l.rx+radius),(z-l.z)/(l.rz+radius))<1)?.id??null;
  }
  function circleCrossesWater(x,z,radius){
    if(radius<=0)return false;
    const edges=[];
    for(const boundary of floorBoundaryRings)for(const edge of boundary.nearSegments(x,z,radius)){const q=pointSegment(x,z,...edge);if(q.distance<radius-1e-7)edges.push({edge,q});}
    const cross=(ax,az,bx,bz)=>ax*bz-az*bx;
    for(const{edge:[a,b],q}of edges){
      const dx=b.x-a.x,dz=b.z-a.z,length=Math.hypot(dx,dz);if(length<EPS)continue;
      const e=.00012,nx=-dz/length*e,nz=dx/length*e;
      const exposed=t=>{const px=a.x+dx*t,pz=a.z+dz*t;return Boolean(floorAt(px+nx,pz+nz))!==Boolean(floorAt(px-nx,pz-nz));};
      if(exposed(q.t))return true;
      // At an overlap corner the closest segment point may be internal while
      // another part under the sole faces water. Split at every nearby exact
      // polygon intersection and test each constant-support subsegment.
      const extent=Math.sqrt(Math.max(0,radius*radius-q.distance*q.distance))/length,lo=Math.max(0,q.t-extent),hi=Math.min(1,q.t+extent),cuts=[lo,hi];
      for(const{edge:[c,d]}of edges){const sx=d.x-c.x,sz=d.z-c.z,den=cross(dx,dz,sx,sz);if(Math.abs(den)<1e-10)continue;const qx=c.x-a.x,qz=c.z-a.z,t=cross(qx,qz,sx,sz)/den,u=cross(qx,qz,dx,dz)/den;if(t>lo+1e-8&&t<hi-1e-8&&u>=-EPS&&u<=1+EPS)cuts.push(t);}
      cuts.sort((a,b)=>a-b);for(let i=1;i<cuts.length;i++)if(cuts[i]-cuts[i-1]>1e-8&&exposed((cuts[i]+cuts[i-1])/2))return true;
    }
    return false;
  }

  function rejection(x,z,radius,options={}){
    const floor=floorAt(x,z);if(!floor)return {reason:'water',floor:null};
    const gate=closedGateAt(x,z,radius);if(gate)return {reason:'locked-gate',gate,floor};
    const obstacle=obstacleAt(x,z,radius);if(obstacle)return {reason:obstacle.moduleBase?'module-base':'obstacle',obstacle:obstacle.id,floor};
    const locked=lockedAt(x,z,radius,options);if(locked)return {reason:'locked-landmark',locked,floor};
    if(circleCrossesWater(x,z,radius))return {reason:'shore-or-cliff',floor};
    const terrain=differential(x,z);if(terrain.slope>(options.maxSlope??maxSlope)+EPS)return {reason:'steep-slope',floor};
    if(radius>0)for(let i=0;i<8;i++){
      const a=i*Math.PI/4,px=x+Math.cos(a)*radius,pz=z+Math.sin(a)*radius,edge=floorAt(px,pz);
      if(!edge)return {reason:'shore-or-cliff',floor};
      if(Math.abs(edge.height-floor.height)>maxStep+EPS)return {reason:'step-or-cliff',floor};
    }
    return {reason:null,floor};
  }
  function sample(x,z,options={}){
    finite(x,'x');finite(z,'z');counters.samples++;const radius=options.radius??0;if(!Number.isFinite(radius)||radius<0)throw new RangeError('Foot radius must be nonnegative');
    const check=rejection(x,z,radius,options),floor=check.floor,d=differential(x,z),lake=!floor?lakeRings.find(l=>l.ring.contains(x,z)):null;
    return {x,z,y:d.height,height:d.height,normal:d.normal,slope:d.slope,gradient:d.gradient,walkable:!check.reason,
      kind:floor?.kind==='ground'&&ordinaryPathAt(x,z)?'path':floor?.kind??'water',waterKind:floor?null:lake?'freshwater':'sea',waterHeight:floor?null:lake?.waterHeight??GEOGRAPHY.seaHeight,
      regionId:floor?.regionId??null,surfaceId:floor?.surfaceId??null,bridgeId:floor?.bridgeId??null,gateId:floor?.gateId??check.gate??null,
      blockedReason:check.reason,lockedLandmark:check.locked??null,lockedGate:check.gate??null,obstacleId:check.obstacle??null};
  }
  function isWalkable(x,z,radius=footRadius,options={}){if(typeof radius==='object'){options=radius;radius=options.radius??footRadius;}finite(radius,'foot radius');if(radius<0)throw new RangeError('Foot radius must be nonnegative');return !rejection(x,z,radius,options).reason;}
  function project(point,zArgument,heightArgument){
    const x=typeof point==='number'?point:point?.x,z=typeof point==='number'?zArgument:point?.z,explicit=typeof point==='number'?heightArgument:point?.height??point?.y;
    finite(x,'x');finite(z,'z');const height=explicit===undefined?heightAt(x,z)??0:finite(explicit,'height'),u=WORLD_PROJECTION.origin.x+PPU*x,v=WORLD_PROJECTION.origin.y+PPU*(z*SIN-height*COS);
    return {x:u,y:v,u,v,height};
  }
  function unprojectGround(point,vArgument){
    const u=typeof point==='number'?point:value(point,'u','x'),v=typeof point==='number'?vArgument:value(point,'v','y');finite(u,'u');finite(v,'v');
    const x=(u-WORLD_PROJECTION.origin.x)/PPU,flatZ=(v-WORLD_PROJECTION.origin.y)/(PPU*SIN),solutions=[];let iterations=0;
    // project() carries the physical height. Preserve that hint for exact
    // round-trips of hidden ground beneath an elevated bridge; bare pointer
    // pixels intentionally resolve the frontmost visible supported surface.
    if(typeof point==='object'&&Number.isFinite(point.height)){const z=flatZ+point.height,h=heightAt(x,z);if(h!==null&&Math.abs(h-point.height)<1e-5){const result=sample(x,z);return {...result,error:Math.abs(h-point.height)*PPU*COS,iterations:0,converged:true,groundFound:true,candidateCount:1,heightHintUsed:true};}}
    // A raised bridge/hill can project in front of sea at the zero-height
    // inverse. Search only actual floors over the bounded physical height range;
    // an unsupported sea root must never count as a ground convergence.
    for(let seed=0;seed<=3.6+EPS;seed+=.3){
      let z=flatZ+seed;
      for(let i=0;i<24;i++){
        iterations++;const h=heightAt(x,z);if(h===null)break;
        const error=z-h-flatZ;if(Math.abs(error)<1e-7){if(!solutions.some(q=>Math.abs(q-z)<1e-5))solutions.push(z);break;}
        const d=differential(x,z),derivative=1-d.gradient.z;if(Math.abs(derivative)<1e-5)break;
        let delta=clamp(error/derivative,-.7,.7),next=z-delta;
        for(let k=0;k<8&&heightAt(x,next)===null;k++){delta*=.5;next=z-delta;}
        if(heightAt(x,next)===null)break;z=next;
      }
    }
    const z=solutions.length?Math.max(...solutions):flatZ,result=sample(x,z),q=project({x,z,height:result.height??0}),error=Math.hypot(q.u-u,q.v-v);
    return {...result,error,iterations,converged:solutions.length>0&&error<1e-4,groundFound:solutions.length>0,candidateCount:solutions.length};
  }

  function solveMotion(start,delta,options={}){
    const radius=options.radius??footRadius,limitSlope=options.maxSlope??maxSlope,limitStep=options.maxStep??maxStep;
    for(const[n,v]of Object.entries({x:start?.x,z:start?.z,dx:delta?.x,dz:delta?.z,radius,limitSlope,limitStep}))finite(v,n);
    if(radius<0||limitSlope<0||limitStep<0)throw new RangeError('Motion limits must be nonnegative');
    counters.motions++;let x=start.x,z=start.z,blocked=false,slid=false,reason=null,lockedLandmark=null,lockedGate=null,substeps=0;
    const result=invalidStart=>({...sample(x,z,{...options,radius,maxSlope:limitSlope}),blocked,slid,blockedReason:reason,lockedLandmark,lockedGate,substeps,...(invalidStart?{invalidStart:true}:{})});
    const initial=rejection(x,z,radius,{...options,maxSlope:limitSlope});if(initial.reason){blocked=true;reason=initial.reason;lockedLandmark=initial.locked??null;lockedGate=initial.gate??null;return result(true);}
    const distance=Math.hypot(delta.x,delta.z);if(distance<EPS)return result();
    const count=Math.ceil(distance/Math.min(.115,Math.max(.025,radius*.32))),dx=delta.x/count,dz=delta.z/count;
    if(count>50000)throw new RangeError('One motion exceeds the finite walking budget');
    function acceptable(nx,nz){const q=rejection(nx,nz,radius,{...options,maxSlope:limitSlope});if(q.reason){reason=q.reason;lockedLandmark=q.locked??null;lockedGate=q.gate??null;return false;}
      const rise=Math.abs(q.floor.height-heightAt(x,z)),run=Math.hypot(nx-x,nz-z);if(rise>limitStep+EPS||run>EPS&&rise/run>limitSlope+1e-5){reason='step-or-cliff';return false;}return true;}
    for(let i=0;i<count;i++){
      substeps++;if(acceptable(x+dx,z+dz)){x+=dx;z+=dz;continue;}blocked=true;const ox=x,oz=z;
      for(const axis of Math.abs(dx)>=Math.abs(dz)?['x','z']:['z','x']){const nx=x+(axis==='x'?dx:0),nz=z+(axis==='z'?dz:0);if(acceptable(nx,nz)){x=nx;z=nz;}}
      if(Math.hypot(x-ox,z-oz)>EPS)slid=true;else break;
    }
    counters.substeps+=substeps;return result();
  }
  function nearestWalkable(point,zArgument,optionsArgument={}){
    const object=typeof point==='object',x=object?point.x:point,z=object?point.z:zArgument,options=object?(zArgument||{}):optionsArgument;
    finite(x,'x');finite(z,'z');const radius=options.radius??footRadius,maxRadius=options.maxRadius??16,step=options.step??.18,angles=options.angles??48;
    if(!Number.isFinite(maxRadius)||maxRadius<0||!Number.isFinite(step)||step<=0||!Number.isInteger(angles)||angles<4)throw new RangeError('Nearest-floor search needs finite positive sampling limits');
    if(isWalkable(x,z,radius,options))return {...sample(x,z,{...options,radius}),distance:0};
    for(let r=step;r<=maxRadius+EPS;r+=step)for(let i=0;i<angles;i++){
      const a=Math.PI/2+i*Math.PI*2/angles,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;
      if(isWalkable(px,pz,radius,options))return {...sample(px,pz,{...options,radius}),distance:r};
    }
    return null;
  }
  function landmarkAccess(id){
    const canonical=landmarkMap.get(id);if(!canonical)return null;const override=moduleAnchors.get(id),mark=override?{...canonical,x:override.x,y:override.y}:canonical,p=override?.world??sourceToWorld(mark),anchorFloor=heightAt(p.x,p.z),lake=GEOGRAPHY.lakes.find(l=>l.id===id),anchor={...p,y:anchorFloor??lake?.waterHeight??0};
    const interaction=nearestWalkable(p,{ignoreLocks:true,maxRadius:18}),unlocked=mark.id==='harbor'||regionOpen(id);
    const approach=unlocked?nearestWalkable(interaction||p,{ignoreLandmark:id,maxRadius:8}):nearestWalkable(interaction||p,{maxRadius:8});
    return {id,sourceAnchor:{x:mark.x,y:mark.y},anchor,interaction,approach:approach||interaction,unlocked,accessible:Boolean(unlocked&&approach),regionId:interaction?.regionId??null,travelMode:mark.type==='island'||mark.overview?'ferry':'walk'};
  }
  const gates=[{id:shortcut.gateId,kind:'unlockable-bridge',pathId:shortcut.id,sourcePoint:worldToSource(gatePoint),point:{...gatePoint},width:shortcut.width,sourcePoints:shortcut.sourcePoints,routeContinuation:['path_bridge_mindfulness','path_bridge_effort_ethics','path_bridge_concentration'],ultimateDestination:'path_bridge_concentration',approaches:[{x:gatePoint.x,z:gatePoint.z-.72},{x:shortcutB.x,z:shortcutB.z}],open:()=>gateOpen(shortcut.gateId)}];
  const graphNodes=GEOGRAPHY.landmarks.map(m=>({id:m.id,source:{x:m.x,y:m.y},...sourceToWorld(m),kind:m.type||'landmark'}));
  for(const p of paths)for(const[end,id]of [[p.points[0],p.fromId??p.id+':start'],[p.points.at(-1),p.toId??p.id+':end']])if(!graphNodes.some(n=>n.id===id))graphNodes.push({id,...end,source:worldToSource(end),kind:'junction'});
  const routeGraph={nodes:graphNodes,edges:[...paths.map(p=>({id:p.id,kind:p.kind,from:p.fromId??p.id+':start',to:p.toId??p.id+':end',points:p.points,width:p.width,gateId:p.gateId??null})),...GEOGRAPHY.ferries.map(f=>({...f,explicitAction:true,walkable:false}))],
    canTraverse:edge=>{
      if(typeof edge==='string')return routeGraph.canTraverse(routeGraph.edges.find(e=>e.id===edge));if(!edge)return false;
      if(edge.kind==='ferry')return regionOpen(edge.requiresLandmark);
      if(edge.gateId&&!gateOpen(edge.gateId))return false;
      if(edge.id==='southern-coast-road'&&!GEOGRAPHY.bridges.every(b=>regionOpen(b.id)))return false;
      const destination=landmarkMap.get(edge.to);return !destination?.bookId||regionOpen(destination.id);
    }};
  function inspect(){return {version:GEOGRAPHY.version,coordinateSystem:'X=(sourceX-800)/10,Z=(sourceY-450)/10,Y=physical height',projection:WORLD_PROJECTION,bounds:{minX:-80,maxX:80,minZ:-45,maxZ:45},landmarks:GEOGRAPHY.landmarks.length,regions:regions.length,lakes:lakeRings.length,originalBridges:GEOGRAPHY.bridges.length,overviewFloatingPlatforms:GEOGRAPHY.overviewPlatforms.length,ferryLinks:GEOGRAPHY.ferries.length,paths:paths.length,waterNeverWalkable:true,footRadius,maxSlope,maxStep,terrainHeightRange:[0,3.5],heightSamplerSharedWithPainter:true,closedRegionPolicy:'local landmarks; existing transit paths stay connected',managedModuleCount:managedModuleIds.size,moduleObstacleCount:moduleObstacles.length,moduleObstacleCallback:typeof isObstacle==='function',gates:gates.map(g=>({id:g.id,open:g.open(),kind:g.kind,width:g.width,sourcePoints:g.sourcePoints,routeContinuation:g.routeContinuation,ultimateDestination:g.ultimateDestination})),counters:{...counters}};}
  return {sample,heightAt,normalAt,isWalkable,solveMotion,nearestWalkable,sourceToWorld,worldToSource,project,unprojectGround,landmarkAccess,gates,routeGraph,paths,setModules,setObstacles,isGateOpen:gateOpen,isRegionOpen:regionOpen,inspect,geography:GEOGRAPHY};
}
