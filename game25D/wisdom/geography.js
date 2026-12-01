// Authored LOGICAL foot coordinates on the approved coastal wisdom painting.
// Native1964×801 art displays at1.25 (2455×1001.25); do not upscale the asset file.
// Elevations are physical Y; pixelToWorld reverses the same fixed projection.
const n=(id,x,y,height=0)=>({id,x,y,height});
const loop=[
 n('entry',803,823),n('front-west',644,838),n('front-bend',512,827),n('court-fork',414,807),
 n('outer-low-garden',310,806),n('outer-court-south',210,785,.03),n('outer-court-southwest',139,752,.06),n('outer-court-west',85,715,.09),
 n('left-lower',50,682,.12),n('left-bottom-turn',32,645,.15),n('left-turn',30,618,.17),n('left-arch-south',48,585,.20),
 n('left-arch',65,555,.23),n('left-arch-north',62,525,.26),n('left-lower-lake',71,500,.29),n('left-lake-turn',100,473,.32),
 n('left-lake-mid',132,446,.35),n('left-lake-upper',146,418,.38),n('left-turn-north',129,396,.40),n('left-tree-south',106,376,.42),
 n('left-tree',100,353,.44),n('left-shore',131,332,.46),n('left-upper',185,313,.48),n('flower-fork',242,295,.50),
 n('upper-left-path',320,278,.54),n('lake-bay-fork',401,260,.65),n('bridge-1-west',445,252,.65),n('bridge-1-east',522,257,.65),
 n('rear-left-landing',569,272,.65),n('bridge-2-west',606,259,.65),n('bridge-2-east',690,260,.65),n('rear-mid-left',717,260,.65),
 n('bridge-3-west',737,253,.65),n('bridge-3-east',813,257,.65),n('waterfall-bay-fork',830,267,.65),n('bridge-4-west',856,256,.65),
 n('bridge-4-east',933,259,.65),n('rear-mid-right',971,260,.65),n('bridge-5-west',984,255,.65),n('bridge-5-east',1062,257,.65),
 n('east-gazebo',1101,259,.65),n('east-path',1147,250,.65),n('city-west-top',1176,256,.68),n('city-west-steps-1',1168,281,.78),
 n('city-west-steps-2',1146,302,.87),n('city-west-steps-3',1134,318,1.00),n('city-west-steps-4',1113,338,1.13),
 n('city-west-steps-5',1095,358,1.28),n('city-west-landing',1097,374,1.40),n('city-west-apron',1137,390,1.55),
 n('city-public-west',1198,404,1.60),n('fountain-fork',1267,421,1.60),n('city-south-stairs-top',1363,440,1.60),
 n('city-south-stairs-1',1352,470,1.42),n('city-south-stairs-2',1332,496,1.22),n('city-south-stairs-3',1327,521,1.08),
 n('city-south-turn',1346,540,.90),n('city-south-stairs-4',1366,563,.75),n('city-south-stairs-5',1370,583,.60),
 n('city-south-stairs-6',1355,607,.45),n('city-south-stairs-bottom',1330,630,.30),n('station-north',1295,650,.20),
 n('station-west-upper',1231,665,.15),n('station-west',1201,688,.10),n('station-west-lower',1180,715,.05),n('station-turn',1161,739,0),
 n('station-fork',1112,771,0),n('front-east',1031,797,0),n('front-right',932,816,0),n('entry-close',803,823,0),
];
const arches=[
 {id:'rear-bridge-1',from:'bridge-1-west',to:'bridge-1-east',rise:.50,width:.86},
 {id:'rear-bridge-2',from:'bridge-2-west',to:'bridge-2-east',rise:.48,width:.86},
 {id:'rear-bridge-3',from:'bridge-3-west',to:'bridge-3-east',rise:.46,width:.86},
 {id:'rear-bridge-4',from:'bridge-4-west',to:'bridge-4-east',rise:.48,width:.86},
 {id:'rear-bridge-5',from:'bridge-5-west',to:'bridge-5-east',rise:.46,width:.86},
];
const routes=[
 {id:'lake-loop',kind:'loop',transit:true,width:1.25,closed:true,nodes:loop},
 {id:'wheel-approach',kind:'branch',transit:true,width:1.65,nodes:[loop[0],n('wheel-path',798,799),n('wheel-front',792,775)]},
 {id:'court-stairs',kind:'branch',gateId:'dependent_origination_court',traversalOpen:true,transit:true,width:1.40,nodes:[loop[3],n('court-stairs-bottom',390,773,.25),n('court-stairs-middle',365,738,.60),n('court-stairs-top',344,713,.90),n('court-inner-south',305,684,.90),n('court-centre',266,644,.90)]},
 {id:'lake-observation-bay',kind:'branch',gateId:'aggregates_lake',width:.66,nodes:[loop.find(p=>p.id==='lake-bay-fork'),n('lake-bay-stairs',398,288,.65),n('lake-bay',398,302,.65)]},
 {id:'waterfall-observation-bay',kind:'branch',gateId:'senses_lake',width:.66,nodes:[loop.find(p=>p.id==='waterfall-bay-fork'),n('waterfall-bay-stairs',840,284,.65),n('waterfall-bay',845,297,.65)]},
 {id:'flower-climb',kind:'branch',gateId:'fruition_valley',width:1.08,nodes:[loop.find(p=>p.id==='flower-fork'),n('flower-bottom',218,276,.60),n('flower-steps-1',209,255,.85),n('flower-turn-1',233,232,1.10),n('flower-turn-2',269,215,1.35),n('flower-steps-2',276,198,1.55),n('flower-turn-3',252,180,1.80),n('flower-steps-3',237,165,2.00),n('flower-lookout',263,158,2.10)]},
 {id:'station-veranda',kind:'branch',gateId:'path_station',width:1.55,nodes:[loop.find(p=>p.id==='station-fork'),n('station-apron',1206,800,0),n('station-steps',1290,803,.12),n('station-veranda-west',1391,798,.28),n('station-veranda',1490,785,.35)]},
 {id:'fountain-public-loop',kind:'loop',transit:true,width:1.35,closed:true,nodes:[loop.find(p=>p.id==='fountain-fork'),n('fountain-west',1288,398,1.60),n('fountain-northwest',1312,360,1.60),n('palace-fork',1391,337,1.60),n('fountain-northeast',1436,352,1.60),n('fountain-east',1476,373,1.60),n('fountain-southeast',1487,398,1.60),n('fountain-south',1456,418,1.60),n('fountain-southwest',1372,429,1.60),n('fountain-return',1300,422,1.60),loop.find(p=>p.id==='fountain-fork')]},
 {id:'palace-main-stairs',kind:'branch',transit:true,width:1.35,nodes:[n('palace-fork',1391,337,1.60),n('palace-steps-lower',1406,311,2.00),n('palace-steps-middle',1416,285,2.40),n('palace-steps-upper',1440,259,2.80),n('palace-landing',1475,249,3.00),n('palace-rest',1493,244,3.10)]},
];
routes.push(
 {id:'bamboo-west-exit',kind:'branch',transit:true,heightIsolated:true,width:.64,nodes:[loop.find(p=>p.id==='left-turn'),n('bamboo-portal',20,618,.17)]},
 {id:'court-west-exit',kind:'branch',transit:true,width:1.08,nodes:[n('court-centre',266,644,.90),n('court-northwest-inner',221,625,.90),n('court-northwest',190,616,.90),n('court-west-rim',163,616,.90),n('court-arch-south',143,600,.80),n('court-arch-passage',144,580,.65),n('court-arch-north',122,563,.45),n('court-west-path',95,554,.30),loop.find(p=>p.id==='left-arch')]},
 {id:'east-coast-link',kind:'branch',transit:true,width:1.35,nodes:[n('east-link-start',1487,398,1.60),n('arcade-side',1540,425,1.60),n('arcade-east',1610,450,1.60),n('east-garden',1675,450,1.60),n('east-garden-turn',1740,422,1.60),n('coast-junction',1800,405,1.60)]},
 {id:'coastal-upper-promenade',kind:'branch',transit:true,width:1.35,nodes:[n('coast-junction',1800,405,1.60),n('coast-upper-steps',1850,376,1.80),n('coast-upper-turn',1907,350,2.00),n('coast-upper-landing',1944,324,2.10),n('coast-upper-bend',1940,298,2.10),n('coast-upper-pavilion',1905,284,2.10),n('coast-upper-rest',1844,281,2.10)]},
 {id:'coastal-lower-promenade',kind:'branch',transit:true,width:1.35,nodes:[n('coast-junction',1800,405,1.60),n('coast-turn',1774,430,1.45),n('coast-stairs-top',1772,460,1.30),n('coast-stairs-1',1794,484,1.15),n('coast-stairs-2',1837,507,.95),n('coast-stairs-3',1863,535,.75),n('coast-stairs-bottom',1882,567,.55),n('overlook-west',1931,589,.45),n('ocean-overlook',2001,590,.45)]},
 {id:'coast-to-beach-stairs',kind:'branch',transit:true,width:1.35,nodes:[n('coast-stairs-bottom',1882,567,.55),n('coast-lower-west',1841,584,.50),n('coast-lower-path',1792,608,.35),n('coast-lower-garden',1743,632,.20),n('station-east-public',1685,658,.08),n('station-east-apron',1645,675,0),n('beach-stairs-top',1672,694,0),n('beach-stairs-1',1700,733,-.30),n('beach-stairs-2',1737,771,-.65),n('beach-stairs-bottom',1781,822,-.90),n('beach-sand',1795,841,-.90),n('beach-rest',1808,847,-.90)]}
);
const ellipse=(cx,cy,rx,ry,count=40)=>Array.from({length:count},(_,i)=>({x:cx+Math.cos(i/count*Math.PI*2)*rx,y:cy+Math.sin(i/count*Math.PI*2)*ry}));
const plazas=[
 {id:'front-plaza',height:0,polygon:[[405,802],[529,811],[642,796],[696,772],[782,750],[880,767],[969,776],[1052,783],[1158,750],[1220,767],[1218,804],[1103,835],[943,854],[774,869],[615,864],[466,842]]},
 {id:'court-platform',height:.90,gateId:'dependent_origination_court',traversalOpen:true,polygon:ellipse(267,645,153,57).map(p=>[p.x,p.y])},
 {id:'lake-bay-platform',height:.65,gateId:'aggregates_lake',polygon:ellipse(398,304,26,6).map(p=>[p.x,p.y])},
 {id:'waterfall-bay-platform',height:.65,gateId:'senses_lake',polygon:ellipse(845,298,28,6).map(p=>[p.x,p.y])},
 {id:'palace-upper-landing',height:3.25,polygon:[[1465,249],[1490,240],[1510,248],[1495,266]]},
];
// The painted town has real stair flights and turning landings, not a narrow
// centre-line puzzle. Sloped floor vertices carry physical height explicitly.
const floors=[
 {id:'town-upper-stair-floor',pathId:'lake-loop',heightProfile:'town-south-stairs',polygon:[[1296,431,1.60],[1397,439,1.60],[1380,475,1.42],[1378,507,1.22],[1381,525,1.08],[1378,553,.90],[1304,553,.90],[1280,529,1.08],[1280,507,1.22],[1281,474,1.42]]},
 {id:'town-turning-landing-floor',pathId:'lake-loop',heightProfile:'town-south-stairs',polygon:[[1283,511,1.08],[1333,511,1.08],[1358,526,.98],[1378,551,.83],[1374,576,.68],[1353,587,.60],[1331,567,.75],[1300,547,.90],[1282,530,1.03]]},
 {id:'town-lower-stair-floor',pathId:'lake-loop',heightProfile:'town-south-stairs',polygon:[[1326,548,.90],[1375,548,.90],[1395,573,.75],[1393,597,.60],[1371,625,.45],[1335,649,.30],[1290,671,.20],[1250,660,.15],[1280,633,.30],[1317,610,.45],[1341,587,.60],[1342,571,.75]]},
 {id:'town-west-stair-floor',pathId:'lake-loop',polygon:[[1172,250,.68],[1195,263,.68],[1179,290,.78],[1161,316,.90],[1140,336,1.00],[1124,355,1.15],[1112,375,1.40],[1146,386,1.55],[1140,412,1.55],[1096,398,1.40],[1079,378,1.28],[1087,352,1.13],[1114,330,1.00],[1138,308,.87],[1156,282,.78]]},
 {id:'palace-main-stair-floor',pathId:'palace-main-stairs',heightProfile:'palace-main-stairs',polygon:[[1376,337,1.60],[1410,339,1.60],[1440,312,2.00],[1462,281,2.46],[1502,253,2.92],[1510,240,3.15],[1464,232,3.25],[1424,253,2.92],[1397,281,2.46],[1386,309,2.03]]},
];
plazas.push({id:'town-fountain-public-plaza',height:1.60,blendEdge:.75,pathId:'fountain-public-loop',polygon:[[1185,393],[1250,365],[1303,350],[1390,331],[1468,350],[1528,377],[1540,408],[1491,431],[1412,459],[1320,456],[1250,435],[1180,416]]});
plazas.push({id:'ocean-overlook-platform',height:.45,polygon:ellipse(2001,590,76,23).map(p=>[p.x,p.y])});
const solids=[
 {id:'column-left-front-base',height:0,polygon:ellipse(601,792,22,10,24).map(p=>[p.x,p.y])},
 {id:'column-left-rear-base',height:0,polygon:ellipse(650,722,18,9,24).map(p=>[p.x,p.y])},
 {id:'column-right-rear-base',height:0,polygon:ellipse(950,731,18,9,24).map(p=>[p.x,p.y])},
 {id:'wheel-plinth',height:0,polygon:[[708,709],[727,685],[854,686],[876,711],[862,740],[722,740]]},
 {id:'fountain-basin',height:1.60,polygon:ellipse(1378,382,45,18).map(p=>[p.x,p.y])},
 ...[[121,628],[174,589],[232,566],[308,570],[366,596],[410,632],[407,664],[347,686],[277,700],[206,691],[152,670]].map(([x,y],i)=>({id:'court-marker-'+i,height:.90,polygon:ellipse(x+5,y+8,4,3,12).map(p=>[p.x,p.y])})),
];
const landmarks=[
 {id:'truth_wheel_ruin',bookId:'four-truths',label:'四聖諦法輪遺跡',pathId:'wheel-approach',pixel:{x:792,y:775},height:0,approach:{x:803,y:823,height:0}},
 {id:'aggregates_lake',bookId:'five-aggregates',label:'五陰湖觀察處',pathId:'lake-observation-bay',pixel:{x:398,y:302},height:.65,approach:{x:401,y:260,height:.65}},
 {id:'senses_lake',bookId:'six-senses',label:'六處瀑布觀察處',pathId:'waterfall-observation-bay',pixel:{x:845,y:297},height:.65,approach:{x:830,y:267,height:.65}},
 {id:'dependent_origination_court',bookId:'twelve-links',label:'十二因緣輪庭',pathId:'court-stairs',pixel:{x:266,y:644},height:.90,approach:{x:414,y:807,height:0}},
 {id:'path_station',bookId:'eightfold-path',label:'八正道驛站',pathId:'station-veranda',pixel:{x:1490,y:785},height:.35,approach:{x:1112,y:771,height:0}},
 {id:'fruition_valley',bookId:'four-fruits-ten-fetters',label:'四向四果花丘',pathId:'flower-climb',pixel:{x:263,y:158},height:2.10,approach:{x:242,y:295,height:.50}},
];
const heightProfiles={'town-south-stairs':[[431,1.60],[439,1.60],[475,1.42],[507,1.22],[525,1.08],[540,.90],[563,.75],[583,.60],[607,.45],[630,.30],[650,.20],[671,.15]],'palace-main-stairs':[[337,1.60],[311,2.00],[285,2.40],[259,2.80],[249,3.00],[244,3.10],[232,3.25]]};
const portals=[{id:'bamboo',label:'前往禪定竹林',routeId:'bamboo-west-exit',point:{x:20,y:618,height:.17},arrival:{x:95,y:554,height:.30},available:true}];
const data={version:'wisdom-city-3',width:2455,height:1001.25,artworkWidth:1964,artworkHeight:801,sourceScale:1.25,projection:{origin:{x:836,y:470.5},pixelsPerWorldUnit:24,pitch:Math.PI/4},footRadius:.20,speed:5.6,entryPixel:{x:803,y:823,height:0},routes,arches,plazas,floors,heightProfiles,solids,landmarks,portals,lakePolygon:[[355,323],[449,284],[590,286],[737,287],[929,284],[1055,287],[1050,357],[1105,429],[1204,509],[1188,621],[1111,672],[973,681],[871,695],[689,711],[504,714],[450,645],[474,572],[405,536],[305,505],[219,476],[219,421],[327,387]],notes:{art:'Approved wisdom capital with five visibly arched rear footbridges and an eastern shore path; six waterfalls remain background artwork.',lowerLeftConnector:'Main ring follows low flowered ground outside the court platform, which also has a public stair-to-arch crossing; the painting partly obscures this connector with flowers.',palace:'Public fountain loop and main stair landing only; no roof walking.'}};
function freeze(value){if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.freeze(value);for(const child of Object.values(value))freeze(child);}return value;}
export const WISDOM_GEOGRAPHY=freeze(data);
export const WISDOM_SCENE=Object.freeze({version:data.version,width:data.width,height:data.height,artworkWidth:data.artworkWidth,artworkHeight:data.artworkHeight,sourceScale:data.sourceScale,projection:data.projection,footRadius:data.footRadius,speed:data.speed});
