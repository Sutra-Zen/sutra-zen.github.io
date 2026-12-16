import { createMapCamera } from '../../worldmap-v4/camera.js?v=joy-walk-game-1';
import { MODULES, BASE_PLINTH, WORLD } from './catalog.js?v=joy-walk-game-1';
import {CITY_NPCS,cityGrowthStage,cityNpcPosition} from './growth.js?v=joy-walk-game-1';
import { MODULE_UI as T } from './text.js?v=joy-walk-game-1';
import { CITY_MODULE_ART } from './art.js?v=webp-sutra-20261216-1';

const escape = value => String(value ?? '').replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
const artwork = key => CITY_MODULE_ART.sprites?.[key] || CITY_MODULE_ART[key];
const titleOf = module => module?.title || '';
const sourceFormat = (key, ...args) => typeof T[key] === 'function' ? T[key](...args) : T[key] || '';
let spriteSequence = 0;
function croppedImage(art) {
  const x = art.x || 0, y = art.y || 0, width = art.w || art.width, height = art.h || art.height;
  // A high-resolution replacement may map onto an existing logical viewBox,
  // preserving the wall footprint and the separately placed six gatehouses.
  const image = art.imageRect || {x:0,y:0,width:art.atlasWidth || width,height:art.atlasHeight || height};
  const id = 'city-sprite-clip-' + ++spriteSequence;
  // Clipping the SVG viewport alone is insufficient with meet letterboxing:
  // a neighbouring atlas cell would otherwise paint into the unused margins.
  return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${width}" height="${height}"/></clipPath></defs><g clip-path="url(#${id})"><image href="${escape(art.src || art.url)}" x="${image.x}" y="${image.y}" width="${image.width}" height="${image.height}" preserveAspectRatio="${escape(image.preserveAspectRatio || 'xMidYMid meet')}"/></g>`;
}

// One transparent atlas remains intact. SVG viewBox selects a real painted
// sprite; no building, character, or image text is reconstructed by code.
export function renderSprite(assetKey, { className = '', style = '', label = '', attachments = true } = {}) {
  const art = artwork(assetKey); if (!art) return '';
  const x = art.x || 0, y = art.y || 0, width = art.w || art.width, height = art.h || art.height;
  if (!(width > 0 && height > 0)) return '';
  const attached = attachments ? (art.attachments || []).map(part => {
    const image = artwork(part.assetKey); if (!image) return '';
    return `<svg x="${x + width * part.xPct / 100}" y="${y + height * part.yPct / 100}" width="${width * part.widthPct / 100}" height="${height * part.heightPct / 100}" viewBox="${image.x || 0} ${image.y || 0} ${image.w || image.width} ${image.h || image.height}" preserveAspectRatio="xMidYMid meet">${croppedImage(image)}</svg>`;
  }).join('') : '';
  return `<svg class="${escape(className)}" style="${escape(style)}" viewBox="${x} ${y} ${width} ${height}" preserveAspectRatio="xMidYMid meet" ${label ? `role="img" aria-label="${escape(label)}"` : 'aria-hidden="true"'} focusable="false">${croppedImage(art)}${attached}</svg>`;
}

export function initializeModularCity({ host, getState, getInsets, onThought, onInspect, onChange, translate = value => value, getLanguage = () => 'zh-Hant' } = {}) {
  if (!host || typeof getState !== 'function') throw new TypeError('A city host and getState are required.');
  // Translation is an opt-in presentation adapter; saved IDs and the shared
  // catalogue remain in their original language for legacy city callers.
  const format = (key, ...args) => translate(sourceFormat(key, ...args));
  const root = document.createElement('section'); root.className = 'mod-city';
  root.innerHTML = `<div class="mod-city__viewport" tabindex="0" aria-label="${escape(format('exploreHint'))}"><div class="mod-city__world" data-city-world="1600x900"><img class="mod-city__ground" alt="" draggable="false"><div class="mod-city__art-layer"></div><div class="mod-city__npc-layer"></div><div class="mod-city__label-layer" aria-hidden="true"></div></div></div><div class="mod-city__art-notice" role="status" hidden><span></span><button type="button" data-city-art-retry></button></div>`;
  host.append(root);
  const $ = selector => root.querySelector(selector), viewport = $('.mod-city__viewport');
  const world = $('.mod-city__world'), ground = $('.mod-city__ground');
  const artLayer = $('.mod-city__art-layer'), npcLayer = $('.mod-city__npc-layer'), labelLayer = $('.mod-city__label-layer');
  let destroyed = false, worldSignature = '', geometrySignature = '', state = null, artFailed = false, clampFrame = 0;
  const listeners = [];
  const textSources = new WeakMap();
  const labelAnchors = new WeakMap();
  const labelTargets = new WeakMap();
  const groundArt = CITY_MODULE_ART.ground; ground.src = groundArt.src || groundArt.url;
  ground.width = WORLD.width; ground.height = WORLD.height;
  $('[data-city-art-retry]').textContent = format('retryArt');
  $('.mod-city__art-notice span').textContent = format('artFailed');
  function visibleInsets() {
    if (typeof getInsets === 'function') return getInsets();
    const view = viewport.getBoundingClientRect(), dock = document.querySelector('.game-dock')?.getBoundingClientRect();
    return { bottom: dock ? Math.max(0, view.bottom - Math.max(view.top, dock.top)) : 0 };
  }
  function clampVisibleLabels() {
    clampFrame = 0;
    if (destroyed) return;
    const vp = viewport.getBoundingClientRect();
    if (!(vp.width > 0 && vp.height > 0)) return;
    const cam = camera.getState?.();
    const scale = cam?.scale > 0 ? cam.scale : 1;
    const margin = 10;
    for (const anchor of labelLayer.children) {
      const caption = anchor.querySelector('.mod-city__world-label');
      if (!caption || caption.hidden) continue;
      caption.style.setProperty('--city-label-clamp-x', '0px');
      caption.style.setProperty('--city-label-clamp-y', '0px');
      const aRect = anchor.getBoundingClientRect();
      if (aRect.right < vp.left - 40 || aRect.left > vp.right + 40 || aRect.bottom < vp.top - 40 || aRect.top > vp.bottom + 40) continue;
      const rect = caption.getBoundingClientRect();
      if (!(rect.width > 0 && rect.width < vp.width - margin * 2)) continue;
      let shiftX = 0;
      if (rect.left < vp.left + margin) shiftX = vp.left + margin - rect.left;
      else if (rect.right > vp.right - margin) shiftX = vp.right - margin - rect.right;
      if (Math.abs(shiftX) > 0.5) {
        caption.style.setProperty('--city-label-clamp-x', `${(shiftX / scale).toFixed(1)}px`);
      }
      if (rect.height > 0 && rect.top < vp.bottom - margin && rect.bottom > vp.bottom - margin) {
        const shiftY = Math.max(-48, vp.bottom - margin - rect.bottom);
        if (Math.abs(shiftY) > 0.5) {
          caption.style.setProperty('--city-label-clamp-y', `${(shiftY / scale).toFixed(1)}px`);
        }
      }
    }
  }
  function scheduleLabelClamp() {
    if (!clampFrame && !destroyed) clampFrame = requestAnimationFrame(clampVisibleLabels);
  }
  const camera = createMapCamera(viewport, world, {
    ...WORLD, initialCenter: { x: 800, y: 440 }, initialScale: .95,
    storageKey: 'sutrazen.play.city.camera.v1', getInsets: visibleInsets,
    onChange: snapshot => { scheduleLabelClamp(); onChange?.({ type: 'camera', camera: snapshot }); },
  });
  function listen(target, name, handler, options) {
    target.addEventListener(name, handler, options); listeners.push(() => target.removeEventListener(name, handler, options));
  }
  function readState() {
    const snapshot = getState() || {};
    const placed = new Set(snapshot.placedIds || []);
    const modules = Array.isArray(snapshot.modules) ? snapshot.modules : MODULES.map(module => ({ ...module, placed: placed.has(module.id) }));
    return { ...snapshot, modules, baseVisible: snapshot.baseVisible ?? (snapshot.completed || []).includes('four-truths') };
  }
  function focusPoint(module) {
    if (module.placementAnchor) return module.placementAnchor;
    const slot = module.slots.find(candidate => candidate.visible !== false) || module.slots[0];
    return slot ? { x: slot.x, y: slot.y } : { x: 800, y: 440 };
  }
  function artError() { artFailed = true; $('.mod-city__art-notice').hidden = false; }
  function attachArtErrors(parent) { parent.querySelectorAll('image').forEach(image => image.addEventListener('error', artError)); }
  function refreshArtText(node) {
    const source = textSources.get(node);
    if (!source) return;
    node.setAttribute('aria-label', translate(source.aria));
    const anchor = labelAnchors.get(node);
    const caption = anchor?.querySelector('.mod-city__world-label') || node.querySelector('.mod-city__world-label');
    if (caption) caption.textContent = translate(source.label);
  }
  function artNode(slot, module, { base = false, primary = false } = {}) {
    if (slot.effect) {
      const glow = document.createElement('span'); glow.className = 'mod-city__effect';
      glow.dataset.citySlot = slot.id; if (module) glow.dataset.cityModule = module.id;
      glow.dataset.cityEffect = slot.effect; glow.setAttribute('aria-hidden', 'true');
      Object.assign(glow.style, { left: slot.x + 'px', top: slot.y + 'px', width: slot.width + 'px',
        height: (slot.height || slot.width * .65) + 'px', zIndex: String(slot.z || 37) });
      return glow;
    }
    const art = artwork(slot.assetKey); if (!art) { artError(); return null; }
    const actor = slot.actorId, inspectId = slot.inspectId || (slot.id==='city-outline'?'town':actor === 'source_plaza' ? 'plaza' : module?.id);
    const node = document.createElement(actor || inspectId ? 'button' : 'div');
    node.className = 'mod-city__placed-art' + (actor ? ' mod-city__actor mod-city__actor--' + actor : '');
    if (node.tagName === 'BUTTON') node.type = 'button';
    node.dataset.citySlot = slot.id || slot.assetKey;
    if (module) node.dataset.cityModule = module.id;
    if (actor && actor !== 'source_plaza') node.dataset.cityActor = actor;
    else if (inspectId) node.dataset.cityInspect = inspectId;
    const width = slot.width || 140, height = slot.height || width * ((art.h || art.height) / (art.w || art.width));
    const zIndex = String(slot.z ?? (base ? 5 : Math.round(slot.y / 10) + 10));
    Object.assign(node.style, { left: slot.x + 'px', top: slot.y + 'px', width: width + 'px', height: height + 'px', zIndex });
    const label = slot.label || (primary ? titleOf(module) : '');
    textSources.set(node, { label, aria: label || (actor ? sourceFormat('actorLabel', actor) : titleOf(module)) || sourceFormat('inventoryTitle') });
    node.innerHTML = renderSprite(slot.assetKey, { className: 'mod-city__sprite mod-city__actor-art', attachments: slot.assetKey !== 'messengers' });
    if (label) {
      const anchor = document.createElement('div');
      anchor.className = 'mod-city__label-anchor';
      anchor.dataset.citySlot = node.dataset.citySlot;
      if (module) anchor.dataset.cityModule = module.id;
      if (node.tagName === 'BUTTON') {
        anchor.dataset.cityInteractive = 'true';
        labelTargets.set(anchor, node);
      }
      Object.assign(anchor.style, { left: slot.x + 'px', top: slot.y + 'px', width: width + 'px', height: height + 'px', zIndex });
      const caption = document.createElement('span'); caption.className = 'mod-city__world-label';
      anchor.append(caption);
      labelAnchors.set(node, anchor);
    }
    refreshArtText(node);
    return node;
  }
  function mountLabelFor(node) {
    const anchor = labelAnchors.get(node);
    if (anchor) labelLayer.append(anchor);
  }
  function renderWorld() {
    const geometry = JSON.stringify({ base: state.baseVisible, placed: state.modules.filter(module => module.placed).map(module => [module.id, module.slots.filter(slot => slot.visible !== false).map(slot => slot.id)]),
      stage: cityGrowthStage(state) });
    const signature = JSON.stringify({ geometry, locale: getLanguage() });
    if (signature === worldSignature) return;
    worldSignature = signature;
    if (geometry === geometrySignature) {
      // A language change keeps artwork, animation and dialog opener buttons
      // alive. Only their presentation strings need refreshing.
      for (const node of root.querySelectorAll('.mod-city__placed-art[data-city-slot]')) refreshArtText(node);
      scheduleLabelClamp();
      return;
    }
    geometrySignature = geometry;
    const focusedSlot = artLayer.contains(document.activeElement) ? document.activeElement.closest('[data-city-slot]')?.dataset.citySlot : null;
    artLayer.replaceChildren();
    for (const anchor of [...labelLayer.children]) {
      if (!anchor.hasAttribute('data-city-npc')) anchor.remove();
    }
    const stage=cityGrowthStage(state);root.dataset.cityGrowthStage=String(stage);
    if(!state.baseVisible){ npcLayer.replaceChildren(); labelLayer.replaceChildren(); }
    if (state.baseVisible) for (const slot of BASE_PLINTH.slots) {
      const node = artNode(slot, null, { base: true }); if (node) { artLayer.append(node); mountLabelFor(node); }
    }
    for (const module of state.modules.filter(module => module.placed)) {
      module.slots.filter(slot => slot.visible !== false).forEach((slot, index) => {
        const node = artNode(slot, module, { primary: index === 0 }); if (node) { artLayer.append(node); mountLabelFor(node); }
        if (slot.assetKey === 'messengers' && artwork('scroll')) {
          const scroll = artNode({ id: 'truthful-scroll', x: slot.x, y: slot.y + (slot.height || 170) * .05,
            width: slot.width * .8, height: (slot.height || 170) * .26, assetKey: 'scroll', z: (slot.z || 46) + 1,
            inspectId: 'message', label: sourceFormat('messageLabel') }, module);
          if (scroll) { artLayer.append(scroll); mountLabelFor(scroll); }
        }
      });
    }
    if (state.baseVisible) for (const npc of CITY_NPCS) {
      const assetKey = npc.keys.find(key => artwork(key)); if (!assetKey) continue;
      const position=cityNpcPosition(npc,stage),{x,y}=position;
      let node=npcLayer.querySelector('[data-city-npc="'+npc.id+'"]');
      if(!node){
        const label=sourceFormat('actorLabel',npc.id)||npc.id;
        node=artNode({id:'npc-'+npc.id,x,y,width:npc.width,height:npc.height,assetKey,actorId:npc.id,label,z:85},null);
        if(!node)continue;
        node.classList.add('mod-city__npc');node.dataset.cityNpc=npc.id;npcLayer.append(node);
        const anchor = labelAnchors.get(node);
        if (anchor) { anchor.classList.add('mod-city__npc'); anchor.dataset.cityNpc = npc.id; labelLayer.append(anchor); }
      }
      // NPC buttons persist as the city grows; update their words as well as
      // newly created art when an opted-in host switches language.
      refreshArtText(node);
      // Keep the same buttons and animation nodes while the next earned stage
      // moves them along their own outward path. Keyboard focus stays attached.
      node.style.left=x+'px';node.style.top=y+'px';
      const anchor = labelAnchors.get(node);
      if (anchor) { anchor.style.left=x+'px'; anchor.style.top=y+'px'; }
      node.dataset.cityGrowthStage=String(stage);node.dataset.cityOutside=String(position.outside);
      node.dataset.cityDistance=String(position.distance);
    }
    attachArtErrors(artLayer); attachArtErrors(npcLayer);
    if (focusedSlot) artLayer.querySelector('[data-city-slot="' + focusedSlot + '"]')?.focus({ preventScroll: true });
    scheduleLabelClamp();
  }
  function render() {
    if (destroyed) return;
    root.dataset.cityLocale = getLanguage();
    viewport.setAttribute('aria-label', format('exploreHint'));
    $('[data-city-art-retry]').textContent = format('retryArt');
    $('.mod-city__art-notice span').textContent = format('artFailed');
    state = readState(); renderWorld(); camera.refresh(); scheduleLabelClamp();
  }
  listen(root, 'click', event => {
    let button = event.target.closest('button');
    if (!button) {
      const anchor = event.target.closest('.mod-city__label-anchor[data-city-interactive="true"]');
      if (anchor) button = labelTargets.get(anchor) || null;
    }
    if (!button) return;
    if (button.hasAttribute('data-city-art-retry')) {
      artFailed = false; $('.mod-city__art-notice').hidden = true;
      root.querySelectorAll('image').forEach(image => { const href = image.getAttribute('href'); image.removeAttribute('href'); image.setAttribute('href', href); });
      const src = ground.src; ground.removeAttribute('src'); ground.src = src;
    } else if (button.dataset.cityActor) onThought?.(button.dataset.cityActor);
    else if (button.dataset.cityInspect) onInspect?.(button.dataset.cityInspect);
  });
  listen(ground, 'error', artError);
  const dock = document.querySelector('.game-dock');
  const resize = dock && typeof ResizeObserver === 'function' ? new ResizeObserver(() => camera.refresh()) : null;
  resize?.observe(dock);
  render();
  return { render, update: render, fit: () => camera.fit(), returnFromOverview: () => camera.returnFromOverview(),
    refresh: () => { camera.refresh(); scheduleLabelClamp(); }, zoomBy: factor => camera.zoomBy(factor),
    focus(id) {
      if (id === BASE_PLINTH.id) return camera.focus({ x: 800, y: 440 }, .95);
      const module = state.modules.find(candidate => candidate.id === id);
      if (module?.placed) return camera.focus(focusPoint(module), .95);
    },
    getState: () => ({ artFailed, camera: camera.getState() }), renderSprite,
    destroy() { if (destroyed) return; destroyed = true; cancelAnimationFrame(clampFrame); clampFrame = 0; resize?.disconnect(); camera.destroy(); listeners.forEach(remove => remove()); root.remove(); },
  };
}
