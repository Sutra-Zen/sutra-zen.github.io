import {featherExteriorWater} from './water-edges.js?v=world-earth-roads-1';

/** Offline native preparation only. A complete, separately authored local
 * painting replaces an object and its surrounding landing/sea. Original PNGs
 * remain unchanged; production reads the final prepared master directly. */
export async function applyNativeSceneryCorrections(doc,context,width,height,spec){
 if(!spec.corrections?.length)return null;
 const records=[];
 for(const correction of spec.corrections){
  const [left,top,w,h]=correction.targetNativeRect||[];
  if(![left,top,w,h].every(Number.isInteger)||left<0||top<0||w<=0||h<=0||left+w>width||top+h>height)throw Error('局部地景原生範圍不符。');
  const image=new doc.defaultView.Image();image.src=correction.source;await image.decode();
  const canvas=doc.createElement('canvas');canvas.width=w;canvas.height=h;
  try{
   const patch=canvas.getContext('2d',{willReadFrequently:true});if(!patch)throw Error('局部地景尚未準備完成。');
   patch.imageSmoothingQuality='high';patch.drawImage(image,0,0,w,h);
   const margin=correction.waterEdgeNative??14;
   if(!Number.isFinite(margin)||margin<0)throw Error('局部海面接續設定不符。');
   const water=featherExteriorWater(patch,w,h,w,h,margin,{bottomConnectedOnly:true});
   const trace=polygon=>{polygon.forEach(([x,y],i)=>patch[i?'lineTo':'moveTo'](x-left,y-top));patch.closePath();};
   if(correction.opaqueWaterPolygonsNative?.length){
    patch.save();patch.beginPath();for(const polygon of correction.opaqueWaterPolygonsNative)trace(polygon);
    patch.clip();patch.drawImage(image,0,0,w,h);patch.restore();
   }
   const polygon=correction.ownedContourNative||[[left,top],[left+w,top],[left+w,top+h],[left,top+h]];
   if(polygon.length<3||!polygon.every(point=>point.length===2&&point.every(Number.isFinite)))throw Error('局部地景輪廓不符。');
   const d='M'+polygon.map(([x,y])=>(x-left)+' '+(y-top)).join('L')+'Z';
   const edge=correction.edgeNative??1;
   if(!Number.isFinite(edge)||edge<0)throw Error('局部地景邊緣設定不符。');
   const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><defs><filter id="edge" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="'+edge+'"/></filter></defs><path fill="white" filter="url(#edge)" d="'+d+'"/></svg>';
   const alpha=new doc.defaultView.Image();alpha.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await alpha.decode();
   patch.globalCompositeOperation='destination-in';patch.drawImage(alpha,0,0);
   context.save();context.globalCompositeOperation='source-over';context.drawImage(canvas,left,top);context.restore();
   records.push({id:correction.id,source:correction.source,sourceNative:[image.naturalWidth,image.naturalHeight],targetNativeRect:[left,top,w,h],targetCoordinateSpace:'parent prepared/cropped native canvas',ownedContourNative:polygon,water,opaqueWaterPolygonsNative:correction.opaqueWaterPolygonsNative||[],sourceOriginalPNGRewritten:false,preparedMasterRGBComposited:true});
  }finally{canvas.width=canvas.height=1;}
 }
 return records;
}

/** Binary source ownership only. A cropped source fragment returns to the
 * complete object already present in the opaque underlying painting. */
export function retireReviewedNativeObjects(ctx,width,height,objects){
 if(!objects?.length)return null;
 const image=ctx.getImageData(0,0,width,height),p=image.data,old=new Uint8ClampedArray(p),inside=(x,y,poly)=>{let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;},mask=new Uint8Array(width*height),out=[];
 for(const object of objects){let pixels=0,alphaChanged=0;const poly=object.nativeContour;for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(inside(x+.5,y+.5,poly)){const i=y*width+x,k=i*4;mask[i]=1;pixels++;if(p[k+3]!==0)alphaChanged++;p[k+3]=0;}out.push({id:object.id,nativeContour:poly,pixels,alphaChanged});}
 let RGBChanged=0,outsideRetiredAlphaChanged=0;for(let i=0;i<mask.length;i++){const k=i*4;if(p[k]!==old[k]||p[k+1]!==old[k+1]||p[k+2]!==old[k+2])RGBChanged++;if(!mask[i]&&p[k+3]!==old[k+3])outsideRetiredAlphaChanged++;}
 ctx.putImageData(image,0,0);return{kind:'binary-source-fragment-retired-to-complete-underlay-object',objects:out,RGBChanged,outsideRetiredAlphaChanged};
}

/** Offline alpha ownership only, inside explicitly reviewed bare sea pockets.
 * Reflected brushstroke cores retire completely. The remaining source sea
 * joins its original alpha at the pocket's boundary; no land/beam RGB is drawn.
 */
export function retireReviewedWaterContext(ctx,width,height,items){
 if(!items?.length)return null;
 const inside=(x,y,p)=>{let q=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])q=!q;}return q;};
 const distance=(x,y,p)=>{let out=Infinity;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1],n=dx*dx+dy*dy,t=n?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/n)):0;out=Math.min(out,Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t));}return out;};
 const image=ctx.getImageData(0,0,width,height),p=image.data,old=new Uint8ClampedArray(p),gate=new Uint8Array(width*height),records=[];
 for(const item of items){const pocket=item.waterPocketNative,cores=item.retiredCoresNative,left=Math.max(0,Math.floor(Math.min(...pocket.map(p=>p[0])))),right=Math.min(width-1,Math.ceil(Math.max(...pocket.map(p=>p[0])))),top=Math.max(0,Math.floor(Math.min(...pocket.map(p=>p[1])))),bottom=Math.min(height-1,Math.ceil(Math.max(...pocket.map(p=>p[1]))));let changed=0,corePixels=0,coreOpaqueAfter=0,gatePixels=0;
  for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){const xx=x+.5,yy=y+.5;if(!inside(xx,yy,pocket))continue;const i=y*width+x,k=i*4;gate[i]=1;gatePixels++;const core=cores.some(poly=>inside(xx,yy,poly));let f;
   if(core){f=0;corePixels++;}else{const dc=Math.min(...cores.map(poly=>distance(xx,yy,poly))),dp=distance(xx,yy,pocket),z=dc/(dc+dp);f=z*z*(3-2*z);}
   const a=Math.min(p[k+3],Math.round(p[k+3]*f));if(a!==p[k+3])changed++;p[k+3]=a;if(core&&a!==0)coreOpaqueAfter++;
  }
  records.push({id:item.id,gatePixels,corePixels,alphaChanged:changed,coreOpaqueAfter,rule:'binary complete reflected cores; explicit sea-only adaptive smoothstep to original alpha at pocket boundary'});
 }
 let RGBChanged=0,outsideWaterPocketAlphaChanged=0;for(let i=0;i<width*height;i++){const k=i*4;if(p[k]!==old[k]||p[k+1]!==old[k+1]||p[k+2]!==old[k+2])RGBChanged++;if(!gate[i]&&p[k+3]!==old[k+3])outsideWaterPocketAlphaChanged++;}
 ctx.putImageData(image,0,0);return{kind:'reviewed-bare-sea-context-retirement-no-colour-edit',items:records,RGBChanged,outsideWaterPocketAlphaChanged};
}
