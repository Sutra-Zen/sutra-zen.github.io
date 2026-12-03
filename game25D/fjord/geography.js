// Connected native1671×941 painting. Two disconnected shore floors;
// water travel belongs to ferries and never grants walking support.
const SCALE=1.25;
export const FJORD_HEIGHT_PROFILES_NATIVE=Object.freeze({
 near:Object.freeze([[0,1.5],[350,1.2],[430,.70],[470,.45],[500,.30],[540,.32],[620,.40],[700,.35],[941,.20]].map(p=>Object.freeze(p))),
 far:Object.freeze([[0,2.4],[100,1.60],[160,.95],[200,.55],[240,.30],[300,.25],[941,.25]].map(p=>Object.freeze(p))),
});
export function fjordHeightAtNativeY(y,bank=y<350?'far':'near'){
 if(!Number.isFinite(y)||!Object.hasOwn(FJORD_HEIGHT_PROFILES_NATIVE,bank))throw new TypeError('A finite native height coordinate and known shore are required.');
 const p=FJORD_HEIGHT_PROFILES_NATIVE[bank];if(y<=p[0][0])return p[0][1];
 for(let i=1;i<p.length;i++)if(y<=p[i][0]){const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);}return p.at(-1)[1];
}
// The new native painting registers the near harbor one pixel west; the
// lighthouse and distant harbor retain their original native registration.
const h=fjordHeightAtNativeY,nativeX=(x,bank)=>bank==='near'&&x>=900?x-1:x,pixel=(x,y,bank)=>({x:nativeX(x,bank)*SCALE,y:y*SCALE,height:h(y,bank)}),poly=(p,bank)=>p.map(([x,y])=>[nativeX(x,bank)*SCALE,y*SCALE,h(y,bank)]);
const surfaces=[],routes=[];
const floor=(id,pathId,p,bank,kind='path')=>surfaces.push({id,pathId,bank,kind,heightProfile:bank+'-shore-grade',polygon:poly(p,bank)});
const route=(id,p,bank,kind='path')=>routes.push({id,bank,kind,transit:true,width:1,nodes:p.map(([x,y],i)=>({id:id+'-'+i,...pixel(x,y,bank)}))});
floor('near-full-painted-coastal-road','near-coastal-road',[
 [1672,444],[1560,453],[1450,458],[1360,476],[1290,493],[1230,526],
 [1205,565],[1170,606],[1110,638],[1030,660],[940,667],[850,653],[785,634],[742,615],
 [711,639],[749,680],[822,709],[912,725],[1010,723],[1105,707],[1185,681],
 [1251,641],[1290,590],[1335,542],[1435,527],[1550,503],[1672,489],
],'near');
floor('near-harbor-paved-apron','near-pier-walk',[
 [1022,392],[1090,389],[1140,396],[1190,407],[1280,410],[1390,430],
 [1467,452],[1474,499],[1395,526],[1285,548],[1200,552],[1120,525],
 [1037,502],[984,479],[961,452],[977,427],
],'near','quay');
floor('near-rear-pier-strip','near-pier-rear',[[1030,378],[1090,376],[1157,392],[1200,417],[1174,440],[1090,430],[1033,411]],'near','quay');
floor('lighthouse-dry-terrace','lighthouse-loop',[
 [489,612],[543,590],[615,589],[687,593],[748,615],[806,650],
 [810,683],[757,706],[676,715],[580,710],[512,688],[478,655],
],'near','terrace');
route('near-coastal-road',[[1580,490],[1430,480],[1300,510],[1240,560],[1180,630],[1100,665],[1000,690],[900,690],[800,680],[738,655]] ,'near');
route('near-pier-walk',[[1300,510],[1200,490],[1100,470],[1085,440],[1020,440],[1000,466]],'near','quay');
route('confidence-port-forecourt',[[1300,510],[1290,495],[1240,485],[1190,472]],'near','quay');
route('near-pier-rear',[[1200,490],[1165,487],[1125,470],[1130,430],[1100,410],[1060,403]],'near','quay');
route('lighthouse-loop',[[738,655],[753,692],[700,704],[640,700],[580,688],[510,659],[510,621],[550,595],[635,595],[700,607],[738,655]],'near','terrace');
// The distant harbor connects west to the peninsula through the painted stone
// ramp. This remains a separate bank: no dry polygon crosses the fjord.
floor('far-peninsula-coastal-ramp','far-peninsula-road',[
 [0,298],[62,291],[126,278],[177,258],[219,238],[266,219],[307,211],
 [322,229],[310,248],[283,267],[249,285],[216,306],[164,325],
 [108,335],[49,340],[0,340],
],'far','quay');
route('far-peninsula-road',[[32,315],[110,307],[186,284],[240,258],[292,236]],'far','quay');
floor('far-quay-front-square','far-harbor-quay',[
 [264,199],[339,196],[407,206],[470,211],[524,206],[572,216],
 [632,229],[673,252],[677,278],[646,288],[603,277],[551,267],
 [500,255],[444,246],[392,254],[343,269],[291,269],[257,247],
],'far','quay');
floor('far-east-dock-apron','far-east-pier',[[554,205],[650,197],[723,203],[794,210],[836,223],[832,238],[768,250],[710,257],[649,255],[601,239],[569,225]],'far','quay');
floor('far-central-gate-plaza','far-gate-walk',[[285,165],[343,153],[420,157],[483,169],[535,193],[548,217],[510,238],[451,234],[391,227],[331,216],[283,195]],'far','plaza');
floor('far-dock-stair-flight','far-quay-stairs',[[474,220],[535,215],[577,240],[618,260],[608,273],[554,262],[510,245],[480,234]],'far','stairs');
route('far-harbor-quay',[[585,260],[580,240],[530,236],[516,224],[458,221],[396,226],[341,242],[292,236]],'far','quay');
route('far-gate-walk',[[458,221],[406,213],[395,190],[381,173],[362,169]],'far','plaza');
route('far-east-pier',[[516,224],[527,239],[586,239],[620,231],[690,232],[732,232],[743,217],[780,217],[806,220],[822,224],[824,228]],'far','quay');
const ellipse=(x,y,rx,ry,count=24)=>Array.from({length:count},(_,i)=>[x+Math.cos(i/count*Math.PI*2)*rx,y+Math.sin(i/count*Math.PI*2)*ry]);
const solid=(id,p,bank,kind='stone')=>({id,bank,kind,polygon:poly(p,bank)});
const solids=[
 solid('lighthouse-stone-foundation',[[560,612],[653,610],[690,627],[692,654],[655,674],[574,675],[538,658],[537,635]],'near'),
 ...[['near-pier-west-stone-post',925,482,15,17],['near-pier-middle-stone-post',1046,515,26,25],['near-pier-front-stone-post',1100,545,25,27],['near-pier-east-rope-post',1224,535,24,25],['near-pier-rope-post-middle',1185,523,22,23]].map(([id,x,y,rx,ry])=>solid(id,ellipse(x,y,rx,ry),'near')),
 solid('near-pier-crate-cluster',[[1110,506],[1164,506],[1186,529],[1184,548],[1163,563],[1110,560],[1104,535]],'near'),
 solid('near-pavilion-front-bench',[[1195,443],[1261,448],[1268,462],[1257,476],[1193,464]],'near'),
 solid('near-pavilion-east-bench',[[1335,433],[1399,440],[1403,451],[1390,461],[1333,450]],'near'),
 ...[['near-pavilion-front-west-column',1170,450,17,11],['near-pavilion-front-east-column',1325,475,20,12],['near-pavilion-rear-west-column',1218,426,13,10],['near-pavilion-rear-east-column',1394,453,15,10]].map(([id,x,y,rx,ry])=>solid(id,ellipse(x,y,rx,ry),'near')),
 solid('near-grass-rock-bank',[[1345,543],[1391,536],[1426,553],[1446,573],[1420,592],[1383,587],[1340,568]],'near'),
 solid('near-pine-trunk',ellipse(1451,692,20,18),'near','tree'),
 solid('lighthouse-rear-pine-trunk',ellipse(481,587,13,12),'near','tree'),
 ...[['lighthouse-rail-west-post',493,641,8,8],['lighthouse-rail-south-post',707,678,8,8],['lighthouse-rail-east-post',785,652,8,8]].map(([id,x,y,rx,ry])=>solid(id,ellipse(x,y,rx,ry),'near')),
 solid('far-west-stall-stone-foot',[[141,228],[157,225],[174,234],[174,248],[156,253],[142,245]],'far'),
 solid('far-west-stall-crates',[[175,212],[216,214],[229,228],[216,241],[178,238]],'far'),
 solid('far-crane-west-foot',ellipse(763,233,10,7),'far'),
 solid('far-crane-east-foot',ellipse(806,232,12,7),'far'),
 solid('far-gate-west-foot',[[318,181],[342,181],[350,197],[341,206],[315,202]],'far'),
 solid('far-gate-east-foot',[[437,187],[466,188],[474,201],[462,210],[435,204]],'far'),
 solid('far-quay-lantern-base',ellipse(472,252,7,6),'far'),
 solid('far-quay-east-lantern-base',ellipse(555,257,7,6),'far'),
 solid('far-quay-crate-cluster',[[524,195],[555,194],[572,204],[566,220],[533,222]],'far'),
 solid('far-harbor-shed-interior',[[582,169],[732,164],[750,179],[749,202],[712,211],[594,205]],'far'),
];
const landmarks=[
 {id:'confidence_lagoon',bookId:'four-purities-six-recollections',label:'四不壞淨港',bank:'near',pathId:'confidence-port-forecourt',pixel:{x:1289*SCALE,y:495*SCALE},height:h(495,'near'),approach:pixel(1300,510,'near')},
 {id:'recollection_lighthouse',bookId:'four-purities-six-recollections',aliasOf:'confidence_lagoon',label:'六念燈塔',bank:'near',pathId:'lighthouse-loop',pixel:{x:738*SCALE,y:655*SCALE},height:h(655,'near'),approach:pixel(800,680,'near')},
];
const nearBoard=pixel(1000,466,'near'),farBoard=pixel(585,260,'far');
const waterNative=[[935,575],[850,575],[810,510],[800,450],[755,390],[650,390],[590,390],[555,375]];
const waterPoints=p=>p.map(([x,y])=>({x:x*SCALE,y:y*SCALE,height:0}));
const services=[
 {id:'faith-ferry',label:'搭船前往三十七道品海陸港',kind:'ferry',bank:'near',point:{...nearBoard},arrival:pixel(1100,470,'near'),available:true},
 {id:'harbor',label:'搭船返回四不壞淨港',kind:'ferry',bank:'far',point:{...farBoard},arrival:pixel(550,245,'far'),available:true},
];
const ferries=[
 {id:'faith-ferry',label:'前往三十七道品海陸港',kind:'ferry',fromBank:'near',toBank:'far',boardingPixel:{...nearBoard},arrivalPixel:{...farBoard},waterWaypoints:waterPoints(waterNative),available:true},
 {id:'harbor',label:'返回四不壞淨港',kind:'ferry',fromBank:'far',toBank:'near',boardingPixel:{...farBoard},arrivalPixel:{...nearBoard},waterWaypoints:waterPoints([...waterNative].reverse()),available:true},
];
const portals=[
 {id:'northsea',label:'北境之海',bank:'far',routeId:'far-harbor-quay',point:{...farBoard},arrival:pixel(550,245,'far'),available:true},
 {id:'sandsea',label:'正念沙海',bank:'near',routeId:'near-coastal-road',point:pixel(1580,490,'near'),arrival:pixel(1430,480,'near'),available:true},
 {id:'peninsula',label:'八正道半島',bank:'far',routeId:'far-peninsula-road',point:pixel(32,315,'far'),arrival:pixel(110,307,'far'),available:true},
];
const data={version:'peninsula-journey-1',width:2088.75,height:1176.25,artworkWidth:1671,artworkHeight:941,sourceScale:SCALE,projection:{origin:{x:1045,y:588.125},pixelsPerWorldUnit:24,pitch:Math.PI/4},footRadius:.20,speed:5.6,entryPixel:{...portals.find(p=>p.id==='sandsea').arrival},routes,surfaces,solids,landmarks,portals,services,ferries,waterHeight:0,publicPrecincts:['confidence_lagoon','recollection_lighthouse'],heightProfiles:Object.fromEntries(Object.entries(FJORD_HEIGHT_PROFILES_NATIVE).map(([bank,p])=>[bank+'-shore-grade',p.map(([v,height])=>[v*SCALE,height])])),notes:{art:'Author-approved connected1671×941 native painting; original fjord-region.png preserved. Near harbor registration is one native pixel west; lighthouse and far gate stay registered.',banks:'Near and far dry precincts are physically disconnected. Only authored ferry water waypoints cross the bay; water is never floor.',qualification:'The two original faith landmarks share one original book; harbor is an always-public ferry service, never another book.',heights:'Each shore has a separate continuous grade and low dock. Water remains at world height0. Ground feet, shadow and foreground use the same shore grade.',exits:'The eastern Sand Sea portal is on the near bank. The western Peninsula portal is on the distant bank and follows the broad attached coastal ramp into the harbor. Neither portal grants a dry crossing of the bay.'}};
function freeze(v){if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.freeze(v);for(const c of Object.values(v))freeze(c);}return v;}
export const FJORD_GEOGRAPHY=freeze(data);
export const FJORD_SCENE=Object.freeze({version:data.version,width:data.width,height:data.height,artworkWidth:data.artworkWidth,artworkHeight:data.artworkHeight,sourceScale:SCALE,projection:data.projection,footRadius:data.footRadius,speed:data.speed});
