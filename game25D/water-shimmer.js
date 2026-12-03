import {NORTHSEA_WATER_LAYOUT} from './northsea/water-layout.js?v=northern-sea-row-2';
// Soft, visible water highlights on the three regional paintings. No scene,
// animation loop, timers, reading state or save writes are created here.
const STYLE_URL=new URL('./water-shimmer.css?v=effort-plains-1',import.meta.url).href;
const REGIONS={
 northsea:NORTHSEA_WATER_LAYOUT,
 wisdom:{width:1964,height:801,seed:371241,areas:[
  {id:'main-lake',count:28,polygon:[[360,270],[700,260],[760,285],[735,315],[805,345],[850,365],[855,420],[810,445],[735,455],[650,445],[600,430],[540,425],[490,430],[450,430],[410,410],[380,380],[350,340]],exclude:[[[315,264],[397,268],[414,283],[409,299],[373,303],[349,323],[325,327]],[[575,309],[628,302],[672,306],[714,304],[742,319],[737,342],[696,350],[657,341],[615,335],[575,325]],[[324,376],[377,369],[424,372],[462,386],[489,402],[474,416],[434,411],[390,402],[348,400]],[[780,361],[811,354],[850,357],[876,371],[884,390],[849,399],[807,392],[780,377]],[[432,439],[494,426],[538,418],[572,424],[601,448],[600,486],[559,508],[491,502],[441,471]],[[754,252],[813,249],[855,273],[857,300],[829,316],[775,316],[741,299]],[[545,390],[720,390],[720,590],[545,590]]]},
  {id:'north-lake',count:5,polygon:[[380,236],[530,233],[680,236],[742,244],[700,264],[530,258],[400,262]],exclude:[[[438,242],[466,242],[467,254],[439,254]]]},
  {id:'east-lake',count:5,polygon:[[817,432],[861,418],[917,427],[926,444],[912,468],[881,490],[842,513],[798,518],[795,499],[810,473]],exclude:[[[844,478],[872,478],[891,487],[886,503],[858,506],[842,494]],[[895,416],[950,416],[955,480],[910,500],[880,485],[896,466]],[[852,448],[895,447],[913,463],[899,484],[854,480],[838,470]]]},
  {id:'falls-west',count:2,type:'fall',polygon:[[421,62],[435,62],[434,148],[424,163],[412,158],[408,142],[415,116]]},
  {id:'falls-west-terrace',count:2,type:'fall',polygon:[[524,91],[541,90],[539,108],[531,114],[521,109]]},
  {id:'falls-west-lower',count:2,type:'fall',polygon:[[509,148],[527,144],[533,155],[529,174],[515,176],[506,165]]},
  {id:'falls-central-upper',count:2,type:'fall',polygon:[[632,95],[643,96],[644,111],[637,125],[628,126],[624,115]]},
  {id:'falls-central-lower',count:2,type:'fall',polygon:[[630,141],[646,140],[638,172],[624,181],[616,173],[621,160]]},
  {id:'falls-main',count:4,type:'fall',polygon:[[737,79],[775,76],[778,95],[768,126],[759,155],[744,171],[730,165],[731,141]]},
  {id:'falls-east-terrace',count:2,type:'fall',polygon:[[849,126],[862,125],[864,142],[858,150],[845,149],[842,138]]},
  {id:'falls-east',count:2,type:'fall',polygon:[[938,98],[952,93],[954,144],[947,169],[936,164],[934,138]]},
  {id:'fountain-water',count:3,minWidth:8,maxWidth:14,starRate:0,spacing:10,polygon:[[1091,295],[1105,289],[1120,289],[1134,294],[1137,301],[1127,305],[1109,305],[1093,302]],exclude:[[[1106,287],[1118,287],[1119,305],[1108,306]]]},
  {id:'open-sea',count:12,polygon:[[1855,325],[1964,305],[1964,790],[1830,790],[1825,698],[1842,620],[1830,552],[1850,478],[1835,407]],exclude:[[[1827,532],[1850,523],[1880,532],[1888,550],[1873,559],[1844,560],[1825,549]]]},
  {id:'west-shore-lake',count:2,minWidth:10,maxWidth:19,starRate:0,spacing:14,polygon:[[264,371],[290,372],[312,377],[333,377],[337,384],[315,389],[291,388],[268,381]]},
  {id:'south-shore-lake',count:3,minWidth:11,maxWidth:21,starRate:0,polygon:[[402,456],[425,449],[449,448],[452,461],[443,480],[446,492],[425,497],[410,491],[402,477]]},
 ]},
 bamboo:{width:1672,height:941,seed:624130,areas:[
  {id:'upper-left-stream',count:5,minWidth:9,maxWidth:17,starRate:0,spacing:12,polygon:[[682,296],[718,291],[751,300],[746,315],[738,329],[729,336],[708,334],[685,323]]},
  {id:'middle-stream',count:9,minWidth:12,maxWidth:22,polygon:[[615,449],[646,443],[676,456],[685,478],[704,505],[709,531],[723,553],[709,569],[683,552],[657,540],[625,517],[605,493]],exclude:[[[628,475],[651,469],[664,478],[660,491],[640,494],[626,485]]]},
  {id:'lower-pool',count:19,polygon:[[320,743],[376,754],[435,749],[500,739],[575,735],[636,715],[676,722],[695,743],[661,772],[625,794],[605,817],[566,840],[516,859],[465,872],[411,892],[363,899],[319,883],[294,867],[310,839],[322,807]],exclude:[[[264,645],[320,636],[420,658],[495,697],[501,724],[472,741],[418,743],[354,729],[303,708],[273,684]],[[233,794],[300,795],[351,828],[329,861],[269,857],[231,831]],[[401,802],[456,793],[489,803],[477,829],[441,838],[413,824]],[[568,818],[608,791],[652,778],[700,790],[731,820],[729,856],[691,877],[639,890],[595,873],[570,849]],[[503,773],[521,766],[535,773],[531,785],[512,790],[501,782]]]},
  {id:'lower-main-pool',count:7,minWidth:12,maxWidth:24,polygon:[[465,634],[530,635],[575,644],[599,665],[612,690],[595,713],[555,726],[517,714],[506,697],[481,683]],exclude:[[[531,617],[566,617],[567,654],[547,668],[536,656]]]},
  {id:'lower-left-water',count:4,minWidth:10,maxWidth:18,starRate:0,spacing:12,polygon:[[251,861],[282,858],[289,874],[282,895],[270,903],[258,886]]},
  {id:'right-upper-pool',count:3,minWidth:10,maxWidth:18,starRate:0,spacing:12,polygon:[[1324,301],[1350,302],[1363,307],[1354,314],[1330,315],[1319,310]]},
  {id:'right-upper-fall',count:2,type:'fall',polygon:[[1301,266],[1314,270],[1319,286],[1315,295],[1305,292],[1300,280]]},
  {id:'right-middle-fall',count:2,type:'fall',polygon:[[1320,329],[1330,327],[1333,341],[1328,350],[1318,346],[1317,337]]},
  {id:'right-lower-fall',count:3,type:'fall',polygon:[[1244,437],[1260,435],[1265,446],[1261,459],[1251,466],[1242,458]]},
  {id:'right-lower-pool',count:4,minWidth:10,maxWidth:19,starRate:0,spacing:12,polygon:[[1229,466],[1264,465],[1274,470],[1269,481],[1247,485],[1229,479]]},
  {id:'right-low-water',count:4,minWidth:10,maxWidth:20,polygon:[[1199,500],[1224,497],[1258,503],[1277,515],[1270,529],[1237,535],[1206,526],[1189,514]],exclude:[[[1202,518],[1222,514],[1236,522],[1229,534],[1210,533]]]},
 ]},
 effort:{width:1671,height:941,seed:837153,areas:[
  {id:'west-upper-creek',count:5,minWidth:9,maxWidth:16,starRate:0,polygon:[[203,435],[224,424],[259,421],[279,425],[277,440],[256,452],[231,464],[211,465],[193,455]]},
  {id:'west-middle-creek',count:6,minWidth:9,maxWidth:17,starRate:0,polygon:[[200,490],[221,493],[229,518],[227,543],[219,567],[206,586],[188,594],[177,586],[189,564],[191,536],[194,515]],exclude:[[[222,510],[251,511],[264,541],[252,568],[227,568],[211,551],[213,530]]]},
  {id:'west-wide-bend',count:7,minWidth:12,maxWidth:23,polygon:[[23,611],[66,612],[106,607],[154,602],[196,590],[216,603],[207,623],[174,639],[129,643],[91,635],[46,637],[22,630]]},
  {id:'west-lower-channel',count:4,minWidth:10,maxWidth:18,starRate:0,polygon:[[174,670],[195,663],[221,670],[236,687],[244,716],[228,733],[207,729],[191,707],[179,694]]},
  {id:'west-bridge-pool',count:7,minWidth:12,maxWidth:22,polygon:[[300,733],[334,730],[353,737],[365,750],[389,750],[412,742],[452,748],[468,770],[498,774],[529,765],[556,769],[570,789],[547,811],[498,810],[459,796],[417,794],[399,780],[360,775],[334,767],[308,760]],exclude:[[[350,728],[383,724],[410,744],[406,765],[377,774],[351,758]],[[469,733],[496,729],[516,746],[518,765],[495,774],[475,767]],[[283,725],[314,721],[350,731],[367,746],[358,770],[330,773],[297,756]]]},
  {id:'west-warm-pond',count:3,minWidth:9,maxWidth:16,starRate:0,spacing:12,polygon:[[324,457],[348,449],[377,450],[399,458],[397,469],[372,475],[345,470],[325,466]]},
  {id:'east-upper-creek',count:6,minWidth:12,maxWidth:23,polygon:[[1540,491],[1576,491],[1627,502],[1630,519],[1610,537],[1573,544],[1539,551],[1509,539],[1512,520],[1533,511]],exclude:[[[1502,521],[1523,514],[1543,523],[1548,539],[1535,549],[1515,544]]]},
  {id:'east-warm-pond',count:3,minWidth:9,maxWidth:16,starRate:0,spacing:12,polygon:[[1370,499],[1398,492],[1435,498],[1456,509],[1437,517],[1401,516],[1376,510]]},
  {id:'east-pond-fall',count:2,type:'fall',polygon:[[1415,535],[1428,536],[1437,554],[1432,564],[1420,559],[1414,546]]},
  {id:'east-middle-creek',count:7,minWidth:12,maxWidth:23,polygon:[[1371,576],[1407,566],[1463,569],[1514,561],[1544,567],[1557,585],[1540,600],[1507,608],[1469,616],[1430,627],[1401,630],[1378,614],[1358,602]]},
  {id:'east-bridge-pool',count:8,minWidth:12,maxWidth:23,polygon:[[1074,748],[1099,740],[1130,750],[1155,750],[1178,739],[1232,736],[1270,730],[1294,739],[1296,759],[1328,761],[1349,774],[1330,786],[1282,797],[1237,795],[1199,802],[1162,809],[1130,804],[1100,793],[1085,776]],exclude:[[[1100,771],[1130,762],[1170,774],[1180,784],[1164,792],[1120,792]],[[1070,738],[1094,735],[1110,748],[1118,764],[1108,775],[1089,774],[1076,761]]]},
  {id:'east-lower-river',count:4,minWidth:10,maxWidth:20,starRate:0,spacing:14,polygon:[[1348,758],[1380,751],[1420,751],[1451,759],[1445,770],[1400,774],[1360,772],[1342,765]]},
 ]},
 sandsea:{width:1672,height:941,seed:418237,areas:[
  {id:'oasis-open-water',count:25,minWidth:12,maxWidth:23,spacing:15,polygon:[[916,349],[932,349],[939,366],[958,370],[976,352],[987,354],[988,371],[1004,387],[1028,396],[1058,409],[1092,410],[1128,400],[1167,400],[1170,422],[1160,443],[1134,457],[1109,472],[1086,481],[1060,476],[1031,466],[1009,464],[983,463],[961,451],[949,432],[941,409],[920,402]],exclude:[[[930,329],[963,329],[963,368],[952,379],[939,374]],[[908,397],[937,396],[956,413],[964,439],[957,457],[939,451],[922,432]],[[975,452],[1004,451],[1016,469],[1006,481],[984,479]],[[1166,384],[1207,382],[1212,443],[1181,456],[1158,443],[1158,416]],[[1097,441],[1127,436],[1150,444],[1168,465],[1149,488],[1117,489],[1100,467]]]},
  {id:'oasis-west-water',count:1,minWidth:8,maxWidth:12,starRate:0,spacing:12,polygon:[[850,347],[872,347],[872,355],[852,355]]},
  {id:'oasis-spring-fall',count:1,type:'fall',spacing:10,polygon:[[1058,365],[1073,365],[1070,380],[1062,391],[1050,387],[1052,377]]},
  {id:'northwest-open-sea',count:11,minWidth:10,maxWidth:21,spacing:16,polygon:[[0,131],[95,128],[104,132],[97,138],[87,144],[80,152],[82,162],[94,170],[99,179],[100,187],[95,199],[83,215],[61,230],[37,239],[0,243]],exclude:[[[76,149],[88,142],[96,137],[112,130],[134,136],[145,140],[162,129],[162,169],[119,172],[102,163],[87,161],[77,156]],[[7,188],[26,183],[43,186],[52,194],[51,202],[25,204],[9,201]],[[58,190],[75,187],[93,188],[99,193],[98,201],[87,207],[66,205],[59,199]]]},
 ]},
 peninsula:{width:1672,height:941,seed:782461,areas:[
  {id:'north-west-bay',count:15,minWidth:14,maxWidth:27,spacing:27,polygon:[[294,254],[387,226],[470,211],[546,207],[614,218],[704,220],[759,234],[774,254],[774,306],[754,327],[716,332],[676,318],[629,312],[568,303],[512,302],[462,303],[409,315],[353,313],[309,293]],exclude:[[[295,203],[358,199],[388,220],[389,243],[365,258],[320,255],[294,237]]]},
  {id:'north-east-bay',count:15,minWidth:14,maxWidth:27,spacing:27,polygon:[[916,232],[996,225],[1084,219],[1155,211],[1191,215],[1211,231],[1210,258],[1223,279],[1203,296],[1154,310],[1124,306],[1116,287],[1097,278],[1065,275],[1034,282],[995,289],[957,310],[929,319],[910,309],[905,280]]},
  {id:'north-east-inlet',count:3,minWidth:10,maxWidth:19,starRate:0,spacing:18,polygon:[[1241,124],[1282,113],[1327,112],[1350,121],[1347,140],[1326,157],[1282,171],[1246,181],[1227,174],[1229,157]]},
  {id:'west-upper-tide-mouth',count:1,minWidth:8,maxWidth:12,starRate:0,spacing:16,polygon:[[464,447],[477,450],[483,456],[479,465],[464,464],[460,455]]},
  {id:'mindfulness-bridge-tide-channel',count:5,minWidth:10,maxWidth:20,starRate:0,spacing:18,polygon:[[488,580],[517,577],[535,587],[537,602],[531,615],[519,630],[516,645],[507,660],[503,676],[489,694],[479,707],[469,717],[460,719],[457,710],[470,693],[480,676],[485,660],[491,641],[491,624],[483,608]],exclude:[[[477,625],[491,624],[500,632],[498,638],[486,642],[475,637]]]},
  {id:'concentration-bridge-tide-channel',count:4,minWidth:10,maxWidth:20,starRate:0,spacing:18,polygon:[[1073,582],[1095,577],[1110,580],[1121,592],[1118,609],[1106,620],[1101,633],[1106,643],[1094,643],[1085,626],[1081,610],[1073,601]]},
  {id:'wisdom-bridge-tide-channel',count:3,minWidth:10,maxWidth:20,starRate:0,spacing:18,polygon:[[1375,582],[1394,582],[1406,590],[1405,607],[1397,626],[1393,643],[1388,653],[1374,654],[1377,636],[1380,615],[1376,601]]},
  {id:'south-west-open-sea',count:5,minWidth:14,maxWidth:26,spacing:25,polygon:[[0,784],[29,799],[62,811],[113,832],[170,851],[239,872],[298,894],[316,912],[292,922],[208,921],[124,898],[56,879],[0,869]]},
  {id:'south-east-open-sea',count:5,minWidth:14,maxWidth:26,spacing:25,polygon:[[1672,791],[1644,807],[1606,825],[1569,846],[1522,864],[1470,885],[1428,904],[1420,919],[1464,924],[1538,911],[1608,894],[1672,872]]},
  {id:'southern-deep-sea',count:4,minWidth:14,maxWidth:26,starRate:0,spacing:42,polygon:[[10,930],[1662,930],[1662,940],[10,940]]},
 ]},
 fjord:{width:1671,height:941,seed:836127,areas:[
  {id:'distant-inlet',count:5,minWidth:9,maxWidth:17,starRate:0,spacing:15,polygon:[[1250,180],[1273,163],[1308,146],[1334,149],[1331,170],[1320,191],[1285,194],[1251,192]]},
  {id:'outer-fjord-blue-water',count:8,minWidth:14,maxWidth:26,spacing:23,polygon:[[1001,237],[1093,209],[1208,204],[1307,211],[1388,231],[1410,248],[1380,265],[1328,257],[1269,255],[1229,273],[1196,281],[1146,287],[1105,302],[1071,318],[1019,334],[1002,311]]},
  {id:'east-shallow-cove',count:3,minWidth:10,maxWidth:17,starRate:0,spacing:13,polygon:[[1477,304],[1502,303],[1524,313],[1527,327],[1510,335],[1488,326],[1475,317]]},
  {id:'open-ferry-channel',count:10,minWidth:15,maxWidth:27,spacing:24,polygon:[[656,307],[729,306],[802,280],[893,260],[989,246],[1008,275],[1005,318],[1049,337],[1040,357],[1002,377],[957,383],[909,373],[861,375],[825,397],[786,418],[726,423],[707,403],[695,376],[663,357]],exclude:[[[643,248],[699,242],[744,254],[753,274],[739,292],[683,298],[649,281]]]},
  {id:'opposite-harbor-open-water',count:8,minWidth:14,maxWidth:25,spacing:22,polygon:[[19,336],[113,329],[227,325],[303,330],[352,329],[428,327],[503,322],[588,316],[625,326],[642,353],[630,383],[578,386],[533,378],[432,385],[329,379],[226,386],[116,382],[18,390]],exclude:[[[0,0],[350,0],[350,330],[300,365],[270,390],[230,412],[0,425]]]},
  {id:'central-deep-bay',count:13,minWidth:16,maxWidth:29,spacing:28,polygon:[[15,414],[112,404],[214,402],[324,400],[426,403],[503,410],[523,440],[520,464],[486,472],[449,472],[414,493],[381,514],[343,543],[279,558],[199,567],[102,560],[16,541]],exclude:[[[0,0],[295,0],[295,344],[271,367],[248,392],[214,408],[161,419],[86,429],[0,437]],[[431,466],[474,461],[508,474],[523,499],[501,519],[462,518],[439,501]]]},
  {id:'west-near-shore-water',count:8,minWidth:13,maxWidth:25,spacing:23,polygon:[[17,559],[101,573],[191,578],[271,563],[330,554],[348,572],[333,599],[320,625],[342,640],[335,661],[309,677],[260,682],[208,692],[173,685],[149,672],[112,666],[72,672],[27,668]],exclude:[[[3,674],[58,667],[100,671],[129,681],[167,690],[203,700],[195,723],[157,731],[104,711],[57,715],[3,704]]]},
  {id:'near-ferry-turquoise-basin',count:8,minWidth:13,maxWidth:25,spacing:20,polygon:[[706,490],[756,480],[808,485],[837,492],[866,509],[897,521],[941,524],[980,533],[1024,548],[1020,559],[995,565],[963,565],[936,559],[907,557],[876,557],[846,559],[814,552],[782,542],[747,542],[716,526]],exclude:[[[686,541],[714,531],[748,535],[771,547],[787,568],[779,583],[740,577],[710,566]],[[868,547],[895,542],[918,547],[923,560],[908,567],[878,566]]]},
 ]},
};
function freeze(value){if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.freeze(value);for(const child of Object.values(value))freeze(child);}return value;}
freeze(REGIONS);
function inside(p,polygon){let yes=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const a=polygon[i],b=polygon[j];if((a[1]>p.y)!==(b[1]>p.y)&&p.x<(b[0]-a[0])*(p.y-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;}
function segmentHitsBox(a,b,p){
 let lo=0,hi=1;for(const [index,center,extent]of [[0,p.x,p.extentX],[1,p.y,p.extentY]]){const delta=b[index]-a[index],min=center-extent,max=center+extent;if(Math.abs(delta)<1e-10){if(a[index]<min||a[index]>max)return false;}else{let near=(min-a[index])/delta,far=(max-a[index])/delta;if(near>far)[near,far]=[far,near];lo=Math.max(lo,near);hi=Math.min(hi,far);if(lo>hi)return false;}}return true;
}
function edgesHitBox(p,polygon){return polygon.some((a,i)=>segmentHitsBox(a,polygon[(i+1)%polygon.length],p));}
// Exact maximum animated rectangles (plus one native pixel of antialiasing)
// fit the painted water and miss all excluded edges. A long thin reflection
// can therefore fit a narrow creek without a large clipping/rendering layer.
function fits(p,area){const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>({x:p.x+x*p.extentX,y:p.y+y*p.extentY}));return inside(p,area.polygon)&&corners.every(c=>inside(c,area.polygon))&&!edgesHitBox(p,area.polygon)&&!(area.exclude||[]).some(hole=>inside(p,hole)||corners.some(c=>inside(c,hole))||edgesHitBox(p,hole));}

function random(seed){let value=seed>>>0;return()=>{value=(Math.imul(value,1664525)+1013904223)>>>0;return value/4294967296;};}
const layouts=new Map();
function layoutFor(region){
 if(layouts.has(region))return layouts.get(region);
 const data=Object.hasOwn(REGIONS,region)?REGIONS[region]:null;if(!data)return null;
 const rand=random(data.seed),points=[];
 for(const area of data.areas){
  const xs=area.polygon.map(p=>p[0]),ys=area.polygon.map(p=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);let accepted=0;
  function addPoint(x,y,type,width,height){
   const extentX=width*.5*1.12+1,extentY=height*.5*1.12+1,p={area:area.id,x,y,type,width,height,size:Math.max(width,height),extentX,extentY,radius:Math.hypot(extentX,extentY)};
   if(!fits(p,area)||points.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<(area.spacing??16)))return false;
   p.duration=3400+rand()*2700;p.delay=-rand()*p.duration;p.strength=.76+rand()*.22;points.push(p);accepted++;return true;
  }
  for(let attempt=0;attempt<4000&&accepted<area.count;attempt++){
   const type=area.type==='fall'?'fall':rand()<(area.starRate??.18)?'star':'ripple';
   const width=type==='fall'?2.4+rand()*1.8:type==='star'?8+rand()*4.5:(area.minWidth??14)+rand()*((area.maxWidth??28)-(area.minWidth??14));
   const height=type==='fall'?10+rand()*9:type==='star'?width:2.2+rand()*1.5;
   addPoint(minX+rand()*(maxX-minX),minY+rand()*(maxY-minY),type,width,height);
  }
 }

 const layout=freeze({...data,points});layouts.set(region,layout);return layout;
}
const noEffect=(region,reason)=>Object.freeze({destroy(){},setPaused(){},inspect:()=>({region,particleCount:0,areaCount:0,active:false,paused:true,reducedMotion:false,hidden:true,destroyed:false,reason,positions:[]})});
export function createWaterShimmer({host,scene,region}={}){
 const layout=layoutFor(region);
 if(!layout)return noEffect(region,'unknown-region');
 const doc=host?.ownerDocument;
 if(!host?.append||!doc?.createElement)return noEffect(region,'missing-host');
 const scale=Number(scene?.sourceScale),width=Number(scene?.artworkWidth),height=Number(scene?.artworkHeight);
 if(!(Number.isFinite(scale)&&scale>0&&width===layout.width&&height===layout.height&&scene.width===width*scale&&scene.height===height*scale))return noEffect(region,'scene-size');
 if(![...doc.querySelectorAll('link[data-water-shimmer-style]')].some(link=>link.href===STYLE_URL)){const link=doc.createElement('link');link.rel='stylesheet';link.href=STYLE_URL;link.dataset.waterShimmerStyle='';doc.head?.append(link);}
 const root=doc.createElement('div');root.className='sz-water-shimmer';root.dataset.waterRegion=region;root.setAttribute('aria-hidden','true');root.setAttribute('role','presentation');
 for(const point of layout.points){const glint=doc.createElement('span');glint.className='sz-water-glint is-'+point.type;glint.style.left=point.x/layout.width*100+'%';glint.style.top=point.y/layout.height*100+'%';glint.style.width=point.width*scale+'px';glint.style.height=point.height*scale+'px';glint.style.setProperty('--glint-duration',point.duration+'ms');glint.style.setProperty('--glint-delay',point.delay+'ms');glint.style.setProperty('--glint-strength',String(point.strength));root.append(glint);}
 host.append(root);
 const media=doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');let destroyed=false,requestedPause=false,paused=null,reduced=Boolean(media?.matches);
 function sync(){if(destroyed)return;const next=requestedPause||Boolean(doc.hidden)||reduced;root.hidden=Boolean(doc.hidden)||reduced;if(next!==paused){paused=next;root.classList.toggle('is-paused',paused);}}
 function motionChange(event){reduced=typeof event?.matches==='boolean'?event.matches:Boolean(media?.matches);sync();}
 doc.addEventListener('visibilitychange',sync);
 if(media?.addEventListener)media.addEventListener('change',motionChange);else media?.addListener?.(motionChange);
 sync();
 return Object.freeze({
  setPaused(value){if(destroyed)return;const next=Boolean(value);if(next!==requestedPause){requestedPause=next;sync();}},
  destroy(){if(destroyed)return;destroyed=true;doc.removeEventListener('visibilitychange',sync);if(media?.removeEventListener)media.removeEventListener('change',motionChange);else media?.removeListener?.(motionChange);root.remove();},
  inspect(){return{region,particleCount:destroyed?0:layout.points.length,areaCount:layout.areas.length,active:!destroyed&&!paused,paused:destroyed||Boolean(paused),reducedMotion:reduced,hidden:destroyed||root.hidden,destroyed,nativeSize:[layout.width,layout.height],positions:destroyed?[]:layout.points,waterAreas:layout.areas,animationOwner:'CSS opacity and transform only; no loop or timer'};},
 });
}
