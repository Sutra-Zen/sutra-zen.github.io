/** Time-weighted physical walking/sailing through the continuous painting.
 * The same live terrain solver checks manual movement, graph edges and steps.
 * Per-plan caches never retain an eligibility snapshot after a chapter changes.
 * Costs integrate actual local pace at .15-world-unit midpoint intervals.
 */
export function createContinuousNavigation(terrain, options = {}) {
  if (!terrain?.routes || typeof terrain.isWalkable !== 'function' ||
      typeof terrain.solveMotion !== 'function' || typeof terrain.heightAt !== 'function') {
    throw new TypeError('Continuous navigation requires the live walking terrain.');
  }
  const radius = options.radius ?? terrain.geography?.footRadius ?? .2;
  const speed = options.speed ?? terrain.geography?.speed ?? 5.6;
  // A conservative upper bound keeps the time heuristic admissible. Authored
  // regions use 5.6 on land and 16.8 on the peninsula/open sea.
  const maximumSpeed = Math.max(16.8, options.maximumSpeed ?? 16.8, speed);
  const costSpacing = options.costSpacing ?? .15;
  const paceAt = p => {
    const value = terrain.speedAt?.(p) ?? speed;
    return Number.isFinite(value) && value > 0 ? value : speed;
  };
  const mergeDistance = options.mergeDistance ?? .2;
  const arrivalRadius = options.arrivalRadius ?? .08;
  const waypointSpacing = options.waypointSpacing ?? .6;
  const joinLimit = options.joinLimit ?? 36;
  const maxJoinDistance = options.maxJoinDistance ?? 12;
  for (const [name, value] of Object.entries({radius, speed, mergeDistance, arrivalRadius, waypointSpacing, maxJoinDistance, maximumSpeed, costSpacing})) {
    if (!Number.isFinite(value) || value <= 0) throw new RangeError(name + ' must be positive.');
  }
  if (!Number.isInteger(joinLimit) || joinLimit < 1) throw new RangeError('joinLimit must be a positive integer.');
  const EPS = 1e-6, reachTolerance = .012;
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
  // Nearby shared junctions are connected, rather than moving a narrow route's
  // centreline to another point. Their short connector is checked at plan time.
  for (let a = 0; a < nodes.length; a++) for (let b = a + 1; b < nodes.length; b++) {
    if (distance(nodes[a], nodes[b]) <= mergeDistance) baseEdges.push({a, b, routeId:null});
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
    const origin = onFloor(start), destination = onFloor(target);
    if (!walkable(origin) || !walkable(destination)) return null;
    const checks = new Map(), pointChecks = new Map(), timeChecks = new Map();
    let checkedEdges = 0;
    function clearPoint(p) {
      const k=key(p);
      if (!pointChecks.has(k)) pointChecks.set(k,walkable(p));
      return pointChecks.get(k);
    }
    function clear(a,b) {
      if (distance(a,b) < EPS) return walkable(a);
      const k = key(a)+'>'+key(b);
      if (!checks.has(k)) {
        checkedEdges++;
        if (!clearPoint(a)||!clearPoint(b)) checks.set(k,false);
        else {
          const q = terrain.solveMotion(a,{x:b.x-a.x,z:b.z-a.z},{radius});
          checks.set(k, Boolean(!q.invalidStart && !q.blocked && q.walkable !== false && distance(q,b) <= reachTolerance));
        }
      }
      return checks.get(k);
    }
    function elapsed(a,b) {
      const k=key(a)+'>'+key(b);
      if(!timeChecks.has(k)){
        const length=distance(a,b),count=Math.max(1,Math.ceil(length/costSpacing));
        let seconds=0;
        for(let i=0;i<count;i++){
          const t=(i+.5)/count,p={x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t};
          seconds+=length/count/paceAt(p);
        }
        timeChecks.set(k,seconds);
      }
      return timeChecks.get(k);
    }
    function result(points, routesUsed, joinDistances, method) {
      const waypoints = [];
      let previous = origin;
      for (const point of points) {
        const length = distance(previous,point);
        if (length < EPS) continue;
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
        joinDistances, checkedEdges, method, radius, arrivalRadius};
    }
    // A direct dry route may take longer than a detour on the fast peninsula.
    // Keep it as a candidate edge, then compare against the complete graph.
    const directClear=clear(origin,destination);
    const directResult=()=>directClear?result([destination],[],{start:0,target:0},'direct-physical-time'):null;

    const vertices = nodes.map(p => ({...p})), adjacency = vertices.map(() => new Map());
    function vertex(p) { const id=vertices.length; vertices.push({x:p.x,z:p.z}); adjacency.push(new Map()); return id; }
    function edge(a,b,routeId=null,known=false) {
      if (a===b) return;
      const weight=elapsed(vertices[a],vertices[b]);
      for (const [from,to] of [[a,b],[b,a]]) {
        const old=adjacency[from].get(to);
        if (!old || weight<old.weight) adjacency[from].set(to,{weight,routeId,known});
      }
    }
    for (const e of baseEdges) edge(e.a,e.b,e.routeId);
    const splits = new Map();
    function split(q) {
      const id=vertex(q), s=q.segment;
      if (!splits.has(s)) splits.set(s,[{id:s.a,t:0},{id:s.b,t:1}]);
      splits.get(s).push({id,t:q.t});
      return id;
    }
    const source=vertex(origin), goal=vertex(destination);
    if(directClear)edge(source,goal,null,true);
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
    function attach(id,p,isTarget) {
      const choices=candidates(p).filter(q=>walkable(onFloor(q)));
      if (!choices.length) return null;
      let attached=0, nearest=Infinity;
      for (const q of choices) {
        if (!(isTarget?clear(q,p):clear(p,q))) continue;
        const qid=split(q);
        // A known edge is only marked in its checked direction below.
        adjacency[isTarget?qid:id].set(isTarget?id:qid,{weight:elapsed(p,q),routeId:null,known:true});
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
    const costs=new Float64Array(vertices.length).fill(Infinity), previous=new Int32Array(vertices.length).fill(-1), used=new Uint8Array(vertices.length);
    costs[source]=0;
    for (let iteration=0;iteration<vertices.length;iteration++) {
      let current=-1, priority=Infinity;
      // Distance divided by the fastest allowed pace is a consistent lower
      // bound in seconds, even when the longer route uses fast sea/road legs.
      for (let i=0;i<vertices.length;i++) {
        const candidate=costs[i]+distance(vertices[i],destination)/maximumSpeed;
        if (!used[i]&&candidate<priority) {current=i;priority=candidate;}
      }
      if (current<0) return null;
      if (current===goal) break;
      used[current]=1;
      const cost=costs[current];
      for (const [next,e] of adjacency[current]) {
        if (used[next] || cost+e.weight>=costs[next]) continue;
        if (!e.known && !clear(vertices[current],vertices[next])) continue;
        costs[next]=cost+e.weight;previous[next]=current;
      }
    }
    if (!Number.isFinite(costs[goal])) return null;
    const trace=[goal];
    while (trace[trace.length-1]!==source) { const last=previous[trace[trace.length-1]];if(last<0)return null;trace.push(last); }
    trace.reverse();
    const usedRoutes=trace.slice(1).map((id,i)=>adjacency[trace[i]].get(id)?.routeId);
    return result(trace.slice(1).map(id=>vertices[id]),usedRoutes,{start:startJoin,target:targetJoin},'authored-time-weighted-route-graph');
  }
  function step(position,target,dt, settings={}) {
    if (!finitePoint(position)||!finitePoint(target)) throw new TypeError('Walking points must be finite.');
    if (!Number.isFinite(dt)||dt<0) throw new RangeError('Walking time must be finite and nonnegative.');
    const current=onFloor(position), destination=onFloor(target), pace=settings.speed??paceAt(current??position), reach=settings.arrivalRadius??arrivalRadius;
    if (!Number.isFinite(pace)||pace<=0||!Number.isFinite(reach)||reach<0) throw new RangeError('Walking speed/reach is invalid.');
    const remaining=distance(position,target);
    if (!walkable(current)||!walkable(destination)) return {position:current??{...position},distance:0,remainingDistance:remaining,arrived:false,blocked:true,reason:'unwalkable'};
    if (remaining<=reach || dt===0) return {position:current,distance:0,remainingDistance:remaining,arrived:remaining<=reach,blocked:false,reason:null};
    const amount=Math.min(remaining,pace*Math.min(.05,dt)), q=terrain.solveMotion(current,{x:(target.x-current.x)/remaining*amount,z:(target.z-current.z)/remaining*amount},{radius});
    const next=onFloor(q)??current;
    if (!walkable(next)) return {position:current,distance:0,remainingDistance:remaining,arrived:false,blocked:true,reason:'unwalkable'};
    const moved=distance(current,next), left=distance(next,target), arrived=left<=reach;
    return {position:next,distance:moved,remainingDistance:left,arrived,blocked:Boolean(q.blocked&&!arrived),reason:q.blockedReason??null};
  }
  return {plan,step};
}

export const createNavigation=createContinuousNavigation;
