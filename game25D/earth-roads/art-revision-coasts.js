/** Selected native artist revisions for the walkable-world batch.
 * Paint/source ownership only. All original source PNGs stay intact.
 * Complete coastal objects may use a reviewed wider registered frame.
 * Movement remains owned by the terrain module.
 */
import {COASTAL_OBJECT_REVISIONS} from './coastal-object-revisions.js?v=single-painted-world-1';
const source = (file, version = 'v1') => new URL('./revisions/coasts/' + file + '-' + version + '.png', import.meta.url).href;
const freeze = value => { if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };

export const COAST_REGION_REVISIONS = freeze({
  fjord: {source:source('fjord-clean-quay-and-road'), native:[1671,941], original:'./assets/fjord-earth-roads.png'},
  sandsea: {source:source('sandsea-clear-earth-forecourt', 'v2'), native:[1672,941], original:'./assets/sandsea-earth-roads.png'},
});

export const COAST_SCENERY_REVISIONS = freeze({
  'fjord-sandsea': {source:source('fjord-sandsea-clean-quay', 'v2'), native:[1397,1126], frame:[1720,1830,1450,1170]},
  'coast-fjord-south': {source:source('fjord-south-sharp-rockfoot'), native:[2170,725], crop:[0,125,2170,472], frame:[220,2836,2289,500.356649792913]},
  'fjord-peninsula': {source:source('fjord-causeway-rock-shoulders', 'v2'), native:[914,1720], frame:[0,2000,1100,2600]},
  'fjord-peninsula-continuous-entry': {source:source('fjord-peninsula-continuous-entry', 'v3'), native:[860,1829], crop:[0,430,860,969], frame:[0,3500,400,450]},
  'peninsula-head-harbor': {source:source('peninsula-harbor-open-coast'), native:[1677,938], frame:[0,3700,2500,1400]},
  'peninsula-head-mindfulness': {source:source('peninsula-mindfulness-railfree'), native:[1158,1359], frame:[3060,3850,1150,1350]},
  'peninsula-head-concentration': {source:source('peninsula-concentration-railfree'), native:[1158,1359], frame:[7600,3850,1150,1350]},
  'peninsula-head-wisdom': {source:source('peninsula-wisdom-railfree'), native:[1126,1397], frame:[10030,3650,1250,1550]},
  'peninsula-head-ethics': {source:source('peninsula-ethics-four-plaza'), native:[1073,1466], frame:[5320,3800,1200,1400]},
  ...COASTAL_OBJECT_REVISIONS,
});

// These old restoration/foreground contours stamp obsolete columns, ropes,
// crates or a rectangular old deck cut onto the complete new landing.
export const FJORD_RETIRED_QUAY_RECORD_IDS = freeze([
  'near-projecting-pier-stone-cut',
  'near-pier-west-post', 'near-pier-middle-post', 'near-pier-front-post',
  'near-pier-middle-rope-post', 'near-pier-east-rope-post', 'near-pier-crates',
  'near-pier-west-stone-post', 'near-pier-middle-stone-post',
  'near-pier-front-stone-post', 'near-pier-rope-post-middle', 'near-pier-crate-cluster',
]);

// The three new crossings have no stone parapet, lamp or medallion. The
// removed duplicate harbour likewise must not return through old actor masks.
export const PENINSULA_RETIRED_ROADSIDE_RECORD_IDS = freeze([
  'mindfulness-front-open-balustrade', 'mindfulness-front-west-lantern', 'mindfulness-front-east-lantern',
  'concentration-front-open-balustrade', 'concentration-front-west-lantern', 'concentration-front-east-lantern',
  'wisdom-front-open-balustrade', 'wisdom-front-lotus-medallion', 'wisdom-front-west-lantern', 'wisdom-front-east-lantern',
  'mindfulness-north-west-lantern', 'mindfulness-north-east-lantern', 'mindfulness-south-west-lantern', 'mindfulness-south-east-lantern',
  'concentration-north-west-lantern', 'concentration-north-east-lantern', 'concentration-south-west-lantern', 'concentration-south-east-lantern',
  'wisdom-north-west-lantern', 'wisdom-north-east-lantern', 'wisdom-south-west-lantern', 'wisdom-south-east-lantern',
  'plaza-west-lantern', 'plaza-east-lantern', 'plaza-south-west-flowerbed-rim', 'plaza-south-east-flowerbed-rim',
  'harbor-gate-west-column', 'harbor-gate-middle-west-column', 'harbor-gate-middle-east-column', 'harbor-gate-east-column',
  'harbor-quay-west-lantern', 'harbor-quay-middle-post', 'harbor-quay-east-post', 'harbor-front-balustrade-foot',
]);

// Read-only art measurement proposals. These conservative native deck interiors
// are not a substitute for the final terrain full-foot and visual validation.
export const COAST_ART_NATIVE_GUIDES = freeze({
  'fjord-peninsula-continuous-entry': {frame:[0,3500,400,450], sourceCrop:[0,430,860,969], registeredNative:[860,969], soilEdgeApprox:[[152,0],[158,120],[161,240],[161,360],[181,480],[197,600],[208,720],[192,840],[194,969],[422,969],[423,840],[439,720],[422,600],[431,480],[405,360],[360,240],[346,120],[353,0]], soilCore:[[159,0],[165,120],[168,240],[168,360],[188,480],[204,600],[215,720],[199,840],[201,969],[415,969],[416,840],[432,720],[415,600],[424,480],[398,360],[353,240],[339,120],[346,0]]},
  'peninsula-head-mindfulness': {deckInterior:[[447,651],[559,642],[683,654],[677,687],[561,693],[448,685]]},
  'peninsula-head-concentration': {deckInterior:[[445,643],[570,633],[680,647],[679,687],[568,694],[448,687]]},
  'peninsula-head-wisdom': {deckInterior:[[429,758],[535,749],[655,764],[649,799],[533,809],[430,799]]},
  'peninsula-head-ethics': {gardenCenters:{northwest:[409,692],northeast:[616,692],southwest:[412,809],southeast:[615,805]}},
  fjord: {newNearQuayClearFloor:[[925,485],[1075,447],[1145,451],[1305,493],[1278,533],[1217,577],[1128,559],[1015,534],[926,505]], removedLittleRoadsideTreeAreas:[[825,684,112,78],[1058,694,90,67]]},
});
