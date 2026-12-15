// Theatrical Story-Stage Animations for game_antigravity (v1.6).
// Presentation-only visual vignettes synced to canonical 78-event story IDs
// in play/story/handoff.js without modifying play/ or touching saves/eligibility.
//
// Covers all Five Hindrances & Mara dramatic moments:
// 1. Five Aggregates lakeside cloud bicker (貪欲 cotton-candy cloud vs 瞋恚 raincloud)
// 2. Six Senses lakeside picnic cake struggle (貪欲 reaches -> 瞋恚 guards -> Six Sense Doors glow -> Twelve Links memory)
// 3. Mindfulness pavilion path (惛沉 dozing Zzz -> 掉悔 pacing anxiously in circles)
// 4. Anapana bamboo entrance (drowsy mist -> 惛沉 whispering sleep ripples -> fresh splash wake-up)
// 5. Mara distant shadow-watch & shock-recoil moments across Acts 1, 7, 11 & 14

const ASSET = name => new URL(`./assets/story-stage/${name}`, import.meta.url).href;

const ASSETS = Object.freeze({
  desire: ASSET('hindrance-desire.webp'),
  anger: ASSET('hindrance-anger.webp'),
  sloth: ASSET('hindrance-sloth.webp'),
  restless: ASSET('hindrance-restlessness.webp'),
  mara: ASSET('mara-masked-fullbody.webp'),
  cake: ASSET('prop-picnic-cake.webp'),
  cloud: ASSET('prop-dual-cloud.webp'),
});

// Exact mapping from canonical scene.id -> { act, state, label }
export const STORY_STAGE_MAP = Object.freeze({
  // Act 2: Five Aggregates lakeside cloud (same cloud seen as candy vs storm)
  'five-aggregates.aside-greed.01': { act: 'clouds', state: 'greed', label: '五陰湖畔：貪欲望著棉花糖白雲' },
  'five-aggregates.aside-ill-will.01': { act: 'clouds', state: 'anger', label: '五陰湖畔：瞋恚對著烏雲氣得跺腳' },
  'five-aggregates.clouds.03': { act: 'clouds', state: 'bicker', label: '五陰湖畔：貪欲與瞋恚看著同一朵雲爭吵' },

  // Act 3: Six Senses lakeside picnic strawberry cake
  'six-senses.cake.01': { act: 'picnic', state: 'desire-reach', label: '六處湖畔：野餐桌上的草莓奶油蛋糕，貪欲伸手想拿' },
  'six-senses.cake.02': { act: 'picnic', state: 'anger-guard', label: '六處湖畔：瞋恚火冒三丈護住蛋糕盤子' },
  'six-senses.exit.01': { act: 'picnic', state: 'six-doors', label: '六處湖畔：小貓望著被護住的蛋糕，看見六根起心動念' },
  'six-senses.picnic-reflection.01': { act: 'picnic', state: 'six-doors', label: '六處湖畔：眼耳鼻舌身意六扇門牽動渴愛' },
  'twelve-links.picnic-craving.01': { act: 'picnic', state: 'memory', label: '回想六處湖畔野餐桌：從欣賞到非要不可的一念' },

  // Act 4: Mindfulness pavilion path (Sloth & Restlessness)
  'mindfulness.aside-sloth.01': { act: 'sloth', state: 'dozing', label: '四念處綠洲：惛沉靠著石徑打盹' },
  'mindfulness.gate-sloth-reply.01': { act: 'sloth', state: 'dozing', label: '四念處綠洲：惛沉迷迷糊糊打瞌睡' },
  'mindfulness.aside-restlessness.01': { act: 'restless', state: 'pacing', label: '四念處綠洲：掉悔焦慮踱步、反覆懊惱昨天' },
  'mindfulness.aside-restlessness.02': { act: 'restless', state: 'oblivious', label: '四念處綠洲：掉悔忙著重演往事，沒發現小貓走過' },

  // Act 5: Anapana bamboo entrance (Sloth whisper & wake-up splash)
  'anapana.enter.02': { act: 'bamboo-sloth', state: 'drowsy', label: '止觀竹林入口：睡意漸濃' },
  'anapana.aside-sloth.01': { act: 'bamboo-sloth', state: 'whisper', label: '止觀竹林入口：惛沉湊近小聲催眠' },
  'anapana.aside-sloth.02': { act: 'bamboo-sloth', state: 'splash-wake', label: '止觀竹林入口：小貓洗臉驚醒，睡意散去' },

  // Act 6: Mara distant shadow-watch & shock moments
  'four-truths.exit.02': { act: 'mara', state: 'watch', label: '波旬隔霧遠望小貓' },
  'mindfulness.mara-brake.01': { act: 'mara', state: 'shock', label: '波旬震驚小貓看破貪欲與瞋恚' },
  'anapana.mara-rush.01': { act: 'mara', state: 'watch', label: '波旬隔霧遠望小貓' },
  'four-jhanas.mara-brake.01': { act: 'mara', state: 'shock', label: '波旬見小貓心入平靜、連煞車都用不著' },
  'four-fruits-ten-fetters.ending-mara.01': { act: 'mara', state: 'approach', label: '波旬現身於滅諦山花海' },
});

let assetsWarmed = false;
export function warmStoryStageAssets() {
  if (assetsWarmed || typeof Image === 'undefined') return;
  assetsWarmed = true;
  for (const url of Object.values(ASSETS)) {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') img.decode().catch(() => {});
    };
    img.src = url;
  }
}

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'text') node.textContent = v;
    else node.setAttribute(k, v);
  }
  return node;
}

function sprite(src, className) {
  const img = el('img', className, { alt: '', draggable: 'false', decoding: 'async' });
  img.src = src;
  return img;
}

function buildCloudsAct() {
  const wrap = el('div', 'ag-stage-act ag-stage-act--clouds');
  const aura = el('span', 'ag-stage-aura ag-stage-aura--sky', { 'aria-hidden': 'true' });
  const cloudWrap = el('div', 'ag-clouds-prop');
  cloudWrap.append(sprite(ASSETS.cloud, 'ag-stage-img ag-clouds-img'));

  // Floating pink hearts & sparkles on Desire's side
  const hearts = el('div', 'ag-stage-fx ag-fx-hearts', { 'aria-hidden': 'true' });
  ['♥', '✦', '♥', '✦'].forEach((glyph, i) => {
    const p = el('span', `ag-fx-particle ag-fx-heart ag-fx-p${i + 1}`, { text: glyph });
    hearts.append(p);
  });

  // Fiery sparks & raindrops on Anger's side
  const sparks = el('div', 'ag-stage-fx ag-fx-sparks', { 'aria-hidden': 'true' });
  ['✦', '⚡', '✦', '💧', '💧'].forEach((glyph, i) => {
    const p = el('span', `ag-fx-particle ag-fx-spark ag-fx-s${i + 1}`, { text: glyph });
    sparks.append(p);
  });

  const desireWrap = el('div', 'ag-actor-wrap ag-actor--desire');
  desireWrap.append(sprite(ASSETS.desire, 'ag-stage-img'), hearts);

  const angerWrap = el('div', 'ag-actor-wrap ag-actor--anger');
  angerWrap.append(sprite(ASSETS.anger, 'ag-stage-img'), sparks);

  wrap.append(aura, cloudWrap, desireWrap, angerWrap);
  return wrap;
}

function buildPicnicAct({ t = source => source } = {}) {
  const wrap = el('div', 'ag-stage-act ag-stage-act--picnic');
  const aura = el('span', 'ag-stage-aura ag-stage-aura--warm', { 'aria-hidden': 'true' });

  // Centerpiece lakeside picnic table with strawberry cream cake
  const tableWrap = el('div', 'ag-picnic-table');
  const cakeGlow = el('span', 'ag-cake-glow', { 'aria-hidden': 'true' });
  const aroma = el('div', 'ag-cake-aroma', { 'aria-hidden': 'true' });
  aroma.append(
    el('span', 'ag-aroma-wisp ag-aroma-1'),
    el('span', 'ag-aroma-wisp ag-aroma-2'),
    el('span', 'ag-aroma-wisp ag-aroma-3'),
  );
  tableWrap.append(cakeGlow, sprite(ASSETS.cake, 'ag-stage-img ag-cake-img'), aroma);

  // Six Sense Doors floating luminous badges (shown during reflection)
  const sixDoors = el('div', 'ag-six-doors', { 'aria-hidden': 'true' });
  ['眼', '耳', '鼻', '舌', '身', '意'].forEach((ch, idx) => {
    const badge = el('span', `ag-door-badge ag-door-${idx + 1}`, { text: t(ch), 'data-source-term': ch });
    sixDoors.append(badge);
  });

  // Desire reaching eagerly from the left
  const desireWrap = el('div', 'ag-actor-wrap ag-picnic-desire');
  const dHearts = el('div', 'ag-stage-fx ag-fx-hearts', { 'aria-hidden': 'true' });
  ['♥', '✦', '♥'].forEach((g, i) => dHearts.append(el('span', `ag-fx-particle ag-fx-heart ag-fx-p${i + 1}`, { text: g })));
  desireWrap.append(sprite(ASSETS.desire, 'ag-stage-img'), dHearts);

  // Anger lunging fiercely from the right to guard the plate
  const angerWrap = el('div', 'ag-actor-wrap ag-picnic-anger');
  const aFlame = el('span', 'ag-anger-flare', { 'aria-hidden': 'true' });
  const aSparks = el('div', 'ag-stage-fx ag-fx-sparks', { 'aria-hidden': 'true' });
  ['💢', '✦', '✦'].forEach((g, i) => aSparks.append(el('span', `ag-fx-particle ag-fx-spark ag-fx-s${i + 1}`, { text: g })));
  angerWrap.append(aFlame, sprite(ASSETS.anger, 'ag-stage-img'), aSparks);

  wrap.append(aura, tableWrap, desireWrap, angerWrap, sixDoors);
  return wrap;
}

function buildSlothAct() {
  const wrap = el('div', 'ag-stage-act ag-stage-act--sloth');
  const mist = el('span', 'ag-stage-aura ag-stage-aura--sleep', { 'aria-hidden': 'true' });
  const actorWrap = el('div', 'ag-actor-wrap ag-sloth-actor');
  actorWrap.append(sprite(ASSETS.sloth, 'ag-stage-img'));

  const zzz = el('div', 'ag-zzz-stream', { 'aria-hidden': 'true' });
  ['Z', 'z', 'Z', 'z', '…'].forEach((ch, i) => {
    zzz.append(el('span', `ag-zzz ag-zzz-${i + 1}`, { text: ch }));
  });
  wrap.append(mist, actorWrap, zzz);
  return wrap;
}

function buildRestlessAct() {
  const wrap = el('div', 'ag-stage-act ag-stage-act--restless');
  const aura = el('span', 'ag-stage-aura ag-stage-aura--violet', { 'aria-hidden': 'true' });
  const actorWrap = el('div', 'ag-actor-wrap ag-restless-actor');
  actorWrap.append(sprite(ASSETS.restless, 'ag-stage-img'));

  const swirls = el('div', 'ag-swirl-stream', { 'aria-hidden': 'true' });
  ['↺', '！', '↺', '！', '…'].forEach((ch, i) => {
    swirls.append(el('span', `ag-swirl ag-swirl-${i + 1}`, { text: ch }));
  });
  wrap.append(aura, actorWrap, swirls);
  return wrap;
}

function buildBambooSlothAct() {
  const wrap = el('div', 'ag-stage-act ag-stage-act--bamboo-sloth');
  const mist = el('span', 'ag-stage-aura ag-stage-aura--sleep', { 'aria-hidden': 'true' });
  const ripples = el('div', 'ag-sleep-ripples', { 'aria-hidden': 'true' });
  ripples.append(el('span', 'ag-ripple-ring ag-ring-1'), el('span', 'ag-ripple-ring ag-ring-2'), el('span', 'ag-ripple-ring ag-ring-3'));

  const actorWrap = el('div', 'ag-actor-wrap ag-bamboo-sloth-actor');
  actorWrap.append(sprite(ASSETS.sloth, 'ag-stage-img'));

  const zzz = el('div', 'ag-zzz-stream', { 'aria-hidden': 'true' });
  ['Z', 'z', 'Z', 'z'].forEach((ch, i) => zzz.append(el('span', `ag-zzz ag-zzz-${i + 1}`, { text: ch })));

  const splash = el('div', 'ag-splash-burst', { 'aria-hidden': 'true' });
  for (let i = 1; i <= 8; i++) {
    splash.append(el('span', `ag-splash-drop ag-drop-${i}`));
  }

  wrap.append(mist, ripples, actorWrap, zzz, splash);
  return wrap;
}

function buildMaraAct() {
  const wrap = el('div', 'ag-stage-act ag-stage-act--mara');
  const mist = el('span', 'ag-stage-aura ag-stage-aura--mara', { 'aria-hidden': 'true' });
  const actorWrap = el('div', 'ag-actor-wrap ag-mara-actor');
  actorWrap.append(sprite(ASSETS.mara, 'ag-stage-img ag-mara-img'));
  const embers = el('div', 'ag-mara-embers', { 'aria-hidden': 'true' });
  for (let i = 1; i <= 6; i++) {
    embers.append(el('span', `ag-mara-ember ag-ember-${i}`));
  }
  wrap.append(mist, actorWrap, embers);
  return wrap;
}

const ACT_BUILDERS = {
  clouds: buildCloudsAct,
  picnic: buildPicnicAct,
  sloth: buildSlothAct,
  restless: buildRestlessAct,
  'bamboo-sloth': buildBambooSlothAct,
  mara: buildMaraAct,
};

export function createStoryStage({ host, t = source => source, getLanguage = () => 'zh-Hant' } = {}) {
  if (!host) return { update() {}, refresh() {}, destroy() {}, getState: () => ({ act: null, state: null }) };

  const root = el('div', 'ag-story-stage', { role: 'img', 'aria-label': '' });
  root.hidden = true;
  host.append(root);

  const builtActs = new Map();
  let currentAct = null;
  let currentState = null;
  let currentSceneId = null;

  function ensureAct(actName) {
    if (builtActs.has(actName)) return builtActs.get(actName);
    const builder = ACT_BUILDERS[actName];
    if (!builder) return null;
    const node = builder({ t });
    node.hidden = true;
    root.append(node);
    builtActs.set(actName, node);
    return node;
  }

  function refresh() {
    root.dataset.language = getLanguage();
    const spec = currentSceneId ? STORY_STAGE_MAP[currentSceneId] : null;
    root.setAttribute('aria-label', spec ? t(spec.label) : '');
    for (const badge of root.querySelectorAll('[data-source-term]')) badge.textContent = t(badge.dataset.sourceTerm);
  }

  function update(scene) {
    const sceneId = typeof scene === 'string' ? scene : scene?.id || null;
    const spec = sceneId ? STORY_STAGE_MAP[sceneId] : null;
    currentSceneId = sceneId;

    if (!spec) {
      currentAct = null;
      currentState = null;
      root.hidden = true;
      root.dataset.act = '';
      root.dataset.state = '';
      for (const node of builtActs.values()) node.hidden = true;
      return false;
    }

    warmStoryStageAssets();
    const actNode = ensureAct(spec.act);
    for (const [name, node] of builtActs.entries()) {
      node.hidden = name !== spec.act;
    }
    if (actNode) {
      // Restart CSS keyframe transitions cleanly when state changes within the same act
      if (currentAct === spec.act && currentState !== spec.state) {
        actNode.dataset.state = '';
        void actNode.offsetWidth;
      }
      actNode.dataset.state = spec.state;
      actNode.hidden = false;
    }

    currentAct = spec.act;
    currentState = spec.state;
    root.dataset.act = spec.act;
    root.dataset.state = spec.state;
    refresh();
    root.hidden = false;
    return true;
  }

  function destroy() {
    root.remove();
    builtActs.clear();
  }

  const api = Object.freeze({
    update,
    refresh,
    destroy,
    getState: () => ({ sceneId: currentSceneId, act: currentAct, state: currentState, visible: !root.hidden }),
    listScenes: () => Object.keys(STORY_STAGE_MAP),
  });

  if (typeof window !== 'undefined') {
    window.SutraZenStoryStage = api;
  }
  return api;
}
