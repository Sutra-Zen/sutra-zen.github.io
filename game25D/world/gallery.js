// Author-only artwork review. This page imports data and draws image rectangles;
// it does not load the game shell, story, reader, progress, or storage modules.
import {WORLD25D_MANIFEST as manifest} from './manifest.js?v=painted-world-1';

const base=new URL('./',import.meta.url);
const grid=document.querySelector('#gallery-grid');
const status=document.querySelector('#gallery-status');
const atlases=new Map(manifest.atlases.map(atlas=>[atlas.id,atlas]));
const images=new Map();
const counts={total:manifest.modules.length,loaded:0,failed:0};

function loadImage(url){
  if(!images.has(url))images.set(url,new Promise((resolve,reject)=>{
    const image=new Image();
    image.onload=()=>resolve(image);
    image.onerror=()=>reject(new Error('Image could not load.'));
    image.src=url;
  }));
  return images.get(url);
}
function updateStatus(){
  status.textContent=counts.failed
    ? '已載入 '+counts.loaded+'／'+counts.total+' 個地景；'+counts.failed+' 張暫時無法載入，可重新整理再試。'
    : '已載入 '+counts.loaded+'／'+counts.total+' 個地景素材。';
}
function cardFor(id){
  const card=document.createElement('article');card.className='art-card';card.dataset.moduleId=id;
  const frame=document.createElement('div');frame.className='art-frame';
  const placeholder=document.createElement('p');placeholder.className='art-placeholder';placeholder.textContent='正在載入…';frame.append(placeholder);
  const info=document.createElement('div');info.className='art-info';
  const title=document.createElement('h2');title.textContent=id;
  const code=document.createElement('code');code.className='art-id';code.textContent=id;
  const note=document.createElement('p');note.className='art-note';note.textContent='可單獨更換素材、位置與碰撞';
  info.append(title,code,note);card.append(frame,info);grid.append(card);
  return {card,frame,placeholder,title};
}
async function drawModule(entry){
  const elements=cardFor(entry.id);
  try{
    const response=await fetch(new URL(entry.url,base),{cache:'no-cache'});
    if(!response.ok)throw new Error('Module could not load.');
    const module=await response.json();
    if(module.id!==entry.id)throw new Error('Module ID did not match.');
    elements.title.textContent=module.label.replace(/\s*\n\s*/g,' ');
    const art=module.art,atlas=atlases.get(art.asset);
    const imageURL=art.override?new URL(art.override,base):new URL(atlas?.url||'',base);
    if(!art.override&&!atlas)throw new Error('Atlas was not found.');
    const image=await loadImage(imageURL.href);
    const rect=art.sourceRect;
    if(!Array.isArray(rect)||rect.length!==4||!rect.every(Number.isFinite))throw new Error('Image rectangle was invalid.');
    const [sx,sy,sw,sh]=rect;
    if(sx<0||sy<0||sw<=0||sh<=0||sx+sw>image.naturalWidth||sy+sh>image.naturalHeight)throw new Error('Image rectangle was outside the source.');
    const canvas=document.createElement('canvas');canvas.width=sw;canvas.height=sh;
    canvas.setAttribute('role','img');canvas.setAttribute('aria-label',module.label+'的獨立地景素材');
    // One native source rectangle; no scene/terrain composite, CSS image filter,
    // alpha modification or progress-dependent fog is applied to these cards.
    const context=canvas.getContext('2d');
    if(!context)throw new Error('Canvas could not start.');
    context.drawImage(image,sx,sy,sw,sh,0,0,sw,sh);
    elements.frame.replaceChildren(canvas);elements.card.dataset.artState='ready';counts.loaded++;
  }catch(error){
    elements.placeholder.classList.add('is-error');elements.placeholder.textContent='這個地景的素材暫時無法載入，請重新整理再試。';
    elements.card.dataset.artState='error';counts.failed++;
  }
  updateStatus();
}

document.body.dataset.galleryState='loading';
window.SutraZenWorldGallery=Object.freeze({getState:()=>({...counts,state:document.body.dataset.galleryState})});
await Promise.all(manifest.modules.map(drawModule));
document.body.dataset.galleryState=counts.failed?'partial':'ready';
updateStatus();
