// Tight foreground outlines checked on bamboo-region-straight.png, not floors.
// Authoring coordinates below are native1672×941 pixels. The exported masks
// use the same logical scale/projection and true physical heights as terrain.
import {BAMBOO_SCENE} from './geography.js?v=region-continuity-1';

export const BAMBOO_OCCLUSION_SPACE = Object.freeze({
  width: BAMBOO_SCENE.width, height: BAMBOO_SCENE.height,
  sourceScale: BAMBOO_SCENE.sourceScale,
  ...BAMBOO_SCENE.projection,
});

const scale = BAMBOO_SCENE.sourceScale;
const point = ([x,y]) => Object.freeze([x*scale,y*scale]);
const contour = polygon => Object.freeze(polygon.map(point));
const mask = ({polygon, holes = [], foot, height, ...record}) => Object.freeze({
  ...record, enabled: true, polygon: contour(polygon),
  holes: Object.freeze(holes.map(contour)),
  sourceFoot: Object.freeze({...foot}),
  foot: Object.freeze({x: foot.x*scale, y: foot.y*scale}),
  baseY: foot.y*scale, height,
});

export const BAMBOO_OCCLUDERS = Object.freeze([
  // Three small rail/post silhouettes follow the bridge's actual elevation.
  // Their concave L outlines leave all air beneath the handrail transparent;
  // none contains the bridge deck, supporting wall or a road rectangle.
  mask({
    id: 'wood-bridge-near-rail-west', kind: 'bridge-rail',
    foot: {x: 613, y: 428}, height: .66, heightKey: 'woodland-footbridge-west',
    polygon: [
      [562,405],[607,391],[608,385],[617,385],[619,390],[617,397],
      [615,427],[616,432],[613,436],[607,435],[606,429],[609,399],
      [563,413],
    ],
  }),
  mask({
    id: 'wood-bridge-near-rail-middle', kind: 'bridge-rail',
    foot: {x: 667, y: 439}, height: .67, heightKey: 'woodland-footbridge-middle',
    polygon: [
      [614,392],[661,400],[661,393],[669,393],[672,396],[670,405],
      [669,433],[671,438],[668,443],[661,441],[661,430],[662,408],
      [614,400],
    ],
  }),
  mask({
    id: 'wood-bridge-near-rail-east', kind: 'bridge-rail',
    foot: {x: 714, y: 455}, height: .59, heightKey: 'woodland-footbridge-east',
    polygon: [
      [669,402],[711,418],[711,410],[720,412],[721,416],[719,423],
      [718,451],[721,455],[718,461],[711,459],[709,449],[711,426],
      [668,409],
    ],
  }),
  // The lower stone crossing is a separate bridge from the woodland bridge
  // above. Its near parapet and piers used to have no foreground records.
  // Split the real masonry into local depth sections: the deck and the open
  // arch over the water never belong to these silhouettes.
  mask({
    id: 'stream-stone-bridge-near-west-pier', kind: 'bridge-pier',
    foot: {x: 704, y: 640}, height: .10, heightKey: 'stream-stone-bridge-west',
    polygon: [
      [697,592],[706,590],[715,593],[716,599],[713,605],[713,612],
      [716,616],[716,629],[709,640],[696,644],[690,638],[692,625],
      [695,613],[695,605],[694,601],[695,597],
    ],
  }),
  mask({
    id: 'stream-stone-bridge-near-west-arch', kind: 'bridge-arch',
    foot: {x: 754, y: 620}, height: .21, heightKey: 'stream-stone-bridge-west-rise',
    polygon: [
      [713,615],[727,610],[742,605],[755,602],[763,602],[763,645],
      [758,651],[752,661],[748,672],[744,686],[734,690],[726,694],
      [716,699],[711,694],[714,678],[718,659],[721,645],[719,635],
      [713,632],
    ],
  }),
  mask({
    id: 'stream-stone-bridge-near-middle-arch', kind: 'bridge-arch',
    foot: {x: 801, y: 610}, height: .30, heightKey: 'stream-stone-bridge-crown',
    polygon: [
      [760,602],[774,601],[787,601],[800,602],[814,606],[828,610],
      [842,616],[842,641],[831,637],[817,636],[803,638],[788,640],
      [775,648],[764,656],[760,663],
    ],
  }),
  mask({
    id: 'stream-stone-bridge-near-east-arch', kind: 'bridge-arch',
    foot: {x: 884, y: 632}, height: .18, heightKey: 'stream-stone-bridge-east-rise',
    polygon: [
      [839,614],[851,618],[867,624],[879,631],[887,635],[901,638],
      [886,649],[886,666],[887,684],[891,699],[881,691],[877,677],
      [870,663],[862,654],[851,647],[839,641],
    ],
  }),
  mask({
    id: 'stream-stone-bridge-near-east-pier', kind: 'bridge-pier',
    foot: {x: 884, y: 632}, height: .18, heightKey: 'stream-stone-bridge-east-rise',
    polygon: [
      [877,621],[887,619],[897,621],[903,624],[902,633],[899,638],
      [899,645],[897,650],[900,655],[900,668],[904,680],[901,687],
      [901,701],[895,707],[882,708],[872,706],[871,697],[870,688],
      [870,675],[872,665],[873,655],[873,647],[871,640],[873,636],
      [872,628],[873,624],
    ],
  }),
  // Only the near timber posts of the approach boardwalk. The ropes, stream,
  // horizontal deck and gaps between the posts remain in the base painting.
  // Depth feet use the deck level, not the lower ends standing in the water.
  mask({
    id: 'stream-boardwalk-near-post-west', kind: 'boardwalk-post',
    foot: {x: 451, y: 600}, height: .10, heightKey: 'dock-public-boardwalk',
    polygon: [
      [446,569],[452,567],[460,569],[461,574],[459,580],[460,607],
      [463,610],[462,627],[455,638],[447,638],[443,634],[443,623],
      [445,610],[445,580],[444,576],
    ],
  }),
  mask({
    id: 'stream-boardwalk-near-post-east', kind: 'boardwalk-post',
    foot: {x: 551, y: 622}, height: .10, heightKey: 'dock-public-boardwalk',
    polygon: [
      [545,578],[551,576],[558,579],[560,585],[559,591],[560,616],
      [563,622],[560,648],[553,652],[545,651],[541,647],[541,625],
      [543,616],[543,592],[542,587],
    ],
  }),
  // Only timber posts and their own stone shoes; roof, cloth, crates, water
  // and the complete open-platform floor stay in the untouched base image.
  mask({
    id: 'boathouse-front-post-west', kind: 'dock-post',
    foot: {x: 177, y: 634}, height: .10, heightKey: 'boathouse-open-platform',
    polygon: [
      [168,529],[179,527],[181,537],[180,617],[184,622],[183,631],
      [178,636],[168,635],[165,630],[166,622],[168,617],
    ],
  }),
  mask({
    id: 'boathouse-front-post-east', kind: 'dock-post',
    foot: {x: 279, y: 588}, height: .10, heightKey: 'boathouse-open-platform',
    polygon: [
      [275,509],[285,506],[287,516],[286,567],[287,575],[291,580],
      [288,586],[280,589],[272,585],[272,579],[275,574],
    ],
  }),
  // An OPEN U-shaped natural arch. Its interior and threshold are outside
  // this polygon, so entering the cave never repaints a black rectangle over
  // the traveller. The reader floor at H2.10 remains visible through the gap.
  mask({
    id: 'cave-natural-portal-rim', kind: 'cave-rim',
    foot: {x: 335, y: 218}, height: 2.00, heightKey: 'cave-public-foyer',
    polygon: [
      [184,205],[188,169],[203,126],[222,89],[250,64],[282,47],
      [321,40],[358,42],[395,51],[430,69],[457,96],[477,132],
      [489,171],[493,198],[457,200],[444,186],[439,152],[426,121],
      [405,99],[379,83],[350,74],[332,73],[299,82],[273,99],
      [249,127],[239,158],[237,196],
    ],
  }),
  // This single narrow foreground cane crosses the new west path. Do not
  // reinstate the old broad bamboo/leaf patch over the newly painted exit.
  mask({
    id: 'west-exit-front-bamboo-cane', kind: 'bamboo-cane',
    foot: {x: 50, y: 365}, height: .85, heightKey: 'future-forest-path',
    polygon: [
      [174,0],[169,27],[155,59],[153,67],[156,69],[149,72],
      [139,104],[134,122],[135,126],[136,127],[128,131],[118,164],
      [116,174],[119,177],[115,181],[101,218],[102,225],[105,228],
      [101,232],[86,270],[83,279],[85,283],[81,287],[70,319],
      [68,326],[70,329],[65,332],[59,366],[40,364],[48,326],
      [45,324],[47,320],[50,320],[61,284],[59,281],[60,277],
      [64,275],[73,233],[71,229],[73,224],[77,223],[90,181],
      [87,177],[88,173],[93,170],[105,130],[101,127],[104,122],
      [108,121],[123,70],[120,67],[122,62],[127,59],[145,0],
    ],
  }),
]);

const pathContour = polygon => `M${polygon.map(p => p.join(' ')).join('L')}Z`;
export function occluderClipPath(occluder) {
  if (!occluder?.polygon?.length) throw new TypeError('An occluder polygon is required.');
  if (!occluder.holes?.length) {
    return `polygon(${occluder.polygon.map(([x,y]) => `${x}px ${y}px`).join(',')})`;
  }
  return `path(evenodd, "${[occluder.polygon,...occluder.holes].map(pathContour).join('')}")`;
}
export const occlusionClipPath = occluderClipPath;

// Inverse-projection depth, not an image-Y guess. Physical height remains in
// world units; scaling the artwork must never scale a bridge or stair height.
export function occlusionDepth(foot, height = foot?.height ?? 0, projection = BAMBOO_OCCLUSION_SPACE) {
  if (!foot || !Number.isFinite(foot.y) || !Number.isFinite(height)) {
    throw new TypeError('Occlusion requires a finite projected foot and floor height.');
  }
  return foot.y + projection.pixelsPerWorldUnit * height / Math.cos(projection.pitch);
}
export function isOccluderInFront(occluder, actorFoot, {
  actorHeight = actorFoot?.height ?? 0, occluderHeight = occluder?.height ?? 0,
  projection = BAMBOO_OCCLUSION_SPACE, epsilon = .5,
} = {}) {
  return occlusionDepth(actorFoot, actorHeight, projection)
    < occlusionDepth(occluder.foot, occluderHeight, projection)-epsilon;
}
