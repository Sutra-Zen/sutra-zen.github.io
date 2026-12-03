import {NORTHSEA_CHART,northseaComponent} from './layout.js?v=northern-sea-row-2';
import {NORTHSEA_LEGACY_SURFACES} from './geography.js?v=northern-sea-row-2';
const OLD_ORIGIN={x:1045,y:588.125},PPU=24,PITCH=Math.PI/4,SIN=Math.sin(PITCH),COS=Math.cos(PITCH);
const EPS=1e-7;
function world([x,y,height=0]){return[(x-OLD_ORIGIN.x)/PPU,((y-OLD_ORIGIN.y)/PPU+height*COS)/SIN,height];}
function triangleHeight(x,z,[a,b,c]){
 const denominator=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(denominator)<EPS)return null;
 const u=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(z-c[1]))/denominator,v=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(z-c[1]))/denominator,w=1-u-v;
 return u>=-EPS&&v>=-EPS&&w>=-EPS?u*a[2]+v*b[2]+w*c[2]:null;
}
const componentByPath=new Map(NORTHSEA_LEGACY_SURFACES.map(surface=>[surface.pathId,surface.component]));
const legacyFloors=NORTHSEA_LEGACY_SURFACES.map(surface=>{const polygon=surface.polygon.map(world);return{component:surface.component,triangles:polygon.slice(1,-1).map((point,i)=>[polygon[0],point,polygon[i+2]])};});
/** Only old dry floors migrate. Old ocean coordinates never choose an island
 * from a last-selected label: they return null for the controller's new entry. */
export function migrateNorthseaPosition(saved,{terrain}={}){
 if(saved?.version!==1||!Number.isFinite(saved.x)||!Number.isFinite(saved.z)||saved.layoutVersion)return null;
 let match=null;
 for(const floor of legacyFloors)for(const triangle of floor.triangles){const height=triangleHeight(saved.x,saved.z,triangle);if(height!==null&&(!match||height>match.height))match={component:floor.component,height};}
 if(!match)return null;
 const{offset}=northseaComponent(match.component),scale=NORTHSEA_CHART.sourceScale;
 const migrated={...saved,version:1,layoutVersion:NORTHSEA_CHART.version,x:saved.x+(offset.x*scale+OLD_ORIGIN.x-NORTHSEA_CHART.width*scale/2)/PPU,z:saved.z+(offset.y*scale+OLD_ORIGIN.y-NORTHSEA_CHART.height*scale/2)/(PPU*SIN)};
 if(terrain){
  const surface=terrain.sample(migrated.x,migrated.z,{radius:terrain.geography?.footRadius??.2});
  if(!surface.walkable||surface.transport!=='walk'||componentByPath.get(surface.pathId)!==match.component)return null;
 }
 return migrated;
}
