// Presentation/access to an authored regional exit only. Reading and service
// eligibility stay with the scene; no floor, route or saved progress is added.
const finite=Number.isFinite,EPS=1e-7;
const point=p=>p&&finite(p.x)&&finite(p.z);
const named=(a,b)=>typeof a==='string'&&a.length>0&&a===b;
const overlap=(a,b,gap=0)=>a.left<b.right+gap&&a.right>b.left-gap&&a.top<b.bottom+gap&&a.bottom>b.top-gap;
const area=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
const valid=r=>r&&[r.left,r.top,r.right,r.bottom].every(finite)&&r.right>r.left&&r.bottom>r.top;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

// Once past the inset checkpoint, keep the full legal exit road usable right
// to its edge. Some paintings overlap a named route with another floor, so
// the checkpoint's actual supported road/floor is also an authored match.
export function isOnRegionExitApron({position,access,exitSurface,samplePosition}={}){
 if(!point(position)||!point(access?.point)||!point(access?.arrival)||access.available===false||typeof samplePosition!=='function')return false;
 const dx=access.point.x-access.arrival.x,dz=access.point.z-access.arrival.z;
 if(Math.hypot(dx,dz)<=EPS||(position.x-access.point.x)*dx+(position.z-access.point.z)*dz<-EPS)return false;
 const surface=samplePosition();
 return Boolean(surface?.walkable&&(named(surface.pathId,access.routeId)||named(surface.pathId,exitSurface?.pathId)||named(surface.surfaceId,exitSurface?.surfaceId)));
}

// Use CSS-pixel measurements, not world coordinates, to keep a nearby exit
// label inside the actual safe viewport and clear of fixed controls.
export function getRegionExitLabelPlacement({anchor,width,height,bounds,obstacles=[],avoid=null,gap=6}={}){
 if(!point({x:anchor?.x,z:anchor?.y})||![width,height,gap].every(finite)||width<=0||height<=0||gap<0||!valid(bounds))throw new TypeError('An exit label needs finite screen bounds and dimensions.');
 if(width>bounds.right-bounds.left||height>bounds.bottom-bounds.top)return null;
 const fixed=obstacles.filter(valid),x0=anchor.x-width/2,y0=anchor.y-height;
 const xs=[x0,bounds.left,bounds.right-width],ys=[y0,bounds.top,bounds.bottom-height];
 for(const r of [...fixed,...(valid(avoid)?[avoid]:[])]){xs.push(r.left-gap-width,r.right+gap);ys.push(r.top-gap-height,r.bottom+gap);}
 const xValues=[...new Set(xs.map(x=>clamp(x,bounds.left,bounds.right-width)))],yValues=[...new Set(ys.map(y=>clamp(y,bounds.top,bounds.bottom-height)))];
 let best=null;
 for(const left of xValues)for(const top of yValues){
  const rect={left,top,right:left+width,bottom:top+height,width,height};
  if(fixed.some(r=>overlap(rect,r,gap)))continue;
  const actorOverlap=valid(avoid)?area(rect,avoid):0,distance=(left-x0)**2+(top-y0)**2;
  const score=actorOverlap*1e6+distance;
  if(!best||score<best.score)best={...rect,actorOverlap,score};
 }
 return best;
}
