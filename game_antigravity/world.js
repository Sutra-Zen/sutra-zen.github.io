// Upgraded 2.5D Continuous World controller for game_antigravity.
// Reuses the canonical continuous terrain, artwork, navigation, boat/kitten
// renderer, and local saves without modifying game25D/ or play/.
import * as THREE from 'three';
import { store } from '../play/collection/store.js?v=seven-factors-polish-20261231-1';
import { CATALOG } from '../play/collection/catalog.js?v=anapana-art-20261227-1';
import { routeOrder, FINAL_BOOK_ID } from '../play/route/data.js?v=joy-walk-game-1';
import { getGameBookAccess, isFinalGameBookRevealed } from '../play/route/eligibility.js?v=seven-factors-polish-20261231-1';
import { PRIMARY_BOOK_LANDMARK } from '../play/worldmap-v4/data.js?v=joy-walk-game-1';
import { storyStore } from '../play/story/store.js?v=joy-walk-game-1';
import { pendingStory } from '../play/story/pending.js?v=joy-walk-game-1';
import { ENDING_FINISHED_ID } from '../play/story/flow.js?v=singleton-store-20261220-2';
import { renderSprite } from '../play/city/modules/scene.js?v=webp-sutra-20261216-1';
import { createJoystick } from '../game3D/joystick.js?v=joy-walk-world-1';
import { createPaintedProjection } from '../game25D/painted-traveller.js?v=title-north-books-1';
import { getLiveWorldProgress } from '../game25D/world/progression.js?v=singleton-store-20261220-2';
import { REGIONAL_LANDMARKS } from '../game25D/regions.js?v=title-north-books-1';
import { CONTINUOUS_LAYOUT as L, CONTINUOUS_SCENE as C, REGION_IDS, sourceToAtlas } from '../game25D/continuous/layout.js?v=continuous-world-1';
import { createContinuousTerrain } from '../game25D/continuous/terrain.js?v=title-north-books-1';
import { createAntigravityTerrain } from './terrain-patch.js?v=ocean-nav-sutra-20270102-1';
import { resolveAcceleratedUrl, prewarmPreparedWebpCache } from './webp-accel.js?v=map-batch2-20261227-1';
import { OCEAN_CONTEXT_RECORDS } from './ocean-context-data.js?v=ocean-context-20261213-1';
import { applyOceanContextMasks, buildOceanContextMaskCanvas } from './ocean-context.js?v=ocean-nav-sutra-20270102-1';
import { createContinuousNavigation } from '../game25D/continuous/navigation.js?v=ocean-nav-sutra-20270102-1';
import { createStorybookTraveller } from './traveller.js?v=webp-sutra-20261216-1';
import { mountContinuousArtwork } from '../game25D/continuous/artwork.js?v=ocean-nav-sutra-20270102-1';
import { createScrollOverview } from './scroll-overview.js?v=portrait-polish-20261224-1';
import { migrateNorthseaPosition } from '../game25D/northsea/position-migration.js?v=northern-sea-row-2';
import { getArrivalRegionYaw, getSavedRegionYaw } from '../game25D/arrival-facing.js?v=region-continuity-1';
import { NORTHSEA_CHART } from '../game25D/northsea/layout.js?v=northern-sea-row-2';
import { sandseaHeightAtNativeY } from '../game25D/sandsea/geography.js?v=half-mirrors-1';
import { NORTHSEA_BOAT_FOOTPRINT } from '../game25D/northsea/boat-model.js?v=title-north-books-1';
import { createContinuousDisplayLandmarks, withContinuousDisplayAccess, getContinuousBoardingMarkers } from '../game25D/continuous/display-landmarks.js?v=title-north-books-1';
import { getCoveredRegionView } from '../game25D/region-camera.js?v=faith-fjord-1';
import { getRegionExitLabelPlacement } from '../game25D/region-wayfinding.js?v=edge-wayfinding-1';
import { audioFx } from './audio-fx.js?v=boat-island-sandsea-20270102-1';
import { loadPrefs } from './prefs.js?v=game-four-languages-20261212-1';
import { t, getLanguage, onLocaleChange, translateStatic } from './i18n.js?v=portrait-polish-20261224-1';
import { formatBookEstimate } from './book-reading-meta.js?v=anapana-art-20261227-1';

const POSITION_KEY = 'sutrazen.play.continuous-position.v1';
const BOOKS_BY_ID = new Map(CATALOG.map(b => [b.id, b]));
const DISPLAY_LANDMARKS = createContinuousDisplayLandmarks(REGIONAL_LANDMARKS).map(m =>
  m.id === 'faculties_overview' ? { ...m, manualHidden: true, overviewHidden: true } : m,
);

const readJSON = key => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null');
  } catch {
    return null;
  }
};

export function createWorldController({
  onLoadProgress,
  onReady,
  onError,
  onEnterBook,
  onOpenCity,
  onOpenShelf,
  onTriggerEnding,
  isOverlayActive = () => false,
} = {}) {
  const $ = sel => document.querySelector(sel);
  const stage = $('#wisdom-stage');
  const world = $('#wisdom-world');
  const actor = $('#wisdom-actor');
  const actorScaleWrap = $('#ag-actor-scale');
  const ripplesHost = $('#ag-ripples');
  const overview = $('#ag-overview-dialog');
  const overviewArtHost = $('#wisdom-map-image');
  const ctaButton = $('#ag-primary-cta');
  const secondaryCtaButton = $('#ag-secondary-cta');
  const stickWrap = $('#ag-stick-wrap');
  const statusToast = $('#wisdom-status');

  const params = new URLSearchParams(location.search);
  const accessCache = new Map();
  const labels = new Map();
  const decorations = [];
  const keys = new Set();

  let progress = getLiveWorldProgress();
  let interactive = false;
  let ready = false;
  let disposed = false;
  let navigating = false;
  let artwork = null;
  let oceanContexts = null;
  let scrollOverview = null;
  let traveller = null;
  let portals = [];
  let autoWalk = null;
  let autoPlanning = false;
  let autoToken = 0;
  let afterOverviewClose = null;
  let uiBoxes = [];
  let exitLabelBounds = null;
  let lastUIAt = -Infinity;
  let frame = 0;
  let lastTime = 0;
  let totalDistance = 0;
  let moving = false;
  let blocked = false;
  let toastUntil = 0;
  let lastSave = 0;
  let lastTransport = 'walk';
  let ctaAction = null;
  let secondaryCtaAction = null;
  let refreshDockActionPill = () => {};
  let findDockTransferLink = () => null;
  let performDockTransfer = () => false;
  let cullItems = [];
  let lastCullBounds = null;
  let lastViewportW = 0;
  let lastViewportH = 0;
  let stageOceanActive = false;

  const accessIdFor = id => {
    const m = DISPLAY_LANDMARKS.find(item => item.id === id);
    return m?.accessLandmarkId || m?.alias || id;
  };

  const terrain = createAntigravityTerrain(
    withContinuousDisplayAccess(
      createContinuousTerrain({
        isRegionOpen: id => progress.canEnter(accessIdFor(id)),
        isGateOpen: id => progress.isGateOpen(id) || progress.canEnter(accessIdFor(id)),
      }),
    ),
  );
  const projection = createPaintedProjection(C.projection);
  const navigation = createContinuousNavigation(terrain, { costSpacing: 8.0, joinLimit: 10 });
  const position = { ...terrain.entry };
  let selected =
    DISPLAY_LANDMARKS.find(m => m.id === params.get('landmark'))?.id ||
    DISPLAY_LANDMARKS.find(m => m.id === progress.currentLandmarkId)?.id ||
    'truth_wheel_ruin';
  let mapSelected = selected;
  const view = { x: 0, y: 0, width: innerWidth, height: innerHeight, scale: 1 };

  const entity = id => DISPLAY_LANDMARKS.find(m => m.id === id) || portals.find(p => p.id === id);
  const isPortal = id => portals.some(p => p.id === id);
  const entities = () => [...DISPLAY_LANDMARKS, ...portals];
  const finitePoint = p => Number.isFinite(p?.x) && Number.isFinite(p?.z) && Number.isFinite(p?.y ?? p?.height);
  const modalOpen = () => Boolean(document.querySelector('dialog[open]')) || isOverlayActive();
  const canControl = () => ready && interactive && !disposed && !navigating && !document.hidden && !modalOpen();

  function updatePortals() {
    const cityAccess = terrain.serviceAccess('city');
    portals = cityAccess
      ? [
          {
            id: 'city',
            kind: 'service',
            label: '心靈城池',
            point: cityAccess.point,
            available: true,
            copy: '走進小貓的心靈城池，觀察六門與旅途的成長變化。',
          },
        ]
      : [];
  }

  function regionAccess(id) {
    if (!accessCache.has(id)) {
      const portal = portals.find(p => p.id === id);
      accessCache.set(
        id,
        portal
          ? terrain.serviceAccess?.(id) || { interaction: portal.point, unlocked: portal.available !== false }
          : terrain.landmarkAccess(id),
      );
    }
    return accessCache.get(id);
  }

  function physicalPoint(id) {
    const a = regionAccess(id);
    return a?.interaction || a?.approach || a?.point || (Number.isFinite(a?.x) ? a : null) || (isPortal(id) ? entity(id)?.point : null);
  }

  function pointFor(id) {
    const a = regionAccess(id);
    const p = a?.interaction || a?.approach || a?.point || (Number.isFinite(a?.x) ? a : null) || entity(id)?.point || terrain.entry;
    return {
      ...p,
      y: Number.isFinite(p.y) ? p.y : Number.isFinite(p.height) ? p.height : terrain.heightAt(p.x, p.z) ?? terrain.entry.y,
    };
  }

  function logicalAccess(id) {
    const portal = portals.find(p => p.id === id);
    if (portal) {
      return {
        revealed: true,
        canEnter: portal.available !== false && finitePoint(physicalPoint(id)) && regionAccess(id)?.unlocked !== false,
        canReview: false,
        canStart: false,
        status: 'available',
      };
    }
    return progress.accessFor(accessIdFor(id));
  }

  function displayLabel(m) {
    return t(m.label);
  }

  function revealedLabel(m, access) {
    return access.revealed || m.alwaysNamed === true ? displayLabel(m) : t('尚未揭曉');
  }

  function lockedMessage(id) {
    const m = entity(id);
    const access = logicalAccess(id);
    const currentBook = progress.currentBookId ? BOOKS_BY_ID.get(progress.currentBookId) : null;
    if (!m) return t('此處尚未開放。');
    if (!access.revealed && m.bookId === FINAL_BOOK_ID) {
      return t('「尚未揭曉」：完成前十三本繪本後，此處的迷霧才會散去。');
    }
    if (currentBook) {
      return t('「{label}」尚未開放，請先完成目前主線《{title}》。', { label: displayLabel(m), title: t(currentBook.title) });
    }
    return t(progress.lockedReason(accessIdFor(id)) || '此處尚未開放。');
  }

  function distanceTo(id) {
    const p = pointFor(id);
    return Math.hypot(position.x - p.x, position.z - p.z);
  }

  function nearPoint(id) {
    const a = regionAccess(id);
    const m = entity(id);
    if ((m?.kind === 'service' || m?.enterOnLabelNear === true) && typeof a?.containsPosition === 'function') {
      return Boolean(a.containsPosition(position));
    }
    return distanceTo(id) < 2.25 && Math.abs(position.y - pointFor(id).y) < 0.85;
  }

  function isNear(id) {
    const a = regionAccess(id);
    if (isPortal(id)) return Boolean(finitePoint(physicalPoint(id)) && logicalAccess(id).canEnter && nearPoint(id));
    return Boolean(a && a.unlocked === true && logicalAccess(id).canEnter && nearPoint(id));
  }

  function endingReady() {
    const saved = store.get();
    return (
      routeOrder.every(id => saved.completed.includes(id)) &&
      !storyStore.hasSeen(ENDING_FINISHED_ID)
    );
  }

  let activeToast = null;
  const toastText = ({ message, vars }) => t(typeof message === 'function' ? message() : message,
    Object.fromEntries(Object.entries(vars).map(([key, value]) => [key, typeof value === 'string' ? t(value) : value])));
  function toast(message, { tone = 'info', duration = 3200, vars = {} } = {}) {
    if (!statusToast) return;
    activeToast = { message, vars };
    statusToast.textContent = toastText(activeToast);
    statusToast.dataset.tone = tone;
    statusToast.hidden = false;
    toastUntil = performance.now() + duration;
  }

  function spawnRipple(worldPoint, variant = 'walk') {
    if (!ripplesHost || !worldPoint) return;
    const p = projection.project(worldPoint);
    const ring = document.createElement('span');
    ring.className = `ag-ripple ag-ripple--${variant}`;
    ring.style.left = p.x + 'px';
    ring.style.top = p.y + 'px';
    ripplesHost.append(ring);
    setTimeout(() => ring.remove(), 950);
  }

  function applyJoystickVisibility() {
    const prefs = loadPrefs();
    if (stickWrap) {
      stickWrap.hidden = !prefs.joystick;
      stickWrap.dataset.joystickVisible = String(Boolean(prefs.joystick));
    }
    lastUIAt = -Infinity;
    if (ready) updateView();
  }

  window.addEventListener('sutrazen:ag-prefs', applyJoystickVisibility);

  // Setup world host & safe-area probe
  updatePortals();
  const labelSafeArea = document.createElement('i');
  labelSafeArea.dataset.regionLabelBounds = '';
  labelSafeArea.setAttribute('aria-hidden', 'true');
  Object.assign(labelSafeArea.style, {
    position: 'absolute',
    inset:
      'max(10px, env(safe-area-inset-top)) max(10px, env(safe-area-inset-right)) max(10px, env(safe-area-inset-bottom)) max(10px, env(safe-area-inset-left))',
    visibility: 'hidden',
    pointerEvents: 'none',
  });
  stage.append(labelSafeArea);
  world.style.width = C.width + 'px';
  world.style.height = C.height + 'px';
  world.style.setProperty('--scene-width', C.width + 'px');
  world.style.setProperty('--scene-height', C.height + 'px');

  // Virtual joystick (hidden on desktop by default, toggleable in Settings)
  const joystick = createJoystick({
    host: $('#wisdom-stick'),
    enabled: () => canControl() && !stickWrap?.hidden,
    onStart: () => {
      audioFx.unlock();
      cancelAuto();
      stage.focus({ preventScroll: true });
    },
    label: t('拖曳圓盤行走，也可點擊路面或使用方向鍵、W A S D。'),
  });
  joystick.element.setAttribute('aria-roledescription', t('移動搖桿'));
  applyJoystickVisibility();

  function savePosition() {
    if (!ready || navigating) return;
    try {
      const yaw = traveller?.inspect().yaw;
      localStorage.setItem(
        POSITION_KEY,
        JSON.stringify({
          version: 1,
          x: position.x,
          z: position.z,
          selected,
          ...(Number.isFinite(yaw) ? { yaw } : {}),
        }),
      );
    } catch {}
  }

  function stop() {
    keys.clear();
    joystick.stop();
    moving = false;
    cancelAuto();
  }

  function cancelAuto() {
    const active = Boolean(autoWalk || autoPlanning);
    autoWalk = null;
    autoPlanning = false;
    autoToken++;
    if (active && ready && !navigating && !disposed) {
      updatePrimaryCta();
    }
  }

  function movementSpeed() {
    const speed = terrain.moveSpeedAt ? terrain.moveSpeedAt(position) : terrain.speedAt(position);
    return Number.isFinite(speed) && speed > 0 ? speed : C.speed;
  }

  function boatMotionOptions(dx, dz, dt) {
    const fromYaw = traveller?.getYaw?.();
    if (!Number.isFinite(fromYaw) || Math.hypot(dx, dz) < 1e-8) return {};
    const heading = Math.atan2(dx, dz);
    return { fromYaw, boatYaw: traveller.getProposedYaw?.(heading, dt) ?? heading };
  }

  function solveBoatAssistedMotion(from, delta, dt) {
    const primaryOpts = { radius: C.footRadius, ...boatMotionOptions(delta.x, delta.z, dt) };
    const step = terrain.solveMotion(from, delta, primaryOpts);
    const primaryDist = Math.hypot(step.x - from.x, step.z - from.z);
    const targetHeading = Math.atan2(delta.x, delta.z);
    if (primaryDist > 1e-6 || !terrain.isSailing(from)) {
      return {
        step,
        heading: Number.isFinite(step.heldBoatYaw) ? step.heldBoatYaw : targetHeading,
      };
    }

    const len = Math.hypot(delta.x, delta.z);
    if (len < 1e-8) return { step, heading: targetHeading };
    const curYaw = traveller?.getYaw?.();

    // 1. Try gliding/reversing along the requested vector while keeping the current valid hull yaw.
    if (Number.isFinite(curYaw)) {
      const held = terrain.solveMotion(from, delta, {
        radius: C.footRadius,
        fromYaw: curYaw,
        boatYaw: curYaw,
      });
      if (Math.hypot(held.x - from.x, held.z - from.z) > 1e-6) {
        return { step: held, heading: curYaw };
      }
    }

    // 2. Coastline-sliding sweep: deflect heading slightly left/right to glide clear of piers/corners.
    const ux = delta.x / len;
    const uz = delta.z / len;
    const anglesDeg = [20, -20, 40, -40, 60, -60, 80, -80];
    for (const deg of anglesDeg) {
      const rad = (deg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const rx = delta.x * cos - delta.z * sin;
      const rz = delta.x * sin + delta.z * cos;
      const dot = (rx * ux + rz * uz) / len;
      if (dot < 0.12) continue;

      const altHeading = Math.atan2(rx, rz);
      const alt = terrain.solveMotion(from, { x: rx, z: rz }, {
        radius: C.footRadius,
        ...boatMotionOptions(rx, rz, dt),
      });
      if (Math.hypot(alt.x - from.x, alt.z - from.z) > 1e-6) {
        return { step: alt, heading: Number.isFinite(alt.heldBoatYaw) ? alt.heldBoatYaw : altHeading };
      }

      if (Number.isFinite(curYaw)) {
        const altHeld = terrain.solveMotion(from, { x: rx, z: rz }, {
          radius: C.footRadius,
          fromYaw: curYaw,
          boatYaw: curYaw,
        });
        if (Math.hypot(altHeld.x - from.x, altHeld.z - from.z) > 1e-6) {
          return { step: altHeld, heading: curYaw };
        }
      }
    }

    // 3. Micro-unstuck if hull somehow wedged in an invalidStart yaw pocket.
    if (step.invalidStart) {
      const open = terrain.nearestWalkable(from, { radius: C.footRadius, maxRadius: 2.0 });
      if (open && terrain.isSailing(open)) {
        const ox = open.x - from.x;
        const oz = open.z - from.z;
        const od = Math.hypot(ox, oz);
        if (od > 1e-6) {
          const pull = Math.min(len, od);
          const nx = from.x + (ox / od) * pull;
          const nz = from.z + (oz / od) * pull;
          const recovered = terrain.sample(nx, nz, { radius: C.footRadius });
          if (recovered.walkable && recovered.transport === 'boat') {
            return {
              step: { ...recovered, blocked: false, slid: true },
              heading: Number.isFinite(recovered.hullYaw) ? recovered.hullYaw : Math.atan2(ox, oz),
            };
          }
        }
      }
    }

    return { step, heading: Number.isFinite(curYaw) ? curYaw : targetHeading };
  }

  function defaultScale() {
    const w = stage.clientWidth || window.innerWidth || 1024;
    const h = stage.clientHeight || window.innerHeight || 768;
    if (h > w) {
      // Keep narrow portrait phones near 0.95–1.12 so textures stay comfortably
      // within iOS memory budgets; allow taller iPads (>= 650px wide) up to 1.42.
      const maxPortrait = w >= 650 ? 1.42 : 1.12;
      return Math.max(0.95, Math.min(maxPortrait, (h + 40) / 1001.25));
    }
    return w < 650 ? 1.32 : Math.max(0.92, Math.min(1.28, (h / C.height) * 1.25));
  }

  function parseAtlasDim(raw, total) {
    if (typeof raw !== 'string' || !raw) return NaN;
    const val = parseFloat(raw);
    if (!Number.isFinite(val)) return NaN;
    return raw.trim().endsWith('%') ? (val / 100) * total : val;
  }

  function buildWorldCullIndex() {
    cullItems = [];
    lastCullBounds = null;
    if (!world) return;
    const seen = new Set();
    const candidates = world.querySelectorAll(
      '.continuous-art > .continuous-piece, .continuous-art > img, .continuous-northern-scenery > *, .continuous-northsea-peaks > *, #wisdom-world > .continuous-piece, #wisdom-world > img.ag-fg-occluder',
    );
    for (const el of candidates) {
      if (seen.has(el) || el.dataset.canvasDrawn === '1') continue;
      seen.add(el);
      const left = parseAtlasDim(el.style.left, C.width);
      const top = parseAtlasDim(el.style.top, C.height);
      const width = parseAtlasDim(el.style.width, C.width);
      let height = parseAtlasDim(el.style.height, C.height);
      if (!Number.isFinite(height) && Number.isFinite(width) && width > 0) {
        if (el.naturalWidth > 0 && el.naturalHeight > 0) {
          height = width * (el.naturalHeight / el.naturalWidth);
        } else if (el.offsetHeight > 0) {
          height = el.offsetHeight;
        } else {
          height = width;
        }
      }
      if (![left, top, width, height].every(Number.isFinite) || width <= 0 || height <= 0) continue;
      cullItems.push({
        el,
        left,
        top,
        right: left + width,
        bottom: top + height,
        hidden: false,
      });
    }
  }

  function cullWorldElements(v, { force = false } = {}) {
    if (!cullItems.length || !v || !(v.scale > 0)) return;
    const margin = v.height > v.width && v.width < 650 ? 600 : 420;
    const left = -v.x / v.scale - margin;
    const top = -v.y / v.scale - margin;
    const right = (v.width - v.x) / v.scale + margin;
    const bottom = (v.height - v.y) / v.scale + margin;
    if (
      !force &&
      lastCullBounds &&
      Math.abs(lastCullBounds.scale - v.scale) < 1e-4 &&
      Math.abs(lastCullBounds.left - left) < 48 &&
      Math.abs(lastCullBounds.top - top) < 48 &&
      Math.abs(lastCullBounds.right - right) < 48 &&
      Math.abs(lastCullBounds.bottom - bottom) < 48
    ) {
      return;
    }
    lastCullBounds = { left, top, right, bottom, scale: v.scale };
    for (const item of cullItems) {
      const shouldHide = !(item.left < right && item.right > left && item.top < bottom && item.bottom > top);
      if (shouldHide !== item.hidden) {
        item.hidden = shouldHide;
        item.el.style.visibility = shouldHide ? 'hidden' : '';
      }
    }
  }

  function actorFootprint() {
    return terrain.isSailing(position)
      ? NORTHSEA_BOAT_FOOTPRINT
      : { halfWidth: 1.45, above: 3.3, below: 0.25 };
  }

  function actorScreenRect() {
    const p = projection.project(position);
    const x = view.x + p.x * view.scale;
    const y = view.y + p.y * view.scale;
    const s = C.projection.pixelsPerWorldUnit * view.scale;
    const f = actorFootprint();
    return {
      left: x - f.halfWidth * s,
      right: x + f.halfWidth * s,
      top: y - f.above * s,
      bottom: y + f.below * s,
    };
  }

  function labelPoint(id) {
    const a = regionAccess(id);
    const m = entity(id);
    const display = m?.displayPixel || a?.displayPixel;
    const custom = m?.kind === 'service' && finitePoint(a?.labelPoint);
    const p = display || projection.project(custom ? a.labelPoint : pointFor(id));
    return { ...p, y: p.y - 16 };
  }

  function updateView() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (width <= 0 || height <= 0) return;
    const isPortrait = height > width;
    if (width !== lastViewportW || height !== lastViewportH) {
      lastViewportW = width;
      lastViewportH = height;
      if (isPortrait) {
        view.scale = defaultScale();
      }
    }
    view.width = width;
    view.height = height;
    const box = stage.getBoundingClientRect();
    const obstacles = [...document.querySelectorAll('#ag-stick-wrap:not([hidden]),.ag-top-left,.ag-top-right,#ag-primary-cta,#ag-secondary-cta:not([hidden]),#ag-dock-action:not([hidden])')]
      .filter(el => el.getClientRects().length)
      .map(el => {
        const r = el.getBoundingClientRect();
        return { left: r.left - box.left, right: r.right - box.left, top: r.top - box.top, bottom: r.bottom - box.top };
      });
    const foot = projection.project(position);
    const next = getCoveredRegionView({
      width: view.width,
      height: view.height,
      sceneWidth: C.width,
      sceneHeight: C.height,
      scale: view.scale,
      foot,
      pixelsPerWorldUnit: C.projection.pixelsPerWorldUnit,
      obstacles,
      footprint: actorFootprint(),
    });
    Object.assign(view, { x: next.x, y: next.y, scale: next.scale });
    world.style.setProperty('--label-scale', String(1 / view.scale));
    world.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.scale})`;
    artwork?.syncViewport?.(view);
    if (stageOceanActive) {
      stage.style.backgroundPosition = `${view.x.toFixed(2)}px ${view.y.toFixed(2)}px`;
      stage.style.backgroundSize = `${(1567.5 * view.scale).toFixed(2)}px auto`;
    }
    cullWorldElements(view);
    traveller?.setDisplayScale(view.scale);
    placeLabels();
  }

  function updateActorContrastMode() {
    const sailing = terrain.isSailing(position);
    const charioting = !sailing && Boolean(terrain.isChariot?.(position));
    const mode = sailing ? 'boat' : charioting ? 'chariot' : 'walk';
    if (mode !== lastTransport) {
      lastTransport = mode;
      actor.dataset.agTransport = mode;
      if (actorScaleWrap) {
        actorScaleWrap.style.setProperty('--ag-actor-scale', sailing ? '1.12' : charioting ? '1.18' : '1.36');
      }
    }
  }

  // The shared artwork keeps its original language and data. Translate only
  // this game's rendered labels, then measure the translated boarding hint.
  function localizeArtworkLabels() {
    for (const label of document.querySelectorAll('.continuous-region-name')) {
      label.dataset.agSourceLabel ||= label.textContent;
      label.textContent = t(label.dataset.agSourceLabel);
    }
    const markers = new Map(getContinuousBoardingMarkers(terrain, { position }).map(marker => [marker.id, marker]));
    const overviewMarkers = new Map(getContinuousBoardingMarkers(terrain, { overview: true }).map(marker => [marker.id, marker]));
    for (const hint of document.querySelectorAll('.continuous-boarding-hint')) {
      const overviewHint = hint.classList.contains('overview-hint');
      const marker = (overviewHint ? overviewMarkers : markers).get(hint.dataset.boardingId);
      if (!marker) continue;
      hint.querySelector('span').textContent = t(marker.label);
      hint.setAttribute('aria-label', t('{place}，{label}', { place: t(marker.place), label: t(marker.label) }));
      if (overviewHint) continue;
      const pixel = terrain.project(marker.point);
      const anchor = { x: view.x + pixel.x * view.scale, y: view.y + pixel.y * view.scale - 12 };
      hint.hidden = !marker.visible || anchor.x < 0 || anchor.x > view.width || anchor.y < 0 || anchor.y > view.height;
      if (hint.hidden) continue;
      const placement = getRegionExitLabelPlacement({ anchor, width: hint.offsetWidth, height: hint.offsetHeight,
        bounds: exitLabelBounds ?? { left: 8, top: 8, right: view.width - 8, bottom: view.height - 8 },
        obstacles: uiBoxes, avoid: actorScreenRect() });
      hint.hidden = !placement || placement.actorOverlap > 0;
      hint.dataset.boardingPlacement = hint.hidden ? 'limited' : 'visible';
      if (placement) {
        hint.style.left = ((placement.left + placement.width / 2 - view.x) / view.scale) + 'px';
        hint.style.top = ((placement.bottom - view.y) / view.scale) + 'px';
      }
    }
    const tag = $('.wisdom-task>p:first-child');
    if (tag?.textContent.startsWith('繪本山海・')) tag.textContent = t('繪本山海・{regionTitle}', { regionTitle: t(tag.textContent.slice('繪本山海・'.length)) });
  }

  function placeActor() {
    updateActorContrastMode();
    const p = traveller.getProjectedFoot();
    actor.style.transform = `translate(${p.x}px,${p.y}px)`;
    const actorDepth = position.z * projection.cos + position.y * projection.sin;
    for (const d of decorations) {
      d.element.style.zIndex = actorDepth < d.depth ? '4' : '1';
    }
    artwork?.update?.({
      terrain,
      progress,
      landmarks: DISPLAY_LANDMARKS,
      portals,
      position: { ...position },
      view: { ...view },
      actorRect: actorScreenRect(),
      labelBounds: exitLabelBounds,
      labelObstacles: uiBoxes,
      modal: modalOpen(),
      now: performance.now(),
    });
    localizeArtworkLabels();
  }

  function placeLabels() {
    if (!labels.size || stage.clientWidth <= 0 || stage.clientHeight <= 0) return;
    const now = performance.now();
    if (now - lastUIAt > 250) {
      const origin = stage.getBoundingClientRect();
      const local = r => ({
        left: r.left - origin.left,
        right: r.right - origin.left,
        top: r.top - origin.top,
        bottom: r.bottom - origin.top,
      });
      uiBoxes = [...document.querySelectorAll('.ag-top-left,.ag-top-right,#ag-primary-cta,#ag-secondary-cta:not([hidden]),#ag-dock-action:not([hidden]),#ag-stick-wrap:not([hidden])')]
        .filter(n => n.getClientRects().length)
        .map(n => local(n.getBoundingClientRect()));
      const safe = labelSafeArea.getBoundingClientRect();
      exitLabelBounds = safe.width > 0 && safe.height > 0 ? local(safe) : null;
      lastUIAt = now;
    }

    for (const m of entities()) {
      const label = labels.get(m.id);
      if (!label) continue;
      const p = labelPoint(m.id);
      const x = view.x + p.x * view.scale;
      const y = view.y + p.y * view.scale;
      const width = Math.max(54, label.textContent.length * 13 + 36);
      const r = { left: x - width / 2, right: x + width / 2, top: y - 48, bottom: y };
      label.style.left = p.x + 'px';
      label.style.top = p.y + 'px';

      const alwaysLabel = m.alwaysLabel === true || (m.kind === 'service' && regionAccess(m.id)?.alwaysLabel === true);
      if (alwaysLabel && (x < 0 || x > view.width || y < 0 || y > view.height)) {
        label.hidden = true;
        continue;
      }
      if (alwaysLabel && exitLabelBounds) {
        label.hidden = false;
        const measured = label.getBoundingClientRect();
        const placement = getRegionExitLabelPlacement({
          anchor: { x, y },
          width: measured.width,
          height: measured.height,
          bounds: exitLabelBounds,
          obstacles: uiBoxes,
          avoid: actorScreenRect(),
        });
        label.hidden = !placement;
        if (placement) {
          label.style.left = (placement.left + placement.width / 2 - view.x) / view.scale + 'px';
          label.style.top = (placement.bottom - view.y) / view.scale + 'px';
        }
        continue;
      }

      const tooClose = !alwaysLabel && isPortal(m.id) ? distanceTo(m.id) > 6.5 : distanceTo(m.id) < 2.2;
      label.hidden =
        tooClose ||
        r.left < 8 ||
        r.right > view.width - 8 ||
        r.top < 8 ||
        r.bottom > view.height - 8 ||
        uiBoxes.some(a => r.left < a.right + 6 && r.right > a.left - 6 && r.top < a.bottom + 6 && r.bottom > a.top - 6);
    }
  }

  function updateDecorations() {
    for (const m of entities()) {
      const b = labels.get(m.id);
      if (!b) continue;
      const p = labelPoint(m.id);
      const a = logicalAccess(m.id);
      const isCurrent = accessIdFor(m.id) === progress.currentLandmarkId;
      const isCompleted = Boolean(m.bookId && a.canReview);
      const isLocked = !a.canEnter;
      b.style.left = p.x + 'px';
      b.style.top = p.y + 'px';
      b.className =
        'wisdom-label ag-label' +
        (m.kind === 'service' ? ' ag-label--service' : '') +
        (isLocked ? ' ag-label--locked' : ' ag-label--unlocked') +
        (isCurrent ? ' ag-label--current' : '') +
        (isCompleted ? ' ag-label--done' : '');

      const prefix =
        m.kind === 'service'
          ? '🏰 '
          : isCurrent
            ? '✦ '
            : isCompleted
              ? '✓ '
              : isLocked
                ? '🔒 '
                : '';
      b.textContent = prefix + revealedLabel(m, a);
      b.dataset.accessState = isLocked ? 'locked' : isCurrent ? 'current' : isCompleted ? 'done' : 'open';
    }
    for (const d of decorations) {
      d.element.hidden = typeof d.visible === 'function' ? !d.visible(progress) : false;
    }
    placeLabels();
  }

  function updatePrimaryCta() {
    let nearest = null;
    for (const m of entities()) {
      if (!m.manualHidden && (isPortal(m.id) ? nearPoint(m.id) : isNear(m.id))) {
        if (!nearest || distanceTo(m.id) < distanceTo(nearest)) nearest = m.id;
      }
    }
    if (nearest && !autoWalk && !autoPlanning) selected = nearest;

    const questLandmark =
      DISPLAY_LANDMARKS.find(m => m.id === progress.currentLandmarkId) ||
      DISPLAY_LANDMARKS.find(m => accessIdFor(m.id) === progress.currentLandmarkId);
    const currentBook = progress.currentBookId ? BOOKS_BY_ID.get(progress.currentBookId) : null;
    const saved = store.get();

    const REGION_TITLES = {
      wisdom: '智慧王都',
      bamboo: '禪定竹林',
      effort: '精進平原',
      sandsea: '正念沙海',
      fjord: '淨信峽灣',
      peninsula: '八正道半島',
      northsea: '北境之海',
    };
    const currentRegion = terrain.locate?.(position)?.regionId || 'wisdom';
    const regionTitle = t(REGION_TITLES[currentRegion] || '智慧王都');
    const regionNameEl = $('#ag-region-name');
    if (regionNameEl) regionNameEl.textContent = regionTitle;
    const regionTag = $('.ag-quest-drawer .ag-region-tag');
    if (regionTag) regionTag.textContent = t('繪本世界・{regionTitle}', { regionTitle });

    const qTitle = $('#quest-title');
    const qCopy = $('#quest-copy');
    const qProgress = $('#ag-hud-progress');
    if (qProgress) qProgress.textContent = `${saved.completed.length} / 14`;
    if (qTitle) {
      qTitle.textContent = questLandmark
        ? t('主線：{label}', { label: displayLabel(questLandmark) })
        : endingReady()
          ? t('終章已開啟')
          : t('繪本世界・自由探索');
    }
    if (qCopy) {
      qCopy.textContent = currentBook
        ? t('第 {count} 本《{title}》・點擊路面即可尋路', { count: routeOrder.indexOf(currentBook.id) + 1, title: t(currentBook.title) })
        : endingReady()
          ? t('十四本繪本皆已圓滿，可觀看最終結局。')
          : t('十四本繪本已圓滿，隨時可自由漫步或複習。');
    }

    if (!ctaButton) return;
    const iconEl = ctaButton.querySelector('.ag-cta__icon');
    const textEl = ctaButton.querySelector('.ag-cta__text');
    const subEl = ctaButton.querySelector('.ag-cta__sub');
    const secIconEl = secondaryCtaButton?.querySelector('.ag-cta-secondary__icon');
    const secTextEl = secondaryCtaButton?.querySelector('.ag-cta-secondary__text');

    const clearSecondaryCta = () => {
      secondaryCtaAction = null;
      if (secondaryCtaButton) {
        secondaryCtaButton.hidden = true;
        secondaryCtaButton.disabled = true;
      }
    };

    const setSecondaryCta = ({ icon, text, action = null, disabled = false }) => {
      if (!secondaryCtaButton) return;
      secondaryCtaAction = action;
      secondaryCtaButton.hidden = false;
      secondaryCtaButton.disabled = disabled || !ready || navigating || disposed;
      if (secIconEl) secIconEl.textContent = icon;
      if (secTextEl) secTextEl.textContent = t(text);
      secondaryCtaButton.setAttribute('aria-label', t(text));
    };

    const setCta = ({ icon, text, sub = '', mode = 'gold', action = null, disabled = false }) => {
      ctaAction = action;
      ctaButton.dataset.ctaMode = mode;
      ctaButton.disabled = disabled || !ready || navigating || disposed;
      if (iconEl) iconEl.textContent = icon;
      if (textEl) textEl.textContent = t(text);
      if (subEl) {
        subEl.textContent = t(sub);
        subEl.hidden = !sub;
      }
      ctaButton.setAttribute('aria-label', sub ? t('{text}（{sub}）', { text: t(text), sub: t(sub) }) : t(text));
    };

    clearSecondaryCta();

    if (autoPlanning) {
      setCta({
        icon: '⋯',
        text: '正在尋找路徑',
        sub: '點一下停止',
        mode: 'stop',
        action: () => {
          stop();
          toast('已停止自動移動。');
        },
      });
      return;
    }

    if (autoWalk) {
      const targetName = autoWalk.targetLabel || '目的地';
      setCta({
        icon: '■',
        text: '停止移動',
        sub: t('前往{targetName}', { targetName: t(targetName) }),
        mode: 'stop',
        action: () => {
          stop();
          toast('已停止移動，可自由探索。');
        },
      });
      return;
    }

    const onwardCta = endingReady()
      ? {
          icon: '✦',
          text: '觀看結局',
          sub: '十四本繪本皆已完成',
          mode: 'enter',
          action: () => {
            audioFx.playLandmarkUnlocked();
            onTriggerEnding?.();
          },
        }
      : questLandmark
        ? {
            icon: '🧭',
            text: '前往下一站',
            sub: questLandmark.label,
            mode: 'enter',
            action: () => {
              audioFx.playLandmarkUnlocked();
              walkToLandmark(questLandmark.id);
            },
          }
        : null;

    if (nearest) {
      const m = entity(nearest);
      const access = logicalAccess(nearest);
      if (m.kind === 'service' && access.canEnter) {
        const enterCityAction = () => {
          audioFx.playLandmarkUnlocked();
          savePosition();
          onOpenCity?.();
        };
        if (onwardCta) {
          setSecondaryCta({
            icon: '🏰',
            text: '走進心靈城池',
            action: enterCityAction,
          });
          setCta(onwardCta);
        } else {
          setCta({
            icon: '🏰',
            text: '走進心靈城池',
            sub: '觀察身心城池的變化',
            mode: 'enter',
            action: enterCityAction,
          });
        }
        return;
      }
      if (m.bookId && access.canEnter) {
        const book = BOOKS_BY_ID.get(m.bookId);
        const bookAccess = getGameBookAccess(m.bookId, saved.completed, saved.positions);
        const verb = bookAccess.canReview ? '複習' : bookAccess.hasBookmark ? '繼續' : '開始';
        const bookLabel = t('{verb}《{title}》', { verb: t(verb), title: t(book?.title || m.label) });
        const enterBookAction = () => {
          audioFx.playLandmarkUnlocked();
          savePosition();
          onEnterBook?.(m.bookId);
        };
        if (bookAccess.canReview && onwardCta) {
          setSecondaryCta({
            icon: '📖',
            text: bookLabel,
            action: enterBookAction,
          });
          setCta(onwardCta);
        } else {
          setCta({
            icon: bookAccess.canReview ? '📖' : '✦',
            text: bookLabel,
            sub: m.label,
            mode: 'enter',
            action: enterBookAction,
          });
        }
        return;
      }
    }

    if (endingReady()) {
      setCta({
        icon: '✦',
        text: '觀看結局',
        sub: '十四本繪本皆已完成',
        mode: 'enter',
        action: () => {
          audioFx.playLandmarkUnlocked();
          onTriggerEnding?.();
        },
      });
      return;
    }

    if (questLandmark) {
      setCta({
        icon: '🧭',
        text: `前往下一站`,
        sub: questLandmark.label,
        mode: 'guide',
        action: () => {
          audioFx.playLandmarkUnlocked();
          walkToLandmark(questLandmark.id);
        },
      });
      return;
    }

    setCta({
      icon: '📚',
      text: '前往繪本書架',
      sub: '複習十四本繪本',
      mode: 'guide',
      action: () => {
        audioFx.playSoftUi();
        savePosition();
        onOpenShelf?.();
      },
    });
  }

  ctaButton?.addEventListener('click', () => {
    // Overshoot guard: ignore taps landing on the map CTA right after dialogue closes (same thumb spot as 接著看).
    if (performance.now() - (window.__agDialogueClosedAt || 0) < 700) return;
    if (!canControl()) return;
    audioFx.unlock();
    ctaAction?.();
  });

  secondaryCtaButton?.addEventListener('click', () => {
    if (performance.now() - (window.__agDialogueClosedAt || 0) < 700) return;
    if (!canControl()) return;
    audioFx.unlock();
    secondaryCtaAction?.();
  });

  function interpolateWaypoints(from, to, spacing = 0.65) {
    const dist = Math.hypot(to.x - from.x, to.z - from.z);
    if (dist < 1e-4) return [];
    const steps = Math.max(1, Math.ceil(dist / spacing));
    const list = [];
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const x = from.x + (to.x - from.x) * t;
      const z = from.z + (to.z - from.z) * t;
      const y = terrain.heightAt(x, z) ?? from.y ?? 0;
      list.push({ x, y, z });
    }
    return list;
  }

  function planPathWithRecovery(startPos, rawTarget) {
    if (!startPos || !rawTarget) return null;
    let target = rawTarget;
    if (!terrain.isWalkable(target.x, target.z, C.footRadius)) {
      const snappedTarget = terrain.nearestWalkable(target, { radius: C.footRadius, maxRadius: 4.5 });
      if (!snappedTarget) return null;
      target = {
        x: snappedTarget.x,
        z: snappedTarget.z,
        y: snappedTarget.height ?? terrain.heightAt(snappedTarget.x, snappedTarget.z) ?? 0,
      };
    }

    const sailing = terrain.isSailing(startPos);
    const targetIsSailing = terrain.isSailing(target);
    const straightDist = Math.hypot(target.x - startPos.x, target.z - startPos.z);

    // Fast path (<1ms): clear straight line within local screen distance in the same transport mode
    if (sailing === targetIsSailing && straightDist > 0.05 && straightDist <= 28) {
      const boatYaw = Math.atan2(target.x - startPos.x, target.z - startPos.z);
      const probe = terrain.solveMotion(
        startPos,
        { x: target.x - startPos.x, z: target.z - startPos.z },
        { radius: C.footRadius, boatYaw },
      );
      if (!probe.invalidStart && !probe.blocked && probe.walkable !== false && Math.hypot(probe.x - target.x, probe.z - target.z) <= 0.25) {
        return {
          waypoints: interpolateWaypoints(startPos, target, 0.65),
          distance: straightDist,
        };
      }
    }

    const direct = navigation.plan(startPos, target);
    if (direct?.waypoints?.length) return direct;

    // Fast local 2-segment detour around small obstacles (trees/rocks/corners) before broader recovery
    if (sailing === targetIsSailing && straightDist > 0.3 && straightDist <= 22) {
      const mx = (startPos.x + target.x) * 0.5;
      const mz = (startPos.z + target.z) * 0.5;
      const nx = -(target.z - startPos.z) / straightDist;
      const nz = (target.x - startPos.x) / straightDist;
      for (const offset of [1.8, -1.8, 3.4, -3.4, 5.2, -5.2]) {
        const mid = { x: mx + nx * offset, z: mz + nz * offset };
        const ms = terrain.sample(mid.x, mid.z, { radius: C.footRadius });
        if (!ms.walkable || (ms.transport === 'boat') !== sailing) continue;
        mid.y = ms.height ?? terrain.heightAt(mid.x, mid.z) ?? 0;
        const p1 = terrain.solveMotion(startPos, { x: mid.x - startPos.x, z: mid.z - startPos.z }, { radius: C.footRadius });
        if (p1.invalidStart || p1.blocked || Math.hypot(p1.x - mid.x, p1.z - mid.z) > 0.28) continue;
        const p2 = terrain.solveMotion(mid, { x: target.x - mid.x, z: target.z - mid.z }, { radius: C.footRadius });
        if (p2.invalidStart || p2.blocked || Math.hypot(p2.x - target.x, p2.z - target.z) > 0.28) continue;
        return {
          waypoints: [...interpolateWaypoints(startPos, mid, 0.65), ...interpolateWaypoints(mid, target, 0.65)],
          distance: Math.hypot(mid.x - startPos.x, mid.z - startPos.z) + Math.hypot(target.x - mid.x, target.z - mid.z),
        };
      }
    }

    // Dedicated recovery budget independent of direct-plan latency so a pinched start position never skips dock/open-water recovery.
    const recoveryStart = performance.now();
    const RECOVERY_BUDGET_MS = 2200;
    const targetIsLand = !targetIsSailing;

    const makeTransitionWp = link => ({
      x: link.to.x,
      y: terrain.heightAt(link.to.x, link.to.z) ?? link.to.y ?? 0,
      z: link.to.z,
      transportTransition: {
        ...link,
        from: { ...link.from, mode: link.modeFrom },
        to: { ...link.to, mode: link.modeTo, yaw: link.yaw },
        directionalIntent: true,
      },
    });

    const verifiedWaterLead = (fromPt, toPt) => {
      const dist = Math.hypot(toPt.x - fromPt.x, toPt.z - fromPt.z);
      if (dist <= 0.35) return [];
      const yaw = Math.atan2(toPt.x - fromPt.x, toPt.z - fromPt.z);
      const probe = terrain.solveMotion(fromPt, { x: toPt.x - fromPt.x, z: toPt.z - fromPt.z }, { radius: C.footRadius, boatYaw: yaw });
      if (!probe.invalidStart && !probe.blocked && probe.walkable !== false && Math.hypot(probe.x - toPt.x, probe.z - toPt.z) <= 0.35) {
        return interpolateWaypoints(fromPt, toPt, 0.7);
      }
      const subLead = navigation.plan(fromPt, toPt);
      return subLead?.waypoints?.length ? subLead.waypoints : null;
    };

    const planCrossSeaViaDock = (fromPos = startPos, leadWaypoints = []) => {
      if (!Array.isArray(terrain.transportLinks)) return null;
      const fromSailing = terrain.isSailing(fromPos);
      const startRegion = terrain.locate?.(fromPos)?.regionId || null;
      const targetRegion = terrain.locate?.(target)?.regionId || null;
      const startNorth = startRegion === 'northsea';
      const targetNorth = targetRegion === 'northsea';
      if (startNorth === targetNorth && fromSailing === targetIsSailing) return null;

      // Case A: Mainland/Peninsula land -> North Sea (island, peak, or open sea)
      if (!fromSailing && !startNorth && (targetNorth || targetIsSailing)) {
        const dockSeen = new Set();
        const outLinks = terrain.transportLinks
          .filter(link => link.regionId === 'fjord' && link.modeFrom === 'walk' && link.modeTo === 'boat' && terrain.validTransportLink?.(link))
          .sort((a, b) => Math.hypot(a.from.x - fromPos.x, a.from.z - fromPos.z) - Math.hypot(b.from.x - fromPos.x, b.from.z - fromPos.z))
          .filter(link => {
            if (dockSeen.has(link.dockId)) return false;
            dockSeen.add(link.dockId);
            return true;
          });
        for (const link of outLinks) {
          const landLeg = Math.hypot(fromPos.x - link.from.x, fromPos.z - link.from.z) <= 0.35
            ? { waypoints: [], distance: 0 }
            : navigation.plan(fromPos, link.from);
          if (!landLeg) continue;
          const seaLeg = navigation.plan(link.to, target);
          if (!seaLeg?.waypoints?.length) continue;
          return {
            ...seaLeg,
            waypoints: [...leadWaypoints, ...landLeg.waypoints, makeTransitionWp(link), ...seaLeg.waypoints],
            distance: (landLeg.distance || 0) + (seaLeg.distance || 0),
          };
        }
      }

      // Case B: North Sea (island or sea) -> Mainland/Peninsula land
      if ((startNorth || fromSailing) && targetIsLand && !targetNorth) {
        const dockSeen = new Set();
        const inLinks = terrain.transportLinks
          .filter(link => link.regionId === 'fjord' && link.modeFrom === 'boat' && link.modeTo === 'walk' && terrain.validTransportLink?.(link))
          .sort((a, b) => Math.hypot(a.to.x - target.x, a.to.z - target.z) - Math.hypot(b.to.x - target.x, b.to.z - target.z))
          .filter(link => {
            if (dockSeen.has(link.dockId)) return false;
            dockSeen.add(link.dockId);
            return true;
          });
        for (const link of inLinks) {
          const seaLeg = Math.hypot(fromPos.x - link.from.x, fromPos.z - link.from.z) <= 0.35
            ? { waypoints: [], distance: 0 }
            : navigation.plan(fromPos, link.from);
          if (!seaLeg) continue;
          const landLeg = Math.hypot(link.to.x - target.x, link.to.z - target.z) <= 0.35
            ? { waypoints: [], distance: 0 }
            : navigation.plan(link.to, target);
          if (!landLeg) continue;
          return {
            ...landLeg,
            waypoints: [...leadWaypoints, ...seaLeg.waypoints, makeTransitionWp(link), ...landLeg.waypoints],
            distance: (seaLeg.distance || 0) + (landLeg.distance || 0),
          };
        }
      }
      return null;
    };

    if (sailing) {
      // 1. If already right beside a dock and heading to land, disembark via that dock's valid landing link first (fast pure-land plan).
      if (targetIsLand && Array.isArray(terrain.transportLinks)) {
        const landingLinks = terrain.transportLinks
          .filter(link => link.modeFrom === 'boat' && link.modeTo === 'walk' && terrain.validTransportLink?.(link))
          .map(link => ({ link, dist: Math.hypot(link.from.x - startPos.x, link.from.z - startPos.z) }))
          .filter(item => item.dist <= 28)
          .sort((a, b) => a.dist - b.dist);

        for (let idx = 0; idx < Math.min(2, landingLinks.length); idx++) {
          if (idx > 0 && performance.now() - recoveryStart >= RECOVERY_BUDGET_MS) break;
          const { link, dist } = landingLinks[idx];
          const lead = verifiedWaterLead(startPos, link.from);
          if (lead === null) continue;
          const landPlan = navigation.plan(link.to, target);
          if (landPlan?.waypoints?.length) {
            return {
              ...landPlan,
              waypoints: [...lead, makeTransitionWp(link), ...landPlan.waypoints],
              distance: dist + (landPlan.distance || 0),
            };
          }
        }
      }

      // 2. Pinched-shoreline boat escape: when hull can only orient parallel to shore (e.g. yaw=±90°
      //    along Sand Sea / Effort / Bamboo / Wisdom north coast), first slide along the clear hull axis
      //    or step perpendicularly into open water (where all headings fit), then plan from there.
      const startBoatSample = terrain.sample(startPos.x, startPos.z, { radius: C.footRadius });
      const curYaw = Number.isFinite(startBoatSample?.hullYaw) ? startBoatSample.hullYaw : 0;
      const openWaterEscape = [];
      const addEscape = (pt, lead, dist) => {
        if (!pt || lead === null) return;
        const full360 = terrain.sample(pt.x, pt.z, { radius: C.footRadius, boatYaw: 0 }).walkable
          && terrain.sample(pt.x, pt.z, { radius: C.footRadius, boatYaw: Math.PI / 2 }).walkable;
        openWaterEscape.push({ pt, lead, dist, full360 });
      };
      // 2a. Parallel slide forward/backward along the current legal hull orientation
      for (const step of [1.5, -1.5, 2.5, -2.5, 5.5, -5.5, 9.0, -9.0]) {
        const tx = startPos.x + Math.sin(curYaw) * step;
        const tz = startPos.z + Math.cos(curYaw) * step;
        const probe = terrain.solveMotion(startPos, { x: tx - startPos.x, z: tz - startPos.z }, { radius: C.footRadius, fromYaw: curYaw, boatYaw: step >= 0 ? curYaw : curYaw + Math.PI });
        const moved = Math.hypot(probe.x - startPos.x, probe.z - startPos.z);
        if (!probe.invalidStart && probe.walkable !== false && moved >= 0.8) {
          addEscape({ x: probe.x, y: 0, z: probe.z }, interpolateWaypoints(startPos, { x: probe.x, y: 0, z: probe.z }, 0.7), moved);
        }
      }
      // 2b. Direct offshore / spiral probes into open water (including north offshore up to 14u)
      for (const [dx, dz] of [
        [0, -3.0], [0, -6.0], [0, -10.0], [0, -14.0],
        [-3.0, -3.0], [3.0, -3.0], [-5.5, -5.5], [5.5, -5.5],
        [-3.0, 0], [3.0, 0], [0, 3.0], [-4.0, 4.0], [4.0, 4.0],
      ]) {
        const tx = startPos.x + dx, tz = startPos.z + dz;
        const s = terrain.sample(tx, tz, { radius: C.footRadius });
        if (!s.walkable || s.transport !== 'boat') continue;
        const dist = Math.hypot(dx, dz);
        const lead = verifiedWaterLead(startPos, { x: tx, y: 0, z: tz });
        if (lead !== null) {
          addEscape({ x: tx, y: 0, z: tz }, lead, dist);
        } else if (dist <= 6.5) {
          // 2-step gentle unpinch if straight turn was pinched against the shoreline
          const slide = openWaterEscape.find(e => e.dist <= 6);
          if (slide) {
            const lead2 = verifiedWaterLead(slide.pt, { x: tx, y: 0, z: tz });
            if (lead2 !== null) addEscape({ x: tx, y: 0, z: tz }, [...slide.lead, ...lead2], slide.dist + Math.hypot(tx - slide.pt.x, tz - slide.pt.z));
          }
        }
      }
      openWaterEscape.sort((a, b) => Number(b.full360) - Number(a.full360) || a.dist - b.dist);
      for (let idx = 0; idx < Math.min(4, openWaterEscape.length); idx++) {
        if (idx > 0 && performance.now() - recoveryStart >= RECOVERY_BUDGET_MS) break;
        const cand = openWaterEscape[idx];
        const sub = navigation.plan(cand.pt, target) || planCrossSeaViaDock(cand.pt, []);
        if (sub?.waypoints?.length) {
          return {
            ...sub,
            waypoints: [...cand.lead, ...sub.waypoints],
            distance: cand.dist + (sub.distance || 0),
          };
        }
      }

      // 3. Try nearby dock safeWater anchors (so harbor pockets always try reaching open dock water).
      const dockCandidates = [];
      for (const dock of terrain.boardingAreas || []) {
        if (!dock?.safeWater) continue;
        const d = Math.hypot(dock.safeWater.x - startPos.x, dock.safeWater.z - startPos.z);
        if (d <= 45) dockCandidates.push({ pt: dock.safeWater, dist: d, dock });
      }
      dockCandidates.sort((a, b) => a.dist - b.dist);
      for (let idx = 0; idx < Math.min(3, dockCandidates.length); idx++) {
        if (idx > 0 && performance.now() - recoveryStart >= RECOVERY_BUDGET_MS) break;
        const cand = dockCandidates[idx];
        const lead = verifiedWaterLead(startPos, cand.pt);
        if (lead === null) continue;
        const sub = navigation.plan(cand.pt, target) || planCrossSeaViaDock(cand.pt, []);
        if (sub?.waypoints?.length) {
          return {
            ...sub,
            waypoints: [...lead, ...sub.waypoints],
            distance: cand.dist + (sub.distance || 0),
          };
        }
      }

      const seaStaged = planCrossSeaViaDock();
      if (seaStaged?.waypoints?.length) return seaStaged;
    } else {
      // On land: try explicit multi-stage cross-sea dock chaining when crossing Mainland/Peninsula <-> North Sea.
      const landStaged = planCrossSeaViaDock();
      if (landStaged?.waypoints?.length) return landStaged;

      // Recover gently if standing right on a tight edge/corner.
      const open = terrain.nearestWalkable(startPos, { radius: C.footRadius, maxRadius: 4.5 });
      if (open && !terrain.isSailing(open)) {
        const sub = navigation.plan(open, target) || planCrossSeaViaDock(open, []);
        if (sub?.waypoints?.length) {
          const lead = interpolateWaypoints(startPos, open, 0.6);
          return {
            ...sub,
            waypoints: [...lead, ...sub.waypoints],
            distance: (open.distance || 0) + (sub.distance || 0),
          };
        }
      }
    }

    return null;
  }

  function beginWalkToPoint(targetPoint, { targetId = null, targetLabel = '指定位置', onArrived = null } = {}) {
    if (!canControl() || !targetPoint) return false;
    recoverIfTrapped();
    stop();
    if (Math.hypot(position.x - targetPoint.x, position.z - targetPoint.z) < 0.35) {
      updatePrimaryCta();
      onArrived?.();
      return true;
    }
    const token = ++autoToken;
    autoPlanning = true;
    updatePrimaryCta();
    requestAnimationFrame(() =>
      setTimeout(() => {
        if (token !== autoToken || !ready || disposed || navigating) return;
        try {
          const plan = planPathWithRecovery(position, targetPoint);
          if (token !== autoToken) return;
          autoPlanning = false;
          if (!plan?.waypoints?.length) {
            updatePrimaryCta();
            if (Math.hypot(position.x - targetPoint.x, position.z - targetPoint.z) < 0.35) {
              onArrived?.();
              return;
            }
            audioFx.playLandmarkLocked();
            toast('這裡暫時找不到相通的路徑，請換一個路面位置試試。', { tone: 'warn' });
            return;
          }
          autoWalk = {
            targetId,
            targetLabel,
            waypoints: plan.waypoints,
            index: 0,
            distance: plan.distance,
            stuck: 0,
            onArrived,
          };
          updatePrimaryCta();
        } catch (err) {
          console.error(err);
          autoPlanning = false;
          updatePrimaryCta();
          toast('暫時無法規劃路徑，請直接使用方向鍵或點擊近處路面。', { tone: 'warn' });
        }
      }, 0),
    );
    return true;
  }

  function walkToLandmark(id) {
    const m = entity(id);
    if (!m) return;
    const access = logicalAccess(id);
    if (!access.canEnter) {
      audioFx.playLandmarkLocked();
      toast(() => lockedMessage(id), { tone: 'locked' });
      return;
    }
    selected = id;
    const target = pointFor(id);
    spawnRipple(target, 'landmark');
    if (isNear(id)) {
      updatePrimaryCta();
      if (m.kind === 'service') {
        savePosition();
        onOpenCity?.();
      } else if (m.bookId) {
        savePosition();
        onEnterBook?.(m.bookId);
      }
      return;
    }
    toast('小貓正沿路前往「{label}」……', { vars: { label: m.label } });
    beginWalkToPoint(target, {
      targetId: id,
      targetLabel: m.label,
      onArrived: () => {
        audioFx.playArrive();
        selected = id;
        updatePrimaryCta();
        savePosition();
        toast('已抵達「{label}」，點擊右下角按鈕即可進入。', { tone: 'arrive', vars: { label: m.label } });
      },
    });
  }

  function handleLandmarkClick(m, buttonEl) {
    if (!canControl()) return;
    audioFx.unlock();
    const access = logicalAccess(m.id);
    if (!access.canEnter) {
      audioFx.playLandmarkLocked();
      buttonEl.classList.remove('is-shaking');
      void buttonEl.offsetWidth;
      buttonEl.classList.add('is-shaking');
      toast(() => lockedMessage(m.id), { tone: 'locked', duration: 3800 });
      return;
    }
    audioFx.playLandmarkUnlocked();
    buttonEl.classList.remove('is-pulsing');
    void buttonEl.offsetWidth;
    buttonEl.classList.add('is-pulsing');
    walkToLandmark(m.id);
  }

  // Click-to-pathfind on road & navigable water
  let pointerDownInfo = null;
  stage.addEventListener('pointerdown', e => {
    if (!canControl()) return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    if (e.target.closest('button,a,.sz-joystick,.ag-top-left,.ag-top-right,#ag-cta-stack,#ag-primary-cta,#ag-secondary-cta,#ag-story-host,dialog')) {
      pointerDownInfo = null;
      return;
    }
    audioFx.unlock();
    stage.focus({ preventScroll: true });
    pointerDownInfo = { id: e.pointerId, x: e.clientX, y: e.clientY, time: performance.now(), pointerType: e.pointerType };
  });

  stage.addEventListener('pointercancel', () => {
    pointerDownInfo = null;
  });

  stage.addEventListener('pointerup', e => {
    if (!pointerDownInfo || e.pointerId !== pointerDownInfo.id) return;
    const dx = e.clientX - pointerDownInfo.x;
    const dy = e.clientY - pointerDownInfo.y;
    const elapsed = performance.now() - pointerDownInfo.time;
    const maxSlop = pointerDownInfo.pointerType === 'touch' ? 26 : 16;
    pointerDownInfo = null;
    if (!canControl() || Math.hypot(dx, dy) > maxSlop || elapsed > 700) return;
    if (e.target.closest('button,a,.sz-joystick,.ag-top-left,.ag-top-right,#ag-cta-stack,#ag-primary-cta,#ag-secondary-cta,#ag-story-host,dialog')) return;

    // 1-Tap boarding/landing when tapping a visible floating dock hint tag.
    let hintEl = e.target.closest('.continuous-boarding-hint:not(.overview-hint)');
    if (!hintEl) {
      for (const candidate of world.querySelectorAll('.continuous-boarding-hint:not(.overview-hint)')) {
        if (candidate.hidden) continue;
        const hr = candidate.getBoundingClientRect();
        if (hr.width > 0 && e.clientX >= hr.left - 8 && e.clientX <= hr.right + 8 && e.clientY >= hr.top - 8 && e.clientY <= hr.bottom + 8) {
          hintEl = candidate;
          break;
        }
      }
    }
    if (hintEl && hintEl.dataset.boardingId) {
      const dockId = hintEl.dataset.boardingId.split(':').slice(2).join(':');
      const link = findDockTransferLink({ dockId, unrestricted: true });
      if (link) {
        audioFx.playWalkClick();
        const distFrom = Math.hypot(position.x - link.from.x, position.z - link.from.z);
        const distTo = Math.hypot(position.x - link.to.x, position.z - link.to.z);
        if (distFrom <= 7.5 || distTo <= 9.0) {
          performDockTransfer(link);
        } else {
          const dockInfo = (terrain.boardingAreas || []).find(d => d.id === link.dockId);
          spawnRipple(link.from, 'walk');
          beginWalkToPoint(link.from, {
            targetLabel: dockInfo?.label || '碼頭',
            onArrived: () => {
              if (!performDockTransfer(link)) {
                updatePrimaryCta();
                refreshDockActionPill();
                savePosition();
              }
            },
          });
        }
        return;
      }
    }

    const rect = stage.getBoundingClientRect();
    const px = (e.clientX - rect.left - view.x) / view.scale;
    const py = (e.clientY - rect.top - view.y) / view.scale;
    // Let terrain.pixelToWorld run its full elevation iteration so elevated terraces/bridges resolve accurately.
    let worldPoint = terrain.pixelToWorld({ x: px, y: py });
    if (!Number.isFinite(worldPoint?.x) || !Number.isFinite(worldPoint?.z)) {
      worldPoint = terrain.pixelToWorld({ x: px, y: py }, position.y ?? 0);
    }

    let destination = null;
    if (terrain.isWalkable(worldPoint.x, worldPoint.z, C.footRadius)) {
      destination = { x: worldPoint.x, z: worldPoint.z, y: terrain.heightAt(worldPoint.x, worldPoint.z) ?? 0 };
    } else {
      const snapped = terrain.nearestWalkable(worldPoint, { radius: C.footRadius, maxRadius: 4.0 });
      if (snapped && Number.isFinite(snapped.x) && Number.isFinite(snapped.z)) {
        destination = { x: snapped.x, z: snapped.z, y: snapped.height ?? terrain.heightAt(snapped.x, snapped.z) ?? 0 };
      }
    }

    if (!destination) {
      spawnRipple(worldPoint, 'blocked');
      audioFx.playLandmarkLocked();
      toast('請點擊黃土道路、木橋、廣場或可航行海面讓小貓前進。', { tone: 'warn', duration: 2200 });
      return;
    }

    spawnRipple(destination, 'walk');
    audioFx.playWalkClick();
    beginWalkToPoint(destination, {
      targetLabel: '指定地點',
      onArrived: () => {
        updatePrimaryCta();
        savePosition();
      },
    });
  });

  // Keyboard controls
  const keyMap = {
    ArrowLeft: 'left',
    KeyA: 'left',
    ArrowRight: 'right',
    KeyD: 'right',
    ArrowUp: 'up',
    KeyW: 'up',
    ArrowDown: 'down',
    KeyS: 'down',
  };
  const inputTarget = node => node?.closest?.('input,textarea,select,button,a,[contenteditable="true"]');
  window.addEventListener('keydown', e => {
    if (e.code === 'KeyM' && canControl() && !inputTarget(e.target) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openOverview();
      return;
    }
    if (!keyMap[e.code] || !canControl() || inputTarget(e.target) || e.ctrlKey || e.altKey || e.metaKey) return;
    e.preventDefault();
    audioFx.unlock();
    cancelAuto();
    keys.add(e.code);
  });
  window.addEventListener('keyup', e => keys.delete(e.code));
  window.addEventListener('blur', () => {
    stop();
    savePosition();
  });
  document.addEventListener('visibilitychange', () => {
    stop();
    savePosition();
    lastTime = 0;
  });
  window.addEventListener('pagehide', savePosition);

  function inputVector() {
    const down = new Set([...keys].map(k => keyMap[k]));
    const stick = joystick.getVector();
    let x = Number(down.has('right')) - Number(down.has('left')) + stick.x;
    let z = Number(down.has('down')) - Number(down.has('up')) - stick.y;
    const len = Math.hypot(x, z);
    if (len > 1) {
      x /= len;
      z /= len;
    }
    return { x, z, magnitude: Math.min(len, 1) };
  }

  // Unified Ancient-Scroll Bookshelf Mind-Map (書架地圖) + Live Panoramic Overview tab + 14-Book Timeline
  const dharmaMapHost = $('#ag-dharma-map');
  const panoramaWrap = $('#ag-panorama-wrap');
  const tabDharmaBtn = $('#ag-tab-dharma');
  const tabPanoramaBtn = $('#ag-tab-panorama');
  const overviewTitleEl = $('#ag-overview-title');
  const overviewHintEl = $('#ag-overview-hint');
  let overviewTab = 'dharma';

  const SCROLL_COLS = [
    { key: 'faith', virt: '信', region: '淨信峽灣', regionId: 'fjord', tone: 'rose' },
    { key: 'mindfulness', virt: '念', region: '正念沙海', regionId: 'sandsea', tone: 'peach' },
    { key: 'effort', virt: '勤', region: '精進平原', regionId: 'effort', tone: 'sun' },
    { key: 'concentration', virt: '定', region: '禪定竹林', regionId: 'bamboo', tone: 'mint' },
    { key: 'wisdom', virt: '慧', region: '智慧王都', regionId: 'wisdom', tone: 'sky' },
  ];

  function setOverviewTab(tab) {
    overviewTab = tab === 'panorama' ? 'panorama' : 'dharma';
    const isDharma = overviewTab === 'dharma';
    if (dharmaMapHost) dharmaMapHost.hidden = !isDharma;
    if (panoramaWrap) panoramaWrap.hidden = isDharma;
    tabDharmaBtn?.classList.toggle('is-active', isDharma);
    tabDharmaBtn?.setAttribute('aria-selected', String(isDharma));
    tabPanoramaBtn?.classList.toggle('is-active', !isDharma);
    tabPanoramaBtn?.setAttribute('aria-selected', String(!isDharma));
    if (overviewTitleEl) {
      overviewTitleEl.textContent = t(isDharma ? '書架地圖・三十七道品古卷' : '繪本世界・山海古圖');
    }
    if (overviewHintEl) {
      overviewHintEl.textContent = isDharma
        ? t('依「信・念・勤・定・慧」整合 14 本繪本與地理路線；點選任一節點即可直接閱讀或沿路前往。')
        : t('點擊全覽中的任一地標，即可查看進度、直接閱讀或沿路前往。');
    }
    if (isDharma) requestAnimationFrame(scrollDharmaToActive);
    else requestAnimationFrame(fitOverviewArt);
  }

  tabDharmaBtn?.addEventListener('click', () => {
    audioFx.playSoftUi();
    setOverviewTab('dharma');
  });
  tabPanoramaBtn?.addEventListener('click', () => {
    audioFx.playSoftUi();
    setOverviewTab('panorama');
  });

  const DONE_BOOK_ICON_SVG =
    '<svg class="ag-book-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3.6C6.4 2.5 4.2 2.2 2 2.6v9.8c2.2-.4 4.4-.1 6 1 1.6-1.1 3.8-1.4 6-1V2.6c-2.2-.4-4.4-.1-6 1Z" fill="currentColor" fill-opacity="0.18"/><path d="M8 3.6v9.8"/></svg>';

  function buildScrollNodeButton(landmarkId, labelText, { sub = '', compact = false, chipTone = '' } = {}) {
    const m = entity(landmarkId);
    const btn = document.createElement('button');
    btn.type = 'button';
    if (!m) {
      btn.disabled = true;
      btn.className = 'ag-sm-node is-locked';
      btn.textContent = t(labelText);
      return btn;
    }
    const a = logicalAccess(landmarkId);
    const isDone = Boolean(m.bookId && a.canReview);
    const isCurrent = accessIdFor(landmarkId) === progress.currentLandmarkId;
    const revealed = a.revealed || m.alwaysNamed === true;
    const displayText = t(revealed ? labelText : '尚未揭曉');
    const badge = isDone ? DONE_BOOK_ICON_SVG : isCurrent ? '★' : a.canEnter ? '▶' : '🔒';
    const orderNum = m.bookId ? routeOrder.indexOf(m.bookId) + 1 : 0;
    const numTag = orderNum > 0
      ? `<span class="ag-sm-num" aria-hidden="true">${String(orderNum).padStart(2, '0')}</span>`
      : '';

    btn.className =
      (compact ? 'ag-sm-pill' : 'ag-sm-node') +
      (chipTone ? ` ag-sm-pill--${chipTone}` : '') +
      (landmarkId === mapSelected ? ' is-selected' : '') +
      (isDone ? ' is-done' : '') +
      (isCurrent ? ' is-current' : '') +
      (!a.canEnter ? ' is-locked' : '');
    btn.dataset.dharmaDestination = landmarkId;
    btn.dataset.bookId = m.bookId || '';
    btn.title = (orderNum ? t('第 {orderNum} 本・', { orderNum }) : '') + displayText + (isDone ? t('（已完成，點選可重溫或前往）') : isCurrent ? t('（目前主線，點選可閱讀或前往）') : '');

    if (compact) {
      btn.innerHTML = `${numTag}<span class="ag-sm-badge" aria-hidden="true">${badge}</span><span>${displayText}</span>`;
    } else {
      btn.innerHTML =
        `<span class="ag-sm-node__main">${numTag}<span class="ag-sm-badge" aria-hidden="true">${badge}</span><span>${displayText}</span></span>` +
        (sub ? `<span class="ag-sm-node__sub">${t(sub)}</span>` : '');
    }

    btn.addEventListener('click', () => {
      audioFx.playSoftUi();
      mapSelected = landmarkId;
      renderOverviewSelection();
      if (!a.canEnter) audioFx.playLandmarkLocked();
    });
    return btn;
  }

  function renderDharmaMap() {
    if (!dharmaMapHost) return;
    const hereRegion = terrain.locate?.(position)?.regionId || 'wisdom';
    dharmaMapHost.replaceChildren();

    const scroll = document.createElement('div');
    scroll.className = 'ag-scroll-canvas';

    // Decorative left & right ancient wooden scroll rollers
    const rollerL = document.createElement('div');
    rollerL.className = 'ag-scroll-roller ag-scroll-roller--left';
    rollerL.setAttribute('aria-hidden', 'true');
    const rollerR = document.createElement('div');
    rollerR.className = 'ag-scroll-roller ag-scroll-roller--right';
    rollerR.setAttribute('aria-hidden', 'true');

    // Main mind-map board: left "道路" hub + 6-col grid (row header + 5 columns 信/念/勤/定/慧)
    const body = document.createElement('div');
    body.className = 'ag-scroll-body';

    // Left hub SVG connectors + "道路" medallion (top-to-bottom: 七覺支 orange -> 五根五力 red -> 相關內容 green -> 八正道 gold)
    const hub = document.createElement('div');
    hub.className = 'ag-sm-hub';
    hub.innerHTML = `
      <svg class="ag-sm-hub__svg" viewBox="0 0 74 320" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 30 154 C 46 154, 46 46, 74 46" stroke="#e48a3e" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M 30 158 C 46 158, 46 116, 74 116" stroke="#d96c6c" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M 30 162 C 46 162, 46 202, 74 202" stroke="#2f9f78" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M 30 166 C 46 166, 46 286, 74 286" stroke="#d59a24" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      </svg>
      <span class="ag-sm-hub__dot">道路</span>
    `;

    const matrix = document.createElement('div');
    matrix.className = 'ag-sm-matrix';

    // Top subtle geographic header row (aligns 5 virtues 信→念→勤→定→慧 with mainland regions)
    const colHeadCorner = document.createElement('div');
    colHeadCorner.className = 'ag-sm-colhead ag-sm-colhead--corner';
    colHeadCorner.innerHTML = hereRegion === 'northsea'
      ? '<span class="ag-dharma-here">⚓ 北境之海</span>'
      : '<span>道品大科</span>';
    matrix.append(colHeadCorner);

    for (const col of SCROLL_COLS) {
      const ch = document.createElement('div');
      ch.className = `ag-sm-colhead ag-sm-colhead--${col.tone}${hereRegion === col.regionId ? ' is-here' : ''}`;
      ch.innerHTML =
        `<span class="ag-sm-colhead__virt">${col.virt}</span>` +
        `<span class="ag-sm-colhead__reg">${col.region}</span>` +
        (hereRegion === col.regionId ? '<span class="ag-dharma-here">小貓在此</span>' : '');
      matrix.append(ch);
    }

    const makeRowHead = (title, sub, tone, bookId, landmarkId) => {
      const m = entity(landmarkId);
      const a = m ? logicalAccess(landmarkId) : { canReview: false, canEnter: false };
      const done = Boolean(m?.bookId && a.canReview);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ag-sm-rowhead ag-sm-rowhead--${tone}${done ? ' is-done' : ''}`;
      btn.innerHTML = `<span class="ag-sm-rowhead__t">${title}</span><span class="ag-sm-rowhead__s">${done ? DONE_BOOK_ICON_SVG : ''}${sub}</span>`;
      if (landmarkId && m) {
        btn.addEventListener('click', () => {
          audioFx.playSoftUi();
          mapSelected = landmarkId;
          renderOverviewSelection();
          if (!a.canEnter) audioFx.playLandmarkLocked();
        });
      }
      void bookId;
      return btn;
    };

    const makeCell = (tone, extraClass = '') => {
      const cell = document.createElement('div');
      cell.className = `ag-sm-cell ag-sm-cell--${tone} ${extraClass}`.trim();
      return cell;
    };

    // === ROW 1 (TOP): 七覺支 (North Sea Peaks — highest latitude on the world map!) ===
    matrix.append(makeRowHead('七覺支', '北境雪峰', 'orange', 'seven-factors', 'mindfulness-awakening'));
    const emptyTopFaith = document.createElement('div');
    emptyTopFaith.className = 'ag-sm-empty';
    emptyTopFaith.setAttribute('aria-hidden', 'true');
    matrix.append(emptyTopFaith);

    const row1Items = [
      ['mindfulness-awakening', '念覺支', '', 'peach'],
      ['effort-awakening', '精進覺支', '', 'sun'],
      ['concentration-awakening-group', '喜・輕安・定・捨', '覺支', 'mint'],
      ['discrimination-awakening', '擇法覺支', '', 'sky'],
    ];
    for (const [id, lbl, sub, tone] of row1Items) {
      const cell = makeCell(tone, 'ag-sm-cell--linked');
      cell.append(buildScrollNodeButton(id, lbl, { sub }));
      matrix.append(cell);
    }

    // === ROW 2: 五根五力 (North Sea 5 Islands — directly south of the peaks!) ===
    matrix.append(makeRowHead('五根五力', '北境五島', 'red', 'five-faculties-powers', 'faith-root-power'));
    const row2Items = [
      ['faith-root-power', '信根・信力', 'rose'],
      ['mindfulness-root-power', '念根・念力', 'peach'],
      ['effort-root-power', '勤根・勤力', 'sun'],
      ['concentration-root-power', '定根・定力', 'mint'],
      ['wisdom-root-power', '慧根・慧力', 'sky'],
    ];
    for (const [id, lbl, tone] of row2Items) {
      const cell = makeCell(tone, 'ag-sm-cell--linked');
      cell.append(buildScrollNodeButton(id, lbl));
      matrix.append(cell);
    }

    // === ROW 3: 主大陸五區 (Mainland 5 Regions + 四聖諦 4-line card in Col 5) ===
    const relHead = document.createElement('div');
    relHead.className = 'ag-sm-rowhead ag-sm-rowhead--green';
    relHead.innerHTML = '<span class="ag-sm-rowhead__t">主大陸</span><span class="ag-sm-rowhead__s">五區</span>';
    matrix.append(relHead);

    // Col 1 (淨信峽灣): 四不壞淨 + 六念
    const c1 = makeCell('rose', 'ag-sm-cell--stack');
    c1.append(
      buildScrollNodeButton('confidence_lagoon', '四不壞淨', { compact: true, chipTone: 'rose' }),
      buildScrollNodeButton('recollection_lighthouse', '六念', { compact: true, chipTone: 'rose' }),
    );
    matrix.append(c1);

    // Col 2 (正念沙海): 四念處 + 對治四顛倒
    const c2 = makeCell('peach', 'ag-sm-cell--stack');
    c2.append(
      buildScrollNodeButton('mindfulness_pavilion', '四念處', { compact: true, chipTone: 'peach' }),
      buildScrollNodeButton('inversion_grove', '對治四顛倒', { compact: true, chipTone: 'peach' }),
    );
    matrix.append(c2);

    // Col 3 (精進平原): 四正勤 + 十善業道
    const c3 = makeCell('sun', 'ag-sm-cell--stack');
    c3.append(
      buildScrollNodeButton('effort_garden', '四正勤', { compact: true, chipTone: 'mint' }),
      buildScrollNodeButton('wholesome_lake', '十善業道', { compact: true, chipTone: 'mint' }),
    );
    matrix.append(c3);

    // Col 4 (禪定竹林): 安那般那與止觀 + 四如意足 + 四禪
    const c4 = makeCell('mint', 'ag-sm-cell--stack');
    c4.append(
      buildScrollNodeButton('breathing_grove', '安那般那與止觀', { compact: true, chipTone: 'mint' }),
      buildScrollNodeButton('endeavor_boathouse', '四如意足', { compact: true, chipTone: 'mint' }),
      buildScrollNodeButton('jhana_water_garden', '四禪', { compact: true, chipTone: 'mint' }),
    );
    matrix.append(c4);

    // Col 5 (智慧王都): 四聖諦 card (苦: 五陰/六處, 集: 十二因緣, 滅: 涅槃四果, 道: 八正道)
    const c5 = makeCell('sky', 'ag-sm-cell--truths');
    const truthsLeft = buildScrollNodeButton('truth_wheel_ruin', '四聖諦', { compact: true, chipTone: 'sky' });
    truthsLeft.classList.add('ag-sm-truths__title');
    const tBadge = truthsLeft.querySelector('.ag-sm-badge');
    const tBadgeHtml = tBadge ? tBadge.outerHTML : '';
    truthsLeft.innerHTML = `${tBadgeHtml}<span class="ag-sm-truths__chars"><span>四</span><span>聖</span><span>諦</span></span>`;
    const truthsRows = document.createElement('div');
    truthsRows.className = 'ag-sm-truths__rows';

    const rSuff = document.createElement('div');
    rSuff.className = 'ag-sm-truths__row';
    rSuff.innerHTML = '<span class="ag-sm-truths__k">苦</span>';
    rSuff.append(
      buildScrollNodeButton('aggregates_lake', '五陰', { compact: true, chipTone: 'rose' }),
      buildScrollNodeButton('senses_lake', '六處', { compact: true, chipTone: 'peach' }),
    );

    const rOrig = document.createElement('div');
    rOrig.className = 'ag-sm-truths__row';
    rOrig.innerHTML = '<span class="ag-sm-truths__k">集</span>';
    rOrig.append(buildScrollNodeButton('dependent_origination_court', '十二因緣', { compact: true, chipTone: 'violet' }));

    const rCess = document.createElement('div');
    rCess.className = 'ag-sm-truths__row';
    rCess.innerHTML = '<span class="ag-sm-truths__k">滅</span>';
    rCess.append(buildScrollNodeButton('fruition_valley', '涅槃（四果）', { compact: true, chipTone: 'sky' }));

    const rPath = document.createElement('div');
    rPath.className = 'ag-sm-truths__row';
    rPath.innerHTML = '<span class="ag-sm-truths__k">道</span>';
    rPath.append(buildScrollNodeButton('path_station', '八正道', { compact: true, chipTone: 'gold' }));

    truthsRows.append(rSuff, rOrig, rCess, rPath);
    c5.append(truthsLeft, truthsRows);
    matrix.append(c5);

    // === ROW 4 (BOTTOM): 八正道 (Matches South Peninsula geography!) ===
    matrix.append(makeRowHead('八正道', '南境半島', 'gold', 'eightfold-path', 'path_station'));
    const penTag = document.createElement('div');
    penTag.className = 'ag-sm-pen-note' + (hereRegion === 'peninsula' ? ' is-here' : '');
    penTag.innerHTML = hereRegion === 'peninsula'
      ? '<span class="ag-dharma-here">小貓在此</span><span>南境半島</span>'
      : '<span>南境半島</span><small>戒・定・慧貫通</small>';
    matrix.append(penTag);

    const row4Items = [
      ['path_bridge_mindfulness', '正念', '', 'peach'],
      ['path_bridge_effort_ethics', '正精進', '正語・正業・正命', 'sun'],
      ['path_bridge_concentration', '正定', '', 'mint'],
      ['path_bridge_wisdom', '正見・正志', '', 'sky'],
    ];
    for (const [id, lbl, sub, tone] of row4Items) {
      const cell = makeCell(tone, 'ag-sm-cell--linked');
      cell.append(buildScrollNodeButton(id, lbl, { sub }));
      matrix.append(cell);
    }

    body.append(hub, matrix);
    scroll.append(rollerL, body, rollerR);

    const swipeHint = document.createElement('p');
    swipeHint.className = 'ag-scroll-swipe-hint';
    swipeHint.textContent = '↔ 左右滑動瀏覽完整古卷';

    dharmaMapHost.append(swipeHint, scroll);
    translateStatic(dharmaMapHost);
  }

  function scrollDharmaToActive() {
    if (!dharmaMapHost || dharmaMapHost.hidden) return;
    const maxScroll = dharmaMapHost.scrollWidth - dharmaMapHost.clientWidth;
    if (maxScroll <= 8) return;
    const target =
      dharmaMapHost.querySelector('[data-dharma-destination].is-selected') ||
      dharmaMapHost.querySelector('[data-dharma-destination].is-current') ||
      dharmaMapHost.querySelector('.ag-sm-colhead.is-here');
    if (!target) return;
    const hostRect = dharmaMapHost.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const targetCenterInScroll = dharmaMapHost.scrollLeft + (targetRect.left - hostRect.left) + targetRect.width / 2;
    const nextLeft = Math.max(0, Math.min(maxScroll, Math.round(targetCenterInScroll - dharmaMapHost.clientWidth / 2)));
    dharmaMapHost.scrollLeft = nextLeft;
  }

  function fitOverviewArt() {
    const copy = overviewArtHost?.querySelector('.continuous-art.map-copy');
    if (!copy || !overviewArtHost) return;
    const w = overviewArtHost.clientWidth;
    if (w > 0) {
      copy.style.transform = `scale(${w / C.width})`;
    }
  }

  const overviewResizeObserver = new ResizeObserver(fitOverviewArt);
  if (overviewArtHost) overviewResizeObserver.observe(overviewArtHost);

  function renderOverview() {
    if (!overview) return;
    if (mapSelected === 'faculties_overview') mapSelected = 'faith-root-power';
    if (entity(mapSelected)?.kind === 'service') {
      mapSelected = progress.currentLandmarkId || 'truth_wheel_ruin';
    }
    if (entity(mapSelected)?.overviewHidden) {
      const alias = DISPLAY_LANDMARKS.find(m => !m.overviewHidden && m.sourceLandmarkId === mapSelected);
      if (alias) mapSelected = alias.id;
    }

    // Overview-only display offsets to prevent pin overlap on mobile/desktop Scroll Map
    // (walkable 2.5D terrain coordinates remain untouched).
    const SCROLL_PIN_OFFSETS = {
      fruition_valley: { x: -256, y: -115 },
      aggregates_lake: { x: 260, y: -35 },
      dependent_origination_court: { x: -215, y: 245 },
      truth_wheel_ruin: { x: 260, y: 190 },
      senses_lake: { x: 510, y: -60 },
      path_station: { x: 267, y: 15 },
    };

    const marks = $('#map-marks');
    marks.replaceChildren();
    for (const m of entities().filter(item => !item.overviewHidden && item.kind !== 'service')) {
      const anchor = m.displayPixel || projection.project(pointFor(m.id));
      const extra = SCROLL_PIN_OFFSETS[m.id];
      const p = {
        x: anchor.x + (m.overviewDisplayOffset?.x || 0) + (extra?.x || 0),
        y: anchor.y + (m.overviewDisplayOffset?.y || 0) + (extra?.y || 0),
      };
      const a = logicalAccess(m.id);
      const isCurrent = accessIdFor(m.id) === progress.currentLandmarkId;
      const isDone = Boolean(m.bookId && a.canReview);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'ag-map-pin' +
        (m.id === mapSelected ? ' is-selected' : '') +
        (isCurrent ? ' is-current' : '') +
        (isDone ? ' is-done' : '') +
        (!a.canEnter ? ' is-locked' : '');
      btn.dataset.destination = m.id;
      btn.style.left = (p.x / C.width) * 100 + '%';
      btn.style.top = (p.y / C.height) * 100 + '%';
      btn.title = revealedLabel(m, a);
      btn.setAttribute('aria-label', revealedLabel(m, a));
      btn.innerHTML = `<span class="ag-map-pin__dot"></span><span class="ag-map-pin__name">${revealedLabel(m, a)}</span>`;
      btn.addEventListener('click', () => {
        audioFx.playSoftUi();
        mapSelected = m.id;
        renderOverviewSelection();
      });
      marks.append(btn);
    }

    const you = $('#map-you');
    const kittyPixel = projection.project(position);
    if (you) {
      you.style.left = (kittyPixel.x / C.width) * 100 + '%';
      you.style.top = (kittyPixel.y / C.height) * 100 + '%';
    }

    renderDharmaMap();
    renderTimeline();
    renderOverviewSelection();
    if (overviewTab === 'panorama') requestAnimationFrame(fitOverviewArt);
  }

  function renderOverviewSelection() {
    for (const pin of overview.querySelectorAll('.ag-map-pin')) {
      pin.classList.toggle('is-selected', pin.dataset.destination === mapSelected);
    }
    for (const node of overview.querySelectorAll('[data-dharma-destination]')) {
      node.classList.toggle('is-selected', node.dataset.dharmaDestination === mapSelected);
    }
    const m = entity(mapSelected);
    const a = logicalAccess(mapSelected);
    const placeEl = $('#map-place');
    const copyEl = $('#map-copy');
    const goBtn = $('#map-go');
    const reviewBtn = $('#map-review');
    if (!m) return;

    const bookMeta = m.bookId ? BOOKS_BY_ID.get(m.bookId) : null;
    const isRevealed = a.revealed || m.alwaysNamed === true;
    const readingMetaEl = $('#map-reading-meta');
    if (placeEl) {
      const titleText = isRevealed ? displayLabel(m) : t('尚未揭曉的旅程');
      placeEl.textContent = bookMeta && isRevealed ? t('{titleText} · 《{title}》', { titleText, title: t(bookMeta.title) }) : titleText;
    }
    if (readingMetaEl) {
      const estimate = bookMeta && isRevealed ? formatBookEstimate(m.bookId, getLanguage()) : '';
      readingMetaEl.textContent = estimate;
      readingMetaEl.hidden = !estimate;
    }
    if (copyEl) {
      const bookTitle = t(bookMeta?.title || '');
      copyEl.textContent = a.canEnter
        ? m.kind === 'service'
          ? t(m.copy)
          : a.canReview
            ? t('此本繪本已點亮！可直接點擊「重溫《{title}》」翻閱，或讓小貓沿路重遊。', { title: bookTitle })
            : t('已解鎖目前主線！可直接點擊「閱讀《{title}》」或讓小貓沿路走往此站。', { title: bookTitle })
        : lockedMessage(mapSelected);
    }
    if (goBtn) {
      goBtn.disabled = !a.canEnter;
      goBtn.textContent = t(m.kind === 'service' ? '🏰 前往心靈城池' : '🧭 沿路前往此站');
    }
    if (reviewBtn) {
      const canReadNow = Boolean(m.bookId && a.canEnter);
      reviewBtn.hidden = !canReadNow;
      if (canReadNow) {
        reviewBtn.textContent = a.canReview
          ? t('📖 重溫《{title}》', { title: t(bookMeta?.title || '') })
          : t('📖 閱讀《{title}》', { title: t(bookMeta?.title || '') });
      }
    }
  }

  function renderTimeline() {
    const timeline = $('#ag-timeline-list');
    const summaryEl = $('#ag-timeline-summary');
    const saved = store.get();
    if (summaryEl) {
      summaryEl.textContent = t('主線進度：已點亮 {count} / 14 本', { count: saved.completed.length });
    }
    if (!timeline) return;
    const completedSet = new Set(saved.completed);
    const currentId = progress.currentBookId;
    const finalRevealed = isFinalGameBookRevealed(saved.completed);

    timeline.replaceChildren();
    routeOrder.forEach((bookId, idx) => {
      const book = BOOKS_BY_ID.get(bookId);
      const isDone = completedSet.has(bookId);
      const isCurrent = bookId === currentId;
      const revealed = bookId !== FINAL_BOOK_ID || finalRevealed;
      const landmarkId = PRIMARY_BOOK_LANDMARK[bookId];
      const item = document.createElement('button');
      item.type = 'button';
      item.className =
        'ag-timeline-node' +
        (isDone ? ' is-done' : '') +
        (isCurrent ? ' is-current' : '') +
        (!isDone && !isCurrent ? ' is-locked' : '');
      item.dataset.bookId = bookId;
      item.innerHTML =
        `<span class="ag-timeline-node__num">${String(idx + 1).padStart(2, '0')}</span>` +
        `<span class="ag-timeline-node__title">${t(revealed ? book.title : '尚未揭曉')}</span>` +
        `<span class="ag-timeline-node__state" aria-hidden="true">${isDone ? DONE_BOOK_ICON_SVG : isCurrent ? '★' : '🔒'}</span>`;
      item.addEventListener('click', () => {
        audioFx.playSoftUi();
        if (landmarkId && entity(landmarkId)) {
          mapSelected = landmarkId;
          renderOverviewSelection();
        }
        if (!isDone && !isCurrent) {
          audioFx.playLandmarkLocked();
        }
      });
      timeline.append(item);
    });
  }

  let ceremonyTimers = [];
  let ceremonyAutoCloseTimer = 0;

  function clearCeremonyArtifacts() {
    for (const id of ceremonyTimers) clearTimeout(id);
    ceremonyTimers = [];
    clearTimeout(ceremonyAutoCloseTimer);
    ceremonyAutoCloseTimer = 0;
    overview?.querySelector('.ag-sm-ceremony-note')?.remove();
    overview?.querySelector('.ag-sm-beam-svg')?.remove();
    overview?.querySelectorAll('.is-lighting-pre, .is-just-lit, .is-newly-unlocked').forEach(el => {
      el.classList.remove('is-lighting-pre', 'is-just-lit', 'is-newly-unlocked');
    });
  }

  function cancelCeremonyAutoClose() {
    if (!ceremonyAutoCloseTimer) return;
    clearTimeout(ceremonyAutoCloseTimer);
    ceremonyAutoCloseTimer = 0;
    const hint = overview?.querySelector('.ag-sm-ceremony-note__hint');
    if (hint) hint.textContent = t('已保持開啟・可點選書點閱讀或沿路前往');
  }

  let overviewPointerDownOutside = false;
  const isOutsideOverview = event => {
    if (!overview) return false;
    const rect = overview.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  };
  overview?.addEventListener('pointerdown', e => {
    overviewPointerDownOutside = e.target === overview && isOutsideOverview(e);
    if (!ceremonyAutoCloseTimer) return;
    if (overviewPointerDownOutside || e.target.closest('#map-close')) return;
    cancelCeremonyAutoClose();
  });
  overview?.addEventListener('click', e => {
    const shouldClose = overviewPointerDownOutside && e.detail > 0 && e.target === overview && isOutsideOverview(e);
    overviewPointerDownOutside = false;
    if (shouldClose && overview.open) overview.close();
  });

  const syncDialogBodyClass = () => {
    document.body.classList.toggle('ag-dialog-open', Boolean(document.querySelector('dialog[open]')));
  };

  function openOverview(initialTab = 'dharma') {
    if (!ready || disposed || navigating || isOverlayActive()) return;
    clearCeremonyArtifacts();
    afterOverviewClose = null;
    stop();
    mapSelected = selected;
    setOverviewTab(initialTab === 'panorama' ? 'panorama' : 'dharma');
    renderOverview();
    if (!overview.open) {
      overview.showModal();
      syncDialogBodyClass();
      overview.focus({ preventScroll: true });
    }
    if (overviewTab === 'dharma') requestAnimationFrame(scrollDharmaToActive);
  }

  function playLampLightingCeremony(completedBookId, { autoCloseMs = 2600 } = {}) {
    if (!completedBookId || !ready || disposed || navigating || isOverlayActive() || !overview) return false;
    clearCeremonyArtifacts();
    afterOverviewClose = null;
    stop();

    const completedLandmark = PRIMARY_BOOK_LANDMARK[completedBookId] || selected;
    const nextBookId = progress.currentBookId || null;
    const nextLandmark = nextBookId ? PRIMARY_BOOK_LANDMARK[nextBookId] || progress.currentLandmarkId : null;
    const bookMeta = BOOKS_BY_ID.get(completedBookId);
    const nextMeta = nextBookId ? BOOKS_BY_ID.get(nextBookId) : null;

    mapSelected = completedLandmark;
    setOverviewTab('dharma');
    renderOverview();
    if (!overview.open) {
      overview.showModal();
      syncDialogBodyClass();
      overview.focus({ preventScroll: true });
    }
    requestAnimationFrame(scrollDharmaToActive);

    const scrollCanvas = dharmaMapHost?.querySelector('.ag-scroll-canvas');
    const shell = overview.querySelector('.ag-overview__shell');
    const header = overview.querySelector('.ag-overview__header');
    if (shell && header) {
      const note = document.createElement('div');
      note.className = 'ag-sm-ceremony-note';
      const titleMsg = nextMeta
        ? t('✦ 已點亮《{title}》！光點流向下一站：《{nextTitle}》', { title: t(bookMeta?.title || '新繪本'), nextTitle: t(nextMeta.title) })
        : t('✦ 已點亮《{title}》！十四本阿含繪本全數圓滿！', { title: t(bookMeta?.title || '最終繪本') });
      note.innerHTML = `<span>${titleMsg}</span><span class="ag-sm-ceremony-note__hint">輕觸任意處可停留查看</span>`;
      header.insertAdjacentElement('afterend', note);
      translateStatic(note);
    }

    const srcNodes = Array.from(dharmaMapHost?.querySelectorAll(`[data-book-id="${completedBookId}"]`) || []);
    const primarySrc =
      dharmaMapHost?.querySelector(`[data-dharma-destination="${completedLandmark}"]`) || srcNodes[0] || null;
    const primaryDst =
      (nextLandmark && dharmaMapHost?.querySelector(`[data-dharma-destination="${nextLandmark}"]`)) ||
      (nextBookId && dharmaMapHost?.querySelector(`[data-book-id="${nextBookId}"]`)) ||
      null;
    const tlSrc = overview.querySelector(`.ag-timeline-node[data-book-id="${completedBookId}"]`);
    const tlDst = nextBookId ? overview.querySelector(`.ag-timeline-node[data-book-id="${nextBookId}"]`) : null;

    // Phase 1: pre-lit shimmer (briefly show ★ anticipation right before blooming to open-book icon)
    const savedBadges = [];
    for (const el of srcNodes) {
      el.classList.add('is-lighting-pre');
      const badgeEl = el.querySelector('.ag-sm-badge');
      if (badgeEl) {
        savedBadges.push([badgeEl, badgeEl.innerHTML]);
        badgeEl.textContent = '★';
      }
    }

    // Phase 2 (260ms): "叮" emerald-gold bloom!
    ceremonyTimers.push(
      window.setTimeout(() => {
        if (!overview.open) return;
        audioFx.playLampLit();
        for (const [badgeEl, orig] of savedBadges) badgeEl.innerHTML = orig;
        for (const el of srcNodes) {
          el.classList.remove('is-lighting-pre');
          el.classList.add('is-just-lit');
        }
        tlSrc?.classList.add('is-just-lit');
      }, 260),
    );

    // Phase 3 (620ms): glowing light beam flows across the scroll to the next unlocked book!
    if (scrollCanvas && primarySrc && primaryDst && primarySrc !== primaryDst) {
      ceremonyTimers.push(
        window.setTimeout(() => {
          if (!overview.open) return;
          const baseRect = scrollCanvas.getBoundingClientRect();
          const a = primarySrc.getBoundingClientRect();
          const b = primaryDst.getBoundingClientRect();
          if (baseRect.width <= 0 || baseRect.height <= 0) return;
          const x1 = a.left - baseRect.left + a.width / 2;
          const y1 = a.top - baseRect.top + a.height / 2;
          const x2 = b.left - baseRect.left + b.width / 2;
          const y2 = b.top - baseRect.top + b.height / 2;
          const mx = (x1 + x2) / 2;
          const dist = Math.hypot(x2 - x1, y2 - y1);
          const arcLift = Math.min(82, Math.max(26, dist * 0.22));
          const cy = Math.max(14, Math.min(y1, y2) - arcLift);
          const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;

          const svgNS = 'http://www.w3.org/2000/svg';
          const svg = document.createElementNS(svgNS, 'svg');
          svg.setAttribute('class', 'ag-sm-beam-svg');
          svg.setAttribute('viewBox', `0 0 ${baseRect.width.toFixed(1)} ${baseRect.height.toFixed(1)}`);
          svg.setAttribute('aria-hidden', 'true');
          svg.innerHTML = `
            <defs>
              <linearGradient id="ag-beam-grad" gradientUnits="userSpaceOnUse" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}">
                <stop offset="0%" stop-color="#7ef0c4"/>
                <stop offset="55%" stop-color="#ffe78a"/>
                <stop offset="100%" stop-color="#ffbe3b"/>
              </linearGradient>
              <radialGradient id="ag-beam-orb">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="45%" stop-color="#ffe999"/>
                <stop offset="100%" stop-color="rgba(255,212,92,0)"/>
              </radialGradient>
            </defs>
            <path class="ag-sm-beam-glow" pathLength="100" d="${d}"/>
            <path class="ag-sm-beam-core" pathLength="100" d="${d}"/>
            <circle r="11" fill="url(#ag-beam-orb)">
              <animateMotion dur="0.62s" fill="freeze" path="${d}" calcMode="spline" keySplines="0.32 0.08 0.24 1" keyTimes="0;1"/>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.82;1" dur="0.82s" fill="freeze"/>
            </circle>
          `;
          scrollCanvas.append(svg);
        }, 620),
      );

      // Phase 4 (1200ms): spark arrives at next station -> warm golden beacon pulse!
      ceremonyTimers.push(
        window.setTimeout(() => {
          if (!overview.open) return;
          audioFx.playLampFlow();
          primaryDst.classList.add('is-newly-unlocked');
          tlDst?.classList.add('is-newly-unlocked');
          if (nextLandmark && entity(nextLandmark)) {
            mapSelected = nextLandmark;
            renderOverviewSelection();
          }
        }, 1200),
      );
    }

    if (autoCloseMs > 0) {
      ceremonyAutoCloseTimer = window.setTimeout(() => {
        ceremonyAutoCloseTimer = 0;
        if (overview.open) overview.close();
      }, autoCloseMs);
    }
    return true;
  }

  $('#map-close')?.addEventListener('click', () => overview?.close());
  $('#map-go')?.addEventListener('click', () => {
    if (!logicalAccess(mapSelected).canEnter) return;
    const targetId = mapSelected;
    afterOverviewClose = () => walkToLandmark(targetId);
    overview.close();
  });
  $('#map-review')?.addEventListener('click', () => {
    const m = entity(mapSelected);
    if (!m?.bookId || !logicalAccess(mapSelected).canEnter) return;
    overview.close();
    savePosition();
    onEnterBook?.(m.bookId);
  });
  overview?.addEventListener('close', () => {
    syncDialogBodyClass();
    clearCeremonyArtifacts();
    stop();
    updatePrimaryCta();
    stage.focus({ preventScroll: true });
    const follow = afterOverviewClose;
    afterOverviewClose = null;
    if (follow) {
      requestAnimationFrame(() => {
        if (ready && !disposed && !navigating && !isOverlayActive()) follow();
      });
    }
  });

  function resolveInitialPosition() {
    const region = REGION_IDS.includes(params.get('region')) ? params.get('region') : 'wisdom';
    const saved = readJSON(POSITION_KEY);
    if (
      saved?.version === 1 &&
      Number.isFinite(saved.x) &&
      Number.isFinite(saved.z) &&
      terrain.isWalkable(saved.x, saved.z, C.footRadius, { boatYaw: saved.yaw }) &&
      params.get('jump') !== '1' &&
      !params.has('entry')
    ) {
      return {
        point: { x: saved.x, z: saved.z, y: terrain.heightAt(saved.x, saved.z) },
        yaw: getSavedRegionYaw(saved),
      };
    }
    if (
      saved?.version === 1 &&
      Number.isFinite(saved.x) &&
      Number.isFinite(saved.z) &&
      params.get('jump') !== '1' &&
      !params.has('entry')
    ) {
      const recovered = terrain.recoverRetiredBridgePosition?.(saved) || terrain.recoverPaintedPosition?.(saved);
      if (recovered) return { point: recovered, yaw: getSavedRegionYaw(saved) };
    }
    const local = terrain.regionTerrain(region);
    let raw = readJSON('sutrazen.play.' + region + '-position.v1');
    let point;
    let yaw = 0.22;
    if (params.has('entry')) {
      const access = local.portalAccess?.(params.get('entry'));
      point = access?.arrival;
      if (point) yaw = getArrivalRegionYaw(access, point);
    }
    if (!point && raw?.version === 1) {
      if (region === 'northsea' && raw.layoutVersion !== NORTHSEA_CHART.version) {
        raw = migrateNorthseaPosition(raw, { terrain: local });
      }
      if (raw && Number.isFinite(raw.x) && Number.isFinite(raw.z) && local.isWalkable(raw.x, raw.z, C.footRadius)) {
        point = { x: raw.x, z: raw.z, y: local.heightAt(raw.x, raw.z) };
        yaw = getSavedRegionYaw(raw);
      }
    }
    point = point || local.entry;
    const worldPoint = terrain.localToWorld(region, point);
    if (worldPoint && terrain.isWalkable(worldPoint.x, worldPoint.z, C.footRadius)) {
      return { point: worldPoint, yaw };
    }
    return { point: { ...terrain.entry }, yaw: 0.22 };
  }

  // If progress was cleared/reset while the cat stands in a now-gated area
  // (e.g. saved at the Eightfold Path station, then progress reset to 0/14),
  // that spot becomes unwalkable and every path plan fails. Recover to entry.
  function recoverIfTrapped() {
    if (terrain.isWalkable(position.x, position.z, C.footRadius)) return false;
    const near = terrain.nearestWalkable?.(position, { radius: C.footRadius, maxRadius: 2.6 });
    const target = near && terrain.isWalkable(near.x, near.z, C.footRadius) ? near : terrain.entry;
    stop();
    Object.assign(position, { x: target.x, z: target.z, y: terrain.heightAt(target.x, target.z) ?? target.y ?? 0 });
    savePosition();
    return true;
  }

  function refreshProgress() {
    if (disposed || navigating) return;
    progress = getLiveWorldProgress();
    accessCache.clear();
    updatePortals();
    recoverIfTrapped();
    if (ready) {
      updateDecorations();
      updatePrimaryCta();
      updateView();
      placeActor();
      if (overview?.open) renderOverview();
    }
  }

  for (const name of ['sutrazen:collection-progress', 'sutrazen:journey-state']) {
    window.addEventListener(name, refreshProgress);
  }

  let viewportSettleTimers = [];
  const clearViewportSettleTimers = () => {
    for (const id of viewportSettleTimers) clearTimeout(id);
    viewportSettleTimers = [];
  };
  const syncViewport = () => {
    lastUIAt = -Infinity;
    view.scale = defaultScale();
    if (ready) updateView();
    if (overview?.open) fitOverviewArt();
  };
  const scheduleViewportSync = () => {
    if (disposed || document.hidden) return;
    syncViewport();
    clearViewportSettleTimers();
    for (const delay of [120, 360]) {
      viewportSettleTimers.push(window.setTimeout(() => {
        if (!disposed && !document.hidden) syncViewport();
      }, delay));
    }
  };
  const stageResizeObserver = new ResizeObserver(syncViewport);
  stageResizeObserver.observe(stage);
  window.addEventListener('resize', scheduleViewportSync);
  window.addEventListener('orientationchange', scheduleViewportSync);
  window.addEventListener('pageshow', scheduleViewportSync);
  window.addEventListener('focus', scheduleViewportSync);
  window.visualViewport?.addEventListener('resize', scheduleViewportSync);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearViewportSettleTimers();
    else scheduleViewportSync();
  });

  // Immediately begin preloading the continuous picture-book world in the background!
  async function preloadAndStart() {
    let highWaterPct = 8;
    const reportProgress = (pct, label, vars = {}) => {
      const nextPct = Math.max(highWaterPct, Math.min(100, Math.round(pct)));
      highWaterPct = nextPct;
      onLoadProgress?.(nextPct, 100, label, vars);
    };
    reportProgress(8, '正在載入海面與地形資料…');

    // Track both WebP cache prewarm and DOM artwork mounting against a single
    // unified denominator so the loading label never jumps backward (e.g. 61/69 -> 1/112).
    const expectedMountNodes = 112;
    let prewarmTotal = 69;
    let prewarmLoaded = 0;
    let mountedNodes = 0;
    let maxUnifiedLoaded = 0;
    const emitUnifiedAssetProgress = () => {
      if (disposed) return;
      const unifiedTotal = prewarmTotal + expectedMountNodes;
      const rawLoaded = Math.min(unifiedTotal, Math.min(prewarmLoaded, prewarmTotal) + Math.min(mountedNodes, expectedMountNodes));
      const unifiedLoaded = Math.max(maxUnifiedLoaded, rawLoaded);
      maxUnifiedLoaded = unifiedLoaded;
      const pct = Math.round(8 + (unifiedLoaded / Math.max(1, unifiedTotal)) * 82);
      reportProgress(pct, '正在載入繪本世界地景（{loaded} / {total}）…', {
        loaded: unifiedLoaded,
        total: unifiedTotal,
      });
    };

    // Warm the browser HTTP cache in parallel without duplicating CPU image decoding.
    const prewarmState = prewarmPreparedWebpCache((loaded, total) => {
      if (disposed) return;
      if (total > 0) prewarmTotal = total;
      prewarmLoaded = Math.max(prewarmLoaded, loaded);
      emitUnifiedAssetProgress();
    });
    if (prewarmState?.total > 0) {
      prewarmTotal = prewarmState.total;
      prewarmLoaded = Math.max(prewarmLoaded, prewarmState.loaded || 0);
      if (prewarmLoaded > 0) emitUnifiedAssetProgress();
    }

    const countMounted = node => {
      if (!node || node.nodeType !== 1) return 0;
      let n = 0;
      if (node.matches?.('.continuous-scenery-plate, .continuous-northern-scenery, .continuous-piece')) n += 1;
      if (node.children?.length) {
        n += node.querySelectorAll('.continuous-scenery-plate, .continuous-northern-scenery, .continuous-piece').length;
      }
      return n;
    };
    const mountObserver = new MutationObserver(records => {
      if (disposed) return;
      let added = 0;
      for (const rec of records) {
        for (const node of rec.addedNodes) added += countMounted(node);
      }
      if (!added) return;
      mountedNodes += added;
      emitUnifiedAssetProgress();
    });
    for (const host of [world, overviewArtHost]) {
      if (host) mountObserver.observe(host, { childList: true, subtree: true });
    }

    try {
      artwork = await mountContinuousArtwork({
        worldHost: world,
        overviewHost: overviewArtHost,
        terrain,
      });
    } finally {
      mountObserver.disconnect();
    }
    if (disposed) return;
    scrollOverview = createScrollOverview({ host: overviewArtHost, loadStyles: false });
    // scroll-overview.css replaces .continuous-art.map-copy with the lightweight SVG parchment chart.
    // Releasing the hidden duplicate 11920x5100 overview image tree immediately frees ~370 MB of GPU/RGBA memory on iOS Safari.
    const hiddenMapCopy = overviewArtHost?.querySelector?.('.continuous-art.map-copy');
    if (hiddenMapCopy) {
      for (const img of hiddenMapCopy.querySelectorAll('img')) {
        img.removeAttribute('src');
        img.remove();
      }
      for (const node of hiddenMapCopy.querySelectorAll('.continuous-piece, .northsea-chart, .continuous-northern-scenery, .continuous-northsea-peaks')) {
        node.remove();
      }
      hiddenMapCopy.remove();
    }
    reportProgress(92, '正在套用海面色階與手繪地景…');

    // Apply blotch-free uniform cobalt ocean tile on #wisdom-stage (viewport-sized, untransformed)
    // instead of the 11920x5100 .continuous-art div so iOS Safari never allocates an oversized tiled GPU surface.
    const uniformOceanRaw = new URL('./assets/uniform-ocean-tile.webp?v=v15-ocean-2', import.meta.url).href;
    const uniformOceanUrl = resolveAcceleratedUrl(uniformOceanRaw);

    // Mount local hand-painted & seam-blended artwork patches on both live world and overview copies (never touching game25D/):
    const visualPatches = [
      {
        cls: 'ag-narrow-waterfall-bridge',
        url: new URL('./assets/wisdom-narrow-bridge-patch.webp', import.meta.url).href,
        left: '9635px',
        top: '2445px',
        width: '1025px',
        height: '175px',
      },
      {
        cls: 'ag-railless-bamboo-bridge',
        url: new URL('./assets/bamboo-railless-bridge-patch.webp', import.meta.url).href,
        left: '7792.5px',
        top: '2832.5px',
        width: '300px',
        height: '181.25px',
      },
      {
        cls: 'ag-bamboo-lower-wood-bridge',
        url: new URL('./assets/bamboo-lower-wood-bridge-patch.webp?v=map-phase1-20261226-2', import.meta.url).href,
        left: '7810px',
        top: '2995px',
        width: '765px',
        height: '370px',
      },
      {
        cls: 'ag-fjord-nw-quay-clean',
        url: new URL('./assets/fjord-nw-quay-clean-patch.webp?v=v15-nolamp', import.meta.url).href,
        left: '505px',
        top: '2013px',
        width: '657px',
        height: '236px',
      },
      {
        cls: 'ag-fjord-west-round-corner',
        url: new URL('./assets/fjord-west-round-corner-patch.webp?v=map-phase1-20261226-3', import.meta.url).href,
        left: '6px',
        top: '2006px',
        width: '630px',
        height: '512px',
      },
      {
        cls: 'ag-effort-bridge-seam',
        url: new URL('./assets/effort-bridge-seam-patch.webp?v=map-batch2-20261227-1', import.meta.url).href,
        left: '5250px',
        top: '3384px',
        width: '1411px',
        height: '546px',
      },
      {
        cls: 'ag-effort-teahouse-compact-roof',
        url: new URL('./assets/effort-teahouse-compact-roof-patch.webp?v=map-phase1-20261226-4', import.meta.url).href,
        left: '6110px',
        top: '2780px',
        width: '440px',
        height: '340px',
      },
      {
        cls: 'ag-sandsea-seam',
        url: new URL('./assets/sandsea-seam-patch.webp?v=sandsea-border-20270102-1', import.meta.url).href,
        left: '2660px',
        top: '1900px',
        width: '1040px',
        height: '1080px',
      },
      {
        cls: 'ag-wisdom-stairs-seam',
        url: new URL('./assets/wisdom-stairs-seam-patch.webp', import.meta.url).href,
        left: '11130px',
        top: '3075px',
        width: '180px',
        height: '70px',
      },
      {
        cls: 'ag-wisdom-aggregates-curve',
        url: new URL('./assets/wisdom-aggregates-curve-patch.webp?v=map-phase1-20261226-1', import.meta.url).href,
        left: '9420px',
        top: '2460px',
        width: '280px',
        height: '240px',
      },
      {
        cls: 'ag-wisdom-east-coast-seam',
        url: new URL('./assets/wisdom-east-coast-seam-patch.webp?v=map-phase1-20261226-1', import.meta.url).href,
        left: '11500px',
        top: '2240px',
        width: '420px',
        height: '1030px',
      },
      {
        cls: 'ag-fjord-pavilion-notrees',
        url: new URL('./assets/fjord-pavilion-notrees-patch.webp', import.meta.url).href,
        left: '1588.75px',
        top: '2062.5px',
        width: '687.5px',
        height: '318.75px',
      },
      {
        cls: 'ag-fjord-near-canopy-boat-removed',
        url: new URL('./assets/fjord-near-canopy-boat-removal.webp', import.meta.url).href,
        left: '1332.5px',
        top: '2231.25px',
        width: '337.5px',
        height: '275px',
      },
      {
        cls: 'ag-fjord-lighthouse-west-notree',
        url: new URL('./assets/fjord-lighthouse-west-notree-patch.webp?v=map-phase1-20261226-4', import.meta.url).href,
        left: '526px',
        top: '2180px',
        width: '776px',
        height: '590px',
      },
      {
        cls: 'ag-coast-wisdom-north-upright',
        url: new URL('./assets/coast-wisdom-north-upright-patch.webp', import.meta.url).href,
        left: '10250.45px',
        top: '2014.51px',
        width: '843.44px',
        height: '213.92px',
      },
      {
        cls: 'ag-coast-fjord-north-west-upright',
        url: new URL('./assets/coast-fjord-north-west-upright-patch.webp?v=north-coast-20261213-1', import.meta.url).href,
        left: '220px',
        top: '1608px',
        width: '1002px',
        height: '329px',
      },
      {
        cls: 'ag-coast-sandsea-north-west-upright',
        url: new URL('./assets/coast-sandsea-north-west-upright-patch.webp?v=north-coast-20261213-1', import.meta.url).href,
        left: '2333px',
        top: '1668px',
        width: '1187px',
        height: '369px',
      },
      {
        cls: 'ag-coast-sandsea-north-east-upright',
        url: new URL('./assets/coast-sandsea-north-east-upright-patch.webp?v=north-coast-20261213-1', import.meta.url).href,
        left: '3420px',
        top: '1748px',
        width: '1252px',
        height: '339px',
      },
      {
        cls: 'ag-coast-bamboo-mid-upright',
        url: new URL('./assets/coast-bamboo-mid-upright-patch.webp?v=north-coast-20261213-1', import.meta.url).href,
        left: '7900px',
        top: '2012px',
        width: '1150px',
        height: '323px',
      },
      {
        cls: 'ag-coast-bamboo-wisdom-west-upright',
        url: new URL('./assets/coast-bamboo-wisdom-west-upright-patch.webp?v=north-coast-20261213-1', import.meta.url).href,
        left: '9004px',
        top: '1999px',
        width: '1306px',
        height: '292px',
      },
      {
        cls: 'ag-coast-wisdom-north-east-upright',
        url: new URL('./assets/coast-wisdom-north-east-upright-patch.webp?v=north-coast-20261213-1', import.meta.url).href,
        left: '10980px',
        top: '2024px',
        width: '926px',
        height: '362px',
      },
      {
        cls: 'ag-bamboo-upper-road-widened',
        url: new URL('./assets/bamboo-upper-road-widened-patch.webp?v=map-batch2-20261227-1', import.meta.url).href,
        left: '7160px',
        top: '2620px',
        width: '640px',
        height: '360px',
      },
      {
        cls: 'ag-bamboo-pier-noposts',
        url: new URL('./assets/bamboo-pier-noposts-patch.webp?v=map-batch2-20261227-1', import.meta.url).href,
        left: '7520px',
        top: '2950px',
        width: '640px',
        height: '360px',
      },
      {
        cls: 'ag-wisdom-waterfall-nopost',
        url: new URL('./assets/wisdom-waterfall-nopost-patch.webp?v=map-batch2-20261227-1', import.meta.url).href,
        left: '10360px',
        top: '2500px',
        width: '360px',
        height: '270px',
      },
      {
        cls: 'ag-wisdom-twelve-court-12spokes',
        url: new URL('./assets/wisdom-twelve-court-12spokes-patch.webp?v=map-batch2-20261227-1', import.meta.url).href,
        left: '9440px',
        top: '2720px',
        width: '540px',
        height: '360px',
      },
    ];
    stage.style.backgroundImage = `url("${uniformOceanUrl}")`;
    stage.style.backgroundRepeat = 'repeat';
    stage.style.backgroundColor = '#0d5a8a';
    stageOceanActive = true;
    const artRoot = world?.querySelector?.('.continuous-art');
    if (artRoot) {
      artRoot.style.backgroundImage = 'none';
      artRoot.style.backgroundColor = 'transparent';
      for (const spec of visualPatches) {
        const patch = document.createElement('img');
        patch.className = spec.cls;
        patch.src = spec.url;
        patch.alt = '';
        patch.draggable = false;
        patch.decoding = 'async';
        Object.assign(patch.style, {
          position: 'absolute',
          left: spec.left,
          top: spec.top,
          width: spec.width,
          height: spec.height,
          pointerEvents: 'none',
          zIndex: '2',
        });
        artRoot.append(patch);
      }
      // Keep the 4 crisp original Sand Sea bronze mirror cutouts layered cleanly
      // above the full-height seamless sandsea-seam patch (still beneath actor & foreground occluders).
      const mirrorLayer = artRoot.querySelector('.sandsea-half-mirrors');
      if (mirrorLayer?.parentElement) {
        mirrorLayer.parentElement.style.zIndex = '3';
        mirrorLayer.style.zIndex = '3';
      }
      // Trim only the two unused sky-cloud corners at the top edge of sandsea
      // mainland (atlas x=2588..2748 and x=4529..4679, y=1901..1956) so retired
      // ocean-context windows never expose sky slivers above the coastal rocks.
      const sandseaPiece = artRoot.querySelector('.continuous-piece[data-region="sandsea"]');
      if (sandseaPiece) {
        sandseaPiece.style.clipPath = 'polygon(0px 46px, 160px 46px, 210px 0px, 1890px 0px, 1940px 56px, 100% 56px, 100% 100%, 0% 100%)';
      }
    }

    // Expose the common sea only inside reviewed native water contexts. The
    // prepared land, surf, dock pixels and registration stay intact.
    oceanContexts = applyOceanContextMasks({ worldHost: world });
    if (typeof artwork?.applyCanvasOceanOverrides === 'function' && document.documentElement.dataset.agCanvasWorld === '1') {
      await artwork.applyCanvasOceanOverrides({
        oceanUrl: uniformOceanUrl,
        maskSpecs: OCEAN_CONTEXT_RECORDS.map(record => ({
          id: record.id,
          nativeSize: record.nativeSize,
          maskCanvas: buildOceanContextMaskCanvas(document, record, 320),
        })),
        pieceClips: {
          sandsea: [
            [0, 46], [160, 46], [210, 0], [1890, 0],
            [1940, 56], ['100%', 56], ['100%', '100%'], [0, '100%'],
          ],
        },
      });
    }
    if (disposed) return;

    // Hide retired/ghost foreground occluders that sat over repainted earth roads, replaced bridges, removed coastal trees, or loose roof polygons
    const ghostOccluderSelectors = [
      '[data-occluder^="bamboo:wood-bridge-near-rail-"]',
      '[data-occluder^="bamboo:stream-stone-bridge-near-"]',
      '[data-occluder="bamboo:stream-boardwalk-near-post-west"]',
      '[data-occluder="bamboo:stream-boardwalk-near-post-east"]',
      '[data-occluder^="effort:west-stone-bridge-"]',
      '[data-occluder="effort:right-north-shop-roof"]',
      '[data-occluder="effort:right-middle-small-roof"]',
      '[data-occluder="effort:right-front-main-roof"]',
      '[data-occluder="effort:right-north-gold-awning"]',
      '[data-occluder="effort:porch-right-gold-west"]',
      '[data-occluder="effort:porch-right-gold-east"]',
      '[data-occluder="effort:left-bathhouse-roof"]',
      '[data-occluder="effort:left-north-shop-roof"]',
      '[data-occluder="fjord:lighthouse-tower"]',
      '[data-occluder="fjord:lighthouse-west-pine-trunk"]',
      '[data-occluder="fjord:lighthouse-west-pine-crown"]',
      '[data-occluder="fjord:near-pavilion-layered-roof"]',
      '[data-occluder="fjord:near-coastal-pine-crown"]',
      '[data-occluder="fjord:far-moored-sailing-boat"]',
      '[data-occluder="fjord:far-quay-open-rail-1"]',
      '[data-occluder="fjord:far-quay-open-rail-2"]',
      '[data-occluder^="fjord:far-coastal-wall-"]',
      '[data-occluder^="wisdom:court-stela-"]',
    ];
    for (const sel of ghostOccluderSelectors) {
      for (const el of world.querySelectorAll(sel)) {
        el.style.display = 'none';
      }
    }

    // Mount pixel-exact depth-sorted foreground occluders so kitten & boat pass naturally BEHIND roadside trees, bollards, dock posts, quay seawall & pavilion roof.
    // Note: Fjord lighthouse was compacted below the coastal reef line (y >= 2335) with zero land behind it, so no tall tower occluder is needed over navigable water.
    const foregroundOccluders = [
      {
        id: 'ag-occ-bamboo-dock-posts',
        url: new URL('./assets/occ-bamboo-dock-posts.webp?v=map-batch2-20261227-1', import.meta.url).href,
        left: 7428,
        top: 3070,
        width: 70,
        height: 174,
        footPixel: { x: 7460, y: 3255 },
      },
      {
        id: 'ag-occ-wisdom-wheel-bollard',
        url: new URL('./assets/occ-wisdom-wheel-bollard.webp', import.meta.url).href,
        left: 9774,
        top: 3094,
        width: 54,
        height: 98,
        footPixel: { x: 9801, y: 3176 },
      },
      {
        id: 'ag-occ-wisdom-junction-tree',
        url: new URL('./assets/occ-wisdom-junction-tree.webp', import.meta.url).href,
        left: 10406,
        top: 3060,
        width: 224,
        height: 236,
        footPixel: { x: 10515, y: 3260 },
      },
      {
        id: 'ag-occ-wisdom-junction-bollard',
        url: new URL('./assets/occ-wisdom-junction-bollard.webp', import.meta.url).href,
        left: 10619,
        top: 3075,
        width: 49,
        height: 93,
        footPixel: { x: 10644, y: 3156 },
      },
      {
        id: 'ag-occ-fjord-quay-parapet',
        url: new URL('./assets/occ-fjord-quay-parapet.webp', import.meta.url).href,
        left: 524,
        top: 2095,
        width: 516,
        height: 97,
        footPixel: { x: 760, y: 2158 },
      },
      {
        id: 'ag-occ-fjord-pavilion-roof',
        url: new URL('./assets/occ-fjord-pavilion-roof.webp', import.meta.url).href,
        left: 1722.5,
        top: 2190,
        width: 420,
        height: 132.5,
        footPixel: { x: 1975, y: 2393.75 },
        baseHeight: 0.425,
      },
    ];
    for (const occ of foregroundOccluders) {
      const foot = terrain.pixelToWorld(occ.footPixel, occ.baseHeight ?? 0);
      const img = document.createElement('img');
      img.className = 'ag-fg-occluder';
      img.dataset.agOccluder = occ.id;
      img.src = occ.url;
      img.alt = '';
      img.draggable = false;
      img.decoding = 'async';
      img.setAttribute('aria-hidden', 'true');
      Object.assign(img.style, {
        position: 'absolute',
        left: `${occ.left}px`,
        top: `${occ.top}px`,
        width: `${occ.width}px`,
        height: `${occ.height}px`,
        pointerEvents: 'none',
        zIndex: '1',
      });
      world.append(img);
      decorations.push({
        id: occ.id,
        element: img,
        depth: foot.z * projection.cos + foot.y * projection.sin,
        visible: () => true,
      });
    }
    buildWorldCullIndex();

    // Sandsea companions (Sloth & Restlessness)
    const companions = [
      ['sloth', 'hindrance_sloth', 758, 520, 72, 70.5],
      ['restlessness', 'hindrance_restlessness', 930, 546, 65, 63.6],
    ].map(([id, key, x, y, width, height]) => ({
      id,
      markup: renderSprite(key),
      foot: sourceToAtlas('sandsea', { x: x * 1.25, y: y * 1.25 }),
      baseHeight: sandseaHeightAtNativeY(y),
      width: width * 1.25,
      height: height * 1.25,
      visible: prog => prog.currentBookId === 'mindfulness' && !storyStore.hasSeen('mindfulness.enter.01'),
    }));

    for (const d of companions) {
      const foot = terrain.pixelToWorld(d.foot, d.baseHeight ?? 0);
      const p = projection.project(foot);
      const el = document.createElement('div');
      el.className = 'region-companion';
      el.dataset.regionCompanion = d.id;
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = d.markup;
      Object.assign(el.style, { left: p.x + 'px', top: p.y + 'px', width: d.width + 'px', height: d.height + 'px' });
      world.append(el);
      decorations.push({ ...d, element: el, depth: foot.z * projection.cos + foot.y * projection.sin });
    }

    // Landmark plaques
    for (const m of entities().filter(item => !item.manualHidden)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'wisdom-label ag-label';
      b.dataset.landmark = m.id;
      b.addEventListener('mousedown', ev => ev.preventDefault());
      b.addEventListener('click', ev => {
        ev.stopPropagation();
        stage.scrollLeft = 0;
        stage.scrollTop = 0;
        handleLandmarkClick(m, b);
      });
      $('#wisdom-labels').append(b);
      labels.set(m.id, b);
    }

    const initial = resolveInitialPosition();
    Object.assign(position, initial.point);
    let initialYaw = initial.yaw;
    if (
      terrain.isSailing?.(position) &&
      !terrain.isWalkable(position.x, position.z, C.footRadius, { boatYaw: initialYaw })
    ) {
      const hull = terrain.sample(position.x, position.z, { radius: C.footRadius });
      if (Number.isFinite(hull.hullYaw)) initialYaw = hull.hullYaw;
    }

    const travellerOptions = () => ({
      host: actorScaleWrap || actor,
      projection,
      heightAt: (x, z) => terrain.heightAt(x, z) ?? position.y,
      initialPosition: position,
      initialYaw,
      phone: innerWidth < 650,
      maxPixelRatio: 2,
    });

    traveller = createStorybookTraveller(THREE, travellerOptions(), { terrain, scene: C });

    if (traveller.isWebGL !== false) {
      traveller.element.addEventListener('webglcontextlost', e => {
        e.preventDefault();
        if (disposed) return;
        try {
          const prevYaw = traveller.getYaw?.() ?? initialYaw;
          traveller.dispose?.();
          traveller = createStorybookTraveller(
            THREE,
            { ...travellerOptions(), initialPosition: { ...position }, initialYaw: prevYaw },
            { terrain, scene: C, force2D: true },
          );
          const tsNow = performance.now();
          traveller.update({ position, distance: 0, moving: false, dt: 0, now: tsNow, displayScale: view.scale, teleport: true, yaw: prevYaw });
          traveller.render(tsNow);
        } catch (fallbackErr) {
          console.error(fallbackErr);
          onError?.('小貓暫時無法顯示，請重新載入。');
        }
      });
    }

    // 1-Tap contextual dock transfer pill (both boarding on land & disembarking from boat)
    const dockBtn = $('#ag-dock-action');
    const dockBtnLabel = $('#ag-dock-action-label');
    let activeDockLink = null;

    function resolveDockTransferLink({ dockId = null, unrestricted = false } = {}) {
      if (!Array.isArray(terrain.transportLinks)) return null;
      const sailing = terrain.isSailing(position);
      const wantFrom = sailing ? 'boat' : 'walk';
      const wantTo = sailing ? 'walk' : 'boat';
      const maxFrom = sailing ? 9.0 : 7.5;
      const maxTo = sailing ? 9.5 : 9.0;
      let best = null;
      for (const link of terrain.transportLinks) {
        if (link.modeFrom !== wantFrom || link.modeTo !== wantTo) continue;
        if (dockId && link.dockId !== dockId) continue;
        const dFrom = Math.hypot(position.x - link.from.x, position.z - link.from.z);
        const dTo = Math.hypot(position.x - link.to.x, position.z - link.to.z);
        if (!unrestricted && dFrom > maxFrom && dTo > maxTo) continue;
        if (!terrain.validTransportLink?.(link)) continue;
        const score = Math.min(dFrom, dTo);
        if (!best || score < best.score) best = { link, score };
      }
      return best?.link || null;
    }

    function executeDockTransfer(link) {
      if (!canControl() || !link || !terrain.validTransportLink?.(link)) return false;
      audioFx.unlock();
      audioFx.playSoftUi();
      cancelAuto();
      const target = link.to;
      Object.assign(position, { x: target.x, z: target.z, y: terrain.heightAt(target.x, target.z) ?? target.y ?? 0 });
      traveller.update({ position, distance: 0, moving: false, dt: 0, now: performance.now(), displayScale: view.scale, teleport: true, yaw: link.yaw });
      updateActorContrastMode();
      updateView();
      updatePrimaryCta();
      placeActor();
      updateDockActionPill();
      savePosition();
      toast(link.modeTo === 'boat'
        ? '小貓已登船出海，可點擊海面航行。'
        : '小貓已靠岸下船，可自由步行探索。');
      return true;
    }

    function updateDockActionPill() {
      if (!dockBtn) return;
      activeDockLink = !autoWalk && canControl() ? resolveDockTransferLink() : null;
      dockBtn.hidden = !activeDockLink;
      if (activeDockLink && dockBtnLabel) {
        const dockInfo = (terrain.boardingAreas || []).find(d => d.id === activeDockLink.dockId);
        const boarding = activeDockLink.modeTo === 'boat';
        dockBtnLabel.textContent = dockInfo?.label
          ? t(boarding ? '登船出海（{label}）' : '靠岸下船（{label}）', { label: t(dockInfo.label) })
          : t(boarding ? '登船出海' : '靠岸下船');
      }
    }

    dockBtn?.addEventListener('click', () => {
      executeDockTransfer(activeDockLink);
    });

    view.scale = defaultScale();
    updateActorContrastMode();
    updateView();
    updateDecorations();
    updatePrimaryCta();
    placeActor();
    placeLabels();

    const now = performance.now();
    traveller.update({ position, distance: 0, moving: false, dt: 0, now, displayScale: view.scale });
    traveller.render(now);

    ready = true;
    refreshDockActionPill = updateDockActionPill;
    findDockTransferLink = resolveDockTransferLink;
    performDockTransfer = executeDockTransfer;
    updateDockActionPill();
    $('#wisdom-loading').hidden = true;
    document.body.dataset.agWorldState = 'ready';
    onReady?.();

    window.SutraZenAntigravityWorld = Object.freeze({
      getState: () => ({
        ready,
        interactive,
        moving,
        blocked,
        totalDistance,
        position: { ...position },
        projectedFoot: projection.project(position),
        view: { ...view },
        selected,
        currentBookId: progress.currentBookId,
        currentLandmarkId: progress.currentLandmarkId,
        completedIds: progress.completedIds,
        transport: terrain.isSailing(position) ? 'boat' : terrain.isChariot?.(position) ? 'chariot' : 'walk',
        speed: movementSpeed(),
        modelStyle: traveller?.getModelStyle?.() || 'storybook',
        renderer: traveller?.inspect?.()?.renderer || (traveller?.isWebGL === false ? 'canvas2d' : 'webgl'),
        joystickVisible: !stickWrap?.hidden,
        overviewOpen: Boolean(overview?.open),
        oceanContexts: oceanContexts?.inspect?.() || null,
        dockActionVisible: Boolean(dockBtn && !dockBtn.hidden),
        ctaText: ctaButton?.textContent?.trim() || '',
        secondaryCtaVisible: Boolean(secondaryCtaButton && !secondaryCtaButton.hidden),
        secondaryCtaText: secondaryCtaButton && !secondaryCtaButton.hidden ? secondaryCtaButton.textContent.trim() : '',
        autoWalk: {
          active: Boolean(autoWalk),
          planning: autoPlanning,
          targetLabel: autoWalk?.targetLabel || null,
        },
        landmarks: DISPLAY_LANDMARKS.map(m => ({
          id: m.id,
          label: m.label,
          bookId: m.bookId,
          access: logicalAccess(m.id),
          near: isNear(m.id),
          point: pointFor(m.id),
        })),
      }),
      openOverview,
      walkToLandmark,
    });

    function tick(ts) {
      if (disposed || navigating) return;
      if (document.hidden || document.body.hasAttribute('data-game-view') || document.querySelector('dialog[open]')) {
        lastTime = 0;
        frame = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(0.05, Math.max(0, lastTime ? (ts - lastTime) / 1000 : 0));
      lastTime = ts;
      let distance = 0;
      let steeringHeading;
      let transportTransition = null;
      const ctrl = canControl();
      const c = ctrl ? inputVector() : { x: 0, z: 0, magnitude: 0 };

      if (ctrl && c.magnitude > 0.001) {
        if (autoWalk || autoPlanning) cancelAuto();
        const speed = movementSpeed();
        const delta = { x: c.x * speed * dt, z: c.z * speed * dt };
        const intended = { x: position.x + delta.x, z: position.z + delta.z };
        const candidateTransition =
          dt > 0 ? terrain.transportTransition?.(position, intended, { yaw: traveller.getYaw?.() }) ?? null : null;
        // When sailing manually, require deliberate straight-in intent toward the quay (dot >= 0.86 & close to pier)
        // so sailing horizontally through the narrow 淨信峽灣 harbor channel past 六念燈塔 never accidentally yanks ashore.
        // Likewise, when walking manually along a quay road (e.g. heading west from 三十七道品海陸港 toward 八正道半島),
        // require pushing straight toward the water (dot >= 0.92 against pier normal) at the shore edge so walking left/right
        // never accidentally boards the boat. (1-tap 登船出海 button & click-to-sail autoWalk remain instant.)
        if (candidateTransition && candidateTransition.modeFrom === 'boat' && candidateTransition.modeTo === 'walk') {
          const lx = candidateTransition.to.x - position.x;
          const lz = candidateTransition.to.z - position.z;
          const ldist = Math.hypot(lx, lz);
          const dlen = Math.hypot(delta.x, delta.z) || 1;
          const align = ldist > 1e-6 ? (delta.x * lx + delta.z * lz) / (dlen * ldist) : 0;
          if (align >= 0.86 && ldist <= 5.4) {
            transportTransition = candidateTransition;
          }
        } else if (candidateTransition && candidateTransition.modeFrom === 'walk' && candidateTransition.modeTo === 'boat') {
          const dlen = Math.hypot(delta.x, delta.z) || 1;
          const nx = candidateTransition.normal?.x ?? 0;
          const nz = candidateTransition.normal?.z ?? 1;
          const nlen = Math.hypot(nx, nz) || 1;
          const align = (delta.x * nx + delta.z * nz) / (dlen * nlen);
          if (align >= 0.92) {
            const landProbe = solveBoatAssistedMotion(position, delta, dt);
            const movedDist = Math.hypot(landProbe.step.x - position.x, landProbe.step.z - position.z);
            if (landProbe.step.blocked || movedDist < dlen * 0.25) {
              transportTransition = candidateTransition;
            }
          }
        } else {
          transportTransition = candidateTransition;
        }
        if (transportTransition) {
          Object.assign(position, transportTransition.to);
          blocked = false;
        } else {
          const { step, heading } = solveBoatAssistedMotion(position, delta, dt);
          blocked = step.blocked;
          distance = Math.hypot(step.x - position.x, step.z - position.z);
          if (distance > 1e-8 && terrain.isSailing(step)) {
            steeringHeading = heading;
          }
          if (distance > 1e-8) {
            Object.assign(position, { x: step.x, z: step.z, y: step.height });
            totalDistance += distance;
          } else if (step.lockedLandmark && ts > toastUntil) {
            audioFx.playLandmarkLocked();
            toast(() => lockedMessage(step.lockedLandmark), { tone: 'locked' });
          }
        }
      } else if (ctrl && autoWalk) {
        const goal = autoWalk.waypoints[autoWalk.index];
        const dx = goal.x - position.x;
        const dz = goal.z - position.z;
        const step = navigation.step(position, goal, dt, {
          speed: movementSpeed(),
          ...boatMotionOptions(dx, dz, dt),
        });
        transportTransition = step.transportTransition ?? null;
        distance = transportTransition ? 0 : Math.hypot(step.position.x - position.x, step.position.z - position.z);
        blocked = step.blocked;
        let arrived = step.arrived;
        if (distance > 1e-8 && terrain.isSailing(step.position)) {
          steeringHeading = Number.isFinite(step.heldBoatYaw) ? step.heldBoatYaw : Math.atan2(dx, dz);
        }

        // Boat stall assist during autoWalk: glide smoothly around tight harbor piers or complete nearby dock transfer.
        if (!transportTransition && !arrived && distance < 1e-7 && terrain.isSailing(position)) {
          if (goal.transportTransition && Math.hypot(dx, dz) < 5.5) {
            const tr = goal.transportTransition;
            transportTransition = tr;
            Object.assign(position, { x: tr.to.x, z: tr.to.z, y: terrain.heightAt(tr.to.x, tr.to.z) ?? tr.to.y ?? 0 });
            arrived = true;
            blocked = false;
          } else {
            const lookahead = autoWalk.waypoints[Math.min(autoWalk.index + 2, autoWalk.waypoints.length - 1)] || goal;
            const lx = lookahead.x - position.x;
            const lz = lookahead.z - position.z;
            const ldist = Math.hypot(lx, lz);
            if (ldist > 1e-5) {
              const travel = Math.min(movementSpeed() * dt, ldist);
              const assisted = solveBoatAssistedMotion(
                position,
                { x: (lx / ldist) * travel, z: (lz / ldist) * travel },
                dt,
              );
              const adist = Math.hypot(assisted.step.x - position.x, assisted.step.z - position.z);
              if (adist > 1e-7) {
                Object.assign(position, { x: assisted.step.x, z: assisted.step.z, y: assisted.step.height });
                distance = adist;
                steeringHeading = assisted.heading;
                blocked = false;
                if (Math.hypot(goal.x - position.x, goal.z - position.z) < 0.75) {
                  arrived = true;
                }
              }
            }
          }
        } else {
          Object.assign(position, step.position);
        }

        totalDistance += distance;
        if (arrived) {
          autoWalk.index++;
          autoWalk.stuck = 0;
          if (autoWalk.index >= autoWalk.waypoints.length) {
            const arrivedCb = autoWalk.onArrived;
            autoWalk = null;
            updatePrimaryCta();
            savePosition();
            arrivedCb?.();
          }
        } else {
          autoWalk.stuck = distance < 1e-7 ? autoWalk.stuck + dt : 0;
          if (autoWalk.stuck > 1.1) {
            cancelAuto();
            toast('前方路況稍窄，請點擊鄰近路面或使用方向鍵微調。', { tone: 'warn' });
          }
        }
      } else {
        blocked = false;
      }

      moving = distance > 1e-8;
      traveller.update({
        position,
        distance,
        moving,
        dt,
        now: ts,
        displayScale: view.scale,
        ...(transportTransition
          ? { teleport: true, yaw: transportTransition.yaw }
          : Number.isFinite(steeringHeading)
            ? { heading: steeringHeading }
            : {}),
      });
      if (moving || transportTransition) {
        updateView();
        updatePrimaryCta();
        placeActor();
        updateDockActionPill();
      } else if (wasMoving) {
        updateView();
        placeActor();
        updateDockActionPill();
      }
      wasMoving = moving;
      traveller.render(ts);

      if (toastUntil && ts > toastUntil) {
        statusToast.hidden = true;
        toastUntil = 0;
      }
      if (transportTransition || (moving && ts - lastSave > 1500)) {
        savePosition();
        lastSave = ts;
      }
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
  }
  let wasMoving = false;

  const stopLocale = onLocaleChange(() => {
    if (disposed) return;
    lastUIAt = -Infinity;
    const stick = $('#wisdom-stick [aria-label]');
    if (stick) {
      stick.setAttribute('aria-label', t('拖曳圓盤行走，也可點擊路面或使用方向鍵、W A S D。'));
      stick.setAttribute('aria-roledescription', t('移動搖桿'));
    }
    if (activeToast && statusToast && !statusToast.hidden) statusToast.textContent = toastText(activeToast);
    if (ready) {
      updateDecorations();
      updatePrimaryCta();
      refreshDockActionPill();
      localizeArtworkLabels();
      if (overview?.open) {
        const scrolls = [...overview.querySelectorAll('.ag-scroll-canvas,.ag-mobile-map,.ag-overview__body')].map(node => [node.className, node.scrollLeft, node.scrollTop]);
        renderOverview();
        for (const [className, left, top] of scrolls) for (const node of overview.querySelectorAll('.ag-scroll-canvas,.ag-mobile-map,.ag-overview__body')) if (node.className === className) { node.scrollLeft = left; node.scrollTop = top; }
      }
    }
  });

  preloadAndStart().catch(err => {
    console.error(err);
    onError?.('繪本世界暫時無法載入，請重新整理再試。');
  });

  function snapToBook(bookId) {
    const lmId = PRIMARY_BOOK_LANDMARK[bookId];
    if (!lmId || !ready || disposed) return false;
    stop();
    selected = lmId;
    const target = pointFor(lmId);
    if (!target) return false;
    Object.assign(position, { x: target.x, z: target.z, y: terrain.heightAt(target.x, target.z) ?? target.y ?? 0 });
    const now = performance.now();
    traveller?.update({ position, distance: 0, moving: false, dt: 0, now, displayScale: view.scale, teleport: true, yaw: 0.22 });
    traveller?.render(now);
    updateActorContrastMode();
    refreshProgress();
    placeActor();
    refreshDockActionPill();
    savePosition();
    return true;
  }

  return Object.freeze({
    setInteractive(next) {
      interactive = Boolean(next);
      if (!interactive) stop();
      if (ready) {
        updatePrimaryCta();
        updateView();
        placeActor();
        refreshDockActionPill();
      }
    },
    refreshProgress,
    syncViewport: scheduleViewportSync,
    snapToBook,
    openOverview,
    playLampLightingCeremony,
    walkToLandmark,
    savePosition,
    toast,
    get isReady() {
      return ready;
    },
    dispose() {
      disposed = true;
      stopLocale();
      stop();
      clearViewportSettleTimers();
      cancelAnimationFrame(frame);
      stageResizeObserver.disconnect();
      overviewResizeObserver.disconnect();
      scrollOverview?.destroy();
      oceanContexts?.dispose?.();
      artwork?.dispose?.();
      traveller?.dispose?.();
    },
  });
}
