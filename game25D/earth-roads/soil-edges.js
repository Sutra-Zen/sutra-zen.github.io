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
