// One native-pixel transform owns the painting, collision and foreground.
// Shrink each complete display in place, including its pedestal and posts.
export const MIRROR_LINEAR_SCALE = .5;
const group = (id, x, y, columnIds, targetY = y) => Object.freeze({
  id, scale: MIRROR_LINEAR_SCALE,
  sourceAnchor: Object.freeze({x, y}),
  targetAnchor: Object.freeze({x, y:targetY}),
  columnIds: Object.freeze(columnIds),
});
export const MIRROR_LAYOUT = Object.freeze([
  group('north-west', 279, 397, ['mirror-nw-column-west', 'mirror-nw-column-east']),
  group('north-east', 475, 394, ['mirror-ne-column-east']),
  group('south-west', 246, 681, ['mirror-sw-column-west', 'mirror-sw-column-east']),
  // The eastern lower display is set back from the diagonal road. Its exact
  // half-size silhouette otherwise still overhangs the original paving.
  group('south-east', 476, 680, ['mirror-se-column-east'], 725),
]);
const abbreviations = {'nw':'north-west', 'ne':'north-east', 'sw':'south-west', 'se':'south-east'};
export function mirrorGroupById(id) {
  if (id && typeof id === 'object' && MIRROR_LAYOUT.includes(id)) return id;
  const value = String(id ?? '').replace(/^mirror-/, '');
  const abbreviation = value.match(/^(nw|ne|sw|se)(?:-|$)/)?.[1];
  const canonical = abbreviation ? abbreviations[abbreviation] : value;
  return MIRROR_LAYOUT.find(g => canonical === g.id || canonical.startsWith(g.id + '-')) ?? null;
}
export function transformMirrorNativePoint(groupId, point) {
  const g = mirrorGroupById(groupId);
  if (!g) throw new TypeError('Unknown Sand Sea mirror group: ' + groupId);
  const array = Array.isArray(point), x = array ? point[0] : point?.x, y = array ? point[1] : point?.y;
  if (!Number.isFinite(x) || !Number.isFinite(y)) throw new TypeError('A finite native mirror point is required.');
  const result = {x:g.targetAnchor.x + (x - g.sourceAnchor.x) * g.scale,
    y:g.targetAnchor.y + (y - g.sourceAnchor.y) * g.scale};
  return array ? [result.x, result.y] : result;
}

// Complete native silhouettes are shared by the BASE cutouts and foreground.
// The former occlusion-only contours intentionally cut through some scrolls
// and pedestal sides; those coarse masks cannot serve as standalone cutouts.
export const MIRROR_SOURCE_SILHOUETTES = Object.freeze({
  'north-west': [[277,198],[281,200],[284,206],[285,216],[296,209],[305,210],[315,216],[326,230],[334,235],[342,234],[349,238],[350,245],[347,248],[343,247],[343,256],[348,262],[353,260],[358,261],[362,265],[361,270],[355,272],[350,272],[352,280],[356,290],[362,294],[364,299],[361,304],[355,308],[354,316],[359,315],[361,320],[359,327],[353,332],[348,335],[354,336],[354,342],[350,348],[343,353],[341,358],[337,363],[341,367],[341,372],[334,375],[335,378],[337,390],[335,394],[222,398],[215,396],[211,390],[209,376],[211,370],[212,365],[219,361],[228,360],[222,352],[217,349],[216,344],[219,341],[214,338],[212,333],[211,328],[209,324],[208,317],[208,310],[204,306],[203,300],[206,294],[213,291],[212,280],[217,270],[218,264],[212,267],[207,267],[204,264],[205,260],[210,259],[215,261],[220,261],[225,252],[227,246],[222,248],[216,246],[215,242],[216,238],[220,237],[223,238],[227,242],[230,240],[237,233],[243,225],[249,222],[252,218],[255,216],[255,212],[260,210],[265,213],[269,208],[271,201]],
  'north-east': [[472,211],[478,211],[484,214],[478,217],[478,222],[490,223],[500,218],[507,216],[514,218],[516,221],[513,226],[509,226],[507,223],[504,225],[511,231],[524,238],[535,247],[537,241],[542,240],[547,243],[549,249],[546,253],[542,251],[541,256],[548,271],[552,287],[554,304],[553,326],[548,345],[541,361],[535,369],[533,374],[537,377],[540,385],[536,390],[408,393],[400,389],[397,383],[399,376],[402,369],[407,365],[402,357],[396,343],[392,326],[390,306],[391,290],[394,277],[400,260],[407,252],[404,249],[404,243],[408,240],[413,239],[417,242],[419,246],[431,236],[444,230],[446,226],[442,227],[438,224],[439,218],[444,215],[450,217],[453,221],[451,226],[459,226],[468,224],[471,220],[471,217],[467,214]],
  'south-west': [[147,551],[151,529],[161,508],[175,490],[180,477],[187,470],[195,473],[207,465],[229,455],[254,455],[278,460],[297,470],[306,468],[313,473],[312,482],[326,502],[336,526],[343,551],[341,578],[334,602],[324,621],[329,637],[333,650],[328,665],[316,672],[176,673],[163,665],[162,652],[168,639],[177,627],[162,608],[153,585]],
  'south-east': [[386,552],[390,530],[399,509],[413,490],[422,480],[426,468],[434,463],[441,470],[459,465],[483,464],[507,470],[525,481],[535,493],[545,504],[554,526],[561,550],[562,574],[555,600],[546,623],[551,638],[559,642],[565,655],[560,669],[546,680],[414,681],[399,678],[389,668],[389,654],[400,634],[393,615],[386,583]],
});

// Generously enclose the old object edges and cast shadows, with irregular
// boundaries on sand/paving. Only this local mask reveals the generated plate;
// the unchanged original PNG remains visible everywhere else on the map.
export const MIRROR_CLEAR_CONTOURS = Object.freeze([
  [[149,325],[170,311],[193,309],[193,270],[194,245],[206,219],[229,207],[247,186],[281,185],[306,199],[335,207],[353,232],[366,268],[373,313],[399,314],[407,349],[404,389],[390,408],[318,418],[224,413],[156,404],[148,376]],
  [[380,208],[421,201],[446,200],[480,202],[510,207],[538,225],[561,259],[569,305],[572,346],[581,382],[563,405],[487,409],[399,404],[381,381],[378,341]],
  [[91,595],[112,580],[128,579],[137,532],[149,503],[174,477],[188,463],[218,447],[254,447],[286,456],[311,470],[333,494],[346,524],[352,579],[371,607],[378,653],[374,684],[344,701],[290,701],[236,691],[176,685],[139,674],[99,663],[91,636]],
  [[372,522],[388,494],[414,473],[440,459],[477,456],[509,461],[539,478],[558,501],[571,530],[576,581],[603,598],[610,634],[608,662],[579,682],[540,702],[470,708],[409,697],[382,676],[374,634],[373,585]],
].map(p => Object.freeze(p.map(v => Object.freeze(v)))));
