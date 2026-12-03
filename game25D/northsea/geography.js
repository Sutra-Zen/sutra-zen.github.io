// North Sea navigation is deliberately split into real dry paths and boat water.
// Native painting coordinates stay independent from reading eligibility.
const SCALE=1.25,VERSION='northern-sea-1';
const ELEVATION_SCALE=.5;
const pixel=(x,y,height=0)=>({x:x*SCALE,y:y*SCALE,height:height*ELEVATION_SCALE});
const boundary=(id,polygon)=>({id,polygon:polygon.map(([x,y])=>[x*SCALE,y*SCALE])});
const landMasses=[
 boundary('snow-continent',[[0,0],[1672,0],[1672,268],[1560,279],[1430,280],[1290,278],[1160,289],[1020,289],[870,283],[735,285],[620,281],[550,287],[430,286],[330,290],[230,285],[120,283],[0,288]]),
 boundary('west-sea-rock',[[38,740],[67,724],[88,729],[107,756],[85,768],[53,765]]),
 boundary('southwest-sea-rocks',[[105,837],[122,818],[160,812],[185,825],[198,841],[214,841],[240,848],[250,862],[223,870],[190,865],[167,865],[132,858]]),
 boundary('south-central-sea-rock',[[803,891],[817,877],[843,870],[861,880],[882,891],[870,903],[841,909],[817,903]]),
 boundary('faith-island',[[169,399],[181,369],[236,336],[295,328],[356,341],[413,366],[463,410],[478,444],[454,474],[421,484],[394,504],[389,545],[365,574],[299,579],[235,566],[190,539],[163,508],[150,469],[155,435]]),
 boundary('mindfulness-island',[[392,609],[438,584],[500,567],[582,570],[636,589],[690,632],[728,681],[749,734],[733,782],[680,814],[598,834],[514,839],[413,827],[330,804],[274,777],[240,750],[269,712],[321,687],[354,646]]),
 boundary('energy-island',[[572,425],[602,382],[663,352],[725,331],[793,343],[849,360],[909,371],[964,402],[1021,438],[1066,473],[1044,502],[1005,522],[956,539],[891,545],[834,556],[766,560],[704,556],[644,547],[596,517],[558,478]]),
 boundary('concentration-island',[[802,724],[836,687],[894,651],[927,598],[977,554],[1043,533],[1112,535],[1187,558],[1234,601],[1261,644],[1310,668],[1361,714],[1394,756],[1370,797],[1312,825],[1233,844],[1141,861],[1050,859],[957,850],[877,828],[826,793],[795,757]]),
 boundary('wisdom-island',[[1196,486],[1224,432],[1263,397],[1312,377],[1357,350],[1421,328],[1486,322],[1540,333],[1580,367],[1616,417],[1638,472],[1652,524],[1642,566],[1605,589],[1556,605],[1496,611],[1438,610],[1376,598],[1312,588],[1266,563],[1215,538],[1193,511]]),
];
const surfaces=[],paths=[];
function floor(id,pathId,polygon,kind='path'){
 surfaces.push({id,pathId,kind,polygon:polygon.map(([x,y,h=0])=>[x*SCALE,y*SCALE,h*ELEVATION_SCALE])});
}
function corridor(id,nodes,width=42,kind='path'){
 const points=nodes.map(([x,y,h=0])=>[x,y,h]);
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy),ox=-dy/n*width/2,oy=dx/n*width/2;
  floor(id+'-segment-'+i,id,[[a[0]+ox,a[1]+oy,a[2]],[b[0]+ox,b[1]+oy,b[2]],[b[0]-ox,b[1]-oy,b[2]],[a[0]-ox,a[1]-oy,a[2]]],kind);
 }
 for(let i=0;i<points.length;i++){
  if(kind==='dock'&&i===0)continue;
  const [x,y,h]=points[i],radius=kind==='dock'?Math.min(width/2,Math.max(0,points[0][1]-y)):width/2;
  if(radius>0)floor(id+'-join-'+i,id,Array.from({length:16},(_,j)=>[x+Math.cos(j*Math.PI/8)*radius,y+Math.sin(j*Math.PI/8)*radius,h]),kind);
 }
 paths.push({id,kind,nodes:points.map(([x,y,h],i)=>({id:id+'-'+i,...pixel(x,y,h)}))});
}
// The short wet approaches are the only allowed sea-to-dry transition places.
corridor('faith-dock',[[334,550,.03],[334,540,.12],[310,529,.2]],42,'dock');
corridor('faith-stone-path',[[310,529,.2],[277,517,.35],[259,496,.55],[266,477,.7],[290,459,.85],[320,448,1],[337,441,1.1]],37);
corridor('mindfulness-dock',[[501,809,.03],[501,799,.15],[507,779,.3]],45,'dock');
corridor('mindfulness-observation-forecourt',[[507,779,.3],[518,759,.5],[556,751,.6]],46,'platform');
corridor('energy-dock',[[699,542,.03],[699,535,.15],[721,521,.3]],40,'dock');
corridor('energy-garden-path',[[721,521,.3],[739,501,.45],[735,478,.6],[717,456,.8],[713,442,.9]],36);
corridor('concentration-dock',[[1090,825,.03],[1091,803,.25]],46,'dock');
corridor('concentration-pool-east-path',[[1091,803,.25],[1151,802,.4],[1211,789,.55],[1243,772,.7],[1249,751,.85],[1240,738,1]],40);
corridor('wisdom-dock',[[1316,562,.03],[1316,550,.15],[1328,533,.3]],43,'dock');
corridor('wisdom-stone-stairs',[[1328,533,.3],[1355,502,.85],[1380,469,1.5],[1407,438,2.2],[1430,414,2.85],[1453,403,3.2]],43,'stairs');
corridor('snow-coastal-dock',[[480,299,.03],[480,291,.15],[479,278,.2]],60,'dock');
corridor('snow-camp-stairs',[[479,278,.2],[484,258,.5],[497,239,.9],[516,224,1.25],[545,217,1.45]],42,'stairs');
// A compact reading terrace in front of the camp, outside fire and lantern.
corridor('snow-reading-terrace',[[516,224,1.25],[545,217,1.45],[565,216,1.5]],37,'terrace');

const ellipse=(x,y,rx,ry,count=24)=>Array.from({length:count},(_,i)=>[x+Math.cos(i/count*Math.PI*2)*rx,y+Math.sin(i/count*Math.PI*2)*ry]);
const solids=[
 {id:'faith-stupa-plinth',kind:'stone',height:1.1,polygon:ellipse(321,393,52,32)},
 {id:'observation-table-and-rear',kind:'table',height:.65,polygon:[[392,637],[591,637],[616,687],[604,733],[389,733]]},
 {id:'seedling-field-and-fence',kind:'garden',height:.85,polygon:[[747,387],[917,400],[971,443],[960,491],[762,489],[744,452]]},
 {id:'tree-lotus-pool',kind:'water',height:.75,polygon:ellipse(1104,756,111,37)},
 {id:'tree-roots',kind:'tree',height:.85,polygon:[[1032,641],[1190,635],[1240,697],[1193,727],[1031,731],[989,701]]},
 {id:'sitting-stone',kind:'stone',height:.9,polygon:ellipse(1198,724,29,14)},
 {id:'wisdom-lookout-pool',kind:'water',height:3.35,polygon:ellipse(1513,369,49,17)},
 {id:'snow-campfire-ring',kind:'fire',height:1.6,polygon:ellipse(513,183,36,22)},
 {id:'snow-lotus-lantern',kind:'lantern',height:1.6,polygon:ellipse(568,185,20,15)},
].map(s=>({...s,height:s.height*ELEVATION_SCALE,polygon:s.polygon.map(([x,y])=>[x*SCALE,y*SCALE,s.height*ELEVATION_SCALE])}));

// Ocean lanes are route guides only. They never manufacture floor over land.
const sea=(id,nodes)=>paths.push({id,kind:'sea',nodes:nodes.map(([x,y],i)=>({id:id+'-'+i,...pixel(x,y)}))});
sea('south-sea-lane',[[90,900],[180,889],[350,890],[530,895],[740,899],[790,920],[890,922],[920,899],[1130,901],[1340,897],[1540,886],[1605,838]]);
sea('west-sea-lane',[[90,900],[75,872],[75,802],[130,786],[136,741],[134,692],[118,622],[112,503],[115,395],[105,318],[260,311],[400,318]]);
sea('north-sea-lane',[[105,318],[260,311],[400,318],[596,314],[810,310],[1024,313],[1220,315],[1400,308],[1575,310]]);
sea('east-sea-lane',[[1220,315],[1185,340],[1150,405],[1140,470],[1174,505],[1190,525],[1223,571],[1300,629],[1405,650],[1445,730],[1490,840],[1540,886]]);
sea('faith-sea-approach',[[180,889],[290,895],[280,803],[210,750],[180,700],[156,622],[246,602],[334,601],[334,574]]);
sea('mindfulness-sea-approach',[[530,895],[501,874],[501,849]]);
sea('energy-west-channel',[[400,318],[500,322],[517,385],[517,464],[520,544],[688,592],[699,599],[699,575]]);
sea('concentration-south-approach',[[1130,901],[1090,900],[1090,876]]);
sea('wisdom-south-approach',[[1540,886],[1513,740],[1434,650],[1342,623],[1316,620],[1316,594]]);
sea('snow-harbor-approach',[[400,318],[400,347],[480,356],[480,332]]);
for(const [id,x,dryY,wetY]of [['faith',334,550,574],['mindfulness',501,809,849],['energy',699,542,575],['concentration',1090,825,876],['wisdom',1316,562,594],['snow',480,299,332]])sea(id+'-wet-dock-approach',[[x,wetY],[x,dryY]]);

const landmarks=[
 {id:'faculties_overview',label:'五根五力群島',bookId:'five-roots-powers',pixel:pixel(334,543,.11),approach:pixel(334,548,.05),pathId:'faith-dock'},
 {id:'faith-root-power',label:'信島・信根信力',bookId:'five-roots-powers',aliasOf:'faculties_overview',pixel:pixel(337,441,1.1),approach:pixel(320,448,1),pathId:'faith-stone-path'},
 {id:'mindfulness-root-power',label:'念島・念根念力',bookId:'five-roots-powers',aliasOf:'faculties_overview',pixel:pixel(556,751,.6),approach:pixel(518,759,.5),pathId:'mindfulness-observation-forecourt'},
 {id:'effort-root-power',label:'精進島・勤根勤力',bookId:'five-roots-powers',aliasOf:'faculties_overview',pixel:pixel(713,442,.9),approach:pixel(717,456,.8),pathId:'energy-garden-path'},
 {id:'concentration-root-power',label:'定島・定根定力',bookId:'five-roots-powers',aliasOf:'faculties_overview',pixel:pixel(1240,738,1),approach:pixel(1249,751,.85),pathId:'concentration-pool-east-path'},
 {id:'wisdom-root-power',label:'慧島・慧根慧力',bookId:'five-roots-powers',aliasOf:'faculties_overview',pixel:pixel(1453,403,3.2),approach:pixel(1430,414,2.85),pathId:'wisdom-stone-stairs'},
 {id:'awakening_overview',label:'七覺支雪峰・念峰營火',bookId:'seven-factors',pixel:pixel(545,217,1.45),approach:pixel(516,224,1.25),pathId:'snow-reading-terrace'},
];
const docks=[
 {id:'faith',point:pixel(334,574),land:pixel(334,543,.11)},
 {id:'mindfulness',point:pixel(501,849),land:pixel(501,799,.15)},
 {id:'energy',point:pixel(699,575),land:pixel(699,535,.15)},
 {id:'concentration',point:pixel(1090,876),land:pixel(1090,823,.15)},
 {id:'wisdom',point:pixel(1316,594),land:pixel(1316,550,.15)},
 {id:'snow',point:pixel(480,332),land:pixel(480,291,.15)},
];
const wetDockCorridors=[['faith',334,550,620],['mindfulness',501,809,887],['energy',699,542,620],['concentration',1090,825,923],['wisdom',1316,562,640],['snow',480,299,377]].map(([id,x,top,bottom])=>({id,polygon:[[x-17,top],[x+17,top],[x+17,bottom],[x-17,bottom]].map(([u,v])=>[u*SCALE,v*SCALE])}));
const portals=[{id:'fjord',label:'三十七道品海陸港',routeId:'fjord-approach',point:pixel(90,900),arrival:pixel(160,910),available:true}];
const data={version:VERSION,width:2090,height:1176.25,artworkWidth:1672,artworkHeight:941,sourceScale:SCALE,projection:{origin:{x:1045,y:588.125},pixelsPerWorldUnit:24,pitch:Math.PI/4},footRadius:.2,speed:5.6,seaSpeed:16.8,boatClearance:.55,entryPixel:pixel(160,910),landMasses,wetDockCorridors,surfaces,solids,routes:paths,landmarks,docks,portals,services:[],ferries:[],publicPrecincts:landmarks.map(m=>m.id),seaBounds:{left:58,right:1636,top:280,bottom:933},exitApron:{left:58,right:125,top:868,bottom:928},notes:{navigation:'Sea support is boat navigation only. The existing cat is hidden at sea; only dock corridors connect sea to dry walks.',qualification:'Five islands share the original Five Roots and Powers book; the single snow camp shares the original Seven Factors book. Public exploration does not unlock reading.',movement:'16.8 units/s at sea; 5.6 on dry paths. The same physical path solver checks manual movement and auto routes.'}};
function freeze(v){if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.freeze(v);for(const c of Object.values(v))freeze(c);}return v;}
export const NORTHSEA_GEOGRAPHY=freeze(data);
export const NORTHSEA_SCENE=Object.freeze({version:VERSION,width:data.width,height:data.height,artworkWidth:data.artworkWidth,artworkHeight:data.artworkHeight,sourceScale:SCALE,projection:data.projection,footRadius:data.footRadius,speed:data.speed});
