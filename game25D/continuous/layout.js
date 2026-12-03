// Logical painting pixels. Every module retains its original 1.25 source scale;
// only open coastal-road/ocean gaps are expanded between rigid artwork pieces.
export const CONTINUOUS_VERSION='continuous-world-1';
const scale=1.25;
const mainland=[
 ['fjord',0,1800,2088.75,1176.25],
 ['sandsea',2268.75,1901.25,2090,1176.25],
 ['effort',4538.75,2305,2088.75,1176.25],
 ['bamboo',6807.5,2370,2090,1176.25],
 ['wisdom',9077.5,2251.25,2455,1001.25],
];
export const CONTINUOUS_COLUMNS=Object.freeze({faith:1931.25,mindfulness:3633.75,energy:5903.125,concentration:8172.5,wisdom:10625});
const rect=(left,top,width,height)=>({left,top,width,height,right:left+width,bottom:top+height});
function piece(regionId,id,left,right,height,x,y){return Object.freeze({regionId,id,sourceRect:Object.freeze(rect(left,0,right-left,height)),offset:Object.freeze({x,y}),atlasRect:Object.freeze(rect(left+x,y,right-left,height))});}
const pieces=mainland.map(([id,x,y,w,h])=>piece(id,id,0,w,h,x+320,y));
const peninsulaCuts=[0,390,650,950,1240,1672].map(v=>v*scale);
const peninsulaAnchors=[180,522,840,1100,1383].map(v=>v*scale);
const peninsulaColumns=[1051.25,CONTINUOUS_COLUMNS.mindfulness,CONTINUOUS_COLUMNS.energy,CONTINUOUS_COLUMNS.concentration,CONTINUOUS_COLUMNS.wisdom];
for(let i=0;i<5;i++)pieces.push(piece('peninsula',['harbor','mindfulness','ethics','concentration','wisdom'][i],peninsulaCuts[i],peninsulaCuts[i+1],1176.25,peninsulaColumns[i]-peninsulaAnchors[i],3850));
const northCuts=[0,2000,3250,4500,5750,7500],northAnchors=[1375,2625,3875,5125,6375],northColumns=Object.values(CONTINUOUS_COLUMNS);
for(let i=0;i<5;i++)pieces.push(piece('northsea',['faith','mindfulness','energy','concentration','wisdom'][i],northCuts[i],northCuts[i+1],1500,northColumns[i]-northAnchors[i],0));
export const CONTINUOUS_PIECES=Object.freeze(pieces);
export const CONTINUOUS_SCENE=Object.freeze({version:CONTINUOUS_VERSION,width:11920,height:5100,artworkWidth:9536,artworkHeight:4080,sourceScale:scale,projection:Object.freeze({origin:Object.freeze({x:0,y:0}),pixelsPerWorldUnit:24,pitch:Math.PI/4}),footRadius:.2,speed:5.6});
export const CONTINUOUS_LAYOUT=Object.freeze({version:CONTINUOUS_VERSION,sourceScale:scale,pieces:CONTINUOUS_PIECES,columns:CONTINUOUS_COLUMNS,width:CONTINUOUS_SCENE.width,height:CONTINUOUS_SCENE.height,northseaBounds:Object.freeze(rect(392.5,350,11357.5,1125))});
export const REGION_IDS=Object.freeze(['wisdom','bamboo','effort','sandsea','fjord','peninsula','northsea']);
export function sourcePiece(regionId,pixel){
 const list=pieces.filter(p=>p.regionId===regionId),x=pixel.x;
 return list.find((p,i)=>x>=p.sourceRect.left-1e-8&&(x<p.sourceRect.right-1e-8||i===list.length-1&&x<=p.sourceRect.right+1e-8))||null;
}
export function sourceToAtlas(regionId,pixel){const p=sourcePiece(regionId,pixel);return p?{...pixel,x:pixel.x+p.offset.x,y:pixel.y+p.offset.y,pieceId:p.id}:null;}
export function atlasToSourceCandidates(pixel,{margin=0}={}){return pieces.filter(p=>pixel.x>=p.atlasRect.left-margin&&pixel.x<=p.atlasRect.right+margin&&pixel.y>=p.atlasRect.top-margin&&pixel.y<=p.atlasRect.bottom+margin).map(p=>({regionId:p.regionId,pieceId:p.id,piece:p,pixel:{x:pixel.x-p.offset.x,y:pixel.y-p.offset.y}}));}
export const LAYOUT=CONTINUOUS_LAYOUT;
export const SCENE=CONTINUOUS_SCENE;
