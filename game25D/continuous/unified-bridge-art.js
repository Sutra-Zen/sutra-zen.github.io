/** One complete native painting owns the Effort-to-peninsula crossing.
 * This replaces both the inserted upper bridge and the old market/railed
 * bridge in the continuous view. Original regional paintings stay intact. */
export const UNIFIED_EFFORT_BRIDGE = Object.freeze({
 version:'unified-effort-bridge-1',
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
// Feather only the organic perimeter. South of the timber end the patch
// contracts around the existing clear stone approach and stops before its
// cross street, retaining the original curved gardens instead of a new tile.
const ALPHA_SVG='<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1536" viewBox="0 0 1024 1536"><defs><filter id="edge" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="10"/></filter></defs><path fill="white" filter="url(#edge)" d="M90 22 C240 30 785 30 930 22 L948 130 Q980 300 942 510 Q1000 700 946 910 Q980 1100 880 1225 Q795 1285 650 1330 Q600 1350 578 1380 Q543 1410 516 1430 L505 1448 Q450 1460 397 1448 L383 1425 Q365 1395 335 1370 Q260 1330 205 1290 Q108 1238 92 1140 Q45 985 90 830 Q48 660 90 495 Q42 318 84 150 Z"/></svg>';
const alphaByDocument=new WeakMap();
function preparedAlpha(doc){
 if(!alphaByDocument.has(doc))alphaByDocument.set(doc,(async()=>{
  const alpha=new doc.defaultView.Image();alpha.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ALPHA_SVG);await alpha.decode();
  // Prepare just the vector alpha once. Native artwork RGB is never rewritten;
  // a raster alpha also avoids filtered-SVG compositor gaps on a wide world.
  const canvas=doc.createElement('canvas');canvas.width=1024;canvas.height=1536;canvas.getContext('2d').drawImage(alpha,0,0);return canvas.toDataURL('image/png');
 })());
 return alphaByDocument.get(doc);
}
export async function mountUnifiedEffortBridge({host}={}){
 if(!host)throw new TypeError('A continuous artwork host is required.');
 const doc=host.ownerDocument,spec=UNIFIED_EFFORT_BRIDGE;
 const source=new doc.defaultView.Image();source.src=spec.source;await source.decode();
 if(source.naturalWidth!==spec.nativeWidth||source.naturalHeight!==spec.nativeHeight)throw new Error('精進平原跨海木橋原畫尺寸不符。');
 const e=doc.createElement('div');e.className='continuous-unified-effort-bridge';
 e.dataset.connection='effort-peninsula';e.dataset.artVersion=spec.version;e.setAttribute('aria-hidden','true');
 const mask='url("'+await preparedAlpha(doc)+'")';
 Object.assign(e.style,{position:'absolute',pointerEvents:'none',left:spec.left+'px',top:spec.top+'px',width:spec.nativeWidth*spec.scale+'px',height:spec.nativeHeight*spec.scale+'px',backgroundImage:'url("'+spec.source+'")',backgroundSize:'100% 100%',backgroundRepeat:'no-repeat',maskImage:mask,webkitMaskImage:mask,maskSize:'100% 100%',webkitMaskSize:'100% 100%',maskRepeat:'no-repeat',webkitMaskRepeat:'no-repeat'});
 host.append(e);
 return{element:e,inspect:()=>({version:spec.version,connection:'effort-peninsula',nativeSize:[source.naturalWidth,source.naturalHeight],scale:spec.scale,bounds:{left:spec.left,top:spec.top,width:spec.nativeWidth*spec.scale,height:spec.nativeHeight*spec.scale},oneContinuousPainting:true,replacedForeground:[...REPLACED_BRIDGE_OCCLUDERS]}),dispose(){e.remove();}};
}
