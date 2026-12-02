// Sparse, viewport-based regional atmosphere. The scene owns modal pauses;
// CSS owns motion. This module never advances a clock or writes player state.
const STYLE_URL=new URL('./ambient-drift.css?v=peninsula-ambient-1',import.meta.url).href;
const REGIONS=Object.freeze({
 wisdom:Object.freeze({type:'petal',count:20,seed:250731}),
 effort:Object.freeze({type:'petal',count:24,seed:612049}),
 bamboo:Object.freeze({type:'leaf',count:18,seed:484137}),
 sandsea:Object.freeze({type:'sand',count:22,seed:731663}),
});
const PALETTES=Object.freeze({
 petal:Object.freeze([['#ffe9f0','#f6a5c1','#d7769b'],['#ffe2ed','#ef9cb7','#d56c98'],['#fff0f4','#f4bad0','#e38daa']].map(Object.freeze)),
 leaf:Object.freeze([['#d4dc9a','#96b650','#648b35'],['#dde2a6','#afbf61','#7b943d'],['#c6d691','#88a851','#5f8039']].map(Object.freeze)),
});
const layouts=new Map();
function random(seed){let value=seed>>>0;return()=>{value=(Math.imul(value,1664525)+1013904223)>>>0;return value/4294967296;};}
function freeze(value){if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.freeze(value);for(const child of Object.values(value))freeze(child);}return value;}
function layoutFor(region){
 if(typeof region!=='string'||!Object.hasOwn(REGIONS,region))return null;
 if(layouts.has(region))return layouts.get(region);
 const spec=REGIONS[region],rand=random(spec.seed),sand=spec.type==='sand',leaf=spec.type==='leaf',particles=[];
 for(let i=0;i<spec.count;i++){
  const variant=Math.floor(rand()*3),phase=(i*.61803398875+rand()*.18)%1;
  const duration=sand?8200+rand()*7000:leaf?14000+rand()*10000:17500+rand()*11000;
  const travelX=sand?112+rand()*32:leaf?17+rand()*22:14+rand()*23;
  const travelY=sand?-11+rand()*15:128;
  const width=sand?30+rand()*38:leaf?11+rand()*7:7.5+rand()*6;
  const height=sand?2.2+rand()*2.6:leaf?width*(.27+rand()*.12):width*(.65+rand()*.18);
  const angle=sand?-11+rand()*8:rand()*360,turn=leaf?200+rand()*230:160+rand()*200;
  particles.push({id:region+'-'+i,type:spec.type,variant,
   x:sand?-108+i/spec.count*116+rand()*7:-27+i/spec.count*119+rand()*10,y:sand?12+rand()*84:0,
   width,height,duration,delay:-phase*duration,flutterDuration:3500+rand()*4800,flutterDelay:-rand()*7000,
   travelX,travelY,x1:travelX*.29+(sand?0:2.5),x2:travelX*.57-(sand?0:2),x3:travelX*.79+(sand?0:1.5),
   angle,angleMid:angle+turn*.48,angleEnd:angle+turn,strength:sand?.24+rand()*.16:.52+rand()*.25,
   colors:sand?null:PALETTES[spec.type][variant],
  });
 }
 const layout=freeze({region,...spec,particles});layouts.set(region,layout);return layout;
}
const noEffect=(region,reason)=>Object.freeze({setPaused(){},destroy(){},inspect:()=>({region,type:null,particleCount:0,active:false,paused:true,reducedMotion:false,hidden:true,destroyed:false,reason,positions:[],descriptors:[],coordinateSpace:'viewport'})});

export function createAmbientDrift({host,region}={}){
 const layout=layoutFor(region);if(!layout)return noEffect(region,'unknown-region');
 const doc=host?.ownerDocument;if(!host?.append||!doc?.createElement)return noEffect(region,'missing-host');
 if(![...doc.querySelectorAll('link[data-ambient-drift-style]')].some(link=>link.href===STYLE_URL)){
  const link=doc.createElement('link');link.rel='stylesheet';link.href=STYLE_URL;link.dataset.ambientDriftStyle='';doc.head?.append(link);
 }
 const root=doc.createElement('div');root.className='sz-ambient-drift is-'+layout.type;root.dataset.ambientRegion=region;
 root.setAttribute('aria-hidden','true');root.setAttribute('role','presentation');
 for(const p of layout.particles){
  const particle=doc.createElement('span'),fragment=doc.createElement('i');
  particle.className='sz-ambient-particle variant-'+p.variant;fragment.className='sz-ambient-fragment';
  Object.assign(particle.style,{left:p.x+'%',top:p.y+'%',width:p.width+'px',height:p.height+'px'});
  for(const [name,value]of Object.entries({duration:p.duration+'ms',delay:p.delay+'ms','flutter-duration':p.flutterDuration+'ms','flutter-delay':p.flutterDelay+'ms',strength:p.strength,'travel-x':p.travelX+'vw','travel-y':p.travelY+'vh',x1:p.x1+'vw',x2:p.x2+'vw',x3:p.x3+'vw',angle:p.angle+'deg','angle-mid':p.angleMid+'deg','angle-end':p.angleEnd+'deg'}))particle.style.setProperty('--ambient-'+name,String(value));
  if(p.colors)for(const [index,name]of ['light','color','shade'].entries())particle.style.setProperty('--ambient-'+name,p.colors[index]);
  particle.append(fragment);root.append(particle);
 }
 host.append(root);
 const media=doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');let destroyed=false,requestedPause=false,paused=null,reduced=Boolean(media?.matches);
 function sync(){if(destroyed)return;const next=requestedPause||Boolean(doc.hidden)||reduced;root.hidden=Boolean(doc.hidden)||reduced;if(next!==paused){paused=next;root.classList.toggle('is-paused',paused);}}
 function motionChange(event){reduced=typeof event?.matches==='boolean'?event.matches:Boolean(media?.matches);sync();}
 doc.addEventListener('visibilitychange',sync);
 if(media?.addEventListener)media.addEventListener('change',motionChange);else media?.addListener?.(motionChange);
 sync();
 return Object.freeze({
  setPaused(value){if(destroyed)return;const next=Boolean(value);if(next!==requestedPause){requestedPause=next;sync();}},
  destroy(){if(destroyed)return;destroyed=true;doc.removeEventListener('visibilitychange',sync);if(media?.removeEventListener)media.removeEventListener('change',motionChange);else media?.removeListener?.(motionChange);root.remove();},
  inspect(){return{region,type:layout.type,particleCount:destroyed?0:layout.particles.length,active:!destroyed&&!paused,paused:destroyed||Boolean(paused),reducedMotion:reduced,hidden:destroyed||root.hidden,destroyed,positions:destroyed?[]:layout.particles,descriptors:destroyed?[]:layout.particles,coordinateSpace:'viewport',animationOwner:'CSS transform and opacity only; no loop or timer'};},
 });
}
