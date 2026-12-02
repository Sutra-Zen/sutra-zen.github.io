// Native1672×941 painted Sand Sea. Full dry surfaces own physical support;
// routes only guide navigation and never grant floor through water or stone.
const SCALE=1.25;
export const SANDSEA_HEIGHT_PROFILE_NATIVE=Object.freeze([
 [0,2],[180,1.65],[300,1.30],[380,1.08],[460,.86],
 [540,.64],[620,.42],[700,.25],[820,.10],[941,0],
].map(p=>Object.freeze(p)));
export function sandseaHeightAtNativeY(y){
 if(!Number.isFinite(y))throw new TypeError('Native height coordinate must be finite.');
 const p=SANDSEA_HEIGHT_PROFILE_NATIVE;if(y<=p[0][0])return p[0][1];
 for(let i=1;i<p.length;i++)if(y<=p[i][0]){const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);}
 return p.at(-1)[1];
}
const h=sandseaHeightAtNativeY,poly=p=>p.map(([x,y])=>[x*SCALE,y*SCALE,h(y)]);
const surfaces=[],routes=[];
const floor=(id,pathId,p,kind='path')=>surfaces.push({id,pathId,kind,heightProfile:'sandsea-grade',polygon:poly(p)});
const route=(id,p,kind='path')=>routes.push({id,kind,transit:true,width:1,nodes:p.map(([x,y],i)=>({id:id+'-'+i,x:x*SCALE,y:y*SCALE,height:h(y)}))});
floor('full-width-east-west-stone-road','sandsea-main-road',[
 [0,368],[100,387],[230,415],[420,462],[610,509],[800,548],
 [1040,580],[1220,588],[1400,572],[1560,543],[1672,538],
 [1672,614],[1560,640],[1400,663],[1220,679],[1080,679],
 [920,668],[730,643],[600,620],[420,577],[300,548],[200,512],[100,481],[0,452],
]);
route('sandsea-main-road',[[1580,611],[1430,599],[1280,628],[1130,631],[970,620],[810,595],[650,561],[490,519],[340,477],[190,433],[80,409]]);
// Sand aprons around the four mirrors: only their small feet and nearby
// fallen columns are solid. Their tall glass faces are foreground, not walls.
floor('mirrors-north-dry-apron','mirror-north-loop',[
 [90,274],[165,241],[270,230],[385,250],[540,275],[614,310],
 [641,371],[668,470],[651,536],[550,528],[425,495],[255,451],[135,415],[85,339],
],'sand');
floor('mirrors-south-dry-apron','mirror-south-loop',[
 [82,455],[205,458],[330,491],[470,535],[588,577],[632,630],
 [602,692],[535,718],[405,730],[293,727],[182,706],[96,688],[68,590],
],'sand');
route('mirror-north-loop',[[650,561],[612,490],[600,420],[610,345],[565,308],[430,290],[365,305],[300,300],[180,285],[155,340],[150,390],[190,433]]);
route('mirror-south-loop',[[490,519],[595,583],[600,650],[554,700],[420,697],[350,690],[235,693],[130,680],[100,640],[110,555],[190,500],[190,433]]);
route('mirror-centre-view',[[340,477],[370,445],[370,405]]);
route('mirror-south-gap',[[340,477],[367,540],[367,610],[375,650],[375,690],[420,697]]);
// The shaded oasis is a continuous dry precinct around a genuinely blocked
// freshwater basin. North/east approaches connect the steps to the broad road.
floor('oasis-shaded-dry-grounds','oasis-ring',[
 [621,465],[641,352],[734,301],[913,286],[1040,285],
 [1215,308],[1345,331],[1415,423],[1441,515],[1385,576],
 [1240,596],[1040,581],[852,563],[711,537],
],'grass');
floor('oasis-east-sandy-approach','oasis-east-path',[
 [1340,365],[1390,386],[1445,445],[1478,489],[1500,535],
 [1460,592],[1390,625],[1315,619],[1320,570],[1370,521],[1375,460],[1335,411],
],'sand');
route('oasis-east-path',[[1430,607],[1442,548],[1424,490],[1390,435],[1330,382],[1265,350],[1265,330],[1185,320],[1115,336]]);
route('oasis-front-path',[[1130,631],[1100,579],[1055,536],[1010,519],[951,519],[900,510],[847,507],[792,520],[780,540],[711,540],[650,561]]);
route('oasis-story-approach',[[810,595],[830,578]]);
route('oasis-west-path',[[711,510],[644,473],[630,416],[650,361],[722,328],[777,329],[812,331],[870,316],[950,311],[1030,320],[1115,336]]);
route('oasis-east-bank',[[1055,536],[1178,534],[1300,548],[1385,558],[1400,510],[1330,441],[1310,400],[1265,350]]);
const ellipse=(x,y,rx,ry,count=24)=>Array.from({length:count},(_,i)=>[x+Math.cos(i/count*Math.PI*2)*rx,y+Math.sin(i/count*Math.PI*2)*ry]);
const solid=(id,p,kind='stone')=>({id,kind,polygon:poly(p)});
const solids=[
 solid('oasis-freshwater-basin',[[848,350],[900,343],[956,350],[1005,355],[1030,372],[1102,380],[1168,400],[1197,437],[1185,463],[1144,487],[1086,503],[1014,495],[966,479],[927,457],[879,446],[850,423],[837,391]],'water'),
 solid('mirror-north-west-plinth',[[216,368],[334,368],[347,383],[340,395],[216,397],[204,386]]),
 solid('mirror-north-east-plinth',[[407,370],[539,368],[552,381],[540,393],[404,392],[397,382]]),
 solid('mirror-south-west-plinth',[[174,637],[323,635],[333,651],[323,668],[175,669],[165,657]]),
 solid('mirror-south-east-plinth',[[401,639],[554,639],[567,655],[556,678],[400,675],[390,657]]),
 ...[['mirror-nw-column-west',192,370,15,20],['mirror-nw-column-east',377,366,12,16],['mirror-ne-column-east',551,371,11,15],['mirror-sw-column-west',133,631,16,20],['mirror-sw-column-east',347,648,14,20],['mirror-se-column-east',579,638,12,17]].map(([id,x,y,rx,ry])=>solid(id,ellipse(x,y,rx,ry))),
 ...[['oasis-west-palm-foot',695,449,16,12],['oasis-middle-palm-west-foot',823,472,15,11],['oasis-middle-palm-east-foot',899,473,15,11],['oasis-east-palm-foot',1257,515,17,12]].map(([id,x,y,rx,ry])=>solid(id,ellipse(x,y,rx,ry),'palm')),
 solid('oasis-west-low-seat',[[712,391],[789,390],[803,405],[794,424],[714,427],[705,411]]),
 solid('oasis-east-low-seat',[[1165,451],[1215,448],[1235,461],[1230,481],[1163,484],[1154,469]]),
 solid('oasis-north-east-seat',[[1175,355],[1226,350],[1247,362],[1241,377],[1180,379],[1169,367]]),
 solid('pavilion-rear-bench',[[1077,292],[1138,293],[1148,304],[1134,313],[1074,308]]),
 solid('pavilion-front-post-west',ellipse(1069,311,5,5)),
 solid('pavilion-front-post-east',ellipse(1150,317,5,5)),
 solid('oasis-south-west-boulder',ellipse(746,512,28,14)),
 solid('oasis-south-middle-boulder',ellipse(957,549,25,13)),
 solid('oasis-south-east-boulder',ellipse(1348,525,28,18)),
 solid('east-desert-rock-bank',[[1481,465],[1533,453],[1572,469],[1582,495],[1558,511],[1515,511],[1475,493]]),
];
const landmark=(id,label,pathId,x,y,ax,ay,extra={})=>({id,bookId:'mindfulness',label,pathId,pixel:{x:x*SCALE,y:y*SCALE},height:h(y),approach:{x:ax*SCALE,y:ay*SCALE,height:h(ay)},...extra});
const landmarks=[
 landmark('mindfulness_pavilion','四念處綠洲','oasis-story-approach',830,578,970,620),
 landmark('inversion_grove','四顛倒古鏡群','mirror-centre-view',370,445,490,519,{aliasOf:'mindfulness_pavilion'}),
];
const portal=(id,label,x,y,ax,ay,available)=>({id,label,routeId:'sandsea-main-road',point:{x:x*SCALE,y:y*SCALE,height:h(y)},arrival:{x:ax*SCALE,y:ay*SCALE,height:h(ay)},available});
const portals=[portal('effort','精進平原',1580,611,1430,599,true),portal('fjord','淨信峽灣',80,409,240,448,true)];
const data={version:'faith-fjord-1',width:2090,height:1176.25,artworkWidth:1672,artworkHeight:941,sourceScale:SCALE,
 projection:{origin:{x:1045,y:588.125},pixelsPerWorldUnit:24,pitch:Math.PI/4},footRadius:.20,speed:5.6,
 entryPixel:{...portals[0].arrival},routes,surfaces,solids,landmarks,portals,services:[],publicPrecincts:['mindfulness_pavilion','inversion_grove'],
 heightProfiles:{'sandsea-grade':SANDSEA_HEIGHT_PROFILE_NATIVE.map(([v,height])=>[v*SCALE,height])},
 notes:{art:'Production native1672×941 sand-sea-region.png without baked travellers or literal mirror stories. Original concept and edit provenance are retained separately.',support:'The entire broad main road and clear dry mirror/oasis precincts are public. Fresh water, plinths, columns, palm feet, benches and visible rock bases remain physical obstructions.',heights:'All connected dry surfaces share one continuous north/south grade. Projected feet, foreground depth and shadow use the same physical height.',qualification:'Both original mindfulness landmarks share the existing book qualification. Exploration never grants reading or completion.',exits:'Only the east Effort connection is available. Western Fjord road is reserved, with no upper/lower exit.'},
};
function freeze(v){if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.freeze(v);for(const c of Object.values(v))freeze(c);}return v;}
export const SANDSEA_GEOGRAPHY=freeze(data);
export const SANDSEA_SCENE=Object.freeze({version:data.version,width:data.width,height:data.height,artworkWidth:data.artworkWidth,artworkHeight:data.artworkHeight,sourceScale:SCALE,projection:data.projection,footRadius:data.footRadius,speed:data.speed});
