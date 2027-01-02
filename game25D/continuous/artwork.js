import {prepareScenery,mountScenery} from '../earth-roads/scenery.js?v=title-north-books-1';
import {mountNorthernScenery} from '../earth-roads/northern-scenery.js?v=title-north-books-1';
import {prepareWorldOcean} from '../earth-roads/ocean-material.js?v=title-north-books-1';
import {preparedEarthSource} from '../earth-roads/paint.js?v=title-north-books-1';
import {earthRoadSource,retainRoadForeground} from '../earth-roads/material.js?v=title-north-books-1';
import {mountSandseaMirrors} from '../sandsea/mirror-art.js?v=title-north-books-1';
import {replacesBridgeForeground} from './unified-bridge-art.js?v=visible-bridge-2';
import {CONTINUOUS_LAYOUT as L,CONTINUOUS_SCENE as C,sourcePiece,sourceToAtlas} from './layout.js?v=continuous-world-1';
import {BOARDING_BOAT_ICON_SVG,getContinuousBoardingMarkers} from './display-landmarks.js?v=title-north-books-1';
import {NATIVE_TREE_FOREGROUNDS,nativeTreeForegroundGeometry} from './native-tree-foreground.js?v=title-north-books-1';
import {mountNorthseaChart,mountNorthseaPeaks} from '../northsea/chart-art.js?v=title-north-books-1';
import {createWaterShimmer} from '../water-shimmer.js?v=continuous-world-1';
import {createAmbientDrift} from '../ambient-drift.js?v=peninsula-journey-1';
import {rememberRegionVisit} from '../regions.js?v=title-north-books-1';
import {getRegionExitLabelPlacement} from '../region-wayfinding.js?v=edge-wayfinding-1';
import {WISDOM_SCENE} from '../wisdom/terrain.js?v=continuous-world-1';
import {BAMBOO_SCENE} from '../bamboo/terrain.js?v=peninsula-journey-1';
import {EFFORT_SCENE} from '../effort/terrain.js?v=peninsula-journey-1';
import {SANDSEA_SCENE} from '../sandsea/terrain.js?v=half-mirrors-1';
import {FJORD_SCENE} from '../fjord/terrain.js?v=northern-sea-row-2';
import {PENINSULA_SCENE} from '../peninsula/terrain.js?v=unified-effort-bridge-1';
import {NORTHSEA_SCENE} from '../northsea/terrain.js?v=title-north-books-1';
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
 // Late complete-object contexts must own the same pixels in the background
 // and in foreground cutouts, including the tree beside the timber landing.
 const scenery=(await prepareScenery(doc)).sort((a,b)=>(a.spec.ownerLayerOrder??0)-(b.spec.ownerLayerOrder??0));
 const pieces=[],foreground=[],patches=[],seams=[],waters=[],copies=[],canvasPieces=[],canvasNorthseaIslands=[],canvasNorthern=[],canvasScenery=[],canvasOcean={image:null};let viewportCanvas=null,lastCanvasView='';let ambient=null,regionId=null,disposed=false,lastView=null,lastProgress=null;
 const win=doc.defaultView;
 const ua=win?.navigator?.userAgent||'';
 const isAppleTouchWebKit=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/i.test(ua)&&(win?.navigator?.maxTouchPoints||0)>1);
 const isCompactPortrait=Boolean(win?.matchMedia?.('(orientation: portrait) and (max-width: 760px)').matches);
 const useViewportCanvas=isAppleTouchWebKit||isCompactPortrait;
 if(useViewportCanvas){
  doc.documentElement.dataset.agCanvasWorld='1';
  const decodedScenery=await Promise.all(scenery.map(async painting=>{
   try{const image=new Image();image.src=painting.url;await image.decode();if(image.naturalWidth)return{spec:painting.spec,image};}catch{}
   return null;
  }));
  for(const item of decodedScenery)if(item)canvasScenery.push(item);
  try{const image=new Image();image.src=ocean.url;await image.decode();if(image.naturalWidth)canvasOcean.image=image;}catch{}
  // Pre-composite each masked North Sea island onto a tight canvas at exact chart coordinates
  // so viewportCanvas renders all 5 islands pixel-accurately without CSS masks or stretching.
  const northMeta=north.inspect();
  const northSrc=images.get(SPECS.northsea.art);
  const northScale=northMeta?.logicalScale||1.25;
  const chartEl=templates[0]?.querySelector('.northsea-chart');
  if(northSrc&&chartEl&&Array.isArray(northMeta?.components)){
   const decodedIslands=await Promise.all(northMeta.components.map(async comp=>{
    const frag=chartEl.querySelector(`.northsea-chart-fragment[data-island-id="${comp.id}"]`);
    const piece=L.pieces.find(item=>item.regionId==='northsea'&&item.id===comp.id);
    if(!frag||!piece)return null;
    const rawMask=frag.style.maskImage||frag.style.webkitMaskImage||'';
    const match=rawMask.match(/url\(["']?(.*?)["']?\)/);
    if(!match?.[1])return null;
    try{
     const maskImg=new Image();maskImg.src=match[1];await maskImg.decode();
     const sw=comp.sourceSize.width,sh=comp.sourceSize.height,vb=comp.visualBounds,pad=24;
     const sx=Math.max(0,Math.floor(vb.left-pad)),sy=Math.max(0,Math.floor(vb.top-pad));
     const cw=Math.min(sw-sx,Math.ceil(vb.right-vb.left+pad*2)),ch=Math.min(sh-sy,Math.ceil(vb.bottom-vb.top+pad*2));
     if(cw<=0||ch<=0)return null;
     const c=doc.createElement('canvas');c.width=cw;c.height=ch;
     const g=c.getContext('2d');if(!g)return null;
     g.drawImage(northSrc,sx,sy,cw,ch,0,0,cw,ch);
     g.globalCompositeOperation='destination-in';
     g.drawImage(maskImg,sx,sy,cw,ch,0,0,cw,ch);
     return{
      canvas:c,
      left:piece.offset.x+(comp.offset.x+sx)*northScale,
      top:piece.offset.y+(comp.offset.y+sy)*northScale,
      width:cw*northScale,
      height:ch*northScale,
      clip:piece.atlasRect,
     };
    }catch{return null;}
   }));
   for(const island of decodedIslands)if(island)canvasNorthseaIslands.push(island);
  }
 }
 const makeCopy=async(parent,map)=>{
  const root=doc.createElement('div');root.className='continuous-art'+(map?' map-copy':'');root.style.width=C.width+'px';root.style.height=C.height+'px';root.style.backgroundImage='url("'+ocean.url+'")';parent.append(root);copies.push(root);
  const northernLayer=await mountNorthernScenery({host:root,space:'atlas'});patches.push(northernLayer);
  if(!map&&useViewportCanvas){
   const frames=northernLayer.inspect?.().frames||[];
   const imgs=root.querySelectorAll('.continuous-northern-scenery img');
   const decodedNorthern=await Promise.all([...imgs].map(async img=>{
    const frame=frames.find(f=>f.id===img.dataset.northernCoast);
    if(!frame)return null;
    try{if(!img.complete||!img.naturalWidth)await img.decode();if(img.naturalWidth)return{frame,image:img};}catch{}
    return null;
   }));
   for(const item of decodedNorthern)if(item)canvasNorthern.push(item);
  }
  patches.push(await mountNorthseaPeaks({host:root,space:'atlas'}));
  for(const p of L.pieces){
   const spec=SPECS[p.regionId],outer=doc.createElement('div'),content=doc.createElement('div');outer.className='continuous-piece';outer.dataset.region=p.regionId;outer.dataset.piece=p.id;rect(outer,p.atlasRect);
   content.className='continuous-piece-content';rect(content,{left:-p.sourceRect.left,top:-p.sourceRect.top,width:spec.scene.width,height:spec.scene.height});
   const useCanvasPiece=!map&&useViewportCanvas;
   if(p.regionId==='northsea'&&useCanvasPiece&&p.atlasRect.width>700){
    // On iPhone/iPad (portrait & landscape), masked North Sea islands are painted
    // onto the single viewport canvas (canvasNorthseaIslands) to stay within iOS GPU layer limits.
    outer.style.visibility='hidden';outer.dataset.canvasDrawn='1';
   }else if(p.regionId==='northsea'){
    const chart=templates[map?1:0].querySelector('.northsea-chart').cloneNode(true);
    for(const node of chart.querySelectorAll('.northsea-chart-water,.northsea-chart-northern-fill,.northsea-chart-coast,.northsea-chart-northern-scenery,.northsea-chart-snow-fragment'))node.remove();chart.style.background='transparent';content.append(chart);
   }else if(p.regionId!=='peninsula'){
    if(useCanvasPiece&&p.atlasRect.width>700){
     const source=images.get(spec.art);
     if(source){canvasPieces.push({p,spec,source});outer.style.visibility='hidden';outer.dataset.canvasDrawn='1';}
     else content.style.backgroundImage='url("'+spec.art+'")';
    }else content.style.backgroundImage='url("'+spec.art+'")';
   }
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
  if(map){
   for(const id of ['fjord','sandsea','effort','bamboo','wisdom','peninsula','northsea']){
    const own=L.pieces.filter(p=>p.regionId===id),x=own.reduce((s,p)=>s+p.atlasRect.left+p.atlasRect.width/2,0)/own.length,y=id==='northsea'?320:id==='peninsula'?5000:Math.min(...own.map(p=>p.atlasRect.top))+80;
    const label=doc.createElement('span');label.className='continuous-region-name';label.textContent=SPECS[id].title;label.style.left=x+'px';label.style.top=y+'px';root.append(label);
   }
  }
  return root;
 };
 const world=await makeCopy(worldHost,false),map=await makeCopy(overviewHost,true);
 // This whole tree crosses the old regional source boundary. Its visible
 // branches reuse the exact prepared painting, with real background holes,
 // rather than an obsolete regional silhouette or a rectangle over the road.
 for(const definition of NATIVE_TREE_FOREGROUNDS){
  const painting=scenery.find(p=>p.spec.id===definition.sourceId),geometry=nativeTreeForegroundGeometry(definition,painting);
  const layer=doc.createElement('div'),e=doc.createElement('div');layer.className='continuous-piece';rect(layer,geometry.frame);layer.style.zIndex='3';
  e.className='continuous-occluder';e.dataset.occluder=geometry.id;e.hidden=true;rect(e,{left:0,top:0,width:geometry.frame.width,height:geometry.frame.height});
  Object.assign(e.style,{backgroundImage:'url("'+geometry.url+'")',backgroundSize:geometry.frame.width+'px '+geometry.frame.height+'px',backgroundPosition:'0 0',clipPath:geometry.clipPath});
  layer.append(e);worldHost.append(layer);
  const foot=terrain.pixelToWorld(geometry.depthFootPixel),depth=foot.z*Math.cos(Math.PI/4)+foot.y*Math.sin(Math.PI/4);
  foreground.push({e,layer,bounds:geometry.bounds,depth,id:geometry.id,sourceId:geometry.sourceId,footPixel:geometry.depthFootPixel,nativeTree:true});
 }
 const boardingHints=[];
 for(const [host,overview]of [[world,false],[map,true]])for(const marker of getContinuousBoardingMarkers(terrain,{overview:true})){
  const element=doc.createElement('span');element.className='continuous-boarding-hint'+(overview?' overview-hint':'');element.dataset.boardingId=marker.id;element.innerHTML=BOARDING_BOAT_ICON_SVG+'<span>登船出海</span>';host.append(element);boardingHints.push({element,id:marker.id,overview});
 }
 const fitMap=()=>{map.style.transform='scale('+(overviewHost.clientWidth/C.width)+')';};
 const observer=new ResizeObserver(fitMap);observer.observe(overviewHost);fitMap();
 const canvasPeakScenery=canvasScenery.filter(item=>item.spec.peakGroup);
 const canvasPreTimberScenery=canvasScenery.filter(item=>!item.spec.afterTimber&&!item.spec.peakGroup);
 const canvasPostTimberScenery=canvasScenery.filter(item=>item.spec.afterTimber&&!item.spec.peakGroup);
 let maskScratchCanvas=null;
 const canvasOceanMasks=[],canvasPieceClips=new Map();

 async function applyCanvasOceanOverrides({oceanUrl=null,maskSpecs=[],pieceClips=null}={}){
  if(disposed||!useViewportCanvas)return{applied:0,skipped:0,oceanOverridden:false};
  let oceanOverridden=false,applied=0,skipped=0;
  const tasks=[];
  if(oceanUrl){
   tasks.push((async()=>{
    try{
     const img=new Image();img.src=oceanUrl;await img.decode();
     if(img.naturalWidth){canvasOcean.image=img;oceanOverridden=true;}
    }catch{}
   })());
  }
  if(pieceClips&&typeof pieceClips==='object'){
   for(const [id,poly] of Object.entries(pieceClips)){
    if(Array.isArray(poly)&&poly.length>=3)canvasPieceClips.set(id,poly);
   }
  }
  if(Array.isArray(maskSpecs)&&maskSpecs.length){
   const byId=new Map();
   const addTarget=(id,entry)=>{if(!id)return;const list=byId.get(id)||[];list.push(entry);byId.set(id,list);};
   for(const item of canvasNorthern)addTarget(item.frame?.id,item);
   for(const item of canvasPeakScenery)addTarget(item.spec?.id,item);
   for(const item of canvasPreTimberScenery)addTarget(item.spec?.id,item);
   for(const item of canvasPostTimberScenery)addTarget(item.spec?.id,item);
   const MAX_MASK_DIM=512;
   for(const spec of maskSpecs){
    const targets=byId.get(spec?.id);
    if(!targets?.length){skipped++;continue;}
    if(spec.maskCanvas){
     canvasOceanMasks.push(spec.maskCanvas);
     for(const target of targets)target.maskCanvas=spec.maskCanvas;
     applied++;
     continue;
    }
    if(!spec?.maskUri){skipped++;continue;}
    tasks.push((async()=>{
     try{
      const maskImg=new Image();maskImg.src=spec.maskUri;await maskImg.decode();
      const nw=maskImg.naturalWidth||spec.nativeSize?.[0]||512;
      const nh=maskImg.naturalHeight||spec.nativeSize?.[1]||512;
      const scale=Math.min(1,MAX_MASK_DIM/Math.max(1,nw,nh));
      const mw=Math.max(1,Math.round(nw*scale)),mh=Math.max(1,Math.round(nh*scale));
      const mc=doc.createElement('canvas');mc.width=mw;mc.height=mh;
      const mg=mc.getContext('2d');if(!mg){skipped++;return;}
      mg.drawImage(maskImg,0,0,mw,mh);
      canvasOceanMasks.push(mc);
      for(const target of targets)target.maskCanvas=mc;
      applied++;
     }catch{skipped++;}
    })());
   }
  }
  await Promise.all(tasks);
  lastCanvasView='';
  if(!disposed&&lastView)drawViewportCanvas(lastView);
  return{applied,skipped,oceanOverridden};
 }

 function drawViewportCanvas(view){
  if(disposed||!useViewportCanvas||!view)return;
  const stage=worldHost.parentElement;if(!stage)return;
  if(!viewportCanvas){viewportCanvas=doc.createElement('canvas');viewportCanvas.className='ag-map-viewport-canvas';Object.assign(viewportCanvas.style,{position:'absolute',left:'0',top:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:'0'});stage.insertBefore(viewportCanvas,worldHost);}
  const w=Math.round(view.width),h=Math.round(view.height);
  if(w<=0||h<=0)return;
  const rawDpr=Math.min(win?.devicePixelRatio||1,2);
  const dpr=Math.max(1,Math.min(rawDpr,Math.sqrt(2400000/Math.max(1,w*h))));
  const key=[w,h,dpr.toFixed(3),view.x.toFixed(2),view.y.toFixed(2),view.scale.toFixed(4)].join('|');
  if(key===lastCanvasView)return;lastCanvasView=key;
  const cw=Math.round(w*dpr),ch=Math.round(h*dpr);
  if(viewportCanvas.width!==cw||viewportCanvas.height!==ch){viewportCanvas.width=cw;viewportCanvas.height=ch;}
  const ctx=viewportCanvas.getContext('2d');if(!ctx)return;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,w,h);
  // 1. Atlas-aligned ocean base so coasts & feather bands blend seamlessly everywhere.
  if(canvasOcean.image){
   const tile=1567.5*view.scale,img=canvasOcean.image;
   const ox=((view.x%tile)+tile)%tile-tile,oy=((view.y%tile)+tile)%tile-tile;
   for(let x=ox;x<w;x+=tile)for(let y=oy;y<h;y+=tile)ctx.drawImage(img,x,y,tile,tile);
  }
  const viewAtlas={left:-view.x/view.scale,top:-view.y/view.scale,right:(w-view.x)/view.scale,bottom:(h-view.y)/view.scale};
  const paintAtlasImage=(img,left,top,width,height,clipRect=null,maskCanvas=null)=>{
   const cLeft=clipRect?Math.max(left,clipRect.left):left;
   const cTop=clipRect?Math.max(top,clipRect.top):top;
   const cRight=clipRect?Math.min(left+width,clipRect.right):left+width;
   const cBottom=clipRect?Math.min(top+height,clipRect.bottom):top+height;
   const ix1=Math.max(cLeft,viewAtlas.left),iy1=Math.max(cTop,viewAtlas.top);
   const ix2=Math.min(cRight,viewAtlas.right),iy2=Math.min(cBottom,viewAtlas.bottom);
   if(ix2<=ix1||iy2<=iy1)return;
   const natW=img.naturalWidth||img.width,natH=img.naturalHeight||img.height;
   if(!natW||!natH)return;
   const rx=natW/width,ry=natH/height;
   const sx=(ix1-left)*rx,sy=(iy1-top)*ry,sw=(ix2-ix1)*rx,sh=(iy2-iy1)*ry;
   const dx=ix1*view.scale+view.x,dy=iy1*view.scale+view.y,dw=(ix2-ix1)*view.scale,dh=(iy2-iy1)*view.scale;
   if(!maskCanvas){
    ctx.drawImage(img,sx,sy,sw,sh,dx,dy,dw,dh);
    return;
   }
   if(!maskScratchCanvas){maskScratchCanvas=doc.createElement('canvas');}
   if(maskScratchCanvas.width!==cw||maskScratchCanvas.height!==ch){maskScratchCanvas.width=cw;maskScratchCanvas.height=ch;}
   const sctx=maskScratchCanvas.getContext('2d');if(!sctx){ctx.drawImage(img,sx,sy,sw,sh,dx,dy,dw,dh);return;}
   const px0=Math.max(0,Math.floor(dx*dpr)-1),py0=Math.max(0,Math.floor(dy*dpr)-1);
   const px1=Math.min(cw,Math.ceil((dx+dw)*dpr)+1),py1=Math.min(ch,Math.ceil((dy+dh)*dpr)+1);
   if(px1<=px0||py1<=py0)return;
   sctx.setTransform(1,0,0,1,0,0);
   sctx.clearRect(px0,py0,px1-px0,py1-py0);
   sctx.setTransform(dpr,0,0,dpr,0,0);
   sctx.globalCompositeOperation='source-over';
   sctx.drawImage(img,sx,sy,sw,sh,dx,dy,dw,dh);
   sctx.globalCompositeOperation='destination-in';
   const mrx=maskCanvas.width/width,mry=maskCanvas.height/height;
   sctx.drawImage(maskCanvas,(ix1-left)*mrx,(iy1-top)*mry,(ix2-ix1)*mrx,(iy2-iy1)*mry,dx,dy,dw,dh);
   sctx.globalCompositeOperation='source-over';
   ctx.save();
   ctx.setTransform(1,0,0,1,0,0);
   ctx.drawImage(maskScratchCanvas,px0,py0,px1-px0,py1-py0,px0,py0,px1-px0,py1-py0);
   ctx.restore();
  };
  // 2. Northern snow-forest coast & shore junctions
  for(const item of canvasNorthern){
   paintAtlasImage(item.image,item.frame.left,item.frame.top,item.frame.width,item.frame.height,null,item.maskCanvas||null);
  }
  // 3. Northern peak forelands
  for(const item of canvasPeakScenery){
   paintAtlasImage(item.image,item.spec.left,item.spec.top,item.spec.width,item.spec.height,null,item.maskCanvas||null);
  }
  // 4. Mainland region pieces
  for(const {p,spec,source} of canvasPieces){
   const ix1=Math.max(p.atlasRect.left,viewAtlas.left),iy1=Math.max(p.atlasRect.top,viewAtlas.top);
   const ix2=Math.min(p.atlasRect.right,viewAtlas.right),iy2=Math.min(p.atlasRect.bottom,viewAtlas.bottom);
   if(ix2<=ix1||iy2<=iy1)continue;
   const rx=source.naturalWidth/spec.scene.width,ry=source.naturalHeight/spec.scene.height;
   const clipPoly=canvasPieceClips.get(p.regionId);
   if(clipPoly){
    ctx.save();
    ctx.beginPath();
    for(let i=0;i<clipPoly.length;i++){
     const px=(p.atlasRect.left+(clipPoly[i][0]==='100%'?p.atlasRect.width:clipPoly[i][0]))*view.scale+view.x;
     const py=(p.atlasRect.top+(clipPoly[i][1]==='100%'?p.atlasRect.height:clipPoly[i][1]))*view.scale+view.y;
     if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
    }
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(source,(ix1-p.offset.x)*rx,(iy1-p.offset.y)*ry,(ix2-ix1)*rx,(iy2-iy1)*ry,ix1*view.scale+view.x,iy1*view.scale+view.y,(ix2-ix1)*view.scale,(iy2-iy1)*view.scale);
    ctx.restore();
   }else{
    ctx.drawImage(source,(ix1-p.offset.x)*rx,(iy1-p.offset.y)*ry,(ix2-ix1)*rx,(iy2-iy1)*ry,ix1*view.scale+view.x,iy1*view.scale+view.y,(ix2-ix1)*view.scale,(iy2-iy1)*view.scale);
   }
  }
  // 5. Properly masked & spaced North Sea 5 islands
  for(const island of canvasNorthseaIslands){
   paintAtlasImage(island.canvas,island.left,island.top,island.width,island.height,island.clip);
  }
  // 6. Scenery transition, coast, timber landing, and peninsula plates in exact layer order
  for(const item of canvasPreTimberScenery){
   paintAtlasImage(item.image,item.spec.left,item.spec.top,item.spec.width,item.spec.height,null,item.maskCanvas||null);
  }
  for(const item of canvasPostTimberScenery){
   paintAtlasImage(item.image,item.spec.left,item.spec.top,item.spec.width,item.spec.height,null,item.maskCanvas||null);
  }
 }
 function update({position,view,actorRect=null,labelBounds=null,labelObstacles=[],modal=false,progress}={}){
  if(disposed||!position||!view)return;lastView={...view};lastProgress=progress;
  const markers=new Map(getContinuousBoardingMarkers(terrain,{position}).map(m=>[m.id,m]));
  const overviewMarkers=new Map(getContinuousBoardingMarkers(terrain,{overview:true}).map(m=>[m.id,m]));
  for(const hint of boardingHints){
   const marker=(hint.overview?overviewMarkers:markers).get(hint.id);if(!marker)continue;
   const pixel=terrain.project(marker.point),element=hint.element;
   element.querySelector('span').textContent=marker.label;element.setAttribute('aria-label',marker.ariaLabel);
   element.style.left=pixel.x+'px';element.style.top=pixel.y+'px';element.style.transform=hint.overview?'translate(-50%,-100%) scale(4)':'scale('+(1/view.scale)+') translate(-50%,-100%)';
   if(hint.overview){element.hidden=false;continue;}
   const anchor={x:view.x+pixel.x*view.scale,y:view.y+pixel.y*view.scale-12};
   element.hidden=!marker.visible||anchor.x<0||anchor.x>view.width||anchor.y<0||anchor.y>view.height;
   if(element.hidden)continue;
   // Reuse the scene's measured safe area and controls. In particular, the
   // full-size boat must never cover its own disembarkation instructions.
   const placement=getRegionExitLabelPlacement({anchor,width:element.offsetWidth,height:element.offsetHeight,bounds:labelBounds??{left:8,top:8,right:view.width-8,bottom:view.height-8},obstacles:labelObstacles,avoid:actorRect});
   element.hidden=!placement||placement.actorOverlap>0;element.dataset.boardingPlacement=element.hidden?'limited':'visible';
   if(placement){element.style.left=((placement.left+placement.width/2-view.x)/view.scale)+'px';element.style.top=((placement.bottom-view.y)/view.scale)+'px';}
  }
  drawViewportCanvas(view);
  const margin=300,bounds={left:-view.x/view.scale-margin,top:-view.y/view.scale-margin,right:(view.width-view.x)/view.scale+margin,bottom:(view.height-view.y)/view.scale+margin};
  if(!useViewportCanvas)for(const item of pieces)if(!item.map)item.outer.style.visibility=overlaps(item.p.atlasRect,bounds)?'visible':'hidden';
  for(const item of waters)item.water.setPaused(useViewportCanvas||modal||!overlaps(item.p.atlasRect,bounds));
  const depth=position.z*Math.cos(Math.PI/4)+position.y*Math.sin(Math.PI/4);
  for(const o of foreground){const front=depth<o.depth;o.e.hidden=!front||!overlaps(o.bounds,bounds);if(o.nativeTree)o.e.dataset.depth=front?'front':'back';}
  const next=terrain.locate?.(position)?.regionId||terrain.sample(position.x,position.z,{radius:0}).regionId;
  if(next&&next!==regionId){regionId=next;ambient?.destroy();ambient=createAmbientDrift({host:doc.querySelector('#wisdom-stage'),region:regionId});rememberRegionVisit(regionId,progress);const title=doc.querySelector('.wisdom-task>p:first-child');if(title)title.textContent='繪本山海・'+(SPECS[regionId]?.title||'山海之路');}
  ambient?.setPaused(modal);for(const p of patches)p.update?.({position,view,modal,progress});
 }
 return{update,syncViewport:drawViewportCanvas,applyCanvasOceanOverrides,inspect:()=>({version:C.version,kind:'single continuous world, rigid native artwork chunks',size:{width:C.width,height:C.height},copies:2,loadedImages:images.size,currentRegion:regionId,useViewportCanvas,visibleChunks:pieces.filter(p=>!p.map&&p.outer.style.visibility!=='hidden').map(p=>p.p.regionId+':'+p.p.id),chunks:L.pieces.length,connections:terrain.connections?.length,sourceScale:L.sourceScale,northsea:north.inspect(),wisdomBridges:SPECS.wisdom.nativeBridges??null,water:waters.map(w=>w.water.inspect()),ambient:ambient?.inspect()??null,bridgePatches:patches.map(p=>p.inspect?.()),nativeForeground:foreground.filter(o=>o.nativeTree).map(o=>({id:o.id,sourceId:o.sourceId,footPixel:o.footPixel,depth:o.depth,visible:!o.e.hidden,layerDepth:o.e.dataset.depth})),rendererOwner:'original single traveller',view:lastView,disposed}),dispose(){if(disposed)return;disposed=true;delete doc.documentElement.dataset.agCanvasWorld;observer.disconnect();ambient?.destroy();waters.forEach(w=>w.water.destroy());patches.forEach(p=>p.dispose?.());north.dispose();copies.forEach(c=>c.remove());viewportCanvas?.remove();if(maskScratchCanvas){maskScratchCanvas.width=1;maskScratchCanvas.height=1;maskScratchCanvas=null;}canvasOceanMasks.forEach(c=>{c.width=1;c.height=1;});canvasOceanMasks.length=0;canvasNorthseaIslands.forEach(i=>{i.canvas.width=1;i.canvas.height=1;});new Set(foreground.map(f=>f.layer)).forEach(e=>e.remove());images.clear();}};
}
