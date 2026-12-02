// Regional travel only. The existing scene tick supplies time and owns the
// walking actor, camera, safe position saves and all story/progress policy.
const EPS=1e-7,MAX_STEP=.25,DEFAULT_DURATION=10;
const forbidden=new Set(['__proto__','prototype','constructor','toString','valueOf','hasOwnProperty']);
const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Number.isFinite(p.y??p.height)?{x:p.x,y:p.y??p.height,z:p.z}:null;
const copy=p=>p?{x:p.x,y:p.y,z:p.z}:null;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

function preparePath(points){
 if(!Array.isArray(points)||points.length<2)return null;
 const clean=[];
 for(const raw of points){const p=point(raw);if(!p)return null;if(!clean.length||distance(p,clean.at(-1))>EPS)clean.push(p);}
 if(clean.length<2||clean.some(p=>Math.abs(p.y-clean[0].y)>EPS))return null;
 const lengths=[0];for(let i=1;i<clean.length;i++)lengths.push(lengths.at(-1)+distance(clean[i-1],clean[i]));
 return lengths.at(-1)>EPS?{points:clean,lengths,length:lengths.at(-1)}:null;
}
function atDistance(path,d){
 const n=clamp(d,0,path.length);
 for(let i=1;i<path.points.length;i++)if(n<=path.lengths[i]){const a=path.points[i-1],b=path.points[i],f=(n-path.lengths[i-1])/(path.lengths[i]-path.lengths[i-1]);return{x:a.x+(b.x-a.x)*f,y:a.y,z:a.z+(b.z-a.z)*f};}
 return copy(path.points.at(-1));
}

export function createRegionFerry({host,scene,terrain,boatURL,appearance,reducedMotion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches??false}={}){
 if(!host?.append||!host.ownerDocument?.createElement||typeof terrain?.ferryAccess!=='function'||typeof terrain?.isWalkable!=='function'||typeof terrain?.bankForPoint!=='function')throw new TypeError('A ferry requires its scene host and authored shore access.');
 const P=scene?.projection,S=scene?.sourceScale??1,R=scene?.footRadius??.2;
 if(!P||![P.origin?.x,P.origin?.y,P.pixelsPerWorldUnit,P.pitch,S,R].every(Number.isFinite)||P.pixelsPerWorldUnit<=0||S<=0||R<0||P.pitch<=0||P.pitch>=Math.PI/2)throw new TypeError('A ferry requires a finite painted projection.');
 const custom=appearance!==undefined;
 if(custom&&(!appearance||typeof appearance!=='object'||Array.isArray(appearance)||![Object.prototype,null].includes(Object.getPrototypeOf(appearance))||Reflect.ownKeys(appearance).some(k=>!['widthNative','aspectRatio','anchorY'].includes(k))))throw new TypeError('Ferry appearance must contain only widthNative, aspectRatio and anchorY.');
 const own=(key,fallback)=>custom&&Object.hasOwn(appearance,key)?appearance[key]:fallback;
 const widthNative=own('widthNative',110),aspectRatio=own('aspectRatio',custom?'natural':1.5),anchorY=own('anchorY',1008/1024),naturalAspect=aspectRatio==='natural';
 if(!Number.isFinite(widthNative)||widthNative<=0||!Number.isFinite(anchorY)||anchorY<=0||anchorY>1||(!naturalAspect&&(!Number.isFinite(aspectRatio)||aspectRatio<=0)))throw new TypeError('Ferry appearance requires positive finite dimensions and a normalized bottom anchor.');
 const sin=Math.sin(P.pitch),cos=Math.cos(P.pitch),width=widthNative*S;let height=custom?width/(naturalAspect?1.5:aspectRatio):width*2/3;
 const padding=(h=height)=>2*S+(reducedMotion?0:.65*S+(width/2+h)*Math.sin(.45*Math.PI/180));
 const measuredFootprint=(h=height)=>({halfWidth:(width/2+padding(h))/P.pixelsPerWorldUnit,height:(h*anchorY+padding(h))/P.pixelsPerWorldUnit,bottom:(h*(1-anchorY)+padding(h))/P.pixelsPerWorldUnit});
 const finiteSize=(h=height)=>Number.isFinite(width)&&width>0&&Number.isFinite(h)&&h>0&&Object.values(measuredFootprint(h)).every(v=>Number.isFinite(v)&&v>=0);
 if(!finiteSize())throw new TypeError('Ferry appearance exceeds finite scene dimensions.');
 const project=p=>({x:P.origin.x+p.x*P.pixelsPerWorldUnit,y:P.origin.y+(p.z*sin-p.y*cos)*P.pixelsPerWorldUnit});
 const image=host.ownerDocument.createElement('img');
 image.className='region-ferry';image.dataset.regionFerry='';image.alt='';image.setAttribute('aria-hidden','true');image.draggable=false;image.hidden=true;
 Object.assign(image.style,{position:'absolute',left:'0px',top:'0px',width:width+'px',height:height+'px',pointerEvents:'none',zIndex:'2',transformOrigin:'50% '+anchorY*100+'%',filter:'drop-shadow(0 2px 2px #16465335)'});
 image.src=String(boatURL||new URL('../play/visual-v2/assets/kitten-rowboat-concept.png',import.meta.url));host.append(image);
 let disposed=false,imageReady=false,imageFailed=false,ride=null,last=null,completedTrips=0,lastRejection=null;
 const ready=Promise.resolve().then(()=>typeof image.decode==='function'?image.decode():image.complete&&image.naturalWidth>0?undefined:Promise.reject(new Error('Ferry image decoding is unavailable.'))).then(()=>{
  if(disposed)return false;
  if(naturalAspect){const w=image.naturalWidth,h=image.naturalHeight;if(!Number.isFinite(w)||w<=0||!Number.isFinite(h)||h<=0){imageFailed=true;return false;}const decodedHeight=width/(w/h);if(!finiteSize(decodedHeight)){imageFailed=true;return false;}height=decodedHeight;image.style.height=height+'px';}
  imageReady=true;return true;
 },()=>{imageFailed=true;return false;});
 const validDry=p=>{try{return Boolean(p&&terrain.isWalkable(p.x,p.z,R));}catch{return false;}};
 const bank=p=>{try{return terrain.bankForPoint(p);}catch{return null;}};
 const reject=reason=>{lastRejection=reason;return false;};
 function render(p,elapsed){
  const q=project(p),bob=reducedMotion?0:Math.sin(elapsed*2.1)*.65*S,roll=reducedMotion?0:Math.sin(elapsed*1.7)*.45;
  image.style.left=q.x+'px';image.style.top=q.y+'px';image.style.transform='translate(-50%,-'+anchorY*100+'%) translateY('+bob+'px) rotate('+roll+'deg)';
 }
 function snapshot(r,active=Boolean(ride)){
  return{active,routeId:r?.id??null,label:r?.label??null,progress:r?clamp(r.elapsed/r.duration,0,1):0,elapsed:r?.elapsed??0,duration:r?.duration??DEFAULT_DURATION,
   position:copy(r?.position),boarding:copy(r?.boarding),arrival:copy(r?.arrival),boardingCheckpoint:copy(r?.checkpoint),fromBank:r?.fromBank??null,toBank:r?.toBank??null,
   width,height,anchorY,imageReady,imageFailed,disposed,completedTrips,lastRejection,cancelled:r?.cancelled===true};
 }
 function start(id,currentPosition){
  if(disposed||ride||!imageReady)return reject(disposed?'disposed':ride?'already-sailing':'image-not-ready');
  if(typeof id!=='string'||!id||forbidden.has(id))return reject('unknown-route');
  let access;try{access=terrain.ferryAccess(id);}catch{return reject('unknown-route');}
  if(!access||!Object.hasOwn(access,'id')||access.id!==id||access.available===false)return reject('unknown-route');
  const boarding=point(access.boarding||access.point),arrival=point(access.arrival),current=point(currentPosition),path=preparePath(access.waterWaypoints);
  if(!validDry(boarding)||!validDry(arrival)||!validDry(current)||!path)return reject('invalid-shore-or-path');
  if(!['near','far'].includes(access.fromBank)||!['near','far'].includes(access.toBank)||access.fromBank===access.toBank||bank(boarding)!==access.fromBank||bank(arrival)!==access.toBank||bank(current)!==access.fromBank)return reject('wrong-bank');
  if(distance(current,boarding)>=2||Math.abs(current.y-boarding.y)>=.8)return reject('outside-boarding-place');
  // No floor is granted to the water: even authored waypoints must remain
  // outside both dry components. The route itself is verified on the painting.
  if(path.points.some(p=>validDry(p)||bank(p)!==null))return reject('water-path-on-land');
  const duration=access.duration??DEFAULT_DURATION;if(!Number.isFinite(duration)||duration<4||duration>30)return reject('invalid-duration');
  lastRejection=null;ride={id,label:typeof access.label==='string'?access.label:id,boarding,arrival,checkpoint:current,fromBank:access.fromBank,toBank:access.toBank,duration,elapsed:0,path,position:copy(path.points[0])};
  image.dataset.routeId=id;image.hidden=false;render(ride.position,0);return true;
 }
 function step(dt){
  if(!Number.isFinite(dt)||dt<0)throw new RangeError('Ferry delta time must be finite and nonnegative.');
  if(disposed||!ride)return null;
  const r=ride;r.elapsed=Math.min(r.duration,r.elapsed+Math.min(dt,MAX_STEP));const waterPosition=atDistance(r.path,r.path.length*r.elapsed/r.duration);r.position=waterPosition;
  render(waterPosition,r.elapsed);
  if(r.elapsed>=r.duration){
   // Recheck the dry destination in case the host changed eligibility/terrain
   // while paused. A failed landing returns to the original safe dry foot.
   const arrival=validDry(r.arrival)?copy(r.arrival):copy(r.checkpoint);r.position=arrival;completedTrips++;last={...r};ride=null;image.hidden=true;
   return{...snapshot(last,false),arrived:true,position:copy(arrival),arrival:copy(arrival),waterPosition:copy(waterPosition)};
  }
  return{...snapshot(r,true),arrived:false,waterPosition:copy(waterPosition)};
 }
 function cancel(){
  if(!ride)return null;
  const r=ride;r.position=copy(r.checkpoint);r.cancelled=true;last={...r};ride=null;image.hidden=true;return{...snapshot(last,false),position:copy(r.checkpoint)};
 }
 function dispose(){if(disposed)return;cancel();disposed=true;imageReady=false;image.hidden=true;image.removeAttribute('src');image.remove();}
 // Omitted appearance retains the original sprite and footprint exactly.
 // Custom dimensions can be resolved by decoding; getters keep this stable
 // readonly footprint current, including the complete image and bob/roll.
 const footprint=custom?Object.freeze({get halfWidth(){return measuredFootprint().halfWidth;},get height(){return measuredFootprint().height;},get bottom(){return measuredFootprint().bottom;}}):Object.freeze({halfWidth:width/2/P.pixelsPerWorldUnit,height:height*anchorY/P.pixelsPerWorldUnit,bottom:2*S/P.pixelsPerWorldUnit});
 return Object.freeze({ready,start,step,cancel,dispose,getState:()=>snapshot(ride||last),get active(){return Boolean(ride);},get boardingCheckpoint(){return copy(ride?.checkpoint);},footprint,element:image});
}
