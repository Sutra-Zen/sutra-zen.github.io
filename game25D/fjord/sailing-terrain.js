// Opt-in freely steered fjord transport for the connected painted world.
// The original two-bank terrain remains the source of every dry floor/object.
import {createFjordTerrain,FJORD_GEOGRAPHY,FJORD_SCENE} from './terrain.js?v=northern-sea-row-2';
import {createNorthseaNavigation} from '../northsea/navigation.js?v=northern-sea-row-2';
import {createNorthseaTraveller} from '../northsea/traveller.js?v=single-painted-world-1';
export {FJORD_SCENE};
const G=FJORD_GEOGRAPHY,S=G.sourceScale,EPS=1e-8,SEA_SPEED=16.8,HULL_CLEARANCE=2.15;
const inside=(x,z,p)=>{let yes=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;};
const finite=(v,n)=>{if(!Number.isFinite(v))throw new TypeError('Finite '+n+' required');return v;};
const clamp=v=>Math.max(0,Math.min(1,v));
function fjordGrade(nativeY,bank){const value=nativeY*S,p=G.heightProfiles[bank+'-shore-grade'];if(value<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(value<=p[i][0]){const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(value-a[0])/(b[0]-a[0]);}return p.at(-1)[1];}
// Shore-specific water outline. The land painter's cliffs, the lighthouse rock,
// quays and all original solids remain outside free steering. This is never a
// blanket rectangle granting walking support to the water or sailing over land.
export const FJORD_SAILING_WATER_NATIVE=Object.freeze([
 [12,445],[145,410],[280,377],[360,340],[520,318],[665,304],[800,272],
 [1030,220],[1100,192],[1135,152],[1180,145],[1240,165],[1320,200],
 [1380,235],[1418,270],[1410,290],[1370,310],[1310,330],[1230,340],
 [1160,355],[1075,382],[1030,417],[1008,453],[975,484],[960,514],
 [1000,544],[1090,566],[1150,584],[1158,602],[1090,618],[1010,622],
 [910,612],[830,590],[780,568],[730,558],[680,549],[620,543],
 [550,547],[480,565],[412,610],[360,665],[330,725],[300,800],
 [235,850],[180,872],[112,842],[36,792],[12,760],
].map(p=>Object.freeze(p)));
// The revised quay projects farther over the water. Its lower green/rock
// shore is real land, even where the old bay outline used to include water.
const CLEAR_QUAY_WATER_NATIVE=[...FJORD_SAILING_WATER_NATIVE.slice(0,23),
 [940,469],[921,484],[923,496],[954,516],[1025,536],[1108,556],
 [1134,573],[1119,577],[1072,573],[1027,570],[990,576],[950,580],
 [910,581],[870,580],[830,571],[800,556],[780,548],[730,550],
 ...FJORD_SAILING_WATER_NATIVE.slice(34)];
export const FJORD_SAILING_DOCKS_NATIVE=Object.freeze([
 Object.freeze({id:'faith-ferry',bank:'near',label:'四不壞淨港',land:Object.freeze([999,466]),water:Object.freeze([970,560])}),
 Object.freeze({id:'harbor',bank:'far',label:'三十七道品海陸港',land:Object.freeze([585,260]),water:Object.freeze([585,360])}),
]);
// Opt-in connected-world boarding edges follow the new clear quay frontage.
// The archived standalone map retains its original narrow dock registration.
const CLEAR_QUAY_DOCKS=Object.freeze({
 'faith-ferry':{land:[1045,530],water:[990,600],edges:[[[951,496],[908,560]],[[999,516],[952,582]],[[1045,530],[990,600]],[[1093,547],[1034,608]],[[1141,545],[1073,608]]]},
 harbor:{land:[585,260],water:[585,360],edges:[[[548,252],[548,356]],[[585,260],[585,360]],[[620,273],[620,362]]]},
});
export const FJORD_NORTH_SEA_APPROACH_NATIVE=Object.freeze({point:Object.freeze([1180,180]),arrival:Object.freeze([1100,240])});
function closest(p,a,b){const dx=b.x-a.x,dz=b.z-a.z,length=dx*dx+dz*dz,t=length?clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/length):0;return{t,distance:Math.hypot(p.x-a.x-dx*t,p.z-a.z-dz*t)};}
export function createFjordSailingTerrain(options={}){
 const dry=createFjordTerrain(options),fromNative=(p,h=0)=>dry.pixelToWorld({x:p[0]*S,y:p[1]*S},h);
 const expanded=options.expandedDocking===true,boatClearance=options.boatClearance??HULL_CLEARANCE;
 const water=(expanded?CLEAR_QUAY_WATER_NATIVE:FJORD_SAILING_WATER_NATIVE).map(p=>{const q=fromNative(p);return[q.x,q.z];});
 const docks=FJORD_SAILING_DOCKS_NATIVE.map(d=>{
  const access=dry.ferryAccess(d.id),revised=expanded?CLEAR_QUAY_DOCKS[d.id]:null,nativeLand=revised?.land??d.land,land=revised?fromNative(nativeLand,fjordGrade(nativeLand[1],d.bank)):{...access.boarding},wet=fromNative(revised?.water??d.water);
  return{...d,land,water:wet,originalLand:{...access.boarding},radius:expanded?2.15:1.25,edges:(revised?.edges??[[d.land,d.water]]).map(([a,b])=>({land:revised?fromNative(a,fjordGrade(a[1],d.bank)):land,water:fromNative(b)}))};
 });
 const counters={samples:0,motions:0};
 function dockAt(x,z){let best=null;for(const dock of docks)for(const edge of dock.edges){const q=closest({x,z},edge.land,edge.water),dx=edge.water.x-edge.land.x,dz=edge.water.z-edge.land.z,raw=((x-edge.land.x)*dx+(z-edge.land.z)*dz)/(dx*dx+dz*dz);if(expanded&&(raw<-.02||raw>1.08))continue;if(q.distance<=dock.radius&&(!best||q.distance<best.distance))best={...dock,...edge,...q};}return best;}
 const dockApproach=(x,z)=>expanded&&docks.some(d=>d.edges.some(e=>Math.hypot(e.water.x-x,e.water.z-z)<7));
 function rawAt(x,z,{ignoreBoarding=false}={}){
  const original=dry.sample(x,z,{radius:0}),dock=ignoreBoarding?null:dockAt(x,z);
  if(dock){
   // One short continuous grade runs from each true dry pier to sea height.
   // The mode boundary lies inside this clear boarding strip, never in a wall.
   const height=dock.land.y*(1-dock.t),sailing=dock.t>.22;
   return{...original,x,z,y:height,height,normal:{x:0,y:1,z:0},walkable:true,kind:sailing?'sea':'dock',surfaceId:dock.id+'-automatic-boarding',pathId:dock.id+'-automatic-boarding',transport:sailing?'boat':'walk',bank:dock.bank,blockedReason:null,dock:dock.id};
  }
  if(original.walkable)return{...original,transport:'walk'};
  if(original.blockedReason==='wall'||original.blockedReason==='locked-landmark'||original.kind!=='water')return{...original,transport:null};
  if(inside(x,z,water))return{...original,x,z,y:0,height:0,normal:{x:0,y:1,z:0},walkable:true,kind:'sea',surfaceId:'fjord-open-water',pathId:'fjord-sea-lane',transport:'boat',blockedReason:null};
  return{...original,transport:null,walkable:false,blockedReason:'fjord-shore-or-chart-edge'};
 }
 function sample(x,z,{radius=0,...rest}={}){
  finite(x,'x');finite(z,'z');finite(radius,'radius');if(radius<0)throw new RangeError('Nonnegative radius required');counters.samples++;
  const q=rawAt(x,z,rest),dock=rest.ignoreBoarding?null:dockAt(x,z),apron=dock||dockApproach(x,z),effective=q.transport==='boat'&&!options.deferBoatHull&&!apron?Math.max(radius,boatClearance):radius;
  let safe=q.walkable,reason=q.blockedReason;
  if(safe&&effective>0)for(let i=0;i<12;i++){
   const a=i*Math.PI/6,p=rawAt(x+Math.cos(a)*effective,z+Math.sin(a)*effective);
   if(!p.walkable||Math.abs(p.height-q.height)>.34||(!apron&&q.transport==='walk'&&p.transport==='boat')||(!apron&&q.transport==='boat'&&p.transport!=='boat')){safe=false;reason=p.blockedReason||'shore-or-hull-clearance';break;}
  }
  // Keep original floor-radius collision checks on all ordinary dry ground.
  if(safe&&q.transport==='walk'&&!dock){const original=dry.sample(x,z,{radius,...rest});safe=original.walkable;reason=original.blockedReason;}
  return{...q,walkable:safe,blockedReason:safe?null:reason,pixel:dry.project({x,z,y:q.height})};
 }
 const isWalkable=(x,z,radius=G.footRadius,rest={})=>Number.isFinite(x)&&Number.isFinite(z)&&Number.isFinite(radius)&&radius>=0&&sample(x,z,{radius,...rest}).walkable;
 const heightAt=(x,z)=>{if(!Number.isFinite(x)||!Number.isFinite(z))return null;const q=rawAt(x,z);return q.walkable?q.height:null;};
 function pixelToWorld(p,h){
  if(h!==undefined||Number.isFinite(p.height))return dry.pixelToWorld(p,h??p.height);
  const original=dry.pixelToWorld(p);if(dry.isWalkable(original.x,original.z,G.footRadius))return original;
  let q=dry.pixelToWorld(p,0);for(let i=0;i<12;i++){const y=heightAt(q.x,q.z);if(y===null)break;const next=dry.pixelToWorld(p,y);if(Math.hypot(next.x-q.x,next.z-q.z)<1e-7){q=next;break;}q=next;}return q;
 }
 function nearestWalkable(p,{radius=G.footRadius,maxRadius=4,...rest}={}){
  finite(p.x,'x');finite(p.z,'z');if(isWalkable(p.x,p.z,radius,rest))return{...sample(p.x,p.z,{radius,...rest}),distance:0};
  for(let r=.08;r<=maxRadius;r+=.08)for(let i=0;i<48;i++){const a=i*Math.PI/24,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(isWalkable(x,z,radius,rest))return{...sample(x,z,{radius,...rest}),distance:r};}return null;
 }
 function solveMotion(start,delta,{radius=G.footRadius,...rest}={}){
  for(const[k,v]of Object.entries({x:start?.x,z:start?.z,dx:delta?.x,dz:delta?.z,radius}))finite(v,k);if(radius<0)throw new RangeError('Nonnegative radius required');counters.motions++;
  let point={x:start.x,z:start.z},blocked=false,slid=false,reason=null,substeps=0;
  const finish=invalidStart=>({...sample(point.x,point.z,{radius,...rest}),blocked,slid,substeps,blockedReason:reason,...(invalidStart?{invalidStart:true}:{})});
  if(!isWalkable(point.x,point.z,radius,rest)){blocked=true;reason=sample(point.x,point.z,{radius,...rest}).blockedReason;return finish(true);}
  const n=Math.max(1,Math.ceil(Math.hypot(delta.x,delta.z)/.055));if(n>30000)throw new RangeError('Motion exceeds finite fjord');
  const dx=delta.x/n,dz=delta.z/n;
  for(let i=0;i<n;i++){
   substeps++;const q=sample(point.x+dx,point.z+dz,{radius,...rest});
   if(q.walkable){point=q;continue;}blocked=true;reason=q.blockedReason;const old={...point};
   for(const axis of Math.abs(dx)>Math.abs(dz)?['x','z']:['z','x']){const p={x:point.x+(axis==='x'?dx:0),z:point.z+(axis==='z'?dz:0)};if(isWalkable(p.x,p.z,radius,rest))point=p;}
   if(Math.hypot(point.x-old.x,point.z-old.z)<EPS)break;slid=true;
  }
  return finish();
 }
 const nativeRoute=(id,points)=>({id,kind:'sea',transit:true,points:points.map((p,i)=>({...fromNative(p),id:id+'-'+i}))});
 const routes=[...dry.routes,
  ...docks.flatMap(d=>d.edges.map((e,i)=>({id:d.id+'-automatic-boarding'+(expanded?'-'+i:''),kind:'dock',transit:true,points:[...(expanded?[d.originalLand]:[]),e.land,{...e.land,x:(e.land.x+e.water.x)/2,z:(e.land.z+e.water.z)/2,y:e.land.y/2,height:e.land.y/2},e.water]}))),
  nativeRoute('fjord-safe-bay-lane',[[970,560],[900,560],[800,540],[800,450],[740,410],[650,390],[585,360]]),
  nativeRoute('fjord-northern-sea-lane',[[585,360],[650,390],[750,370],[850,335],[1000,285],[1100,240],[1180,180]]),
  ...(expanded?[nativeRoute('fjord-direct-near-harbor-sea-lane',[[1180,180],[1100,240],[1000,285],[940,315],[870,345],[830,390],[835,450],[850,520]])]:[]),
 ];
 const seaApproach={point:fromNative(FJORD_NORTH_SEA_APPROACH_NATIVE.point),arrival:fromNative(FJORD_NORTH_SEA_APPROACH_NATIVE.arrival)};
 const portalAccess=id=>id==='northsea'?{...dry.portalAccess(id),...seaApproach,routeId:'fjord-northern-sea-lane',bank:'sea'}:dry.portalAccess(id);
 function inspect(){return{...dry.inspect(),transport:expanded?'automatic walk/boat across broad clear-quay edge strips':'automatic walk/boat through two authored dock ramps',seaSpeed:SEA_SPEED,boatClearance,expandedDocking:expanded,waterOutlineNative:FJORD_SAILING_WATER_NATIVE,docks:docks.map(d=>({id:d.id,bank:d.bank,land:{...d.land},water:{...d.water},radius:d.radius,edgeCount:d.edges.length})),northseaApproach:{...seaApproach},routeCount:routes.length,counters:{...counters}};}
 return{...dry,arrivals:{...dry.arrivals,northsea:seaApproach.arrival},portalAccess,sample,heightAt,normalAt:(x,z)=>rawAt(x,z).normal??{x:0,y:1,z:0},pixelToWorld,unprojectGround:pixelToWorld,isWalkable,nearestWalkable,solveMotion,routes,paths:routes,sailingWaterPolygon:water,speedAt:p=>rawAt(p.x,p.z).transport==='boat'?SEA_SPEED:G.speed,isSailing:p=>rawAt(p.x,p.z).transport==='boat',inspect,sailingDocks:docks,geography:{...G,seaSpeed:SEA_SPEED,notes:{...G.notes,transport:'New connected world adds physically steered sea support only inside the authored bay water outline and two docking corridors.'}}};
}
export const createFjordSailingNavigation=(terrain,options={})=>createNorthseaNavigation(terrain,options);
export const createFjordTraveller=createNorthseaTraveller;
