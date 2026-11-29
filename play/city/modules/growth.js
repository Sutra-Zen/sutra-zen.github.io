import {WORLD,MODULES} from './catalog.js?v=completion-notice-1';

// These paths are a visual story, not a statement that reading confers attainment.
// The low city-outline sprite occupies this complete world-space rectangle.
// Final sprites clear the rectangle, so they also clear its inset hexagonal wall.
export const CITY_WALL_BOUNDS=Object.freeze({left:280,top:95,right:1320,bottom:785});
export const CITY_NPCS=Object.freeze([
  {id:'desire',keys:['hindrance_desire'],near:[603,472],far:[155,415],width:84,height:84},
  {id:'anger',keys:['hindrance_anger','hindrance_ill_will'],near:[993,479],far:[1445,410],width:84,height:84},
  {id:'sloth',keys:['hindrance_sloth'],near:[611,619],far:[160,715],width:84,height:84},
  {id:'restlessness',keys:['hindrance_restlessness'],near:[987,622],far:[1445,710],width:84,height:84},
  {id:'doubt',keys:['hindrance_doubt'],near:[807,663],far:[1080,834],width:84,height:80},
  {id:'mara',keys:['mara'],near:[500,130],far:[165,175],width:110,height:166},
].map(npc=>Object.freeze({...npc,keys:Object.freeze(npc.keys),near:Object.freeze(npc.near),far:Object.freeze(npc.far)})));
const knownBooks=new Set(MODULES.map(module=>module.bookId));
export function cityGrowthStage(state={}){
  const completed=state.completed instanceof Set?[...state.completed]:state.completed;
  if(Array.isArray(completed))return new Set(completed.filter(id=>knownBooks.has(id))).size;
  // Older preview callers supply only automatically placed module IDs.
  const placed=new Set(state.placedIds||[]);
  return MODULES.filter(module=>placed.has(module.id)).length;
}
export function cityNpcPosition(npcOrId,stage){
  const npc=typeof npcOrId==='string'?CITY_NPCS.find(candidate=>candidate.id===npcOrId):npcOrId;
  if(!npc)return null;
  const progress=Math.max(0,Math.min(1,(Number(stage)-1)/(MODULES.length-1)));
  const x=npc.near[0]+(npc.far[0]-npc.near[0])*progress;
  const y=npc.near[1]+(npc.far[1]-npc.near[1])*progress;
  const wall=CITY_WALL_BOUNDS;
  return {x,y,progress,distance:Math.hypot(x-WORLD.centre.x,y-WORLD.centre.y),
    outside:x+npc.width/2<wall.left||x-npc.width/2>wall.right||y+npc.height/2<wall.top||y-npc.height/2>wall.bottom};
}
