const panel=document.querySelector('#p3d-loading');
document.querySelector('[data-retry]').addEventListener('click',()=>location.reload());
function unavailable(){
  panel.hidden=false;panel.classList.add('is-error');
  panel.querySelector('h2').textContent='目前無法展開3D地圖';
  panel.querySelector('p').textContent='你仍可回到原本的2D遊戲，接續相同的旅程。';
  panel.querySelector('[data-retry]').hidden=false;
  document.body.dataset.previewState='unavailable';
}
try { const {startPreview}=await import('./preview.js?v=running-kitten-1');await startPreview({unavailable}); }
catch(error){ console.warn('SutraZen 3D preview could not start.',error);unavailable(); }
