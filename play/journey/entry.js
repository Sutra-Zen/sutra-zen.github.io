import {publicGameDestination} from './routing.js?v=title-north-books-1';
const destination=new URL(publicGameDestination(location.href));
// Ordinary launch mounts the retained title in /game/. Explicit old chapter,
// city/shelf and region bookmarks retain their direct handoff and Back behavior.
if(destination.pathname==='/game/'){
 if(destination.href!==location.href)history.replaceState(history.state,'',destination.href);
 import('./journey.js?v=game-four-languages-20261212-1');
}else location.replace(destination.href);
