const STYLE_URL=new URL('../water-shimmer.css?v=effort-plains-1',import.meta.url).href;
const blue=(r,g,b)=>{
 const hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo;
 if(!hi||d/hi<.4||b<r*1.25||g<r*1.18)return false;
 const hue=(hi===r?(g-b)/d+(g<b?6:0):hi===g?(b-r)/d+2:(r-g)/d+4)*60;
 return hue>168&&hue<246;
};
function randomFor(id){let state=2166136261;for(const c of id)state=Math.imul(state^c.charCodeAt(0),16777619);return()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};}

/** Offline native preparation only. Select entire animated footprints inside
 * opaque, large connected blue-water components. Small blue decorations and
 * transparent artwork boundaries cannot acquire glints. No RGB is modified. */
export function nativePaintingWaterPoints(rgba,width,height,spec){
 const size=width*height,state=new Uint8Array(size),queue=new Uint32Array(size);
 for(let i=0;i<size;i++){const k=i*4;if(rgba[k+3]===255&&blue(rgba[k],rgba[k+1],rgba[k+2]))state[i]=1;}
 for(let start=0;start<size;start++){
  if(state[start]!==1)continue;
  let head=0,tail=1;queue[0]=start;state[start]=2;
  const visit=i=>{if(state[i]===1){state[i]=2;queue[tail++]=i;}};
  while(head<tail){const i=queue[head++],x=i%width;if(x)visit(i-1);if(x+1<width)visit(i+1);if(i>=width)visit(i-width);if(i+width<size)visit(i+width);}
  if(tail>=1024)for(let i=0;i<tail;i++)state[queue[i]]=3;
 }
 const sx=spec.width/width,sy=spec.height/height,rand=randomFor(spec.id),candidates=[];
 const step=36,cols=Math.ceil(spec.width/step),rows=Math.ceil(spec.height/step);
 for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
  const x=(col+.2+rand()*.6)*step,y=(row+.2+rand()*.6)*step;
  const type=rand()<.16?'star':'ripple',w=type==='star'?9+rand()*3:14+rand()*8,h=type==='star'?w:2.4+rand()*1.2;
  const left=Math.floor((x-w*.56-1)/sx),right=Math.ceil((x+w*.56+1)/sx),top=Math.floor((y-h*.56-1)/sy),bottom=Math.ceil((y+h*.56+1)/sy);
  if(left<0||right>=width||top<0||bottom>=height)continue;
  let safe=true;for(let py=top;py<=bottom&&safe;py++)for(let px=left;px<=right;px++)if(state[py*width+px]!==3){safe=false;break;}
  if(safe)candidates.push({x,y,type,width:w,height:h,duration:3600+rand()*2600,delay:-rand()*6200,strength:.78+rand()*.18,nativeFootprint:[left,top,right,bottom]});
 }
 const target=Math.min(8,Math.max(2,Math.floor(spec.width*spec.height/130000))),selected=[];
 if(candidates.length)selected.push(candidates[Math.floor(rand()*candidates.length)]);
 // Spatial coverage also represents narrow streams, rather than weighting
 // every highlight toward the largest open-ocean part of a painting.
 while(selected.length<target){
  let best=null,distance=70*70;
  for(const p of candidates){const nearest=Math.min(...selected.map(q=>(p.x-q.x)**2+(p.y-q.y)**2));if(nearest>distance){distance=nearest;best=p;}}
  if(!best)break;selected.push(best);
 }
 return selected;
}

/** Each painting owns its water effects in the same DOM order as its pixels.
 * Later land paintings cover earlier glints. Ordinary CSS opacity/transform
 * supplies the animation; this adds no renderer, timer or animation loop. */
export function paintingWaterOwner(host){
 const doc=host.ownerDocument,entries=[],enabled=!host.classList.contains('map-copy');
 const media=enabled?doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)'):null;
 let view=null,modal=true,destroyed=false;
 const sync=()=>{
  if(destroyed)return;
  const reduced=Boolean(media?.matches),hidden=Boolean(doc.hidden);
  const bounds=view?{left:-view.x/view.scale-80,top:-view.y/view.scale-80,right:(view.width-view.x)/view.scale+80,bottom:(view.height-view.y)/view.scale+80}:null;
  for(const e of entries){
   const s=e.spec,outside=!bounds||s.left>=bounds.right||s.left+s.width<=bounds.left||s.top>=bounds.bottom||s.top+s.height<=bounds.top;
   const nextHidden=hidden||reduced||outside;if(e.node.hidden!==nextHidden)e.node.hidden=nextHidden;
   const paused=modal||hidden||reduced||outside;if(paused!==e.paused){e.paused=paused;e.node.classList.toggle('is-paused',paused);}
  }
 };
 if(enabled){doc.addEventListener('visibilitychange',sync);if(media?.addEventListener)media.addEventListener('change',sync);else media?.addListener?.(sync);}
 return{
  add(p){
   if(!enabled||destroyed||!p.waterGlints?.length)return;
   if(![...doc.querySelectorAll('link[data-water-shimmer-style]')].some(e=>e.href===STYLE_URL)){const e=doc.createElement('link');e.rel='stylesheet';e.href=STYLE_URL;e.dataset.waterShimmerStyle='';doc.head?.append(e);}
   const s=p.spec,node=doc.createElement('div');node.className='sz-water-shimmer is-paused';node.dataset.waterPainting=s.id;node.setAttribute('aria-hidden','true');node.setAttribute('role','presentation');
   Object.assign(node.style,{inset:'auto',left:s.left+'px',top:s.top+'px',width:s.width+'px',height:s.height+'px',zIndex:'auto',contain:'paint'});
   for(const [index,point]of p.waterGlints.entries()){
    const glint=doc.createElement('span');glint.className='sz-water-glint is-'+point.type;glint.dataset.waterGlintIndex=String(index);
    Object.assign(glint.style,{left:point.x/s.width*100+'%',top:point.y/s.height*100+'%',width:point.width+'px',height:point.height+'px'});
    glint.style.setProperty('--glint-duration',point.duration+'ms');glint.style.setProperty('--glint-delay',point.delay+'ms');glint.style.setProperty('--glint-strength',String(point.strength));node.append(glint);
   }
   host.append(node);entries.push({node,spec:s,points:p.waterGlints,paused:true});sync();
  },
  update(state={}){view=state.view||null;modal=Boolean(state.modal);sync();},
  inspect(){return{kind:'painting-owned CSS water glints',enabled,paintings:entries.map(e=>({id:e.spec.id,paused:e.paused,hidden:e.node.hidden,positions:e.points.map(p=>({...p,world:[p.x+e.spec.left,p.y+e.spec.top]}))})),animationOwner:'existing CSS opacity and transform; no loop or timer'};},
  dispose(){if(destroyed)return;destroyed=true;entries.forEach(e=>e.node.remove());if(enabled){doc.removeEventListener('visibilitychange',sync);if(media?.removeEventListener)media.removeEventListener('change',sync);else media?.removeListener?.(sync);}}
 };
}
