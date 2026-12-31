import {store} from './collection/store.js?v=seven-factors-polish-20261231-1';
import {GAME_UI as T} from './game-ui-text.js?v=painted-world-game-1';
import {initializePrologue} from './prologue/prologue.js?v=game-four-languages-20261212-1';
import {authorReviewEnabled,resetAuthorJourney} from './title-review.js?v=joy-walk-game-1';
import {getMapMode,setMapMode} from './map-mode.js?v=title-north-books-1';
import {readerEntryLanguage,readerEntryLabel,journeyContinueLabel,openSutraReader} from './sutra-reader-entry.js?v=sutra-reader-20261212-1';
// Only the author's specified attachment is accepted; no substitute illustration.
export const TITLE_ART_FILENAME='CC1A7C32-0620-4DB2-BCD2-A9457A83C259.jpeg';
export function initializeTitleScreen({onEnterMap,shell,opening,singlePainted=false,enabled=/^\/game(?:\/|$)/.test(location.pathname)}={}){
 const host=document.querySelector('#game-title-screen'),content=document.querySelector('#game-content');if(!host||!content)throw Error('Missing title/game content hosts.');
 const href=new URL('./title-screen.css?v=sutra-reader-20261212-1',import.meta.url).href;if(![...document.querySelectorAll('link[rel="stylesheet"]')].some(n=>n.href===href)){const link=document.createElement('link');link.rel='stylesheet';link.href=href;document.head.append(link);}
 host.querySelector('[data-title-brand]').textContent=T.brand;host.querySelector('[data-title-heading]').textContent=T.title;host.querySelector('[data-title-subtitle]').textContent=T.subtitle;host.querySelector('[data-title-tagline]').textContent=T.tagline;host.querySelector('[data-title-settings]').textContent=T.settings;
 let entered=false,prologue=null,prologueBeforeJourney=false,pendingJourney=null;
 const start=host.querySelector('[data-title-start]');
 let reader=host.querySelector('[data-title-reader]');
 if(singlePainted&&!reader){reader=document.createElement('button');reader.type='button';reader.className='game-title-settings game-title-reader';reader.dataset.titleReader='';start.after(reader);}
 if(reader){reader.textContent=readerEntryLabel();reader.addEventListener('click',()=>openSutraReader({returnTo:'legacy'}));}
 function refreshReader(){if(reader)reader.textContent=readerEntryLabel(readerEntryLanguage());}
 window.addEventListener('sutrazen:ag-prefs',refreshReader);window.addEventListener('storage',refreshReader);
 let start3D=host.querySelector('[data-title-3d]');
 const start25D=host.querySelector('[data-title-25d]');
 // The active game keeps the original title/prologue/music, with one entry.
 // The directly retained archive still uses its original three choices.
 let choices=[];
 if(singlePainted){
  start3D?.remove();start25D?.remove();start.type='button';
  start.addEventListener('click',()=>startJourney({mode:'25d'}));
 }else{
  // A legacy anchor is replaced so modified clicks cannot skip the story gate.
  if(start3D.tagName!=='BUTTON'){const button=document.createElement('button');button.className=start3D.className;button.setAttribute('data-title-3d','');start3D.replaceWith(button);start3D=button;}
  choices=[['2d',start,T.mode2DHint],['25d',start25D,T.mode25DHint],['3d',start3D,T.mode3DHint]];
  const modeNote=document.createElement('p');modeNote.className='game-title-mode-note';modeNote.id='game-title-mode-note';modeNote.textContent=T.mapModeNote;start3D.after(modeNote);
  for(const [mode,button,hint] of choices){button.type='button';button.dataset.titleMode=mode;button.setAttribute('aria-describedby',modeNote.id);const label=document.createElement('span');label.className='game-title-mode-label';const copy=document.createElement('span');copy.className='game-title-mode-hint';copy.textContent=hint;button.replaceChildren(label,copy);button.addEventListener('click',()=>startJourney({mode}));}
 }
 function refresh(){const s=store.get(),resume=Boolean(s.completed.length||Object.keys(s.positions).length),mode=getMapMode();host.dataset.mapMode=mode;if(singlePainted)start.textContent=resume?'繼續遊戲':'進入遊戲';for(const [id,button] of choices){button.querySelector('.game-title-mode-label').textContent=T.modeEnter(id,resume);button.dataset.selected=String(mode===id);}}
 function focusChoice(){(choices.find(([mode])=>mode===getMapMode())?.[1]||start).focus({preventScroll:true});}
 function enterMap({updateHash=true}={}){if(prologue?.isPlaying)return;if(updateHash&&enabled){const url=new URL(location.href);url.searchParams.delete('screen');url.hash='map';history.replaceState(null,'',url.href);}host.hidden=true;content.hidden=false;shell?.setVisible(true);if(!entered){entered=true;onEnterMap?.({mode:getMapMode()});}}
 function startJourney({resume=false,mode}={}){
  if(prologue?.isPlaying||opening?.isPlaying)return;
  if(mode)setMapMode(mode);
  if(prologueBeforeJourney){prologueBeforeJourney=false;pendingJourney={resume};if(prologue.start()){const action=host.querySelector('[data-prologue-skip]');if(action)action.textContent=journeyContinueLabel();return;}pendingJourney=null;}
  if(enabled&&opening?.canPlay()){
   const url=new URL(location.href);url.searchParams.delete('screen');url.hash='opening';history.replaceState(null,'',url.href);
   if(opening.start({resume,onComplete:()=>enterMap()}))return;
  }
  enterMap();
 }
 host.querySelector('[data-title-settings]').addEventListener('click',event=>shell?.openSettings(event));
 const query=new URLSearchParams(location.search),menuRequested=enabled&&(query.get('screen')==='title'||query.get('readerReturn')==='1');
 const hash=location.hash.slice(1).split('?')[0],skip=!enabled||(!menuRequested&&(['map','city','shelf'].includes(hash)||query.has('completed')));refresh();window.addEventListener('sutrazen:collection-progress',refresh);window.addEventListener('sutrazen:map-mode',refresh);
 if(skip){enterMap({updateHash:false});return {enterMap,isEntered:()=>entered};}
 content.hidden=true;host.hidden=false;shell?.setVisible(false);
 prologue=initializePrologue({host,onComplete:()=>{if(pendingJourney){const next=pendingJourney;pendingJourney=null;startJourney(next);}else{refresh();focusChoice();}}});
 prologueBeforeJourney=singlePainted&&!menuRequested&&hash!=='opening';
 opening?.prepare();
 if(authorReviewEnabled()){
  const button=document.createElement('button');button.type='button';button.className='game-title-author-reset';button.dataset.titleAuthorReset='';button.textContent=T.authorReset;
  const status=document.createElement('p');status.className='game-title-reset-status';status.dataset.titleResetStatus='';status.setAttribute('role','status');status.hidden=true;
  const reviewRow=document.createElement('div');reviewRow.className='game-title-review-row';
  const settings=host.querySelector('[data-title-settings]');settings.replaceWith(reviewRow);reviewRow.append(settings,button);
  host.querySelector('.game-title-paper').insertBefore(status,host.querySelector('[data-title-brand]'));
  button.addEventListener('click',()=>{
   if(!window.confirm(T.authorResetConfirm))return;
   opening?.cancel();const result=resetAuthorJourney();refresh();status.textContent=result.persistent?T.authorResetDone:T.authorResetTemporary;status.hidden=false;
   prologue.start();
  });
 }
 const image=host.querySelector('[data-title-art]'),notice=host.querySelector('[data-title-art-notice]');
 function unavailable(){host.classList.add('is-art-pending');notice.textContent=T.titleArtUnavailable;notice.hidden=false;}
 if(host.dataset.titleArtReady==='true'){image.addEventListener('load',()=>{host.classList.remove('is-art-pending');host.classList.add('is-art-loaded');notice.hidden=true;},{once:true});image.addEventListener('error',unavailable,{once:true});image.src=host.dataset.titleArtSrc;}else unavailable();
 // Returning from settings opens the same menu directly; this view hint never
 // changes any save. Author reset can still start the prologue controller.
 if(hash==='opening')startJourney({resume:true});
 else if(menuRequested||singlePainted)focusChoice();
 else prologue.start();
 return {enterMap,isEntered:()=>entered};
}
