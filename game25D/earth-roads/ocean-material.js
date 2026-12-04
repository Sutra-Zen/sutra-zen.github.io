import {preparedArtRecord} from './prepared-art.js?v=single-painted-world-1';
export const WORLD_OCEAN_DESCRIPTOR=Object.freeze({version:'world-earth-roads-1',source:new URL('../northsea/assets/ocean-water-tile.png',import.meta.url).href,width:1254,height:1254,overlapNative:64,recipe:'separable-cosine-uv-1'});
const oceanByDocument=new WeakMap();
/** Pure material UV preparation, not semantic image painting.
 * Original source RGB is sampled at two translations; only overlay alpha is
 * authored here. No land, texture rotation, reflection or per-frame work. */
export async function preparePeriodicOcean(doc,source,{overlapNative=64}={}){
 const width=source.naturalWidth,height=source.naturalHeight;
 if(width!==height||width%2||width<overlapNative*4)throw Error('Ocean UV sampler needs a sufficiently large even square native source.');
 const paint=doc.createElement('canvas'),layer=doc.createElement('canvas'),strip=doc.createElement('canvas');paint.width=layer.width=width;paint.height=layer.height=height;
 try{
  const ctx=paint.getContext('2d'),top=layer.getContext('2d');if(!ctx||!top)throw Error('Ocean native material canvas is unavailable.');
  const weight=(coordinate,size)=>{const distance=Math.min(coordinate,size-1-coordinate),t=Math.min(1,distance/overlapNative);return Math.round(255*(.5-.5*Math.cos(Math.PI*t)));};
  const mask=(axis)=>{
   strip.width=axis==='x'?width:1;strip.height=axis==='y'?height:1;const g=strip.getContext('2d'),data=g.createImageData(strip.width,strip.height);
   for(let n=0;n<(axis==='x'?width:height);n++){const at=n*4;data.data[at]=data.data[at+1]=data.data[at+2]=255;data.data[at+3]=weight(n,axis==='x'?width:height);}g.putImageData(data,0,0);
   top.save();top.imageSmoothingEnabled=false;top.globalCompositeOperation='destination-in';top.drawImage(strip,0,0,width,height);top.restore();
  };
  // X pass: translated opaque base moves its old X-cut into the centre. The
  // unshifted opaque centre hides that cut; edge alpha exposes continuous UV.
  ctx.drawImage(source,width/2,0,width/2,height,0,0,width/2,height);ctx.drawImage(source,0,0,width/2,height,width/2,0,width/2,height);
  top.drawImage(source,0,0);mask('x');ctx.drawImage(layer,0,0);
  // Y pass uses the already X-periodic material. A single two-dimensional
  // product mask would expose the translated base's central cross; this does
  // not, because the two separable preparations each finish opaque.
  top.clearRect(0,0,width,height);top.drawImage(paint,0,0);ctx.clearRect(0,0,width,height);
  ctx.drawImage(layer,0,height/2,width,height/2,0,0,width,height/2);ctx.drawImage(layer,0,0,width,height/2,0,height/2,width,height/2);
  mask('y');ctx.drawImage(layer,0,0);
  const blob=await new Promise((resolve,reject)=>paint.toBlob(value=>value?resolve(value):reject(Error('Ocean material preparation failed.')),'image/png'));
  const url=doc.defaultView.URL.createObjectURL(blob);let disposed=false;
  return{url,native:{width,height},overlapNative,recipe:'two separable cosine-alpha UV passes: half-X-wrap + original overlay, then half-Y-wrap of X result + X-result overlay',sourceRGBRewritten:false,derivedRGBMixed:true,canvasAppended:false,perFrameWork:false,dispose(){if(disposed)return;disposed=true;doc.defaultView.URL.revokeObjectURL(url);}};
 }finally{paint.width=paint.height=layer.width=layer.height=strip.width=strip.height=1;}
}

/** Pure-water UV material shared by the chart, world and overview. */
export async function prepareWorldOcean(doc){
 const ready=preparedArtRecord(doc,'materials','world-ocean',WORLD_OCEAN_DESCRIPTOR);if(ready)return ready;
 if(oceanByDocument.has(doc))return oceanByDocument.get(doc);
 const task=(async()=>{
  const image=new doc.defaultView.Image();image.src=WORLD_OCEAN_DESCRIPTOR.source;await image.decode();
  if(image.naturalWidth!==WORLD_OCEAN_DESCRIPTOR.width||image.naturalHeight!==WORLD_OCEAN_DESCRIPTOR.height)throw Error('海面材質原生尺寸不符。');
  const material=await preparePeriodicOcean(doc,image,{overlapNative:WORLD_OCEAN_DESCRIPTOR.overlapNative});
  const {dispose,...metadata}=material;
  return{...metadata,sourceNative:[image.naturalWidth,image.naturalHeight],source:WORLD_OCEAN_DESCRIPTOR.source,descriptor:WORLD_OCEAN_DESCRIPTOR};
 })().catch(error=>{oceanByDocument.delete(doc);throw error;});oceanByDocument.set(doc,task);return task;
}
