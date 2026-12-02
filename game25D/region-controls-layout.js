// Small overlays may move around the traveller; their actions and the
// fixed joystick, settings and reading controls are owned by the scene/shell.
// update() is called by the existing scene loop. No observer or timer is added.
const MOVABLE=[['task','.wisdom-task'],['navigation','.game-side-left'],['auto','#wisdom-auto'],['overview','.wisdom-tools']];
const FIXED='#wisdom-stick,.game-hud__settings,#wisdom-enter';
const PROPERTIES=['left','right','top','bottom','transform'];
const GAP=8,EPS=.5;
const finite=Number.isFinite;
const rect=(x,y,width,height)=>({left:x,top:y,right:x+width,bottom:y+height,width,height});
const same=(a,b)=>a&&b&&Math.abs(a.left-b.left)<EPS&&Math.abs(a.top-b.top)<EPS&&Math.abs(a.width-b.width)<EPS&&Math.abs(a.height-b.height)<EPS;
const overlaps=(a,b,gap=GAP)=>a.left<b.right+gap&&a.right>b.left-gap&&a.top<b.bottom+gap&&a.bottom>b.top-gap;
const valid=r=>r&&[r.left,r.top,r.right,r.bottom].every(finite)&&r.right>r.left&&r.bottom>r.top;

/** getActorRect returns the conservative visible-character box in stage-local
 * CSS pixels, excluding its large transparent canvas. Fixed DOM boxes are
 * converted to this same space, so a nonzero stage origin remains valid. */
export function createRegionControlLayout({stage,getActorRect}={}){
 if(!stage?.ownerDocument||typeof getActorRect!=='function')throw new TypeError('Region controls need a stage and actor bounds.');
 const doc=stage.ownerDocument,entries=new Map();let viewport=null,last={placements:[],missing:[],actor:null};
 const visible=node=>Boolean(node?.getClientRects?.().length&&!node.hidden&&!node.closest?.('[hidden],[inert]'));
 function localBox(node,origin){const b=node.getBoundingClientRect();return rect(b.left-origin.left,b.top-origin.top,b.width,b.height);}
 function restore(entry){if(!entry.applied)return;for(const [name,value,priority]of entry.original){if(value)entry.node.style.setProperty(name,value,priority);else entry.node.style.removeProperty(name);}entry.applied=false;entry.current=null;}
 function reset(){for(const e of entries.values())restore(e);entries.clear();viewport=null;last={placements:[],missing:[],actor:null};}
 function measure(origin){
  for(const [id,selector]of MOVABLE){
   const node=doc.querySelector(selector);if(!node)continue;
   let e=entries.get(id);if(e&&e.node!==node){restore(e);entries.delete(id);e=null;}
   if(!visible(node))continue;
   const position=doc.defaultView?.getComputedStyle?.(node)?.position;
   if(position!=='absolute'&&position!=='fixed')continue;
   const box=localBox(node,origin);if(!valid(box))continue;
   if(!e){e={id,node,base:box,current:null,applied:false,original:PROPERTIES.map(name=>[name,node.style.getPropertyValue(name),node.style.getPropertyPriority(name)])};entries.set(id,e);}
   else{e.base={...e.base,width:box.width,height:box.height,right:e.base.left+box.width,bottom:e.base.top+box.height};if(e.current)e.current=rect(e.current.left,e.current.top,box.width,box.height);}
  }
  return [...entries.values()].filter(e=>visible(e.node));
 }
 function update(){
  const origin=stage.getBoundingClientRect(),width=stage.clientWidth,height=stage.clientHeight;
  if(!(width>0&&height>0))return inspect();
  const key=[width,height,origin.left,origin.top].join(':');
  if(viewport!==key){reset();viewport=key;}
  const controls=measure(origin),fixed=[...doc.querySelectorAll(FIXED)].filter(visible).map(n=>localBox(n,origin)).filter(valid);
  const actor=getActorRect(),actorBox=valid(actor)?actor:null,byId=id=>entries.get(id)?.base;
  const task=byId('task'),nav=byId('navigation');
  const toolNode=doc.querySelector('.wisdom-tools'),gearNode=doc.querySelector('.game-hud__settings');
  const toolBox=byId('overview')||(visible(toolNode)?localBox(toolNode,origin):null),gearBox=visible(gearNode)?localBox(gearNode,origin):null;
  // Retain the original CSS safe-area margins, even after an overlay moves.
  const left=Math.max(GAP,nav?.left??task?.left??GAP),right=Math.max(GAP,toolBox?width-toolBox.right:GAP,gearBox?width-gearBox.right:GAP);
  const top=Math.max(GAP,Math.min(task?.top??GAP,toolBox?.top??Infinity)),bottom=Math.max(GAP,gearBox?height-gearBox.bottom:GAP);
  const inside=r=>r.left>=left-EPS&&r.right<=width-right+EPS&&r.top>=top-EPS&&r.bottom<=height-bottom+EPS;
  const free=r=>inside(r)&&(!actorBox||!overlaps(r,actorBox))&&!fixed.some(b=>overlaps(r,b));
  function options(e){
   const w=e.base.width,h=e.base.height,x0=left,x1=width-right-w,xc=(width-w)/2,y0=top,y1=height-bottom-h,yc=(height-h)/2;
   const belowTools=(toolBox?.bottom??top)+GAP,belowTask=(task?.bottom??top)+GAP;
   let points;
   if(e.id==='task')points=[[e.base.left,e.base.top],[x1,y0],[xc,y0],[x0,belowTools],[x1,belowTools],[xc,yc],[xc,y1]];
   else if(e.id==='navigation')points=[[e.base.left,e.base.top],[x0,belowTask],[x0,y0],[x0,y1],[x1,yc],[x1,belowTools],[xc,y1]];
   else if(e.id==='overview')points=[[e.base.left,e.base.top],[x1,belowTools],[xc,y0],[x1,yc],[x1,y1],[x0,y0],[xc,y1],[x0,yc]];
   else points=[[e.base.left,e.base.top],[x1,y1],[xc,y1],[x0,y1],[x1,belowTools],[x0,belowTask],[xc,yc],[x1,yc],[x0,yc]];
   const out=[];if(e.current)points.unshift([e.current.left,e.current.top]);
   for(const [x,y]of points){const r=rect(x,y,w,h);if(free(r)&&!out.some(q=>same(q,r)))out.push(r);}
   return out;
  }
  const choices=controls.map(options),selected=[];
  function choose(index){if(index===controls.length)return true;for(const r of choices[index]){if(selected.some(p=>overlaps(p,r)))continue;selected.push(r);if(choose(index+1))return true;selected.pop();}return false;}
  const placed=choose(0),missing=[];
  controls.forEach((e,index)=>{
   const next=placed?selected[index]:null;
   if(!next){missing.push(e.id);return;}
   if(!same(next,e.base)||e.applied){
    if(same(next,e.base)){restore(e);}
    else if(!same(next,e.current)){
     const fixedPosition=doc.defaultView?.getComputedStyle?.(e.node)?.position==='fixed';
     const x=next.left+(fixedPosition?origin.left:0),y=next.top+(fixedPosition?origin.top:0);
     for(const [name,value]of [['left',x+'px'],['top',y+'px'],['right','auto'],['bottom','auto'],['transform','none']])e.node.style.setProperty(name,value);
     e.applied=true;e.current={...next};
    }
   }
  });
  last={placements:controls.map((e,index)=>({id:e.id,rect:{...(placed?selected[index]:localBox(e.node,origin))},moved:e.applied})),missing,actor:actorBox?{...actorBox}:null};
  return inspect();
 }
 function inspect(){return{placements:last.placements.map(p=>({...p,rect:{...p.rect}})),missing:[...last.missing],actor:last.actor?{...last.actor}:null};}
 return Object.freeze({update,reset,inspect});
}
