// Regional scenery and walking convenience only. No book/story completion writes.
import {WISDOM_LANDMARKS} from './wisdom/routes.js?v=peninsula-journey-1';
import {BAMBOO_LANDMARKS, BAMBOO_BOOK_IDS} from './bamboo/routes.js?v=peninsula-journey-1';
import {EFFORT_LANDMARKS, EFFORT_BOOK_IDS} from './effort/routes.js?v=peninsula-journey-1';
import {SANDSEA_LANDMARKS, SANDSEA_BOOK_IDS} from './sandsea/routes.js?v=peninsula-journey-1';
import {FJORD_LANDMARKS, FJORD_BOOK_IDS} from './fjord/routes.js?v=peninsula-journey-1';

import {createRegionFastTravel} from './region-fast-travel.js?v=single-painted-world-1';
import {PENINSULA_LANDMARKS} from './peninsula/routes.js?v=peninsula-journey-1';
import {NORTHSEA_LANDMARKS,NORTHSEA_BOOK_IDS} from './northsea/routes.js?v=northern-sea-row-2';

export const REGION_WORLD_URL = new URL('./continuous/?v=single-painted-world-1', import.meta.url).href;
export const REGION_VISIT_KEY = 'sutrazen.play.painted-region.v1';
const definitions = Object.freeze({
  wisdom:Object.freeze({title:'智慧王都', landmarks:WISDOM_LANDMARKS, neighbours:['peninsula','bamboo']}),
  bamboo:Object.freeze({title:'禪定竹林', landmarks:BAMBOO_LANDMARKS, neighbours:['wisdom','effort']}),
  effort:Object.freeze({title:'精進平原', landmarks:EFFORT_LANDMARKS, neighbours:['peninsula','bamboo','sandsea']}),
  sandsea:Object.freeze({title:'正念沙海', landmarks:SANDSEA_LANDMARKS, neighbours:['effort','fjord']}),
  peninsula:Object.freeze({title:'八正道半島', landmarks:PENINSULA_LANDMARKS, neighbours:['wisdom','effort','fjord']}),
  fjord:Object.freeze({title:'淨信峽灣', landmarks:FJORD_LANDMARKS, neighbours:['peninsula','sandsea','northsea']}),
  northsea:Object.freeze({title:'北境之海', landmarks:NORTHSEA_LANDMARKS, neighbours:['fjord']}),
});
export const REGIONAL_LANDMARKS = Object.freeze([...WISDOM_LANDMARKS,...BAMBOO_LANDMARKS,...EFFORT_LANDMARKS,...SANDSEA_LANDMARKS,...FJORD_LANDMARKS,...PENINSULA_LANDMARKS,...NORTHSEA_LANDMARKS]);
const known = id => Object.hasOwn(definitions,id);
const finitePoint = p => Number.isFinite(p?.x) && Number.isFinite(p?.z) && Number.isFinite(p?.y);

export function regionForBook(bookId) {
  if (NORTHSEA_BOOK_IDS.includes(bookId)) return 'northsea';
  if (FJORD_BOOK_IDS.includes(bookId)) return 'fjord';
  if (SANDSEA_BOOK_IDS.includes(bookId)) return 'sandsea';
  if (EFFORT_BOOK_IDS.includes(bookId)) return 'effort';
  if (BAMBOO_BOOK_IDS.includes(bookId)) return 'bamboo';
  if (WISDOM_LANDMARKS.some(m => m.bookId === bookId)) return 'wisdom';
  return null;
}

export function getRegionURL(id, options = {}) {
  if (!known(id)) throw new TypeError('Unknown painted region.');
  const url = new URL('./continuous/?v=continuous-world-1',import.meta.url);
  url.searchParams.set('region',id);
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
    const label=id==='peninsula'&&destination==='fjord'?'三十七道品海陸港':definitions[destination].title;
    return {
      id:destination,label,
      point:access?.point,available:access?.available!==false&&finitePoint(access?.point),
      href:getRegionURL(destination,{entry:id}),
      copy:'沿著相接的道路，可以前往'+label+'。',
    };
  });
  if (id === 'fjord') for (const portal of portals) if (portal.id === 'northsea') Object.assign(portal,{kind:'voyage',manualHidden:true,copy:'從三十七道品海陸港選擇船班，前往五根五力群島與七覺支雪峰。'});
  if (id === 'northsea') for (const portal of portals) if (portal.id === 'fjord') Object.assign(portal,{kind:'voyage',label:'三十七道品海陸港',copy:'搭船返回三十七道品海陸港，再前往峽灣或八正道半島。'});
  if (id === 'wisdom') portals.push({
    id:'city',kind:'service',label:'小貓的心靈城池',
    point:terrain.serviceAccess?.('city')?.point,
    available:true,href:new URL('/play/city/?v=single-painted-world-1',import.meta.url).href,
    copy:'走進小貓的心靈城池，看看旅途帶來的變化。',
  });
  if (id === 'fjord') for(const [ferryId,label,actionLabel] of [
    ['faith-ferry','四不壞淨港渡口','搭船前往三十七道品海陸港'],
    ['harbor','三十七道品海陸港','選擇船班目的地'],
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

// Only a deliberate auto-next action computes travel time; rendering labels
// never builds route graphs. The original chapter ID still selects the goal.
const fastestTravel=createRegionFastTravel({regions:definitions,getRegionURL,regionForBook});
export async function resolveRegionAutoDestination(id,{progress,position,signal}) {
  if (!known(id) || !progress.currentBookId) return null;
  if (!regionForBook(progress.currentBookId)) return {type:'world',href:REGION_WORLD_URL};
  const route=await fastestTravel.plan({regionId:id,position,progress,signal});
  if (!route) throw new Error('No supported route to the current chapter.');
  return {...route.destination,routeEstimate:{seconds:route.seconds,regionPath:route.regionPath}};
}
