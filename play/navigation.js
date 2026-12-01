// Opt-in game navigation, never injected into the original public readers.
import {GAME_UI as T} from './game-ui-text.js?v=painted-world-game-1';
import {getMapURL} from './map-mode.js?v=painted-world-game-1';
export const GAME_URLS=Object.freeze({title:new URL('../game/?v=painted-world-game-1&screen=title',import.meta.url).href,get map(){return getMapURL();},get map2D(){return getMapURL('2d');},get map25D(){return getMapURL('25d');},get map3D(){return getMapURL('3d');},city:new URL('./city/?v=painted-world-game-1#city',import.meta.url).href,shelf:new URL('./visual-v2/shelf.html?v=painted-world-game-1#shelf',import.meta.url).href,mindmap:new URL('../index.html#map-heading',import.meta.url).href,site:new URL('../index.html',import.meta.url).href,sources:new URL('./sources.html',import.meta.url).href});
export const NAV_TEXT=Object.freeze({label:T.navigation,map:T.map,city:T.city,shelf:T.shelf});
export const NAV_ITEMS=Object.freeze(['map','city','shelf'].map(id=>Object.freeze({id,label:T[id],get href(){return GAME_URLS[id];}})));
const paths={map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Z"/><path d="M9 3v16M15 5v16"/><path d="m11.5 10 1.2 1.2 2.8-3"/>',city:'<path d="M3 21V7h3V4h3v3h6V4h3v3h3v14M3 12h18M3 21h18M9 21v-5a3 3 0 0 1 6 0v5"/><path d="M6 9h.01M18 9h.01"/>',shelf:'<path d="M4 3h4v17H4zM10 3h4v17h-4zM16 5l4-1 3 16-4 1zM2 22h21"/>'};
export function gameIcon(id){return `<svg class="sz-game-nav__icon${id==='city'?' sz-game-nav__castle':''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[id]||paths.map}</svg>`;}
export function renderGameNavigation({active,mapChoices=false}={}){return `<nav class="sz-game-nav" aria-label="${T.navigation}">${NAV_ITEMS.map(item=>{
 const current=item.id===active?' aria-current="page"':'',content=`${gameIcon(item.id)}<span>${item.label}</span>`,className=`sz-game-nav__link${item.id===active?' is-active':''}`;
 return item.id==='map'&&mapChoices?`<button type="button" class="${className} sz-game-nav__map" data-game-nav="map" aria-label="${T.mapMenu}" aria-haspopup="menu" aria-expanded="false" aria-controls="game-map-menu"${current}>${content}</button>`:`<a class="${className}" data-game-nav="${item.id}" href="${item.href}"${current}>${content}</a>`;
}).join('')}</nav>`;}
