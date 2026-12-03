/** One complete native painting owns the Effort-to-peninsula crossing.
 * This replaces both the inserted upper bridge and the old market/railed
 * bridge in the continuous view. Original regional paintings stay intact. */
export const UNIFIED_EFFORT_BRIDGE = Object.freeze({
 version:'visible-bridge-2',
 source:new URL('./assets/unified-effort-bridge.png',import.meta.url).href,
 nativeWidth:1024,nativeHeight:1536,
 scale:.75,left:5563.125,top:3350,
});
export const REPLACED_BRIDGE_OCCLUDERS = new Set([
 'timber-street-front-west-lantern','timber-street-front-east-lantern',
 'timber-street-east-open-rail','timber-street-west-open-rail',
 'west-market-low-eave',
]);
export function replacesBridgeForeground(regionId,pieceId,occluder){
 return regionId==='peninsula'&&pieceId==='ethics'&&REPLACED_BRIDGE_OCCLUDERS.has(occluder.id)
  ||regionId==='effort'&&/^south-(?:left|right)-ground-rail-/.test(occluder.id)&&(occluder.sourceFoot?.y??0)>=840;
}
// Prepare the native painting once and render it as an ordinary image.
// WebKit can drop a CSS-masked child of the very large transformed world even
// though its PNG is decoded and its element has a normal bounding rectangle.
// Keep that compositor path out of both the world and the overview.
const ALPHA_SVG='<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1536" viewBox="0 0 1024 1536"><defs><filter id="edge" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="10"/></filter></defs><path fill="white" filter="url(#edge)" d="M90 22 C240 30 785 30 930 22 L948 130 Q980 300 942 510 Q1000 700 946 910 Q980 1100 880 1225 Q795 1285 650 1330 Q600 1350 578 1380 Q543 1410 516 1430 L505 1448 Q450 1460 397 1448 L383 1425 Q365 1395 335 1370 Q260 1330 205 1290 Q108 1238 92 1140 Q45 985 90 830 Q48 660 90 495 Q42 318 84 150 Z"/></svg>';
const artworkByDocument=new WeakMap();
function preparedArtwork(doc,source){
 if(!artworkByDocument.has(doc))artworkByDocument.set(doc,(async()=>{
  const spec=UNIFIED_EFFORT_BRIDGE,mask=doc.createElement('canvas'),paint=doc.createElement('canvas');
  mask.width=paint.width=spec.nativeWidth;mask.height=paint.height=spec.nativeHeight;
  try{
   const alpha=mask.getContext('2d'),ctx=paint.getContext('2d');
   if(!alpha||!ctx)throw new Error('跨海木橋圖層尚未準備好。');
   // Keep the original Gaussian alpha exactly. The failing path was its
   // CSS application to the large world, not this valid source mask.
   const vector=new doc.defaultView.Image();vector.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ALPHA_SVG);await vector.decode();
   alpha.drawImage(vector,0,0);
   ctx.drawImage(source,0,0);ctx.globalCompositeOperation='destination-in';ctx.drawImage(mask,0,0);
   // Validate the pixels, rather than silently installing a transparent road.
   const bridgeAlpha=ctx.getImageData(470,850,1,1).data[3],cornerAlpha=ctx.getImageData(0,0,1,1).data[3];
   if(bridgeAlpha<250||cornerAlpha>5)throw new Error('跨海木橋圖層未能完整顯示，請重新載入。');
   const url=paint.toDataURL('image/png');if(!url.startsWith('data:image/png;base64,'))throw new Error('跨海木橋圖層未能準備完成。');
   return{url,bridgeAlpha,cornerAlpha};
  }finally{
   // Safari keeps canvas buffers until explicitly resized; these are not
   // scene renderers and are never retained after the one-time preparation.
   mask.width=mask.height=paint.width=paint.height=1;
  }
 })().catch(error=>{artworkByDocument.delete(doc);throw error;}));
 return artworkByDocument.get(doc);
}
export async function mountUnifiedEffortBridge({host}={}){
 if(!host)throw new TypeError('A continuous artwork host is required.');
 const doc=host.ownerDocument,spec=UNIFIED_EFFORT_BRIDGE;
 const source=new doc.defaultView.Image();source.src=spec.source;await source.decode();
 if(source.naturalWidth!==spec.nativeWidth||source.naturalHeight!==spec.nativeHeight)throw new Error('精進平原跨海木橋原畫尺寸不符。');
 const prepared=await preparedArtwork(doc,source),e=doc.createElement('img');
 e.className='continuous-unified-effort-bridge';e.alt='';e.draggable=false;e.src=prepared.url;await e.decode();
 e.dataset.connection='effort-peninsula';e.dataset.artVersion=spec.version;e.setAttribute('aria-hidden','true');
 Object.assign(e.style,{position:'absolute',pointerEvents:'none',display:'block',left:spec.left+'px',top:spec.top+'px',width:spec.nativeWidth*spec.scale+'px',height:spec.nativeHeight*spec.scale+'px',maxWidth:'none'});
 host.append(e);
 return{element:e,inspect:()=>({version:spec.version,connection:'effort-peninsula',nativeSize:[source.naturalWidth,source.naturalHeight],scale:spec.scale,bounds:{left:spec.left,top:spec.top,width:spec.nativeWidth*spec.scale,height:spec.nativeHeight*spec.scale},oneContinuousPainting:true,rendering:'ordinary-native-RGBA-image-without-CSS-mask',alphaPreparation:'original-Gaussian-native-mask',bridgeAlpha:prepared.bridgeAlpha,cornerAlpha:prepared.cornerAlpha,replacedForeground:[...REPLACED_BRIDGE_OCCLUDERS]}),dispose(){e.remove();}};
}
