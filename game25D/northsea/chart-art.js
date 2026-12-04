import {NORTHSEA_COMPONENT_EXCLUSIONS} from '../earth-roads/northsea-context.js?v=world-earth-roads-1';
import {prepareSceneryPainting,SCENERY_PLATES} from '../earth-roads/scenery.js?v=single-painted-world-1';
import {preparedEarthSource} from '../earth-roads/paint.js?v=single-painted-world-1';
import {prepareWorldOcean} from '../earth-roads/ocean-material.js?v=single-painted-world-1';
import {mountNorthernScenery} from '../earth-roads/northern-scenery.js?v=single-painted-world-1';
import {CONTINUOUS_SCENE,sourcePiece} from '../continuous/layout.js?v=continuous-world-1';
import {NORTHSEA_CHART,NORTHSEA_ISLAND_LAYOUT,NORTHSEA_SNOW_LAYOUT} from './layout.js?v=northern-sea-row-2';
import {NORTHSEA_COMPLETE_OBJECT_DETAILS,NORTHSEA_COMPLETE_OBJECT_EXCLUSIONS} from './native-object-ownership.js?v=single-painted-world-1';

const VERSION='northern-sea-row-2';
const SOURCE_URL=new URL('../earth-roads/assets/northsea-earth-roads.png',import.meta.url).href;
const WATER_URL=new URL('./assets/ocean-water-tile.png',import.meta.url).href;
const PEAKS_URL=new URL('./assets/northern-peaks-cutout.png',import.meta.url).href;
const PEAKS_WIDTH=1671,PEAKS_HEIGHT=941;
const W=NORTHSEA_CHART.width,H=NORTHSEA_CHART.height;
const SW=NORTHSEA_CHART.sourceArtworkWidth,SH=NORTHSEA_CHART.sourceArtworkHeight;

// These are visual silhouettes, deliberately wider than the dry-land collision
// polygons. Native crowns, roofs, the stupa and the painted surf stay intact.
// The source picture itself is unchanged; only independent display fragments
// move into the five widely spaced columns.
export const NORTHSEA_VISUAL_CLIPS=Object.freeze({
 faith:[[144,456],[158,408],[181,371],[216,343],[264,324],[304,319],[320,320],[334,329],[375,330],[419,355],[459,387],[482,428],[494,454],[481,482],[443,498],[411,521],[404,569],[380,588],[311,595],[241,586],[189,558],[159,529],[144,488]],
 mindfulness:[[229,749],[248,708],[305,675],[345,641],[356,615],[397,597],[445,582],[500,574],[553,560],[592,561],[639,579],[681,615],[720,655],[747,696],[763,742],[748,790],[693,826],[608,850],[512,855],[409,843],[325,821],[265,791]],
 energy:[[545,474],[561,428],[588,385],[641,356],[703,329],[748,326],[801,334],[850,349],[914,359],[974,389],[1031,432],[1078,468],[1084,496],[1059,524],[1010,545],[956,557],[891,562],[835,574],[765,575],[695,571],[635,562],[587,534],[554,507]],
 concentration:[[779,755],[794,714],[827,677],[874,646],[911,599],[940,564],[975,535],[1025,516],[1079,509],[1139,514],[1193,532],[1240,564],[1272,602],[1287,617],[1310,629],[1358,631],[1390,645],[1415,670],[1422,707],[1422,753],[1407,786],[1381,816],[1320,843],[1241,862],[1141,879],[1046,876],[950,867],[867,844],[814,813],[784,780]],
 wisdom:[[1177,486],[1199,432],[1237,391],[1286,367],[1336,336],[1394,314],[1457,306],[1519,311],[1572,336],[1606,379],[1631,429],[1652,480],[1662,531],[1650,574],[1615,603],[1560,624],[1494,628],[1431,626],[1369,615],[1305,603],[1253,579],[1201,552],[1175,518]],
});

// Original named-peak registrations. The historical contours below describe the
// preserved reference only; complete foreland paintings now own all pixels.
// Trace the low valleys around complete mountain silhouettes. The effort
// massif needs both shoulders (roughly x680–950), while the camp's full stair
// and dock footprint remains in the first group. Only these short contour
// edges feather; the original native mountain/tree alpha is never dissolved.
const SNOW_GROUPS=Object.freeze([
 {id:'mindfulness',dx:NORTHSEA_SNOW_LAYOUT.offset.x,dy:0,anchor:545,camp:true,contour:[[-5,-5],[676,-5],[690,47],[714,77],[741,101],[747,128],[724,149],[707,176],[719,207],[735,231],[722,257],[708,281],[691,340],[-5,340]]},
 {id:'effort',dx:2300,dy:0,anchor:800,contour:[[798,92],[814,104],[831,125],[842,147],[863,158],[880,173],[900,184],[919,210],[944,235],[965,251],[950,270],[911,285],[840,310],[711,310],[684,280],[659,264],[674,245],[660,230],[672,214],[685,198],[702,187],[715,173],[740,157],[762,130],[781,117]]},
 {id:'calm-four',dx:3000,dy:0,anchor:1100,contour:[[897,169],[915,135],[943,127],[973,104],[1002,108],[1030,105],[1067,104],[1095,106],[1127,89],[1160,94],[1192,107],[1220,107],[1252,131],[1285,146],[1311,154],[1322,180],[1345,203],[1354,228],[1342,252],[1321,279],[1291,310],[1020,320],[904,310],[864,279],[880,254],[904,229],[924,202],[914,185]]},
 {id:'discrimination',dx:3670,dy:0,anchor:1430,contour:[[1347,175],[1376,143],[1397,123],[1418,103],[1445,109],[1475,127],[1500,143],[1527,168],[1563,173],[1604,151],[1632,134],[1676,134],[1676,320],[1320,320],[1279,288],[1262,269],[1282,246],[1310,224],[1334,199]]},
]);
const snowCache=new WeakMap();


const pointBounds=polygon=>({left:Math.min(...polygon.map(p=>p[0])),right:Math.max(...polygon.map(p=>p[0])),top:Math.min(...polygon.map(p=>p[1])),bottom:Math.max(...polygon.map(p=>p[1]))});
const percent=(value,total)=>value/total*100+'%';
const CRISP_SOURCE_DETAILS=Object.freeze({
 faith:[[[317,321],[323,321],[327,347],[342,367],[364,375],[371,405],[349,424],[291,423],[270,405],[275,370],[293,356],[306,343]]],
 mindfulness:[[[358,631],[403,618],[448,604],[495,591],[543,585],[555,595],[554,607],[502,614],[464,631],[416,649],[373,661],[359,655]]],
 concentration:[[[948,586],[968,558],[996,538],[1026,525],[1060,516],[1093,515],[1126,519],[1160,529],[1190,546],[1214,565],[1234,593],[1238,621],[1218,646],[1188,657],[1160,644],[1120,654],[1080,660],[1037,657],[996,650],[969,628]]],
});
// The original concentration crown overlaps two other source-water halos.
// Remove that known neighbouring silhouette from those two fragments only.
const CONCENTRATION_CROWN_CONTOUR=[[924,636],[936,587],[947,543],[970,539],[993,533],[1025,519],[1065,507],[1111,510],[1164,527],[1203,549],[1237,582],[1265,618],[1275,648],[1240,670],[1205,673],[1185,699],[1150,722],[1107,708],[1072,729],[1032,728],[1003,711],[1015,690],[992,666],[960,663]];
const shape=polygon=>'<polygon fill="white" points="'+polygon.map(p=>p.join(',')).join(' ')+'"/>';
function maskURL(polygon,{camp=false,islandId=null}={}){
 const edge=islandId?9:camp?32:1.15;
 const island=islandId&&NORTHSEA_ISLAND_LAYOUT.find(component=>component.id===islandId);
 const crispPolygons=island?[island.sourcePolygon,...(CRISP_SOURCE_DETAILS[islandId]||[]),...(NORTHSEA_COMPLETE_OBJECT_DETAILS[islandId]||[])]:camp?[[[431,281],[440,260],[469,239],[495,219],[523,215],[550,228],[559,253],[545,279],[538,302],[518,326],[433,327],[427,310]]]:[];
 const mask=(id,content)=>'<mask id="'+id+'" maskUnits="userSpaceOnUse" x="0" y="0" width="'+SW+'" height="'+SH+'">'+content+'</mask>';
 const outline=mask('outline',shape(polygon)),crisp=mask('detail',crispPolygons.map(shape).join(''));
 let exclusions='<path fill="black" d="M418,328 L448,328 L482,334 L493,342 L491,360 L474,374 L440,377 L420,373 L410,365 L410,339 Z"/>';
 if(islandId==='faith')exclusions+='<path fill="black" d="M302,296 H343 V316 H302 Z"/>';
 if(islandId==='concentration')exclusions+='<path fill="black" d="M1314,591 H1358 V623 H1314 Z"/>';
 if(islandId==='energy'||islandId==='wisdom')exclusions+='<polygon fill="black" points="'+CONCENTRATION_CROWN_CONTOUR.map(p=>p.join(',')).join(' ')+'" filter="url(#crownEdge)"/>';
 if(islandId==='wisdom')exclusions+='<ellipse fill="black" cx="1190" cy="538" rx="20" ry="15"/>';
 if(camp)exclusions+='<path fill="black" d="M755,50 H1000 V280 H755 Z"/>';
 for(const polygon of NORTHSEA_COMPONENT_EXCLUSIONS[islandId]||[])exclusions+='<polygon fill="black" points="'+polygon.map(p=>p.join(',')).join(' ')+'"/>';
 // These complete foreign-source objects retire last, after every restored
 // native crown/light group. Earlier sea-context retirements stay intact.
 for(const polygon of NORTHSEA_COMPLETE_OBJECT_EXCLUSIONS[islandId]||[])exclusions+='<polygon fill="black" points="'+polygon.map(p=>p.join(',')).join(' ')+'"/>';
 const clean=mask('clean','<rect width="'+SW+'" height="'+SH+'" fill="white"/>'+exclusions);
 // SVG filters precede a mask on the same element. Mask the child first,
 // then filter its enclosing group so the actual alpha outline is feathered.
 // A separate native sharp inner layer keeps shore, lagoon and objects crisp;
 // final exclusions run AFTER both filters, preventing old decorative leakage.
 const outer='<g filter="url(#edge)"><rect width="'+SW+'" height="'+SH+'" fill="white" mask="url(#outline)"/></g>';
 const inner=crispPolygons.length?'<g filter="url(#crisp)"><rect width="'+SW+'" height="'+SH+'" fill="white" mask="url(#detail)"/></g>':'';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+SW+'" height="'+SH+'" viewBox="0 0 '+SW+' '+SH+'"><defs><filter id="edge" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="'+edge+'"/></filter><filter id="crisp" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.15"/></filter><filter id="crownEdge" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.5"/></filter>'+outline+crisp+clean+'</defs><g mask="url(#clean)">'+outer+inner+'</g></svg>';
 return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
}
function fragment(doc,{id,dx,dy,polygon,island=false,camp=false},alphaMasks,islandSource=SOURCE_URL){
 const node=doc.createElement('div');node.className='northsea-chart-fragment';
 node.dataset.componentId=id;node.dataset.offsetX=String(dx);node.dataset.offsetY=String(dy);
 node.dataset.sourceWidth=String(SW);node.dataset.sourceHeight=String(SH);
 if(island){node.dataset.islandId=id;node.dataset.crispIsland='';}
 if(camp){node.dataset.northseaCamp='';node.dataset.crispDock='';}
 node.dataset.edgeFeather=island?'9':'1.15';
 const cached=alphaMasks?.get(id);if(!cached)throw Error('北境地景遮罩尚未準備好。');const mask='url("'+cached+'")';
 Object.assign(node.style,{left:percent(dx,W),top:percent(dy,H),width:percent(SW,W),height:percent(SH,H),backgroundImage:'url("'+islandSource+'")',maskImage:mask,webkitMaskImage:mask});
 return node;
}
function snowFragment(doc,asset){
 const {group,bounds}=asset,node=doc.createElement('img');node.className='northsea-chart-fragment northsea-chart-snow-fragment';node.alt='';node.draggable=false;node.src=asset.url;
 node.dataset.componentId=group.id;node.dataset.offsetX=String(group.dx);node.dataset.offsetY=String(group.dy);node.dataset.sourceWidth=String(asset.painting.sourceNative[0]);node.dataset.sourceHeight=String(asset.painting.sourceNative[1]);node.dataset.preparedAlpha='complete-native-foreland';node.dataset.edgeFeather='native complete-object ownership and connected sea';node.dataset.peakContour=JSON.stringify(asset.painting.spec.ownedContour||null);node.dataset.sourceBounds=JSON.stringify(bounds);node.dataset.paintingId=asset.painting.spec.id;
 if(group.camp){node.dataset.northseaCamp='';node.dataset.crispDock='';}
 Object.assign(node.style,{left:percent(group.dx+bounds.left,W),top:percent(group.dy+bounds.top,H),width:percent(bounds.width,W),height:'auto',maxWidth:'none',display:'block',pointerEvents:'none'});return node;
}
async function createChart(doc,copy,alphaMasks,islandSource,snow,waterURL){
 const chart=doc.createElement('div');chart.className='northsea-chart';chart.dataset.chartCopy=copy;chart.setAttribute('aria-hidden','true');
 const water=doc.createElement('div');water.className='northsea-chart-water';water.style.backgroundImage='url("'+waterURL+'")';water.style.backgroundSize=percent(1254,W)+' auto';chart.append(water);
 const northern=await mountNorthernScenery({host:chart,space:'source'});
 for(const asset of snow.assets)chart.append(snowFragment(doc,asset));
 for(const component of NORTHSEA_ISLAND_LAYOUT)chart.append(fragment(doc,{id:component.id,dx:component.offset.x,dy:component.offset.y,polygon:NORTHSEA_VISUAL_CLIPS[component.id],island:true},alphaMasks,islandSource));
 return{chart,northern};
}
function decodeImage(doc,url){return new Promise((resolve,reject)=>{
 const image=new doc.defaultView.Image();
 image.onload=()=>{if(!image.naturalWidth){reject(Error('北境美術尚未準備好。'));return;}const done=()=>resolve(image);if(typeof image.decode==='function')image.decode().then(done,reject);else done();};
 image.onerror=()=>reject(Error('北境美術暫時無法載入。'));image.src=url;
});}
async function loadImage(doc,url){const image=await decodeImage(doc,url);return{url,width:image.naturalWidth,height:image.naturalHeight};}
async function prepareSnow(doc){
 const saved=snowCache.get(doc);if(saved){saved.references++;return saved.promise;}
 const entry={references:1,assets:[],source:{url:PEAKS_URL,width:PEAKS_WIDTH,height:PEAKS_HEIGHT,role:'preserved original registration reference; current mountain paintings are listed separately'},promise:null};snowCache.set(doc,entry);
 entry.promise=(async()=>{
  for(const group of SNOW_GROUPS){
   const paintings=SCENERY_PLATES.filter(item=>item.peakGroup===group.id);
   if(!paintings.length)throw Error('北境完整山岸圖像尚未準備完成。');
   for(const spec of paintings){
   const painting=await prepareSceneryPainting(doc,spec.id),scale=NORTHSEA_CHART.sourceScale;
   const piece=sourcePiece('northsea',{x:(group.dx+group.anchor)*scale,y:group.dy*scale});
   if(!piece)throw Error('北境完整雪峰配準位置不符。');
   const origin={x:group.dx*scale+piece.offset.x,y:group.dy*scale+piece.offset.y};
   const bounds={left:(spec.left-origin.x)/scale,top:(spec.top-origin.y)/scale,width:spec.width/scale,height:spec.height/scale};
   bounds.right=bounds.left+bounds.width;bounds.bottom=bounds.top+bounds.height;
   const image=await decodeImage(doc,painting.url);
   if(image.naturalWidth!==painting.crop[2]||image.naturalHeight!==painting.crop[3])throw Error('北境完整山岸原生尺寸不符。');
   entry.assets.push({group,bounds,url:painting.url,painting,origin});
   }
  }
  return entry;
 })().catch(error=>{if(snowCache.get(doc)===entry)snowCache.delete(doc);throw error;});
 return entry.promise;
}
const entryReference=snow=>({...snow.source});
function releaseSnow(doc,snow){
 snow.references--;if(snow.references===0&&snowCache.get(doc)===snow)snowCache.delete(doc);
 // The shared scenery preparation cache owns these ordinary file URLs.
}

/** A peak group belongs to its representative peak's rigid atlas piece. Its
 * complete native silhouette must travel together, including any decorative
 * shoulder outside the old source chart's vertical cut. Camp geometry and
 * native registration are unchanged. */
export async function mountNorthseaPeaks({host,space='atlas'}={}){
 if(!host?.ownerDocument||!host.append)throw new TypeError('North Sea peaks need an existing artwork host.');
 if(space!=='atlas')throw new TypeError('Independent North Sea peaks use atlas coordinates.');
 const doc=host.ownerDocument,snow=await prepareSnow(doc),root=doc.createElement('div'),groups=[];
 root.className='continuous-northsea-peaks';root.setAttribute('aria-hidden','true');Object.assign(root.style,{position:'absolute',inset:'0',pointerEvents:'none'});
 try{
  for(const asset of snow.assets){
   const {group,bounds}=asset,scale=NORTHSEA_CHART.sourceScale,piece=sourcePiece('northsea',{x:(group.dx+group.anchor)*scale,y:group.dy*scale});
   if(!piece)throw Error('北境完整雪峰位置不符。');
   const origin={x:group.dx*scale+piece.offset.x,y:group.dy*scale+piece.offset.y},node=snowFragment(doc,asset);
   node.classList.add('continuous-northsea-peak-fragment');node.dataset.atlasPiece=piece.id;node.dataset.atlasOriginX=String(origin.x);node.dataset.atlasOriginY=String(origin.y);
   Object.assign(node.style,{position:'absolute',left:percent(origin.x+bounds.left*scale,CONTINUOUS_SCENE.width),top:percent(origin.y+bounds.top*scale,CONTINUOUS_SCENE.height),width:percent(bounds.width*scale,CONTINUOUS_SCENE.width),height:'auto'});
   await node.decode();root.append(node);groups.push({id:group.id,piece:piece.id,origin,anchor:{nativeX:group.anchor,atlasX:origin.x+group.anchor*scale},nativeFragment:{...bounds},camp:Boolean(group.camp),painting:{id:asset.painting.spec.id,sourceNative:asset.painting.sourceNative,worldFrame:[asset.painting.spec.left,asset.painting.spec.top,asset.painting.spec.width,asset.painting.spec.height],precompiled:asset.painting.precompiled===true}});
  }
  host.append(root);
 }catch(error){root.remove();releaseSnow(doc,snow);throw error;}
 let disposed=false;
 return{
  inspect:()=>({version:VERSION,kind:'four complete registered painted peak forelands in atlas space',space,groups:groups.map(group=>({...group,origin:{...group.origin},anchor:{...group.anchor},nativeFragment:{...group.nativeFragment}})),originalReference:{width:PEAKS_WIDTH,height:PEAKS_HEIGHT,sourceUnmodified:true},uniformScale:NORTHSEA_CHART.sourceScale,clippedBySourceRect:false,maskBackend:'ordinary prepared native RGBA PNG',canvasAppended:false,perFrameWork:false,disposed}),
  dispose(){if(disposed)return;disposed=true;root.remove();releaseSnow(doc,snow);},
 };
}
async function prepareAlphaMasks(doc){
 const cache=new Map();
 // Some wide transformed scenes miscompose filtered SVG CSS masks. Rasterize
 // only our vector alpha once before scene-ready; never draw any RGB artwork.
 // One detached canvas is released per mask, and both map copies reuse the PNG.
 for(const component of NORTHSEA_ISLAND_LAYOUT){
  const cssMask=maskURL(NORTHSEA_VISUAL_CLIPS[component.id],{islandId:component.id});
  const vector=await decodeImage(doc,cssMask.slice(5,-2));
  const canvas=doc.createElement('canvas');canvas.width=SW;canvas.height=SH;
  const context=canvas.getContext('2d');if(!context)throw Error('北境地景遮罩暫時無法準備。');
  context.clearRect(0,0,SW,SH);context.drawImage(vector,0,0);
  const png=canvas.toDataURL('image/png');canvas.width=1;canvas.height=1;
  const decoded=await decodeImage(doc,png);
  if(decoded.naturalWidth!==SW||decoded.naturalHeight!==SH)throw Error('北境地景遮罩尺寸不符。');
  cache.set(component.id,png);
 }
 return cache;
}

export async function mountNorthseaChart({worldHost,overviewHost,sourceImage,scene}={}){
 if(!worldHost?.ownerDocument||!overviewHost?.append)throw new TypeError('North Sea artwork needs both existing chart hosts.');
 const doc=worldHost.ownerDocument;
 if(scene&&(scene.artworkWidth!==W||scene.artworkHeight!==H))throw Error('北境大海圖尺寸不符。');
 const islandSource=(await preparedEarthSource(doc,'northsea')).url;
 const ocean=await prepareWorldOcean(doc);
 const hosts=[worldHost,overviewHost],charts=[],northern=[],snowReady=prepareSnow(doc);let assets,alphaMasks,snow;
 try{
  [assets,alphaMasks,snow]=await Promise.all([Promise.all([loadImage(doc,islandSource),loadImage(doc,ocean.url)]),prepareAlphaMasks(doc),snowReady]);
  if(assets[0].width!==SW||assets[0].height!==SH)throw Error('北境原畫尺寸不符。');
  for(const [index,host] of hosts.entries()){const mounted=await createChart(doc,index?'overview':'world',alphaMasks,islandSource,snow,ocean.url);host.classList.add('northsea-chart-host');host.append(mounted.chart);charts.push(mounted.chart);northern.push(mounted.northern);}
 }catch(error){charts.forEach(chart=>chart.remove());northern.forEach(layer=>layer.dispose());const preparedSnow=snow||await snowReady.catch(()=>null);if(preparedSnow)releaseSnow(doc,preparedSnow);hosts.forEach(host=>host.classList.remove('northsea-chart-host'));throw error;}
 if(sourceImage)sourceImage.dataset.northseaSource='';
 let disposed=false;
 const components=NORTHSEA_ISLAND_LAYOUT.map(component=>{const visualBounds=pointBounds(NORTHSEA_VISUAL_CLIPS[component.id]);return{id:component.id,center:{...component.center},offset:{...component.offset},sourceSize:{width:SW,height:SH},sourceBounds:{...component.sourceBounds},visualBounds,worldVisualBounds:{left:visualBounds.left+component.offset.x,right:visualBounds.right+component.offset.x,top:visualBounds.top+component.offset.y,bottom:visualBounds.bottom+component.offset.y}};});
 return{
  inspect:()=>({version:VERSION,kind:'native painted fragments on a wider horizontal chart',nativeChart:{width:W,height:H},sourceArtwork:{width:SW,height:SH},logicalScale:NORTHSEA_CHART.sourceScale,islandsPerCopy:5,copies:charts.length,components,snowGroups:snow.assets.map(({group:g,bounds,painting})=>({id:g.id,offset:{x:g.dx,y:g.dy},camp:Boolean(g.camp),ownershipWorld:painting.spec.ownedContour||null,nativeFragment:{...bounds},painting:painting.spec.id,sourceNative:painting.sourceNative,worldFrame:[painting.spec.left,painting.spec.top,painting.spec.width,painting.spec.height]})),campCopies:charts.length,campCompletePainting:true,snowArtwork:{kind:'complete painted forelands at original peak registrations',backend:'ordinary prepared native RGBA PNG',cacheCount:snow.assets.length,precompiled:snow.assets.every(asset=>asset.painting.precompiled===true),originalReference:entryReference(snow)},northernScenery:northern.map(layer=>layer.inspect()),islandHaloAlphaEdge:9,reviewedIslandContextExclusions:NORTHSEA_COMPONENT_EXCLUSIONS,islandInteriorsRetainCrispMask:true,campDockRetainsCrispMask:true,assets:[...assets.map(a=>({...a})),...snow.assets.map(asset=>({url:asset.url,width:asset.painting.crop[2],height:asset.painting.crop[3],role:'current complete prepared foreland'})),{...snow.source}],originalSourceFilesUnmodified:true,maskBackend:'prepared-png-alpha',maskCacheCount:alphaMasks.size,alphaMaskRender:{source:'runtime SVG vector alpha only',format:'PNG',nativeSize:{width:SW,height:SH},cacheCount:alphaMasks.size,canvasAppended:false,perFrameWork:false},disposed}),
  dispose(){if(disposed)return;disposed=true;charts.forEach(chart=>chart.remove());northern.forEach(layer=>layer.dispose());releaseSnow(doc,snow);alphaMasks.clear();hosts.forEach(host=>host.classList.remove('northsea-chart-host'));if(sourceImage)delete sourceImage.dataset.northseaSource;},
 };
}
