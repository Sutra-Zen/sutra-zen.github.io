import {NORTHSEA_HULL_OUTLINE} from '../game25D/northsea/boat-footprint.js?v=title-north-books-1';
import {NORTHERN_WATER_VERSION,NORTHERN_WATER_BOUNDS,certifiedNorthernWaterPixel} from './northern-water-gates.js?v=harbor-water-continuity-20261213-2';
import {WALKABLE_MASK_VERSION,isWalkableMaskPixel} from './walkable-mask-data.js?v=whitelist-20261227-2';
const WATER_PPU=24,WATER_SIN=Math.SQRT1_2;
const WATER_HULL_PROBES=[[0,0],[0,1.7],[0,-1.7],[.75,0],[-.75,0],...NORTHSEA_HULL_OUTLINE];
for(let i=0;i<NORTHSEA_HULL_OUTLINE.length;i++){
 const a=NORTHSEA_HULL_OUTLINE[i],b=NORTHSEA_HULL_OUTLINE[(i+1)%NORTHSEA_HULL_OUTLINE.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.65);
 for(let j=1;j<n;j++)WATER_HULL_PROBES.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]);
}
for(const z of[-1.5,-1,-.5,.5,1,1.5])WATER_HULL_PROBES.push([0,z]);
for(const z of[-1,0,.75])WATER_HULL_PROBES.push([-.4,z],[.4,z]);

// Local walkability & collision refinements for game_antigravity.
// Wraps createContinuousTerrain without modifying game25D/.
// Fixes:
// 1. Wisdom Six-Senses Waterfall east bridgehead gap (smooth uphill passage).
// 2. Wisdom Eightfold Waystation: stop cleanly at front stone steps (block veranda/pillars) & east/south flowerbeds.
// 3. Peninsula Ethics Plaza (正精進/正語/正業/正命) wide unobstructed crossroad.
// 4. Fjord northwest quay & 2x-widened west curve road + compact lighthouse reef no-sail water zone.
// 5. Effort south-road teahouse & thatched pavilion roofs (keep the adjacent wide road open).
// 6. Full-world pixel-accurate Whitelist Walkable Mask (walkable-mask-data.js) keeping the kitten strictly on painted roads, bridges, piers, and stairs.

function pointInPolygon(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function pointNearRect(x, y, r, pad = 0) {
  return x >= r.minX - pad && x <= r.maxX + pad && y >= r.minY - pad && y <= r.maxY + pad;
}

function buildPoly(id, regionId, points, extra = {}) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of points) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return Object.freeze({ id, regionId, points, bounds: { minX, minY, maxX, maxY }, ...extra });
}

// The local replacement painting has a narrower tread than the canonical
// waterfall floor. Trace its planks and dry bridgeheads, not the water behind
// them. Coordinates are native pixels of wisdom-narrow-bridge-patch.png,
// registered at atlas (9635,2445), scale 1.25, on the existing height .95.
export const WISDOM_BRIDGE_SUPPORT = buildPoly('wisdom-visible-waterfall-bridge', 'wisdom', [
  [0, 25], [38, 37], [74, 58], [685, 58], [713, 57], [745, 67],
  [780, 83], [820, 88], [820, 140], [770, 140], [736, 125],
  [711, 110], [694, 90], [48, 90], [28, 111], [0, 125],
].map(([x, y]) => [9635 + x * 1.25, 2445 + y * 1.25]));
const BRIDGE_FLOOR_IDS = new Set([
  'wisdom-continuous-waterfall-wood', 'wisdom-wood-west-mouth', 'wisdom-wood-east-mouth',
]);
function fitsVisibleBridge(ax, ay, radius) {
  const points = WISDOM_BRIDGE_SUPPORT.points;
  if (!pointInPolygon(ax, ay, points)) return false;
  // Transform the projected foot ellipse back to world X/Z. The minimum
  // distance to every edge gives exact full-circle clearance on this plane.
  const px = ax / 24, py = ay / (24 * Math.SQRT1_2);
  let clearance = Infinity;
  for (let i = 0; i < points.length; i++) {
    const a = points[i], b = points[(i + 1) % points.length];
    const x = a[0] / 24, y = a[1] / (24 * Math.SQRT1_2);
    const dx = (b[0] - a[0]) / 24, dy = (b[1] - a[1]) / (24 * Math.SQRT1_2);
    const t = Math.max(0, Math.min(1, ((px - x) * dx + (py - y) * dy) / (dx * dx + dy * dy)));
    clearance = Math.min(clearance, Math.hypot(px - x - dx * t, py - y - dy * t));
  }
  return clearance + 1e-8 >= Math.max(0, radius);
}

// The small thatched pavilion beside the south road is decoration, not a
// floor. Trace the current prepared Effort painting with full right-eave clearance;
// the north edge leaves the yellow east/west road and its guides untouched.
const EFFORT_ROADSIDE_HUT = buildPoly('effort-roadside-thatched-hut', 'effort', [
  [6575, 2834], [6635, 2824], [6718, 2826], [6775, 2848],
  [6770, 2935], [6635, 2955], [6575, 2915],
], { fullFoot: true });

function footTouchesPolygon(ax, ay, radius, points) {
  if (pointInPolygon(ax, ay, points)) return true;
  const px = ax / 24, py = ay / (24 * Math.SQRT1_2);
  for (let i = 0; i < points.length; i++) {
    const a = points[i], b = points[(i + 1) % points.length];
    const x = a[0] / 24, y = a[1] / (24 * Math.SQRT1_2);
    const dx = (b[0] - a[0]) / 24, dy = (b[1] - a[1]) / (24 * Math.SQRT1_2);
    const t = Math.max(0, Math.min(1, ((px - x) * dx + (py - y) * dy) / (dx * dx + dy * dy)));
    if (Math.hypot(px - x - dx * t, py - y - dy * t) <= radius + 1e-8) return true;
  }
  return false;
}

// Blocked polygons in atlas pixel coordinates (never walkable on foot)
const BLOCKED_POLYGONS = [
  // Wisdom: Eightfold Waystation raised veranda, pillars & south masonry plinth (kitten stops on front stone steps)
  buildPoly('wisdom-station-veranda-pillars', 'wisdom', [
    [10785, 2860], [11215, 2860], [11220, 3032], [10908, 3074],
    [10894, 3042], [10802, 3016],
  ]),
  // Wisdom: terracotta flower pot beside the west side of the Eightfold Waystation front stairs
  buildPoly('wisdom-station-west-flowerpot', 'wisdom', [
    [10760, 2985], [10798, 2985], [10795, 3045], [10760, 3045],
  ]),
  // Wisdom: flowerbed mound east of 道諦八正道驛站 between the upper and lower stairs (clear of east-coast-link)
  buildPoly('wisdom-station-east-flowerbed', 'wisdom', [
    [11288, 2916], [11358, 2872], [11420, 2874],
    [11422, 2935], [11395, 2978], [11328, 2982], [11280, 2964],
  ]),
  // Wisdom: pink flowerbed south of 道諦八正道驛站 (clear of station-south-apron & station-peninsula-link)
  buildPoly('wisdom-station-south-flowerbed', 'wisdom', [
    [10838, 3148], [10975, 3120], [11120, 3114], [11220, 3132], [11220, 3260], [10815, 3260],
  ]),
  // Effort: two-story teahouse roof ridge north rim (clear of plains-main-road & clear-south-main along y~2807-2814)
  buildPoly('effort-teahouse-north-roof', 'effort', [
    [6195, 2872], [6232, 2844], [6304, 2826], [6358, 2826],
    [6420, 2834], [6498, 2875], [6498, 2975], [6142, 2975], [6142, 2935],
  ]),
  EFFORT_ROADSIDE_HUT,
  // Effort: wooden bridge west railing & glowing lantern post south-west of 十善業道街
  buildPoly('effort-bridge-west-railing', 'effort', [
    [5560, 3125], [5688, 3125], [5692, 3240], [5762, 3330], [5762, 3380], [5560, 3380],
  ]),
  // Effort: wooden bridge east railing, glowing lantern post & pink flower bush south-east of 十善業道街
  buildPoly('effort-bridge-east-railing', 'effort', [
    [5925, 3115], [5965, 3062], [6105, 3055], [6160, 3085],
    [6160, 3385], [6035, 3385], [5925, 3260], [5915, 3185],
  ]),
  // Fjord: bright green pine canopy, rocks & SE purple lavender grass south-east of 四不壞淨港
  buildPoly('fjord-port-south-pine', 'fjord', [
    [2035, 2520], [2120, 2484], [2195, 2486], [2255, 2525],
    [2315, 2548], [2390, 2588], [2462, 2612], [2505, 2675],
    [2540, 2760], [1810, 2760], [1835, 2655], [1925, 2595],
  ]),
  // Fjord: west curve stone seawall parapet & rocks (keep kitten strictly on sunlit yellow dirt road north of parapet)
  buildPoly('fjord-west-seawall-parapet', 'fjord', [
    [210, 2225], [270, 2202], [355, 2190], [415, 2178], [472, 2154],
    [528, 2132], [588, 2116], [650, 2114], [770, 2114], [875, 2124],
    [895, 2134], [895, 2260], [210, 2320],
  ]),
  // Peninsula: red maple tree & grass mound inside the curve north-east of 正見・正志橋 (keep kitten on dirt road)
  buildPoly('peninsula-view-bridge-maple', 'peninsula', [
    [10625, 4315], [10775, 4305], [10838, 4332], [10854, 4368],
    [10834, 4408], [10786, 4436], [10720, 4445], [10625, 4435],
  ]),
  // Peninsula: southern pine tree canopy east of 正念橋
  buildPoly('peninsula-mindfulness-south-pine', 'peninsula', [
    [3760, 4588], [4180, 4588], [4180, 4695], [3760, 4695],
  ]),
  // Peninsula: southern tall golden grass tuft east of 正命
  buildPoly('peninsula-ethics-south-grass', 'peninsula', [
    [6000, 4590], [6480, 4590], [6480, 4680], [6000, 4680],
  ]),
  // Sand Sea: yellow-flowering bush & pink flowers along south rim of 四念處綠洲 plaza
  buildPoly('sandsea-oasis-south-bush', 'sandsea', [
    [3492, 2775], [3555, 2740], [3640, 2728], [3705, 2732],
    [3748, 2762], [3765, 2815], [3755, 2868], [3500, 2872], [3485, 2820],
  ]),
];

// Blocked water polygons in atlas pixel coordinates (never navigable by boat)
const BLOCKED_WATER_POLYGONS = [
  // Fjord: compact lighthouse roof peak (y~2334, +12px finial clearance) & full-perimeter coastal reef shoals.
  // Keeps open bay above compact lighthouse (y<=2305), harbor (879,2272), and faith-ferry (1345,2413) navigable.
  buildPoly('fjord-lighthouse-reef-shoal', 'fjord', [
    [570, 2505], [660, 2425], [820, 2375], [960, 2346], [1010, 2322],
    [1135, 2322], [1190, 2354], [1270, 2415], [1285, 2520], [1150, 2680], [570, 2680],
  ]),
  // North Sea: pixel-accurate no-sail contours wrapping all 5 islands' actual painted tree crowns,
  // stupa spire, pavilion roof, white-blossoming trees, and shoreline rocks, with clean dock entrance bays
  // preserving full 360-degree safeWater clearance at every wooden pier and unobstructed north-sea-lane (y=450).
  buildPoly('northsea-faith-no-sail', 'northsea', [
    [2164, 782], [2149, 830], [2103, 859], [2072, 889], [2045, 914], [2005, 909], [1961, 909],
    [1918, 909], [1874, 915], [1829, 932], [1778, 917], [1738, 883], [1717, 834], [1715, 782],
    [1715, 731], [1722, 680], [1745, 634], [1781, 598], [1826, 575], [1871, 561], [1917, 560],
    [1960, 570], [2001, 581], [2039, 598], [2073, 622], [2112, 648], [2141, 686], [2158, 732],
  ]),
  buildPoly('northsea-mindfulness-no-sail', 'northsea', [
    [3978, 794], [3958, 868], [3910, 927], [3856, 975], [3780, 983], [3707, 940], [3661, 940],
    [3613, 940], [3568, 941], [3521, 941], [3445, 947], [3377, 919], [3320, 866], [3298, 794],
    [3307, 718], [3365, 661], [3432, 627], [3487, 605], [3536, 595], [3579, 590], [3617, 583],
    [3661, 541], [3714, 535], [3766, 551], [3811, 582], [3860, 615], [3915, 658], [3965, 719],
  ]),
  buildPoly('northsea-energy-no-sail', 'northsea', [
    [6243, 795], [6215, 866], [6167, 922], [6060, 914], [6006, 921], [5961, 924], [5922, 927],
    [5883, 925], [5834, 920], [5774, 920], [5723, 920], [5684, 893], [5594, 864], [5565, 794],
    [5562, 718], [5593, 648], [5652, 599], [5719, 572], [5780, 561], [5834, 561], [5885, 603],
    [5918, 620], [5951, 616], [5991, 616], [6053, 606], [6113, 624], [6194, 654], [6240, 718],
  ]),
  buildPoly('northsea-concentration-no-sail', 'northsea', [
    [8608, 792], [8584, 883], [8530, 959], [8440, 996], [8356, 1012], [8271, 981], [8217, 982],
    [8160, 982], [8093, 983], [8024, 1005], [7936, 996], [7842, 962], [7793, 883], [7773, 791],
    [7784, 699], [7846, 625], [7935, 585], [7987, 543], [8042, 512], [8101, 496], [8159, 490],
    [8216, 496], [8269, 513], [8318, 537], [8365, 568], [8453, 578], [8549, 618], [8590, 699],
  ]),
  buildPoly('northsea-wisdom-no-sail', 'northsea', [
    [10950, 779], [10946, 855], [10915, 925], [10856, 975], [10784, 996], [10702, 964], [10648, 951],
    [10603, 929], [10547, 917], [10492, 917], [10440, 917], [10376, 899], [10337, 843], [10309, 778],
    [10312, 707], [10342, 644], [10399, 601], [10468, 586], [10520, 576], [10558, 553], [10601, 538],
    [10647, 542], [10703, 517], [10760, 527], [10813, 554], [10853, 599], [10893, 649], [10929, 708],
  ]),
  // North Sea: protruding snow-rock coastal headlands (well north of north-sea-lane y=450)
  buildPoly('northsea-snow-effort-rocks', 'northsea', [
    [5710, 300], [6430, 300], [6415, 366], [6250, 384], [6080, 384], [5880, 386], [5740, 370],
  ]),
  buildPoly('northsea-snow-calm-rocks', 'northsea', [
    [7790, 300], [8590, 300], [8560, 372], [8420, 390], [8200, 392], [7980, 388], [7830, 366],
  ]),
];

// Newly opened navigable sea where the retired tall lighthouse spire used to block base.isSailing().
// Always evaluated AFTER BLOCKED_WATER_POLYGONS so the compact lighthouse peak & reefs stay protected.
const EXTRA_NAVIGABLE_WATER_POLYGONS = [
  buildPoly('fjord-lighthouse-open-bay', 'fjord', [
    [860, 2200], [1240, 2200], [1240, 2370], [860, 2370],
  ]),
];

function isBlockedWaterPixel(ax, ay) {
  for (const poly of BLOCKED_WATER_POLYGONS) {
    if (pointNearRect(ax, ay, poly.bounds, 0) && pointInPolygon(ax, ay, poly.points)) return poly;
  }
  return null;
}

function isExtraNavigableWaterPixel(ax, ay) {
  for (const poly of EXTRA_NAVIGABLE_WATER_POLYGONS) {
    if (pointNearRect(ax, ay, poly.bounds, 0) && pointInPolygon(ax, ay, poly.points)) return poly;
  }
  return null;
}

// 16-vertex ellipse inside the raised rim of the repainted flat 12-spoke Twelve Links court
const TWELVE_COURT_FLAT_POINTS = Array.from({ length: 16 }, (_, k) => [
  Math.round(9684 + 152 * Math.cos((2 * Math.PI * k) / 16)),
  Math.round(2896 + 63 * Math.sin((2 * Math.PI * k) / 16)),
]);

// Extra walkable dry-earth support polygons in atlas pixel coordinates
const EXTRA_WALKABLE_POLYGONS = [
  // Wisdom: Six-Senses Waterfall east bridgehead connecting bridge (y~2551) cleanly to earth slope (y~2615)
  buildPoly('wisdom-waterfall-east-bridgehead', 'wisdom', [
    [10475, 2530], [10625, 2530], [10635, 2635], [10485, 2635],
  ], { fixedHeight: 0.95 }),

  // Wisdom: flat 12-spoke Twelve Links court terrace (replaces the 11 retired upright stela holes)
  buildPoly('wisdom-twelve-court-flat-terrace', 'wisdom', TWELVE_COURT_FLAT_POINTS, { fixedHeight: 0.9 }),

  // Bamboo: upward-widened yellow dirt road above the thatched bamboo roof
  buildPoly('bamboo-upper-road-widened', 'bamboo', [
    [7160, 2762], [7280, 2776], [7410, 2782], [7550, 2782], [7655, 2795],
    [7655, 2855], [7500, 2848], [7350, 2845], [7160, 2835],
  ], { fixedHeight: 0.85 }),

  // Bamboo: full-width lower wooden bridge & yellow dirt corridor approaching 止觀雙溪 from the west
  buildPoly('bamboo-calm-streams-sw-pass', 'bamboo', [
    [7960, 3106], [8060, 3090], [8140, 3082], [8210, 3098], [8275, 3126], [8350, 3134], [8445, 3132],
    [8445, 3180], [8350, 3180], [8275, 3174], [8205, 3154], [8140, 3138], [8060, 3144], [7960, 3156],
  ], { fixedHeight: 0.2 }),

  // Sand Sea: clean yellow sand corridor between the lower-right bronze mirror base and lower rocks/flowers
  buildPoly('sandsea-lower-mirror-south-pass', 'sandsea', [
    [3030, 2788], [3125, 2804], [3225, 2804], [3315, 2784],
    [3315, 2828], [3225, 2848], [3135, 2852], [3045, 2834],
  ]),

  // Peninsula: Ethics Plaza wide open earth & grassy flowerbeds (kitten walks naturally across all 4 beds)
  buildPoly('peninsula-ethics-plaza-clear', 'peninsula', [
    [5640, 4416], [6145, 4416], [6145, 4606], [5640, 4606],
  ]),

  // Peninsula: seal micro-seam at atlas x=2500 on the open west yellow dirt road joining clear-peninsula-harbor-mindfulness
  buildPoly('peninsula-west-road-seam', 'peninsula', [
    [2460, 4445], [2545, 4445], [2545, 4575], [2460, 4575],
  ]),

  // Fjord: seal invisible 2px seam at atlas x=1100 between harbor promenade & fjord-peninsula road
  buildPoly('fjord-harbor-x1100-seam', 'fjord', [
    [1080, 2064], [1120, 2064], [1120, 2144], [1080, 2144],
  ]),

  // Fjord: widened northwest quay earth promenade (trimmed north of the stone seawall parapet)
  buildPoly('fjord-nw-quay-widened', 'fjord', [
    [555, 2070], [670, 2068], [780, 2070], [895, 2082],
    [895, 2124], [780, 2114], [670, 2114], [555, 2124],
  ]),

  // Fjord: 2x-widened west curve inland yellow dirt road (trimmed strictly north of stone seawall parapet)
  buildPoly('fjord-west-curve-widened', 'fjord', [
    [120, 2145], [260, 2132], [385, 2116], [468, 2070], [585, 2068],
    [585, 2116], [528, 2132], [472, 2154], [415, 2178], [355, 2190], [270, 2202], [200, 2218], [120, 2242],
  ]),
];
const ALL_PATCH_POLYGONS = [...BLOCKED_POLYGONS, ...EXTRA_WALKABLE_POLYGONS];
const PATH_STATION_STEPS_PIXEL = Object.freeze({ x: 10845, y: 3060 });

export function createAntigravityTerrain(base) {
  const waterPointCache=new Map(),waterHullCache=new Map();
  const seaPixel=(x,z)=>({x:x*WATER_PPU,y:z*WATER_PPU*WATER_SIN});
  const seaKey=(x,z)=>{
    const px=Math.round(x*WATER_PPU/4),py=Math.round(z*WATER_PPU*WATER_SIN/4);
    return (px+512)*4096+(py+512);
  };
  const hullKey=(x,z,yaw)=>{
    const deg=((Math.round(yaw*57.29577951308232)%360)+360)%360;
    return seaKey(x,z)*512+deg;
  };
  function isOpenNorthSeaHullDisk(px,py){
    if(px<760||px>11580||py<440||py>1415)return false;
    for(const poly of BLOCKED_WATER_POLYGONS){
      if(pointNearRect(px,py,poly.bounds,72))return false;
    }
    return true;
  }
  function pointWater(x,z){
    const pixel=seaPixel(x,z);
    // Conservative dry-land fast reject: no navigable water exists below y=2960 anywhere,
    // nor below y=2240 east of Fjord bay (x>2220). Eliminates ~95% of rawAt() calls during A*.
    if(pixel.y>2960||(pixel.y>2240&&pixel.x>2220))return false;
    if(isOpenNorthSeaHullDisk(pixel.x,pixel.y))return true;
    const k=seaKey(x,z);
    const cached=waterPointCache.get(k);
    if(cached!==undefined)return cached;
    if(isBlockedWaterPixel(pixel.x,pixel.y)){
      if(waterPointCache.size>250000)waterPointCache.clear();waterPointCache.set(k,false);return false;
    }
    if(pixel.x>=700&&pixel.x<=11640&&pixel.y>=400&&pixel.y<=1470){
      if(waterPointCache.size>250000)waterPointCache.clear();waterPointCache.set(k,true);return true;
    }
    if(isExtraNavigableWaterPixel(pixel.x,pixel.y)){
      if(waterPointCache.size>250000)waterPointCache.clear();waterPointCache.set(k,true);return true;
    }
    const cert=certifiedNorthernWaterPixel(pixel.x,pixel.y);
    if(cert&&pixel.x>=2350&&pixel.x<=11600&&pixel.y>=1410&&pixel.y<=1760){
      if(waterPointCache.size>250000)waterPointCache.clear();waterPointCache.set(k,true);return true;
    }
    // Always test base.isSailing (1 rawAt, 0 hull probes) before base.sample so
    // boat-transport water pixels never trigger 30-probe base.hullOrientation inside waterHullFits.
    if(base.isSailing({x,z})){
      if(waterPointCache.size>250000)waterPointCache.clear();waterPointCache.set(k,true);return true;
    }
    if(!cert){
      if(waterPointCache.size>250000)waterPointCache.clear();waterPointCache.set(k,false);return false;
    }
    // Here rawAt.transport !== 'boat', so base.sample never runs hullOrientation.
    // No walking floor, retained solid, locked ground or painted coast is
    // converted to water by a display-background certificate.
    const q=base.sample(x,z,{radius:0});
    const water=!q.walkable&&!q.lockedLandmark&&
      ['void','sea','water'].includes(q.kind)&&
      (['atlas-shore-or-edge','chart-edge','fjord-shore-or-chart-edge'].includes(q.blockedReason)||(q.regionId==='sandsea'&&q.kind==='water'&&q.blockedReason==='water'));
    if(waterPointCache.size>250000)waterPointCache.clear();waterPointCache.set(k,water);return water;
  }
  function waterHullFits(x,z,yaw){
    const pixel=seaPixel(x,z);
    if(isOpenNorthSeaHullDisk(pixel.x,pixel.y))return true;
    const k=hullKey(x,z,yaw);
    const cached=waterHullCache.get(k);
    if(cached!==undefined)return cached;
    const c=Math.cos(yaw),s=Math.sin(yaw);let clear=true;
    for(const[lx,lz]of WATER_HULL_PROBES)if(!pointWater(x+lx*c+lz*s,z-lx*s+lz*c)){clear=false;break;}
    if(waterHullCache.size>80000)waterHullCache.clear();waterHullCache.set(k,clear);return clear;
  }
  function waterSample(x,z,raw,opts){
    let yaw=Number.isFinite(opts.boatYaw)?opts.boatYaw:null;
    let clear;
    if(yaw===null){
      yaw=[0,Math.PI/2,Math.PI,-Math.PI/2,Math.PI/4,-Math.PI/4,3*Math.PI/4,-3*Math.PI/4].find(a=>waterHullFits(x,z,a))??null;
      clear=yaw!==null;
    }else{
      clear=waterHullFits(x,z,yaw);
    }
    return{...raw,x,z,y:0,height:0,normal:{x:0,y:1,z:0},transport:'boat',kind:'sea',regionId:'northsea',pieceId:null,
      surfaceId:'ag-certified-northern-water',pathId:'ag-certified-northern-water',pixel:seaPixel(x,z),
      walkable:clear,blockedReason:clear?null:'oriented-boat-hull-clearance',hullYaw:clear?yaw:null,
      hullShape:'actual-rounded-hull',hullMaximumRadius:2.2,waterContinuity:NORTHERN_WATER_VERSION};
  }
  function isSailing(point){return Boolean(point&&Number.isFinite(point.x)&&Number.isFinite(point.z)&&pointWater(point.x,point.z));}
  function crossesWaterBand(start,delta){
    const a=seaPixel(start.x,start.z),b=seaPixel(start.x+delta.x,start.z+delta.z),r=NORTHERN_WATER_BOUNDS;
    const minX=Math.min(a.x,b.x),maxX=Math.max(a.x,b.x),minY=Math.min(a.y,b.y),maxY=Math.max(a.y,b.y);
    if(maxX>=r.left&&minX<=r.right&&maxY>=r.top&&minY<=r.bottom)return true;
    for(const poly of [...BLOCKED_WATER_POLYGONS,...EXTRA_NAVIGABLE_WATER_POLYGONS]){
      if(maxX>=poly.bounds.minX-80&&minX<=poly.bounds.maxX+80&&maxY>=poly.bounds.minY-80&&minY<=poly.bounds.maxY+80)return true;
    }
    return false;
  }
  function solveWaterMotion(start,delta,opts){
    const radius=opts.radius??.2,length=Math.hypot(delta.x,delta.z);
    const proposed=Number.isFinite(opts.boatYaw)?opts.boatYaw:length>1e-8?Math.atan2(delta.x,delta.z):opts.fromYaw;
    let yaw=Number.isFinite(opts.fromYaw)?opts.fromYaw:proposed,cur={x:start.x,z:start.z},blocked=false,reason=null,heldBoatYaw;
    const finish=(invalidStart=false,substeps=0)=>{
      const p=seaPixel(cur.x,cur.z);
      const regionId=p.y>1650&&p.x<2250?'fjord':'northsea';
      const clear=!blocked&&Number.isFinite(yaw)&&waterHullFits(cur.x,cur.z,yaw);
      return{x:cur.x,z:cur.z,y:0,height:0,normal:{x:0,y:1,z:0},transport:'boat',kind:'sea',regionId,pieceId:null,
        surfaceId:'ag-certified-northern-water',pathId:'ag-certified-northern-water',pixel:p,
        walkable:clear,blocked,blockedReason:reason,slid:false,substeps,proposedYaw:proposed,hullYaw:clear?yaw:null,
        hullShape:'actual-rounded-hull',hullMaximumRadius:2.2,waterContinuity:NORTHERN_WATER_VERSION,
        ...(invalidStart?{invalidStart:true}:{}),...(Number.isFinite(heldBoatYaw)?{heldBoatYaw}:{})};
    };
    if(!Number.isFinite(yaw)||!waterHullFits(cur.x,cur.z,yaw)){blocked=true;reason='oriented-boat-hull-clearance';return finish(true);}
    let motion={...delta};
    if(Number.isFinite(yaw)&&Number.isFinite(proposed)){
      const turn=Math.atan2(Math.sin(proposed-yaw),Math.cos(proposed-yaw)),count=Math.max(1,Math.ceil(Math.abs(turn)/(Math.PI/18)));
      let safe=true;for(let i=1;i<=count;i++)if(!waterHullFits(cur.x,cur.z,yaw+turn*i/count)){safe=false;break;}
      if(!safe){const reverse=-(delta.x*Math.sin(yaw)+delta.z*Math.cos(yaw));if(length>1e-8&&reverse/length>=.9){heldBoatYaw=yaw;motion={x:-Math.sin(yaw)*length,z:-Math.cos(yaw)*length};}else{blocked=true;reason='boat-turn-shore-clearance';return finish();}}
    }
    if(!Number.isFinite(heldBoatYaw))yaw=proposed;
    const count=Math.max(1,Math.ceil(Math.hypot(motion.x,motion.z)/.22));if(count>50000)throw RangeError('Motion exceeds finite atlas');
    const stepX=motion.x/count,stepZ=motion.z/count;
    let steps=0;for(let i=0;i<count;i++){
      const nx=cur.x+stepX,nz=cur.z+stepZ;steps++;
      if(!waterHullFits(nx,nz,yaw)){blocked=true;reason='boat-shore-clearance';break;}
      cur={x:nx,z:nz};
    }
    return finish(false,steps);
  }
  function atlasPoint(x, z) {
    const y = base.heightAt(x, z) ?? 0;
    return base.project({ x, y, z });
  }

  function isInBlockedPatch(ax, ay, padPx, radius) {
    for (const poly of BLOCKED_POLYGONS) {
      if (poly.fullFoot) {
        if (pointNearRect(ax, ay, poly.bounds, radius * 24) && footTouchesPolygon(ax, ay, radius, poly.points)) return poly;
        continue;
      }
      if (!pointNearRect(ax, ay, poly.bounds, padPx)) continue;
      if (pointInPolygon(ax, ay, poly.points)) return poly;
      if (padPx > 0) {
        if (
          pointInPolygon(ax + padPx, ay, poly.points) ||
          pointInPolygon(ax - padPx, ay, poly.points) ||
          pointInPolygon(ax, ay + padPx, poly.points) ||
          pointInPolygon(ax, ay - padPx, poly.points)
        ) {
          return poly;
        }
      }
    }
    return null;
  }

  function findExtraWalkable(ax, ay, padPx) {
    for (const poly of EXTRA_WALKABLE_POLYGONS) {
      if (!pointNearRect(ax, ay, poly.bounds, 0)) continue;
      if (!pointInPolygon(ax, ay, poly.points)) continue;
      if (poly.exclude) {
        let excluded = false;
        for (const ex of poly.exclude) {
          if (!pointNearRect(ax, ay, ex.bounds, padPx)) continue;
          if (
            pointInPolygon(ax, ay, ex.points) ||
            (padPx > 0 && (
              pointInPolygon(ax + padPx, ay, ex.points) ||
              pointInPolygon(ax - padPx, ay, ex.points) ||
              pointInPolygon(ax, ay + padPx, ex.points) ||
              pointInPolygon(ax, ay - padPx, ex.points)
            ))
          ) {
            excluded = true;
            break;
          }
        }
        if (excluded) continue;
      }
      return poly;
    }
    return null;
  }

  function sample(x, z, opts = {}) {
    const raw = base.sample(x, z, opts);
    if (raw.transport === 'boat') {
      const bp = raw.pixel || seaPixel(x, z);
      let fittedYaw = null;
      let checkedBlocked = false;
      for (const poly of BLOCKED_WATER_POLYGONS) {
        if (pointNearRect(bp.x, bp.y, poly.bounds, 76)) {
          checkedBlocked = true;
          const yaw = Number.isFinite(opts.boatYaw) ? opts.boatYaw : null;
          fittedYaw = yaw === null
            ? [0, Math.PI/2, Math.PI, -Math.PI/2, Math.PI/4, -Math.PI/4, 3*Math.PI/4, -3*Math.PI/4].find(a => waterHullFits(x, z, a)) ?? null
            : (waterHullFits(x, z, yaw) ? yaw : null);
          if (fittedYaw === null) {
            return { ...raw, walkable: false, blockedReason: poly.id, hullYaw: null };
          }
        }
      }
      if (raw.walkable) return checkedBlocked && Number.isFinite(fittedYaw) && raw.hullYaw !== fittedYaw ? { ...raw, hullYaw: fittedYaw } : raw;
    }
    if (!raw.walkable && pointWater(x,z)) return waterSample(x,z,raw,opts);
    if (raw.transport === 'boat') return raw;
    const radius = Number.isFinite(opts.radius) ? opts.radius : 0.2;
    const padPx = Math.max(0, radius * 14);
    const px = raw.pixel || atlasPoint(x, z);

    if (BRIDGE_FLOOR_IDS.has(raw.surfaceId) && !fitsVisibleBridge(px.x, px.y, radius)) {
      return { ...raw, walkable: false, blockedReason: 'wisdom-bridge-water' };
    }

    const blocked = isInBlockedPatch(px.x, px.y, padPx, Math.max(0, radius));
    if (blocked) {
      return {
        ...raw,
        walkable: false,
        blockedReason: blocked.id,
      };
    }

    let result = raw;
    if (!raw.walkable && !raw.lockedLandmark) {
      const extra = findExtraWalkable(px.x, px.y, padPx);
      if (extra) {
        if (extra.id === 'wisdom-waterfall-east-bridgehead' && !fitsVisibleBridge(px.x, px.y, radius)) {
          return { ...raw, walkable: false, blockedReason: 'wisdom-bridge-water' };
        }
        const h = Number.isFinite(extra.fixedHeight)
          ? extra.fixedHeight
          : (Number.isFinite(raw.height) ? raw.height : (base.heightAt(x, z) ?? 0));
        result = {
          ...raw,
          walkable: true,
          transport: 'walk',
          height: h,
          y: h,
          blockedReason: null,
          surfaceId: extra.id,
          regionId: raw.regionId || extra.regionId,
        };
      }
    }

    // Enforce the pixel-accurate Whitelist Walkable Mask on all land surfaces.
    // The 12-16px safety margin from foliage, roofs, flowers, and seawalls is baked into the mask.
    if (result.walkable && result.transport !== 'boat' && !isWalkableMaskPixel(px.x, px.y)) {
      return {
        ...result,
        walkable: false,
        blockedReason: 'ag-whitelist-offroad',
      };
    }
    return result;
  }

  const FREE_HULL_YAWS = [0, Math.PI/2, Math.PI, -Math.PI/2, Math.PI/4, -Math.PI/4, 3*Math.PI/4, -3*Math.PI/4];
  function isWalkable(x, z, radius = 0.2, opts = {}) {
    if (!Number.isFinite(x) || !Number.isFinite(z)) return false;
    if (!opts.allowDockOverlap) {
      const px = x * WATER_PPU, py = z * WATER_PPU * WATER_SIN;
      if (py <= 2960 && !(py > 2240 && px > 2220) && pointWater(x, z)) {
        return Number.isFinite(opts.boatYaw)
          ? waterHullFits(x, z, opts.boatYaw)
          : FREE_HULL_YAWS.some(a => waterHullFits(x, z, a));
      }
    }
    return sample(x, z, { ...opts, radius }).walkable;
  }

  function solveMotion(start, delta, opts = {}) {
    if (isSailing(start) && !opts.allowDockOverlap) {
      return solveWaterMotion(start, delta, opts);
    }
    const radius = Number.isFinite(opts.radius) ? opts.radius : 0.2;
    const startSample = sample(start.x, start.z, { ...opts, radius });
    if (!startSample.walkable) {
      return { ...startSample, x: start.x, z: start.z, blocked: true, slid: false, substeps: 0, invalidStart: true };
    }

    const totalLen = Math.hypot(delta.x, delta.z);
    if (totalLen < 1e-8) {
      return { ...startSample, blocked: false, slid: false, substeps: 0 };
    }

    // Substepped motion enforcing the full-world Whitelist Walkable Mask with smooth tangential sliding
    const steps = Math.max(1, Math.ceil(totalLen / 0.14));
    const dx = delta.x / steps;
    const dz = delta.z / steps;
    let cur = { x: start.x, z: start.z };
    let blocked = false;
    let slid = false;
    let reason = null;

    for (let i = 0; i < steps; i++) {
      const next = sample(cur.x + dx, cur.z + dz, { ...opts, radius });
      if (next.walkable && next.transport !== 'boat') {
        cur = { x: cur.x + dx, z: cur.z + dz };
        continue;
      }
      blocked = true;
      reason = next.blockedReason;
      // Try sliding along X or Z or small angular deflection
      let moved = false;
      const slideAttempts = [
        [dx, 0],
        [0, dz],
        [dx * 0.7 - dz * 0.5, dz * 0.7 + dx * 0.5],
        [dx * 0.7 + dz * 0.5, dz * 0.7 - dx * 0.5],
      ];
      for (const [sx, sz] of slideAttempts) {
        if (Math.hypot(sx, sz) < 1e-7) continue;
        const alt = sample(cur.x + sx, cur.z + sz, { ...opts, radius });
        if (alt.walkable && alt.transport !== 'boat') {
          cur = { x: cur.x + sx, z: cur.z + sz };
          slid = true;
          moved = true;
          break;
        }
      }
      if (!moved) break;
    }

    const fin = sample(cur.x, cur.z, { ...opts, radius });
    return {
      ...fin,
      x: cur.x,
      z: cur.z,
      blocked,
      slid,
      substeps: steps,
      blockedReason: blocked ? reason : null,
    };
  }

  function nearestWalkable(point, opts = {}) {
    const check = sample(point.x, point.z, opts);
    if (check.walkable) return { ...point, y: check.height ?? point.y ?? 0, ...check };
    const wantBoat = opts.wantBoat ?? (check.transport === 'boat');
    const baseNear = base.nearestWalkable(point, opts);
    if (baseNear) {
      const bnSample = sample(baseNear.x, baseNear.z, opts);
      if (bnSample.walkable && (wantBoat ? bnSample.transport === 'boat' : bnSample.transport !== 'boat')) {
        return baseNear;
      }
    }
    // Spiral search around point if baseNear landed in a blocked roof/foliage/veranda/reef/island margin
    const maxR = opts.maxRadius ?? 5.0;
    const probeOpts = wantBoat && Number.isFinite(opts.boatYaw) ? [opts, { ...opts, boatYaw: undefined }] : [opts];
    for (const pOpts of probeOpts) {
      for (let r = 0.25; r <= maxR; r += 0.25) {
        for (let a = 0; a < 16; a++) {
          const ang = (a / 16) * Math.PI * 2;
          const tx = point.x + Math.cos(ang) * r;
          const tz = point.z + Math.sin(ang) * r;
          const s = sample(tx, tz, pOpts);
          if (s.walkable && (wantBoat ? s.transport === 'boat' : s.transport !== 'boat')) {
            return { x: tx, z: tz, y: s.height ?? 0, ...s };
          }
        }
      }
    }
    return baseNear;
  }

  function bridgePoint(point) {
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.z)) return point;
    // Only points near WISDOM_BRIDGE_SUPPORT (atlas x:9635..10660, y:2445..2620) can ever hit wisdom-bridge-water.
    const approxX = point.x * 24;
    const approxY = point.z * 24 * Math.SQRT1_2;
    if (approxX < 9500 || approxX > 10800 || approxY < 2250 || approxY > 2800) return point;
    const current = sample(point.x, point.z, { radius: .2 });
    if (current.blockedReason !== 'wisdom-bridge-water') return point;
    const pixel = current.pixel || atlasPoint(point.x, point.z);
    const center = base.pixelToWorld({ x: pixel.x, y: 2538 }, .95);
    return sample(center.x, center.z, { radius: .2 }).walkable ? { ...point, ...center } : nearestWalkable(point, { radius: .2 });
  }

  const SNAPPABLE_BLOCK_REASONS = new Set([
    'ag-whitelist-offroad',
    'fjord-west-seawall-parapet',
    'fjord-port-south-pine',
    'effort-bridge-east-railing',
  ]);
  function sanitizeLandRoutePoint(point) {
    const bp = bridgePoint(point);
    if (!bp || !Number.isFinite(bp.x) || !Number.isFinite(bp.z)) return bp;
    const cur = sample(bp.x, bp.z, { radius: 0.2, ignoreLocks: true });
    if (cur.walkable || cur.transport === 'boat' || cur.lockedLandmark) return bp;
    if (SNAPPABLE_BLOCK_REASONS.has(cur.blockedReason)) {
      const snapped = nearestWalkable(bp, { radius: 0.2, ignoreLocks: true, maxRadius: 3.5 });
      if (snapped && sample(snapped.x, snapped.z, { radius: 0.2, ignoreLocks: true }).walkable) {
        return { ...bp, x: snapped.x, z: snapped.z, y: snapped.height ?? bp.y ?? 0 };
      }
    }
    return bp;
  }

  const pathStationStepsApproach = base.pixelToWorld({ x: 10815, y: 3072 });
  const pathStationStepsPoint = base.pixelToWorld(PATH_STATION_STEPS_PIXEL);
  const fjordWestCurvePoints = [
    [355, 2172], [450, 2124], [550, 2104], [590, 2104], [625, 2098], [685, 2095],
  ].map(([x, y]) => base.pixelToWorld({ x, y }));
  const fjordPeninsulaJoin0 = fjordWestCurvePoints[0];
  const fjordPeninsulaJoin1 = base.pixelToWorld({ x: 307, y: 2176 });

  const dockSafeWaterByIsland = new Map(
    (base.boardingAreas || [])
      .filter(d => d?.id?.startsWith('northsea-') && d.safeWater)
      .map(d => [d.id.replace('northsea-', ''), d.safeWater]),
  );
  const RETIRED_WET_DOCK_ROUTES = new Set([
    'northsea:faith-wet-dock-approach',
    'northsea:mindfulness-wet-dock-approach',
    'northsea:energy-wet-dock-approach',
    'northsea:concentration-wet-dock-approach',
    'northsea:wisdom-wet-dock-approach',
    'northsea:snow-wet-dock-approach',
  ]);
  const wisdomBridgeWestEntry = base.pixelToWorld({ x: 9718, y: 2538 }, 0.95);

  // Re-register obsolete water-side/off-road guide points, shorten wisdom:station-veranda
  // to the front stone steps, align North Sea island sea approaches to post-margin safeWater,
  // route fjord:fjord-safe-bay-lane clear of the lighthouse reef shoal, and guide
  // fjord:far-peninsula-road along the widened yellow dirt curve.
  const routes = base.routes.filter(route => !RETIRED_WET_DOCK_ROUTES.has(route.id)).map(route => {
    if (route.id === 'wisdom:station-veranda' && route.points?.length >= 2) {
      return { ...route, points: [route.points[0], pathStationStepsApproach, pathStationStepsPoint] };
    }
    if (route.id === 'wisdom:clear-west-climb' && route.points?.length >= 15) {
      const pts = route.points.map(sanitizeLandRoutePoint);
      const patched = pts.map(p => {
        const ax = p.x * 24;
        return ax >= 9695 && ax <= 9740 ? wisdomBridgeWestEntry : p;
      });
      return { ...route, points: patched };
    }
    if (route.id === 'fjord:far-peninsula-road') {
      return { ...route, points: [...fjordWestCurvePoints.slice(0, -1), sanitizeLandRoutePoint(route.points[route.points.length - 1])] };
    }
    if (route.id === 'fjord-peninsula' && route.points?.length >= 3) {
      const rest = route.points.slice(2).map(sanitizeLandRoutePoint);
      return { ...route, points: [fjordPeninsulaJoin0, fjordPeninsulaJoin1, ...rest] };
    }
    if (route.id === 'fjord:fjord-safe-bay-lane' && route.points?.length >= 3) {
      const points = route.points.map(pt => {
        const px = seaPixel(pt.x, pt.z);
        if (px.x >= 1280 && px.x <= 1350 && px.y >= 2340 && px.y <= 2500) {
          return base.pixelToWorld({ x: 1364, y: px.y }, 0);
        }
        return pt;
      });
      return { ...route, points };
    }
    if (route.kind === 'sea') {
      const m = route.id?.match(/^northsea:(faith|mindfulness|energy|concentration|wisdom|snow)-sea-approach$/);
      if (m && dockSafeWaterByIsland.has(m[1]) && route.points?.length >= 2) {
        const sw = dockSafeWaterByIsland.get(m[1]);
        return { ...route, points: [...route.points.slice(0, -1), { x: sw.x, y: 0, z: sw.z }] };
      }
      return route;
    }
    const points = route.points.map(sanitizeLandRoutePoint);
    return points.some((point, index) => point !== route.points[index]) ? { ...route, points } : route;
  });
  function landmarkAccess(id) {
    const access = base.landmarkAccess(id);
    if (!access) return access;
    if (id === 'path_station') {
      return {
        ...access,
        point: pathStationStepsPoint,
        anchor: pathStationStepsPoint,
        interaction: pathStationStepsPoint,
      };
    }
    if (!['aggregates_lake', 'senses_lake'].includes(id)) return access;
    const fixed = { ...access };
    for (const key of ['point', 'anchor', 'interaction', 'approach']) if (access[key]) fixed[key] = bridgePoint(access[key]);
    return fixed;
  }
  const recover = method => (saved, opts = {}) => {
    if (!saved || !Number.isFinite(saved.x) || !Number.isFinite(saved.z)) return base[method]?.(saved, opts) ?? null;
    const cur = sample(saved.x, saved.z, opts);
    const reason = cur.blockedReason;
    if (reason === 'wisdom-bridge-water') return bridgePoint(saved);
    if (!cur.walkable && !cur.lockedLandmark && (base.sample(saved.x, saved.z, opts).walkable || isExtraNavigableWaterPixel(saved.x * WATER_PPU, saved.z * WATER_PPU * WATER_SIN))) {
      const wantBoat = cur.transport === 'boat' || base.isSailing(saved) || Boolean(isExtraNavigableWaterPixel(saved.x * WATER_PPU, saved.z * WATER_PPU * WATER_SIN));
      const nearby = nearestWalkable(saved, { ...opts, wantBoat, radius: .2, maxRadius: opts.maxRadius ?? 8 });
      const legal = nearby && sample(nearby.x, nearby.z, { ...opts, radius: .2, ...(wantBoat ? { boatYaw: undefined } : {}) });
      if (legal?.walkable && (wantBoat ? legal.transport === 'boat' : legal.transport !== 'boat')) {
        return {
          ...saved,
          ...nearby,
          ...(wantBoat && Number.isFinite(legal.hullYaw) ? { yaw: legal.hullYaw } : {}),
          recoveredFrom: reason || (wantBoat ? 'ag-blocked-water-margin' : 'ag-whitelist-offroad'),
        };
      }
    }
    return base[method]?.(saved, opts) ?? null;
  };

  // Eightfold Path Peninsula Dharma Chariot speed (matches CONTINUOUS_SEA_SPEED = 16.8, 2x walk speed)
  const CHARIOT_SPEED = 16.8;
  const chariotCache = new Map();

  function isChariot(point) {
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.z)) return false;
    const k = spatialKey(point.x, point.z, 2);
    if (chariotCache.has(k)) return chariotCache.get(k);
    if (isSailing(point)) {
      if (chariotCache.size > 24000) chariotCache.clear();
      chariotCache.set(k, false);
      return false;
    }
    const px = atlasPoint(point.x, point.z);
    // Triggers on the entire Eightfold Path Peninsula plus all 3 peninsula approaches:
    // 1. Entire peninsula & lower approaches (y >= 3550)
    // 2. East approach south of 道諦八正道驛站 (x >= 10300, y >= 3220)
    // 3. Center approach south of 十善業道 bridge (x in [5600, 6250], y >= 3320)
    // 4. West causeway departing 三十七道品海陸港 (x <= 355, y >= 2180)
    const active =
      px.y >= 3550 ||
      (px.x >= 10300 && px.y >= 3220) ||
      (px.x >= 5600 && px.x <= 6250 && px.y >= 3320) ||
      (px.x <= 355 && px.y >= 2180);
    if (chariotCache.size > 24000) chariotCache.clear();
    chariotCache.set(k, active);
    return active;
  }

  // Pure deterministic spatial memoization for speedAt & heightAt (cuts multi-region pathfinding overhead).
  // Keep A* graph speedAt canonical so fjord->wisdom routing stays on mainland/fjord instead of detouring via peninsula.
  const heightCache = new Map();
  function spatialKey(x, z, scale = 4) {
    return `${Math.round(x * scale)},${Math.round(z * scale)}`;
  }
  function speedAt(point) {
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.z)) return 8.4;
    return isSailing(point) ? 16.8 : 8.4;
  }
  function moveSpeedAt(point) {
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.z)) return speedAt(point);
    return isChariot(point) ? CHARIOT_SPEED : speedAt(point);
  }
  function heightAt(x, z) {
    if (Number.isFinite(x)&&Number.isFinite(z)) {const p=seaPixel(x,z),b=NORTHERN_WATER_BOUNDS;if(((p.x>=b.left&&p.x<=b.right&&p.y>=b.top&&p.y<=b.bottom)||isExtraNavigableWaterPixel(p.x,p.y))&&pointWater(x,z))return 0;}
    if (!Number.isFinite(x) || !Number.isFinite(z)) return base.heightAt(x, z);
    const k = spatialKey(x, z, 4);
    if (heightCache.has(k)) return heightCache.get(k);
    const v = base.heightAt(x, z);
    if (heightCache.size > 24000) heightCache.clear();
    heightCache.set(k, v);
    return v;
  }

  // Add sea connectivity beneath the obsolete chart bottom. Every graph
  // edge is still validated by navigation's same complete hull motor.
  const oldSea=base.routes.find(r=>r.id==='northsea:south-sea-lane');
  const lane=[];
  if(oldSea){
    for(let x=1750;x<11600;x+=260){
      const yCap=x<2350?1600:NORTHERN_WATER_BOUNDS.bottom;
      let bottom=NORTHERN_WATER_BOUNDS.top;
      for(let y=NORTHERN_WATER_BOUNDS.top;y<=yCap;y+=16){if(!pointWater(x/WATER_PPU,y/(WATER_PPU*WATER_SIN)))break;bottom=y;}
      const p={x:x/WATER_PPU,y:0,z:(bottom-70)/(WATER_PPU*WATER_SIN)};
      if(waterHullFits(p.x,p.z,0)&&waterHullFits(p.x,p.z,Math.PI/2))lane.push(p);
    }
    if(lane.length>1)routes.push({id:'ag-certified-northern-water-lane',kind:'sea',regionId:'northsea',points:lane});
    for(let i=0;i<lane.length;i++){
      const p=lane[i];let best=null;
      for(let j=1;j<oldSea.points.length;j++){const a=oldSea.points[j-1],b=oldSea.points[j],dx=b.x-a.x,dz=b.z-a.z,q=(p.x-a.x)*dx+(p.z-a.z)*dz,den=dx*dx+dz*dz,t=den?Math.max(0,Math.min(1,q/den)):0,projection={x:a.x+dx*t,y:0,z:a.z+dz*t},distance=Math.hypot(p.x-projection.x,p.z-projection.z);if(!best||distance<best.distance)best={a,projection,distance};}
      if(best)routes.push({id:'ag-certified-northern-water-join-'+i,kind:'sea',regionId:'northsea',points:[best.a,best.projection,p]});
    }
  }
  // Connect Eightfold Path Peninsula east/west road gaps and Fjord harbor open-water basin
  // directly into existing safe-water sea approaches. Every edge still passes navigation's
  // full physical land/hull motor.
  const toGround = (x, y) => base.pixelToWorld({ x, y });
  const toWater = (x, y) => base.pixelToWorld({ x, y }, 0);
  routes.push(
    {
      id: 'ag-peninsula-west-head-to-mindfulness',
      kind: 'painted-road',
      regionId: 'peninsula',
      transit: true,
      points: [[2450, 4506], [2500, 4508], [2550, 4510], [3000, 4513], [3450, 4520]].map(([x, y]) => toGround(x, y)),
    },
    {
      id: 'ag-peninsula-wisdom-wood-to-approach',
      kind: 'painted-road',
      regionId: 'peninsula',
      transit: true,
      points: [[10813, 4525], [10810, 4496]].map(([x, y]) => toGround(x, y)),
    },
    {
      id: 'ag-fjord-west-basin-lane',
      kind: 'sea',
      regionId: 'fjord',
      transit: true,
      points: [[420, 2480], [500, 2360], [660, 2305], [879, 2272]].map(([x, y]) => toWater(x, y)),
    },
    {
      id: 'ag-fjord-west-basin-south-1',
      kind: 'sea',
      regionId: 'fjord',
      transit: true,
      points: [[450, 2600], [420, 2480]].map(([x, y]) => toWater(x, y)),
    },
    {
      id: 'ag-fjord-ferry-harbor-join',
      kind: 'sea',
      regionId: 'fjord',
      transit: true,
      points: [[1364, 2363], [1383, 2219]].map(([x, y]) => toWater(x, y)),
    },
    {
      id: 'ag-fjord-mid-basin-join',
      kind: 'sea',
      regionId: 'fjord',
      transit: true,
      points: [[1300, 2250], [1383, 2219]].map(([x, y]) => toWater(x, y)),
    },
  );
  // The live dock guard accepts a bounded water fan, not only safeWater.
  // Expose physically checked graph-only poses inside that SAME fan, keeping
  // public dock links and the authoritative transition function untouched.
  const navigationBoatApproaches=[],approachKeys=new Set();
  for(const link of base.transportLinks||[]){
    if(link.regionId!=='fjord'||link.modeFrom!=='boat'||link.modeTo!=='walk')continue;
    const dx=link.to.x-link.from.x,dz=link.to.z-link.from.z,length=Math.hypot(dx,dz);if(length<2)continue;
    for(const fraction of[.35,.6,.85])for(const side of[-2.4,0,2.4]){
      const point={x:link.from.x+dx*fraction-dz/length*side,y:0,z:link.from.z+dz*fraction+dx/length*side};
      const pose=sample(point.x,point.z,{radius:.2});if(!pose.walkable||pose.transport!=='boat')continue;
      const transition=base.transportTransition(point,link.to,{mode:'boat'});if(!transition)continue;
      const from={...point,mode:'boat',yaw:pose.hullYaw??0},candidate={...transition,from,navigationApproach:true};
      if(!base.validTransportLink(candidate))continue;
      const k=transition.id+':'+seaKey(point.x,point.z);if(approachKeys.has(k))continue;approachKeys.add(k);
      navigationBoatApproaches.push({point:from,transition:candidate});
    }
  }
  function locate(point){if(isSailing(point)){const q=sample(point.x,point.z,{radius:0});if(q.waterContinuity)return{regionId:'northsea',localPosition:null,pieceId:null,connectionId:null,transport:'boat'};}return base.locate(point);}
  function pixelToWorld(pixel,h){const water={x:pixel.x/WATER_PPU,y:0,z:pixel.y/(WATER_PPU*WATER_SIN)};return h===undefined&&pointWater(water.x,water.z)?water:base.pixelToWorld(pixel,h);}
  return Object.assign(Object.create(base), {
    routes,
    paths: routes,
    landmarkAccess,
    recoverPaintedPosition: recover('recoverPaintedPosition'),
    recoverRetiredBridgePosition: recover('recoverRetiredBridgePosition'),
    sample,
    isWalkable,
    solveMotion,
    nearestWalkable,
    isChariot,
    speedAt,
    moveSpeedAt,
    heightAt,
    isSailing,locate,pixelToWorld,unprojectGround:pixelToWorld,navigationBoatApproaches,navigationSeaRefinement:true,
    inspect:()=>({...base.inspect(),agWalkableMask:{version:WALKABLE_MASK_VERSION},agWaterContinuity:{version:NORTHERN_WATER_VERSION,bounds:NORTHERN_WATER_BOUNDS,hullProbes:WATER_HULL_PROBES.length,lanePoints:lane.length,pointCache:waterPointCache.size,hullCache:waterHullCache.size}}),
  });
}

