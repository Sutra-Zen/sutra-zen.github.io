/** A soil-to-soil colour join only. Never dissolve foliage, buildings or rock.
 * RGB is untouched: connected ochre ground at the native frame edge selects
 * between two already painted ground surfaces over a short material overlap. */
export function featherExteriorSoil(ctx,width,height,displayWidth,displayHeight,margin=56){
 const data=ctx.getImageData(0,0,width,height),p=data.data,kind=new Uint8Array(width*height),queue=new Uint32Array(width*height);let head=0,tail=0;
 const sx=displayWidth/width,sy=displayHeight/height;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  if(Math.min(x*sx,(width-1-x)*sx)>=margin)continue;
  const i=y*width+x,k=i*4,r=p[k],g=p[k+1],b=p[k+2];
  // Grey stone, green leaves and pink flowers are excluded. Timber/roof plates
  // never use this helper; top/bottom edges are not faded, so a northbound
  // bridge in a headland painting stays opaque at its plank-to-plank join.
  if(r>=185&&g>=112&&b>=28&&b<=153&&r/g>=1.15&&r/g<=1.52&&g/b>=1.32&&g/b<=4.15)kind[i]=1;
 }
 const add=i=>{if(kind[i]===1){kind[i]=2;queue[tail++]=i;}};
 for(let y=0;y<height;y++){add(y*width);add(y*width+width-1);}
 while(head<tail){const i=queue[head++],x=i%width,y=Math.floor(i/width);if(x)add(i-1);if(x+1<width)add(i+1);if(y)add(i-width);if(y+1<height)add(i+width);}
 for(let n=0;n<tail;n++){const i=queue[n],x=i%width,t=Math.max(0,Math.min(1,Math.min(x*sx,(width-1-x)*sx)/margin));p[i*4+3]=Math.round(p[i*4+3]*t*t*(3-2*t));}
 ctx.putImageData(data,0,0);return{pixels:tail,marginLogical:margin,kind:'connected warm earth only; no foliage/stone-wide gradient'};
}

/** Opt-in alpha join between two existing bare-earth paintings.
 * Invoke AFTER opaqueWaterPolygonsWorld has restored original source pixels,
 * and BEFORE final ownedContour alpha. Never rewrite source PNG or RGB.
 * Known road ROI only; no plant/rock-wide gradient. */
export function featherLeftRoadSoilAfterWater(ctx,width,height,spec,options={edge:'left',marginLogical:56,worldY:[3162,3300]}){
 if(options.edge!=='left')throw new TypeError('This reviewed material join supports the left edge only.');
 const margin=options.marginLogical,[minWorldY,maxWorldY]=options.worldY;
 if(!(margin>0&&Number.isFinite(margin)&&Number.isFinite(minWorldY)&&Number.isFinite(maxWorldY)&&minWorldY<=maxWorldY))throw new TypeError('Invalid reviewed soil-edge bounds.');
 const image=ctx.getImageData(0,0,width,height),pixels=image.data,before=new Uint8ClampedArray(pixels),kind=new Uint8Array(width*height),queue=new Uint32Array(width*height),sx=spec.width/width,sy=spec.height/height;let head=0,tail=0;
 // This explicit reviewed strip is entirely bare earth, including orange
 // brush shadows. Hue thresholds cut those shadows into an opaque L-shaped
 // frame; a continuous material weight avoids that threshold discontinuity.
 if(options.wholeBareRoad){
  const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);},rim=options.verticalFeatherLogical||24;let changed=0;
  for(let y=0;y<height;y++){
   const wy=spec.top+y*sy;if(wy<minWorldY||wy>maxWorldY)continue;
   const vertical=smooth((wy-minWorldY)/rim)*smooth((maxWorldY-wy)/rim);
   for(let x=0;x<width&&x*sx<margin;x++){const k=(y*width+x)*4+3,value=Math.round(pixels[k]*(1-(1-smooth(x*sx/margin))*vertical));if(value!==pixels[k])changed++;pixels[k]=value;}
  }
  ctx.putImageData(image,0,0);return{kind:'reviewed bare-road continuous alpha independent of soil hue',edge:'left',marginLogical:margin,worldY:options.worldY,alphaPixelsChanged:changed,rgbBytesChanged:0};
 }
 for(let y=0;y<height;y++){
  const worldY=spec.top+y*sy;if(worldY<minWorldY||worldY>maxWorldY)continue;
  for(let x=0;x<width&&x*sx<margin;x++){
   const i=y*width+x,k=i*4,r=pixels[k],g=pixels[k+1],b=pixels[k+2];
   if(r>=185&&g>=112&&b>=28&&b<=153&&r/g>=1.15&&r/g<=1.52&&g/b>=1.32&&g/b<=4.15)kind[i]=1;
  }
 }
 const add=i=>{if(kind[i]===1){kind[i]=2;queue[tail++]=i;}};
 for(let y=0;y<height;y++)add(y*width);
 while(head<tail){const i=queue[head++],x=i%width,y=Math.floor(i/width);if(x)add(i-1);if(x+1<width)add(i+1);if(y)add(i-width);if(y+1<height)add(i+width);}
 for(let n=0;n<tail;n++){const i=queue[n],t=Math.max(0,Math.min(1,(i%width)*sx/margin));pixels[i*4+3]=Math.round(pixels[i*4+3]*t*t*(3-2*t));}
 let rgbBytesChanged=0,alphaPixelsChanged=0,outsideRoadAlphaChanged=0;
 for(let i=0;i<width*height;i++){
  const k=i*4;if(before[k]!==pixels[k]||before[k+1]!==pixels[k+1]||before[k+2]!==pixels[k+2])rgbBytesChanged++;
  if(before[k+3]!==pixels[k+3]){alphaPixelsChanged++;const x=i%width,y=Math.floor(i/width),worldY=spec.top+y*sy;if(x*sx>=margin||worldY<minWorldY||worldY>maxWorldY)outsideRoadAlphaChanged++;}
 }
 ctx.putImageData(image,0,0);
 return{kind:'explicit-left-connected-warm-earth-alpha-only-after-opaque-redraw',edge:'left',marginLogical:margin,worldY:[minWorldY,maxWorldY],selectedPixels:tail,alphaPixelsChanged,rgbBytesChanged,outsideRoadAlphaChanged};
}
