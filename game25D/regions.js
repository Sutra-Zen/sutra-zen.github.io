// Regional scenery and walking convenience only. No book/story completion writes.
import {WISDOM_LANDMARKS} from './wisdom/routes.js?v=edge-wayfinding-1';
import {BAMBOO_LANDMARKS, BAMBOO_BOOK_IDS} from './bamboo/routes.js?v=edge-wayfinding-1';
import {EFFORT_LANDMARKS, EFFORT_BOOK_IDS} from './effort/routes.js?v=edge-wayfinding-1';
import {SANDSEA_LANDMARKS, SANDSEA_BOOK_IDS} from './sandsea/routes.js?v=edge-wayfinding-1';
import {FJORD_LANDMARKS, FJORD_BOOK_IDS} from './fjord/routes.js?v=edge-wayfinding-1';

export const REGION_WORLD_URL = new URL('./world/?v=edge-wayfinding-1&view=world', import.meta.url).href;
export const REGION_VISIT_KEY = 'sutrazen.play.painted-region.v1';
const definitions = Object.freeze({
  wisdom:Object.freeze({title:'智慧王都', landmarks:WISDOM_LANDMARKS, neighbours:['bamboo']}),
  bamboo:Object.freeze({title:'禪定竹林', landmarks:BAMBOO_LANDMARKS, neighbours:['wisdom','effort']}),
  effort:Object.freeze({title:'精進平原', landmarks:EFFORT_LANDMARKS, neighbours:['bamboo','sandsea']}),
  sandsea:Object.freeze({title:'正念沙海', landmarks:SANDSEA_LANDMARKS, neighbours:['effort','fjord']}),
  fjord:Object.freeze({title:'淨信峽灣', landmarks:FJORD_LANDMARKS, neighbours:['sandsea']}),
});
export const REGIONAL_LANDMARKS = Object.freeze([...WISDOM_LANDMARKS,...BAMBOO_LANDMARKS,...EFFORT_LANDMARKS,...SANDSEA_LANDMARKS,...FJORD_LANDMARKS]);
const known = id => Object.hasOwn(definitions,id);
const finitePoint = p => Number.isFinite(p?.x) && Number.isFinite(p?.z) && Number.isFinite(p?.y);

export function regionForBook(bookId) {
  if (FJORD_BOOK_IDS.includes(bookId)) return 'fjord';
  if (SANDSEA_BOOK_IDS.includes(bookId)) return 'sandsea';
  if (EFFORT_BOOK_IDS.includes(bookId)) return 'effort';
  if (BAMBOO_BOOK_IDS.includes(bookId)) return 'bamboo';
  if (WISDOM_LANDMARKS.some(m => m.bookId === bookId)) return 'wisdom';
  return null;
}

export function getRegionURL(id, options = {}) {
  if (!known(id)) throw new TypeError('Unknown painted region.');
  const url = new URL('./'+id+'/?v=edge-wayfinding-1',import.meta.url);
  if (definitions[id].landmarks.some(m => m.id === options.landmark)) url.searchParams.set('landmark',options.landmark);
  if (definitions[id].neighbours.includes(options.entry)) {
    url.searchParams.set('entry',options.entry);
    if (options.auto === 'next') url.searchParams.set('auto','next');
  }
  return url.href;
}

export function rememberRegionVisit(id, progress, storage) {
  if (!known(id)) return false;
  try {
    const target = storage ?? globalThis.localStorage;
    target.setItem(REGION_VISIT_KEY,JSON.stringify({version:1,id,bookAtVisit:progress.currentBookId}));
    return true;
  } catch { return false; }
}

function lastRegion(progress,storage) {
  try {
    const raw = JSON.parse((storage ?? globalThis.localStorage).getItem(REGION_VISIT_KEY)||'null');
    return raw?.version === 1 && known(raw.id) && raw.bookAtVisit === progress.currentBookId ? raw.id : null;
  } catch { return null; }
}

// The caller must handle train/mandatory dialogue/rewards/ending before this.
// Keep explicit full-world visits, and return city/shelf to the current region.
// On a newly completed book, prefer the new chapter's region over the old visit.
export function getWorldRegionRedirect(progress, search = '', {storage} = {}) {
  if (new URLSearchParams(search).get('view') === 'world') return null;
  const id = lastRegion(progress,storage) || (progress.currentBookId === null ? 'wisdom' : regionForBook(progress.currentBookId));
  if (!id) return null;
  return getRegionURL(id,{landmark:progress.currentLandmarkId});
}

export function regionPortals(id,terrain) {
  if (!known(id)) return [];
  const portals = definitions[id].neighbours.map(destination => {
    const access = terrain.portalAccess?.(destination);
    return {
      id:destination,label:definitions[destination].title,
      point:access?.point,available:access?.available!==false&&finitePoint(access?.point),
      href:getRegionURL(destination,{entry:id}),
      copy:'沿著相接的小徑，可以前往'+definitions[destination].title+'。',
    };
  });
  if (id === 'wisdom') portals.push({
    id:'city',kind:'service',label:'小貓的心靈城池',
    point:terrain.serviceAccess?.('city')?.point,
    available:true,href:new URL('/play/city/?v=painted-world-game-1',import.meta.url).href,
    copy:'走進小貓的心靈城池，看看旅途帶來的變化。',
  });
  if (id === 'effort') for (const [destination,label,copy] of [
    ['peninsula','八正道半島・正定區','木橋街南端通往八正道半島的道路已預留。'],
  ]) portals.push({id:destination,label,point:terrain.portalAccess?.(destination)?.point,available:false,href:null,copy});
  if (id === 'fjord') for(const [ferryId,label,actionLabel] of [
    ['faith-ferry','四不壞淨港渡口','搭船前往三十七道品海陸港'],
    ['harbor','三十七道品海陸港','搭船返回四不壞淨港'],
  ]){
    const access=terrain.ferryAccess?.(ferryId);
    portals.push({id:ferryId,kind:'ferry',label,actionLabel,point:access?.point,available:access?.available===true,copy:'走近碼頭，再搭船往返兩岸。'});
  }
  return portals.filter(p => finitePoint(p.point));
}

export function resolveRegionArrival(id,{terrain,progress,search=globalThis.location?.search||''}) {
  if (!known(id)) return null;
  const params = new URLSearchParams(search), from = params.get('entry');
  if (!definitions[id].neighbours.includes(from)) return null;
  const point = terrain.portalAccess?.(from)?.arrival;
  if (!finitePoint(point) || !terrain.isWalkable(point.x,point.z,terrain.geography.footRadius)) return null;
  const selected = definitions[id].landmarks.find(m => m.id === progress.currentLandmarkId)?.id;
  return {point:{...point},selected,autoNext:params.get('auto') === 'next'};
}

export function resolveRegionAutoDestination(id,{progress}) {
  if (!known(id) || !progress.currentBookId) return null;
  const target = definitions[id].landmarks.find(m => m.id === progress.currentLandmarkId);
  if (target) return {type:'landmark',id:target.id};
  const destination = regionForBook(progress.currentBookId);
  const next = nextRegionOnRoute(id,destination);
  if (next) return {
    type:'portal',id:next,href:getRegionURL(next,{entry:id,auto:'next'}),
  };
  return {type:'world',href:REGION_WORLD_URL};
}

// Choose only an adjacent authored exit. Each next region resumes walking
// toward the same original chapter; passing through never starts a reader.
function nextRegionOnRoute(from,to) {
  if (!known(from)||!known(to)||from===to) return null;
  const queue=[{id:from,first:null}],seen=new Set([from]);
  for (let i=0;i<queue.length;i++) for (const id of definitions[queue[i].id].neighbours) {
    if (seen.has(id)) continue;
    const first=queue[i].first||id;
    if (id===to) return first;
    seen.add(id);queue.push({id,first});
  }
  return null;
}
