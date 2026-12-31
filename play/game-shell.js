import {exportJourneyBackup,restoreJourneyBackup,resetJourney} from './journey-save.js?v=joy-walk-game-1';
import {cityStore} from './city/modules/store.js?v=joy-walk-game-1';
import {store} from './collection/store.js?v=seven-factors-polish-20261231-1';
import {CATALOG_IDS} from './collection/catalog.js?v=anapana-art-20261227-1';
import {GAME_UI as T} from './game-ui-text.js?v=title-north-books-1';
import {renderGameNavigation,GAME_URLS} from './navigation.js?v=title-north-books-1';
import {getMapMode,getMapURL} from './map-mode.js?v=title-north-books-1';
export {GAME_URLS};
const settingsIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m9 3-1 3-3 1-2 3 2 2-1 3 2 3h3l2 3 3-1 2-2 3-1 2-3-2-2 1-3-2-3h-3l-2-3-3 1Z"/></svg>';
function loadStyle(name){const href=new URL(name,import.meta.url).href;if(![...document.querySelectorAll('link[rel="stylesheet"]')].some(n=>n.href===href)){const link=document.createElement('link');link.rel='stylesheet';link.href=href;document.head.append(link);}}
export function initializeGameShell({active='map',onMap,mapMode}={}){
 if(document.body.classList.contains('collection-reading')||/\/book\//.test(location.pathname))throw Error('The game shell is not a reader toolbar.');
 if(document.querySelector('#game-shell-hud'))return window.SutraZenGameShell;
 loadStyle('./navigation.css?v=joy-walk-game-1');loadStyle('./game-shell.css?v=joy-walk-game-1');loadStyle('./game-theme.css?v=cyan-1');
 const themeURL=new URL('./game-theme.css?v=cyan-1',import.meta.url).href;const themeLink=[...document.querySelectorAll('link[rel="stylesheet"]')].find(link=>link.href===themeURL);if(themeLink)document.head.append(themeLink);
 const currentMapMode=getMapMode();
 document.body.classList.add('game-shell',`game-shell--${active}`);
 document.body.dataset.gameShellLayout=currentMapMode==='2d'?'bottom':'side';
 const hud=document.createElement('header');hud.id='game-shell-hud';hud.className='game-hud';hud.innerHTML=`<span class="game-hud__progress" data-game-progress aria-live="polite"></span><button class="game-hud__settings" data-game-settings>${settingsIcon}<span>${T.settings}</span></button>`;
 const navHost=document.createElement('div');navHost.innerHTML=renderGameNavigation({active});const nav=navHost.firstElementChild;
 const settingsButton=hud.querySelector('[data-game-settings]');
 const dock=document.createElement('footer');dock.className='game-dock game-side-controls';dock.setAttribute('aria-label',T.dockLabel);
 const row=document.createElement('div');row.className='game-dock__scroll';row.setAttribute('aria-label',T.dockLabel);
 const previous=document.createElement('button'),next=document.createElement('button');
 for(const [button,direction,label] of [[previous,-1,T.dockPrevious],[next,1,T.dockNext]]){button.className='game-dock__arrow';button.dataset.dockScroll=String(direction);button.setAttribute('aria-label',label);button.innerHTML=direction<0?'‹':'›';button.hidden=true;button.addEventListener('click',()=>row.scrollBy({left:direction*Math.max(200,row.clientWidth*.75),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));}
 const leftRail=document.createElement('div'),rightRail=document.createElement('div');leftRail.className='game-side-left';rightRail.className='game-side-right';leftRail.append(nav);rightRail.append(hud);
 const zoomControls=active==='map'&&currentMapMode==='2d'?document.querySelector('.wm-zoom-controls'):null;if(zoomControls)rightRail.append(zoomControls);rightRail.append(settingsButton);row.append(leftRail,rightRail);dock.append(previous,row,next);
 document.body.style.setProperty('--game-dock-height','0px');
 function bottomLayout(){return document.body.dataset.gameShellLayout==='bottom';}
 function updateOverflow(){const before=bottomLayout()&&row.scrollLeft>3,after=bottomLayout()&&row.scrollWidth-row.clientWidth-row.scrollLeft>3;previous.hidden=!before;next.hidden=!after;dock.classList.toggle('has-overflow',before||after);dock.dataset.canScrollLeft=String(before);dock.dataset.canScrollRight=String(after);row.dataset.scrollable=String(before||after);}
 function measureDock(){document.body.style.setProperty('--game-dock-height',bottomLayout()&&!dock.hidden?dock.getBoundingClientRect().height+'px':'0px');}
 row.addEventListener('scroll',updateOverflow,{passive:true});
 const dockObserver=new ResizeObserver(()=>{updateOverflow();measureDock();});dockObserver.observe(dock);dockObserver.observe(row);dockObserver.observe(leftRail);dockObserver.observe(rightRail);
 row.addEventListener('focusin',event=>{if(!bottomLayout()||!(event.target instanceof HTMLElement))return;const a=event.target.getBoundingClientRect(),b=row.getBoundingClientRect();if(a.left<b.left||a.right>b.right)event.target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});});
 const notice=document.createElement('p');notice.className='game-shell-notice';notice.id='game-shell-storage-notice';notice.setAttribute('role','status');notice.hidden=true;
 const dialog=document.createElement('dialog');dialog.className='game-settings';dialog.id='game-settings';dialog.setAttribute('aria-labelledby','game-settings-title');dialog.innerHTML=`<button class="game-settings__close" data-game-settings-close aria-label="${T.close}">×</button><h2 id="game-settings-title">${T.settingsTitle}</h2><p>${T.localSave}</p><p data-game-settings-status class="game-settings__status" role="status" hidden></p><section><h3>${T.saveTools}</h3><div class="game-settings__actions"><button data-game-backup>${T.backup}</button><label class="game-settings__file">${T.restore}<input data-game-import type="file" accept="application/json,.json"></label></div><div class="game-settings__actions"><button class="game-settings__danger" data-game-reset>${T.reset}</button></div></section><section><h3>${T.moreLinks}</h3><div class="game-settings__actions"><a data-game-return-map href="${getMapURL()}">回到遊戲地圖</a><a href="${GAME_URLS.site}">${T.originalSite}</a><a href="${GAME_URLS.sources}">${T.sources}</a></div></section><section data-game-display-section><h3>${T.displayTools}</h3><div class="game-settings__actions"><button data-game-fullscreen>${T.fullscreen}</button></div><p>${T.fullscreenNote}</p></section>`;
 document.body.append(dock,notice,dialog);let opener=null,visible=true,destroyed=false,music=null;
 // The map action opens this painted map's overview, or returns directly
 // from the city/shelf. There is no renderer/mode submenu in the active game.
 const mapButton=nav.querySelector('[data-game-nav="map"]');
 const closeMapMenu=()=>{};
 function handleMapButton(event){
  if(active==='map'&&typeof onMap==='function'){event.preventDefault();if(visible&&!destroyed&&!dock.hidden&&!dock.closest('[inert],[aria-hidden="true"]')&&!document.querySelector('dialog[open]'))onMap();}
 }
 mapButton.addEventListener('click',handleMapButton);
 // A missing/blocked music resource must never prevent the journey from loading.
 import('./audio/music.js?v=pwa-audio-resume-20261227-1').then(({initializeGameMusic})=>{
  // These legacy return aliases immediately redirect to their real document.
  if(active==='map'&&['#city','#shelf'].includes(location.hash))return;
  if(!destroyed)music=initializeGameMusic({scene:active==='shelf'?'shelf':'explore',settingsHost:dialog});
 }).catch(()=>{});
 const issueText=()=>store.issue==='corrupt'?T.storageCorrupt:store.issue?T.storageUnavailable:cityStore.issue==='corrupt'?T.cityStorageCorrupt:cityStore.issue?T.cityStorageUnavailable:'';
 const showStatus=text=>{const n=dialog.querySelector('[data-game-settings-status]');n.textContent=text;n.hidden=!text;};
 function canReturnGameMap(){return visible&&!destroyed&&!dock.hidden&&!dock.closest('[inert],[aria-hidden="true"]');}
 function refreshMode(){
  const mode=getMapMode();document.body.dataset.gameShellLayout=(active==='map'?currentMapMode:mode)==='2d'?'bottom':'side';measureDock();requestAnimationFrame(updateOverflow);
  const back=dialog.querySelector('[data-game-return-map]');back.href=getMapURL();back.hidden=!canReturnGameMap();
 }
 dialog.querySelector('[data-game-return-map]').addEventListener('click',event=>{if(!canReturnGameMap())event.preventDefault();});
 window.addEventListener('sutrazen:map-mode',refreshMode);
 function refresh(){refreshMode();hud.querySelector('[data-game-progress]').textContent=T.progress(store.get().completed.length,CATALOG_IDS.length);const text=issueText();notice.textContent=text;notice.hidden=!visible||!text;}
 function openSettings(event){closeMapMenu();refreshMode();opener=event?.currentTarget||document.activeElement;showStatus(issueText());dialog.querySelector('[data-game-fullscreen]').textContent=document.fullscreenElement?T.exitFullscreen:T.fullscreen;if(!dialog.open)dialog.showModal();}
 settingsButton.addEventListener('click',openSettings);dialog.querySelector('[data-game-settings-close]').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{
  const storyAction=document.querySelector('.story-dialogue:not([hidden]) .story-dialogue__next');
  if(storyAction?.getClientRects().length)storyAction.focus({preventScroll:true});
  else if(opener?.isConnected)opener.focus({preventScroll:true});
 });
 dialog.querySelector('[data-game-backup]').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([exportJourneyBackup()],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='sutrazen-journey-v3.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 dialog.querySelector('[data-game-import]').addEventListener('change',async event=>{const input=event.currentTarget,file=input.files?.[0];if(!file)return;try{const result=restoreJourneyBackup(await file.text());showStatus(result.ok?(result.persistent?T.restored:T.restoredTemporary):T.invalidBackup);}catch{showStatus(T.restoreFailed);}finally{input.value='';refresh();}});
 dialog.querySelector('[data-game-reset]').addEventListener('click',()=>{
  if(!window.confirm(T.resetConfirm))return;
  const result=resetJourney();showStatus(result.persistent?T.resetDone:T.authorResetTemporary);refresh();
  // Keep temporary in-memory recovery if this device could not save the reset.
  if(result.persistent)location.assign(GAME_URLS.title);
 });
 const fullButton=dialog.querySelector('[data-game-fullscreen]');if(!document.fullscreenEnabled||!document.documentElement.requestFullscreen)dialog.querySelector('[data-game-display-section]').hidden=true;
 fullButton.addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();fullButton.textContent=document.fullscreenElement?T.exitFullscreen:T.fullscreen;}catch{showStatus(T.fullscreenUnavailable);}});
 for(const event of ['sutrazen:collection-progress','sutrazen:city-layout','sutrazen:journey-state'])window.addEventListener(event,refresh);
 const api={openSettings,mapMode:currentMapMode,closeMapMenu,mountMapControls({primary,tools,menu}){if(primary)rightRail.insertBefore(primary,hud);for(const control of [tools,menu])if(control)rightRail.insertBefore(control,settingsButton);requestAnimationFrame(updateOverflow);},setVisible(value){visible=Boolean(value);dock.hidden=!visible;refresh();if(visible)requestAnimationFrame(updateOverflow);},setProgress(value,total=CATALOG_IDS.length){if(typeof value==='number'||typeof value==='string')hud.querySelector('[data-game-progress]').textContent=typeof value==='number'?T.progress(value,total):value;else refresh();},destroy(){destroyed=true;window.removeEventListener('sutrazen:map-mode',refreshMode);music?.destroy();mapButton.removeEventListener('click',handleMapButton);for(const event of ['sutrazen:collection-progress','sutrazen:city-layout','sutrazen:journey-state'])window.removeEventListener(event,refresh);dockObserver.disconnect();dock.remove();notice.remove();dialog.remove();document.body.style.removeProperty('--game-dock-height');document.body.classList.remove('game-shell',`game-shell--${active}`);delete document.body.dataset.gameShellLayout;delete window.SutraZenGameShell;}};
 window.SutraZenGameShell=api;refresh();return api;
}
