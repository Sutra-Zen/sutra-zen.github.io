import {prepareScenery,mountScenery} from '../earth-roads/scenery.js?v=world-earth-roads-1';
import {mountNorthernScenery} from '../earth-roads/northern-scenery.js?v=world-earth-roads-1';
import {prepareWorldOcean} from '../earth-roads/ocean-material.js?v=world-earth-roads-1';
import {preparedEarthSource} from '../earth-roads/paint.js?v=world-earth-roads-1';
import {earthRoadSource,retainRoadForeground} from '../earth-roads/material.js?v=world-earth-roads-1';
import {mountSandseaMirrors} from '../sandsea/mirror-art.js?v=world-earth-roads-1';
import {replacesBridgeForeground} from './unified-bridge-art.js?v=visible-bridge-2';
import {CONTINUOUS_LAYOUT as L,CONTINUOUS_SCENE as C,sourcePiece,sourceToAtlas} from './layout.js?v=continuous-world-1';
import {NORTHSEA_PEAK_COLUMNS} from '../northsea/layout.js?v=northern-sea-row-2';
import {mountNorthseaChart,mountNorthseaPeaks} from '../northsea/chart-art.js?v=world-earth-roads-1';
import {createWaterShimmer} from '../water-shimmer.js?v=continuous-world-1';
import {createAmbientDrift} from '../ambient-drift.js?v=peninsula-journey-1';
import {rememberRegionVisit} from '../regions.js?v=continuous-world-1';
import {WISDOM_SCENE} from '../wisdom/terrain.js?v=continuous-world-1';
import {BAMBOO_SCENE} from '../bamboo/terrain.js?v=peninsula-journey-1';
import {EFFORT_SCENE} from '../effort/terrain.js?v=peninsula-journey-1';
import {SANDSEA_SCENE} from '../sandsea/terrain.js?v=half-mirrors-1';
import {FJORD_SCENE} from '../fjord/terrain.js?v=northern-sea-row-2';
import {PENINSULA_SCENE} from '../peninsula/terrain.js?v=unified-effort-bridge-1';
import {NORTHSEA_SCENE} from '../northsea/terrain.js?v=northern-sea-row-2';
import {WISDOM_OCCLUDERS,occluderClipPath as wisdomClip} from '../wisdom/occlusion.js?v=continuous-world-1';
import {BAMBOO_OCCLUDERS,occluderClipPath as bambooClip} from '../bamboo/occlusion.js?v=peninsula-journey-1';
import {EFFORT_OCCLUDERS,occluderClipPath as effortClip} from '../effort/occlusion.js?v=peninsula-journey-1';
import {SANDSEA_OCCLUDERS,occluderClipPath as sandseaClip} from '../sandsea/occlusion.js?v=half-mirrors-1';
import {FJORD_OCCLUDERS,occluderClipPath as fjordClip} from '../fjord/occlusion.js?v=peninsula-journey-1';
import {PENINSULA_OCCLUDERS,occluderClipPath as peninsulaClip} from '../peninsula/occlusion.js?v=peninsula-journey-1';
import {NORTHSEA_OCCLUDERS,occluderClipPath as northseaClip} from '../northsea/occlusion.js?v=northern-sea-row-2';
const url=path=>new URL(path,import.meta.url).href;
const SOURCE_SPECS={
 wisdom:{scene:WISDOM_SCENE,art:earthRoadSource('wisdom'),occluders:WISDOM_OCCLUDERS,clip:wisdomClip,title:'智慧王都'},
 bamboo:{scene:BAMBOO_SCENE,art:earthRoadSource('bamboo'),occluders:BAMBOO_OCCLUDERS,clip:bambooClip,title:'禪定竹林'},
 effort:{scene:EFFORT_SCENE,art:earthRoadSource('effort'),occluders:EFFORT_OCCLUDERS,clip:effortClip,title:'精進平原'},
 sandsea:{scene:SANDSEA_SCENE,art:earthRoadSource('sandsea'),occluders:SANDSEA_OCCLUDERS,clip:sandseaClip,title:'正念沙海'},
 fjord:{scene:FJORD_SCENE,art:earthRoadSource('fjord'),occluders:FJORD_OCCLUDERS,clip:fjordClip,title:'淨信峽灣'},
 peninsula:{scene:PENINSULA_SCENE,art:earthRoadSource('peninsula'),occluders:PENINSULA_OCCLUDERS,clip:peninsulaClip,title:'八正道半島'},
 northsea:{scene:NORTHSEA_SCENE,art:earthRoadSource('northsea'),occluders:NORTHSEA_OCCLUDERS,clip:northseaClip,title:'北境之海'},
};
const EXTRA=[];
const rect=(e,r)=>Object.assign(e.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
const overlaps=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
const polylineLength=points=>points.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p.x-points[i].x,p.y-points[i].y),0);

/** One world with individually retained native paintings. No bitmap atlas or
 * giant WebGL texture is built. Only nearby chunks animate; both views share
 * the browser's decoded source images and the North Sea's prepared alpha. */
export async function mountContinuousArtwork({worldHost,overviewHost,terrain}={}){
 const doc=worldHost.ownerDocument,images=new Map();let loaded=0;
 const ocean=await prepareWorldOcean(doc);
 const SPECS=Object.fromEntries(await Promise.all(Object.entries(SOURCE_SPECS).map(async([id,s])=>{const paint=await preparedEarthSource(doc,id);return[id,{...s,art:paint.url,nativeBridges:paint.nativeBridges}];})));
 await Promise.all([...new Set([...Object.values(SPECS).map(s=>s.art),...EXTRA.map(url)])].map(async src=>{
  const image=new Image();image.src=src;await image.decode();if(!image.naturalWidth)throw Error('山海地景尚未準備好。');images.set(src,image);
  const copy=doc.querySelector('#wisdom-loading p');if(copy)copy.textContent='地景準備中 '+(++loaded)+' / '+new Set([...Object.values(SPECS).map(s=>s.art),...EXTRA.map(url)]).size;
 }));
 const templates=[doc.createElement('div'),doc.createElement('div')];for(const host of templates)Object.assign(host.style,{width:NORTHSEA_SCENE.width+'px',height:NORTHSEA_SCENE.height+'px'});
 const north=await mountNorthseaChart({worldHost:templates[0],overviewHost:templates[1],scene:NORTHSEA_SCENE});
 const scenery=await prepareScenery(doc);
 const pieces=[],foreground=[],patches=[],seams=[],waters=[],copies=[];let ambient=null,regionId=null,disposed=false,lastView=null,lastProgress=null;
 const makeCopy=async(parent,map)=>{
  const root=doc.createElement('div');root.className='continuous-art'+(map?' map-copy':'');root.style.width=C.width+'px';root.style.height=C.height+'px';root.style.backgroundImage='url("'+ocean.url+'")';parent.append(root);copies.push(root);
  patches.push(await mountNorthernScenery({host:root,space:'atlas'}));
  patches.push(await mountNorthseaPeaks({host:root,space:'atlas'}));
  for(const p of L.pieces){
   const spec=SPECS[p.regionId],outer=doc.createElement('div'),content=doc.createElement('div');outer.className='continuous-piece';outer.dataset.region=p.regionId;outer.dataset.piece=p.id;rect(outer,p.atlasRect);
   content.className='continuous-piece-content';rect(content,{left:-p.sourceRect.left,top:-p.sourceRect.top,width:spec.scene.width,height:spec.scene.height});
   if(p.regionId==='northsea'){
    const chart=templates[map?1:0].querySelector('.northsea-chart').cloneNode(true);
    for(const node of chart.querySelectorAll('.northsea-chart-water,.northsea-chart-northern-fill,.northsea-chart-coast,.northsea-chart-northern-scenery,.northsea-chart-snow-fragment'))node.remove();chart.style.background='transparent';content.append(chart);
   }else if(p.regionId!=='peninsula')content.style.backgroundImage='url("'+spec.art+'")';
   outer.append(content);root.append(outer);pieces.push({outer,p,map,content});
   if(!map){
    const water=createWaterShimmer({host:content,scene:spec.scene,region:p.regionId});waters.push({water,outer,p});
    const layer=doc.createElement('div');layer.className='continuous-piece';rect(layer,p.atlasRect);layer.style.zIndex='3';worldHost.append(layer);
    if(p.regionId==='peninsula'){layer.style.overflow='visible';layer.style.contain='none';}
    for(const o of spec.occluders.filter(o=>o.enabled!==false&&retainRoadForeground(p.regionId,o)&&!(p.regionId==='bamboo'&&o.id==='west-exit-front-bamboo-cane')&&!(p.regionId==='peninsula'&&o.id==='east-market-low-eave')&&!replacesBridgeForeground(p.regionId,p.id,o)&&sourcePiece(p.regionId,o.foot)?.id===p.id)){
     const e=doc.createElement('div');e.className='continuous-occluder';e.dataset.occluder=p.regionId+':'+o.id;
     rect(e,{left:-p.sourceRect.left,top:-p.sourceRect.top,width:spec.scene.width,height:spec.scene.height});
     Object.assign(e.style,{backgroundImage:p.regionId==='peninsula'?'none':'url("'+spec.art+'")',backgroundSize:(o.artSize?.width||spec.scene.width)+'px '+(o.artSize?.height||spec.scene.height)+'px',backgroundPosition:(o.artOffset?.x||0)+'px '+(o.artOffset?.y||0)+'px',clipPath:spec.clip(o)});
     if(p.regionId==='sandsea'&&(o.artOffset||o.artSize)){
      e.style.backgroundImage='url("'+url('../sandsea/assets/sand-sea-region.png')+'")';
     }else if(!o.artOffset&&!o.artSize){
      const points=[o.polygon,...(o.islands||[])].flat(),box={left:Math.min(...points.map(v=>v[0]))+p.offset.x,right:Math.max(...points.map(v=>v[0]))+p.offset.x,top:Math.min(...points.map(v=>v[1]))+p.offset.y,bottom:Math.max(...points.map(v=>v[1]))+p.offset.y};
      const candidates=[...scenery].reverse().filter(({spec:s})=>p.regionId==='peninsula'?s.id==='peninsula-head-'+p.id:overlaps(box,{...s,right:s.left+s.width,bottom:Math.min(s.top+s.height,s.maxY??Infinity)}));
      if(candidates.length){const fallback=p.regionId==='peninsula'?[]:['url("'+spec.art+'")'],sizes=p.regionId==='peninsula'?[]:[spec.scene.width+'px '+spec.scene.height+'px'],positions=p.regionId==='peninsula'?[]:['0 0'];e.style.backgroundImage=candidates.map(a=>'url("'+a.url+'")').concat(fallback).join(',');e.style.backgroundSize=candidates.map(a=>a.spec.width+'px '+a.spec.height+'px').concat(sizes).join(',');e.style.backgroundPosition=candidates.map(a=>(a.spec.left-p.offset.x)+'px '+(a.spec.top-p.offset.y)+'px').concat(positions).join(',');}
     }
     if(o.opacity!==undefined)e.style.opacity=String(o.opacity);layer.append(e);
     const pts=[o.polygon,...(o.islands||[])].flat(),bounds={left:Math.min(...pts.map(v=>v[0]))+p.offset.x,right:Math.max(...pts.map(v=>v[0]))+p.offset.x,top:Math.min(...pts.map(v=>v[1]))+p.offset.y,bottom:Math.max(...pts.map(v=>v[1]))+p.offset.y};
     const fp=sourceToAtlas(p.regionId,o.foot),height=o.height??0,z=(fp.y/24+height*Math.cos(Math.PI/4))/Math.sin(Math.PI/4);foreground.push({e,layer,p,bounds,depth:z*Math.cos(Math.PI/4)+height*Math.sin(Math.PI/4)});
    }
   }
  }
  const sceneryLayer=await mountScenery({host:root,paintings:scenery.filter(p=>!p.spec.afterTimber&&!p.spec.peakGroup)});patches.push(sceneryLayer);
  const sandPiece=L.pieces.find(p=>p.regionId==='sandsea'),mirrorHost=doc.createElement('div');
  Object.assign(mirrorHost.style,{position:'absolute',left:sandPiece.offset.x+'px',top:sandPiece.offset.y+'px',width:SANDSEA_SCENE.width+'px',height:SANDSEA_SCENE.height+'px'});root.append(mirrorHost);const mirrors=await mountSandseaMirrors({worldHost:mirrorHost,scene:SANDSEA_SCENE,clearGround:false});if(mirrors)patches.push(mirrors);
  // The new complete timber landing and peninsula headland overlap on open
  // planks. The former sea-coloured masked bridge is no longer composited.
  patches.push(await mountScenery({host:root,paintings:scenery.filter(p=>p.spec.afterTimber&&!p.spec.peakGroup)}));
  for(const peak of NORTHSEA_PEAK_COLUMNS){const p=sourceToAtlas('northsea',{x:peak.x*1.25,y:peak.y*1.25}),label=doc.createElement('span');label.className='continuous-peak-name';label.textContent=peak.label;label.dataset.sourceLandmark=peak.id;Object.assign(label.style,{position:'absolute',left:p.x+'px',top:p.y+'px',fontSize:map?'86px':'15px',transform:'translate(-50%,-50%)',color:'#284459',textShadow:'0 1px 3px #fff',whiteSpace:'nowrap',fontWeight:'700'});root.append(label);}
  if(map){
   for(const id of ['fjord','sandsea','effort','bamboo','wisdom','peninsula','northsea']){
    const own=L.pieces.filter(p=>p.regionId===id),x=own.reduce((s,p)=>s+p.atlasRect.left+p.atlasRect.width/2,0)/own.length,y=id==='northsea'?320:id==='peninsula'?4300:Math.min(...own.map(p=>p.atlasRect.top))+80;
    const label=doc.createElement('span');label.className='continuous-region-name';label.textContent=SPECS[id].title;label.style.left=x+'px';label.style.top=y+'px';root.append(label);
   }
  }
  return root;
 };
 const world=await makeCopy(worldHost,false),map=await makeCopy(overviewHost,true);
 const fitMap=()=>{map.style.transform='scale('+(overviewHost.clientWidth/C.width)+')';};
 const observer=new ResizeObserver(fitMap);observer.observe(overviewHost);fitMap();
 function update({position,view,modal=false,progress}={}){
  if(disposed||!position||!view)return;lastView={...view};lastProgress=progress;
  const margin=300,bounds={left:-view.x/view.scale-margin,top:-view.y/view.scale-margin,right:(view.width-view.x)/view.scale+margin,bottom:(view.height-view.y)/view.scale+margin};
  for(const item of pieces)if(!item.map)item.outer.style.visibility=overlaps(item.p.atlasRect,bounds)?'visible':'hidden';
  for(const item of waters)item.water.setPaused(modal||!overlaps(item.p.atlasRect,bounds));
  const depth=position.z*Math.cos(Math.PI/4)+position.y*Math.sin(Math.PI/4);
  for(const o of foreground)o.e.hidden=depth>=o.depth||!overlaps(o.bounds,bounds);
  const next=terrain.locate?.(position)?.regionId||terrain.sample(position.x,position.z,{radius:0}).regionId;
  if(next&&next!==regionId){regionId=next;ambient?.destroy();ambient=createAmbientDrift({host:doc.querySelector('#wisdom-stage'),region:regionId});rememberRegionVisit(regionId,progress);const title=doc.querySelector('.wisdom-task>p:first-child');if(title)title.textContent='繪本山海・'+(SPECS[regionId]?.title||'山海之路');}
  ambient?.setPaused(modal);for(const p of patches)p.update?.({position,view,modal,progress});
 }
 return{update,inspect:()=>({version:C.version,kind:'single continuous world, rigid native artwork chunks',size:{width:C.width,height:C.height},copies:2,loadedImages:images.size,currentRegion:regionId,visibleChunks:pieces.filter(p=>!p.map&&p.outer.style.visibility!=='hidden').map(p=>p.p.regionId+':'+p.p.id),chunks:L.pieces.length,connections:terrain.connections?.length,sourceScale:L.sourceScale,northsea:north.inspect(),wisdomBridges:SPECS.wisdom.nativeBridges??null,water:waters.map(w=>w.water.inspect()),ambient:ambient?.inspect()??null,bridgePatches:patches.map(p=>p.inspect?.()),rendererOwner:'original single traveller',view:lastView,disposed}),dispose(){if(disposed)return;disposed=true;observer.disconnect();ambient?.destroy();waters.forEach(w=>w.water.destroy());patches.forEach(p=>p.dispose?.());north.dispose();copies.forEach(c=>c.remove());new Set(foreground.map(f=>f.layer)).forEach(e=>e.remove());images.clear();}};
}
