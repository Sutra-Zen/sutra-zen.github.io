/** Full native repaints; geography remains the original independently owned data. */
import {REGION_EARTH_ROADS} from './layout.js?v=single-painted-world-1';
export const EARTH_ROAD_VERSION='world-earth-roads-1';
export const EARTH_ROAD_ASSETS=Object.freeze(Object.fromEntries(Object.entries(REGION_EARTH_ROADS).map(([id,s])=>[id,Object.freeze({source:new URL(s.source,import.meta.url).href,width:Array.isArray(s.sourceNative)?s.sourceNative[0]:s.sourceNative?.width??(id==='effort'?1670:s.width),height:Array.isArray(s.sourceNative)?s.sourceNative[1]:s.sourceNative?.height??(id==='effort'?942:s.height)})])));
export const earthRoadSource=id=>EARTH_ROAD_ASSETS[id]?.source;
export const retainRoadForeground=(id,o)=>!REGION_EARTH_ROADS[id]?.curbOccluderIds.includes(o.id)&&!REGION_EARTH_ROADS[id]?.retiredOriginalContextIds?.includes(o.id)&&!(id==='effort'&&/^south-(left|right)-ground-rail-/.test(o.id));
