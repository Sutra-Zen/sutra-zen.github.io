/** Time-weighted physical walking/sailing through the continuous painting.
 * The same live terrain solver checks manual movement, graph edges and steps.
 * Lazy graph validation checks the shortest candidate rather than every
 * outgoing edge. Cached checks are invalidated when chapter gates close.
 */
import {CONTINUOUS_TRAVEL_SPEED,CONTINUOUS_SEA_SPEED} from './painted-roads.js?v=title-north-books-1';
export function createContinuousNavigation(terrain, options = {}) {
  if (!terrain?.routes || typeof terrain.isWalkable !== 'function' ||
      typeof terrain.solveMotion !== 'function' || typeof terrain.heightAt !== 'function') {
    throw new TypeError('Continuous navigation requires the live walking terrain.');
  }
  const radius = options.radius ?? terrain.geography?.footRadius ?? .2;
  const speed = options.speed ?? terrain.geography?.speed ?? CONTINUOUS_TRAVEL_SPEED;
  // Walking stays at 8.4; the restored small boat sails twice as fast. The
  // admissible lower-bound heuristic includes the actual fastest transport.
  const maximumSpeed = Math.max(speed, terrain.geography?.seaSpeed ?? CONTINUOUS_SEA_SPEED, options.maximumSpeed ?? CONTINUOUS_SEA_SPEED);
  const costSpacing = options.costSpacing ?? .15;
  const paceAt = p => {
    const value = terrain.speedAt?.(p) ?? speed;
    return Number.isFinite(value) && value > 0 ? value : speed;
  };
  const uniformPace=Number.isFinite(terrain.geography?.uniformTravelSpeed)?terrain.geography.uniformTravelSpeed:null;
  const mergeDistance = options.mergeDistance ?? .2;
  const junctionDistance = options.junctionDistance ?? 1;
  const arrivalRadius = options.arrivalRadius ?? .08;
  const waypointSpacing = options.waypointSpacing ?? .6;
  const joinLimit = options.joinLimit ?? 36;
  const maxJoinDistance = options.maxJoinDistance ?? 12;
  for (const [name, value] of Object.entries({radius, speed, mergeDistance,junctionDistance, arrivalRadius, waypointSpacing, maxJoinDistance, maximumSpeed, costSpacing})) {
    if (!Number.isFinite(value) || value <= 0) throw new RangeError(name + ' must be positive.');
  }
  if (!Number.isInteger(joinLimit) || joinLimit < 1) throw new RangeError('joinLimit must be a positive integer.');
  const EPS = 1e-6, reachTolerance = .012;
  const sharedChecks=new Map(),sharedTimes=new Map();let eligibilityState=null;
  const finitePoint = p => Number.isFinite(p?.x) && Number.isFinite(p?.z);
  const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const key = p => p.x.toFixed(6) + ':' + p.z.toFixed(6);
  function onFloor(p) {
    if (!finitePoint(p)) return null;
    const y = terrain.heightAt(p.x, p.z);
    return Number.isFinite(y) ? {x:p.x, y, z:p.z} : null;
  }
  const walkable = p => Boolean(p && terrain.isWalkable(p.x, p.z, radius));
  const nodes = [], nodeKeys = new Map(), segments = [], baseEdges = [];
  function node(p) {
    const k = key(p);
    if (!nodeKeys.has(k)) { nodeKeys.set(k, nodes.length); nodes.push({x:p.x, z:p.z}); }
    return nodeKeys.get(k);
  }
  for (const route of terrain.routes) {
    const points = route.points || [];
    for (let i = 1; i < points.length; i++) {
      if (!finitePoint(points[i-1]) || !finitePoint(points[i])) continue;
      const a = node(points[i-1]), b = node(points[i]);
      if (a === b) continue;
      segments.push({a, b, routeId:route.id});
      baseEdges.push({a, b, routeId:route.id});
    }
  }
  const routeNodeCount=nodes.length;
  const transportEdges=new Map();
  for(const link of [...(terrain.transportLinks||[]),...(terrain.navigationBoatApproaches||[]).slice(0,64).map(a=>a.transition)]){const a=node(link.from),b=node(link.to);baseEdges.push({a,b,routeId:link.id,transition:link});transportEdges.set(key(link.from)+'>'+key(link.to),link);}
  // Nearby shared junctions are connected, rather than moving a narrow route's
  // centreline to another point. Their short connector is checked at plan time.
  for (let a = 0; a < nodes.length; a++) for (let b = a + 1; b < nodes.length; b++) {
    if (distance(nodes[a], nodes[b]) <= Math.max(mergeDistance,junctionDistance)) baseEdges.push({a, b, routeId:null});
  }
  function projection(p, segment) {
    const a = nodes[segment.a], b = nodes[segment.b], dx = b.x-a.x, dz = b.z-a.z;
    const t = Math.max(0, Math.min(1, ((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz)));
    const q = {x:a.x+dx*t, z:a.z+dz*t};
    return {...q, t, distance:distance(p,q), segment};
  }
  function candidates(p) {
    const result = segments.map(s => projection(p,s)).sort((a,b) => a.distance-b.distance);
    const nearest = result[0]?.distance ?? Infinity;
    return result.filter(q => q.distance <= maxJoinDistance && q.distance <= nearest+6).slice(0,joinLimit);
  }
  function plan(start, target) {
    const signature=terrain.navigationSignature?.()??'static';
    if(signature!==eligibilityState){
      let closes=true;try{const before=eligibilityState===null?{}:JSON.parse(eligibilityState),after=JSON.parse(signature);closes=Object.keys(before).some(id=>before[id]&&!after[id]);}catch{}
      if(closes)sharedChecks.clear();else for(const[k,v]of sharedChecks)if(!v)sharedChecks.delete(k);
      eligibilityState=signature;
    }
    const origin = onFloor(start), destination = onFloor(target);
    if (!walkable(origin) || !walkable(destination)) return null;
    const checks = new Map(), pointChecks = new Map(), timeChecks = sharedTimes;
    let checkedEdges = 0,sharedClearanceCacheHits=0;
    function clearPoint(p) {
      const k=key(p);
      if (!pointChecks.has(k)) pointChecks.set(k,walkable(p));
      return pointChecks.get(k);
    }
    function clear(a,b) {
      if (distance(a,b) < EPS) return walkable(a);
      const k = key(a)+'>'+key(b);
      if (!checks.has(k)) {
        if(sharedChecks.has(k)){sharedClearanceCacheHits++;checks.set(k,sharedChecks.get(k));return checks.get(k);}
        checkedEdges++;
        const transport=transportEdges.get(k);
        if(transport){const valid=Boolean(terrain.validTransportLink?.(transport));checks.set(k,valid);sharedChecks.set(k,valid);return valid;}
        const length=distance(a,b),boatYaw=Math.atan2(b.x-a.x,b.z-a.z);
        // These samples can only reject a chord. A passing chord still goes
        // through the same fine-step motor as manual movement below.
        let rejected=!clearPoint(a)||!clearPoint(b);
        const count=Math.max(1,Math.ceil(length/.7));
        for(let i=0;!rejected&&i<=count;i++)rejected=!terrain.isWalkable(a.x+(b.x-a.x)*i/count,a.z+(b.z-a.z)*i/count,radius,{boatYaw});
        if(rejected)checks.set(k,false);
        else{const q=terrain.solveMotion(a,{x:b.x-a.x,z:b.z-a.z},{radius,boatYaw});checks.set(k,Boolean(!q.invalidStart&&!q.blocked&&q.walkable!==false&&distance(q,b)<=reachTolerance));}
        if(sharedChecks.size>15000)sharedChecks.clear();sharedChecks.set(k,checks.get(k));
      }
      return checks.get(k);
    }
    function elapsed(a,b) {
      const k=key(a)+'>'+key(b);
      if(!timeChecks.has(k)){
        const length=distance(a,b),count=Math.max(1,Math.ceil(length/costSpacing));
        if(uniformPace){if(timeChecks.size>40000)timeChecks.clear();timeChecks.set(k,length/uniformPace);return length/uniformPace;}
        let seconds=0;
        for(let i=0;i<count;i++){
          const t=(i+.5)/count,p={x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t};
          seconds+=length/count/paceAt(p);
        }
        if(timeChecks.size>40000)timeChecks.clear();
        timeChecks.set(k,seconds);
      }
      return timeChecks.get(k);
    }
    function result(points, routesUsed, joinDistances, method) {
      // The graph supplies connectivity, not compulsory guide zigzags. A
      // shortcut must be physically clear AND no slower at the actual land/
      // sea paces. Never cut across an explicit boarding or landing handoff.
      if(points.length>1){
        const prefix=[];let previous=origin,total=0;
        for(const p of points){total+=elapsed(previous,p);prefix.push(total);previous=p;}
        const simplified=[];let from=origin,i=0;
        while(i<points.length){
          if(points[i].transportTransition){simplified.push(points[i]);from=points[i++];continue;}
          const barrier=points.findIndex((p,j)=>j>i&&p.transportTransition);let far=barrier<0?points.length-1:barrier-1;
          while(far>i&&(elapsed(from,points[far])>prefix[far]-(prefix[i-1]??0)+1e-8||!clear(from,points[far])))far--;
          simplified.push(points[far]);from=points[far];i=far+1;
        }
        points=simplified;
      }
      // A graph corner is only a connectivity hint. In open water the
      // shortest legal turn into a bay can lie INSIDE the incoming leg;
      // testing only authored vertices needlessly overshoots that entrance.
      // Refine the initial sailing run against its unchanged final water
      // anchor. Every accepted chord AND its complete turning sweep use the
      // live hull solver. Never cross or move a boarding/landing transition.
      let seaApproachRefinement = null;
      if (terrain.navigationSeaRefinement === true && terrain.isSailing?.(origin) && points.length > 1) {
        const barrier = points.findIndex(p => p.transportTransition);
        const endIndex = barrier < 0 ? points.length - 1 : barrier - 1;
        const run = points.slice(0, endIndex + 1);
        if (run.length > 1 && run.every(p => terrain.isSailing(p))) {
          const legs = []; let from = origin, length = 0, seconds = 0;
          for (let i = 0; i < run.length; i++) {
            const to = run[i], size = distance(from, to);
            legs.push({from, to, index:i, start:length, size, seconds});
            length += size; seconds += elapsed(from, to); from = to;
          }
          const anchor = run.at(-1), budget = 14;
          let probes = 0, best = null, bestSeconds = seconds;
          function examine(along) {
            if (probes >= budget || along <= EPS || along >= length - EPS) return null;
            const leg = legs.find(l => along <= l.start + l.size + EPS);
            if (!leg || leg.size < EPS) return;
            const fraction = Math.max(0, Math.min(1, (along-leg.start)/leg.size));
            const point = onFloor({x:leg.from.x+(leg.to.x-leg.from.x)*fraction,
              z:leg.from.z+(leg.to.z-leg.from.z)*fraction});
            if (!point) return;
            const cost = leg.seconds + elapsed(leg.from, point) + elapsed(point, anchor);
            if (cost >= bestSeconds - 1e-5 || !terrain.isSailing(point)) return;
            probes++;
            if (!clear(point, anchor)) return false;
            const incoming = Math.atan2(leg.to.x-leg.from.x, leg.to.z-leg.from.z);
            const outgoing = Math.atan2(anchor.x-point.x, anchor.z-point.z);
            const turn = terrain.solveMotion(point,{x:0,z:0},{radius,fromYaw:incoming,boatYaw:outgoing});
            if (turn.invalidStart || turn.blocked || turn.walkable === false) return false;
            const next = points[endIndex+1];
            const anchorYaw = next?.transportTransition?.from?.yaw;
            if (Number.isFinite(anchorYaw)) {
              const arrivalTurn = terrain.solveMotion(anchor,{x:0,z:0},{radius,fromYaw:outgoing,boatYaw:anchorYaw});
              if (arrivalTurn.invalidStart || arrivalTurn.blocked || arrivalTurn.walkable === false) return false;
            }
            best = {point, leg:leg.index, along}; bestSeconds = cost;
            return true;
          }
          // Search backwards from each existing corner at exponential
          // distances. A long offshore leg therefore needs only a few probes
          // near the actual entrance, rather than a journey-sized grid.
          // Skip runs whose absolute best possible gain is below two percent.
          if (distance(origin,anchor)/maximumSpeed < seconds*.98) {
            for (const leg of legs.slice(0,-1)) {
              let safe = null;
              for (let offset = 1; offset < leg.size && probes < budget; offset *= 2) {
                const along = leg.start + leg.size - offset, valid = examine(along);
                if (valid === true) safe = along;
                else if (valid === false && safe !== null) {
                  // Each tested midpoint must still pass the full solver;
                  // an untested interval never becomes a navigable edge.
                  let blocked = along;
                  for (let i=0; i<6 && probes<budget; i++) {
                    const mid=(blocked+safe)/2, clearMid=examine(mid);
                    if (clearMid === true) safe=mid;
                    else blocked=mid;
                  }
                  break;
                }
              }
              if (best || probes >= budget) break;
            }
          }
          if (best) points = [...run.slice(0,best.leg), best.point, anchor, ...points.slice(endIndex+1)];
          seaApproachRefinement = {probes, budget, improved:Boolean(best),
            beforeSeconds:seconds, afterSeconds:bestSeconds,
            anchor:{x:anchor.x,z:anchor.z}, ...(best?{bend:{x:best.point.x,z:best.point.z}}:{})};
        }
      }
      const waypoints = [];
      let previous = origin;
      for (const point of points) {
        const length = distance(previous,point);
        if (length < EPS) continue;
        if(point.transportTransition){waypoints.push({...onFloor(point),transportTransition:point.transportTransition});previous=point;continue;}
        const from = previous, count = Math.max(1, Math.ceil(length/waypointSpacing));
        for (let i = 1; i <= count; i++) {
          const p = onFloor({x:from.x+(point.x-from.x)*i/count,z:from.z+(point.z-from.z)*i/count});
          if (!walkable(p)) return null;
          waypoints.push(p);
        }
        previous = point;
      }
      let length = 0, seconds = 0, cursor = origin;
      for (const p of waypoints) { length += distance(cursor,p); seconds += elapsed(cursor,p); cursor = p; }
      return {waypoints, distance:length, seconds, costSpacing, start:{...origin}, target:{...destination},
        arrived:length <= arrivalRadius, routesUsed:[...new Set(routesUsed.filter(Boolean))],
        joinDistances, checkedEdges,sharedClearanceCacheHits,sharedEdgeCacheSize:sharedChecks.size, method, radius, arrivalRadius,
        ...(seaApproachRefinement?{seaApproachRefinement}:{})};
    }
    // A clear chord at the fastest pace achieves the global time lower bound.
    // Mixed or slower chords still compete with the time-weighted graph.
    const directClear=clear(origin,destination);
    const directResult=()=>directClear?result([destination],[],{start:0,target:0},'direct-physical-time'):null;
    if(directClear&&(uniformPace||elapsed(origin,destination)<=distance(origin,destination)/maximumSpeed+1e-8))return directResult();

    const vertices = nodes.map(p => ({...p})), adjacency = vertices.map(() => new Map());
    function vertex(p) { const id=vertices.length; vertices.push({x:p.x,z:p.z}); adjacency.push(new Map()); return id; }
    function edge(a,b,routeId=null,known=false,transition=null) {
      if (a===b) return;
      const weight=elapsed(vertices[a],vertices[b]);
      for (const [from,to] of [[a,b],[b,a]]) {
        if(transition&&from!==a)continue;
        if(!known&&sharedChecks.get(key(vertices[from])+'>'+key(vertices[to]))===false)continue;
        const old=adjacency[from].get(to);
        if (!old || weight<old.weight) adjacency[from].set(to,{weight,routeId,known,transition});
      }
    }
    for (const e of baseEdges) edge(e.a,e.b,e.routeId,false,e.transition);
    const splits = new Map();
    function split(q) {
      const id=vertex(q), s=q.segment;
      if (!splits.has(s)) splits.set(s,[{id:s.a,t:0},{id:s.b,t:1}]);
      splits.get(s).push({id,t:q.t});
      return id;
    }
    const source=vertex(origin), goal=vertex(destination);
    if(directClear)edge(source,goal,null,true);
    // A dock's existing guarded water fan can be reached directly from sea.
    // These optimistic edges are validated by the same complete hull motor;
    // without them alternate fan nodes would have no incoming sea edges.
    if(terrain.isSailing?.(origin))for(const approach of (terrain.navigationBoatApproaches||[]).slice(0,64)){
      const id=nodeKeys.get(key(approach.point));if(id===undefined)continue;
      if(distance(origin,approach.point)<=maxJoinDistance*3)edge(source,id,'existing-dock-fan-approach');
      // An obstructed start can retain its legal bay-entry bend and then
      // approach the same dock fan, without visiting the fixed west anchor.
      const nearby=nodes.slice(0,routeNodeCount).map((p,index)=>({p,index,distance:distance(p,approach.point)}))
        .filter(q=>q.index!==id&&q.distance<=maxJoinDistance*2&&terrain.isSailing(q.p))
        .sort((a,b)=>a.distance-b.distance).slice(0,16);
      for(const q of nearby)edge(q.index,id,'existing-dock-fan-approach');
    }
    // Local A* is a bounded escape from an off-centre landing or a column.
    // It never relaxes gates, radius, slopes or obstacles to reach the graph.
    function localJoin(p, choices) {
      const spacing=.28, limit=8, queue=[{x:0,z:0,g:0,f:0}], records=new Map([['0:0',{point:p,g:0,previous:null}]]);
      const gridKey=(x,z)=>x+':'+z;
      for (let count=0; queue.length && count<1200; count++) {
        queue.sort((a,b)=>a.f-b.f);
        const current=queue.shift(), k=gridKey(current.x,current.z), entry=records.get(k);
        if (current.g!==entry.g) continue;
        const near=choices.filter(q=>distance(entry.point,q)<=.9).sort((a,b)=>distance(entry.point,a)-distance(entry.point,b));
        for (const q of near) if (clear(entry.point,q) && clear(q,entry.point)) {
          const path=[];let back=k;
          while (back!==null) { const r=records.get(back);path.push(r.point);back=r.previous; }
          return {path:path.reverse(),projection:q};
        }
        for (let dx=-1;dx<=1;dx++) for (let dz=-1;dz<=1;dz++) {
          if (!dx&&!dz) continue;
          const x=current.x+dx,z=current.z+dz;
          if (Math.hypot(x,z)*spacing>limit) continue;
          const next=onFloor({x:p.x+x*spacing,z:p.z+z*spacing});
          if (!walkable(next) || !clear(entry.point,next) || !clear(next,entry.point)) continue;
          const nk=gridKey(x,z), cost=entry.g+elapsed(entry.point,next), old=records.get(nk);
          if (old&&old.g<=cost) continue;
          records.set(nk,{point:next,g:cost,previous:k});
          const heuristic=Math.min(...choices.map(q=>distance(next,q)))/maximumSpeed;
          queue.push({x,z,g:cost,f:cost+heuristic});
        }
      }
      return null;
    }
    function attach(id,p,isTarget,withLocalFallback=false) {
      const choices=candidates(p).filter(q=>walkable(onFloor(q)));
      if (!choices.length) return null;
      let attached=0, nearest=Infinity;
      for (const q of withLocalFallback?[]:choices) {
        const qid=split(q);
        // Attachments are optimistic too. A blocked shoulder is discarded
        // only if the best candidate actually needs to cross it.
        adjacency[isTarget?qid:id].set(isTarget?id:qid,{weight:elapsed(p,q),routeId:null,known:false});
        attached++;nearest=Math.min(nearest,distance(p,q));
      }
      if (attached) return nearest;
      const local=localJoin(p,choices);
      if (!local) return null;
      let previous=id, length=0;
      for (const point of local.path.slice(1)) { const next=vertex(point);edge(previous,next,null,true);length+=distance(vertices[previous],point);previous=next; }
      const qid=split(local.projection);
      edge(previous,qid,null,true);length+=distance(vertices[previous],local.projection);
      return length;
    }
    const startJoin=attach(source,origin,false), targetJoin=attach(goal,destination,true);
    if (startJoin===null || targetJoin===null) return directResult();
    for (const [segment,points] of splits) {
      points.sort((a,b)=>a.t-b.t);
      for (let i=1;i<points.length;i++) edge(points[i-1].id,points[i].id,segment.routeId);
    }
    const heuristicCache=new Float64Array(vertices.length);
    for (let i=0;i<vertices.length;i++) heuristicCache[i]=distance(vertices[i],destination)/maximumSpeed;
    function shortestCandidate(){
     const n=vertices.length;
     const costs=new Float64Array(n).fill(Infinity),previous=new Int32Array(n).fill(-1),used=new Uint8Array(n);
     const heapId=[],heapF=[];
     const push=(id,f)=>{
       let i=heapId.length;heapId.push(id);heapF.push(f);
       while(i>0){const p=(i-1)>>1;if(heapF[p]<=f)break;heapId[i]=heapId[p];heapF[i]=heapF[p];i=p;}
       heapId[i]=id;heapF[i]=f;
     };
     const pop=()=>{
       const top=heapId[0],lastId=heapId.pop(),lastF=heapF.pop(),len=heapId.length;
       if(len){
         let i=0;
         while(true){
           let l=i*2+1,r=l+1,s=i;
           if(l<len&&heapF[l]<lastF)s=l;
           if(r<len&&heapF[r]<(s===i?lastF:heapF[s]))s=r;
           if(s===i)break;
           heapId[i]=heapId[s];heapF[i]=heapF[s];i=s;
         }
         heapId[i]=lastId;heapF[i]=lastF;
       }
       return top;
     };
     costs[source]=0;push(source,heuristicCache[source]??distance(vertices[source],destination)/maximumSpeed);
     while(heapId.length){
      const current=pop();
      if(used[current])continue;
      if(current===goal)break;
      used[current]=1;
      const cost=costs[current];
      for (const [next,e] of adjacency[current]) {
        const nextCost=cost+e.weight;
        if (used[next] || nextCost>=costs[next]) continue;
        costs[next]=nextCost;previous[next]=current;
        const h=next<heuristicCache.length?heuristicCache[next]:distance(vertices[next],destination)/maximumSpeed;
        push(next,nextCost+h);
      }
     }
     if(!Number.isFinite(costs[goal]))return null;
     const trace=[goal];while(trace.at(-1)!==source){const last=previous[trace.at(-1)];if(last<0)return null;trace.push(last);}return trace.reverse();
    }
    let trace=null,localFallbackAttempted=false;
    // Every failed iteration deletes a directed edge. This is bounded by the
    // finite graph, and no unvalidated edge can escape into the final route.
    const edgeLimit=adjacency.reduce((sum,map)=>sum+map.size,0)+2;
    for(let attempt=0;attempt<edgeLimit;attempt++){
     trace=shortestCandidate();
     if(!trace){
      if(localFallbackAttempted)break;localFallbackAttempted=true;
      const needsStart=adjacency[source].size===0,needsTarget=!adjacency.some(map=>map.has(goal));
      if(!needsStart&&!needsTarget)break;
      if(needsStart&&attach(source,origin,false,true)===null||needsTarget&&attach(goal,destination,true,true)===null)break;
      for(const[segment,points]of splits){points.sort((a,b)=>a.t-b.t);for(let i=1;i<points.length;i++)edge(points[i-1].id,points[i].id,segment.routeId);}
      continue;
     }
     let failed=false;
     for(let i=1;i<trace.length;i++){const a=trace[i-1],b=trace[i],e=adjacency[a].get(b);if(e.known)continue;if(!clear(vertices[a],vertices[b])){adjacency[a].delete(b);failed=true;break;}e.known=true;}
     if(!failed)for(let i=2;i<trace.length;i++){
      const a=trace[i-1],b=trace[i],e=adjacency[a].get(b);if(!e.transition?.navigationApproach)continue;
      const from=vertices[a],previous=vertices[trace[i-2]],incoming=Math.atan2(from.x-previous.x,from.z-previous.z);
      const turn=terrain.solveMotion(from,{x:0,z:0},{radius,fromYaw:incoming,boatYaw:e.transition.from.yaw});
      if(turn.invalidStart||turn.blocked||turn.walkable===false){adjacency[trace[i-2]].delete(a);failed=true;break;}
     }
     if(!failed)break;trace=null;
    }
    if(!trace)return directResult();
    const usedRoutes=trace.slice(1).map((id,i)=>adjacency[trace[i]].get(id)?.routeId);
    return result(trace.slice(1).map((id,i)=>({...vertices[id],...(adjacency[trace[i]].get(id)?.transition?{transportTransition:adjacency[trace[i]].get(id).transition}:{})})),usedRoutes,{start:startJoin,target:targetJoin},'authored-time-weighted-route-graph');
  }
  function step(position,target,dt, settings={}) {
    if (!finitePoint(position)||!finitePoint(target)) throw new TypeError('Walking points must be finite.');
    if (!Number.isFinite(dt)||dt<0) throw new RangeError('Walking time must be finite and nonnegative.');
    const current=onFloor(position), destination=onFloor(target), pace=settings.speed??paceAt(current??position), reach=settings.arrivalRadius??arrivalRadius;
    if (!Number.isFinite(pace)||pace<=0||!Number.isFinite(reach)||reach<0) throw new RangeError('Walking speed/reach is invalid.');
    const remaining=distance(position,target);
    if(dt>0&&target.transportTransition){const link=target.transportTransition,transition=terrain.transportTransition?.(position,target,{mode:link.modeFrom,transitionId:link.id});if(transition)return{position:{...transition.to},distance:distance(position,transition.to),remainingDistance:0,arrived:true,blocked:false,reason:null,proposedYaw:transition.yaw,transportTransition:transition};}
    if (!walkable(current)||!walkable(destination)) return {position:current??{...position},distance:0,remainingDistance:remaining,arrived:false,blocked:true,reason:'unwalkable'};
    if (remaining<=reach || dt===0) return {position:current,distance:0,remainingDistance:remaining,arrived:remaining<=reach,blocked:false,reason:null};
    const proposedYaw=settings.boatYaw??Math.atan2(target.x-current.x,target.z-current.z),amount=Math.min(remaining,pace*Math.min(.05,dt)), q=terrain.solveMotion(current,{x:(target.x-current.x)/remaining*amount,z:(target.z-current.z)/remaining*amount},{radius,boatYaw:proposedYaw,fromYaw:settings.fromYaw});
    const next=onFloor(q)??current;
    if (!walkable(next)) return {position:current,distance:0,remainingDistance:remaining,arrived:false,blocked:true,reason:'unwalkable'};
    const moved=distance(current,next), left=distance(next,target), arrived=left<=reach;
    return {position:next,distance:moved,remainingDistance:left,arrived,blocked:Boolean(q.blocked&&!arrived),reason:q.blockedReason??null,proposedYaw,...(Number.isFinite(q.heldBoatYaw)?{heldBoatYaw:q.heldBoatYaw}:{})};
  }
  return {plan,step};
}

export const createNavigation=createContinuousNavigation;
