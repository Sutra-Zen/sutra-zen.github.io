// Fictional city inner voices. Separate from scripture and reading completion.
import {STORY_ACTORS} from '../story/data.js?v=joy-walk-game-1';
import {renderSprite} from './modules/scene.js?v=game-four-languages-20261212-1';
import {cityGrowthStage} from './modules/growth.js?v=joy-walk-game-1';
const COPY=Object.freeze({
 label:'城池角色對話',close:'關閉對話',
 lordName:'識・城主',maraName:'波旬',guardianName:'念-守門人',messengersName:'止・觀使者',
 guardian:'先留意眼前發生的事，再提醒大家。六道門仍要正常通行，我會好好看守。',
 messengers:'止讓心安定，觀幫忙看清。我們沿著道路，把消息帶到四大廣場。',
 desireName:'五蓋眾・貪欲',desire:'那邊的甜點看起來好好吃……這個也想要，那個也想帶走！',
 angerName:'五蓋眾・瞋恚',anger:'哼，我現在就是不高興！先讓我在旁邊轉兩圈。',
 slothName:'五蓋眾・昏沉',sloth:'眼皮好重……先讓我在草地上睡一下。',
 restlessnessName:'五蓋眾・掉悔',restlessness:'這邊看看，那邊也得看看……我又想到剛才的事了！',
 doubtName:'五蓋眾・疑',doubt:'真的要走這條路嗎……？先在附近看看好了。',
 owlName:'擇法夥伴・貓頭鷹',owl:'先把眼前的事看清楚，再分辨哪些念頭值得繼續用功。',
 rabbitName:'精進夥伴・兔子',rabbit:'願意做的善事，今天就再練一小步吧。',
 birdName:'喜夥伴・藍鳥',bird:'看見一點善的成長，心裡也會亮起小小的歡喜。',
 turtleName:'輕安夥伴・烏龜',turtle:'慢一點，把肩膀放鬆。身心輕安，才走得長久。',
 lotusName:'定夥伴・蓮花',lotus:'先安住在眼前這一件事，讓散開的心慢慢聚攏。',
 deerName:'捨夥伴・小鹿',deer:'眼前的變化先如實看見，不急著追，也不急著推開。',
});
// Fixed stage voices: revisiting a stage always gives the same authored line.
// Only these two characters change with the city's completed-book count.
export const CITY_STAGE_VOICES=Object.freeze({
 lord:Object.freeze([
  '哎呀，花園裡怎麼來了這麼多客人？先慢慢看清楚，聽聽大家在說什麼吧。',
  '原來色、受、想、行、識，都能在日常裡觀察。先認出眼前發生了什麼，再想怎麼回應。',
  '六道城門都蓋好了。不過，門開著的時候，我還得學會留意進城的消息呀。',
  '城側的輪庭轉動了。每件事都有它的條件，不能只看眼前一小段。',
  '道路鋪好了。好好說話、好好做事，城裡少一點紛擾，我的心也比較安穩。',
  '港灣的燈亮起來了。有信心，也要把學到的慢慢做出來。',
  '熊守門人來幫忙留意六門了。我可以先聽清楚、看清楚，再慢慢回應。',
  '花園要防雜草，也要培養好種子。照料心裡的善念，不能只忙一天呀。',
  '止、觀使者帶來消息。先安定，再看清，眼前的一口呼吸也能幫上忙。',
  '想做、肯做、專心做，再回頭看看怎麼調整。就像小舟，一槳一槳才走得穩。',
  '靜水庭園安靜下來了。原來有些時候，少追一點、少推開一點，心就有了空間。',
  '信、精進、念、定、慧，各有要照料的地方。回頭看看，這些路原來彼此相通。',
  '夥伴們到齊了。心沉時提一提，心躁時緩一緩，念要一直在旁邊照看。',
  '城門仍然通行，客人也還在城外。念頭來時看清楚，再決定怎麼回應；這座城，還要一天一天照料。',
 ]),
 mara:Object.freeze([
  '只有花園和碼頭，大家還忙成一團。讓我在附近看看，有沒有熱鬧可湊！',
  '連城界都出現了。不過，城主還忙著看東看西，我還有機會湊過去。',
  '哼，門蓋得倒漂亮，卻連個看門的都沒有！',
  '別只顧著看那個輪庭呀。眼前喜歡的東西，錯過多可惜！',
  '他連說話做事都肯慢慢想了。想在城中心攪出一點亂，沒先前容易了。',
  '港灣的燈也亮了……先退遠一點，看他會不會又心急。',
  '那位熊守門人開始留意我們了……先到旁邊看看。',
  '才冒出一點雜草，就有人回頭照料。這裡愈來愈難趁虛而入了。',
  '連呼吸都肯停下來看一看。催他快一點，怎麼也不太管用了？',
  '小舟划得這麼穩。我還是再往外站一點，找找別的機會。',
  '那片庭園也安靜了。喜歡的沒急著追，討厭的也沒急著推開，真傷腦筋。',
  '這些地方竟然連成一片了。想從一個小空隙湊進去，也得再想想辦法。',
  '連幫手都到齊了！大家各自留意著，我們只好退到城邊。',
  '只好到城外再想別的辦法。喜歡和討厭的事，總還會出現吧？',
 ]),
});
export const CITY_THOUGHT_LOCALE='zh-Hant';
export const CITY_THOUGHT_FUTURE_LOCALES=Object.freeze(['zh-Hans','en','ja']);
const FIGURES=Object.freeze({
 lord:{asset:'city_lord',name:'lordName',id:'city-lord-introduction'},
 mara:{asset:'mara',name:'maraName',id:'mara-at-city'},
 guardian:{asset:'mindfulness_guard_head',name:'guardianName',id:'mindfulness-guardian-introduction'},
 messengers:{asset:'messengers',name:'messengersName',id:'calm-insight-messengers-arrival'},
 desire:{asset:'hindrance_desire',name:'desireName',id:'desire-at-city'},
 anger:{asset:'hindrance_anger',name:'angerName',id:'anger-at-city'},
 sloth:{asset:'hindrance_sloth',name:'slothName',id:'sloth-at-city'},
 restlessness:{asset:'hindrance_restlessness',name:'restlessnessName',id:'restlessness-at-city'},
 doubt:{asset:'hindrance_doubt',name:'doubtName',id:'doubt-at-city'},
 'awakening-owl':{asset:'companion_owl',name:'owlName',text:'owl',id:'awakening-owl-at-city'},
 'awakening-rabbit':{asset:'companion_rabbit',name:'rabbitName',text:'rabbit',id:'awakening-rabbit-at-city'},
 'awakening-bird':{asset:'companion_bird',name:'birdName',text:'bird',id:'awakening-bird-at-city'},
 'awakening-turtle':{asset:'companion_turtle',name:'turtleName',text:'turtle',id:'awakening-turtle-at-city'},
 'awakening-lotus':{asset:'companion_lotus',name:'lotusName',text:'lotus',id:'awakening-lotus-at-city'},
 'awakening-deer':{asset:'companion_deer',name:'deerName',text:'deer',id:'awakening-deer-at-city'},
});
export function cityThought(actor,state){
 const placed=new Set(state.placedIds||[]),figure=FIGURES[actor];if(!figure||!state.baseVisible)return null;
 if(actor==='guardian'&&!placed.has('mindfulness_guard'))return null;
 if(actor==='messengers'&&!placed.has('calm_insight_messengers'))return null;
 if(actor.startsWith('awakening-')&&!placed.has('awakening_companions'))return null;
 const key=figure.text||actor,stage=Math.max(1,Math.min(14,cityGrowthStage(state)));
 const id=actor==='mara'&&stage===3?'six-gates-unwatched':figure.id;
 const text=CITY_STAGE_VOICES[actor]?.[stage-1]||COPY[key];
 return {actor,id,asset:figure.asset,name:COPY[figure.name],text};
}
export function initializeCityThoughts({host,getState,onSeen,onClose,translate=value=>value}={}){
 const panel=document.createElement('section');panel.className='city-thought';panel.hidden=true;
 panel.setAttribute('role','dialog');panel.setAttribute('aria-labelledby','city-thought-speaker');
 panel.innerHTML='<button class="city-thought__close" data-city-thought-close type="button">×</button><div class="city-thought__portrait" aria-hidden="true"></div><div class="city-thought__body"><h2 id="city-thought-speaker"></h2><p class="city-thought__line"></p></div>';
 host.append(panel);let current=null,opener=null;
 function chrome(){panel.setAttribute('aria-label',translate(COPY.label));panel.querySelector('[data-city-thought-close]').setAttribute('aria-label',translate(COPY.close));}
 function close(){if(panel.hidden)return;panel.hidden=true;current=null;host.classList.remove('has-city-thought');if(opener?.isConnected&&opener.getClientRects().length)opener.focus({preventScroll:true});else onClose?.();}
 function paint(value){
  const name=translate(value.name);chrome();
  panel.querySelector('h2').textContent=name;panel.querySelector('.city-thought__line').textContent=translate(value.text);
  const portrait=panel.querySelector('.city-thought__portrait');
  if(value.actor==='mara'){
   let image=portrait.querySelector('img');
   if(!image){image=document.createElement('img');image.src=STORY_ACTORS.mara.portrait;image.width=1254;image.height=1254;image.draggable=false;image.addEventListener('error',()=>{image.hidden=true;},{once:true});portrait.replaceChildren(image);}
   image.alt=name;
  }else if(portrait.dataset.asset===value.asset){portrait.querySelector('svg[role="img"]')?.setAttribute('aria-label',name);}
  else portrait.innerHTML=renderSprite(value.asset,{label:name});
  portrait.dataset.asset=value.asset;
 }
 function show(actor='lord',{remember=true,focus=true}={}){
  const value=cityThought(actor,getState());if(!value)return false;
  if(panel.hidden)opener=document.activeElement;current=value;panel.dataset.actor=actor;panel.dataset.thought=value.id;
  paint(value);panel.hidden=false;host.classList.add('has-city-thought');panel.scrollTop=0;if(remember)onSeen?.(value.id);
  if(focus)panel.querySelector('[data-city-thought-close]').focus({preventScroll:true});return true;
 }
 // Refresh an open conversation without recording it again or moving focus.
 function refresh(){chrome();if(panel.hidden||!current)return;const value=cityThought(current.actor,getState());if(value){current=value;paint(value);}}
 panel.querySelector('[data-city-thought-close]').addEventListener('click',close);
 panel.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();close();}});
 chrome();
 return {show,close,refresh,get isOpen(){return !panel.hidden;},get currentActor(){return current?.actor||null;}};
}
