import {NORTHSEA_SOURCE_CONTEXT} from './northsea-context.js?v=world-earth-roads-1';
import {MAINLAND_ART_REVISIONS} from './revisions/mainland/art-revision-mainland.js?v=single-painted-world-1';
import {COAST_REGION_REVISIONS,FJORD_RETIRED_QUAY_RECORD_IDS} from './art-revision-coasts.js?v=single-painted-world-1';
/** Paint-only material ownership. Native coordinates, not new walking floor.
 * Geometry imports are immutable source contours; no terrain is edited here. */
import {WISDOM_GEOGRAPHY as W} from '../wisdom/geography.js?v=continuous-world-1';
import {BAMBOO_GEOGRAPHY as B} from '../bamboo/geography.js?v=region-continuity-1';
import {EFFORT_GEOGRAPHY as E} from '../effort/geography.js?v=peninsula-journey-1';
import {SANDSEA_GEOGRAPHY as S} from '../sandsea/geography.js?v=half-mirrors-1';
import {FJORD_GEOGRAPHY as F} from '../fjord/geography.js?v=northern-sea-1';
import {PENINSULA_GEOGRAPHY as P} from '../peninsula/geography.js?v=peninsula-journey-1';
import {NORTHSEA_GEOGRAPHY as N,NORTHSEA_LEGACY_SURFACES} from '../northsea/geography.js?v=northern-sea-row-2';
import {northseaComponent} from '../northsea/layout.js?v=northern-sea-row-2';
import {WISDOM_OCCLUDERS as WO} from '../wisdom/occlusion.js?v=continuous-world-1';
import {BAMBOO_OCCLUDERS as BO} from '../bamboo/occlusion.js?v=peninsula-journey-1';
import {EFFORT_OCCLUDERS as EO} from '../effort/occlusion.js?v=peninsula-journey-1';
import {SANDSEA_OCCLUDERS as SO} from '../sandsea/occlusion.js?v=half-mirrors-1';
import {FJORD_OCCLUDERS as FO} from '../fjord/occlusion.js?v=peninsula-journey-1';
import {PENINSULA_OCCLUDERS as PO} from '../peninsula/occlusion.js?v=peninsula-journey-1';
import {NORTHSEA_OCCLUDERS as NO} from '../northsea/occlusion.js?v=northern-sea-row-2';
const native=p=>p.map(([x,y])=>[x/1.25,y/1.25]);
const clone=p=>p.map(v=>[...v]);
const freeze=v=>{if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.freeze(v);Object.values(v).forEach(freeze);}return v;};
const W_EXTRA_ROAD=new Set(['court-west-lower-4','court-west-lower-5','station-front-steps-1']);
const W_ROAD_PLAZAS=/^station-public-frontage-/;
const policies={
 wisdom:s=>s.kind==='path'||W_EXTRA_ROAD.has(s.id)||W_ROAD_PLAZAS.test(s.id),
 bamboo:s=>s.kind==='path',
 effort:s=>s.kind==='path'&&s.pathId!=='south-peninsula-road',
 sandsea:s=>s.kind==='path'||s.id==='mirror-reading-forecourt',
 fjord:s=>s.id==='near-full-painted-coastal-road'||s.id==='far-peninsula-coastal-ramp',
 peninsula:s=>s.kind==='path'||s.kind==='plaza',
 northsea:s=>['faith-stone-path','energy-garden-path','concentration-pool-east-path'].includes(s.pathId),
};
// Flat station foot and west court approach are earth even though their old
// geometry says 'stairs'; the actual risers remain preserved separately.
const W_TOWN_STAIR=[[970,364],[1110,364],[1110,394],[1085,431],[1090,458],[1000,458],[960,443],[950,420],[970,395]];
const W_FLAT_FALSE_STAIR=new Set(['court-west-lower-4','court-west-lower-5','station-front-steps-1']);
const originals={wisdom:'../wisdom/assets/wisdom-capital-station-clear.png',bamboo:'../bamboo/assets/bamboo-region-straight.png',effort:'../effort/assets/effort-plains-straight.png',sandsea:'../sandsea/assets/sand-sea-region.png',fjord:'../fjord/assets/fjord-region-connected.png',peninsula:'../peninsula/assets/peninsula-region.png',northsea:'../northsea/assets/northsea-region.png'};
const data={wisdom:[W,WO],bamboo:[B,BO],effort:[E,EO],sandsea:[S,SO],fjord:[F,FO],peninsula:[P,PO],northsea:[N,NO]};
const CURBS={peninsula:['plaza-south-west-flowerbed-rim','plaza-south-east-flowerbed-rim']};
const componentFor=id=>id.startsWith('faith')?'faith':/^(mindfulness|observation)/.test(id)?'mindfulness':/^(energy|seedling|effort)/.test(id)?'energy':/^(concentration|tree|sitting)/.test(id)?'concentration':id.startsWith('wisdom')?'wisdom':'snow';
const originalNorthPolygon=(p,id)=>{const{offset}=northseaComponent(componentFor(id));return p.map(([x,y])=>[x/1.25-offset.x,y/1.25-offset.y]);};
const specs={};
for(const[id,[g,occluders]]of Object.entries(data)){
 const selection=policies[id],selected=g.surfaces.filter(selection),curbOccluderIds=CURBS[id]||[];
 const sourcePolygon=s=>id==='northsea'?native(NORTHSEA_LEGACY_SURFACES[g.surfaces.indexOf(s)].polygon):native(s.polygon);
 const roads=selected.map(sourcePolygon),protectedRecords=[];
 // Preserve actual stairs, sacred/architectural courts, wooden boards and docks.
 for(const s of g.surfaces){
  if(selection(s))continue;
  if(id==='fjord'&&s.id==='near-harbor-paved-apron')continue; // explicit pier cut below
  protectedRecords.push({id:s.id,reason:'retained-'+s.kind,polygon:sourcePolygon(s)});
 }
 for(const s of (g.solids||[]).filter(s=>s.kind!=='display-setback'))protectedRecords.push({id:s.id,reason:'solid-base',polygon:id==='northsea'?originalNorthPolygon(s.polygon,s.id):native(s.polygon)});
 // The source foreground silhouettes are kept pixel-for-pixel above soil.
 // Curbs intentionally retired by this material change are the sole exception.
 for(const o of occluders){if(curbOccluderIds.includes(o.id))continue;const polygon=id==='northsea'?originalNorthPolygon(o.polygon,o.id):native(o.polygon);protectedRecords.push({id:o.id,reason:'original-foreground',polygon});}
 if(id==='wisdom')protectedRecords.push({id:'fountain-front-real-stair-flight',reason:'mixed-kind-path-real-stairs',polygon:W_TOWN_STAIR});
 if(id==='fjord'){
  // The landward approach may be earth; the projecting quay is still stone.
  roads.push([[1328,487],[1280,479],[1233,467],[1190,461],[1150,459],[1137,475],[1160,495],[1200,520],[1280,530],[1338,516]]);
  protectedRecords.push({id:'near-projecting-pier-stone-cut',reason:'structural-pier',polygon:[[900,370],[1140,370],[1140,555],[900,555]]});
 }
 if(id==='northsea')protectedRecords.push({id:'faith-stupa-small-real-stair',reason:'structural-stupa-stairs',polygon:[[283,405],[350,401],[365,423],[340,444],[283,435]]});
 specs[id]={...(id==='northsea'?NORTHSEA_SOURCE_CONTEXT:{}),...(id==='fjord'?{retiredOriginalContextIds:['far-quay-east-lantern-base','far-quay-open-rail-0']}:{}),id,width:id==='northsea'?1672:g.artworkWidth,height:id==='northsea'?941:g.artworkHeight,sourceScale:1.25,source:'./assets/'+id+'-earth-roads.png',originalSource:originals[id],roads,roadIds:selected.map(s=>s.id),protected:protectedRecords.map(r=>r.polygon),protectedRecords,curbOccluderIds,vergeNative:id==='northsea'?6:8,featherNative:3,frameKind:id==='northsea'?'original-island-source-before-chart-translation':'native-region',sourceRoadKinds:[...new Set(selected.map(s=>s.kind))]};
}
for(const [id,revision]of Object.entries({...MAINLAND_ART_REVISIONS,...COAST_REGION_REVISIONS})){
 const s=specs[id];s.source=revision.source;s.sourceNative=revision.native;s.nativeOwnsStructures=true;
 s.retiredOriginalContextIds=[...new Set([...(s.retiredOriginalContextIds||[]),...(revision.retiredOriginalContextIds||[]),...(id==='fjord'?FJORD_RETIRED_QUAY_RECORD_IDS:[])])];
 if(id==='wisdom')s.completeTimberDeck=true;
}
// New headland paintings own complete bridges and open land. Old bridge
// rail/gate cutouts would otherwise stamp soil over a traveller's legs.
specs.peninsula.retiredOriginalContextIds=[...new Set([...(specs.peninsula.retiredOriginalContextIds||[]),...PO.map(o=>o.id)])];
export const REGION_EARTH_ROADS=freeze(specs);
export const regionRoadSpecs=REGION_EARTH_ROADS;
export const WISDOM_LAKE_BRANCH=freeze({
 mainJunction:[9710,3113.75],
 earthCentreline:[[9710,3113.75],[9610,3063.75],[9541.25,3007.5]],
 retainedStairCentreline:[[9541.25,3007.5],[9510,2972.5],[9497.5,2938.75],[9497.5,2898.75],[9460,2838.75]],
 earthFloorIds:['court-west-lower-4','court-west-lower-5'],
 pillarFrontFoot:[9997.5,3040],courtRing:{native:[225,512,145,57],atlas:[9678.75,2891.25,181.25,71.25]},
});
export const WISDOM_PENINSULA_CONNECTOR=freeze({
 id:'wisdom-peninsula',from:[10660,3226.25],to:[10951.25,3987.5],physicalLogicalWidth:100.8,
 fromNative:{region:'wisdom',point:[1010,780]},toNative:{region:'peninsula',point:[1644,110]},
 recommendation:'One coherent broad packed-earth coast/causeway painting, north and south landing flares; no stacked rotated sea/stone ribbons. Retain this physical centreline.',
});
