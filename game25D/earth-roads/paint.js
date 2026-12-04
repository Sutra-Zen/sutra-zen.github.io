import {retireReviewedNativeObjects,retireReviewedWaterContext} from './native-corrections.js?v=world-earth-roads-1';
import {featherExteriorWater} from './water-edges.js?v=world-earth-roads-1';
import {REGION_EARTH_ROADS} from './layout.js?v=single-painted-world-1';
import {EARTH_ROAD_ASSETS} from './material.js?v=single-painted-world-1';
import {repairNativeRoads} from './road-repairs.js?v=world-earth-roads-1';
import {preparedArtRecord} from './prepared-art.js?v=single-painted-world-1';
import {paintWisdomNativeBridges} from './wisdom-bridges.js?v=world-earth-roads-1';
const originals={wisdom:'wisdom-capital-station-clear.png',bamboo:'bamboo-region-straight.png',effort:'effort-plains-straight.png',sandsea:'mirror-clear-ground.png',fjord:'fjord-region-connected.png',peninsula:'peninsula-region.png',northsea:'northsea-region.png'};
const cache=new WeakMap();
const polygon=p=>'<path d="M'+p.map(v=>v.join(' ')).join('L')+'Z"/>';
const vector=(w,h,body)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>');
async function image(doc,src){const e=new doc.defaultView.Image();e.src=src;await e.decode();return e;}
function structural(record,id){
 if(REGION_EARTH_ROADS[id]?.nativeOwnsStructures)return false;
 // Old harbor context masks are not complete objects in the new painting.
 if(REGION_EARTH_ROADS[id]?.retiredOriginalContextIds?.includes(record.id))return false;
 // Walking/height surfaces are intentionally broader than visible masonry.
 // Using them as art cutouts restores old paving, curbs, flowers and rocks in
 // isolated islands across the new soil. Complete native paintings own their
 // real stairs, courts and decks. Preserve actual object silhouettes below,
 // rather than stamping geography polygons onto an already complete scene.
 // The North Sea still starts from its original painting and changes 3 paths.
 if(id!=='northsea'&&(/^retained-/.test(record.reason)||record.reason==='mixed-kind-path-real-stairs'))return false;
 if(id==='effort'&&/^south-(left|right)-ground-rail-/.test(record.id))return false;
 if(id==='sandsea'&&/mirror/.test(record.id))return false;
 if(record.reason==='original-foreground'&&/station-(west|main)-canopy|roof|eave|veranda|pavilion|temple|bridge|rail|pillar|column|door/i.test(record.id))return true;
 if(record.reason==='original-foreground')return !/tree|crown|canopy|palm|frond|cane|bamboo|vine|grass|flower|shrub|bush|leaf|pine|willow/i.test(record.id);
 if(record.reason==='solid-base')return !/field|garden|flower|bed|rim|tree|root|palm|rock-bank|shrub|bamboo/i.test(record.id);
 return /^(retained-|mixed-kind-path-real-stairs|structural-)/.test(record.reason)&&!(id==='effort'&&record.reason==='retained-path');
}
/** Repaint at native density, retaining selected original object contours.
 * The North Sea changes three soil paths and reviewed sea-context alpha, before its five source fragments move.
 * Preparation is once per document, never a scene renderer or animation loop. */
export const structuralEarthRecords=id=>REGION_EARTH_ROADS[id]?.protectedRecords.filter(r=>structural(r,id))||[];
export async function preparedEarthSource(doc,id){
 let own=cache.get(doc);if(!own){own=new Map();cache.set(doc,own);}if(own.has(id))return own.get(id);
 const promise=(async()=>{
  const s=REGION_EARTH_ROADS[id],a=EARTH_ROAD_ASSETS[id];if(!s||!a)throw Error('未知的土路區域。');
  const compiled=preparedArtRecord(doc,'regions',id,s);if(compiled)return compiled;
  const [fresh,original]=await Promise.all([image(doc,a.source),image(doc,new URL('../'+id+'/assets/'+originals[id],import.meta.url).href)]);
  const base=doc.createElement('canvas'),layer=doc.createElement('canvas');base.width=layer.width=s.width;base.height=layer.height=s.height;
  try{
   const g=base.getContext('2d'),m=layer.getContext('2d');if(!g||!m)throw Error('地景圖層尚未準備好。');
   if(id==='northsea'){
    g.drawImage(original,0,0,s.width,s.height);m.drawImage(fresh,0,0,s.width,s.height);
    const alpha=await image(doc,vector(s.width,s.height,'<defs><mask id="owned" maskUnits="userSpaceOnUse" x="0" y="0" width="'+s.width+'" height="'+s.height+'"><g fill="white" stroke="white" stroke-width="'+(2*s.vergeNative)+'" stroke-linejoin="round">'+s.roads.map(polygon).join('')+'</g><g fill="black">'+s.protected.map(polygon).join('')+'</g></mask></defs><rect width="100%" height="100%" fill="white" mask="url(#owned)"/>'));
    m.globalCompositeOperation='destination-in';m.drawImage(alpha,0,0);g.drawImage(layer,0,0);
   }else{
    g.drawImage(fresh,0,0,s.width,s.height);if(!s.nativeOwnsStructures)await repairNativeRoads(doc,id,s,g);m.drawImage(original,0,0,s.width,s.height);
    const retained=s.protectedRecords.filter(r=>structural(r,id));
    const alpha=await image(doc,vector(s.width,s.height,'<g fill="white">'+retained.map(r=>polygon(r.polygon)).join('')+'</g>'));
    m.globalCompositeOperation='destination-in';m.drawImage(alpha,0,0);g.drawImage(layer,0,0);
   }
   const nativeBridges=id==='wisdom'?(s.completeTimberDeck?{kind:'one complete rail-free native timber promenade',patches:[],source:s.source}:await paintWisdomNativeBridges(doc,g)):null;
   const waterEdge=featherExteriorWater(g,s.width,s.height,s.width*1.25,s.height*1.25);
   const reviewedRetirement=id==='northsea'?retireReviewedNativeObjects(g,s.width,s.height,s.retiredNativeObjects):null;
   const reviewedWaterRetirement=id==='northsea'?retireReviewedWaterContext(g,s.width,s.height,s.reviewedNativeWaterRetirements):null;
   const blob=await new Promise((resolve,reject)=>base.toBlob(b=>b?resolve(b):reject(Error('地景準備失敗。')),'image/png'));const url=doc.defaultView.URL.createObjectURL(blob);
   return{url,waterEdge,nativeBridges,reviewedRetirement,reviewedWaterRetirement,native:{width:s.width,height:s.height},generatedNative:{width:fresh.naturalWidth,height:fresh.naturalHeight},structuralRecords:s.protectedRecords.filter(r=>structural(r,id)).map(r=>r.id),mode:id==='northsea'?'original island source with three soil paths and reviewed sea-context alpha retirement before translation':'full native repaint with selected opaque original architectural restoration'};
  }finally{base.width=base.height=layer.width=layer.height=1;}
 })().catch(error=>{own.delete(id);throw error;});own.set(id,promise);return promise;
}
