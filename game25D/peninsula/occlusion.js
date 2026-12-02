// Native painted silhouettes: posts and thin, open balustrades are separate
// islands, so their gaps still show the kitten, deck and moving sea light.
import {PENINSULA_SCENE,peninsulaHeightAtNativeY} from './geography.js?v=peninsula-journey-1';
export const PENINSULA_OCCLUSION_SPACE=Object.freeze({width:PENINSULA_SCENE.width,height:PENINSULA_SCENE.height,sourceScale:PENINSULA_SCENE.sourceScale,...PENINSULA_SCENE.projection});
const S=PENINSULA_SCENE.sourceScale;
const area=p=>p.reduce((sum,a,i)=>{const b=p[(i+1)%p.length];return sum+a[0]*b[1]-b[0]*a[1];},0);
const contour=(p,positive=true)=>Object.freeze(((area(p)>=0)===positive?p:[...p].reverse()).map(([x,y])=>Object.freeze([x*S,y*S])));
const mask=({polygon,islands=[],holes=[],foot,...record})=>Object.freeze({...record,enabled:true,polygon:contour(polygon),islands:Object.freeze(islands.map(p=>contour(p))),holes:Object.freeze(holes.map(p=>contour(p,false))),sourceFoot:Object.freeze({x:foot[0],y:foot[1]}),foot:Object.freeze({x:foot[0]*S,y:foot[1]*S}),baseY:foot[1]*S,height:peninsulaHeightAtNativeY(foot[1])});
function ribbon(points,width){const a=[],b=[];for(let i=0;i<points.length;i++){const p=points[Math.max(0,i-1)],q=points[Math.min(points.length-1,i+1)],dx=q[0]-p[0],dy=q[1]-p[1],n=Math.hypot(dx,dy)||1;a.push([points[i][0]-dy/n*width/2,points[i][1]+dx/n*width/2]);b.unshift([points[i][0]+dy/n*width/2,points[i][1]-dx/n*width/2]);}return a.concat(b);}
function post(id,x,y,{kind='stone-lantern',rise=45,width=9}={}){return mask({id,kind,foot:[x,y],polygon:[[x-width*.45,y-rise],[x-width*.65,y-rise-7],[x,y-rise-13],[x+width*.65,y-rise-7],[x+width*.45,y-rise],[x+width*.55,y-22],[x+width,y-17],[x+width,y-2],[x+width*.6,y+4],[x-width*.8,y+4],[x-width,y-2],[x-width,y-17],[x-width*.55,y-22]]});}
function column(id,x,y,top,width){return mask({id,kind:'gate-column',foot:[x,y],polygon:[[x-width*.55,top],[x+width*.55,top],[x+width*.55,y-20],[x+width,y-16],[x+width,y+1],[x,y+5],[x-width,y+1],[x-width,y-16],[x-width*.55,y-20]]});}
function bridgeRail(id,foot,line,balusters){return mask({id,kind:'open-bridge-rail',foot,polygon:ribbon(line,5),islands:[ribbon(line.map(([x,y])=>[x,y+14]),4),...balusters.map(([x,y])=>[[x-2,y],[x+2,y],[x+2,y+15],[x-2,y+15]])]});}
export const PENINSULA_OCCLUDERS=Object.freeze([
 bridgeRail('mindfulness-front-open-balustrade',[522,535],[[439,539],[465,529],[494,522],[522,520],[551,524],[578,534],[591,541]],[[454,533],[477,526],[499,522],[522,521],[547,524],[570,531],[585,538]]),
 post('mindfulness-front-west-lantern',430,553),
 post('mindfulness-front-east-lantern',600,552),
 bridgeRail('concentration-front-open-balustrade',[1100,540],[[1041,541],[1066,535],[1097,533],[1128,537],[1158,546]],[[1051,538],[1074,534],[1097,533],[1122,536],[1146,542]]),
 post('concentration-front-west-lantern',1031,552),
 post('concentration-front-east-lantern',1169,552),
 bridgeRail('wisdom-front-open-balustrade',[1384,537],[[1320,540],[1343,530],[1366,523],[1384,521],[1409,525],[1436,534],[1461,544]],[[1330,536],[1350,527],[1371,523],[1391,523],[1414,527],[1437,535],[1452,541]]),
 mask({id:'wisdom-front-lotus-medallion',kind:'carved-stone',foot:[1384,537],polygon:[[1370,522],[1369,509],[1375,511],[1378,503],[1384,507],[1390,501],[1395,510],[1402,507],[1400,520],[1393,525],[1380,525]]}),
 post('wisdom-front-west-lantern',1312,553),
 post('wisdom-front-east-lantern',1473,552),
 post('plaza-west-lantern',710,548,{rise:35,width:7}),
 post('plaza-east-lantern',958,548,{rise:35,width:7}),
 mask({id:'plaza-south-west-flowerbed-rim',kind:'garden-rim',foot:[758,583],polygon:[[714,542],[721,555],[738,569],[758,579],[780,583],[799,584],[800,590],[777,590],[753,586],[733,576],[718,563],[710,548]],islands:[[[719,541],[733,540],[750,545],[747,550],[733,548],[723,548]]]}),
 mask({id:'plaza-south-east-flowerbed-rim',kind:'garden-rim',foot:[920,584],polygon:[[880,584],[904,583],[929,577],[950,564],[962,546],[969,547],[964,562],[951,577],[931,587],[907,592],[880,591]]}),
 post('timber-street-front-west-lantern',787,423,{rise:45,width:7}),
 post('timber-street-front-east-lantern',887,423,{rise:45,width:7}),
 mask({id:'timber-street-east-open-rail',kind:'open-timber-rail',foot:[880,394],polygon:[[875,374],[878,373],[882,411],[879,413],[877,393]],islands:[[[876,353],[879,352],[878,372],[875,373]],[[875,313],[878,312],[879,351],[876,352]],[[875,293],[879,293],[878,312],[875,313]],[[877,411],[882,411],[882,423],[877,424]]]}),
 mask({id:'timber-street-west-open-rail',kind:'open-timber-rail',foot:[798,393],polygon:[[796,374],[799,374],[798,411],[795,412],[795,392]],islands:[[[796,352],[799,352],[799,373],[796,373]],[[796,315],[799,315],[799,350],[796,350]],[[795,292],[799,292],[799,314],[796,314]],[[793,410],[798,410],[798,423],[793,423]]]}),
 mask({id:'west-market-low-eave',kind:'roof',foot:[738,170],polygon:[[630,112],[648,107],[666,99],[682,86],[689,87],[693,95],[732,106],[762,107],[781,101],[788,105],[790,116],[776,126],[757,129],[736,126],[712,116],[688,106],[670,119],[647,127],[634,123]]}),
 mask({id:'east-market-low-eave',kind:'roof',foot:[964,164],polygon:[[896,107],[913,102],[937,88],[950,72],[955,73],[960,81],[981,93],[1009,100],[1030,99],[1044,92],[1050,96],[1052,108],[1035,116],[1012,118],[987,113],[961,101],[949,91],[934,105],[913,115],[901,115]]}),
 mask({id:'station-west-canopy',kind:'roof',foot:[1429,216],polygon:[[1314,150],[1337,145],[1356,135],[1365,118],[1371,119],[1377,129],[1413,139],[1452,140],[1471,136],[1480,140],[1480,152],[1465,162],[1439,164],[1412,158],[1381,146],[1366,138],[1350,151],[1330,157],[1317,157]]}),
 mask({id:'station-main-canopy',kind:'roof',foot:[1500,210],polygon:[[1390,110],[1414,103],[1437,93],[1453,75],[1460,78],[1468,88],[1505,99],[1540,103],[1561,100],[1571,91],[1578,95],[1584,109],[1571,121],[1546,128],[1516,125],[1486,115],[1461,105],[1440,120],[1416,128],[1395,124]]}),
 post('station-west-column',1350,214,{kind:'pavilion-column',rise:50,width:6}),
 post('station-middle-column',1431,209,{kind:'pavilion-column',rise:53,width:6}),
 post('station-east-column',1551,209,{kind:'pavilion-column',rise:76,width:6}),
 column('harbor-gate-west-column',55,174,106,12),
 column('harbor-gate-middle-west-column',111,170,98,13),
 column('harbor-gate-middle-east-column',202,160,82,12),
 column('harbor-gate-east-column',248,155,102,11),
 post('harbor-quay-west-lantern',234,195,{rise:22,width:8}),
]);
const pathContour=p=>`M${p.map(v=>v.join(' ')).join('L')}Z`;
export function occluderClipPath(o){if(!o?.polygon?.length)throw new TypeError('An occluder polygon is required.');if(!o.islands?.length&&!o.holes?.length)return `polygon(${o.polygon.map(([x,y])=>`${x}px ${y}px`).join(',')})`;return `path(nonzero, "${[o.polygon,...o.islands,...o.holes].map(pathContour).join('')}")`;}
export const occlusionClipPath=occluderClipPath;
export function occlusionDepth(foot,height=foot?.height??0,projection=PENINSULA_OCCLUSION_SPACE){if(!foot||!Number.isFinite(foot.y)||!Number.isFinite(height))throw new TypeError('Occlusion requires a finite projected foot and floor height.');return foot.y+projection.pixelsPerWorldUnit*height/Math.cos(projection.pitch);}
export function isOccluderInFront(o,actorFoot,{actorHeight=actorFoot?.height??0,occluderHeight=o?.height??0,projection=PENINSULA_OCCLUSION_SPACE,epsilon=.5}={}){return occlusionDepth(actorFoot,actorHeight,projection)<occlusionDepth(o.foot,occluderHeight,projection)-epsilon;}
