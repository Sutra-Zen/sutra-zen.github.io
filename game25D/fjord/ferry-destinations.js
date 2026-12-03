// A deliberate boarding choice at the existing harbor; no progress writes.
let dialog=null,pending=null;

function getDialog(){
 if(dialog)return dialog;
 dialog=document.createElement('dialog');dialog.className='fjord-ferry-destinations';
 dialog.setAttribute('aria-labelledby','fjord-ferry-heading');
 dialog.innerHTML='<header><h2 id="fjord-ferry-heading">三十七道品海陸港・選擇船班</h2><button type="button" data-ferry-cancel aria-label="關閉船班選擇">×</button></header><p>想前往哪一片山海？</p><div class="fjord-ferry-options"><button type="button" data-ferry-choice="fjord"><strong>淨信峽灣</strong><span>返回四不壞淨港與六念燈塔</span></button><button type="button" data-ferry-choice="northsea"><strong>北境之海</strong><span>五根五力群島・七覺支雪峰</span></button></div>';
 dialog.querySelector('[data-ferry-cancel]').addEventListener('click',()=>dialog.close());
 for(const button of dialog.querySelectorAll('[data-ferry-choice]'))button.addEventListener('click',()=>dialog.close(button.dataset.ferryChoice));
 dialog.addEventListener('close',()=>{const resolve=pending;pending=null;const value=dialog.returnValue;dialog.returnValue='';resolve?.(value==='northsea'?{type:'portal',id:'northsea'}:value==='fjord'?{type:'ferry',id:'harbor'}:null);});
 document.body.append(dialog);return dialog;
}

export function chooseFjordFerryDestination({ferryId}={}){
 if(ferryId!=='harbor')return Promise.resolve({type:'ferry',id:ferryId});
 if(pending)return Promise.resolve(null);
 const modal=getDialog();modal.returnValue='';
 return new Promise(resolve=>{pending=resolve;modal.showModal();});
}
