import {NORTHSEA_SCENE} from './geography.js?v=northern-sea-row-2';
import {NORTHSEA_CHART,northseaComponent} from './layout.js?v=northern-sea-row-2';
const S=NORTHSEA_SCENE.sourceScale;
const mask=(id,polygon,foot,height=0)=>{
 const component=id.startsWith('faith')?'faith':id.startsWith('observation')?'mindfulness':'concentration',offset=northseaComponent(component).offset;
 return{id,enabled:true,kind:'painted-landmark',polygon:polygon.map(([x,y])=>[(x+offset.x)*S,(y+offset.y)*S]),foot:{x:(foot[0]+offset.x)*S,y:(foot[1]+offset.y)*S},height:height*.5,artOffset:{x:offset.x*S,y:offset.y*S},artSize:{width:NORTHSEA_CHART.sourceArtworkWidth*S,height:NORTHSEA_CHART.sourceArtworkHeight*S}};
};
// Paths stop in front of these objects; masks also retain natural sea depth
// when a boat passes behind a landmark's tall silhouette.
export const NORTHSEA_OCCLUDERS=Object.freeze([
 mask('faith-stupa',[[275,369],[293,357],[303,345],[318,326],[323,325],[328,350],[341,369],[365,377],[371,406],[346,424],[292,420],[271,404]],[322,423],1.1),
 mask('observation-roof',[[358,631],[403,618],[448,604],[495,591],[543,585],[555,595],[554,607],[502,614],[464,631],[416,649],[373,661],[359,655]],[507,737],.6),
 mask('observation-table',[[390,689],[447,680],[510,681],[567,694],[602,705],[604,734],[583,737],[577,716],[516,719],[452,719],[404,723],[400,737],[389,737]],[500,737],.6),
 mask('concentration-tree',[[932,625],[944,586],[983,555],[1035,538],[1109,540],[1177,559],[1222,590],[1238,630],[1222,657],[1194,663],[1177,692],[1195,710],[1179,725],[1135,725],[1104,707],[1070,725],[1027,723],[1008,710],[1021,688],[998,663],[963,662]],[1100,726],.85),
]);
export function occluderClipPath(o){return'polygon('+o.polygon.map(p=>(p[0]/NORTHSEA_SCENE.width*100)+'% '+(p[1]/NORTHSEA_SCENE.height*100)+'%').join(',')+')';}
