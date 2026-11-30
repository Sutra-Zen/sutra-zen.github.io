import {exportJourneyBackup,restoreJourneyBackup,resetJourney} from './journey-save.js?v=scenic-game-1';
import {cityStore} from './city/modules/store.js?v=scenic-game-1';
import {store} from './collection/store.js?v=scenic-game-1';
import {CATALOG_IDS} from './collection/catalog.js?v=scenic-game-1';
import {GAME_UI as T} from './game-ui-text.js?v=scenic-game-1';
import {renderGameNavigation,GAME_URLS} from './navigation.js?v=scenic-game-1';
export {GAME_URLS};
const settingsIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m9 3-1 3-3 1-2 3 2 2-1 3 2 3h3l2 3 3-1 2-2 3-1 2-3-2-2 1-3-2-3h-3l-2-3-3 1Z"/></svg>';
function loadStyle(name){const href=new URL(name,import.meta.url).href;if(![...document.querySelectorAll('link[rel="stylesheet"]')].some(n=>n.href===href)){const link=document.createElement('link');link.rel='stylesheet';link.href=href;document.head.append(link);}}
export function initializeGameShell({active='map',onMap,mapMode}={}){
 if(document.body.classList.contains('collection-reading')||/\/book\//.test(location.pathname))throw Error('The game shell is not a reader toolbar.');
 if(document.querySelector('#game-shell-hud'))return window.SutraZenGameShell;
 loadStyle('./navigation.css?v=scenic-game-1');loadStyle('./game-shell.css?v=scenic-game-1');loadStyle('./game-theme.css?v=cyan-1');
 const themeURL=new URL('./game-theme.css?v=cyan-1',import.meta.url).href;const themeLink=[...document.querySelectorAll('link[rel="stylesheet"]')].find(link=>link.href===themeURL);if(themeLink)document.head.append(themeLink);
 document.body.classList.add('game-shell',`game-shell--${active}`);
 const hud=document.createElement('header');hud.id='game-shell-hud';hud.className='game-hud';hud.innerHTML=`<span class="game-hud__progress" data-game-progress aria-live="polite"></span><button class="game-hud__settings" data-game-settings>${settingsIcon}<span>${T.settings}</span></button>`;
 const navHost=document.createElement('div');navHost.innerHTML=renderGameNavigation({active,mapChoices:true});const nav=navHost.firstElementChild;
 const settingsButton=hud.querySelector('[data-game-settings]');
 const dock=document.createElement('footer');dock.className='game-dock';dock.setAttribute('aria-label',T.dockLabel);
 const row=document.createElement('div');row.className='game-dock__scroll';row.setAttribute('aria-label',T.dockLabel);
 const previous=document.createElement('button'),next=document.createElement('button');
 for(const [button,direction,label] of [[previous,-1,T.dockPrevious],[next,1,T.dockNext]]){button.className='game-dock__arrow';button.dataset.dockScroll=String(direction);button.setAttribute('aria-label',label);button.innerHTML=direction<0?'‹':'›';button.hidden=true;button.addEventListener('click',()=>row.scrollBy({left:direction*Math.max(200,row.clientWidth*.75),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));}
 row.append(nav,hud,settingsButton);dock.append(previous,row,next);
 function updateOverflow(){const before=row.scrollLeft>3,after=row.scrollWidth-row.clientWidth-row.scrollLeft>3;previous.hidden=!before;next.hidden=!after;dock.classList.toggle('has-overflow',before||after);dock.dataset.canScrollLeft=String(before);dock.dataset.canScrollRight=String(after);row.dataset.scrollable=String(before||after);}
 row.addEventListener('scroll',updateOverflow,{passive:true});
 row.addEventListener('focusin',event=>{const target=event.target;if(!(target instanceof HTMLElement))return;const a=target.getBoundingClientRect(),b=row.getBoundingClientRect();if(a.left<b.left||a.right>b.right)target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});});
 const dockObserver=new ResizeObserver(()=>{updateOverflow();document.body.style.setProperty('--game-dock-height',dock.getBoundingClientRect().height+'px');});dockObserver.observe(dock);dockObserver.observe(row);
 const notice=document.createElement('p');notice.className='game-shell-notice';notice.id='game-shell-storage-notice';notice.setAttribute('role','status');notice.hidden=true;
 const dialog=document.createElement('dialog');dialog.className='game-settings';dialog.id='game-settings';dialog.setAttribute('aria-labelledby','game-settings-title');dialog.innerHTML=`<button class="game-settings__close" data-game-settings-close aria-label="${T.close}">×</button><h2 id="game-settings-title">${T.settingsTitle}</h2><p>${T.localSave}</p><p data-game-settings-status class="game-settings__status" role="status" hidden></p><div class="game-settings__actions"><a data-game-title href="${GAME_URLS.title}">${T.backToTitle}</a></div><section><h3>${T.saveTools}</h3><div class="game-settings__actions"><button data-game-backup>${T.backup}</button><label class="game-settings__file">${T.restore}<input data-game-import type="file" accept="application/json,.json"></label></div><div class="game-settings__actions"><button class="game-settings__danger" data-game-reset>${T.reset}</button></div></section><section><h3>${T.moreLinks}</h3><div class="game-settings__actions"><a href="${GAME_URLS.mindmap}">${T.originalMap}</a><a href="${GAME_URLS.site}">${T.originalSite}</a><a href="${GAME_URLS.sources}">${T.sources}</a></div></section><section data-game-display-section><h3>${T.displayTools}</h3><div class="game-settings__actions"><button data-game-fullscreen>${T.fullscreen}</button></div><p>${T.fullscreenNote}</p></section>`;
 document.body.append(dock,notice,dialog);let opener=null,visible=true,destroyed=false,music=null;
 // Keep the popup outside the scrolling row, but inside the dock's existing
 // story/opening/ending inert boundary. The filtered dock contains fixed boxes.
 const inferredMapMode=/^\/game3D(?:\/|$)/.test(location.pathname)?'3d':'2d';
 const currentMapMode=['2d','3d'].includes(mapMode)?mapMode:inferredMapMode;
 const mapButton=nav.querySelector('[data-game-nav="map"]'),mapMenu=document.createElement('div');
 mapMenu.id='game-map-menu';mapMenu.className='game-map-menu';mapMenu.hidden=true;mapMenu.setAttribute('role','menu');mapMenu.setAttribute('aria-label',T.mapMenu);
 mapMenu.innerHTML=[['2d',T.map2D,GAME_URLS.map],['3d',T.map3D,GAME_URLS.map3D]].map(([mode,label,href])=>`<a role="menuitem" tabindex="-1" data-game-nav="map" data-game-map-mode="${mode}" href="${href}"${active==='map'&&mode===currentMapMode?' aria-current="page"':''}>${label}</a>`).join('');
 dock.append(mapMenu);const mapChoices=[...mapMenu.querySelectorAll('[data-game-map-mode]')];
 function mapNavigationAvailable(){return visible&&!destroyed&&!dock.hidden&&!dock.closest('[inert],[aria-hidden="true"]')&&mapButton.getClientRects().length>0&&!document.querySelector('dialog[open]');}
 function closeMapMenu({restoreFocus=false}={}){if(mapMenu.hidden)return;mapMenu.hidden=true;mapButton.setAttribute('aria-expanded','false');if(restoreFocus&&mapNavigationAvailable())mapButton.focus({preventScroll:true});}
 function positionMapMenu(){
  if(mapMenu.hidden)return;
  if(!mapNavigationAvailable()){closeMapMenu();return;}
  const button=mapButton.getBoundingClientRect(),rowBox=row.getBoundingClientRect(),dockBox=dock.getBoundingClientRect();
  if(button.right<=rowBox.left||button.left>=rowBox.right){closeMapMenu();return;}
  const viewport=window.visualViewport,viewLeft=viewport?.offsetLeft||0,viewTop=viewport?.offsetTop||0,viewWidth=viewport?.width||innerWidth,style=getComputedStyle(mapMenu);
  const safeLeft=parseFloat(style.getPropertyValue('--map-menu-safe-left'))||0,safeRight=parseFloat(style.getPropertyValue('--map-menu-safe-right'))||0,safeTop=parseFloat(style.getPropertyValue('--map-menu-safe-top'))||0;
  const minLeft=viewLeft+safeLeft+8,maxRight=viewLeft+viewWidth-safeRight-8;
  mapMenu.style.maxWidth=Math.max(48,maxRight-minLeft)+'px';mapMenu.style.maxHeight=Math.max(48,dockBox.top-viewTop-safeTop-16)+'px';
  const width=mapMenu.getBoundingClientRect().width,left=Math.max(minLeft,Math.min(maxRight-width,button.left+button.width/2-width/2));mapMenu.style.left=(left-dockBox.left)+'px';
 }
 function openMapMenu({edge}={}){if(!mapNavigationAvailable())return;mapMenu.hidden=false;mapButton.setAttribute('aria-expanded','true');positionMapMenu();if(mapMenu.hidden)return;const at=edge==='last'?mapChoices.length-1:edge==='first'?0:Math.max(0,mapChoices.findIndex(choice=>choice.dataset.gameMapMode===currentMapMode));mapChoices[at].focus({preventScroll:true});}
 function handleMapButton(event){event.preventDefault();if(mapMenu.hidden)openMapMenu();else closeMapMenu({restoreFocus:true});}
 function handleMapButtonKey(event){if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();openMapMenu({edge:event.key==='ArrowUp'?'last':'first'});}}
 function handleMapMenuKey(event){
  const at=mapChoices.indexOf(document.activeElement);let next=null;
  if(event.key==='ArrowDown')next=(at+1)%mapChoices.length;else if(event.key==='ArrowUp')next=(at-1+mapChoices.length)%mapChoices.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=mapChoices.length-1;
  if(next!==null){event.preventDefault();mapChoices[next].focus({preventScroll:true});}
  else if(event.key===' '&&at>=0){event.preventDefault();mapChoices[at].click();}
  else if(event.key==='Tab')closeMapMenu({restoreFocus:true});
 }
 function handleMapChoice(event){
  const choice=event.target.closest('[data-game-map-mode]');if(!choice)return;
  if(!mapNavigationAvailable()){event.preventDefault();closeMapMenu();return;}
  const sameMode=choice.dataset.gameMapMode===currentMapMode,plain=event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey;
  const stay=plain&&sameMode&&active==='map'&&typeof onMap==='function';
  closeMapMenu({restoreFocus:stay});if(stay){event.preventDefault();onMap();}
 }
 function outsideMapPointer(event){if(!mapMenu.hidden&&!mapMenu.contains(event.target)&&!mapButton.contains(event.target))closeMapMenu();}
 function leaveMapFocus(event){if(!mapMenu.hidden&&!mapMenu.contains(event.target)&&!mapButton.contains(event.target))closeMapMenu();}
 function escapeMapMenu(event){if(event.key==='Escape'&&!mapMenu.hidden){event.preventDefault();event.stopPropagation();closeMapMenu({restoreFocus:true});}}
 mapButton.addEventListener('click',handleMapButton);mapButton.addEventListener('keydown',handleMapButtonKey);mapMenu.addEventListener('keydown',handleMapMenuKey);mapMenu.addEventListener('click',handleMapChoice);
 document.addEventListener('pointerdown',outsideMapPointer,true);document.addEventListener('focusin',leaveMapFocus);document.addEventListener('keydown',escapeMapMenu);
 row.addEventListener('scroll',positionMapMenu,{passive:true});window.addEventListener('resize',positionMapMenu,{passive:true});window.visualViewport?.addEventListener('resize',positionMapMenu,{passive:true});window.visualViewport?.addEventListener('scroll',positionMapMenu,{passive:true});
 const mapLockObserver=new MutationObserver(()=>{if(!mapMenu.hidden&&!mapNavigationAvailable())closeMapMenu();});mapLockObserver.observe(document.body,{subtree:true,attributes:true,attributeFilter:['inert','hidden','aria-hidden','open']});
 // A missing/blocked music resource must never prevent the journey from loading.
 import('./audio/music.js?v=scenic-game-1').then(({initializeGameMusic})=>{
  // These legacy return aliases immediately redirect to their real document.
  if(active==='map'&&['#city','#shelf'].includes(location.hash))return;
  if(!destroyed)music=initializeGameMusic({scene:active==='shelf'?'shelf':'explore',settingsHost:dialog});
 }).catch(()=>{});
 const issueText=()=>store.issue==='corrupt'?T.storageCorrupt:store.issue?T.storageUnavailable:cityStore.issue==='corrupt'?T.cityStorageCorrupt:cityStore.issue?T.cityStorageUnavailable:'';
 const showStatus=text=>{const n=dialog.querySelector('[data-game-settings-status]');n.textContent=text;n.hidden=!text;};
 function refresh(){hud.querySelector('[data-game-progress]').textContent=T.progress(store.get().completed.length,CATALOG_IDS.length);const text=issueText();notice.textContent=text;notice.hidden=!visible||!text;}
 function openSettings(event){closeMapMenu();opener=event?.currentTarget||document.activeElement;showStatus(issueText());dialog.querySelector('[data-game-fullscreen]').textContent=document.fullscreenElement?T.exitFullscreen:T.fullscreen;if(!dialog.open)dialog.showModal();}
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
 const api={openSettings,mapMode:currentMapMode,closeMapMenu,mountMapControls({primary,tools,menu}){if(primary)row.insertBefore(primary,hud);for(const control of [tools,menu])if(control)row.insertBefore(control,settingsButton);requestAnimationFrame(updateOverflow);},setVisible(value){visible=Boolean(value);if(!visible)closeMapMenu();dock.hidden=!visible;refresh();if(visible)requestAnimationFrame(updateOverflow);},setProgress(value,total=CATALOG_IDS.length){if(typeof value==='number'||typeof value==='string')hud.querySelector('[data-game-progress]').textContent=typeof value==='number'?T.progress(value,total):value;else refresh();},destroy(){closeMapMenu();destroyed=true;music?.destroy();mapLockObserver.disconnect();mapButton.removeEventListener('click',handleMapButton);mapButton.removeEventListener('keydown',handleMapButtonKey);mapMenu.removeEventListener('keydown',handleMapMenuKey);mapMenu.removeEventListener('click',handleMapChoice);document.removeEventListener('pointerdown',outsideMapPointer,true);document.removeEventListener('focusin',leaveMapFocus);document.removeEventListener('keydown',escapeMapMenu);row.removeEventListener('scroll',positionMapMenu);window.removeEventListener('resize',positionMapMenu);window.visualViewport?.removeEventListener('resize',positionMapMenu);window.visualViewport?.removeEventListener('scroll',positionMapMenu);for(const event of ['sutrazen:collection-progress','sutrazen:city-layout','sutrazen:journey-state'])window.removeEventListener(event,refresh);dockObserver.disconnect();dock.remove();notice.remove();dialog.remove();document.body.style.removeProperty('--game-dock-height');document.body.classList.remove('game-shell',`game-shell--${active}`);delete window.SutraZenGameShell;}};
 window.SutraZenGameShell=api;refresh();return api;
}
