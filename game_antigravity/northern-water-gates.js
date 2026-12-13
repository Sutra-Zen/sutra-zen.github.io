// AG-only positive water registrations. No image or shared terrain is changed.
// These polygons stop before the visible shore/surf/rocks. The two existing
// nativeOwnership sea regions retain their published reviewed coordinates.
import {SCENERY_PLATES} from '../game25D/earth-roads/scenery-layout.js?v=title-north-books-1';
import {PREPARED_ART} from '../game25D/earth-roads/prepared/manifest.js?v=title-north-books-1';
import {PAINTED_ATLAS_WATERS,atlasRoadPolygon} from '../game25D/continuous/painted-roads.js?v=title-north-books-1';
export const NORTHERN_WATER_VERSION='harbor-water-continuity-20261213-2';
export const NORTHERN_WATER_BOUNDS=Object.freeze({left:628.75,right:11750,top:1125,bottom:2200});
const prefix=(w,lower)=>[[0,0],[w,0],...lower.slice().reverse()];
const native={
 'coast-sandsea-north':prefix(2170,[[0,120],[250,200],[500,230],[750,250],[1000,275],[1250,285],[1500,305],[1750,350],[1950,395],[2170,405]]),
 'coast-effort-north':prefix(1875,[[0,130],[250,150],[500,160],[750,160],[1000,155],[1250,160],[1500,170],[1750,180],[1875,180]]),
 'coast-bamboo-north':prefix(2170,[[0,130],[400,170],[800,120],[1200,110],[1600,100],[1850,55],[2170,65]]),
 'coast-wisdom-north':prefix(2172,[[0,155],[500,155],[950,145],[1250,135],[1550,155],[1850,165],[2172,165]]),
 'coast-join-fjord-sandsea-north':[[0,0],[1158,0],[1158,750],[950,700],[750,650],[500,600],[200,600],[80,600],[80,200],[0,200]],
 'coast-join-sandsea-effort-north':prefix(980,[[0,690],[120,695],[240,720],[340,780],[450,820],[560,880],[680,890],[800,910],[900,925],[980,935]]),
 'coast-join-effort-bamboo-north':prefix(1139,[[0,600],[220,565],[420,540],[560,560],[750,590],[950,640],[1139,640]]),
 'coast-join-bamboo-wisdom-north':prefix(1233,[[0,315],[160,315],[240,300],[340,305],[400,300],[520,320],[700,330],[890,320],[1000,325],[1090,310],[1233,310]]),
};
const fjordNorthSea=[
 [[0,0],[1100,0],[1080,200],[950,230],[800,210],[650,180],[400,230],[0,260]],
 [[1330,0],[1610,0],[1600,350],[1560,475],[1350,475],[1330,350]],
 [[1930,0],[2173,0],[2173,230],[2020,210],[1930,150]],
];
const mouth=PAINTED_ATLAS_WATERS.find(s=>s.id==='fjord-painted-open-sea-mouth');
const mouthPolygon=atlasRoadPolygon(mouth);
export const NORTHERN_COAST_WATER_GATES=Object.freeze(SCENERY_PLATES.filter(s=>s.top<2200&&s.top+s.height>1125).map(s=>{
 const r=PREPARED_ART.assets.scenery[s.id],size=r.metadata.crop.slice(2);
 const original=s.nativeOwnership?.waterFeather?.regionsNative;
 const polygons=s.id==='coast-fjord-north'?fjordNorthSea:s.id==='fjord-sea-mouth'?[mouthPolygon.map(([x,y])=>[(x-s.left)/s.width*size[0],(y-s.top)/s.height*size[1]])]:native[s.id]?[native[s.id]]:(original||[]);
 return Object.freeze({id:s.id,left:s.left,top:s.top,width:s.width,height:s.height,nativeSize:size,
  source:r.file,sourcePolygons:polygons,basis:native[s.id]||s.id==='coast-fjord-north'?'conservative sea-only prefix traced from current native prepared artwork':original?'published reviewed sea-only native ownership region':'no added water inside this painting',
  ownedContour:s.ownedContour||null,polygons:polygons.map(p=>p.map(([x,y])=>[s.left+x/size[0]*s.width,s.top+y/size[1]*s.height]))});
}));
export function insideWaterPolygon(x,y,p){let yes=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])yes=!yes;}return yes;}
export function certifiedNorthernWaterPixel(x,y){
 const b=NORTHERN_WATER_BOUNDS;if(x<b.left||x>b.right||y<b.top||y>b.bottom)return false;
 if(x>=2488&&x<4778&&y>=2041)return false;
 for(const s of NORTHERN_COAST_WATER_GATES){
  if(x<s.left||x>=s.left+s.width||y<s.top||y>=s.top+s.height)continue;
  if(s.ownedContour&&!insideWaterPolygon(x,y,s.ownedContour))continue;
  if(s.id==='fjord-sea-mouth'&&insideWaterPolygon(x,y,mouthPolygon))continue;
  if(!s.polygons.some(p=>insideWaterPolygon(x,y,p)))return false;
 }
 return true;
}
