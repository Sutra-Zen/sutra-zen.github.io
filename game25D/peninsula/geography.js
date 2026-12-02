// Native 1672×941 peninsula painting. Every paved surface is authored at
// its actual width; route guides never manufacture ground across the sea.
const SCALE=1.25;
export const PENINSULA_HEIGHT_PROFILE_NATIVE=Object.freeze([
 [0,3.2],[100,2.7],[180,2.2],[260,1.8],[350,1.4],
 [430,1.1],[500,.9],[560,.8],[650,.65],[941,.4],
].map(p=>Object.freeze(p)));
export function peninsulaHeightAtNativeY(y){
 if(!Number.isFinite(y))throw new TypeError('Native height coordinate must be finite.');
 const p=PENINSULA_HEIGHT_PROFILE_NATIVE;
 if(y<=p[0][0])return p[0][1];
 for(let i=1;i<p.length;i++)if(y<=p[i][0]){const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);}
 return p.at(-1)[1];
}
const h=peninsulaHeightAtNativeY;
const pixel=(x,y)=>({x:x*SCALE,y:y*SCALE,height:h(y)});
const poly=p=>p.map(([x,y])=>[x*SCALE,y*SCALE,h(y)]);
const surfaces=[],routes=[];
const floor=(id,pathId,p,kind='path')=>surfaces.push({id,pathId,kind,heightProfile:'peninsula-grade',polygon:poly(p)});
const route=(id,p,kind='path')=>routes.push({id,kind,transit:true,width:1,nodes:p.map(([x,y],i)=>({id:id+'-'+i,...pixel(x,y)}))});

// Far harbor forecourt and the whole western curved avenue, kerb to kerb.
floor('harbor-forecourt-paving','fjord-approach',[
 [0,159],[79,163],[137,165],[197,157],[263,151],[329,152],[393,148],
 [415,161],[394,180],[328,189],[276,201],[226,213],[160,224],
 [106,226],[58,214],[0,196],
],'quay');
floor('western-painted-avenue','west-avenue',[
 [0,173],[54,197],[100,218],[130,240],[140,264],[136,290],
 [124,315],[109,343],[95,370],[90,397],[95,422],[111,445],
 [134,465],[166,480],[211,491],[274,495],[362,493],[421,488],[442,504],[444,546],
 [389,554],[305,557],[218,552],[141,543],[87,527],[48,502],
 [23,473],[10,442],[8,408],[17,371],[33,328],[49,285],
 [50,258],[42,236],[25,218],[0,206],
]);
// Three stone bridges cross real blue water mouths. Only the deck and the
// adjoining dry pavement support a foot, never the channel or arch opening.
floor('mindfulness-stone-bridge-deck','mindfulness-bridge',[
 [425,501],[453,490],[485,482],[520,480],[551,484],[581,493],[611,507],
 [612,552],[586,544],[556,535],[522,530],[487,533],[455,542],[425,558],
],'bridge');
floor('west-central-avenue','west-plaza-avenue',[
 [602,498],[648,501],[704,495],[727,487],[741,505],
 [741,547],[703,550],[652,551],[603,551],
]);
floor('compact-four-garden-plaza','ethics-plaza',[
 [703,484],[710,464],[728,449],[751,440],[785,434],[812,432],
 [875,432],[914,437],[944,449],[962,465],[971,484],[974,510],
 [979,542],[972,566],[954,582],[927,593],[888,600],[804,600],
 [769,595],[739,586],[719,573],[708,552],[704,524],
],'plaza');
floor('central-east-avenue','east-plaza-avenue',[
 [960,494],[1007,495],[1036,500],[1034,552],[1003,553],[965,548],
]);
floor('concentration-stone-bridge-deck','concentration-bridge',[
 [1016,500],[1040,491],[1069,487],[1100,487],[1133,491],[1160,498],[1180,507],
 [1180,553],[1159,547],[1130,541],[1100,537],[1067,539],[1040,545],[1016,556],
],'bridge');
floor('between-eastern-water-mouths','east-garden-avenue',[
 [1173,498],[1228,499],[1273,497],[1305,491],[1322,504],
 [1320,550],[1286,554],[1247,554],[1207,553],[1173,550],
]);
floor('wisdom-stone-bridge-deck','wisdom-bridge',[
 [1298,503],[1325,487],[1355,479],[1382,476],[1410,479],[1442,489],[1473,505],
 [1476,554],[1445,544],[1412,534],[1384,530],[1354,534],[1325,544],[1298,558],
],'bridge');
// The broad eastern avenue reaches the station and continues straight out
// of the top/right edge, with no southern exit or invisible short cut.
floor('eastern-painted-avenue','wisdom-approach',[
 [1460,498],[1501,493],[1535,482],[1555,460],[1567,430],
 [1570,392],[1568,351],[1561,314],[1563,279],[1577,244],
 [1594,211],[1608,178],[1614,145],[1618,115],[1623.625,95],
 [1672,95],[1672,106],[1657,140],[1655,174],
 [1646,211],[1634,245],[1622,280],[1620,309],[1629,347],
 [1633,390],[1627,435],[1614,475],[1590,509],[1559,531],
 [1516,546],[1471,554],
]);
floor('station-forecourt','station-forecourt',[
 [1320,214],[1352,201],[1398,194],[1447,195],[1492,200],[1539,207],
 [1586,221],[1602,239],[1590,268],[1567,283],[1539,278],
 [1495,267],[1455,255],[1409,247],[1361,238],[1322,228],
],'plaza');

// The only central north connection is the wide timber market street.
floor('north-timber-street','effort-approach',[
 [809.29,95],[882.44,95],[885,132],[891,184],[877,224],
 [876,296],[875,367],[886,430],[873,452],[809,452],
 [791,432],[797,375],[799,300],[798,236],[789,193],
 [802,146],
],'timber-bridge');
floor('north-market-west-apron','market-west-apron',[
 [644,145],[700,151],[751,157],[800,166],[809,189],[799,213],
 [757,202],[710,191],[661,185],[635,173],
],'timber-bridge');
floor('north-market-east-apron','market-east-apron',[
 [878,169],[923,159],[976,150],[1025,145],[1049,158],[1049,174],
 [1000,185],[947,193],[904,206],[877,217],
],'timber-bridge');

route('fjord-approach',[[31,184],[79,194],[90,226],[79,264],[62,311],[48,364],[49,410],[75,462],[120,499],[205,522],[315,526],[416,524]]);
route('west-avenue',[[416,524],[315,526],[205,522],[120,499],[75,462],[49,410],[48,364],[62,311],[79,264],[90,226],[79,194],[130,192],[210,187],[225,176],[265,171],[300,174]]);
route('mindfulness-bridge',[[416,524],[457,512],[489,504],[522,503],[555,508],[585,519],[624,527]] ,'bridge');
route('west-plaza-avenue',[[624,527],[680,524],[724,523],[780,519],[840,519]]);
route('ethics-plaza',[[840,519],[841,478],[841,439],[840,411]] ,'plaza');
route('east-plaza-avenue',[[840,519],[911,519],[973,522],[1010,526]]);
route('concentration-bridge',[[1010,526],[1045,516],[1075,511],[1100,511],[1130,516],[1160,526],[1200,527]] ,'bridge');
route('east-garden-avenue',[[1200,527],[1250,525],[1291,523]]);
route('wisdom-bridge',[[1291,523],[1330,510],[1357,502],[1383,499],[1412,504],[1446,515],[1487,525]] ,'bridge');
route('wisdom-approach',[[1487,525],[1531,517],[1570,494],[1590,465],[1600,427],[1604,387],[1598,346],[1593,310],[1594,276],[1609,237],[1624,196],[1632,154],[1638,116],[1644,110]]);
route('station-forecourt',[[1609,237],[1569,256],[1519,259],[1467,241],[1416,228],[1360,218]] ,'plaza');
route('effort-approach',[[840,519],[841,478],[841,439],[840,411],[836,360],[837,300],[837,242],[837,187],[845,143],[845,110]] ,'timber-bridge');
route('market-west-apron',[[837,187],[787,195],[735,190],[681,176]] ,'timber-bridge');
route('market-east-apron',[[837,187],[900,196],[956,184],[1014,173]] ,'timber-bridge');

const ellipse=(x,y,rx,ry,count=20)=>Array.from({length:count},(_,i)=>[x+Math.cos(i/count*Math.PI*2)*rx,y+Math.sin(i/count*Math.PI*2)*ry]);
const solid=(id,p,kind='stone')=>({id,kind,polygon:poly(p)});
const solids=[
 solid('plaza-north-west-flowerbed',[[713,478],[724,464],[747,453],[776,446],[798,444],[792,460],[776,476],[754,486],[729,489]],'garden'),
 solid('plaza-north-east-flowerbed',[[881,442],[908,444],[935,454],[954,468],[962,484],[938,486],[916,480],[895,467]],'garden'),
 solid('plaza-south-west-flowerbed',[[714,543],[733,540],[754,543],[776,555],[792,572],[798,587],[774,586],[750,580],[730,568],[719,556]],'garden'),
 solid('plaza-south-east-flowerbed',[[880,585],[885,567],[900,552],[919,542],[940,540],[966,543],[961,560],[944,576],[921,584],[900,588]],'garden'),
 solid('station-flowerbed',[[1474,223],[1500,219],[1523,226],[1534,239],[1518,251],[1491,242]],'garden'),
 ...[['mindfulness-north-west-lantern',450,490],['mindfulness-north-east-lantern',590,493],['mindfulness-south-west-lantern',430,553],['mindfulness-south-east-lantern',600,552],['concentration-north-west-lantern',1035,493],['concentration-north-east-lantern',1160,494],['concentration-south-west-lantern',1031,552],['concentration-south-east-lantern',1169,552],['wisdom-north-west-lantern',1298,491],['wisdom-north-east-lantern',1451,493],['wisdom-south-west-lantern',1312,553],['wisdom-south-east-lantern',1473,552],['plaza-west-lantern',710,548],['plaza-east-lantern',958,548]].map(([id,x,y])=>solid(id,ellipse(x,y,7,7),'post')),
 ...[['market-west-front-post',787,423],['market-east-front-post',887,423],['market-west-mid-post',790,344],['market-east-mid-post',883,345],['market-west-upper-post',792,289],['market-east-upper-post',881,289]].map(([id,x,y])=>solid(id,ellipse(x,y,6,7),'post')),
 solid('north-market-west-building-interior',[[645,135],[751,139],[788,158],[784,176],[731,177],[651,162]],'building'),
 solid('north-market-east-building-interior',[[905,143],[1019,128],[1043,145],[1032,160],[974,169],[905,183]],'building'),
 solid('station-west-column',ellipse(1350,214,7,6),'post'),
 solid('station-middle-column',ellipse(1431,209,7,6),'post'),
 solid('station-east-column',ellipse(1551,209,7,6),'post'),
 ...[['harbor-gate-west-column',55,174,11,7],['harbor-gate-middle-west-column',111,170,12,7],['harbor-gate-middle-east-column',202,160,11,7],['harbor-gate-east-column',248,155,10,7],['harbor-quay-west-lantern',234,195,8,8],['harbor-quay-middle-post',283,184,5,6],['harbor-quay-east-post',331,179,5,6]].map(([id,x,y,rx,ry])=>solid(id,ellipse(x,y,rx,ry),'post')),
 solid('harbor-front-balustrade-foot',[[243,196],[282,186],[331,181],[380,168],[413,163],[413,167],[381,172],[332,185],[283,190],[244,200]],'rail'),
];
const landmarks=[
 {id:'path_bridge_mindfulness',label:'正念橋',bookId:'eightfold-path',aliasOf:'path_station',pathId:'mindfulness-bridge',pixel:pixel(522,503),height:h(503),approach:pixel(457,512)},
 {id:'path_bridge_effort_ethics',label:'正精進・正語・正業・正命廣場',bookId:'eightfold-path',aliasOf:'path_station',pathId:'ethics-plaza',pixel:pixel(840,519),height:h(519),approach:pixel(840,478)},
 {id:'path_bridge_concentration',label:'正定橋',bookId:'eightfold-path',aliasOf:'path_station',pathId:'concentration-bridge',pixel:pixel(1100,511),height:h(511),approach:pixel(1045,516)},
 {id:'path_bridge_wisdom',label:'正見／正志橋',bookId:'eightfold-path',aliasOf:'path_station',pathId:'wisdom-bridge',pixel:pixel(1383,499),height:h(499),approach:pixel(1446,515)},
];
const portals=[
 {id:'wisdom',label:'智慧王都',routeId:'wisdom-approach',point:pixel(1644,110),arrival:pixel(1632,154),available:true},
 {id:'effort',label:'精進平原',routeId:'effort-approach',point:pixel(845,110),arrival:pixel(837,187),available:true},
 {id:'fjord',label:'三十七道品海陸港',routeId:'fjord-approach',point:pixel(31,184),arrival:pixel(79,194),available:true},
];
const data={version:'peninsula-journey-1',width:2090,height:1176.25,artworkWidth:1672,artworkHeight:941,sourceScale:SCALE,projection:{origin:{x:1045,y:588.125},pixelsPerWorldUnit:24,pitch:Math.PI/4},footRadius:.20,speed:16.8,entryPixel:pixel(1632,154),routes,surfaces,solids,landmarks,portals,services:[],publicPrecincts:landmarks.map(m=>m.id),heightProfiles:{'peninsula-grade':PENINSULA_HEIGHT_PROFILE_NATIVE.map(([v,height])=>[v*SCALE,height])},notes:{art:'Dedicated approved 1672×941 peninsula-region.png, SHA-256 3d8451023b2034313251352ba0313546f2d442247173f1baa10483ecc490c72c.',floor:'Only full-width dry paving, stone bridge decks and the north timber street grant floor. Sea, water mouths, planted ground and cliffs never grant walking support.',speed:'16.8 world units/second: three times the mainland speed. Real distance still drives the existing footstep gait.',heights:'One continuous graded field is shared by feet, contact shadow, bridge approaches and native foreground anchors.',exits:'Three public exits: eastern Wisdom station, central Effort bridge street, western far harbor. No direct Sand Sea or Bamboo bridge; no southern exit.',qualification:'All four original Eightfold Path IDs retain the original book and path_station qualification. Public travel does not unlock reading.'}};
function freeze(v){if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.freeze(v);for(const c of Object.values(v))freeze(c);}return v;}
export const PENINSULA_GEOGRAPHY=freeze(data);
export const PENINSULA_SCENE=Object.freeze({version:data.version,width:data.width,height:data.height,artworkWidth:data.artworkWidth,artworkHeight:data.artworkHeight,sourceScale:SCALE,projection:data.projection,footRadius:data.footRadius,speed:data.speed});
