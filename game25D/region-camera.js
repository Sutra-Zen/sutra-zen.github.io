// Camera convenience only: full painted ground and reading rules stay in terrain.
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const overlap=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
export function getCoveredRegionView({width,height,sceneWidth,sceneHeight,scale,foot,pixelsPerWorldUnit,obstacles=[],footprint}){
 if(![width,height,sceneWidth,sceneHeight,scale,pixelsPerWorldUnit].every(n=>Number.isFinite(n)&&n>0)||!Number.isFinite(foot?.x)||!Number.isFinite(foot?.y))throw new TypeError('Region camera requires finite positive sizes and a projected foot.');
 const body={halfWidth:footprint?.halfWidth??1.1,above:footprint?.above??2.5,below:footprint?.below??.2};
 if(!Object.values(body).every(Number.isFinite)||body.halfWidth<=0||body.above<=0||body.below<0)throw new TypeError('Region camera requires a finite actor footprint.');
 scale=Math.max(scale,width/sceneWidth,height/sceneHeight);
 const w=sceneWidth*scale,h=sceneHeight*scale,s=pixelsPerWorldUnit*scale;
 const fixed=obstacles.filter(r=>[r.left,r.top,r.right,r.bottom].every(Number.isFinite)&&r.right>r.left&&r.bottom>r.top);
 const viewAt=(x,y)=>({x:clamp(x-foot.x*scale,width-w,0),y:clamp(y-foot.y*scale,height-h,0)});
 const rectAt=v=>{const x=v.x+foot.x*scale,y=v.y+foot.y*scale;return{left:x-body.halfWidth*s-8,right:x+body.halfWidth*s+8,top:y-body.above*s-8,bottom:y+body.below*s+8};};
 const preferred=viewAt(width*.5,height*.57),xs=[width*.5],ys=[height*.57];
 for(const r of fixed){xs.push(r.left-body.halfWidth*s-9,r.right+body.halfWidth*s+9);ys.push(r.top-body.below*s-9,r.bottom+body.above*s+9);}
 let best=null;
 for(const x of xs)for(const y of ys){
  const v=viewAt(clamp(x,body.halfWidth*s+9,width-body.halfWidth*s-9),clamp(y,body.above*s+9,height-body.below*s-9)),rect=rectAt(v);
  const outside=(rect.right-rect.left)*(rect.bottom-rect.top)-overlap(rect,{left:0,top:0,right:width,bottom:height});
  const covered=fixed.reduce((sum,r)=>sum+overlap(rect,r),0)+Math.max(0,outside);
  const distance=Math.hypot(v.x-preferred.x,v.y-preferred.y),candidate={...v,scale,overlapArea:covered,distance};
  if(!best||covered<best.overlapArea-1e-6||(Math.abs(covered-best.overlapArea)<1e-6&&distance<best.distance))best=candidate;
 }
 return best;
}
