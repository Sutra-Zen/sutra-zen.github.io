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
 const pieces=[],foreground=[],patches=[],seams=[],waters=[],copies=[],canvasPieces=[];let viewportCanvas=null,lastCanvasView='';let ambient=null,regionId=null,disposed=false,lastView=null,lastProgress=null;
 // fix21: portrait scenery plates (transition/coast) are hidden DOM layers
 // (fix10) and were never painted into the viewport canvas, leaving piece
 // gaps/feather bands showing stage ocean as seams. Decode them for canvas.
 const portraitPhoneArt=doc.defaultView.matchMedia?.('(orientation: portrait) and (max-width: 760px)').matches;
 const canvasScenery=[],canvasOcean={image:null};
 if(portraitPhoneArt){
  await Promise.all(scenery.map(async painting=>{
   try{const image=new Image();image.src=painting.url;await image.decode();if(image.naturalWidth)canvasScenery.push({spec:painting.spec,image});}catch{}
  }));
  try{const image=new Image();image.src=ocean.url;await image.decode();if(image.naturalWidth)canvasOcean.image=image;}catch{}
 }
 const makeCopy=async(parent,map)=>{
  const root=doc.createElement('div');root.className='continuous-art'+(map?' map-copy':'');root.style.width=C.width+'px';root.style.height=C.height+'px';root.style.backgroundImage='url("'+ocean.url+'")';parent.append(root);copies.push(root);
  patches.push(await mountNorthernScenery({host:root,space:'atlas'}));
  patches.push(await mountNorthseaPeaks({host:root,space:'atlas'}));
  for(const p of L.pieces){
   const spec=SPECS[p.regionId],outer=doc.createElement('div'),content=doc.createElement('div');outer.className='continuous-piece';outer.dataset.region=p.regionId;outer.dataset.piece=p.id;rect(outer,p.atlasRect);
   content.className='continuous-piece-content';rect(content,{left:-p.sourceRect.left,top:-p.sourceRect.top,width:spec.scene.width,height:spec.scene.height});
   const portraitPhonePiece=!map&&doc.defaultView.matchMedia?.('(orientation: portrait) and (max-width: 760px)').matches;
   if(p.regionId==='northsea'&&portraitPhonePiece&&p.atlasRect.width>700&&images.get(spec.art)){
    // fix19: northsea chart DOM pieces stayed unpainted (white blocks) on
    // iOS portrait, same as mainland before fix8. Draw the prepared
    // northsea painting cropped onto the viewport canvas instead.
    canvasPieces.push({p,spec,source:images.get(spec.art)});outer.style.visibility='hidden';outer.dataset.canvasDrawn='1';
   }else if(p.regionId==='northsea'){
    const chart=templates[map?1:0].querySelector('.northsea-chart').cloneNode(true);
    for(const node of chart.querySelectorAll('.northsea-chart-water,.northsea-chart-northern-fill,.northsea-chart-coast,.northsea-chart-northern-scenery,.northsea-chart-snow-fragment'))node.remove();chart.style.background='transparent';content.append(chart);
   }else if(p.regionId!=='peninsula'){
    // Portrait phones: a mainland piece is 2088-2455 atlas px wide; at
    // scale 0.95 x DPR3 its single background layer rasters ~7000px and iOS
    // leaves it unpainted (white) even with cull fully disabled. Present the
    // same painting as 512px background-position tiles (each ~1460 device
    // px) so tiles rasterize independently. Desktop/landscape/map copy keep
    // the single-layer path. Cost: ~15 extra divs per mainland piece.
    const portraitPhone=!map&&doc.defaultView.matchMedia?.('(orientation: portrait) and (max-width: 760px)').matches;
    if(portraitPhone&&p.atlasRect.width>700){
     // fix8: visTiles=2 on device was geometrically correct (one 512px tile
     // column x two rows exactly cover a 393x793 viewport at scale 0.95),
     // yet the canvas tiles inside the huge transformed world tree stayed
     // white on iOS. The cutscene fix proved a single viewport-sized DPR1
     // canvas paints. So portrait mainland pieces are drawn cropped onto
     // one viewport canvas (see drawViewportCanvas in update) and their DOM
     // piece is hidden, removing 70 tile layers from the tree entirely.
     const source=images.get(spec.art);
     if(source){canvasPieces.push({p,spec,source});outer.style.visibility='hidden';outer.dataset.canvasDrawn='1';}
     else content.style.backgroundImage='url("'+spec.art+'")';
     const dbg=doc.defaultView.__agPieceDebug??={tiles:0,pieces:[]};dbg.tiles=0;dbg.canvasTiles=0;dbg.canvasPieces=canvasPieces.length;doc.defaultView.__agPieceDebug=dbg;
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
 {const dbg=doc.defaultView.__agPieceDebug??={tiles:0,pieces:[]};dbg.images=[...images.entries()].map(([src,im])=>(src.startsWith('data:')?'data':src.split('/').pop())+':'+im.complete+'/'+im.naturalWidth+'x'+im.naturalHeight);doc.defaultView.__agPieceDebug=dbg;}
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

 function drawViewportCanvas(view){
  if(!canvasPieces.length)return;
  const stage=worldHost.parentElement;if(!stage)return;
  if(!viewportCanvas){viewportCanvas=doc.createElement('canvas');viewportCanvas.className='ag-map-viewport-canvas';Object.assign(viewportCanvas.style,{position:'absolute',left:'0',top:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:'0'});stage.insertBefore(viewportCanvas,worldHost);}
  const w=Math.round(view.width),h=Math.round(view.height);
  const key=[w,h,view.x.toFixed(1),view.y.toFixed(1),view.scale.toFixed(3)].join('|');
  if(key===lastCanvasView)return;lastCanvasView=key;
  if(viewportCanvas.width!==w||viewportCanvas.height!==h){viewportCanvas.width=w;viewportCanvas.height=h;}
  const ctx=viewportCanvas.getContext('2d');if(!ctx)return;
  ctx.clearRect(0,0,w,h);let drawn=0;
  // fix21: fill with atlas-aligned ocean first so feather bands blend into
  // the same sea instead of the stage's different tile.
  if(canvasOcean.image){
   const tile=1567.5*view.scale,img=canvasOcean.image;
   const ox=((view.x%tile)+tile)%tile-tile,oy=((view.y%tile)+tile)%tile-tile;
   for(let x=ox;x<w;x+=tile)for(let y=oy;y<h;y+=tile)ctx.drawImage(img,x,y,tile,tile);
  }
  const viewAtlas={left:-view.x/view.scale,top:-view.y/view.scale,right:(w-view.x)/view.scale,bottom:(h-view.y)/view.scale};
  for(const {p,spec,source} of canvasPieces){
   const ix1=Math.max(p.atlasRect.left,viewAtlas.left),iy1=Math.max(p.atlasRect.top,viewAtlas.top);
   const ix2=Math.min(p.atlasRect.right,viewAtlas.right),iy2=Math.min(p.atlasRect.bottom,viewAtlas.bottom);
   if(ix2<=ix1||iy2<=iy1)continue;
   const rx=source.naturalWidth/spec.scene.width,ry=source.naturalHeight/spec.scene.height;
   ctx.drawImage(source,(ix1-p.offset.x)*rx,(iy1-p.offset.y)*ry,(ix2-ix1)*rx,(iy2-iy1)*ry,ix1*view.scale+view.x,iy1*view.scale+view.y,(ix2-ix1)*view.scale,(iy2-iy1)*view.scale);
   drawn++;
  }
  // fix21: scenery transition/coast plates over piece edges (DOM order)
  for(const {spec,image} of canvasScenery){
   const ix1=Math.max(spec.left,viewAtlas.left),iy1=Math.max(spec.top,viewAtlas.top);
   const ix2=Math.min(spec.left+spec.width,viewAtlas.right),iy2=Math.min(spec.top+spec.height,viewAtlas.bottom);
   if(ix2<=ix1||iy2<=iy1)continue;
   const rx=image.naturalWidth/spec.width,ry=image.naturalHeight/spec.height;
   ctx.drawImage(image,(ix1-spec.left)*rx,(iy1-spec.top)*ry,(ix2-ix1)*rx,(iy2-iy1)*ry,ix1*view.scale+view.x,iy1*view.scale+view.y,(ix2-ix1)*view.scale,(iy2-iy1)*view.scale);
   drawn++;
  }
  const dbg=doc.defaultView.__agPieceDebug??={};dbg.vpCanvasDrawn=drawn;dbg.vpScenery=canvasScenery.length;dbg.vpCanvasAt=Date.now();dbg.vpDraws=(dbg.vpDraws||0)+drawn;dbg.vpRects=canvasPieces.filter(({p})=>p.atlasRect.left<viewAtlas.right&&p.atlasRect.right>viewAtlas.left&&p.atlasRect.top<viewAtlas.bottom&&p.atlasRect.bottom>viewAtlas.top).map(({p})=>p.regionId+':'+Math.round(Math.max(p.atlasRect.left,viewAtlas.left)*view.scale+view.x)+','+Math.round(Math.max(p.atlasRect.top,viewAtlas.top)*view.scale+view.y)+' '+Math.round((Math.min(p.atlasRect.right,viewAtlas.right)-Math.max(p.atlasRect.left,viewAtlas.left))*view.scale)+'x'+Math.round((Math.min(p.atlasRect.bottom,viewAtlas.bottom)-Math.max(p.atlasRect.top,viewAtlas.top))*view.scale)).join(' ');
  try{const smp=(x,y)=>{const px=ctx.getImageData(x,y,1,1).data;return [px[0],px[1],px[2],px[3]].join(',');};dbg.vpCanvasSample=smp(Math.floor(w/2),Math.floor(h/2));dbg.vpSamples='L'+smp(8,Math.floor(h/2))+' R'+smp(w-9,Math.floor(h/2))+' T'+smp(Math.floor(w/2),8)+' B'+smp(Math.floor(w/2),h-9);}catch{dbg.vpCanvasSample='err';}
  doc.defaultView.__agPieceDebug=dbg;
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
  // fix6: on portrait phones world.js owns piece culling; this second system
  // (margin 300 vs 600, different timing) fought it and left white holes.
  const portraitPhoneCull=doc.defaultView.matchMedia?.('(orientation: portrait) and (max-width: 760px)').matches;
  if(!portraitPhoneCull)for(const item of pieces)if(!item.map)item.outer.style.visibility=overlaps(item.p.atlasRect,bounds)?'visible':'hidden';
  for(const item of waters)item.water.setPaused(modal||!overlaps(item.p.atlasRect,bounds));
  const depth=position.z*Math.cos(Math.PI/4)+position.y*Math.sin(Math.PI/4);
  for(const o of foreground){const front=depth<o.depth;o.e.hidden=!front||!overlaps(o.bounds,bounds);if(o.nativeTree)o.e.dataset.depth=front?'front':'back';}
  const next=terrain.locate?.(position)?.regionId||terrain.sample(position.x,position.z,{radius:0}).regionId;
  if(next&&next!==regionId){regionId=next;ambient?.destroy();ambient=createAmbientDrift({host:doc.querySelector('#wisdom-stage'),region:regionId});rememberRegionVisit(regionId,progress);const title=doc.querySelector('.wisdom-task>p:first-child');if(title)title.textContent='繪本山海・'+(SPECS[regionId]?.title||'山海之路');}
  ambient?.setPaused(modal);for(const p of patches)p.update?.({position,view,modal,progress});
 }
 return{update,inspect:()=>({version:C.version,kind:'single continuous world, rigid native artwork chunks',size:{width:C.width,height:C.height},copies:2,loadedImages:images.size,currentRegion:regionId,visibleChunks:pieces.filter(p=>!p.map&&p.outer.style.visibility!=='hidden').map(p=>p.p.regionId+':'+p.p.id),chunks:L.pieces.length,connections:terrain.connections?.length,sourceScale:L.sourceScale,northsea:north.inspect(),wisdomBridges:SPECS.wisdom.nativeBridges??null,water:waters.map(w=>w.water.inspect()),ambient:ambient?.inspect()??null,bridgePatches:patches.map(p=>p.inspect?.()),nativeForeground:foreground.filter(o=>o.nativeTree).map(o=>({id:o.id,sourceId:o.sourceId,footPixel:o.footPixel,depth:o.depth,visible:!o.e.hidden,layerDepth:o.e.dataset.depth})),rendererOwner:'original single traveller',view:lastView,disposed}),dispose(){if(disposed)return;disposed=true;observer.disconnect();ambient?.destroy();waters.forEach(w=>w.water.destroy());patches.forEach(p=>p.dispose?.());north.dispose();copies.forEach(c=>c.remove());viewportCanvas?.remove();new Set(foreground.map(f=>f.layer)).forEach(e=>e.remove());images.clear();}};
}
