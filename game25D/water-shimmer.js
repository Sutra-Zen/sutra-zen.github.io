// Small, intermittent highlights on the two regional paintings. No scene,
// animation loop, timers, reading state or save writes are created here.
const STYLE_URL=new URL('./water-shimmer.css?v=bamboo-water-ui-1',import.meta.url).href;
const REGIONS={
 wisdom:{width:1964,height:801,areas:[
  {id:'inner-lake',count:16,polygon:[[360,270],[700,260],[760,285],[735,315],[805,345],[850,365],[855,420],[810,445],[735,455],[650,445],[600,430],[540,425],[490,430],[450,430],[410,410],[380,380],[350,340]],exclude:[[[575,309],[628,302],[672,306],[714,304],[742,319],[737,342],[696,350],[657,341],[615,335],[575,325]],[[324,376],[377,369],[424,372],[462,386],[489,402],[474,416],[434,411],[390,402],[348,400]],[[780,361],[811,354],[850,357],[876,371],[884,390],[849,399],[807,392],[780,377]],[[432,439],[494,426],[538,418],[572,424],[601,448],[600,486],[559,508],[491,502],[441,471]],[[754,252],[813,249],[855,273],[857,300],[829,316],[775,316],[741,299]]]},
  {id:'open-sea',count:4,polygon:[[1855,325],[1964,305],[1964,790],[1830,790],[1825,698],[1842,620],[1830,552],[1850,478],[1835,407]],exclude:[]},
 ]},
 bamboo:{width:1672,height:941,areas:[
  {id:'upper-stream',count:2,anchors:[[710,323,6],[734,320,6]],polygon:[[695,314],[746,310],[743,326],[735,338],[716,338],[698,331]],exclude:[]},
  {id:'middle-stream',count:5,polygon:[[624,469],[654,462],[682,479],[704,505],[709,531],[723,553],[709,569],[683,552],[657,540],[625,517],[612,497]],exclude:[[[628,475],[651,469],[664,478],[660,491],[640,494],[626,485]]]},
  {id:'lower-pool',count:6,polygon:[[380,768],[435,760],[500,742],[575,741],[636,720],[668,725],[685,746],[661,772],[625,794],[605,817],[566,840],[516,859],[465,872],[411,884],[363,883],[334,872],[348,844],[367,810]],exclude:[[[264,645],[320,636],[420,658],[495,697],[501,724],[472,741],[418,743],[354,729],[303,708],[273,684]],[[233,794],[300,795],[351,828],[329,861],[269,857],[231,831]],[[401,802],[456,793],[489,803],[477,829],[441,838],[413,824]],[[568,818],[608,791],[652,778],[700,790],[731,820],[729,856],[691,877],[639,890],[595,873],[570,849]],[[503,773],[521,766],[535,773],[531,785],[512,790],[501,782]]]},
  {id:'right-upper-cascade',count:1,anchors:[[1338,308,5.5]],polygon:[[1324,301],[1350,302],[1363,307],[1354,314],[1330,315],[1319,310]],exclude:[]},
  {id:'right-lower-cascade',count:2,anchors:[[1242,473,6],[1262,473,6]],polygon:[[1229,466],[1264,465],[1274,470],[1269,481],[1247,485],[1229,479]],exclude:[]},
 ]},
};
function freeze(value){if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.freeze(value);for(const child of Object.values(value))freeze(child);}return value;}
freeze(REGIONS);
function inside(p,polygon){let yes=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const a=polygon[i],b=polygon[j];if((a[1]>p.y)!==(b[1]>p.y)&&p.x<(b[0]-a[0])*(p.y-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;}
function edgeDistance(p,polygon){let min=Infinity;for(let i=0;i<polygon.length;i++){const a=polygon[i],b=polygon[(i+1)%polygon.length],dx=b[0]-a[0],dy=b[1]-a[1],length=dx*dx+dy*dy,t=length?Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.y-a[1])*dy)/length)):0;min=Math.min(min,Math.hypot(p.x-a[0]-dx*t,p.y-a[1]-dy*t));}return min;}
// The enclosing circle includes every corner at the largest animated scale,
// plus one native pixel for antialiasing. Thus no highlight can cross a shore
// or excluded boat/leaf/rock edge, without a large animated clipping surface.
function fits(p,area){return inside(p,area.polygon)&&edgeDistance(p,area.polygon)>=p.radius&&!(area.exclude||[]).some(hole=>inside(p,hole)||edgeDistance(p,hole)<p.radius);}
function random(seed){let value=seed>>>0;return()=>{value=(Math.imul(value,1664525)+1013904223)>>>0;return value/4294967296;};}
const layouts=new Map();
function layoutFor(region){
 if(layouts.has(region))return layouts.get(region);
 const data=Object.hasOwn(REGIONS,region)?REGIONS[region]:null;if(!data)return null;
 const rand=random(region==='wisdom'?371241:624130),points=[];
 for(const area of data.areas){
  const xs=area.polygon.map(p=>p[0]),ys=area.polygon.map(p=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);let accepted=0;
  function addPoint(x,y,size){
   const p={area:area.id,x,y,size,radius:size*Math.SQRT2*.5*1.12+1};
   if(!fits(p,area)||points.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<Math.max(20,p.radius+q.radius+8)))return false;
   p.duration=5600+rand()*4000;p.delay=-rand()*p.duration;p.strength=.4+rand()*.22;points.push(p);accepted++;return true;
  }
  for(const anchor of area.anchors||[])if(accepted<area.count)addPoint(...anchor);
  for(let attempt=0;attempt<3000&&accepted<area.count;attempt++)addPoint(minX+rand()*(maxX-minX),minY+rand()*(maxY-minY),5.5+rand()*4.5);
 }
 const layout=freeze({...data,points});layouts.set(region,layout);return layout;
}
const noEffect=(region,reason)=>Object.freeze({destroy(){},setPaused(){},inspect:()=>({region,particleCount:0,areaCount:0,active:false,paused:true,reducedMotion:false,hidden:true,destroyed:false,reason,positions:[]})});
export function createWaterShimmer({host,scene,region}={}){
 const layout=layoutFor(region);
 if(!layout)return noEffect(region,'unknown-region');
 const doc=host?.ownerDocument;
 if(!host?.append||!doc?.createElement)return noEffect(region,'missing-host');
 const scale=Number(scene?.sourceScale),width=Number(scene?.artworkWidth),height=Number(scene?.artworkHeight);
 if(!(Number.isFinite(scale)&&scale>0&&width===layout.width&&height===layout.height&&scene.width===width*scale&&scene.height===height*scale))return noEffect(region,'scene-size');
 if(![...doc.querySelectorAll('link[data-water-shimmer-style]')].some(link=>link.href===STYLE_URL)){const link=doc.createElement('link');link.rel='stylesheet';link.href=STYLE_URL;link.dataset.waterShimmerStyle='';doc.head?.append(link);}
 const root=doc.createElement('div');root.className='sz-water-shimmer';root.dataset.waterRegion=region;root.setAttribute('aria-hidden','true');root.setAttribute('role','presentation');
 for(const point of layout.points){const glint=doc.createElement('span');glint.className='sz-water-glint';glint.style.left=point.x/layout.width*100+'%';glint.style.top=point.y/layout.height*100+'%';glint.style.width=point.size*scale+'px';glint.style.height=point.size*scale+'px';glint.style.setProperty('--glint-duration',point.duration+'ms');glint.style.setProperty('--glint-delay',point.delay+'ms');glint.style.setProperty('--glint-strength',String(point.strength));root.append(glint);}
 host.append(root);
 const media=doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');let destroyed=false,requestedPause=false,paused=null,reduced=false;
 function sync(){if(destroyed)return;reduced=Boolean(media?.matches);const next=requestedPause||Boolean(doc.hidden)||reduced;root.hidden=Boolean(doc.hidden)||reduced;if(next!==paused){paused=next;root.classList.toggle('is-paused',paused);}}
 doc.addEventListener('visibilitychange',sync);
 if(media?.addEventListener)media.addEventListener('change',sync);else media?.addListener?.(sync);
 sync();
 return Object.freeze({
  setPaused(value){if(destroyed)return;const next=Boolean(value);if(next!==requestedPause){requestedPause=next;sync();}},
  destroy(){if(destroyed)return;destroyed=true;doc.removeEventListener('visibilitychange',sync);if(media?.removeEventListener)media.removeEventListener('change',sync);else media?.removeListener?.(sync);root.remove();},
  inspect(){return{region,particleCount:destroyed?0:layout.points.length,areaCount:layout.areas.length,active:!destroyed&&!paused,paused:destroyed||Boolean(paused),reducedMotion:reduced,hidden:destroyed||root.hidden,destroyed,nativeSize:[layout.width,layout.height],positions:destroyed?[]:layout.points,waterAreas:layout.areas,animationOwner:'CSS opacity and transform only; no loop or timer'};},
 });
}
