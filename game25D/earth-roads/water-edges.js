/** Only exterior connected blue water may blend at an artwork boundary.
 * Land, roofs, foliage and rock silhouettes remain fully opaque. */
export function featherExteriorWater(ctx,width,height,displayWidth,displayHeight,margin=88,options){
 const data=ctx.getImageData(0,0,width,height),p=data.data,kind=new Uint8Array(width*height),queue=new Uint32Array(width*height);let head=0,tail=0;
 const sx=displayWidth/width,sy=displayHeight/height;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  if(Math.min(x*sx,(width-1-x)*sx,y*sy,(height-1-y)*sy)>=margin)continue;
  const i=y*width+x,k=i*4,r=p[k],g=p[k+1],b=p[k+2],max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;
  if(!max||d/max<.4||b<r*1.25||g<r*1.18)continue;
  let hue=max===r?(g-b)/d+(g<b?6:0):max===g?(b-r)/d+2:(r-g)/d+4;hue*=60;
  if(hue>168&&hue<246)kind[i]=1;
 }
 const add=i=>{if(kind[i]===1){kind[i]=2;queue[tail++]=i;}};
 // Blue snow shadows can share the ocean's hue. Northern peak paintings use
 // only the connected lower sea edge, leaving disconnected snow fully opaque.
 const bottomOnly=options?.bottomConnectedOnly===true;
 for(let x=0;x<width;x++){if(!bottomOnly)add(x);add((height-1)*width+x);}
 if(!bottomOnly)for(let y=0;y<height;y++){add(y*width);add(y*width+width-1);}
 while(head<tail){const i=queue[head++],x=i%width,y=Math.floor(i/width);if(x)add(i-1);if(x+1<width)add(i+1);if(y)add(i-width);if(y+1<height)add(i+width);}
 for(let n=0;n<tail;n++){const i=queue[n],x=i%width,y=Math.floor(i/width),t=Math.max(0,Math.min(1,Math.min(x*sx,(width-1-x)*sx,y*sy,(height-1-y)*sy)/margin));p[i*4+3]=Math.round(p[i*4+3]*t*t*(3-2*t));}
 ctx.putImageData(data,0,0);return{pixels:tail,marginLogical:margin,kind:bottomOnly?'bottom-connected-sea-only; disconnected blue snow shadows opaque':'exterior-connected-water-only; all land silhouettes opaque'};
}
