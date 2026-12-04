// The exact nine original registrations from wisdom/bridge-art.js.
// Rasterize the existing affine/linear-mask recipe into the native W painting;
// normal browsers display one ordinary PNG, with no runtime CSS multi-mask.
export const WISDOM_NATIVE_BRIDGE_VERSION='wisdom-native-bridges-1';
export const WISDOM_NATIVE_BRIDGE_SOURCE='game25D/wisdom/assets/wisdom-wood-bridges-source.png';
export const WISDOM_NATIVE_BRIDGE_SIZE=Object.freeze({width:1964,height:801});
export const WISDOM_NATIVE_BRIDGE_PATCHES=Object.freeze([
 {id:'north-landing-1',source:[[446,138],[486,138],[434,162]],target:[[425,188],[478,188],[425,234]],bounds:[422,163,482,249]},
 {id:'north-landing-2',source:[[559,139],[597,138],[550,162]],target:[[554,188],[598,188],[554,234]],bounds:[550,163,602,249]},
 {id:'north-landing-3',source:[[665,139],[699,139],[661,162]],target:[[675,188],[699,188],[675,234]],bounds:[671,163,703,249]},
 {id:'north-landing-4',source:[[765,140],[794,139],[770,164]],target:[[781,188],[805,188],[781,234]],bounds:[777,163,809,249]},
 {id:'rear-bridge-1',source:[[366,136],[446,138],[341,160]],target:[[348,188],[425,188],[348,234]],bounds:[330,163,441,249]},
 {id:'rear-bridge-2',source:[[486,138],[559,139],[477,162]],target:[[478,188],[554,188],[478,234]],bounds:[464,163,571,249]},
 {id:'rear-bridge-3',source:[[597,138],[665,139],[594,162]],target:[[598,188],[675,188],[598,234]],bounds:[584,163,690,249]},
 {id:'rear-bridge-4',source:[[699,139],[765,140],[706,163]],target:[[699,188],[781,188],[699,234]],bounds:[687,163,796,249]},
 {id:'rear-bridge-5',source:[[794,139],[864,141],[806,166]],target:[[805,188],[880,188],[805,234]],bounds:[791,163,897,249]},
]);
const SOURCE_URL=new URL('../wisdom/assets/wisdom-wood-bridges-source.png',import.meta.url).href;
const sources=new WeakMap();
function sourceFor(doc){
 if(!sources.has(doc)){const image=new doc.defaultView.Image();image.src=SOURCE_URL;sources.set(doc,image.decode().then(()=>image).catch(error=>{sources.delete(doc);throw error;}));}
 return sources.get(doc);
}
export function wisdomBridgeAffine(source,target){
 const [p,q,r]=source,[a,b,c]=target,u=[q[0]-p[0],q[1]-p[1]],v=[r[0]-p[0],r[1]-p[1]],det=u[0]*v[1]-u[1]*v[0];
 const dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1];
 const m=[(dx*v[1]-ex*u[1])/det,(dy*v[1]-ey*u[1])/det,(ex*u[0]-dx*v[0])/det,(ey*u[0]-dy*v[0])/det];
 return[...m,a[0]-m[0]*p[0]-m[2]*p[1],a[1]-m[1]*p[0]-m[3]*p[1]];
}
export async function paintWisdomNativeBridges(doc,base){
 const source=await sourceFor(doc),size=WISDOM_NATIVE_BRIDGE_SIZE;
 if(source.naturalWidth!==size.width||source.naturalHeight!==size.height||base.canvas.width!==size.width||base.canvas.height!==size.height)throw Error('木橋原生畫框不符。');
 const records=[];
 for(const p of WISDOM_NATIVE_BRIDGE_PATCHES){
  const [left,top,right,bottom]=p.bounds,width=right-left,height=bottom-top,canvas=doc.createElement('canvas');canvas.width=width;canvas.height=height;
  try{
   const g=canvas.getContext('2d',{willReadFrequently:true}),m=wisdomBridgeAffine(p.source,p.target);if(!g)throw Error('木橋圖像尚未準備好。');
   g.setTransform(m[0],m[1],m[2],m[3],m[4]-left,m[5]-top);g.drawImage(source,0,0);g.resetTransform();
   const pixels=g.getImageData(0,0,width,height),rgba=pixels.data;
   for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const tx=(x+.5)/width,ty=(y+.5)/height,ax=Math.max(0,Math.min(1,tx/.09,(1-tx)/.09)),ay=Math.max(0,Math.min(1,ty/.10,(1-ty)/.17));
    rgba[(y*width+x)*4+3]=Math.round(rgba[(y*width+x)*4+3]*ax*ay);
   }
   g.putImageData(pixels,0,0);base.drawImage(canvas,left,top);
   const x=Math.floor((p.target[0][0]+p.target[1][0])/2)-left,y=Math.floor((p.target[0][1]+p.target[2][1])/2)-top,k=(y*width+x)*4;
   if(rgba[k+3]!==255)throw Error('木橋中央未能完整顯示。');
   records.push({...p,matrix:m,opaqueCore:{native:[x+left,y+top],RGBA:Array.from(rgba.slice(k,k+4))}});
  }finally{canvas.width=canvas.height=1;}
 }
 return{version:WISDOM_NATIVE_BRIDGE_VERSION,source:WISDOM_NATIVE_BRIDGE_SOURCE,sourceNative:[size.width,size.height],patches:records,rendering:'original nine affine registrations and multiplied linear-mask alpha baked into the W native PNG; no runtime affine or CSS mask'};
}
