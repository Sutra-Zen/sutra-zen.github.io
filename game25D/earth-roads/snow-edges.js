/** A short one-sided source selection across reviewed bare-snow valleys.
 * Call after sea alpha and opaque restoration, before final ownedContour.
 * Source RGB is never edited. Whole objects have explicit protected envelopes. */
export function featherReviewedNorthernSnow(ctx,width,height,spec){
 const s=spec.snowEdgeJoin;if(!s)return null;
 const logical=s.widthLogical,scaleX=spec.width/width,scaleY=spec.height/height;
 if(logical!==undefined&&(!(logical>=40&&logical<=56)||Math.abs(scaleX-scaleY)>1e-6))throw Error('Reviewed logical snow join requires isotropic registration and40..56logical width.');
 if(logical===undefined&&s.widthNative!==14)throw Error('Reviewed native northern snow join must remain14native pixels.');
 const image=ctx.getImageData(0,0,width,height),p=image.data,old=new Uint8ClampedArray(p),w=logical===undefined?s.widthNative:logical/scaleX;
 const inPoly=(x,y,poly)=>{let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;};
 const protectedAt=(x,y)=>(s.protectedNativeRects||[]).some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b);
 const protectionWidth=logical===undefined?0:(s.protectionRimLogical??12)/scaleX;
 const protectionDistance=(x,y)=>{let best=Infinity;for(const[l,t,r,b]of s.protectedNativeRects||[]){const dx=Math.max(l-x,0,x-r),dy=Math.max(t-y,0,y-b);best=Math.min(best,Math.hypot(dx,dy));}return best;};
 const distance=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],q=dx*dx+dy*dy,t=q?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/q)):0;return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t);};
 const nearest=new Float32Array(width*height);nearest.fill(Infinity);let eligible=0,selected=0;
 for(const line of s.polylinesNative)for(let n=1;n<line.length;n++){
  const a=line[n-1],b=line[n],l=Math.max(0,Math.floor(Math.min(a[0],b[0])-w)),r=Math.min(width-1,Math.ceil(Math.max(a[0],b[0])+w)),t=Math.max(0,Math.floor(Math.min(a[1],b[1])-w)),bt=Math.min(height-1,Math.ceil(Math.max(a[1],b[1])+w));
  for(let y=t;y<=bt;y++)for(let x=l;x<=r;x++){const d=distance(x,y,a,b);if(d<w&&d<nearest[y*width+x])nearest[y*width+x]=d;}
 }
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const i=y*width+x,k=i*4,d=nearest[i];if(!(d<w)||protectedAt(x,y)||!s.safeSnowPolygonsNative.some(poly=>inPoly(x,y,poly)))continue;
  const r=p[k],g=p[k+1],b=p[k+2],lo=Math.min(r,g,b),hi=Math.max(r,g,b);const bareShade=s.shadeAware===true?(r>=70&&g>=100&&b>=120&&b>=.9*g&&g>=.9*r):(lo>=125&&hi>=175&&hi-lo<=112);if(!bareShade)continue;eligible++;
  const t=Math.max(0,Math.min(1,d/w));let factor=t*t*(3-2*t);
  // Preserve exact whole-object envelopes. Smooth only eligible bare snow immediately OUTSIDE each envelope so its rectangular padding never creates another material edge.
  if(protectionWidth>0){const pd=protectionDistance(x,y),z=Math.max(0,Math.min(1,pd/protectionWidth)),q=d/(d+pd||1),edge=q*q*(3-2*q);factor=Math.max(factor,(1-z*z*(3-2*z))*edge);}
  const a=Math.round(p[k+3]*factor);if(a!==p[k+3])selected++;p[k+3]=a;
 }
 let RGBChanged=0,protectedAlphaChanged=0,outsideGateAlphaChanged=0;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){const i=y*width+x,k=i*4;if(p[k]!==old[k]||p[k+1]!==old[k+1]||p[k+2]!==old[k+2])RGBChanged++;if(p[k+3]!==old[k+3]){if(protectedAt(x,y))protectedAlphaChanged++;if(!(nearest[i]<w)||!s.safeSnowPolygonsNative.some(poly=>inPoly(x,y,poly)))outsideGateAlphaChanged++;}}
 ctx.putImageData(image,0,0);return{kind:'reviewed-bare-snow-only-one-sided-native-source-selection',widthNative:w,widthLogical:logical??null,shadeAware:s.shadeAware===true,protectionRimLogical:logical===undefined?0:(s.protectionRimLogical??12),eligibleSnowPixels:eligible,alphaChangedPixels:selected,RGBChanged,protectedAlphaChanged,outsideGateAlphaChanged};
}
