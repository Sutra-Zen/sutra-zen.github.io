// Full painted foot surfaces on the native1671×941 straight-exit plains.
// Every road uses its actual broad surface; guide lines grant no ground.
const SCALE=1.25;
export const EFFORT_HEIGHT_PROFILE_NATIVE=Object.freeze([
 [0,1.95],[100,1.95],[150,1.80],[220,1.60],[300,1.20],
 [380,1.00],[430,.85],[500,.65],[600,.55],[700,.35],[800,.10],[900,0],[941,0],
].map(p=>Object.freeze(p)));
export function effortHeightAtNativeY(y){
 if(!Number.isFinite(y))throw new TypeError('Native height coordinate must be finite.');
 const p=EFFORT_HEIGHT_PROFILE_NATIVE;
 if(y<=p[0][0])return p[0][1];
 for(let i=1;i<p.length;i++)if(y<=p[i][0]){const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);}
 return p.at(-1)[1];
}
const h=effortHeightAtNativeY;
const n=(id,x,y)=>({id,x:x*SCALE,y:y*SCALE,height:h(y)});
const poly=p=>p.map(([x,y])=>[x*SCALE,y*SCALE,h(y)]);
const surfaces=[],routes=[];
const floor=(id,pathId,p,kind='path')=>surfaces.push({id,pathId,kind,heightProfile:'plains-grade',polygon:poly(p)});
const route=(id,p,extra={})=>{const r={id,kind:'branch',transit:true,width:1,...extra,nodes:p.map(([x,y],i)=>n(id+'-'+i,x,y))};routes.push(r);return r;};
function strip(id,sections,{kind='path',routeId=id,guide=true}={}){
 for(let i=1;i<sections.length;i++){const a=sections[i-1],b=sections[i];floor(id+'-'+i,routeId,[[a[0],a[1]],[b[0],b[1]],[b[2],b[3]],[a[2],a[3]]],kind);}
 if(guide)route(routeId,sections.map(s=>[(s[0]+s[2])/2,(s[1]+s[3])/2]),{kind});
}

// Kerb-to-kerb broad east/west village road. Both outer connections now
// continue straight to the image edge instead of circling back around a field.
// The unchanged middle junction still meets the public wooden bridge street.
floor('east-west-painted-main-road','plains-main-road',[
 [0,227],[100,255],[200,284],[300,313],[400,341],[538,356],[640,365],
 [748,369],[794,364],[808,331],[913,351],[1015,374],[1130,378],
 [1240,379],[1343,370],[1450,366],[1560,361],[1671,357],
 [1671,410],[1560,416],[1450,422],[1343,423],[1270,427],
 [1140,434],[1010,426],[940,426],[906,436],[810,436],[775,424],
 [700,414],[610,412],[510,412],[420,407],[360,407],[310,395],
 [230,372],[180,342],[100,315],[0,285],
]);
route('plains-main-road',[
 [1580,405],[1430,395],[1270,402],[1140,406],
 [1020,401],[920,400],[850,400],[760,399],[640,394],[530,386],
 [420,382],[336,366],[260,332],[180,310],[100,288],
]);
// Broad dry junction north of the bridge gates, without assigning any field.
floor('central-farm-and-street-junction','farm-central-lane',[
 [793,281],[812,225],[844,234],[895,258],[903,281],[903,318],[918,352],[928,388],
 [924,425],[914,452],[802,452],[797,427],[785,401],[794,365],[805,331],
]);
route('farm-central-lane',[[850,400],[848,365],[849,334],[850,315],[859,290],[870,261]]);
strip('farm-north-access',[
 [845,255,895,268],[805,226,844,244],[799,196,830,204],
 [822,174,858,186],[873,145,899,163],
]);
// The narrow lanes pictured between the two western cultivated plots.
strip('farm-west-divider',[
 [805,221,817,245],[758,230,769,253],[692,229,702,251],
 [613,216,620,239],[535,202,543,225],[462,193,470,216],[421,185,430,207],
]);
// The eastern farm apron follows the visible lane below the seedling field.
strip('farm-east-divider',[
 [866,250,879,270],[926,217,937,241],[1019,203,1026,228],
 [1127,196,1135,220],[1214,189,1222,214],
]);
// Wooden street: the entire open central promenade and its southbound bridge
// remain public, even while one of its reading points is locked.
strip('wholesome-bridge-street',[
 [802,424,924,424],[804,460,942,460],[799,500,965,500],
 [779,540,981,540],[738,580,980,580],[684,620,956,620],
 [635,660,920,660],[601,700,884,700],[613,735,892,735],
 [635,770,905,770],[667,805,931,805],
],{kind:'boardwalk'});
route('bridge-street-approach',[[850,400],[863,424]]);
strip('south-peninsula-road',[
 [635,770,905,770],[667,805,931,805],[700,850,955,850],
 [744,900,998,900],[771,941,1040,941],
]);
// Optional painted shop forecourt strips stop at real posts/building bases.
floor('bridge-street-upper-open-square','wholesome-bridge-street',[
 [802,424],[924,424],[942,460],[965,500],[954,522],
 [794,522],[784,507],[798,484],
],'boardwalk');

const ellipse=(cx,cy,rx,ry,count=24)=>Array.from({length:count},(_,i)=>[
 SCALE*(cx+Math.cos(i/count*2*Math.PI)*rx),SCALE*(cy+Math.sin(i/count*2*Math.PI)*ry),h(cy+Math.sin(i/count*2*Math.PI)*ry),
]);
// Rounded dirt junctions and the rounded ends of the depicted farm lanes.
// These support the complete sole at guide ends without extending a guide
// outside the real painted ground, water banks or image edge.
for(const [id,x,y,rx,ry]of[
 ['farm-divider-junction',824,235,24,15],['farm-north-end',886,154,8,7],
 ['farm-west-end',425.5,196,7,6],['farm-east-end',1218,201.5,7,6],
])surfaces.push({id,pathId:'farm-central-lane',kind:'path',heightProfile:'plains-grade',polygon:ellipse(x,y,rx,ry)});
routes.find(r=>r.id==='farm-north-access').nodes=[[870,261],[824,235],[814.5,200],[840,180],[886,154]].map(([x,y],i)=>n('farm-north-access-'+i,x,y));
routes.find(r=>r.id==='farm-west-divider').nodes[0]=n('farm-west-divider-0',824,235);
routes.find(r=>r.id==='farm-east-divider').nodes[0]=n('farm-east-divider-0',870,261);
routes.find(r=>r.id==='south-peninsula-road').nodes.at(-1).y=933*SCALE;
routes.find(r=>r.id==='south-peninsula-road').nodes.at(-1).height=h(933);
const solids=[
 {id:'dark-soil-field',polygon:poly([[435,129],[724,120],[770,146],[773,199],[711,215],[636,223],[525,207],[436,185]])},
 {id:'pink-flower-field',polygon:poly([[450,257],[570,247],[690,269],[760,284],[749,320],[678,339],[545,333],[431,310]])},
 {id:'green-seedling-field',polygon:poly([[930,151],[1104,109],[1176,119],[1194,149],[1161,187],[1056,202],[958,208],[899,190]])},
 {id:'mature-flower-grain-field',polygon:poly([[1000,260],[1147,237],[1321,250],[1400,287],[1406,330],[1300,355],[1146,358],[984,329],[959,292]])},
 {id:'left-shop-row-interior',polygon:poly([[395,453],[760,441],[790,480],[782,511],[750,564],[689,623],[596,673],[392,668]])},
 {id:'right-shop-row-interior',polygon:poly([[981,451],[1210,471],[1320,520],[1300,632],[1105,665],[931,691],[924,660],[966,596],[982,544]])},
 {id:'south-left-lantern-stone-base',polygon:poly([[598,748],[633,745],[653,750],[657,768],[650,783],[622,795],[596,790]])},
 {id:'south-right-lantern-stone-base',polygon:poly([[868,747],[896,744],[914,752],[917,772],[909,789],[880,787],[865,770]])},
];
const landmark=(id,bookId,label,pathId,x,y,ax,ay,extra={})=>({id,bookId,label,pathId,pixel:{x:x*SCALE,y:y*SCALE},height:h(y),approach:{x:ax*SCALE,y:ay*SCALE,height:h(ay)},...extra});
const landmarks=[
 landmark('effort_garden','right-effort','四正勤花田','farm-central-lane',850,315,850,400),
 landmark('wholesome_lake','eightfold-path','十善業道街','wholesome-bridge-street',845,580,850,450,{aliasOf:'path_station'}),
];
const portal=(id,label,routeId,x,y,ax,ay,available)=>({id,label,routeId,point:{x:x*SCALE,y:y*SCALE,height:h(y)},arrival:{x:ax*SCALE,y:ay*SCALE,height:h(ay)},available});
const portals=[
 // Inset interaction feet keep the kitten on the picture and off side UI.
 // The near-side east foot turns left/up toward its safe inland landing.
 portal('bamboo','禪定竹林','plains-main-road',1580,405,1430,395,true),
 portal('sandsea','正念沙海','plains-main-road',100,288,260,332,true),
 portal('peninsula','八正道半島・四支廣場','south-peninsula-road',885,913,825,830,true),
];
const data={version:'peninsula-journey-1',width:2088.75,height:1176.25,artworkWidth:1671,artworkHeight:941,sourceScale:SCALE,
 projection:{origin:{x:1045,y:588.125},pixelsPerWorldUnit:24,pitch:Math.PI/4},footRadius:.20,speed:5.6,
 entryPixel:{...portals[0].arrival},routes,surfaces,solids,landmarks,portals,services:[],publicPrecincts:['effort_garden','wholesome_lake'],
 heightProfiles:{'plains-grade':EFFORT_HEIGHT_PROFILE_NATIVE.map(([v,height])=>[v*SCALE,height])},
 notes:{art:'Native1671×941 imagegen edit with straight outer exit roads. Interior structures were independently checked against the previous artwork; the edited pixels are not claimed identical.',support:'Full painted broad roads and middle wooden promenade only. Crops, shop interiors, river and stones grant no ground.',heights:'All floor pieces share the same continuous north/south grade so an overlap cannot create a height seam.',qualification:'Public through-roads never use reading locks. The two original book qualifications remain independent.'},
};
function freeze(v){if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.freeze(v);for(const c of Object.values(v))freeze(c);}return v;}
export const EFFORT_GEOGRAPHY=freeze(data);
export const EFFORT_SCENE=Object.freeze({version:data.version,width:data.width,height:data.height,artworkWidth:data.artworkWidth,artworkHeight:data.artworkHeight,sourceScale:SCALE,projection:data.projection,footRadius:data.footRadius,speed:data.speed});
