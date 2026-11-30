// Read the original eligibility/state; the preview never awards or advances a book.
import {store} from '../play/collection/store.js?v=music-settings-1';
import {CATALOG} from '../play/collection/catalog.js?v=music-settings-1';
import {getGameBookAccess,currentGameBookId} from '../play/route/eligibility.js?v=music-settings-1';
export {store};
export const MAINLINE_URL='/game/?v=music-settings-1&story=required&focus=current#map';
const byId=new Map(CATALOG.map(book=>[book.id,book]));
export function journeyFor(bookId){
  const saved=store.get(),book=byId.get(bookId),access=getGameBookAccess(bookId,saved.completed,saved.positions);
  const current=byId.get(currentGameBookId(saved.completed));
  if(access.canReview){
    const url=new URL(book.reader,new URL('../play/collection/catalog.js',import.meta.url));
    url.searchParams.set('collection','1');url.searchParams.set('collectionReview','1');
    url.searchParams.set('collectionReturn','game');url.searchParams.set('collectionStory','music-settings-1');
    const at=access.resumePosition===book.totalSteps-1?0:(access.resumePosition??0);
    url.searchParams.set('collectionPage',String(at));
    return {access,label:'複習《'+book.title+'》',status:'這本已讀完，可以再次閱讀。',href:url.href};
  }
  return {access,label:access.canStart?'接續原有主線':'接續目前主線',
    status:access.canStart?'從這一站接續對話與閱讀。':(current?'目前主線是《'+current.title+'》，這一站尚未開放閱讀。':'可以先走近地標，看看山海風景。'),href:MAINLINE_URL};
}
