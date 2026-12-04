import {featherReviewedNorthernSnow} from './snow-edges.js?v=world-earth-roads-1';
import {retireReviewedNativeObjects} from './native-corrections.js?v=world-earth-roads-1';
import {CONTINUOUS_PIECES,CONTINUOUS_SCENE} from '../continuous/layout.js?v=continuous-world-1';
import {featherExteriorWater} from './water-edges.js?v=world-earth-roads-1';
import {preparedArtRecord,releasePreparedArtURL} from './prepared-art.js?v=single-painted-world-1';

const VERSION='world-earth-roads-1';
const SOURCE_WIDTH=7500,SOURCE_HEIGHT=1500;
const FRAME_WIDTH=2480,FRAME_HEIGHT=FRAME_WIDTH/3;
// Decorative shore stays north of the original open-sea clearance boundary.
// Named peaks, the camp/dock, all five islands and physical geometry keep their
// authored coordinates; only these nine background paintings translate.
const SHORE_DISPLAY_Y=-110;
const NATIVE_WIDTH=2172,NATIVE_HEIGHT=724;
const OVERLAP_NATIVE=(FRAME_WIDTH-2360)/FRAME_WIDTH*NATIVE_WIDTH;
// Incoming panels own complete objects on one side of a join. These four
// independently traced snow-valley curves stay inside the 120 logical-pixel
// overlap. No pine enters an edge zone; native rock/bush bounds below protect
// their white caps as well as their darker cores from partial alpha.
const OWNERSHIP=Object.freeze([
 null,
 {curve:[[0,44],[18,48],[38,24],[80,40],[100,64],[145,70],[160,24],[205,24],[235,44],[270,42],[300,28],[340,22],[365,28],[410,30],[724,30]],objects:[{id:'top-left-pebble',rect:[10,5,42,28],owner:0},{id:'upper-snow-rock',rect:[43,22,145,77],owner:1},{id:'west-bush',rect:[0,100,57,145],owner:0},{id:'middle-rock',rect:[28,165,99,204],owner:1},{id:'shore-bush',rect:[30,300,108,345],owner:1}]},
 {curve:[[0,50],[40,42],[62,26],[110,26],[140,45],[175,32],[195,24],[237,24],[250,72],[310,75],[323,24],[365,20],[724,20]],objects:[{id:'upper-edge-rock',rect:[55,60,150,110],owner:1},{id:'middle-rock',rect:[42,195,105,237],owner:1},{id:'west-bush',rect:[0,257,68,309],owner:0}]},
 {curve:[[0,56],[50,43],[110,60],[170,45],[205,30],[235,32],[275,40],[300,24],[345,22],[400,28],[724,28]],objects:[{id:'middle-rock',rect:[45,195,110,235],owner:1},{id:'shore-bush',rect:[44,294,120,333],owner:1}]},
 {curve:[[0,40],[15,28],[50,26],[60,35],[92,35],[115,44],[175,56],[240,42],[280,30],[315,27],[350,22],[400,25],[724,25]],objects:[{id:'upper-rock',rect:[50,15,150,57],owner:1},{id:'upper-bush',rect:[40,51,120,111],owner:1},{id:'west-pebble',rect:[0,60,30,91],owner:0},{id:'shore-bush',rect:[35,270,120,310],owner:1}]},
]);
const SNOW_BLEND_NATIVE=14,SHORE_PRESERVE_NATIVE_Y=300;
const BACKDROP_FRAMES=Object.freeze([0,2360,4720,7080,9440].map((left,index)=>Object.freeze({id:'northern-coast-'+(index+1),left,top:SHORE_DISPLAY_Y,width:FRAME_WIDTH,height:FRAME_HEIGHT,sourceTop:0,displayTranslationY:SHORE_DISPLAY_Y,source:new URL('./assets/northern-coast-'+(index+1)+'.png',import.meta.url).href})));
// Complete native shore paintings cover both old panel boundaries in each
// overlap. Their real rock coast replaces the former step; no diagonal alpha
// cut is used to invent a coastline through snow or a whole boulder.
const JOIN_NATIVE=1254,JOIN_EDGE_NATIVE=3;
const REVIEWED_JOIN_OWNERSHIP=Object.freeze({
  "northern-join-4": {
    "snowEdgeJoin": {
      "widthLogical": 56,
      "shadeAware": true,
      "protectionRimLogical": 12,
      "polylinesNative": [
        [
          [
            0,
            80
          ],
          [
            270,
            80
          ],
          [
            370,
            130
          ],
          [
            390,
            210
          ],
          [
            390,
            295
          ],
          [
            340,
            325
          ],
          [
            250,
            345
          ],
          [
            235,
            380
          ],
          [
            235,
            490
          ],
          [
            240,
            580
          ],
          [
            160,
            600
          ],
          [
            95,
            630
          ],
          [
            90,
            655
          ],
          [
            0,
            675
          ]
        ]
      ],
      "safeSnowPolygonsNative": [
        [
          [
            0,
            0
          ],
          [
            520,
            0
          ],
          [
            520,
            670
          ],
          [
            390,
            690
          ],
          [
            0,
            690
          ]
        ]
      ],
      "protectedNativeRects": [
        [
          260,
          350,
          660,
          490
        ],
        [
          235,
          620,
          430,
          705
        ],
        [
          0,
          676,
          390,
          850
        ],
        [
          490,
          140,
          650,
          220
        ]
      ]
    },
    "retiredNativeObjects": [
      {
        "id": "left-frame-cropped-rock-pebble-and-shrub-group-return-complete-underlay",
        "nativeContour": [
          [
            0,
            80
          ],
          [
            270,
            80
          ],
          [
            370,
            130
          ],
          [
            390,
            210
          ],
          [
            390,
            295
          ],
          [
            340,
            325
          ],
          [
            250,
            345
          ],
          [
            235,
            380
          ],
          [
            235,
            490
          ],
          [
            240,
            580
          ],
          [
            160,
            600
          ],
          [
            95,
            630
          ],
          [
            90,
            655
          ],
          [
            0,
            675
          ]
        ]
      }
    ]
  }
});
const JOIN_FRAMES=Object.freeze([2120,4480,6840,9200].map((left,index)=>Object.freeze({id:'northern-join-'+(index+1),left,top:SHORE_DISPLAY_Y,width:640,height:640,sourceTop:0,displayTranslationY:SHORE_DISPLAY_Y,source:new URL('./assets/northern-join-'+(index+1)+'.png',import.meta.url).href,...(REVIEWED_JOIN_OWNERSHIP['northern-join-'+(index+1)]||{})})));
const FRAMES=Object.freeze([...BACKDROP_FRAMES,...JOIN_FRAMES]);
export const NORTHERN_SCENERY_FRAMES=FRAMES;
const NORTH_PIECES=CONTINUOUS_PIECES.filter(piece=>piece.regionId==='northsea');
const cache=new WeakMap();
const percent=(value,total)=>value/total*100+'%';
function ownershipAlpha(spec,x,y,red,green,blue){
 if(!spec||x>=OVERLAP_NATIVE)return 1;
 for(const object of spec.objects){const [left,top,right,bottom]=object.rect;if(x>=left&&x<=right&&y>=top&&y<=bottom)return object.owner;}
 // Adjacent source shores differ in height. Their full opaque rock paintings
 // are retained for the independently painted atlas shore-junction plates;
 // alpha must not carve a diagonal substitute coastline through snow or rock.
 if(y>=SHORE_PRESERVE_NATIVE_Y)return 1;
 const curve=spec.curve;let at=1;while(at<curve.length-1&&y>curve[at][0])at++;
 const [fromY,fromX]=curve[at-1],[toY,toX]=curve[at],cut=fromX+(toX-fromX)*(y-fromY)/(toY-fromY);
 // Complete edge objects take a binary owner. A short alpha transition is
 // allowed only on bright, low-saturation snow above the original rock coast.
 const snow=Math.min(red,green,blue)>=125&&Math.max(red,green,blue)>=175&&Math.max(red,green,blue)-Math.min(red,green,blue)<=112;
 if(!snow)return x>=cut?1:0;
 const t=Math.max(0,Math.min(1,(x-cut+SNOW_BLEND_NATIVE/2)/SNOW_BLEND_NATIVE));return t*t*(3-2*t);
}

async function decode(doc,url){
 const image=new doc.defaultView.Image();image.src=url;await image.decode();
 if(!image.naturalWidth)throw Error('北岸雪林圖像尚未準備好。');
 return image;
}
function retainBottomConnectedSea(original,water){
 const size=JOIN_NATIVE*JOIN_NATIVE,kind=new Uint8Array(size),queue=new Uint32Array(size);let head=0,tail=0,eligible=0;
 // Saturated blue snow shadows can pass the general water-colour test. They
 // are not ocean: only changed water pixels connected to the lower sea edge
 // may keep that alpha. All other pixels recover the original opaque alpha.
 for(let i=0;i<size;i++)if(water.data[i*4+3]<original.data[i*4+3]){kind[i]=1;eligible++;}
 const add=i=>{if(kind[i]===1){kind[i]=2;queue[tail++]=i;}};
 for(let x=0;x<JOIN_NATIVE;x++)add((JOIN_NATIVE-1)*JOIN_NATIVE+x);
 while(head<tail){const i=queue[head++],x=i%JOIN_NATIVE,y=Math.floor(i/JOIN_NATIVE);if(x)add(i-1);if(x+1<JOIN_NATIVE)add(i+1);if(y)add(i-JOIN_NATIVE);if(y+1<JOIN_NATIVE)add(i+JOIN_NATIVE);}
 for(let i=0;i<size;i++)if(kind[i]===2)original.data[i*4+3]=water.data[i*4+3];
 return{pixels:tail,protectedDisconnectedPixels:eligible-tail};
}
async function prepare(doc){
 let entry=cache.get(doc);if(entry){entry.references++;return entry.promise;}
 entry={references:1,assets:[],promise:null};cache.set(doc,entry);
 entry.promise=(async()=>{
  const compiled=FRAMES.map(frame=>preparedArtRecord(doc,'northern',frame.id,frame));
  if(compiled.every(Boolean)){
   entry.precompiled=true;entry.assets=compiled.map((asset,index)=>({...asset,frame:FRAMES[index]}));
   for(const asset of entry.assets){const image=await decode(doc,asset.url);if(image.naturalWidth!==asset.native.width||image.naturalHeight!==asset.native.height)throw Error('北岸地景檔案尺寸不符。');}
   return entry;
  }
  // Native readback is temporary. Adjacent ownership needs the incoming snow
  // colour even when the outgoing coast extends lower than the incoming one.
  const originals=await Promise.all(BACKDROP_FRAMES.map(async frame=>{
   const image=await decode(doc,frame.source);if(image.naturalWidth!==NATIVE_WIDTH||image.naturalHeight!==NATIVE_HEIGHT)throw Error('北岸雪林原生尺寸不符。');
   const canvas=doc.createElement('canvas');canvas.width=NATIVE_WIDTH;canvas.height=NATIVE_HEIGHT;
   try{const context=canvas.getContext('2d',{willReadFrequently:true});if(!context)throw Error('北岸雪林圖層尚未準備好。');context.drawImage(image,0,0);return context.getImageData(0,0,NATIVE_WIDTH,NATIVE_HEIGHT);}finally{canvas.width=canvas.height=1;}
  }));
  // The five original paintings are independent native RGBA files. RGB and
  // native aspect stay untouched; only their paired ownership alpha changes.
  for(const [index,frame] of BACKDROP_FRAMES.entries()){
   const canvas=doc.createElement('canvas');canvas.width=NATIVE_WIDTH;canvas.height=NATIVE_HEIGHT;
   try{
    const context=canvas.getContext('2d',{willReadFrequently:true});if(!context)throw Error('北岸雪林圖層尚未準備好。');
    const pixels=originals[index],ownership=OWNERSHIP[index],outgoing=OWNERSHIP[index+1],next=originals[index+1]?.data;let snowBlendPixels=0;
    for(let at=0;at<pixels.data.length;at+=4){
     const alpha=pixels.data[at+3],clean=alpha>240?255:alpha<5?0:alpha,x=at/4%NATIVE_WIDTH,y=Math.floor(at/4/NATIVE_WIDTH),owned=ownershipAlpha(ownership,x,y,pixels.data[at],pixels.data[at+1],pixels.data[at+2]);
     let retained=1;
     if(next&&y<SHORE_PRESERVE_NATIVE_Y&&x>=NATIVE_WIDTH-OVERLAP_NATIVE){
      const incomingX=x-(NATIVE_WIDTH-OVERLAP_NATIVE),sample=(y*NATIVE_WIDTH+Math.round(incomingX))*4,incoming=ownershipAlpha(outgoing,incomingX,y,next[sample],next[sample+1],next[sample+2]);
      // Full incoming ownership retires the old edge even over incoming sea.
      // During the narrow snow blend, an opaque outgoing snow base remains;
      // complementary translucent PNGs would otherwise leak the blue ocean.
      retained=incoming===1?0:1;
     }
     if(owned>0&&owned<1&&clean)snowBlendPixels++;pixels.data[at+3]=Math.round(clean*owned*retained);
    }
    context.putImageData(pixels,0,0);
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(Error('北岸雪林圖層準備失敗。')),'image/png'));
    const url=doc.defaultView.URL.createObjectURL(blob);entry.assets.push({frame,url,native:{width:NATIVE_WIDTH,height:NATIVE_HEIGHT},ownership:ownership?{curve:ownership.curve,objects:ownership.objects,snowBlendPixels}:null,outgoingOwnership:outgoing?{curve:outgoing.curve,objects:outgoing.objects}:null});await decode(doc,url);
   }finally{canvas.width=canvas.height=1;}
  }
  // The four junctions have their own square native source and never enter the
  // strips' 105-native-pixel snow ownership algorithm. Source RGB is retained.
  // After connected sea and the3px frame edge, J4 additionally selects reviewed
  // bare snow and returns its cropped object group to the complete underlay.
  for(const frame of JOIN_FRAMES){
   const image=await decode(doc,frame.source);if(image.naturalWidth!==JOIN_NATIVE||image.naturalHeight!==JOIN_NATIVE)throw Error('北岸接續原生尺寸不符。');
   const canvas=doc.createElement('canvas');canvas.width=canvas.height=JOIN_NATIVE;
   try{
    const context=canvas.getContext('2d',{willReadFrequently:true});if(!context)throw Error('北岸接續圖層尚未準備好。');
    context.drawImage(image,0,0);
    const pixels=context.getImageData(0,0,JOIN_NATIVE,JOIN_NATIVE);
    const waterEdge=featherExteriorWater(context,JOIN_NATIVE,JOIN_NATIVE,frame.width,frame.height,80);
    const bottomConnectedSea=retainBottomConnectedSea(pixels,context.getImageData(0,0,JOIN_NATIVE,JOIN_NATIVE));
    for(let y=0;y<JOIN_NATIVE;y++)for(let x=0;x<JOIN_NATIVE;x++){
     const distance=Math.min(x,JOIN_NATIVE-1-x,y,JOIN_NATIVE-1-y);if(distance>=JOIN_EDGE_NATIVE)continue;
     const at=(y*JOIN_NATIVE+x)*4+3;pixels.data[at]=Math.round(pixels.data[at]*distance/JOIN_EDGE_NATIVE);
    }
    context.putImageData(pixels,0,0);
    const reviewedSnowEdge=featherReviewedNorthernSnow(context,JOIN_NATIVE,JOIN_NATIVE,frame);
    const reviewedOwnership=retireReviewedNativeObjects(context,JOIN_NATIVE,JOIN_NATIVE,frame.retiredNativeObjects);
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(Error('北岸接續圖層準備失敗。')),'image/png'));
    const url=doc.defaultView.URL.createObjectURL(blob);entry.assets.push({frame,url,native:{width:JOIN_NATIVE,height:JOIN_NATIVE},ownership:null,outgoingOwnership:null,waterEdge:{...waterEdge,bottomConnectedSea},edgeNative:JOIN_EDGE_NATIVE,...(reviewedSnowEdge?{reviewedSnowEdge}:{}),...(reviewedOwnership?{reviewedOwnership}:{})});await decode(doc,url);
   }finally{canvas.width=canvas.height=1;}
  }
  return entry;
 })().catch(error=>{entry.assets.forEach(asset=>releasePreparedArtURL(doc,asset.url));if(cache.get(doc)===entry)cache.delete(doc);throw error;});
 return entry.promise;
}
function painting(doc,asset,{left,top,width,coordinateWidth,coordinateHeight}){
 const image=doc.createElement('img');image.className='northern-scenery-painting';image.alt='';image.draggable=false;image.src=asset.url;
 image.dataset.northernCoast=asset.frame.id;image.dataset.nativeWidth=String(asset.native.width);image.dataset.nativeHeight=String(asset.native.height);
 Object.assign(image.style,{position:'absolute',left:percent(left,coordinateWidth),top:percent(top,coordinateHeight),width:percent(width,coordinateWidth),height:'auto',maxWidth:'none',display:'block',pointerEvents:'none'});
 return image;
}

/** Shared ordinary native-alpha paintings in either atlas or unexpanded chart
 * coordinates. The source chart reverses each rigid piece's atlas translation;
 * the continuous compositor then clips and translates those same pieces. */
export async function mountNorthernScenery({host,space='atlas'}={}){
 if(!host?.ownerDocument||!host.append)throw new TypeError('Northern scenery needs an existing artwork host.');
 if(space!=='atlas'&&space!=='source')throw new TypeError('Northern scenery space must be atlas or source.');
 const doc=host.ownerDocument,prepared=await prepare(doc);
 const root=doc.createElement('div');root.className=space==='source'?'northsea-chart-northern-scenery':'continuous-northern-scenery';root.setAttribute('aria-hidden','true');root.dataset.coordinateSpace=space;
 Object.assign(root.style,{position:'absolute',inset:'0',pointerEvents:'none'});
 if(space==='atlas'){
  for(const asset of prepared.assets){const frame=asset.frame;root.append(painting(doc,asset,{...frame,coordinateWidth:CONTINUOUS_SCENE.width,coordinateHeight:CONTINUOUS_SCENE.height}));}
 }else{
  for(const piece of NORTH_PIECES){
   const clip=doc.createElement('div');clip.className='northsea-chart-northern-piece';clip.dataset.sourcePiece=piece.id;
   Object.assign(clip.style,{position:'absolute',left:percent(piece.sourceRect.left,SOURCE_WIDTH),top:percent(piece.sourceRect.top,SOURCE_HEIGHT),width:percent(piece.sourceRect.width,SOURCE_WIDTH),height:percent(piece.sourceRect.height,SOURCE_HEIGHT),overflow:'hidden',pointerEvents:'none'});
   for(const asset of prepared.assets){const frame=asset.frame;clip.append(painting(doc,asset,{left:frame.left-piece.offset.x-piece.sourceRect.left,top:frame.top-piece.offset.y-piece.sourceRect.top,width:frame.width,coordinateWidth:piece.sourceRect.width,coordinateHeight:piece.sourceRect.height}));}
   root.append(clip);
  }
 }
 host.append(root);let disposed=false;
 return{
  inspect:()=>({version:VERSION,kind:'five unique northern snow forests with four complete shore junctions',space,precompiled:prepared.precompiled===true,frames:prepared.assets.map(({frame,native,ownership,outgoingOwnership,waterEdge,edgeNative,reviewedSnowEdge,reviewedOwnership})=>({id:frame.id,left:frame.left,top:frame.top,width:frame.width,height:frame.height,source:frame.source,native:{...native},ownership,outgoingOwnership,waterEdge:waterEdge??null,edgeNative:edgeNative??null,...(reviewedSnowEdge?{reviewedSnowEdge}:{}),...(reviewedOwnership?{reviewedOwnership}:{}),uniformScale:frame.width/native.width})),sourcePieces:space==='source'?NORTH_PIECES.map(piece=>({id:piece.id,sourceRect:{...piece.sourceRect},inverseAtlasOffset:{x:-piece.offset.x,y:-piece.offset.y}})):[],images:space==='source'?FRAMES.length*NORTH_PIECES.length:FRAMES.length,alphaCleanup:{opaqueAbove:240,transparentBelow:5},ownership:{overlapLogical:120,overlapNative:OVERLAP_NATIVE,snowBlendNative:SNOW_BLEND_NATIVE,shoreOriginalAlphaFromNativeY:SHORE_PRESERVE_NATIVE_Y,pairedOutgoingRetirementAboveNativeY:SHORE_PRESERVE_NATIVE_Y,opaqueSnowBlendBase:true,treesInBlend:false,RGBChanged:false},uniformScale:FRAME_WIDTH/NATIVE_WIDTH,maskBackend:'native RGBA PNG',canvasAppended:false,perFrameWork:false,disposed}),
  dispose(){if(disposed)return;disposed=true;root.remove();prepared.references--;if(prepared.references===0&&cache.get(doc)===prepared){cache.delete(doc);prepared.assets.forEach(asset=>releasePreparedArtURL(doc,asset.url));}},
 };
}
