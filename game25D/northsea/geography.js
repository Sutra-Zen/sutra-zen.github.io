import {NORTHSEA_CHART,NORTHSEA_ISLAND_LAYOUT,northseaComponent,translateNorthseaPolygon} from './layout.js?v=northern-sea-row-2';
// North Sea navigation is deliberately split into real dry paths and boat water.
// Native painting coordinates stay independent from reading eligibility.
const SCALE=NORTHSEA_CHART.sourceScale,VERSION=NORTHSEA_CHART.version;
const ELEVATION_SCALE=.5;
const pixel=(x,y,height=0)=>({x:x*SCALE,y:y*SCALE,height:height*ELEVATION_SCALE});
const boundary=(id,polygon)=>({id,polygon:polygon.map(([x,y])=>[x*SCALE,y*SCALE])});
const oldSnowCoast=[[0,0],[1672,0],[1672,268],[1560,279],[1430,280],[1290,278],[1160,289],[1020,289],[870,283],[735,285],[620,281],[550,287],[430,286],[330,290],[230,285],[120,283],[0,288]];
const landMasses=[
 boundary('snow-continent',oldSnowCoast.map(([x,y])=>[x*NORTHSEA_CHART.width/1672,y])),
 ...NORTHSEA_ISLAND_LAYOUT.map(component=>boundary(component.id+'-island',translateNorthseaPolygon(component.id,component.sourcePolygon))),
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

// Keep every local painted floor unchanged in size and translate it with its island.
function componentFor(id){
 if(id==='faculties_overview'||id.startsWith('faith'))return'faith';
 if(id.startsWith('mindfulness')||id.startsWith('observation'))return'mindfulness';
 if(id.startsWith('energy')||id.startsWith('seedling')||id.startsWith('effort'))return'energy';
 if(id.startsWith('concentration')||id.startsWith('tree')||id.startsWith('sitting'))return'concentration';
 if(id.startsWith('wisdom'))return'wisdom';
 if(id.startsWith('snow')||id==='awakening_overview')return'snow';
 throw new TypeError('Unassigned North Sea physical component: '+id);
}
const shiftedPoint=(point,id)=>{const{offset}=northseaComponent(id);return{...point,x:point.x+offset.x*SCALE,y:point.y+offset.y*SCALE};};
const shiftedPolygon=(polygon,id)=>{const{offset}=northseaComponent(id);return polygon.map(([x,y,...tail])=>[x+offset.x*SCALE,y+offset.y*SCALE,...tail]);};
export const NORTHSEA_LEGACY_SURFACES=Object.freeze(surfaces.map(surface=>Object.freeze({component:componentFor(surface.pathId),pathId:surface.pathId,polygon:Object.freeze(surface.polygon.map(point=>Object.freeze([...point])))})));
for(const surface of surfaces)surface.polygon=shiftedPolygon(surface.polygon,componentFor(surface.pathId));
for(const solid of solids)solid.polygon=shiftedPolygon(solid.polygon,componentFor(solid.id));
for(const route of paths)route.nodes=route.nodes.map(point=>shiftedPoint(point,componentFor(route.id)));

// Sea route guides do not make floor over islands. A common horizontal channel
// lies to each side of the row, with broad inter-island north/south passages.
function sea(id,nodes){
 const dense=[];
 for(let i=0;i<nodes.length;i++){
  const p=nodes[i];if(!i){dense.push(p);continue;}
  const from=nodes[i-1],count=Math.max(1,Math.ceil(Math.hypot(p[0]-from[0],p[1]-from[1])/180));
  for(let j=1;j<=count;j++)dense.push([from[0]+(p[0]-from[0])*j/count,from[1]+(p[1]-from[1])*j/count]);
 }
 paths.push({id,kind:'sea',nodes:dense.map(([x,y],i)=>({id:id+'-'+i,...pixel(x,y)}))});
}
const dockSources=[['faith',334,550,574],['mindfulness',501,809,849],['energy',699,542,575],['concentration',1090,825,876],['wisdom',1316,562,594],['snow',480,299,332]];
const nativeDock=([id,x,dryY,wetY])=>{const{offset}=northseaComponent(id);return{id,x:x+offset.x,dryY:dryY+offset.y,wetY:wetY+offset.y};};
const rowDocks=dockSources.map(nativeDock);
// Shared junction X values are explicit nodes, not merely crossing line art.
const junctions=[110,300,...NORTHSEA_ISLAND_LAYOUT.flatMap(c=>[c.center.x-500,c.center.x+500]),...rowDocks.map(d=>d.x),5800,5885].filter((x,i,a)=>a.indexOf(x)===i).sort((a,b)=>a-b);
sea('south-sea-lane',junctions.map(x=>[x,1050]));
sea('north-sea-lane',junctions.map(x=>[x,360]));
sea('fjord-approach',[[110,1080],[150,1080],[150,1050],[110,1050]]);
for(const x of [300,1600,2600,3600,4600,5800])sea('row-channel-'+x,[[x,360],[x,1050]]);
for(const dock of rowDocks){
 sea(dock.id+'-sea-approach',dock.id==='snow'?[[dock.x,360],[dock.x,dock.wetY]]:[[dock.x,1050],[dock.x,dock.wetY]]);
 sea(dock.id+'-wet-dock-approach',[[dock.x,dock.wetY],[dock.x,dock.dryY]]);
}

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
const rowLandmarks=landmarks.map(mark=>({...mark,pixel:shiftedPoint(mark.pixel,componentFor(mark.id)),approach:shiftedPoint(mark.approach,componentFor(mark.id))}));
const rowDockDefinitions=docks.map(dock=>({...dock,point:shiftedPoint(dock.point,dock.id),land:shiftedPoint(dock.land,dock.id)}));
const rowWetDockCorridors=wetDockCorridors.map(dock=>({...dock,polygon:shiftedPolygon(dock.polygon,dock.id)}));
const rowPortals=[{id:'fjord',label:'三十七道品海陸港',routeId:'fjord-approach',point:pixel(110,1080),arrival:pixel(150,1080),available:true}];
const data={version:VERSION,width:NORTHSEA_CHART.width*SCALE,height:NORTHSEA_CHART.height*SCALE,artworkWidth:NORTHSEA_CHART.width,artworkHeight:NORTHSEA_CHART.height,sourceScale:SCALE,projection:{origin:{x:NORTHSEA_CHART.width*SCALE/2,y:NORTHSEA_CHART.height*SCALE/2},pixelsPerWorldUnit:24,pitch:Math.PI/4},footRadius:.2,speed:5.6,seaSpeed:16.8,boatClearance:2.15,entryPixel:pixel(150,1080),landMasses,wetDockCorridors:rowWetDockCorridors,surfaces,solids,routes:paths,landmarks:rowLandmarks,docks:rowDockDefinitions,portals:rowPortals,services:[],ferries:[],publicPrecincts:landmarks.map(m=>m.id),seaBounds:{left:58,right:5940,top:280,bottom:1180},exitApron:{left:58,right:125,top:1035,bottom:1120},notes:{layout:'All five island land-mass bounding-box centres share native Y600 and distinct columns X1100/2100/3100/4100/5100. Their original native silhouettes and local dimensions are only translated, never stretched or staggered.',alignment:'Source map X432/672/912/1152/1392 maps affinely to the five North Sea columns. Faith stays on the Four Purities Harbor column; the Thirty-Seven Factors transport harbor has no faith column.',navigation:'Sea support is boat navigation only. Six dry docks connect the ocean to original painted paths. Real island masses and objects remain blocked.',qualification:'Five islands share the original Five Roots and Powers book; one snow camp shares Seven Factors. Public exploration does not unlock reading.',movement:'16.8 units/s at sea; 5.6 on dry paths. The same physical solver checks manual movement and auto routes.'}};
function freeze(v){if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.freeze(v);for(const c of Object.values(v))freeze(c);}return v;}
export const NORTHSEA_GEOGRAPHY=freeze(data);
export const NORTHSEA_SCENE=Object.freeze({version:VERSION,width:data.width,height:data.height,artworkWidth:data.artworkWidth,artworkHeight:data.artworkHeight,sourceScale:SCALE,projection:data.projection,footRadius:data.footRadius,speed:data.speed});
