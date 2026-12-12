const panel=document.querySelector('#p3d-loading');
document.querySelector('[data-retry]').addEventListener('click',()=>location.reload());
function unavailable(){
  panel.hidden=false;panel.classList.add('is-error');
  panel.querySelector('h2').textContent='目前無法展開3D地圖';
  panel.querySelector('p').textContent='你仍可開啟2D地圖，接續相同的旅程。';
  panel.querySelector('[data-retry]').hidden=false;
  document.body.dataset.previewState='unavailable';
}
try{const{startPreview}=await import('../preview.js?v=game-four-languages-20261212-1');await startPreview({unavailable,artStudy:true});}
catch(error){console.warn('SutraZen 3D world could not start.',error);unavailable();}
