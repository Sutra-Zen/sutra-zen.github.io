import {featherExteriorWater} from './water-edges.js?v=world-earth-roads-1';
import {featherExteriorSoil,featherLeftRoadSoilAfterWater} from './soil-edges.js?v=single-painted-world-1';
import {SCENERY_PLATES} from './scenery-layout.js?v=single-painted-world-1';
import {CONTINUOUS_PIECES} from '../continuous/layout.js?v=continuous-world-1';
import {structuralEarthRecords} from './paint.js?v=single-painted-world-1';
import {preparedArtRecord} from './prepared-art.js?v=single-painted-world-1';
import {nativePaintingWaterPoints,paintingWaterOwner} from './painting-water.js?v=world-earth-roads-1';
import {featherReviewedNorthernSnow} from './snow-edges.js?v=world-earth-roads-1';
import {applyNativeSceneryCorrections} from './native-corrections.js?v=world-earth-roads-1';
import {featherOwnedSea} from './owner-sea-edges.js?v=world-earth-roads-1';
import {prepareRegisteredJunction} from './registered-junction.js?v=single-painted-world-1';
import {prepareNativeOwnership} from './native-ownership.js?v=single-painted-world-1';
export {SCENERY_PLATES};
const cache=new WeakMap();
const inRect=(p,r)=>p[0]>=r.left&&p[0]<=r.left+r.width&&p[1]>=r.top&&p[1]<=r.top+r.height;
function ownedStructures(spec){
 if(spec.preserveStructures===false)return[];
 const holes=[];
 for(const piece of CONTINUOUS_PIECES){
  // The expanded peninsula is owned by whole new headland paintings. The old
  // source windows include foreign mainland roofs and rectangular cliff ends.
  if(piece.regionId==='northsea'||piece.regionId==='peninsula')continue;
  for(const r of structuralEarthRecords(piece.regionId)){
   const points=r.polygon.map(([x,y])=>[x*1.25,y*1.25]);
   // A source object crossing an old crop must be painted whole by its new
   // transition, rather than preserving a disconnected original half.
   if(!points.every(p=>inRect(p,piece.sourceRect)))continue;
   const global=points.map(([x,y])=>[x+piece.offset.x,y+piece.offset.y]);
   if(global.some(p=>inRect(p,spec)))holes.push(global);
  }
 }
 return holes;
}
async function prepare(doc,spec){
 let own=cache.get(doc);if(!own){own=new Map();cache.set(doc,own);}if(own.has(spec.id))return own.get(spec.id);
 const promise=(async()=>{
  const compiled=preparedArtRecord(doc,'scenery',spec.id,spec);if(compiled)return{...compiled,spec};
  const source=new doc.defaultView.Image();source.src=spec.source;await source.decode();
  const crop=spec.crop||[0,0,source.naturalWidth,source.naturalHeight],w=crop[2],h=crop[3],canvas=doc.createElement('canvas');canvas.width=w;canvas.height=h;
  try{
   if(crop[0]<0||crop[1]<0||crop[0]+w>source.naturalWidth||crop[1]+h>source.naturalHeight)throw Error('海岸來源框不符。');
   const ctx=canvas.getContext('2d');if(!ctx)throw Error('地景圖層尚未準備好。');ctx.drawImage(source,...crop,0,0,w,h);
   const finish=async metadata=>{
    const bytes=ctx.getImageData(0,0,w,h).data;let probe=null;for(let y=16;y<h&&!probe;y+=19)for(let x=16;x<w;x+=19)if(bytes[(y*w+x)*4+3]===255){probe={x,y,alpha:255};break;}
    if(!probe)throw Error('地景圖層未能完整顯示。');
    const waterGlints=spec.waterGlints===false?[]:nativePaintingWaterPoints(bytes,w,h,spec);
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('地景準備失敗。')),'image/png'));
    return{url:doc.defaultView.URL.createObjectURL(blob),...metadata,waterGlints,sourceNative:[source.naturalWidth,source.naturalHeight],crop,probe,spec};
   };
   if(spec.registeredJunction){const registeredJunction=await prepareRegisteredJunction(doc,ctx,w,h,spec);return await finish({waterEdge:null,soilEdge:null,registeredJunction});}
   if(spec.nativeOwnership){const nativeOwnership=await prepareNativeOwnership(doc,ctx,w,h,spec.nativeOwnership);return await finish({waterEdge:null,soilEdge:null,nativeOwnership});}
   const nativeCorrections=await applyNativeSceneryCorrections(doc,ctx,w,h,spec);
   const correctedOriginal=nativeCorrections&&spec.opaqueWaterPolygonsWorld?.length?ctx.getImageData(0,0,w,h):null;
   const soilEdge=/^(region-transition|peninsula-ground|peninsula-head|coastal-link)$/.test(spec.kind)?featherExteriorSoil(ctx,w,h,spec.width,spec.height):null;
   const waterEdge=featherExteriorWater(ctx,w,h,spec.width,spec.height,88,spec.bottomConnectedSea?{bottomConnectedOnly:true}:undefined);
   // A complete new timber span also retires the old pier silhouettes below
   // it. Keep the new painter's original water and pile pixels opaque through
   // those exact object envelopes, so water-edge alpha cannot reveal old piles.
   if(spec.opaqueWaterPolygonsWorld?.length){
    ctx.save();ctx.beginPath();
    for(const p of spec.opaqueWaterPolygonsWorld){
     p.forEach(([x,y],i)=>ctx[i?'lineTo':'moveTo']((x-spec.left)/spec.width*w,(y-spec.top)/spec.height*h));ctx.closePath();
    }
    ctx.clip();
    if(correctedOriginal){
     const retained=doc.createElement('canvas');retained.width=w;retained.height=h;
     try{const c=retained.getContext('2d');if(!c)throw Error('局部地景保留圖層未準備好。');c.putImageData(correctedOriginal,0,0);ctx.drawImage(retained,0,0);}finally{retained.width=retained.height=1;}
    }else ctx.drawImage(source,...crop,0,0,w,h);
    ctx.restore();
   }
   const reviewedSnowEdge=featherReviewedNorthernSnow(ctx,w,h,spec);
   const reviewedSoilEdge=spec.soilEdgeAfterWater?featherLeftRoadSoilAfterWater(ctx,w,h,spec,spec.soilEdgeAfterWater):null;
   const reviewedOwnerSeaEdge=featherOwnedSea(ctx,w,h,spec);
   const path=p=>'M'+p.map(([x,y])=>[(x-spec.left)/spec.width*w,(y-spec.top)/spec.height*h].join(' ')).join('L')+'Z';
   let holes=[...ownedStructures(spec),...(spec.retiredContours||[])].map(p=>'<path d="'+path(p)+'"/>').join('');
   if(Number.isFinite(spec.maxY))holes+='<rect x="0" y="'+((spec.maxY-spec.top)/spec.height*h)+'" width="'+w+'" height="'+h+'"/>';
   const sigma=spec.edgeNative||1.25;
   const inset=spec.insetNative??3;
   const shape=(spec.ownedContour?'<path d="'+path(spec.ownedContour)+'" fill="white" filter="url(#edge)"/>':'<rect x="'+inset+'" y="'+inset+'" width="'+(w-2*inset)+'" height="'+(h-2*inset)+'" fill="white" filter="url(#edge)"/>')+(spec.opaqueTop?'<rect x="3" y="0" width="'+(w-6)+'" height="8" fill="white"/>':'');
   const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><defs><filter id="edge" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="'+sigma+'"/></filter><mask id="owned" maskUnits="userSpaceOnUse" x="0" y="0" width="'+w+'" height="'+h+'"><rect width="100%" height="100%" fill="white"/><g fill="black">'+holes+'</g></mask></defs><g mask="url(#owned)">'+shape+'</g></svg>';
   const alpha=new doc.defaultView.Image();alpha.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await alpha.decode();ctx.globalCompositeOperation='destination-in';ctx.drawImage(alpha,0,0);
   return await finish({waterEdge,soilEdge,reviewedSoilEdge,...(nativeCorrections?{nativeCorrections}:{}),...(reviewedSnowEdge?{reviewedSnowEdge}:{}),...(reviewedOwnerSeaEdge?{reviewedOwnerSeaEdge}:{})});
  }finally{canvas.width=canvas.height=1;}
 })().catch(error=>{own.delete(spec.id);throw error;});own.set(spec.id,promise);return promise;
}
export async function prepareSceneryPainting(doc,id){
 const spec=SCENERY_PLATES.find(item=>item.id===id);
 if(!spec)throw Error('接續地景尚未準備完成。');
 return prepare(doc,spec);
}
export async function prepareScenery(doc){const paintings=[];for(const s of SCENERY_PLATES)paintings.push(await prepare(doc,s));return paintings;}
export async function mountScenery({host,paintings}={}){
 const elements=[],water=paintingWaterOwner(host);for(const p of paintings){const s=p.spec,e=host.ownerDocument.createElement('img');e.src=p.url;e.alt='';e.draggable=false;e.className='continuous-scenery-plate';e.dataset.sceneryId=s.id;e.dataset.connection=s.id;e.setAttribute('aria-hidden','true');await e.decode();Object.assign(e.style,{position:'absolute',left:s.left+'px',top:s.top+'px',width:s.width+'px',height:s.height+'px',maxWidth:'none',pointerEvents:'none'});host.append(e);elements.push(e);water.add(p);}
 return{update:state=>water.update(state),inspect:()=>({version:'world-earth-roads-1',rendering:'ordinary-native-RGBA-with-opaque-interiors',water:water.inspect(),paintings:paintings.map(p=>({id:p.spec.id,sourceNative:p.sourceNative,paintedNative:p.crop.slice(2),bounds:{left:p.spec.left,top:p.spec.top,width:p.spec.width,height:p.spec.height},opaqueProbe:p.probe,rotation:0,mirrored:false,kind:p.spec.kind,maxY:p.spec.maxY??null}))}),dispose(){water.dispose();elements.forEach(e=>e.remove());}};
}
