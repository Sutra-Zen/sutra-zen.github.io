// Walking convenience only: elapsed time through the authored physical floors.
// This module never imports a renderer or changes eligibility, story or storage.
import {createWisdomNavigation} from './wisdom/navigation.js?v=wisdom-traversal-2';

const loaders=Object.freeze({
  wisdom:()=>import('./wisdom/terrain.js?v=peninsula-journey-1'),
  bamboo:()=>import('./bamboo/terrain.js?v=peninsula-journey-1'),
  effort:()=>import('./effort/terrain.js?v=peninsula-journey-1'),
  sandsea:()=>import('./sandsea/terrain.js?v=peninsula-journey-1'),
  fjord:()=>import('./fjord/terrain.js?v=northern-sea-row-2'),
  peninsula:()=>import('./peninsula/terrain.js?v=peninsula-journey-1'),
  northsea:()=>import('./northsea/terrain.js?v=single-painted-world-1'),
});
const finitePoint=p=>Number.isFinite(p?.x)&&Number.isFinite(p?.z);
const copy=p=>({x:p.x,y:p.y??p.height??0,z:p.z});
const pointKey=p=>p.x.toFixed(8)+':'+p.z.toFixed(8);
const positive=v=>Number.isFinite(v)&&v>0;
const FALLBACK_FERRY_SECONDS=10;

async function loadAuthoredRegion(id,progress,definition){
  if(!Object.hasOwn(loaders,id))throw new TypeError('Unknown physical region.');
  const module=await loaders[id]();
  const accessId=id=>{
    const m=definition.landmarks.find(m=>m.id===id);
    return m?.accessLandmarkId||m?.alias||id;
  };
  const eligible=id=>{try{return Boolean(progress.canEnter(accessId(id)));}catch{return false;}};
  const terrain=module.createTerrain({isRegionOpen:eligible,isGateOpen:eligible});
  return {terrain,speed:terrain.geography?.speed,...(typeof module.createNavigation==='function'?{navigation:module.createNavigation(terrain)}:{})};
}

/**
 * regions: the same {id:{neighbours,landmarks}} registry used by region URLs.
 * loadRegion optionally supplies async {terrain,speed,navigation}; its terrain
 * must enforce the supplied progress snapshot and use world-unit coordinates.
 * plan returns the next existing controller destination plus auditable legs.
 * The caller still handles mandatory story/rewards before and after awaiting it.
 */
export function createRegionFastTravel({regions,getRegionURL,regionForBook,loadRegion=loadAuthoredRegion}={}){
  if(!regions||typeof getRegionURL!=='function'||typeof regionForBook!=='function'||typeof loadRegion!=='function')throw new TypeError('Fast travel requires the regional registry and URL/book adapters.');
  const definitions=Object.fromEntries(Object.entries(regions).map(([id,d])=>[id,{
    neighbours:[...(d.neighbours||[])],landmarks:[...(d.landmarks||[])],
  }]));
  const known=id=>typeof id==='string'&&Object.hasOwn(definitions,id);
  const accessIds=[...new Set(Object.values(definitions).flatMap(d=>d.landmarks.flatMap(m=>[m.id,m.accessLandmarkId||m.alias||m.id])))].sort();
  // Cache only static entry/ferry-to-exit plans. Actual start-foot costs are
  // recalculated on every click. At most three eligibility snapshots are kept.
  const snapshots=new Map();
  function snapshot(progress){
    const gates=new Map(accessIds.map(id=>{try{return[id,Boolean(progress.canEnter(id))];}catch{return[id,false];}}));
    const signature=JSON.stringify([...gates]);
    if(!snapshots.has(signature)){
      const state={adapters:new Map(),costs:new Map(),progress:{canEnter:id=>gates.get(id)===true}};
      snapshots.set(signature,state);
      if(snapshots.size>3)snapshots.delete(snapshots.keys().next().value);
    }
    return snapshots.get(signature);
  }
  function getAdapter(state,id){
    if(!state.adapters.has(id))state.adapters.set(id,Promise.resolve().then(()=>loadRegion(id,state.progress,definitions[id])).then(adapter=>{
      const terrain=adapter?.terrain,speed=adapter?.speed??terrain?.geography?.speed;
      if(!terrain||!positive(speed))throw new TypeError('Physical region and positive scene speed are required.');
      const navigation=adapter.navigation||createWisdomNavigation(terrain,{speed});
      if(typeof navigation.plan!=='function')throw new TypeError('Physical route planner is required.');
      return {terrain,speed,navigation};
    }).catch(error=>{state.adapters.delete(id);throw error;}));
    return state.adapters.get(id);
  }
  const url=(from,to)=>getRegionURL(to,{entry:from,auto:'next'});

  async function plan({regionId,position,progress,targetLandmarkId=progress?.currentLandmarkId,signal}={}){
    if(signal?.aborted)return null;
    if(!known(regionId)||!finitePoint(position)||!progress||!progress.currentBookId)return null;
    const primary=regionForBook(progress.currentBookId);
    let targetRegion=known(primary)&&definitions[primary].landmarks.some(m=>m.id===targetLandmarkId)?primary:null;
    if(!targetRegion)targetRegion=Object.keys(definitions).find(id=>definitions[id].landmarks.some(m=>m.id===targetLandmarkId))||null;
    if(!targetRegion)return null;
    const landmark=definitions[targetRegion].landmarks.find(m=>m.id===targetLandmarkId);
    const accessId=landmark.accessLandmarkId||landmark.alias||landmark.id;
    try{if(!progress.canEnter(accessId))return null;}catch{return null;}
    const state=snapshot(progress),localCosts=new Map(),records=new Map(),queue=[];
    const first=await getAdapter(state,regionId);
    const radius=first.terrain.geography?.footRadius??.2;
    if(!first.terrain.isWalkable(position.x,position.z,radius))return null;
    const startKey='start',goalKey='goal';
    records.set(startKey,{key:startKey,regionId,point:copy(position),seconds:0,previous:null,legs:[],action:null});queue.push(records.get(startKey));
    let goal=null;
    async function walk(from,to,toId){
      const adapter=await getAdapter(state,from.regionId),{terrain,speed,navigation}=adapter;
      if(!finitePoint(to))return null;
      const fromBank=terrain.bankForPoint?.(from.point),toBank=terrain.bankForPoint?.(to);
      if(fromBank&&toBank&&fromBank!==toBank)return null;
      const key=from.regionId+'|'+pointKey(from.point)+'>'+pointKey(to),cache=from.key===startKey?localCosts:state.costs;
      if(!cache.has(key)){
        // Give the planning/stopping UI a frame between CPU floor searches.
        // A cache hit needs no renderer, animation frame or document access.
        await new Promise(resolve=>setTimeout(resolve,0));
        if(signal?.aborted)return null;
        const route=navigation.plan(from.point,to);
        cache.set(key,route&&Number.isFinite(route.distance)&&route.distance>=0?{distance:route.distance,...(Number.isFinite(route.seconds)&&route.seconds>=0?{seconds:route.seconds}:{}),routeIds:[...(route.routesUsed||[])],radius:route.radius??terrain.geography?.footRadius??.2}:null);
      }
      const route=cache.get(key);
      return route?{type:'walk',regionId:from.regionId,id:toId,from:copy(from.point),to:copy(to),distance:route.distance,speed,seconds:route.seconds??route.distance/speed,routeIds:[...route.routeIds],radius:route.radius}:null;
    }
    function relax(from,key,toRegion,point,legs,action){
      const seconds=from.seconds+legs.reduce((sum,l)=>sum+l.seconds,0),old=records.get(key);
      if(old&&old.seconds<=seconds+1e-9)return;
      const record={key,regionId:toRegion,point:copy(point),seconds,previous:from.key,legs,action};
      records.set(key,record);queue.push(record);
    }
    while(queue.length){
      if(signal?.aborted)return null;
      queue.sort((a,b)=>a.seconds-b.seconds);
      const current=queue.shift();
      if(records.get(current.key)!==current)continue;
      if(current.key===goalKey){goal=current;break;}
      const {terrain}=await getAdapter(state,current.regionId),definition=definitions[current.regionId];
      if(current.regionId===targetRegion){
        const access=terrain.landmarkAccess?.(targetLandmarkId),point=access?.interaction||access?.approach||access?.point;
        const leg=await walk(current,point,targetLandmarkId);
        if(leg)relax(current,goalKey,current.regionId,point,[leg],{type:'landmark',id:targetLandmarkId});
      }
      for(const neighbour of definition.neighbours){
        if(!known(neighbour)||!definitions[neighbour].neighbours.includes(current.regionId))continue;
        const exit=terrain.portalAccess?.(neighbour);
        if(!exit||exit.available===false||!finitePoint(exit.point))continue;
        const leg=await walk(current,exit.point,neighbour);
        if(!leg)continue;
        const next=await getAdapter(state,neighbour),arrival=next.terrain.portalAccess?.(current.regionId);
        if(!arrival||arrival.available===false||!finitePoint(arrival.arrival)||!next.terrain.isWalkable(arrival.arrival.x,arrival.arrival.z,next.terrain.geography?.footRadius??.2))continue;
        const transfer={type:'portal',regionId:current.regionId,toRegionId:neighbour,id:neighbour,seconds:0};
        relax(current,neighbour+'|entry:'+current.regionId,neighbour,arrival.arrival,[leg,transfer],{type:'portal',id:neighbour,href:url(current.regionId,neighbour)});
      }
      for(const ferry of terrain.geography?.ferries||[]){
        const access=terrain.ferryAccess?.(ferry.id);
        if(!access||access.available===false||!finitePoint(access.boarding)||!finitePoint(access.arrival))continue;
        const bank=terrain.bankForPoint?.(current.point);
        if(bank&&bank!==access.fromBank)continue;
        const seconds=access.duration??FALLBACK_FERRY_SECONDS;
        if(!Number.isFinite(seconds)||seconds<4||seconds>30)continue;
        const leg=await walk(current,access.boarding,ferry.id);
        if(!leg||!terrain.isWalkable(access.arrival.x,access.arrival.z,terrain.geography?.footRadius??.2))continue;
        const ride={type:'ferry',regionId:current.regionId,id:ferry.id,fromBank:access.fromBank,toBank:access.toBank,from:copy(access.boarding),to:copy(access.arrival),seconds};
        relax(current,current.regionId+'|ferry:'+ferry.id,current.regionId,access.arrival,[leg,ride],{type:'ferry',id:ferry.id});
      }
    }
    if(!goal)return null;
    const trace=[];
    for(let record=goal;record.previous!==null;record=records.get(record.previous))trace.push(record);
    trace.reverse();
    const legs=trace.flatMap(record=>record.legs),regionPath=[regionId];
    for(const leg of legs)if(leg.type==='portal')regionPath.push(leg.toRegionId);
    const destination={...trace[0].action};
    // A ferry finishes on the other shore of the same page. Resume the next
    // chosen local portal/landmark after docking, before reloading any region.
    if(destination.type==='ferry'&&trace[1])destination.afterDestination={...trace[1].action};
    return {destination,seconds:goal.seconds,legs,regionPath,targetRegion,targetLandmarkId};
  }
  return Object.freeze({plan,clear:()=>snapshots.clear()});
}
