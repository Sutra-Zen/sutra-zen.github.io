// Full-width foot surfaces on the unchanged native1964×801 wisdom painting.
// Northern wooden decks are registered separately by bridge-art.js (46px depth).
// The scene displays at1.25; heights stay in physical world units.
const SCALE=1.25,n=(id,x,y,height=0)=>({id,x:x*SCALE,y:y*SCALE,height});
const poly=p=>p.map(([x,y,h=0])=>[x*SCALE,y*SCALE,h]);
const surfaces=[],routes=[];
const route=(id,points,extra={})=>{const r={id,kind:'branch',transit:true,width:1,...extra,nodes:points.map((p,i)=>n(id+'-'+i,...p))};routes.push(r);return r;};
const floor=(id,pathId,points,extra={})=>surfaces.push({id,pathId,kind:'path',...extra,polygon:poly(points)});
function strip(id,pathId,sections,extra={}){for(let i=1;i<sections.length;i++){const a=sections[i-1],b=sections[i];floor(id+'-'+i,pathId,[[a[0],a[1],a[4]],[b[0],b[1],b[4]],[b[2],b[3],b[4]],[a[2],a[3],a[4]]],extra);}}
const ellipse=(cx,cy,rx,ry,h=0,count=36)=>Array.from({length:count},(_,i)=>[SCALE*(cx+Math.cos(i/count*Math.PI*2)*rx),SCALE*(cy+Math.sin(i/count*Math.PI*2)*ry),h]);
const loop=[
 [650,675,0],[430,675,0],[347,644,0],[313,602,.45],[288,580,.90],[225,512,.90],
 [175,512,.90],[150,504,.90],[120,498,.90],[90,503,.90],[80,518,.90],[60,500,.90],[50,470,.95],[35,435,.95],
 [55,405,.95],[55,375,.95],[35,340,.95],[30,320,.95],[70,295,.95],[130,270,.95],[210,245,.95],[300,225,.95],
 [348,211,.95],[385,211,.95],[425,211,.95],[450,211,.95],[478,211,.95],[514,211,.95],[554,211,.95],[576,211,.95],
 [598,211,.95],[635,211,.95],[675,211,.95],[687,211,.95],[699,211,.95],[739,211,.95],[781,211,.95],[793,211,.95],
 [805,211,.95],[840,211,.95],[880,211,.95],[925,216,.95],[945,232,1.10],[920,258,1.30],[895,285,1.50],[925,310,1.60],
 [985,320,1.60],[1000,340,1.60],[1080,350,1.60],[1080,375,1.60],[1075,410,1.40],[1050,445,1.10],[1050,485,.80],
 [1045,530,.50],[1010,575,.30],[960,615,.15],[850,650,0],[650,675,0],
];
route('lake-loop',loop,{kind:'loop',closed:true});
route('wheel-approach',[[650,675,0],[640,645,0],[638,615,0]]);
route('court-stairs',[[347,644,0],[313,602,.45],[288,580,.90],[225,512,.90]],{gateId:'dependent_origination_court',traversalOpen:true});
// The old route through the ruined arch is intentionally absent. The public
// crossing reaches the new painted west stair/landing outside all four columns.
route('court-west-stairs',[[225,512,.90],[175,512,.90],[150,504,.90],[120,498,.90],[90,503,.90],[80,518,.90],[60,500,.90],[50,470,.95]]);
route('court-west-lower-stairs',[[80,518,.90],[80,550,.65],[90,577,.30],[115,605,0],[170,650,0],[250,690,0]]);
route('bamboo-west-exit',[[430,675,0],[250,690,0],[160,705,0],[85,737,0],[24,765,0]]);
route('lake-observation-bay',[[300,225,.95],[315,226,.95]]);
route('waterfall-observation-bay',[[793,214,.95],[790,218,.95]]);
route('flower-climb',[[210,245,.95],[175,222,1.10],[145,205,1.30],[150,188,1.45],[195,170,1.65],[237,150,1.85],[245,132,2.05],[220,114,2.10],[190,111,2.10]],{gateId:'fruition_valley',transit:false});
route('station-veranda',[[1090,655,0],[1160,655,0],[1182,637,.20],[1230,618,.35],[1260,625,.35]],{gateId:'path_station',transit:false});
route('station-approach-road',[[1010,575,.30],[1090,655,0]]);
route('station-south-apron',[[1090,655,0],[1160,673,0],[1260,682,0],[1365,676,0],[1445,655,0]]);
route('station-peninsula-link',[[1260,682,0],[1160,700,0],[1100,715,0],[1060,730,0],[1030,750,0],[1010,780,0]]);
route('fountain-public-loop',[[985,320,1.60],[1025,293,1.60],[1090,278,1.60],[1165,281,1.60],[1210,302,1.60],[1215,332,1.60],[1160,355,1.60],[1080,350,1.60],[1020,350,1.60],[985,320,1.60]],{kind:'loop',closed:true});
route('palace-main-stairs',[[1090,278,1.60],[1115,260,2],[1132,240,2.35],[1147,220,2.70],[1175,202,3.10]]);
route('city-service-walk',[[1090,278,1.60],[1115,260,2]]);
route('east-coast-link',[[1445,655,0],[1490,637,0],[1482,600,.12],[1483,560,.22],[1500,520,.35],[1560,483,.45],[1630,466,.45]]);
route('coastal-upper-promenade',[[1630,466,.45],[1540,460,.45],[1515,425,.65],[1475,392,.85],[1445,365,1.05],[1445,342,1.25],[1460,325,1.40],[1495,307,1.55],[1520,280,1.75],[1535,258,1.90],[1565,235,2.10],[1615,220,2.10],[1655,190,2.10],[1660,178,2.10]]);
route('coast-to-beach-stairs',[[1445,655,0],[1490,637,0],[1510,663,0],[1520,678,-.35],[1510,693,-.70],[1500,704,-.70]]);
// Wide foreground square and its unambiguous lower-left bamboo road.
floor('front-square','lake-loop',[[110,620,0],[180,605,0],[280,620,0],[390,628,0],[450,605,0],[525,580,0],[650,580,0],[760,605,0],[850,620,0],[970,575,.30],[1040,520,.50],[1090,550,.30],[1080,600,.15],[1120,640,0],[1260,670,0],[1250,700,0],[1130,740,0],[1050,801,0],[920,801,0],[1000,735,0],[1000,710,0],[900,690,0],[750,715,0],[550,720,0],[380,690,0],[270,690,0],[170,720,0],[115,745,0],[60,780,0],[20,801,0],[0,801,0],[0,725,0],[90,680,0],[135,660,0]]);
floor('wheel-front-court','wheel-approach',ellipse(640,615,126,42,0).map(([x,y,h])=>[x/SCALE,y/SCALE,h]),{kind:'plaza'});
strip('bamboo-road','bamboo-west-exit',[[430,644,430,702,0],[250,657,250,723,0],[153,675,168,737,0],[70,710,100,765,0],[8,741,40,790,0]]);
// Full lake-facing promenade, clear of the station roof and its veranda.
floor('east-lake-wide-promenade','lake-loop',[[760,605,0],[870,570,.10],[950,530,.30],[1000,490,.50],[1000,458,.70],[960,443,1],[950,420,1.20],[970,395,1.40],[1000,370,1.60],[1040,364,1.60],[1110,364,1.60],[1110,390,1.40],[1085,430,1.10],[1090,470,.80],[1100,500,.60],[1120,535,.45],[1100,580,.25],[1020,620,.10],[900,650,0],[810,660,0]],{heightProfile:'south-town-grade'});
floor('fountain-public-plaza','fountain-public-loop',[[845,290,1.60],[875,270,1.60],[940,270,1.60],[1000,275,1.60],[1050,265,1.60],[1110,270,1.60],[1180,275,1.60],[1240,290,1.60],[1250,330,1.60],[1195,360,1.60],[1120,370,1.60],[1040,375,1.60],[950,365,1.60],[875,335,1.60]],{kind:'plaza'});
floor('north-city-west-stairs','lake-loop',[[870,185,.95],[931,185,.95],[976,205,1],[970,232,1.10],[950,262,1.30],[943,286,1.50],[982,298,1.60],[968,326,1.60],[897,320,1.60],[860,295,1.45],[868,270,1.30],[893,245,1.15],[925,220,.95],[892,213,.95],[870,213,.95]],{kind:'stairs',heightProfile:'north-town-grade'});
floor('palace-full-width-stairs','palace-main-stairs',[[1054,280,1.60],[1114,285,1.60],[1206,206,3.10],[1196,189,3.20],[1142,190,3.20],[1107,217,2.70],[1079,246,2.20]],{kind:'stairs',heightProfile:'palace-grade'});
// The circular court stays publicly traversable; only its original reading
// eligibility is locked. Its stone markers remain individual solid bases.
surfaces.push({id:'court-platform',pathId:'court-stairs',kind:'plaza',polygon:ellipse(225,512,145,57,.90)});
strip('court-front-steps','court-stairs',[[250,568,321,568,.90],[272,604,356,601,.45],[302,648,393,641,0]],{kind:'stairs',heightProfile:'court-front-grade'});
strip('court-west-link','court-west-stairs',[[175,499,175,529,.90],[113,500,113,535,.90],[72,498,88,536,.90],[34,491,86,509,.90]],{kind:'plaza'});
strip('court-west-lower','court-west-lower-stairs',[[35,500,105,500,.90],[42,534,118,534,.90],[52,565,132,565,.45],[75,602,153,603,0],[134,632,202,666,0],[220,658,280,722,0]],{kind:'stairs',heightProfile:'court-west-grade'});
// All western curves use their complete kerb-to-kerb painted width.
strip('west-shore-road','lake-loop',[[20,496,103,510,.90],[15,465,91,475,.95],[8,432,75,438,.95],[15,400,91,410,.95],[22,368,88,382,.95],[5,336,75,344,.95],[5,312,65,328,.95],[48,280,91,310,.95],[115,252,145,288,.95],[197,228,223,262,.95],[286,209,314,241,.95],[335,185,365,215,.95]]);
for(const [i,[x,y,rx,ry]]of [[35,435,32,18],[55,405,32,18],[55,375,30,18],[35,340,30,19],[30,320,27,18],[70,295,25,20],[130,270,25,19],[210,245,25,18],[300,225,27,18]].entries())surfaces.push({id:'west-road-turn-'+i,pathId:'lake-loop',kind:'path',polygon:ellipse(x,y,rx,ry,.95)});
// Flat plank decks with no rails/posts: the full painted 46-native-pixel
// depth is physical floor. Both ends and all four stone pads share height.95.
const bridges=[
 {id:'rear-bridge-1',sections:[[348,188,348,234,.95],[385,188,385,234,.95],[425,188,425,234,.95]]},
 {id:'rear-bridge-2',sections:[[478,188,478,234,.95],[514,188,514,234,.95],[554,188,554,234,.95]]},
 {id:'rear-bridge-3',sections:[[598,188,598,234,.95],[635,188,635,234,.95],[675,188,675,234,.95]]},
 {id:'rear-bridge-4',sections:[[699,188,699,234,.95],[739,188,739,234,.95],[781,188,781,234,.95]]},
 {id:'rear-bridge-5',sections:[[805,188,805,234,.95],[840,188,840,234,.95],[880,188,880,234,.95]]},
];
for(const b of bridges)strip(b.id,'lake-loop',b.sections,{kind:'bridge'});
strip('north-landing-1','lake-loop',[[425,188,425,234,.95],[450,188,450,234,.95],[478,188,478,234,.95]]);
strip('north-landing-2','lake-loop',[[554,188,554,234,.95],[576,188,576,234,.95],[598,188,598,234,.95]]);
strip('north-landing-3','lake-loop',[[675,188,675,234,.95],[687,188,687,234,.95],[699,188,699,234,.95]]);
strip('north-landing-4','lake-loop',[[781,188,781,234,.95],[793,188,793,234,.95],[805,188,805,234,.95]]);
// Broad existing east-bank paving joins the flat fifth deck without leaving
// the last foot-circle balanced on the old213px shore edge.
floor('north-bridge-east-apron','lake-loop',[[870,188,.95],[918,188,.95],[942,206,.95],[937,225,.95],[915,230,.95],[880,234,.95]],{kind:'plaza',heightProfile:'north-town-grade'});
// Optional final flower walk and the station's interior keep their old gates.
strip('flower-stair','flower-climb',[[197,228,223,262,.95],[165,210,187,234,1.10],[132,196,158,214,1.30],[136,180,165,195,1.45],[184,160,206,182,1.65],[225,140,250,160,1.85],[231,124,258,141,2.05],[211,103,228,128,2.10],[178,101,203,121,2.10]],{kind:'stairs',gateId:'fruition_valley',heightProfile:'flower-grade'});
strip('station-front-steps','station-veranda',[[1090,635,1090,677,0],[1160,634,1160,678,0],[1170,627,1195,648,.20],[1210,615,1230,637,.35],[1250,614,1270,637,.35]],{kind:'stairs',gateId:'path_station'});
floor('station-inner-veranda','station-veranda',[[1170,610,.35],[1230,596,.35],[1352,602,.35],[1390,620,.35],[1371,638,.35],[1230,646,.35],[1174,638,.35]],{kind:'veranda',gateId:'path_station'});
strip('station-public-frontage','station-south-apron',[[1090,635,1090,684,0],[1160,648,1160,697,0],[1260,657,1260,705,0],[1365,653,1365,698,0],[1445,632,1445,676,0]],{kind:'plaza'});
// Coast routes retain actual broad steps/landings; ocean and roof are absent.
strip('east-coast-stairs','east-coast-link',[[1445,632,1445,676,0],[1471,621,1510,651,0],[1462,587,1501,615,.12],[1464,545,1501,575,.22],[1482,507,1520,535,.35],[1540,467,1580,499,.45],[1610,449,1650,483,.45]],{kind:'stairs',heightProfile:'coast-grade'});
surfaces.push({id:'ocean-overlook-platform',pathId:'east-coast-link',kind:'plaza',polygon:ellipse(1630,466,78,24,.45)});
strip('upper-coastal-road','coastal-upper-promenade',[[1610,449,1650,483,.45],[1520,444,1560,478,.45],[1493,412,1536,438,.65],[1455,382,1496,405,.85],[1427,353,1466,378,1.05],[1425,330,1467,353,1.25],[1440,313,1480,338,1.40],[1474,294,1516,320,1.55],[1498,268,1543,291,1.75],[1514,246,1559,271,1.90],[1544,223,1586,248,2.10],[1595,207,1635,233,2.10],[1639,179,1673,202,2.10],[1647,162,1675,191,2.10]],{kind:'stairs',heightProfile:'upper-coast-grade'});
surfaces.push({id:'flower-lower-turn',pathId:'flower-climb',kind:'stairs',gateId:'fruition_valley',heightProfile:'flower-grade',polygon:ellipse(145,205,26,21,1.30)});
floor('station-step-turning-landing','station-veranda',[[1140,638,0],[1170,623,.20],[1205,624,.35],[1215,640,.35],[1195,661,.10],[1155,669,0]],{kind:'stairs',gateId:'path_station'});
surfaces.push({id:'coast-west-turn-landing',pathId:'coastal-upper-promenade',kind:'plaza',heightProfile:'upper-coast-grade',polygon:ellipse(1540,460,29,22,.45)});
surfaces.push({id:'court-front-mouth',pathId:'court-stairs',kind:'stairs',heightProfile:'court-front-grade',polygon:ellipse(286,576,51,20,.90)});
surfaces.push({id:'north-city-turn-landing',pathId:'lake-loop',kind:'plaza',heightProfile:'north-town-grade',polygon:ellipse(925,216,29,19,.95)});
for(const [i,[x,y]]of [[150,188],[195,170],[237,150],[245,132],[220,114]].entries())surfaces.push({id:'flower-hairpin-'+i,pathId:'flower-climb',kind:'stairs',gateId:'fruition_valley',heightProfile:'flower-grade',polygon:ellipse(x,y,22,17,2.10)});
surfaces.push({id:'coast-middle-turn-landing',pathId:'coastal-upper-promenade',kind:'stairs',heightProfile:'upper-coast-grade',polygon:ellipse(1515,425,28,21,.65)});
surfaces.push({id:'coast-last-lookout',pathId:'coastal-upper-promenade',kind:'plaza',heightProfile:'upper-coast-grade',polygon:ellipse(1660,178,19,14,2.10)});
surfaces.push({id:'coast-south-flight-landing',pathId:'coastal-upper-promenade',kind:'stairs',heightProfile:'upper-coast-grade',polygon:ellipse(1475,392,28,21,.85)});
surfaces.push({id:'coast-long-flight-landing',pathId:'coastal-upper-promenade',kind:'stairs',heightProfile:'upper-coast-grade',polygon:ellipse(1505,410,30,23,.75)});
strip('beach-descending-wide-stairs','coast-to-beach-stairs',[[1485,655,1540,655,0],[1488,663,1542,663,0],[1485,678,1535,678,-.35],[1480,693,1524,693,-.70],[1484,704,1517,704,-.70],[1488,713,1510,713,-.70]],{kind:'stairs',heightProfile:'beach-grade'});
floor('beach-upper-flat-landing','coast-to-beach-stairs',[[1438,640,0],[1495,610,0],[1530,630,0],[1540,652,0],[1530,660,0],[1490,660,0],[1438,670,0]],{kind:'plaza'});
const solids=[
 {id:'beach-foreground-boulder',height:-.70,polygon:ellipse(1486,726,20,12,-.70,24)},
 {id:'wheel-plinth',height:0,polygon:poly([[582,556,0],[602,540,0],[660,541,0],[686,558,0],[678,580,0],[592,579,0]])},
 {id:'column-left-front-base',height:0,polygon:ellipse(480,631,17,9,0,24)},
 {id:'column-left-rear-base',height:0,polygon:ellipse(519,578,15,8,0,24)},
 {id:'column-right-rear-base',height:0,polygon:ellipse(760,586,15,8,0,24)},
 {id:'fountain-basin',height:1.60,polygon:ellipse(1112,314,58,25,1.60)},
 ...[[1148,616],[1169,594],[1218,632],[1247,596],[1283,625],[1325,588],[1357,584],[1435,594]].map(([x,y],i)=>({id:'station-column-'+i,height:.35,polygon:ellipse(x,y,4.5,3.5,.35,20)})),
 ...[[150,484],[196,472],[254,471],[303,486],[336,510],[337,545],[294,564],[234,573],[171,566],[132,549],[121,520]].map(([x,y],i)=>({id:'court-marker-'+i,height:.90,polygon:ellipse(x,y,8,6,.90,20)})),
];
const heightProfiles={
 'south-town-grade':[[364,1.60],[375,1.60],[410,1.40],[445,1.10],[485,.80],[530,.50],[575,.30],[615,.15],[650,0]],
 'north-town-grade':[[185,.95],[220,.95],[232,1.10],[258,1.30],[285,1.50],[310,1.60],[326,1.60]],
 'palace-grade':[[189,3.20],[202,3.10],[220,2.70],[240,2.35],[260,2],[278,1.60],[285,1.60]],
 'court-front-grade':[[568,.90],[580,.90],[602,.45],[644,0],[655,0]],
 'court-west-grade':[[491,.90],[534,.90],[565,.45],[602,0],[666,0]],
 'flower-grade':[[100,2.10],[120,2.10],[140,1.95],[160,1.75],[180,1.50],[200,1.30],[222,1.10],[245,.95],[265,.95]],
 'coast-grade':[[449,.45],[483,.45],[520,.35],[560,.22],[600,.12],[637,0],[676,0]],
 'upper-coast-grade':[[162,2.10],[223,2.10],[246,1.90],[268,1.75],[294,1.55],[313,1.40],[330,1.25],[353,1.05],[382,.85],[412,.65],[444,.45],[483,.45]],
 'station-grade':[[584,.35],[635,.35],[648,0],[678,0]],
 'beach-grade':[[610,0],[655,0],[663,0],[678,-.35],[693,-.70],[713,-.70]],
};
for(const s of surfaces)if(['front-square','east-lake-wide-promenade'].includes(s.id)){s.heightProfile='south-town-grade';s.heightBase=0;s.heightMinX=760*SCALE;s.heightBlendX=[760*SCALE,850*SCALE];}
for(const s of surfaces)if(['fountain-public-plaza','palace-full-width-stairs'].includes(s.id)){s.heightProfile='palace-grade';s.heightBase=1.60;s.heightMinX=1000*SCALE;s.heightBlendX=[1000*SCALE,1080*SCALE];}
for(const k of Object.keys(heightProfiles))heightProfiles[k]=heightProfiles[k].map(([v,h])=>[v*SCALE,h]);
for(const s of surfaces)if(s.pathId==='station-veranda'){s.heightProfile='station-grade';s.polygon=s.polygon.map(([x,y])=>[x,y,Math.max(0,Math.min(.35,(648-y/SCALE)/13*.35))]);}
surfaces.push({id:'flower-upper-lookout',pathId:'flower-climb',kind:'plaza',gateId:'fruition_valley',heightProfile:'flower-grade',polygon:ellipse(190,111,21,15,2.10)});
const landmark=(id,bookId,label,pathId,x,y,height,ax,ay,ah)=>({id,bookId,label,pathId,pixel:{x:x*SCALE,y:y*SCALE},height,approach:{x:ax*SCALE,y:ay*SCALE,height:ah}});
const landmarks=[
 landmark('truth_wheel_ruin','four-truths','四聖諦法輪遺跡','wheel-approach',638,615,0,650,675,0),
 landmark('aggregates_lake','five-aggregates','苦諦五陰湖','lake-observation-bay',315,226,.95,300,225,.95),
 landmark('senses_lake','six-senses','苦諦六處瀑布','waterfall-observation-bay',790,218,.95,793,214,.95),
 landmark('dependent_origination_court','twelve-links','集諦十二因緣輪庭','court-stairs',225,512,.90,347,644,0),
 landmark('path_station','eightfold-path','道諦八正道驛站','station-veranda',1260,625,.35,1090,655,0),
 landmark('fruition_valley','four-fruits-ten-fetters','四向四果花丘','flower-climb',190,111,2.10,210,245,.95),
];
const portals=[
 {id:'bamboo',label:'前往禪定竹林',routeId:'bamboo-west-exit',point:{x:24*SCALE,y:765*SCALE,height:0},arrival:{x:200*SCALE,y:690*SCALE,height:0},available:true},
 {id:'peninsula',label:'八正道半島',routeId:'station-peninsula-link',point:{x:1010*SCALE,y:780*SCALE,height:0},arrival:{x:1100*SCALE,y:715*SCALE,height:0},available:true},
];
const services=[{id:'city',label:'小貓的心靈城池',routeId:'city-service-walk',pathId:'city-service-walk',point:{x:1115*SCALE,y:260*SCALE,height:2},labelPoint:{x:1132*SCALE,y:240*SCALE,height:2.35},arrival:{x:1090*SCALE,y:278*SCALE,height:1.60},alwaysLabel:true,interactionSurfaceIds:['fountain-public-plaza','palace-full-width-stairs'],available:true}];
const data={version:'continuous-painted-1',width:2455,height:1001.25,artworkWidth:1964,artworkHeight:801,sourceScale:SCALE,projection:{origin:{x:836,y:470.5},pixelsPerWorldUnit:24,pitch:Math.PI/4},footRadius:.20,speed:5.6,entryPixel:{x:650*SCALE,y:675*SCALE,height:0},routes,surfaces,solids,heightProfiles,profileAxes:{},landmarks,portals,services,publicPrecincts:['dependent_origination_court'],arches:bridges.map(b=>({id:b.id,kind:'painted-flat-wooden-deck',nativeDepth:46,handrails:false})),lakePolygon:poly([[210,270],[310,240],[460,236],[700,238],[870,235],[870,300],[935,350],[975,400],[950,450],[975,490],[895,530],[755,570],[630,570],[500,565],[400,560],[375,520],[330,480],[270,445],[215,410],[180,370],[150,325]]).map(([x,y])=>[x,y]),notes:{art:'The approved map stays unchanged; nine separately registered wooden-deck and landing patches provide the widened north route. No invisible centre corridor grants support.',court:'Public west stair joins the broad western shore road. Ruined arch passage is removed.',service:'City is a public service access, not a book or canonical teaching relation.',peninsula:'The station apron follows existing supported foreground paving to the lower-edge peninsula exit; no floor was added.'}};
function freeze(v){if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.freeze(v);for(const c of Object.values(v))freeze(c);}return v;}
export const WISDOM_GEOGRAPHY=freeze(data);
export const WISDOM_SCENE=Object.freeze({version:data.version,width:data.width,height:data.height,artworkWidth:data.artworkWidth,artworkHeight:data.artworkHeight,sourceScale:data.sourceScale,projection:data.projection,footRadius:data.footRadius,speed:data.speed});
