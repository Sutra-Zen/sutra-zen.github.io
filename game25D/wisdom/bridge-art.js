// Five separately registered imagegen deck patches; the approved base painting
// remains untouched. No canvas/image rewriting, per-frame work or new renderer.
export const WISDOM_BRIDGE_ART_VERSION='continuous-painted-1';
const SOURCE_URL=new URL('./assets/wisdom-wood-bridges-source.png',import.meta.url).href;
const SOURCE_SIZE=Object.freeze({width:1964,height:801});
const decodedSources=new WeakMap();
function sourceFor(doc){
 if(!decodedSources.has(doc)){const image=new doc.defaultView.Image();image.src=SOURCE_URL;const promise=image.decode().then(()=>image).catch(error=>{decodedSources.delete(doc);throw error;});decodedSources.set(doc,promise);}
 return decodedSources.get(doc);
}
const PATCHES=Object.freeze([
 {id:'north-landing-1',source:[[446,138],[486,138],[434,162]],target:[[425,188],[478,188],[425,234]],bounds:[422,163,482,249]},
 {id:'north-landing-2',source:[[559,139],[597,138],[550,162]],target:[[554,188],[598,188],[554,234]],bounds:[550,163,602,249]},
 {id:'north-landing-3',source:[[665,139],[699,139],[661,162]],target:[[675,188],[699,188],[675,234]],bounds:[671,163,703,249]},
 {id:'north-landing-4',source:[[765,140],[794,139],[770,164]],target:[[781,188],[805,188],[781,234]],bounds:[777,163,809,249]},
 {id:'rear-bridge-1',source:[[366,136],[446,138],[341,160]],target:[[348,188],[425,188],[348,234]],bounds:[330,163,441,249]},
 {id:'rear-bridge-2',source:[[486,138],[559,139],[477,162]],target:[[478,188],[554,188],[478,234]],bounds:[464,163,571,249]},
 {id:'rear-bridge-3',source:[[597,138],[665,139],[594,162]],target:[[598,188],[675,188],[598,234]],bounds:[584,163,690,249]},
 {id:'rear-bridge-4',source:[[699,139],[765,140],[706,163]],target:[[699,188],[781,188],[699,234]],bounds:[687,163,796,249]},
 {id:'rear-bridge-5',source:[[794,139],[864,141],[806,166]],target:[[805,188],[880,188],[805,234]],bounds:[791,163,897,249]},
]);
function affine(source,target){
 const [p,q,r]=source,[a,b,c]=target,u=[q[0]-p[0],q[1]-p[1]],v=[r[0]-p[0],r[1]-p[1]],det=u[0]*v[1]-u[1]*v[0];
 const dx=b[0]-a[0],dy=b[1]-a[1],ex=c[0]-a[0],ey=c[1]-a[1];
 const m=[(dx*v[1]-ex*u[1])/det,(dy*v[1]-ey*u[1])/det,(ex*u[0]-dx*v[0])/det,(ey*u[0]-dy*v[0])/det];
 return [...m,a[0]-m[0]*p[0]-m[2]*p[1],a[1]-m[1]*p[0]-m[3]*p[1]];
}
export async function mountWisdomBridgePatch({worldHost,overviewHost,scene}={}){
 const hosts=[worldHost,overviewHost].filter(Boolean);if(!hosts.length)throw new TypeError('A wisdom artwork host is required.');
 const doc=hosts[0].ownerDocument,S=scene?.sourceScale||1.25,nodes=[];
 const source=await sourceFor(doc);
 if(source.naturalWidth!==SOURCE_SIZE.width||source.naturalHeight!==SOURCE_SIZE.height)throw new Error('Wooden bridge artwork has an unexpected native size.');
 for(const host of hosts){
  const root=doc.createElement('div');root.className='wisdom-wood-bridge-art';
  Object.assign(root.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:'0'});
  for(const patch of PATCHES){
   const [left,top,right,bottom]=patch.bounds,piece=doc.createElement('div'),img=doc.createElement('img'),m=affine(patch.source,patch.target);
   piece.dataset.bridgePatch=patch.id;
   Object.assign(piece.style,{position:'absolute',left:left*S+'px',top:top*S+'px',width:(right-left)*S+'px',height:(bottom-top)*S+'px',overflow:'hidden',maskImage:'linear-gradient(to right,transparent,#000 9%,#000 91%,transparent),linear-gradient(to bottom,transparent,#000 10%,#000 83%,transparent)',webkitMaskImage:'linear-gradient(to right,transparent,#000 9%,#000 91%,transparent),linear-gradient(to bottom,transparent,#000 10%,#000 83%,transparent)',webkitMaskComposite:'source-in',maskComposite:'intersect'});
   img.alt='';img.src=SOURCE_URL;img.draggable=false;img.decoding='async';
   Object.assign(img.style,{position:'absolute',left:-left*S+'px',top:-top*S+'px',width:SOURCE_SIZE.width*S+'px',height:SOURCE_SIZE.height*S+'px',maxWidth:'none',transformOrigin:'0 0',transform:`matrix(${m[0]},${m[1]},${m[2]},${m[3]},${m[4]*S},${m[5]*S})`});
   piece.append(img);root.append(piece);
  }
  host.append(root);nodes.push(root);
 }
 return {inspect:()=>({version:WISDOM_BRIDGE_ART_VERSION,source:SOURCE_URL,nativeSize:[SOURCE_SIZE.width,SOURCE_SIZE.height],patches:PATCHES.map(p=>({id:p.id,source:p.source,target:p.target,bounds:p.bounds,registration:'three-point affine per individual bridge'})),copies:nodes.length,baseArtwork:'unchanged',newAnimationFrames:0}),dispose(){for(const node of nodes)node.remove();}};
}
