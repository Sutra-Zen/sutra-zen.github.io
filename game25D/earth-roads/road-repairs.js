/** Complete native artist correction of the station bank.
 * This is artwork ownership, never additional floor or collision geometry. */
export const NATIVE_ROAD_REPAIRS=Object.freeze({
 wisdom:Object.freeze({source:new URL('./assets/wisdom-station-frontage-repair.png',import.meta.url).href,originRect:{left:0,top:0,width:1964,height:801},mode:'whole-native-scene',prefix:'station-public-frontage-',vergeNative:0}),
});
export async function repairNativeRoads(doc,id,s,base){
 const r=NATIVE_ROAD_REPAIRS[id];if(!r)return null;
 const image=new doc.defaultView.Image();image.src=r.source;await image.decode();
 // The station artist supplied a complete natural soil-and-rock bank. Taking
 // only a broad physical-floor polygon from it would leave a floating dirt
 // strip on the flowers below the station. Keep this complete native scene;
 // the caller still restores selected architectural silhouettes afterward.
 if(r.mode!=='whole-native-scene'||image.naturalWidth!==s.width||image.naturalHeight!==s.height)throw Error('王都完整修圖原生尺寸不符。');
 base.drawImage(image,0,0);return{mode:r.mode,sourceNative:[image.naturalWidth,image.naturalHeight],originRect:{...r.originRect},targetRoadIds:s.roadIds.filter(v=>v.startsWith(r.prefix)),vergeNative:0};
}
