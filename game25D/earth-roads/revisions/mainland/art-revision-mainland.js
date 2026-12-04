/** Native imagegen corrections for the clear-road revision.
 * This registry documents artist frames and object retirement for the parent
 * preparation pipeline. It adds no floor, renderer, runtime layer or RAF.
 * Every referenced PNG is an unmodified generated original; the original
 * game25D/earth-roads/assets sources remain available for history/comparison.
 */
const freeze=value=>{if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.freeze(value);Object.values(value).forEach(freeze);}return value;};
export const MAINLAND_ART_REVISIONS=freeze({
 effort:{
  source:new URL('./effort-clear-road-v1.png',import.meta.url).href,
  native:{width:1669,height:942},
  establishedFrame:{width:1671,height:941},
  application:'Complete native regional mother; one established-frame registration. Do not stamp old removed houses back over it.',
  correctedObjects:[
   {id:'left-bathhouse-roof',operation:'remove-complete-house',referenceNativeBounds:[420,345,710,455]},
   {id:'right-north-shop-roof',operation:'remove-complete-north-shop',referenceNativeBounds:[980,378,1158,505]},
   {id:'rear-farmhouse-tree',operation:'whole-trunk-branch-and-roof-separation',referenceNativeBounds:[1370,0,1610,215]},
  ],
  retiredOriginalContextIds:['left-bathhouse-roof','right-north-shop-roof','right-north-gold-awning','porch-right-gold-west','porch-right-gold-east'],
  retainedSceneNotes:'All four farm/flower plots, windmill, river and broad timber street remain. Lower shop rows are complete and set back from the east-west earth road.',
  caution:'The old left/right-shop-row-interior solid outlines are independent terrain data; their cleared north shoulders require parent terrain reconciliation. Old architectural restoration polygons must not reinsert removed buildings.',
 },
 wisdom:{
  source:new URL('./wisdom-unbroken-woodway-v3.png',import.meta.url).href,
  native:{width:1964,height:801},
  establishedFrame:{width:1964,height:801},
  replacesNativeRepairSource:'wisdom-station-frontage-repair.png',
  application:'Complete native W mother including the final continuous timber crossing. Disable the previous nine-affine-bridge compositor for this replacement.',
  disablePreviousWisdomNativeBridgeRecipe:true,
  continuousDeckSafeNativePolygon:[[280,191],[900,191],[900,244],[240,244]],
  continuousDeckVisibleNativeBounds:[215,173,980,266],
  correctedObjects:['five-north-stone-arches','four-intermediate-stone-landing-pads','protruding-stone-bridge-piers'],
  retainedSceneNotes:'The crossing is one level broad rail-free timber deck, with only shallow supporting wood below the tread. Six waterfalls, lake, courts, palace, fountain, station and real stair flights retain their composition and positions.',
  caution:'The earlier nine bridge source registrations are intentionally retired, not layered on top. User screenshot south-east apron patch may also come from later restoration/transition ownership and needs assembled review.',
 },
 bamboo:{
  source:new URL('./bamboo-clear-earth-v1.png',import.meta.url).href,
  native:{width:1672,height:941},
  establishedFrame:{width:1672,height:941},
  application:'Complete native regional mother; clean continuous ochre soil on visible dirt roads, rooted plants kept outside the tread.',
  correctedObjects:['isolated-green-soil-spots','loose-verge-bits-on-road'],
  retainedSceneNotes:'Cave, stream, pond, boathouse, upper timber bridge, lower stone bridge, bamboo and actual stairs retain their positions and whole silhouettes.',
  caution:'A green mark introduced by old restoration alpha or by an animated leaf is not proven to originate in this raw candidate; assembled-frame verification must distinguish these sources.',
 },
});

/** Complete joining-painting revisions; geometry/frame registration unchanged. */
export const MAINLAND_SCENERY_REVISIONS=freeze({
 'effort-bamboo':{
  source:new URL('./effort-bamboo-clear-road-v1.png',import.meta.url).href,
  native:[1552,1013],
  establishedFrame:{left:6200,top:2270,width:1750,height:1120},
  correction:'Remove old north shop roof fragment at left road edge; whole foreground cafe, cave, stream and boathouse remain.',
  caution:'Trace final whole-cafe ownership against the E mother; do not expose a hard vertical source-edge roof slice. Fresh native aspect differs from original by about2percent; once full-frame registration is explicit.',
 },
});
