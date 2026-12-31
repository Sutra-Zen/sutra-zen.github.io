// Read the original eligibility/state; the preview never awards or advances a book.
import {store} from '../play/collection/store.js?v=seven-factors-polish-20261231-1';
import {CATALOG} from '../play/collection/catalog.js?v=anapana-art-20261227-1';
import {getGameBookAccess,currentGameBookId} from '../play/route/eligibility.js?v=seven-factors-polish-20261231-1';
import {storyStore} from '../play/story/store.js?v=joy-walk-game-1';
import {pendingStory} from '../play/story/pending.js?v=joy-walk-game-1';
import {getRequiredStoryEvent} from '../play/story/flow.js?v=singleton-store-20261220-2';
import {PRIMARY_BOOK_LANDMARK} from '../play/worldmap-v4/data.js?v=joy-walk-game-1';
export {store};
export const MAINLINE_URL='/play/journey/?v=title-north-books-1&story=required&focus=current';
const byId=new Map(CATALOG.map(book=>[book.id,book]));
export function requiredJourneyEvent(){
 return getRequiredStoryEvent(store.get(),storyStore.get().seenSceneIds,pendingStory.get(),{includeEntry:false});
}
export function nextJourneyQuest(){
 const saved=store.get(),book=byId.get(currentGameBookId(saved.completed));
 if(!book)return {id:null,title:'旅程已完成',status:'到城池或書架，隨時複習一路所學。',label:'前往書架',href:'/play/visual-v2/shelf.html?v=title-north-books-1#shelf'};
 const entry=journeyFor(book.id);
 return {id:PRIMARY_BOOK_LANDMARK[book.id],bookId:book.id,title:book.title,status:entry.access.hasBookmark?'接續閱讀這一站的繪本。':'走近光點，開始下一站的對話與繪本。',label:entry.access.hasBookmark?'接續這一站':'開始這一站',href:entry.href};
}
export function journeyFor(bookId){
  const saved=store.get(),book=byId.get(bookId),access=getGameBookAccess(bookId,saved.completed,saved.positions);
  const current=byId.get(currentGameBookId(saved.completed));
  if(access.canReview){
    const url=new URL(book.reader,new URL('../play/collection/catalog.js',import.meta.url));
    url.searchParams.set('collection','1');url.searchParams.set('collectionReview','1');
    url.searchParams.set('collectionReturn','game');url.searchParams.set('collectionMapVersion','title-north-books-1');url.searchParams.set('collectionStory','joy-walk-game-1');
    const at=access.resumePosition===book.totalSteps-1?0:(access.resumePosition??0);
    url.searchParams.set('collectionPage',String(at));
    return {access,label:'複習《'+book.title+'》',status:'這本已讀完，可以再次閱讀。',href:url.href};
  }
  const href=new URL(MAINLINE_URL,new URL('../',import.meta.url));
  if(current)href.searchParams.set('enterBook',current.id);
  return {access,label:access.canStart?'接續這一站':'接續目前主線',
    status:access.canStart?'從這一站接續對話與閱讀。':(current?'目前主線是《'+current.title+'》，這一站尚未開放閱讀。':'可以先走近地標，看看山海風景。'),href:href.href};
}
