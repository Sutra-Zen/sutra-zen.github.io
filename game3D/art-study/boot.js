function unavailable(){
  const panel=document.querySelector('#p3d-loading');panel.hidden=false;panel.classList.add('is-error');
  panel.querySelector('h2').textContent='這台裝置暫時無法展開美術樣板';
  panel.querySelector('p').textContent='可以重新載入，或先開啟原本的遊戲。';
  panel.querySelector('[data-retry]').hidden=false;document.body.dataset.previewState='unavailable';
}
document.querySelector('[data-retry]').addEventListener('click',()=>location.reload());
try{const{startPreview}=await import('../preview.js?v=full-world-1');await startPreview({unavailable,artStudy:true});}
catch(error){console.warn('SutraZen art study could not start.',error);unavailable();}
