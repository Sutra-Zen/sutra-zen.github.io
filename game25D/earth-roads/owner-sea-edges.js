/** Explicit reviewed sea selection at the actual painting ownership boundary.
 * RGBA source colours are never changed. All colours inside the bottom-connected
 * safe sea gate, including pale foam and dark water, share the same alpha cap.
 * Complete land/rock/snow/wood silhouettes have an independent protected mask.
 */
export function featherOwnedSea(ctx,width,height,spec){
 const s=spec.ownerSeaEdgeJoin;if(!s)return null;
 const sx=spec.width/width,sy=spec.height/height,margin=s.widthLogical;
 if(!(margin>0&&margin<=128)||Math.abs(sx-sy)>1e-6)throw Error('Owner sea join needs reviewed0..128logical isotropic registration.');
 const inPoly=(x,y,p)=>{let yes=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;};
 const size=width*height,gate=new Uint8Array(size),guard=new Uint8Array(size),connected=new Uint8Array(size),queue=new Uint32Array(size);let gatePixels=0,guardPixels=0,head=0,tail=0;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){const i=y*width+x;if((s.safeSeaPolygonsNative||[]).some(p=>inPoly(x+.5,y+.5,p))){gate[i]=1;gatePixels++;}if((s.protectedLandPolygonsNative||[]).some(p=>inPoly(x+.5,y+.5,p))){guard[i]=1;guardPixels++;}}
 const add=i=>{if(gate[i]&&!guard[i]&&!connected[i]){connected[i]=1;queue[tail++]=i;}};
 for(let x=0;x<width;x++)add((height-1)*width+x);
 while(head<tail){const i=queue[head++],x=i%width,y=Math.floor(i/width);if(x)add(i-1);if(x+1<width)add(i+1);if(y)add(i-width);if(y+1<height)add(i+width);}
 const world=spec.ownedContour||[[spec.left,spec.top],[spec.left+spec.width,spec.top],[spec.left+spec.width,spec.top+spec.height],[spec.left,spec.top+spec.height]],owner=world.map(([x,y])=>[(x-spec.left)/sx,(y-spec.top)/sy]);
 const nearest=new Float32Array(size);nearest.fill(Infinity);const w=margin/sx;
 for(let n=0;n<owner.length;n++){const a=owner[n],b=owner[(n+1)%owner.length],dx=b[0]-a[0],dy=b[1]-a[1],q=dx*dx+dy*dy,l=Math.max(0,Math.floor(Math.min(a[0],b[0])-w)),r=Math.min(width-1,Math.ceil(Math.max(a[0],b[0])+w)),t=Math.max(0,Math.floor(Math.min(a[1],b[1])-w)),bt=Math.min(height-1,Math.ceil(Math.max(a[1],b[1])+w));for(let y=t;y<=bt;y++)for(let x=l;x<=r;x++){const i=y*width+x;if(!connected[i])continue;const z=q?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/q)):0,d=Math.hypot(x-a[0]-dx*z,y-a[1]-dy*z);if(d<nearest[i])nearest[i]=d;}}
 const image=ctx.getImageData(0,0,width,height),p=image.data,old=new Uint8ClampedArray(p);let changed=0,foamLikeAlphaChanged=0;
 for(let n=0;n<tail;n++){const i=queue[n],d=nearest[i];if(!(d<w))continue;const z=Math.max(0,Math.min(1,d/w)),a=Math.min(p[i*4+3],Math.round(255*z*z*(3-2*z)));if(a!==p[i*4+3]){changed++;const k=i*4;if(Math.min(p[k],p[k+1],p[k+2])>=150&&Math.max(p[k],p[k+1],p[k+2])-Math.min(p[k],p[k+1],p[k+2])<=90)foamLikeAlphaChanged++;p[k+3]=a;}}
 let RGBChanged=0,pixelsOutsideSeaAlphaChanged=0,protectedLandAlphaChanged=0,disconnectedAlphaChanged=0;
 for(let i=0;i<size;i++){const k=i*4;if(p[k]!==old[k]||p[k+1]!==old[k+1]||p[k+2]!==old[k+2])RGBChanged++;if(p[k+3]!==old[k+3]){if(!gate[i])pixelsOutsideSeaAlphaChanged++;if(guard[i])protectedLandAlphaChanged++;if(!connected[i])disconnectedAlphaChanged++;}}
 ctx.putImageData(image,0,0);return{kind:'reviewed-bottom-connected-safe-sea-at-owned-contour-all-colours',widthLogical:margin,widthNative:w,alphaRule:'min(existing alpha,255*smoothstep(owner edge distance / width))',gatePixels,protectedLandPixels:guardPixels,bottomConnectedSeaPixels:tail,alphaChangedPixels:changed,foamLikeAlphaChanged,RGBChanged,pixelsOutsideSeaAlphaChanged,protectedLandAlphaChanged,disconnectedAlphaChanged};
}
