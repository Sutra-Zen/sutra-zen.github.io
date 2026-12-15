import {cityStore} from '../city/modules/store.js?v=joy-walk-game-1';
import {renderSprite} from '../city/modules/scene.js?v=ux-polish-20261215-2';
import {MODULE_UI as U} from '../city/modules/text.js?v=joy-walk-game-1';

const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export function compactCompletionFeedback(id,state){
 const module=cityStore.get(state.completedBookIds).modules.find(item=>item.bookId===id);
 if(!module||!module.unlocked||module.retired)return '';
 const copy=module.placed?U.rewardAdded(module.title):U.rewardAwaiting(module.title);
 const spriteKey=module.slots.find(slot=>!slot.effect)?.assetKey||module.inventoryAssetKey;
 const spriteHtml=spriteKey?renderSprite(spriteKey,{className:'wm-reward-feature-art',label:module.title}):'';
 const featureHtml=spriteHtml?`<div class="wm-reward-feature">${spriteHtml}</div>`:'';
 return `<section class="wm-compact-reward" data-city-auto-notice data-completed-book="${escape(id)}" data-reward-available="${module.placed}" data-city-placement="${module.placed?'automatic':'waiting'}">${featureHtml}<p><strong>${U.autoNoticeTitle}</strong><br>${escape(copy)}</p></section>`;
}
