// One-time native PNG preparation for the reviewed F/P junction. Banks use
// binary whole-object ownership; only empty soil and verified deep sea blend.
const inside=(x,y,p)=>{let yes=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;};
const blue=(r,g,b)=>b>r*1.8&&g>r*1.45&&b>g*1.08&&b>100;
const soil=(r,g,b)=>r>180&&g>110&&b<170&&r>g*1.2&&g>b*1.2;
const clamp=v=>Math.max(0,Math.min(1,v));
async function readReference(doc,reference){
 const image=new doc.defaultView.Image();image.src=reference.source;await image.decode();
 const canvas=doc.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
 try{const context=canvas.getContext('2d');if(!context)throw Error('接景參考尚未準備好。');context.drawImage(image,0,0);return{...reference,width:canvas.width,height:canvas.height,pixels:context.getImageData(0,0,canvas.width,canvas.height).data};}
 finally{canvas.width=canvas.height=1;}
}
function referencePixel(references,x,y){
 const reference=[...references].reverse().find(r=>x>=r.frame[0]&&x<r.frame[0]+r.frame[2]&&y>=r.frame[1]&&y<r.frame[1]+r.frame[3]);
 if(!reference)return null;
 const px=Math.max(0,Math.min(reference.width-1,Math.floor((x-reference.frame[0])/reference.frame[2]*reference.width))),py=Math.max(0,Math.min(reference.height-1,Math.floor((y-reference.frame[1])/reference.frame[3]*reference.height))),k=(py*reference.width+px)*4;
 return reference.pixels.subarray(k,k+3);
}
function soilRow(rows,y){
 for(let i=1;i<rows.length;i++){const a=rows[i-1],b=rows[i];if(y>=a[0]&&y<=b[0]){const t=(y-a[0])/(b[0]-a[0]);return[Math.round(a[1]+(b[1]-a[1])*t),Math.round(a[2]+(b[2]-a[2])*t)];}}
 throw Error('接景裸土範圍不符。');
}
export async function prepareRegisteredJunction(doc,ctx,width,height,spec){
 const plan=spec.registeredJunction;
 if(width!==plan.nativeSize[0]||height!==plan.nativeSize[1]||plan.soilRowsNative[0][0]!==0||plan.soilRowsNative.at(-1)[0]!==height-1)throw Error('接景原生裁框不符。');
 const image=ctx.getImageData(0,0,width,height),pixels=image.data,before=new Uint8ClampedArray(pixels),mask=new Uint8Array(width*height),polygon=plan.contourNative;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++)mask[y*width+x]=inside(x+.5,y+.5,polygon)?255:0;
 // The blurred mask is sampled exclusively in the separately reviewed deep
 // sea envelope. Its pixels are never applied to rocks, leaves or flowers.
 const sigma=plan.seaBandLogical*height/spec.height,path='M'+polygon.map(p=>p.join(' ')).join('L')+'Z',blurImage=new doc.defaultView.Image(),blurCanvas=doc.createElement('canvas');
 blurCanvas.width=width;blurCanvas.height=height;
 let soft;
 try{
  blurImage.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"><defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="'+sigma+'"/></filter></defs><path d="'+path+'" fill="white" filter="url(#blur)"/></svg>');await blurImage.decode();
  const context=blurCanvas.getContext('2d');if(!context)throw Error('接景海面尚未準備好。');context.drawImage(blurImage,0,0);soft=context.getImageData(0,0,width,height).data;
 }finally{blurCanvas.width=blurCanvas.height=1;}
 const references=await Promise.all(plan.references.map(r=>readReference(doc,r))),band=plan.soilBandLogical*height/spec.height,rightSeaBand=plan.seaRightEdgeLogical*width/spec.width;
 if(!(rightSeaBand>0)||width-rightSeaBand<plan.seaMinNativeX)throw Error('接景外緣超出核定海面。');
 let seaPixels=0,soilPixels=0,rightSeaPixels=0,protectedBankNonbinaryAlphaPixels=0,rgbBytesChanged=0,rightColumnNonzeroAlphaPixels=0;
 for(let y=0;y<height;y++){
  const [left,right]=soilRow(plan.soilRowsNative,y),material=clamp(Math.min(1,y/band,(height-1-y)/band));
  for(let x=0;x<width;x++){
   const i=y*width+x,k=i*4;let alpha=mask[i];
   if(x>=plan.seaMinNativeX&&blue(pixels[k],pixels[k+1],pixels[k+2])){
    const old=referencePixel(references,spec.left+(x+.5)/width*spec.width,spec.top+(y+.5)/height*spec.height);
    if(old&&blue(...old)){alpha=soft[k+3];seaPixels++;}
   }
   if(x>=left&&x<=right&&soil(pixels[k],pixels[k+1],pixels[k+2])){const next=Math.min(alpha,Math.round(material*255));if(next!==alpha)soilPixels++;alpha=next;}
   // This entire outer strip is independently reviewed open sea, including
   // white wave crests. A spatial ramp reaches zero at the actual PNG edge;
   // RGB and the whole-object rocky banks remain untouched.
   if(x>=width-rightSeaBand){const t=clamp((width-1-x)/rightSeaBand),next=Math.round(alpha*t*t*(3-2*t));if(next!==alpha)rightSeaPixels++;alpha=next;}
   pixels[k+3]=Math.round(before[k+3]*alpha/255);
   if(x===width-1&&pixels[k+3]!==0)rightColumnNonzeroAlphaPixels++;
   if(x<plan.seaMinNativeX&&(x<left||x>right)&&pixels[k+3]!==0&&pixels[k+3]!==255)protectedBankNonbinaryAlphaPixels++;
   if(pixels[k]!==before[k]||pixels[k+1]!==before[k+1]||pixels[k+2]!==before[k+2])rgbBytesChanged++;
  }
 }
 if(protectedBankNonbinaryAlphaPixels||rgbBytesChanged||rightColumnNonzeroAlphaPixels)throw Error('接景物件、原生色彩或海面外緣不符核定範圍。');
 ctx.putImageData(image,0,0);
 return{kind:'native binary whole-object banks; reviewed empty-soil and deep-sea joins',soilBandLogical:plan.soilBandLogical,seaBandLogical:plan.seaBandLogical,seaRightEdgeLogical:plan.seaRightEdgeLogical,seaMinNativeX:plan.seaMinNativeX,seaPixels,soilPixels,rightSeaPixels,rightColumnNonzeroAlphaPixels,protectedBankNonbinaryAlphaPixels,rgbBytesChanged,reviewPlanSHA256:plan.reviewPlanSHA256,seaRightEdgeReviewSHA256:plan.seaRightEdgeReviewSHA256};
}
