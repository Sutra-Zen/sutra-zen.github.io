const panel=document.querySelector('#p3d-loading');
const cameraMenu=document.querySelector('.p3d-camera-menu');
document.querySelector('[data-retry]').addEventListener('click',()=>location.reload());
cameraMenu.addEventListener('click',event=>{if(event.target.closest('[data-view],[data-north]')){cameraMenu.open=false;cameraMenu.querySelector('summary').focus({preventScroll:true});}});
document.addEventListener('pointerdown',event=>{if(cameraMenu.open&&!cameraMenu.contains(event.target))cameraMenu.open=false;});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&cameraMenu.open){cameraMenu.open=false;cameraMenu.querySelector('summary').focus();}});
function unavailable(){
  panel.hidden=false;panel.classList.add('is-error');
  panel.querySelector('h2').textContent='目前無法展開3D地圖';
  panel.querySelector('p').textContent='你仍可開啟2D地圖，接續相同的旅程。';
  panel.querySelector('[data-retry]').hidden=false;
  document.body.dataset.previewState='unavailable';
}
try{const{startPreview}=await import('../preview.js?v=bright-world-1');await startPreview({unavailable,artStudy:true});}
catch(error){console.warn('SutraZen 3D world could not start.',error);unavailable();}
