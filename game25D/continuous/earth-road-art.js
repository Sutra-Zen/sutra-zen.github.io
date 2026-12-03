/** Local artwork sample: bamboo east approach to the capital's west plaza.
 * Road support, collision, route points and foreground depths remain authored. */
export const BAMBOO_EARTH_ROAD=Object.freeze({
 version:'bamboo-earth-road-1',
 source:new URL('./assets/bamboo-wisdom-earth-road-v1.png',import.meta.url).href,
 nativeWidth:1536,nativeHeight:1024,scale:1,left:8520,top:2660,
});
// The contour covers the complete original floors AND the wider old seam
// paving, with painted flower verges around both. Flat ends stop at the creek
// approach and capital plaza, before the nearby pillar. This is never floor.
const ALPHA_SVG='<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="1024" viewBox="0 0 1536 1024"><defs><filter id="edge" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="8"/></filter></defs><path fill="white" filter="url(#edge)" d="M5 382 L78 360 L96 360 L216 380 L324 400 L501 425 L697 440 L887 440 L965 430 L1069 390 L1190 370 L1415 380 L1415 490 L1190 555 L1088 590 L1003 645 L927 690 L697 710 L501 660 L320 625 L212 595 L100 550 L78 525 L5 486 Z"/></svg>';
const artworkByDocument=new WeakMap();
function preparedArtwork(doc,source){
 if(!artworkByDocument.has(doc))artworkByDocument.set(doc,(async()=>{
  const spec=BAMBOO_EARTH_ROAD,mask=doc.createElement('canvas'),paint=doc.createElement('canvas');
  mask.width=paint.width=spec.nativeWidth;mask.height=paint.height=spec.nativeHeight;
  try{
   const alpha=mask.getContext('2d'),ctx=paint.getContext('2d');
   if(!alpha||!ctx)throw new Error('竹林土路圖層尚未準備好。');
   const vector=new doc.defaultView.Image();vector.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ALPHA_SVG);await vector.decode();
   alpha.drawImage(vector,0,0);ctx.drawImage(source,0,0);
   ctx.globalCompositeOperation='destination-in';ctx.drawImage(mask,0,0);
   const roadAlpha=ctx.getImageData(748,547,1,1).data[3],cornerAlpha=ctx.getImageData(0,0,1,1).data[3];
   if(roadAlpha<250||cornerAlpha>5)throw new Error('竹林土路圖層未能完整顯示，請重新載入。');
   const url=paint.toDataURL('image/png');if(!url.startsWith('data:image/png;base64,'))throw new Error('竹林土路圖層未能準備完成。');
   return{url,roadAlpha,cornerAlpha};
  }finally{mask.width=mask.height=paint.width=paint.height=1;}
 })().catch(error=>{artworkByDocument.delete(doc);throw error;}));
 return artworkByDocument.get(doc);
}
export async function mountBambooEarthRoad({host}={}){
 if(!host)throw new TypeError('A continuous artwork host is required.');
 const doc=host.ownerDocument,spec=BAMBOO_EARTH_ROAD,source=new doc.defaultView.Image();
 source.src=spec.source;await source.decode();
 if(source.naturalWidth!==spec.nativeWidth||source.naturalHeight!==spec.nativeHeight)throw new Error('竹林土路原畫尺寸不符。');
 // Prepare once at native resolution. Ordinary RGBA IMG avoids WebKit's
 // large transformed-world CSS-mask failure in both walk view and overview.
 const prepared=await preparedArtwork(doc,source),e=doc.createElement('img');
 e.className='continuous-bamboo-earth-road';e.alt='';e.draggable=false;e.src=prepared.url;await e.decode();
 e.dataset.connection='bamboo-wisdom';e.dataset.artVersion=spec.version;e.setAttribute('aria-hidden','true');
 Object.assign(e.style,{position:'absolute',pointerEvents:'none',display:'block',left:spec.left+'px',top:spec.top+'px',width:spec.nativeWidth*spec.scale+'px',height:spec.nativeHeight*spec.scale+'px',maxWidth:'none'});
 host.append(e);
 return{element:e,inspect:()=>({version:spec.version,connection:'bamboo-wisdom',nativeSize:[source.naturalWidth,source.naturalHeight],scale:spec.scale,bounds:{left:spec.left,top:spec.top,width:spec.nativeWidth*spec.scale,height:spec.nativeHeight*spec.scale},rendering:'ordinary-native-RGBA-image-without-CSS-mask',alphaPreparation:'road-floor-and-kerb-Gaussian-native-mask',roadAlpha:prepared.roadAlpha,cornerAlpha:prepared.cornerAlpha,geometryChanged:false}),dispose(){e.remove();}};
}
