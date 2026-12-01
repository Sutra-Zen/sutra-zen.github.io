// Provisional 2.5D ground over the original 2D atlas, not the missing standalone
// stone-wheel attachment. All geometry below is CROP-LOCAL SOURCE PIXELS.
// Only the narrow stone-path footprint is offered as walkable. Ground hidden
// behind the left pillar is an explicit conservative inference for this demo.
const point = (x, y, id) => Object.freeze({x, y, ...(id ? {id} : {})});
const polygon = vertices => Object.freeze(vertices.map(v => Object.freeze(v)));
const region = (id, vertices) => Object.freeze({id, polygon:polygon(vertices)});

const leftPillarFootprint = polygon([[142,150],[158,149],[164,154],[158,160],[140,159],[137,154]]);
const walkablePolygons = Object.freeze([
  region('south-stone-approach', [[78,165],[110,154],[132,153],[142,157],[172,157],[177,165],[168,176],[133,178],[111,174],[89,182],[77,175]]),
  region('west-pillar-passage', [[124,132],[139,130],[146,140],[143,159],[136,169],[122,163]]),
  region('inferred-ground-behind-pillar', [[129,126],[159,127],[175,132],[178,144],[169,151],[137,149],[125,143]]),
  region('east-pillar-passage', [[163,133],[176,133],[178,153],[174,170],[164,172],[161,157]]),
]);
const blockedPolygons = Object.freeze([
  Object.freeze({id:'left-pillar-footprint', polygon:leftPillarFootprint}),
  region('wheel-and-stone-pedestal', [[179,144],[215,144],[224,157],[219,165],[175,166],[174,156]]),
  // This broad exclusion includes the painted roof; no walk route crosses it.
  region('inn-roof-and-building', [[158,174],[222,162],[291,177],[339,179],[356,200],[341,231],[151,230],[134,202]]),
  region('western-pond', [[0,12],[72,24],[107,67],[95,106],[55,134],[0,150]]),
  region('southern-sea', [[0,246],[250,252],[504,246],[504,284],[0,284]]),
]);
const pillarOccluders = Object.freeze([
  Object.freeze({
    id:'left-broken-pillar',
    polygon:polygon([[143,116],[155,113],[160,120],[160,149],[154,156],[141,153],[140,121]]),
    footBaseY:156,
    footprint:leftPillarFootprint,
    source:'same original master image, clipped at render time',
  }),
]);

export const RUIN_CONFIG = Object.freeze({
  sourcePath:'../play/worldmap-v4/assets/worldmap-master-concept.png',
  sourceURL:new URL('../play/worldmap-v4/assets/worldmap-master-concept.png',import.meta.url).href,
  sourceSize:Object.freeze({width:1672,height:941}),
  sourceSHA256:'a45b83312286730830310e0035dca6dcfd8d994d30c248d11e9a884799afb5a7',
  crop:Object.freeze({x:1152,y:468,width:504,height:284}),
  coordinateSpace:'crop-local-source-pixels',
  entry:point(96,171),
  interactionPoint:point(195,154),
  nearRadius:33,
  defaultFootRadius:3.5,
  pillarOccluders,
  blockedPolygons,
  walkablePolygons,
  // A conservative LAND-SIDE barrier, deliberately inset from the painted
  // shoreline. It is not a pixel-perfect extraction of the author's coastline.
  shoreBoundary:polygon([[0,210],[140,228],[260,240],[410,238],[504,205]]),
  provenance:Object.freeze({
    status:'provisional-original-master-region',
    manifest:'../docs/play/worldmap-v4/generated-assets.json',
    requestedAttachmentAvailable:false,
    note:'Missing standalone worn-stone-wheel/forest attachment. This demo reuses an unchanged region of the actual 2D atlas; it does not claim to reproduce that missing scene.',
    geometry:'Manual conservative path and foot masks; the small patch concealed by the pillar is inferred ground, not visible-image segmentation.',
    imageEditing:'Original PNG unchanged. Foreground occlusion uses the same image with a render-time polygon, not a newly generated pillar asset.',
  }),
});

export const routeWaypoints = Object.freeze([
  point(96,171,'entrance'),
  point(120,166,'west-approach'),
  point(133,167,'before-pillar'),
  point(151,168,'pillar-front'),
  point(168,163,'pillar-east-front'),
  point(169,141,'pillar-east-back'),
  point(151,139,'pillar-behind'),
  point(134,141,'pillar-west-back'),
  point(132,162,'pillar-west-front'),
  point(151,168,'pillar-front-again'),
  point(169,166,'wheel-approach'),
]);

const EPSILON = 1e-8;
const groundBoundarySegments = buildGroundBoundarySegments();
function segmentDistanceSquared(x,y,a,b) {
  const dx=b[0]-a[0],dy=b[1]-a[1],length=dx*dx+dy*dy;
  const t=length?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/length)):0;
  const px=a[0]+t*dx,py=a[1]+t*dy;
  return (x-px)**2+(y-py)**2;
}
function pointInPolygon(x,y,vertices) {
  let inside=false;
  for(let i=0,j=vertices.length-1;i<vertices.length;j=i++) {
    const a=vertices[j],b=vertices[i];
    if(segmentDistanceSquared(x,y,a,b)<=EPSILON)return true;
    if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside;
  }
  return inside;
}
function insideGround(x,y) {
  return walkablePolygons.some(r=>pointInPolygon(x,y,r.polygon));
}
function buildGroundBoundarySegments() {
  // Split source edges at intersections and retain only pieces separating land
  // from non-land. This is the boundary of the UNION, without artificial walls
  // at the seams between our overlapping path regions.
  const edges=walkablePolygons.flatMap(({polygon:p})=>p.map((a,i)=>[a,p[(i+1)%p.length]]));
  const cross=(a,b)=>a[0]*b[1]-a[1]*b[0],segments=[];
  for(const [a,b] of edges) {
    const r=[b[0]-a[0],b[1]-a[1]],length=Math.hypot(...r),cuts=[0,1];
    if(!length)continue;
    for(const [c,d] of edges) {
      const s=[d[0]-c[0],d[1]-c[1]],q=[c[0]-a[0],c[1]-a[1]],denominator=cross(r,s);
      if(Math.abs(denominator)>EPSILON) {
        const t=cross(q,s)/denominator,u=cross(q,r)/denominator;
        if(t>=0&&t<=1&&u>=0&&u<=1)cuts.push(t);
      } else if(Math.abs(cross(q,r))<=EPSILON) {
        for(const p of [c,d]) {
          const t=((p[0]-a[0])*r[0]+(p[1]-a[1])*r[1])/(length*length);
          if(t>0&&t<1)cuts.push(t);
        }
      }
    }
    cuts.sort((x,y)=>x-y);
    for(let i=1;i<cuts.length;i++) {
      const from=cuts[i-1],to=cuts[i];if(to-from<EPSILON)continue;
      const t=(from+to)/2,x=a[0]+r[0]*t,y=a[1]+r[1]*t;
      const nx=-r[1]/length*.001,ny=r[0]/length*.001;
      if(insideGround(x+nx,y+ny)===insideGround(x-nx,y-ny))continue;
      segments.push([[a[0]+r[0]*from,a[1]+r[1]*from],[a[0]+r[0]*to,a[1]+r[1]*to]]);
    }
  }
  return segments;
}
function overlapsBlocked(x,y,radius) {
  for(const {polygon:vertices} of blockedPolygons) {
    if(pointInPolygon(x,y,vertices))return true;
    if(radius>0)for(let i=0;i<vertices.length;i++)
      if(segmentDistanceSquared(x,y,vertices[i],vertices[(i+1)%vertices.length])<=radius*radius+EPSILON)return true;
  }
  return false;
}

export function isWalkable(x,y,radius=RUIN_CONFIG.defaultFootRadius) {
  if(![x,y,radius].every(Number.isFinite)||radius<0||!insideGround(x,y)||overlapsBlocked(x,y,radius))return false;
  // Exact circle-to-union-boundary distance, rather than sparse circle samples
  // which can miss a narrow corner between two sampled angles.
  if(radius>0)for(const [a,b] of groundBoundarySegments)
    if(segmentDistanceSquared(x,y,a,b)<(radius+1e-6)**2)return false;
  return true;
}

export function solveRuinMotion(start,delta,{radius=RUIN_CONFIG.defaultFootRadius}={}) {
  if(![start?.x,start?.y,delta?.x,delta?.y,radius].every(Number.isFinite)||radius<0)
    throw new TypeError('Ruin motion needs finite crop-local points and a nonnegative foot radius.');
  let x=start.x,y=start.y,blocked=false,slid=false,substeps=0;
  if(!isWalkable(x,y,radius))return {x,y,blocked:true,slid:false,substeps,invalidStart:true};
  const distance=Math.hypot(delta.x,delta.y);
  if(!distance)return {x,y,blocked,slid,substeps};
  const stepLength=Math.min(.75,Math.max(.25,radius*.35));
  const count=Math.ceil(distance/stepLength);
  if(!Number.isFinite(count))throw new RangeError('Ruin motion is larger than the finite source-pixel scene.');
  const dx=delta.x/count,dy=delta.y/count;
  for(let i=0;i<count;i++) {
    substeps++;
    if(isWalkable(x+dx,y+dy,radius)){x+=dx;y+=dy;continue;}
    blocked=true;const beforeX=x,beforeY=y;
    // Sliding keeps the requested axis component, never teleports to a nearest
    // path or normalizes a collision into an unrelated position.
    const axes=Math.abs(dx)>=Math.abs(dy)?['x','y']:['y','x'];
    for(const axis of axes) {
      const nx=x+(axis==='x'?dx:0),ny=y+(axis==='y'?dy:0);
      if(isWalkable(nx,ny,radius)){x=nx;y=ny;}
    }
    if(x!==beforeX||y!==beforeY)slid=true;
    else break;
  }
  return {x,y,blocked,slid,substeps};
}
