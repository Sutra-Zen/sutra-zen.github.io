// Foot surfaces on the native1672×941 bamboo painting with a straight east exit.
// Logical display scale1.25; physical height is never scaled with the image.
const SCALE=1.25,n=(id,x,y,height=0)=>({id,x:x*SCALE,y:y*SCALE,height});
const poly=points=>points.map(([x,y,h=0])=>[x*SCALE,y*SCALE,h]);
const surfaces=[],routes=[];
// Explicit left/right cross-sections describe the full painted floor width.
// Their vertices also carry its shared, continuous physical elevation.
function strip(id,sections,{gateId=null,kind='path',route=true,transit=!gateId}={}){
 const nodes=sections.map((s,i)=>n(id+'-'+i,(s[0]+s[2])/2,(s[1]+s[3])/2,s[4]));
 for(let i=1;i<sections.length;i++){const a=sections[i-1],b=sections[i];surfaces.push({id:id+'-floor-'+i,pathId:id,gateId,kind,polygon:poly([[a[0],a[1],a[4]],[b[0],b[1],b[4]],[b[2],b[3],b[4]],[a[2],a[3],a[4]]])});}
 if(route)routes.push({id,kind:'branch',transit,gateId,width:1,nodes});
 return nodes;
}
const main=strip('bamboo-main-road',[
 [1672,625,1672,731,0],[1515,603,1515,702,0],[1373,579,1370,676,.10],
 [1287,563,1284,655,.15],[1191,550,1194,643,.20],[1105,557,1161,574,.28],
 [1056,507,1111,514,.38],[997,466,1020,504,.48],[900,451,898,486,.52],
 [778,437,769,470,.55],[740,433,740,456,.55],
],{kind:'path'});
main[0]=n('bamboo-main-road-0',1585,670,0);
const wood=strip('woodland-footbridge',[
 [740,433,740,456,.55],[705,416,697,440,.62],[657,402,647,426,.70],
 [613,400,607,422,.66],[566,406,565,430,.55],
],{kind:'bridge'});
const west=strip('bamboo-cave-path',[
 [566,406,565,430,.55],[520,397,515,440,.55],[453,371,447,411,.65],
 [442,355,480,361,.78],[487,332,533,340,.90],[518,309,562,321,1.00],
 [472,290,507,317,1.10],[430,278,460,304,1.25],[391,254,424,277,1.45],
 [375,235,409,251,1.65],[345,221,379,235,1.85],
],{kind:'stairs'});
const forest=strip('future-forest-path',[
 [453,371,447,411,.65],[351,363,349,397,.78],[230,349,230,383,.85],
 [102,341,98,375,.85],[40,335,36,367,.85],
],{kind:'path'});
forest[forest.length-1]=n('future-forest-path-4',50,353,.85);
const dockStairs=strip('dock-public-stairs',[
 [520,397,515,440,.55],[480,445,511,460,.47],[456,475,488,491,.35],
 [435,505,469,519,.23],[422,538,460,547,.12],[423,559,461,575,.10],
],{kind:'stairs'});
const lower=strip('dock-public-boardwalk',[
 [423,559,461,575,.10],[487,573,483,599,.10],[548,589,538,616,.10],
 [615,605,608,635,.10],[697,615,702,640,.10],
],{kind:'boardwalk'});
const stone=strip('stream-stone-bridge',[
 [697,615,702,640,.10],[754,596,756,619,.21],[800,587,801,610,.30],
 [845,594,842,618,.26],[884,609,882,632,.18],[927,624,924,645,.10],
],{kind:'bridge'});
strip('lower-stream-path',[
 [927,624,924,645,.10],[1024,613,1030,646,.12],[1090,596,1100,630,.16],
 [1179,589,1174,638,.20],
],{kind:'path'});
const breath=strip('breathing-stone-steps',[
 [997,466,1020,504,.48],[1047,449,1081,462,.58],[1070,425,1106,438,.70],
 [1090,402,1125,419,.82],[1093,379,1131,397,.92],
],{kind:'stairs'});
surfaces.push({id:'breathing-grove-clearing',pathId:'breathing-stone-steps',kind:'plaza',polygon:poly([[1012,378,.92],[1083,357,.92],[1164,355,.92],[1211,370,.92],[1180,392,.92],[1110,413,.92],[1051,409,.92]])});
surfaces.push({id:'cave-path-turning-landing',pathId:'bamboo-cave-path',kind:'plaza',polygon:poly([[502,303,1],[548,300,1],[568,314,1],[542,332,1],[509,330,1]])});
surfaces.push({id:'dock-public-turning-landing',pathId:'dock-public-stairs',kind:'boardwalk',polygon:poly([[421,550,.10],[453,551,.10],[488,572,.10],[488,596,.10],[463,588,.10],[428,575,.10]])});
// The main road and both exits remain public; only these optional interiors
// use the original book eligibility. Neither gate cuts a public route.
surfaces.push({id:'cave-public-foyer',pathId:'bamboo-cave-path',kind:'plaza',polygon:poly([[264,205,2],[353,201,2],[407,218,1.90],[388,235,1.85],[336,244,1.85],[277,226,2]])});
strip('cave-reading-steps',[[345,221,379,235,1.85],[326,206,361,217,2.00],[318,184,352,196,2.10]],{gateId:'jhana_water_garden',kind:'stairs'});
surfaces.push({id:'cave-inner-floor',pathId:'cave-reading-steps',gateId:'jhana_water_garden',kind:'cave',polygon:poly([[253,171,2.10],[368,171,2.10],[397,194,2.10],[374,213,2.00],[318,216,2.00],[262,205,2.10]])});
strip('dock-reading-platform',[[423,559,461,575,.10],[392,571,408,593,.10],[351,577,365,601,.10]],{gateId:'endeavor_boathouse',kind:'boardwalk'});
surfaces.push({id:'boathouse-open-platform',pathId:'dock-reading-platform',gateId:'endeavor_boathouse',kind:'boardwalk',polygon:poly([[195,594,.10],[278,568,.10],[368,559,.10],[424,578,.10],[382,619,.10],[284,650,.10],[173,649,.10],[157,626,.10]])});
const ellipse=(cx,cy,rx,ry,h=0,count=24)=>Array.from({length:count},(_,i)=>[SCALE*(cx+Math.cos(i/count*Math.PI*2)*rx),SCALE*(cy+Math.sin(i/count*Math.PI*2)*ry),h]);
const solids=[
 {id:'dock-front-pillar-left',height:.10,polygon:ellipse(177,634,5,4,.10)},
 {id:'dock-front-pillar-right',height:.10,polygon:ellipse(279,588,5,4,.10)},
 {id:'dock-barrel-cluster',height:.10,polygon:poly([[295,552,.10],[346,556,.10],[349,578,.10],[305,587,.10]])},
 {id:'cave-left-stone-seat',height:2.10,polygon:ellipse(300,198,14,5,2.10)},
 {id:'cave-right-stone-seat',height:2.10,polygon:ellipse(369,196,17,5,2.10)},
];
const landmarks=[
 {id:'breathing_grove',bookId:'anapana',label:'安那般那竹林',pathId:'breathing-stone-steps',pixel:{x:1120*SCALE,y:386*SCALE},height:.92,approach:{x:1050*SCALE,y:504*SCALE,height:.40}},
 {id:'calm_insight_streams',aliasOf:'breathing_grove',bookId:'anapana',label:'止觀雙溪',pathId:'bamboo-main-road',pixel:{x:1176.5*SCALE,y:613.5*SCALE},height:.20,approach:{x:1287.5*SCALE,y:639.5*SCALE,height:.15}},
 {id:'endeavor_boathouse',bookId:'iddhipada',label:'四如意足船塢',pathId:'dock-reading-platform',pixel:{x:358*SCALE,y:589*SCALE},height:.10,approach:{x:442*SCALE,y:567*SCALE,height:.10}},
 {id:'jhana_water_garden',bookId:'four-jhanas',label:'四禪石窟',pathId:'cave-reading-steps',pixel:{x:335*SCALE,y:190*SCALE},height:2.10,approach:{x:362*SCALE,y:228*SCALE,height:1.85}},
];
// Continuous wide bends follow the painted kerbs, including the full upper
// hairpin and the stream-side turning landing. Guide nodes do not define walls.
for(let i=surfaces.length-1;i>=0;i--)if(['bamboo-main-road','bamboo-cave-path'].includes(surfaces[i].pathId))surfaces.splice(i,1);
surfaces.unshift({id:'bamboo-main-painted-floor',pathId:'bamboo-main-road',kind:'path',polygon:poly([[1672,625,0],[1515,603,0],[1373,579,.10],[1287,563,.15],[1191,550,.20],[1152,543,.23],[1122,562,.28],[1113,533,.33],[1096,501,.38],[1057,475,.44],[995,457,.48],[926,453,.52],[829,442,.54],[740,433,.55],[740,456,.55],[820,475,.54],[900,486,.52],[980,494,.48],[1019,505,.43],[1049,525,.38],[1060,549,.33],[1075,579,.28],[1105,603,.24],[1148,625,.21],[1194,643,.20],[1284,655,.15],[1370,676,.10],[1515,702,0],[1672,731,0]])});
surfaces.push({id:'cave-full-painted-stairs',pathId:'bamboo-cave-path',kind:'stairs',polygon:poly([[566,406,.55],[520,397,.55],[480,377,.65],[450,368,.72],[460,348,.83],[515,330,.93],[556,325,1],[571,313,1.02],[553,301,1.08],[501,289,1.16],[463,278,1.28],[431,262,1.45],[413,241,1.65],[393,225,1.85],[367,215,1.94],[333,217,1.95],[350,239,1.80],[374,255,1.55],[391,277,1.40],[422,301,1.20],[471,316,1],[489,325,.95],[446,339,.90],[417,360,.78],[409,382,.70],[428,410,.62],[471,434,.56],[515,440,.55],[565,430,.55]])});
surfaces.push({id:'cave-middle-turn-floor',pathId:'bamboo-cave-path',kind:'stairs',polygon:ellipse(461,369,27,18,.78)});
surfaces.push({id:'cave-sweeping-bend-floor',pathId:'bamboo-cave-path',kind:'stairs',polygon:poly([[444,344,.86],[490,327,.95],[534,322,.98],[542,338,.88],[497,356,.80],[462,377,.72]])});
surfaces.push({id:'cave-upper-turn-floor',pathId:'bamboo-cave-path',kind:'stairs',polygon:ellipse(516,335,31,17,.90)});
for(let i=surfaces.length-1;i>=0;i--)if(surfaces[i].pathId==='breathing-stone-steps')surfaces.splice(i,1);
routes.splice(routes.findIndex(r=>r.id==='breathing-stone-steps'),1);
strip('breathing-stone-steps',[[1025,491,1072,514,.40],[1029,464,1072,479,.50],[1040,448,1078,464,.60],[1058,426,1098,440,.75],[1079,408,1114,424,.92],[1093,379,1131,397,.92]],{kind:'stairs'});
routes.find(r=>r.id==='breathing-stone-steps').nodes[0]=n('breathing-stone-steps-0',1050,504,.40);
surfaces.push({id:'breathing-grove-clearing',pathId:'breathing-stone-steps',kind:'plaza',polygon:poly([[1012,378,.92],[1083,357,.92],[1164,355,.92],[1211,370,.92],[1180,392,.92],[1110,425,.92],[1051,418,.92]])});
solids.push({id:'breathing-left-stone-seat',height:.92,polygon:ellipse(1043,380,31,14,.92)},{id:'breathing-rear-stone-seat',height:.92,polygon:ellipse(1115,367,22,10,.92)});
const heightProfiles={'cave-grade':[[171,2.10],[190,2.10],[205,2],[228,1.85],[244,1.65],[265,1.45],[291,1.25],[303.5,1.10],[315,1],[336,.90],[358,.78],[391,.65],[418.5,.55]].map(([v,h])=>[v*SCALE,h])};
for(const floor of surfaces)if(['bamboo-cave-path','cave-reading-steps'].includes(floor.pathId))floor.heightProfile='cave-grade';
const mainRoute=routes.find(r=>r.id==='bamboo-main-road');mainRoute.nodes=[n('bamboo-main-road-0',1585,670,0),n('bamboo-main-road-1',1430,635,.05),n('bamboo-main-road-2',1320,619,.13),n('bamboo-main-road-3',1240,605,.17),n('bamboo-main-road-4',1176.5,597,.20),n('bamboo-main-road-5',1117,578.5,.25),n('bamboo-main-road-6',1080,540,.33),n('bamboo-main-road-7',1050,504,.40),n('bamboo-main-road-8',1008.5,485,.48),n('bamboo-main-road-9',899,468.5,.52),n('bamboo-main-road-10',773.5,453.5,.55),n('bamboo-main-road-11',740,444.5,.55)];
const portals=[
 {id:'wisdom',label:'前往智慧王都',routeId:'bamboo-main-road',point:{x:1585*SCALE,y:670*SCALE,height:0},arrival:{x:1430*SCALE,y:635*SCALE,height:.05},available:true},
 {id:'effort',label:'前往精進平原',routeId:'future-forest-path',point:{x:50*SCALE,y:353*SCALE,height:.85},arrival:{x:230*SCALE,y:366*SCALE,height:.85},available:true},
];
const data={version:'region-continuity-1',width:2090,height:1176.25,artworkWidth:1672,artworkHeight:941,sourceScale:SCALE,
 projection:{origin:{x:1045,y:588.125},pixelsPerWorldUnit:24,pitch:Math.PI/4},footRadius:.20,speed:5.6,
 entryPixel:{...portals[0].arrival},routes,surfaces,heightProfiles,solids,landmarks,portals,
 notes:{art:'Native1672×941 imagegen edit with a broad straight eastern connection. Interior landmarks, water and foreground contours were independently compared with the original; edited pixels are not claimed identical. No water, boat, roof or rock-wall surface is walkable.',transit:'The main road, both true bridges, dock-side public boardwalk and future west footpath stay public. Optional dock interior and cave chamber retain the original book gates.'}};
function freeze(v){if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.freeze(v);for(const c of Object.values(v))freeze(c);}return v;}
export const BAMBOO_GEOGRAPHY=freeze(data);
export const BAMBOO_SCENE=Object.freeze({version:data.version,width:data.width,height:data.height,artworkWidth:data.artworkWidth,artworkHeight:data.artworkHeight,sourceScale:data.sourceScale,projection:data.projection,footRadius:data.footRadius,speed:data.speed});
