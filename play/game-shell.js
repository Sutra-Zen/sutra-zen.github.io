import {exportJourneyBackup,restoreJourneyBackup,resetJourney} from './journey-save.js?v=joy-walk-game-1';
import {cityStore} from './city/modules/store.js?v=joy-walk-game-1';
import {store} from './collection/store.js?v=joy-walk-game-1';
import {CATALOG_IDS} from './collection/catalog.js?v=joy-walk-game-1';
import {GAME_UI as T} from './game-ui-text.js?v=painted-world-game-1';
import {renderGameNavigation,GAME_URLS} from './navigation.js?v=painted-world-game-1';
import {getMapMode,setMapMode,getMapURL} from './map-mode.js?v=painted-world-game-1';
export {GAME_URLS};
const settingsIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m9 3-1 3-3 1-2 3 2 2-1 3 2 3h3l2 3 3-1 2-2 3-1 2-3-2-2 1-3-2-3h-3l-2-3-3 1Z"/></svg>';
function loadStyle(name){const href=new URL(name,import.meta.url).href;if(![...document.querySelectorAll('link[rel="stylesheet"]')].some(n=>n.href===href)){const link=document.createElement('link');link.rel='stylesheet';link.href=href;document.head.append(link);}}
export function initializeGameShell({active='map',onMap,mapMode}={}){
 if(document.body.classList.contains('collection-reading')||/\/book\//.test(location.pathname))throw Error('The game shell is not a reader toolbar.');
 if(document.querySelector('#game-shell-hud'))return window.SutraZenGameShell;
 loadStyle('./navigation.css?v=joy-walk-game-1');loadStyle('./game-shell.css?v=joy-walk-game-1');loadStyle('./game-theme.css?v=cyan-1');
 const themeURL=new URL('./game-theme.css?v=cyan-1',import.meta.url).href;const themeLink=[...document.querySelectorAll('link[rel="stylesheet"]')].find(link=>link.href===themeURL);if(themeLink)document.head.append(themeLink);
 const inferredMapMode=/^\/game25D\/world(?:\/|$)/.test(location.pathname)?'25d':/^\/game3D(?:\/|$)/.test(location.pathname)?'3d':'2d';
 const currentMapMode=['2d','25d','3d'].includes(mapMode)?mapMode:(active==='map'?inferredMapMode:getMapMode());
 document.body.classList.add('game-shell',`game-shell--${active}`);
 document.body.dataset.gameShellLayout=currentMapMode==='2d'?'bottom':'side';
 const hud=document.createElement('header');hud.id='game-shell-hud';hud.className='game-hud';hud.innerHTML=`<span class="game-hud__progress" data-game-progress aria-live="polite"></span><button class="game-hud__settings" data-game-settings>${settingsIcon}<span>${T.settings}</span></button>`;
 const navHost=document.createElement('div');navHost.innerHTML=renderGameNavigation({active,mapChoices:true});const nav=navHost.firstElementChild;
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
 const dockObserver=new ResizeObserver(()=>{updateOverflow();measureDock();positionMapMenu();});dockObserver.observe(dock);dockObserver.observe(row);dockObserver.observe(leftRail);dockObserver.observe(rightRail);
 row.addEventListener('focusin',event=>{if(!bottomLayout()||!(event.target instanceof HTMLElement))return;const a=event.target.getBoundingClientRect(),b=row.getBoundingClientRect();if(a.left<b.left||a.right>b.right)event.target.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});});
 const notice=document.createElement('p');notice.className='game-shell-notice';notice.id='game-shell-storage-notice';notice.setAttribute('role','status');notice.hidden=true;
 const dialog=document.createElement('dialog');dialog.className='game-settings';dialog.id='game-settings';dialog.setAttribute('aria-labelledby','game-settings-title');dialog.innerHTML=`<button class="game-settings__close" data-game-settings-close aria-label="${T.close}">×</button><h2 id="game-settings-title">${T.settingsTitle}</h2><p>${T.localSave}</p><p data-game-settings-status class="game-settings__status" role="status" hidden></p><div class="game-settings__actions"><a data-game-title href="${GAME_URLS.title}">${T.backToTitle}</a></div><section data-game-map-settings><h3>${T.mapModeTitle||'地圖模式'}</h3><div class="game-map-settings">${[['2d',T.map2D,T.mode2DHint||'適合不常玩遊戲的人學佛法'],['25d',T.map25D,T.mode25DHint||'適合喜歡繪本風格、走路探索的人'],['3d',T.map3D,T.mode3DHint||'適合喜歡3D地圖探索的人']].map(([mode,title,hint])=>`<label><input type="radio" name="game-map-mode" value="${mode}"><span><strong>${title}</strong><small>${hint}</small></span></label>`).join('')}</div><p>${T.mapModeNote||'進入遊戲後，都可以在設定再修改。'}</p><div class="game-settings__actions"><button data-game-apply-map>套用並回到地圖</button></div></section><section><h3>${T.saveTools}</h3><div class="game-settings__actions"><button data-game-backup>${T.backup}</button><label class="game-settings__file">${T.restore}<input data-game-import type="file" accept="application/json,.json"></label></div><div class="game-settings__actions"><button class="game-settings__danger" data-game-reset>${T.reset}</button></div></section><section><h3>${T.moreLinks}</h3><div class="game-settings__actions"><a data-game-return-map href="${getMapURL()}">回到遊戲地圖</a><a href="${GAME_URLS.site}">${T.originalSite}</a><a href="${GAME_URLS.sources}">${T.sources}</a></div></section><section data-game-display-section><h3>${T.displayTools}</h3><div class="game-settings__actions"><button data-game-fullscreen>${T.fullscreen}</button></div><p>${T.fullscreenNote}</p></section>`;
 document.body.append(dock,notice,dialog);let opener=null,visible=true,destroyed=false,music=null;
 // The compact2D dock and distributed3D rails share the original story/ending
 // inert host. Only the compact dock contributes to the visible map inset.
 const mapButton=nav.querySelector('[data-game-nav="map"]'),mapMenu=document.createElement('div');
 mapMenu.id='game-map-menu';mapMenu.className='game-map-menu';mapMenu.hidden=true;mapMenu.setAttribute('role','menu');mapMenu.setAttribute('aria-label',T.mapMenu);
 mapMenu.innerHTML=[['2d',T.map2D,getMapURL('2d')],['25d',T.map25D,getMapURL('25d')],['3d',T.map3D,getMapURL('3d')]].map(([mode,label,href])=>`<a role="menuitem" tabindex="-1" data-game-nav="map" data-game-map-mode="${mode}" href="${href}"${active==='map'&&mode===currentMapMode?' aria-current="page"':''}>${label}</a>`).join('');
 dock.append(mapMenu);const mapChoices=[...mapMenu.querySelectorAll('[data-game-map-mode]')];
 function mapNavigationAvailable(){return visible&&!destroyed&&!dock.hidden&&!dock.closest('[inert],[aria-hidden="true"]')&&mapButton.getClientRects().length>0&&!document.querySelector('dialog[open]');}
 function closeMapMenu({restoreFocus=false}={}){if(mapMenu.hidden)return;mapMenu.hidden=true;mapButton.setAttribute('aria-expanded','false');if(restoreFocus&&mapNavigationAvailable())mapButton.focus({preventScroll:true});}
 function positionMapMenu(){
  if(mapMenu.hidden)return;
  if(!mapNavigationAvailable()){closeMapMenu();return;}
  const button=mapButton.getBoundingClientRect(),viewport=window.visualViewport,style=getComputedStyle(mapMenu);
  const viewLeft=viewport?.offsetLeft||0,viewTop=viewport?.offsetTop||0,viewWidth=viewport?.width||innerWidth,viewHeight=viewport?.height||innerHeight;
  const safe=side=>parseFloat(style.getPropertyValue('--map-menu-safe-'+side))||0;
  const minLeft=viewLeft+safe('left')+8,maxRight=viewLeft+viewWidth-safe('right')-8,minTop=viewTop+safe('top')+8,maxBottom=viewTop+viewHeight-safe('bottom')-8;
  mapMenu.style.maxWidth=Math.max(48,maxRight-minLeft)+'px';mapMenu.style.maxHeight=Math.max(48,maxBottom-minTop)+'px';
  const box=mapMenu.getBoundingClientRect(),left=bottomLayout()?button.left+button.width/2-box.width/2:button.right+8,top=bottomLayout()?button.top-box.height-8:button.top+button.height/2-box.height/2;
  mapMenu.style.left=Math.max(minLeft,Math.min(maxRight-box.width,left))+'px';mapMenu.style.top=Math.max(minTop,Math.min(maxBottom-box.height,top))+'px';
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
  if(plain)setMapMode(choice.dataset.gameMapMode);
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
 import('./audio/music.js?v=painted-world-game-1').then(({initializeGameMusic})=>{
  // These legacy return aliases immediately redirect to their real document.
  if(active==='map'&&['#city','#shelf'].includes(location.hash))return;
  if(!destroyed)music=initializeGameMusic({scene:active==='shelf'?'shelf':'explore',settingsHost:dialog});
 }).catch(()=>{});
 const issueText=()=>store.issue==='corrupt'?T.storageCorrupt:store.issue?T.storageUnavailable:cityStore.issue==='corrupt'?T.cityStorageCorrupt:cityStore.issue?T.cityStorageUnavailable:'';
 const showStatus=text=>{const n=dialog.querySelector('[data-game-settings-status]');n.textContent=text;n.hidden=!text;};
 function canReturnGameMap(){return visible&&!destroyed&&!dock.hidden&&!dock.closest('[inert],[aria-hidden="true"]');}
 function refreshMode(){
  const mode=getMapMode();document.body.dataset.gameShellLayout=(active==='map'?currentMapMode:mode)==='2d'?'bottom':'side';measureDock();requestAnimationFrame(updateOverflow);for(const input of dialog.querySelectorAll('[name="game-map-mode"]'))input.checked=input.value===mode;
  const back=dialog.querySelector('[data-game-return-map]');back.href=getMapURL();back.hidden=!canReturnGameMap();
  dialog.querySelector('[data-game-apply-map]').hidden=!canReturnGameMap();
 }
 dialog.querySelector('[data-game-map-settings]').addEventListener('change',event=>{if(event.target.matches('[name="game-map-mode"]')){setMapMode(event.target.value);refreshMode();}});
 dialog.querySelector('[data-game-apply-map]').addEventListener('click',()=>{
  if(!canReturnGameMap())return;
  dialog.close();if(active==='map'&&currentMapMode===getMapMode()&&typeof onMap==='function')onMap();else location.assign(getMapURL());
 });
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
 const api={openSettings,mapMode:currentMapMode,closeMapMenu,mountMapControls({primary,tools,menu}){if(primary)rightRail.insertBefore(primary,hud);for(const control of [tools,menu])if(control)rightRail.insertBefore(control,settingsButton);requestAnimationFrame(updateOverflow);},setVisible(value){visible=Boolean(value);if(!visible)closeMapMenu();dock.hidden=!visible;refresh();if(visible)requestAnimationFrame(updateOverflow);},setProgress(value,total=CATALOG_IDS.length){if(typeof value==='number'||typeof value==='string')hud.querySelector('[data-game-progress]').textContent=typeof value==='number'?T.progress(value,total):value;else refresh();},destroy(){closeMapMenu();destroyed=true;window.removeEventListener('sutrazen:map-mode',refreshMode);music?.destroy();mapLockObserver.disconnect();mapButton.removeEventListener('click',handleMapButton);mapButton.removeEventListener('keydown',handleMapButtonKey);mapMenu.removeEventListener('keydown',handleMapMenuKey);mapMenu.removeEventListener('click',handleMapChoice);document.removeEventListener('pointerdown',outsideMapPointer,true);document.removeEventListener('focusin',leaveMapFocus);document.removeEventListener('keydown',escapeMapMenu);row.removeEventListener('scroll',positionMapMenu);window.removeEventListener('resize',positionMapMenu);window.visualViewport?.removeEventListener('resize',positionMapMenu);window.visualViewport?.removeEventListener('scroll',positionMapMenu);for(const event of ['sutrazen:collection-progress','sutrazen:city-layout','sutrazen:journey-state'])window.removeEventListener(event,refresh);dockObserver.disconnect();dock.remove();notice.remove();dialog.remove();document.body.style.removeProperty('--game-dock-height');document.body.classList.remove('game-shell',`game-shell--${active}`);delete document.body.dataset.gameShellLayout;delete window.SutraZenGameShell;}};
 window.SutraZenGameShell=api;refresh();return api;
}
