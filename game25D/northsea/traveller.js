import {createPaintedTraveller} from '../painted-traveller.js?v=hires-ruin-1';
const BOAT_URL=new URL('../fjord/assets/ferry-landscape.png',import.meta.url).href;
let prepared=null;
export function prepareNorthseaBoat(){
 if(!prepared){const image=new Image();prepared=new Promise((resolve,reject)=>{
  image.onload=()=>{if(!image.naturalWidth){reject(Error('North Sea boat image unavailable'));return;}if(typeof image.decode==='function')image.decode().then(()=>resolve(image),reject);else resolve(image);};
  image.onerror=()=>reject(Error('North Sea boat image unavailable'));image.src=BOAT_URL;
 });}
 return prepared;
}
export function createNorthseaTraveller(THREE,options,{terrain,scene}={}){
 if(!terrain||!scene)throw new TypeError('North Sea transport needs terrain and scene');
 const base=createPaintedTraveller(THREE,options),doc=options.host.ownerDocument,image=doc.createElement('img');
 image.src=BOAT_URL;image.alt='';image.draggable=false;image.setAttribute('aria-hidden','true');image.className='northsea-player-boat';
 const width=90*scene.sourceScale,height=width/1.5;Object.assign(image.style,{width:width+'px',height:height+'px'});options.host.append(image);
 const media=doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');let reduced=Boolean(media?.matches),sailing=false,elapsed=0,yaw=options.initialYaw??0,last=null,face=1,disposed=false;
 const motion=e=>{reduced=e.matches;};media?.addEventListener?.('change',motion);
 function update(state={}){
  if(disposed)return false;const point=state.position||last||options.initialPosition,mode=terrain.isSailing(point);
  if(last&&Math.abs(point.x-last.x)>1e-7)face=point.x<last.x?-1:1;
  if(mode!==sailing){base.reset(point);sailing=mode;}
  const changed=base.update({...state,position:point,...(sailing?{moving:false,distance:0}: {})});
  base.element.style.visibility=sailing?'hidden':'';image.hidden=!sailing;
  options.host.dataset.transport=sailing?'boat':'walk';
  if(sailing&&!doc.hidden&&!doc.querySelector('dialog[open]')&&!reduced)elapsed+=Math.max(0,state.dt??0);
  const bob=reduced?0:Math.sin(elapsed*2.1)*.55*scene.sourceScale,roll=reduced?0:Math.sin(elapsed*1.7)*.35;
  image.style.transform='translate(-50%,-95%) translateY('+bob+'px) rotate('+roll+'deg) scaleX('+face+')';
  yaw=base.inspect().yaw;last={...point};return changed;
 }
 function render(now){return !sailing&&base.render(now);}
 function inspect(){return{...base.inspect(),transport:sailing?'boat':'walk',sailing,boat:{width,height,face,source:BOAT_URL,reducedMotion:reduced,bodyAtSea:sailing},yaw};}
 function reset(point){base.reset(point);return update({position:point,teleport:true,dt:0});}
 function dispose(){if(disposed)return;disposed=true;media?.removeEventListener?.('change',motion);image.remove();base.dispose();}
 update({position:options.initialPosition,teleport:true,dt:0});
 return{...base,update,render,inspect,reset,dispose};
}
