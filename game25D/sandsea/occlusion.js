// Native production contours control paint order. Geography separately
// protects mirror display setbacks so feet cannot enter behind clipped glass.
import {SANDSEA_SCENE,sandseaHeightAtNativeY} from './geography.js?v=half-mirrors-1';
import {MIRROR_SOURCE_SILHOUETTES,mirrorGroupById,transformMirrorNativePoint} from './mirror-layout.js?v=half-mirrors-1';
export const SANDSEA_OCCLUSION_SPACE=Object.freeze({width:SANDSEA_SCENE.width,height:SANDSEA_SCENE.height,sourceScale:SANDSEA_SCENE.sourceScale,...SANDSEA_SCENE.projection});
const S=SANDSEA_SCENE.sourceScale;
const area=p=>p.reduce((sum,a,i)=>{const b=p[(i+1)%p.length];return sum+a[0]*b[1]-b[0]*a[1];},0);
const contour=(p,positive=true)=>Object.freeze(((area(p)>=0)===positive?p:[...p].reverse()).map(([x,y])=>Object.freeze([x*S,y*S])));
const nativeContour=p=>Object.freeze(p.map(v=>Object.freeze([...v])));
const mask=({polygon,islands=[],holes=[],foot,...record})=>{
 const group=record.id.startsWith('mirror-')?mirrorGroupById(record.id):null;
 if(group&&record.kind==='mirror')polygon=MIRROR_SOURCE_SILHOUETTES[group.id];
 const transform=p=>group?transformMirrorNativePoint(group.id,p):p;
 const actualFoot=transform(foot);
 // A smaller clip alone would still show the original large mirror pixels.
 // Scale its source background and offset it about the same ground anchor as
 // the base artwork and collision geometry, preserving the native RGB detail.
 const artwork=group?{
  mirrorGroupId:group.id,visualScale:group.scale,
  artSize:Object.freeze({width:SANDSEA_SCENE.width*group.scale,height:SANDSEA_SCENE.height*group.scale}),
  artOffset:Object.freeze({x:S*(group.targetAnchor.x-group.sourceAnchor.x*group.scale),y:S*(group.targetAnchor.y-group.sourceAnchor.y*group.scale)}),
  sourcePolygon:nativeContour(polygon),sourceIslands:Object.freeze(islands.map(nativeContour)),sourceHoles:Object.freeze(holes.map(nativeContour)),
 }:{};
 return Object.freeze({...record,...artwork,enabled:true,polygon:contour(polygon.map(transform)),islands:Object.freeze(islands.map(p=>contour(p.map(transform)))),holes:Object.freeze(holes.map(p=>contour(p.map(transform),false))),sourceFoot:Object.freeze({x:foot[0],y:foot[1]}),foot:Object.freeze({x:actualFoot[0]*S,y:actualFoot[1]*S}),baseY:actualFoot[1]*S,height:sandseaHeightAtNativeY(actualFoot[1])});
};
export const SANDSEA_OCCLUDERS=Object.freeze([
 mask({id:'mirror-north-west-curved-frame',kind:'mirror',foot:[279,389],polygon:[[208,299],[212,273],[220,253],[215,243],[221,235],[229,235],[238,220],[250,218],[258,203],[269,198],[279,204],[283,215],[299,211],[309,218],[323,224],[333,238],[340,252],[350,259],[347,271],[356,288],[358,309],[354,329],[349,347],[339,362],[345,375],[339,389],[320,393],[238,394],[219,387],[224,371],[214,354],[215,339],[207,325]]}),
 mask({id:'mirror-north-east-curved-frame',kind:'mirror',foot:[475,385],polygon:[[397,304],[401,283],[407,263],[417,247],[432,235],[448,225],[457,214],[469,214],[478,220],[492,216],[506,223],[520,233],[533,247],[541,264],[548,282],[552,304],[549,324],[542,344],[532,359],[536,374],[529,385],[511,390],[418,391],[400,383],[405,370],[399,355],[393,335]]}),
 mask({id:'mirror-south-west-curved-frame',kind:'mirror',foot:[246,660],polygon:[[148,552],[153,526],[165,504],[181,485],[190,474],[207,465],[229,457],[253,457],[276,462],[297,473],[312,487],[326,506],[336,531],[342,554],[338,579],[331,602],[320,622],[327,638],[320,660],[302,668],[190,669],[173,663],[169,647],[178,627],[162,609],[154,586]]}),
 mask({id:'mirror-south-east-curved-frame',kind:'mirror',foot:[476,668],polygon:[[388,553],[393,529],[405,504],[420,487],[438,474],[459,467],[483,466],[506,472],[525,484],[540,501],[552,524],[559,549],[560,573],[553,598],[543,622],[551,640],[558,651],[552,667],[532,678],[416,677],[398,669],[396,651],[404,631],[394,610],[387,582]]}),
 mask({id:'mirror-north-west-left-column',kind:'stone-column',foot:[192,386],polygon:[[179,324],[191,321],[203,326],[201,338],[201,376],[206,383],[200,389],[179,387],[173,381],[178,373]]}),
 mask({id:'mirror-north-west-right-column',kind:'stone-column',foot:[377,381],polygon:[[368,332],[379,329],[389,333],[387,346],[387,375],[390,381],[385,387],[367,384],[363,378],[367,371]]}),
 mask({id:'mirror-north-east-right-column',kind:'stone-column',foot:[551,384],polygon:[[542,356],[552,354],[562,358],[562,369],[566,378],[563,386],[543,386],[539,380],[542,370]]}),
 mask({id:'mirror-south-west-left-column',kind:'stone-column',foot:[132,646],polygon:[[121,598],[133,594],[147,599],[145,610],[146,633],[152,642],[145,651],[123,650],[116,644],[120,635]]}),
 mask({id:'mirror-south-west-right-column',kind:'stone-column',foot:[346,668],polygon:[[334,630],[347,627],[359,631],[357,642],[358,655],[367,665],[362,679],[334,680],[322,672],[326,662],[334,657]]}),
 mask({id:'mirror-south-east-right-column',kind:'stone-column',foot:[579,654],polygon:[[571,606],[581,604],[591,609],[588,620],[589,644],[594,651],[589,658],[571,657],[565,652],[570,642]]}),
 mask({id:'oasis-west-palm-trunk',kind:'palm-trunk',foot:[695,449],polygon:[[688,267],[698,263],[709,268],[708,287],[704,310],[705,331],[702,353],[704,374],[701,396],[703,416],[703,435],[710,446],[705,455],[686,455],[679,447],[686,434],[685,412],[687,391],[685,370],[688,347],[687,327],[691,306],[688,286]]}),
 mask({id:'oasis-middle-west-palm-trunk',kind:'palm-trunk',foot:[823,472],polygon:[[840,215],[852,214],[859,222],[854,240],[850,257],[847,275],[844,292],[840,312],[836,331],[831,351],[829,370],[828,391],[827,412],[825,433],[831,455],[837,470],[831,480],[810,479],[804,469],[811,452],[809,434],[810,411],[811,391],[814,370],[814,349],[819,328],[823,307],[827,287],[832,268],[834,248],[840,231]]}),
 mask({id:'oasis-middle-east-palm-trunk',kind:'palm-trunk',foot:[899,473],polygon:[[899,202],[910,202],[916,211],[910,229],[909,248],[907,267],[907,287],[904,306],[905,326],[902,346],[902,369],[900,390],[901,411],[900,432],[903,452],[909,470],[904,481],[887,482],[880,474],[886,457],[884,435],[886,415],[885,393],[888,371],[886,350],[890,329],[888,308],[893,288],[891,269],[896,247],[895,228]]}),
 mask({id:'oasis-east-palm-trunk',kind:'palm-trunk',foot:[1257,515],polygon:[[1256,305],[1267,304],[1273,313],[1268,332],[1270,352],[1266,372],[1268,392],[1265,412],[1266,434],[1262,454],[1263,476],[1266,497],[1274,514],[1269,524],[1246,524],[1239,515],[1245,497],[1244,477],[1248,455],[1246,435],[1251,413],[1249,393],[1254,372],[1252,351],[1257,333]]}),
 // Each frond is an individual curved island. The daylight gaps between
 // fronds stay transparent instead of cutting a rectangular canopy sheet.
 mask({id:'oasis-west-palm-fronds',kind:'palm-crown',foot:[695,449],polygon:[[701,253],[674,225],[640,217],[608,225],[587,246],[615,237],[650,239],[686,262]],islands:[[[701,250],[682,210],[657,194],[628,195],[647,206],[674,232],[694,263]],[[703,250],[713,213],[741,194],[771,196],[743,207],[726,230],[712,267]],[[707,255],[750,233],[783,237],[809,257],[780,249],[749,255],[715,271]],[[704,259],[749,267],[774,293],[780,318],[760,294],[734,283],[707,275]],[[698,259],[667,266],[640,289],[630,318],[649,300],[675,286],[704,276]]]}),
 mask({id:'oasis-middle-west-palm-fronds',kind:'palm-crown',foot:[823,472],polygon:[[853,207],[818,156],[771,143],[729,149],[697,169],[718,142],[758,125],[805,130],[842,158],[866,195]],islands:[[[853,208],[806,180],[758,181],[713,202],[688,234],[680,260],[704,236],[747,216],[803,211],[859,225]],[[853,203],[820,155],[800,117],[799,89],[818,105],[850,157],[870,195]],[[862,197],[866,148],[881,103],[906,75],[929,68],[910,91],[894,134],[885,189]],[[872,204],[913,169],[952,157],[984,166],[1001,183],[972,177],[939,181],[908,201],[882,224]],[[876,211],[921,211],[951,232],[967,261],[971,285],[950,263],[920,246],[887,237]],[[859,213],[845,251],[817,280],[800,317],[787,309],[796,276],[819,240],[850,204]]]}),
 mask({id:'oasis-middle-east-palm-fronds',kind:'palm-crown',foot:[899,473],polygon:[[907,211],[914,166],[940,138],[968,127],[991,134],[964,141],[939,161],[923,204]],islands:[[[909,213],[941,190],[971,184],[1004,194],[1022,215],[999,205],[971,203],[939,220],[913,234]],[[905,214],[891,182],[873,161],[848,150],[824,153],[850,162],[875,185],[893,222]],[[909,205],[908,166],[921,130],[940,109],[958,104],[945,124],[929,162],[923,203]],[[912,222],[951,230],[979,252],[991,283],[985,305],[971,278],[947,258],[916,244]],[[902,219],[883,245],[869,275],[864,304],[851,288],[856,258],[878,229],[898,210]]]}),
 mask({id:'oasis-east-palm-fronds',kind:'palm-crown',foot:[1257,515],polygon:[[1261,318],[1228,285],[1192,277],[1161,286],[1139,309],[1165,299],[1197,299],[1242,324]],islands:[[[1262,316],[1237,273],[1234,237],[1248,210],[1252,241],[1267,281],[1275,314]],[[1268,313],[1287,276],[1320,258],[1351,258],[1376,273],[1344,268],[1316,281],[1282,325]],[[1274,319],[1315,299],[1352,306],[1383,326],[1399,353],[1371,333],[1341,325],[1307,330],[1278,338]],[[1271,324],[1308,340],[1330,365],[1342,397],[1322,380],[1298,358],[1272,345]],[[1261,322],[1230,336],[1212,358],[1201,387],[1195,370],[1204,342],[1234,320]],[[1266,314],[1276,277],[1295,250],[1320,237],[1340,239],[1317,248],[1297,275],[1282,315]]]}),
 mask({id:'pavilion-layered-roof',kind:'roof',foot:[1115,311],polygon:[[1033,233],[1052,228],[1076,215],[1097,201],[1109,192],[1119,190],[1127,201],[1141,215],[1160,224],[1180,230],[1190,239],[1181,246],[1158,251],[1139,248],[1120,248],[1102,248],[1081,248],[1057,246],[1038,242]]}),
 mask({id:'pavilion-west-front-post',kind:'pavilion-post',foot:[1069,312],polygon:[[1065,241],[1074,241],[1074,297],[1077,304],[1075,314],[1064,315],[1060,309],[1065,298]]}),
 mask({id:'pavilion-east-front-post',kind:'pavilion-post',foot:[1150,318],polygon:[[1146,244],[1155,244],[1155,302],[1159,312],[1156,321],[1144,321],[1141,315],[1146,304]]}),
 mask({id:'pavilion-west-rear-post',kind:'pavilion-post',foot:[1091,294],polygon:[[1087,247],[1095,247],[1094,280],[1097,289],[1095,296],[1086,296],[1083,291],[1088,281]]}),
 mask({id:'pavilion-east-rear-post',kind:'pavilion-post',foot:[1168,301],polygon:[[1164,246],[1172,246],[1171,288],[1175,297],[1171,305],[1162,304],[1160,298],[1165,288]]}),
]);
const pathContour=p=>`M${p.map(v=>v.join(' ')).join('L')}Z`;
export function occluderClipPath(o){if(!o?.polygon?.length)throw new TypeError('An occluder polygon is required.');if(!o.islands?.length&&!o.holes?.length)return `polygon(${o.polygon.map(([x,y])=>`${x}px ${y}px`).join(',')})`;return `path(nonzero, "${[o.polygon,...o.islands,...o.holes].map(pathContour).join('')}")`;}
export const occlusionClipPath=occluderClipPath;
export function occlusionDepth(foot,height=foot?.height??0,projection=SANDSEA_OCCLUSION_SPACE){if(!foot||!Number.isFinite(foot.y)||!Number.isFinite(height))throw new TypeError('Occlusion requires a finite projected foot and floor height.');return foot.y+projection.pixelsPerWorldUnit*height/Math.cos(projection.pitch);}
export function isOccluderInFront(o,actorFoot,{actorHeight=actorFoot?.height??0,occluderHeight=o?.height??0,projection=SANDSEA_OCCLUSION_SPACE,epsilon=.5}={}){return occlusionDepth(actorFoot,actorHeight,projection)<occlusionDepth(o.foot,occluderHeight,projection)-epsilon;}
