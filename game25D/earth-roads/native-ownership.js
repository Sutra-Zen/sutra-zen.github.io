// Offline, intrinsic-size preparation for reviewed complete coastal objects.
// Ordinary gameplay reads the baked PNG; it does not run this canvas work.
const inside=(x,y,p)=>{let yes=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;};
const path=p=>'M'+p.map(v=>v.join(' ')).join('L')+'Z';
async function decodeMask(doc,width,height,polygons,radius=0){
 const canvas=doc.createElement('canvas');canvas.width=width;canvas.height=height;
 try{
  const image=new doc.defaultView.Image(),filter=radius?'<defs><filter id="water" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="'+radius+'"/></filter></defs>':'';
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'">'+filter+'<g fill="white"'+(radius?' filter="url(#water)"':'')+'>'+polygons.map(p=>'<path d="'+path(p)+'"/>').join('')+'</g></svg>');await image.decode();
  const context=canvas.getContext('2d');if(!context)throw Error('海岸物件遮罩尚未準備好。');context.drawImage(image,0,0);return context.getImageData(0,0,width,height).data;
 }finally{canvas.width=canvas.height=1;}
}
export async function prepareNativeOwnership(doc,context,width,height,plan){
 if(plan.nativeSize?.[0]!==width||plan.nativeSize?.[1]!==height||!Array.isArray(plan.polygonsNative)||!plan.polygonsNative.length)throw Error('海岸原生物件範圍不符。');
 const water=plan.waterFeather,regions=water?.regionsNative??[],radius=water?.radiusNative??0;
 if(!Number.isFinite(radius)||radius<0||radius>8||regions.length&&radius===0)throw Error('海岸純水接色範圍不符。');
 for(const polygon of [...plan.polygonsNative,...regions])if(!Array.isArray(polygon)||polygon.length<3||polygon.some(p=>!Array.isArray(p)||p.length!==2||!p.every(Number.isFinite)||p[0]<0||p[0]>width||p[1]<0||p[1]>height))throw Error('海岸物件輪廓超出原生圖框。');
 const pixels=context.getImageData(0,0,width,height),before=new Uint8ClampedArray(pixels.data),hard=await decodeMask(doc,width,height,plan.polygonsNative),soft=regions.length?await decodeMask(doc,width,height,plan.polygonsNative,radius):null;
 let waterFeatherPixels=0,waterCanvasEdgePixels=0,opaqueObjectPixels=0;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const k=(y*width+x)*4,waterOnly=soft&&regions.some(p=>inside(x+.5,y+.5,p));
  // The soft mask is never sampled on an unreviewed plant, rock or building.
  let alpha=waterOnly?soft[k+3]:hard[k+3];
  if(waterOnly){
   // A Gaussian alone remains about half-opaque at the PNG boundary. Finish
   // the explicitly reviewed open-sea rim at zero, including white crests.
   const t=Math.max(0,Math.min(1,Math.min(x,y,width-1-x,height-1-y)/(radius*3))),next=Math.round(alpha*t*t*(3-2*t));
   if(next!==alpha)waterCanvasEdgePixels++;alpha=next;
  }
  if(waterOnly&&alpha!==hard[k+3])waterFeatherPixels++;
  pixels.data[k+3]=Math.round(before[k+3]*alpha/255);
  if(pixels.data[k+3]===255)opaqueObjectPixels++;
 }
 context.putImageData(pixels,0,0);
 // Canvas premultiplication may round translucent water channels. Fully
 // opaque retained objects must keep every decoded source RGB byte exactly.
 const after=context.getImageData(0,0,width,height).data;let opaqueRGBMismatches=0;
 for(let k=0;k<after.length;k+=4)if(after[k+3]===255&&(after[k]!==before[k]||after[k+1]!==before[k+1]||after[k+2]!==before[k+2]))opaqueRGBMismatches++;
 if(opaqueRGBMismatches)throw Error('完整海岸物件的原生色彩被改動。');
 return{kind:'complete native object ownership; binary land contours and reviewed sea-only alpha',nativeSize:[width,height],objectPolygons:plan.polygonsNative.length,waterRegions:regions.length,waterRadiusNative:radius,waterFeatherPixels,waterCanvasEdgePixels,opaqueObjectPixels,opaqueRGBMismatches,reviewSHA256:plan.reviewSHA256??null};
}
