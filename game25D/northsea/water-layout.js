import {NORTHSEA_CHART,NORTHSEA_ISLAND_LAYOUT,northseaComponent} from './layout.js?v=northern-sea-row-2';
// Uniform coverage of the enlarged ocean, with fixed glints only in painted
// water. The shared CSS owner retains visibility/reduced-motion suspension.
const rectangle=(left,top,right,bottom)=>[[left,top],[right,top],[right,bottom],[left,bottom]];
const shift=(id,polygon)=>{const{offset}=northseaComponent(id);return polygon.map(([x,y])=>[x+offset.x,y+offset.y]);};
const gaps=NORTHSEA_ISLAND_LAYOUT.slice(0,-1).map((island,index)=>{
 const next=NORTHSEA_ISLAND_LAYOUT[index+1],left=island.center.x+(island.sourceBounds.right-island.sourceBounds.left)/2+35,right=next.center.x-(next.sourceBounds.right-next.sourceBounds.left)/2-35;
 return{id:'between-'+island.id+'-'+next.id,count:10,minWidth:12,maxWidth:24,spacing:35,polygon:rectangle(left,430,right,860)};
});
export const NORTHSEA_WATER_LAYOUT=Object.freeze({width:NORTHSEA_CHART.width,height:NORTHSEA_CHART.height,seed:387515,areas:[
 {id:'southern-ocean',count:70,minWidth:14,maxWidth:28,spacing:55,polygon:rectangle(90,900,5905,1160)},
 {id:'northern-ocean',count:55,minWidth:12,maxWidth:25,spacing:45,polygon:rectangle(90,320,5905,410),exclude:[rectangle(1985,290,2080,350)]},
 {id:'western-ocean',count:14,minWidth:13,maxWidth:25,spacing:37,polygon:rectangle(90,430,850,860)},
 {id:'eastern-ocean',count:14,minWidth:13,maxWidth:25,spacing:37,polygon:rectangle(5430,430,5905,860)},
 ...gaps,
 {id:'faith-turquoise-bay',count:5,minWidth:8,maxWidth:15,starRate:0,spacing:17,polygon:shift('faith',[[302,496],[334,488],[381,486],[428,478],[425,505],[382,526],[355,533],[329,520]])},
 {id:'observation-fall',count:3,type:'fall',polygon:shift('mindfulness',[[620,652],[647,652],[655,680],[649,705],[635,703],[628,678]])},
 {id:'lotus-pool',count:5,minWidth:8,maxWidth:15,starRate:0,spacing:17,polygon:shift('concentration',[[1030,747],[1071,735],[1150,736],[1193,750],[1178,772],[1107,779],[1045,768]]),exclude:[shift('concentration',[[1018,741],[1057,741],[1063,764],[1026,767]]),shift('concentration',[[1112,737],[1151,734],[1158,754],[1120,764]]),shift('concentration',[[1080,768],[1120,766],[1124,787],[1082,788]])]},
]});
