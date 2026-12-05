// Upgraded 2.5D Continuous World controller for game_antigravity.
// Reuses the canonical continuous terrain, artwork, navigation, boat/kitten
// renderer, and local saves without modifying game25D/ or play/.
import * as THREE from 'three';
import { store } from '../play/collection/store.js?v=joy-walk-game-1';
import { CATALOG } from '../play/collection/catalog.js?v=joy-walk-game-1';
import { routeOrder, FINAL_BOOK_ID } from '../play/route/data.js?v=joy-walk-game-1';
import { getGameBookAccess, isFinalGameBookRevealed } from '../play/route/eligibility.js?v=joy-walk-game-1';
import { PRIMARY_BOOK_LANDMARK } from '../play/worldmap-v4/data.js?v=joy-walk-game-1';
import { storyStore } from '../play/story/store.js?v=joy-walk-game-1';
import { pendingStory } from '../play/story/pending.js?v=joy-walk-game-1';
import { ENDING_FINISHED_ID } from '../play/story/flow.js?v=joy-walk-game-1';
import { renderSprite } from '../play/city/modules/scene.js?v=joy-walk-game-1';
import { createJoystick } from '../game3D/joystick.js?v=joy-walk-world-1';
import { createPaintedProjection } from '../game25D/painted-traveller.js?v=title-north-books-1';
import { getLiveWorldProgress } from '../game25D/world/progression.js?v=title-north-books-1';
import { REGIONAL_LANDMARKS } from '../game25D/regions.js?v=title-north-books-1';
import { CONTINUOUS_SCENE as C, REGION_IDS, sourceToAtlas } from '../game25D/continuous/layout.js?v=continuous-world-1';
import { createContinuousTerrain } from '../game25D/continuous/terrain.js?v=title-north-books-1';
import { createContinuousNavigation } from '../game25D/continuous/navigation.js?v=title-north-books-1';
import { createStorybookTraveller } from './traveller.js';
import { mountContinuousArtwork } from '../game25D/continuous/artwork.js?v=title-north-books-1';
import { migrateNorthseaPosition } from '../game25D/northsea/position-migration.js?v=northern-sea-row-2';
import { getArrivalRegionYaw, getSavedRegionYaw } from '../game25D/arrival-facing.js?v=region-continuity-1';
import { NORTHSEA_CHART } from '../game25D/northsea/layout.js?v=northern-sea-row-2';
import { sandseaHeightAtNativeY } from '../game25D/sandsea/geography.js?v=half-mirrors-1';
import { NORTHSEA_BOAT_FOOTPRINT } from '../game25D/northsea/boat-model.js?v=title-north-books-1';
import { createContinuousDisplayLandmarks, withContinuousDisplayAccess } from '../game25D/continuous/display-landmarks.js?v=title-north-books-1';
import { getCoveredRegionView } from '../game25D/region-camera.js?v=faith-fjord-1';
import { getRegionExitLabelPlacement } from '../game25D/region-wayfinding.js?v=edge-wayfinding-1';
import { audioFx } from './audio-fx.js';
import { loadPrefs } from './prefs.js';

const POSITION_KEY = 'sutrazen.play.continuous-position.v1';
const BOOKS_BY_ID = new Map(CATALOG.map(b => [b.id, b]));
const DISPLAY_LANDMARKS = createContinuousDisplayLandmarks(REGIONAL_LANDMARKS).map(m =>
  m.id === 'faculties_overview' ? { ...m, manualHidden: true } : m,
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
  let refreshDockActionPill = () => {};

  const accessIdFor = id => {
    const m = DISPLAY_LANDMARKS.find(item => item.id === id);
    return m?.accessLandmarkId || m?.alias || id;
  };

  const terrain = withContinuousDisplayAccess(
    createContinuousTerrain({
      isRegionOpen: id => progress.canEnter(accessIdFor(id)),
      isGateOpen: id => progress.canEnter(accessIdFor(id)),
    }),
  );
  const projection = createPaintedProjection(C.projection);
  const navigation = createContinuousNavigation(terrain);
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
            label: '六門城池',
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
    return m.label;
  }

  function revealedLabel(m, access) {
    return access.revealed || m.alwaysNamed === true ? displayLabel(m) : '尚未揭曉';
  }

  function lockedMessage(id) {
    const m = entity(id);
    const access = logicalAccess(id);
    const currentBook = progress.currentBookId ? BOOKS_BY_ID.get(progress.currentBookId) : null;
    if (!m) return '此處尚未開放。';
    if (!access.revealed && m.bookId === FINAL_BOOK_ID) {
      return '「尚未揭曉」：完成前十三本繪本後，此處的迷霧才會散去。';
    }
    if (currentBook) {
      return `「${m.label}」尚未開放，請先完成目前主線《${currentBook.title}》。`;
    }
    return progress.lockedReason(accessIdFor(id)) || '此處尚未開放。';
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

  function toast(message, { tone = 'info', duration = 3200 } = {}) {
    if (!statusToast) return;
    statusToast.textContent = message;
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
    label: '拖曳圓盤行走，也可點擊路面或使用方向鍵、W A S D。',
  });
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
    const speed = terrain.speedAt(position);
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
    return stage.clientWidth < 650 ? 1.32 : Math.max(0.92, Math.min(1.28, (stage.clientHeight / C.height) * 1.25));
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
    view.width = width;
    view.height = height;
    const box = stage.getBoundingClientRect();
    const obstacles = [...document.querySelectorAll('#ag-stick-wrap:not([hidden]),.ag-top-left,.ag-top-right,#ag-primary-cta')]
      .filter(el => el.getClientRects().length)
      .map(el => {
        const r = el.getBoundingClientRect();
        return { left: r.left - box.left, right: r.right - box.left, top: r.top - box.top, bottom: r.bottom - box.top };
      });
    const next = getCoveredRegionView({
      width: view.width,
      height: view.height,
      sceneWidth: C.width,
      sceneHeight: C.height,
      scale: view.scale,
      foot: projection.project(position),
      pixelsPerWorldUnit: C.projection.pixelsPerWorldUnit,
      obstacles,
      footprint: actorFootprint(),
    });
    Object.assign(view, { x: next.x, y: next.y, scale: next.scale });
    world.style.setProperty('--label-scale', String(1 / view.scale));
    world.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.scale})`;
    traveller?.setDisplayScale(view.scale);
    placeLabels();
  }

  function updateActorContrastMode() {
    const sailing = terrain.isSailing(position);
    const mode = sailing ? 'boat' : 'walk';
    if (mode !== lastTransport) {
      lastTransport = mode;
      actor.dataset.agTransport = mode;
      if (actorScaleWrap) {
        actorScaleWrap.style.setProperty('--ag-actor-scale', sailing ? '1.12' : '1.36');
      }
    }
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
      uiBoxes = [...document.querySelectorAll('.ag-top-left,.ag-top-right,#ag-primary-cta,#ag-stick-wrap:not([hidden])')]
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
    const regionTag = $('.ag-region-tag');
    if (regionTag) {
      const currentRegion = terrain.locate?.(position)?.regionId || 'wisdom';
      regionTag.textContent = `繪本世界・${REGION_TITLES[currentRegion] || '智慧王都'}`;
    }

    const qTitle = $('#quest-title');
    const qCopy = $('#quest-copy');
    const qProgress = $('#ag-hud-progress');
    if (qProgress) qProgress.textContent = `${saved.completed.length} / 14`;
    if (qTitle) {
      qTitle.textContent = questLandmark
        ? `主線：${questLandmark.label}`
        : endingReady()
          ? '終章已開啟'
          : '繪本世界・自由探索';
    }
    if (qCopy) {
      qCopy.textContent = currentBook
        ? `第 ${routeOrder.indexOf(currentBook.id) + 1} 本《${currentBook.title}》・點擊路面即可尋路`
        : endingReady()
          ? '十四本繪本皆已圓滿，可觀看最終結局。'
          : '十四本繪本已圓滿，隨時可自由漫步或複習。';
    }

    if (!ctaButton) return;
    const iconEl = ctaButton.querySelector('.ag-cta__icon');
    const textEl = ctaButton.querySelector('.ag-cta__text');
    const subEl = ctaButton.querySelector('.ag-cta__sub');

    const setCta = ({ icon, text, sub = '', mode = 'gold', action = null, disabled = false }) => {
      ctaAction = action;
      ctaButton.dataset.ctaMode = mode;
      ctaButton.disabled = disabled || !ready || navigating || disposed;
      if (iconEl) iconEl.textContent = icon;
      if (textEl) textEl.textContent = text;
      if (subEl) {
        subEl.textContent = sub;
        subEl.hidden = !sub;
      }
      ctaButton.setAttribute('aria-label', sub ? `${text}（${sub}）` : text);
    };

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
        sub: `前往${targetName}`,
        mode: 'stop',
        action: () => {
          stop();
          toast('已停止移動，可自由探索。');
        },
      });
      return;
    }

    if (nearest) {
      const m = entity(nearest);
      const access = logicalAccess(nearest);
      if (m.kind === 'service' && access.canEnter) {
        setCta({
          icon: '🏰',
          text: '走進六門城池',
          sub: '觀察身心城池的變化',
          mode: 'enter',
          action: () => {
            audioFx.playLandmarkUnlocked();
            savePosition();
            onOpenCity?.();
          },
        });
        return;
      }
      if (m.bookId && access.canEnter) {
        const book = BOOKS_BY_ID.get(m.bookId);
        const bookAccess = getGameBookAccess(m.bookId, saved.completed, saved.positions);
        const verb = bookAccess.canReview ? '複習' : bookAccess.hasBookmark ? '繼續' : '開始';
        setCta({
          icon: bookAccess.canReview ? '📖' : '✦',
          text: `${verb}《${book?.title || m.label}》`,
          sub: m.label,
          mode: 'enter',
          action: () => {
            audioFx.playLandmarkUnlocked();
            savePosition();
            onEnterBook?.(m.bookId);
          },
        });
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
    if (!canControl()) return;
    audioFx.unlock();
    ctaAction?.();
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
      const snappedTarget = terrain.nearestWalkable(target, { radius: C.footRadius, maxRadius: 3.0 });
      if (snappedTarget) {
        target = { x: snappedTarget.x, z: snappedTarget.z, y: snappedTarget.height ?? terrain.heightAt(snappedTarget.x, snappedTarget.z) ?? 0 };
      }
    }

    const direct = navigation.plan(startPos, target);
    if (direct?.waypoints?.length) return direct;

    const sailing = terrain.isSailing(startPos);
    const targetIsLand = !terrain.isSailing(target);

    if (sailing) {
      // 1. Try nearby open water points and nearby dock safeWater anchors (handles boats pinched near piers).
      const candidates = [];
      for (const dock of terrain.boardingAreas || []) {
        if (!dock?.safeWater) continue;
        const d = Math.hypot(dock.safeWater.x - startPos.x, dock.safeWater.z - startPos.z);
        if (d <= 22) candidates.push({ pt: dock.safeWater, dist: d, dock });
      }
      for (const r of [0.9, 1.8, 2.8, 4.2, 6.0]) {
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6;
          const x = startPos.x + Math.cos(a) * r;
          const z = startPos.z + Math.sin(a) * r;
          const s = terrain.sample(x, z, { radius: C.footRadius });
          if (s.walkable && s.transport === 'boat') {
            candidates.push({ pt: { x, y: s.height ?? 0, z }, dist: r, dock: null });
          }
        }
      }
      candidates.sort((a, b) => a.dist - b.dist);

      for (const cand of candidates.slice(0, 14)) {
        const sub = navigation.plan(cand.pt, target);
        if (sub?.waypoints?.length) {
          const lead = interpolateWaypoints(startPos, cand.pt, 0.7);
          return {
            ...sub,
            waypoints: [...lead, ...sub.waypoints],
            distance: cand.dist + (sub.distance || 0),
          };
        }
      }

      // 2. If already right beside a dock and heading to land, disembark via that dock's valid landing link.
      if (targetIsLand && Array.isArray(terrain.transportLinks)) {
        const landingLinks = terrain.transportLinks
          .filter(link => link.modeFrom === 'boat' && link.modeTo === 'walk' && terrain.validTransportLink?.(link))
          .map(link => ({ link, dist: Math.hypot(link.from.x - startPos.x, link.from.z - startPos.z) }))
          .filter(item => item.dist <= 24)
          .sort((a, b) => a.dist - b.dist);

        for (const { link, dist } of landingLinks.slice(0, 4)) {
          const landPlan = navigation.plan(link.to, target);
          if (landPlan?.waypoints?.length) {
            const lead = dist > 0.35 ? interpolateWaypoints(startPos, link.from, 0.7) : [];
            const transitionWp = {
              x: link.to.x,
              y: terrain.heightAt(link.to.x, link.to.z) ?? link.to.y ?? 0,
              z: link.to.z,
              transportTransition: {
                ...link,
                from: { ...link.from, mode: 'boat' },
                to: { ...link.to, mode: 'walk', yaw: link.yaw },
                directionalIntent: true,
              },
            };
            return {
              ...landPlan,
              waypoints: [...lead, transitionWp, ...landPlan.waypoints],
              distance: dist + (landPlan.distance || 0),
            };
          }
        }
      }
    } else {
      // On land: recover gently if standing right on a tight edge/corner.
      const open = terrain.nearestWalkable(startPos, { radius: C.footRadius, maxRadius: 2.6 });
      if (open && !terrain.isSailing(open)) {
        const sub = navigation.plan(open, target);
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
    stop();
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
      toast(lockedMessage(id), { tone: 'locked' });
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
    toast(`小貓正沿路前往「${m.label}」……`);
    beginWalkToPoint(target, {
      targetId: id,
      targetLabel: m.label,
      onArrived: () => {
        audioFx.playArrive();
        selected = id;
        updatePrimaryCta();
        savePosition();
        toast(`已抵達「${m.label}」，點擊右下角按鈕即可進入。`, { tone: 'arrive' });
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
      toast(lockedMessage(m.id), { tone: 'locked', duration: 3800 });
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
    if (e.target.closest('button,a,.sz-joystick,.ag-top-left,.ag-top-right,#ag-primary-cta,#ag-story-host,dialog')) {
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
    if (e.target.closest('button,a,.sz-joystick,.ag-top-left,.ag-top-right,#ag-primary-cta,#ag-story-host,dialog')) return;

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

  // Plan A: 37 Factors of Awakening Practice Map (default) + Live Panoramic Overview tab + 14-Book Timeline
  const dharmaMapHost = $('#ag-dharma-map');
  const panoramaWrap = $('#ag-panorama-wrap');
  const tabDharmaBtn = $('#ag-tab-dharma');
  const tabPanoramaBtn = $('#ag-tab-panorama');
  const overviewTitleEl = $('#ag-overview-title');
  const overviewHintEl = $('#ag-overview-hint');
  let overviewTab = 'dharma';

  const DHARMA_PRACTICE_TIERS = [
    {
      label: '北境之海・五根・五力・七覺支（航海群島與覺支山群）',
      gridClass: 'ag-dharma-tier__grid--north',
      regions: [
        {
          regionId: 'northsea',
          title: '五根・五力群島',
          sub: '信・念・勤・定・慧 五島（對應第 12 本）',
          landmarks: [
            { id: 'faith-root-power', short: '信島・信根信力' },
            { id: 'mindfulness-root-power', short: '念島・念根念力' },
            { id: 'effort-root-power', short: '精進島・勤根勤力' },
            { id: 'concentration-root-power', short: '定島・定根定力' },
            { id: 'wisdom-root-power', short: '慧島・慧根慧力' },
          ],
        },
        {
          regionId: 'northsea',
          title: '七覺支雪峰山群',
          sub: '念・擇法・精進・喜・息・定・捨（對應第 13 本）',
          landmarks: [
            { id: 'mindfulness-awakening', short: '念覺支峰' },
            { id: 'effort-awakening', short: '精進覺支峰' },
            { id: 'concentration-awakening-group', short: '喜・息・定・捨山群' },
            { id: 'discrimination-awakening', short: '擇法覺支峰' },
          ],
        },
      ],
    },
    {
      label: '主大陸・由東向西：四諦基礎 → 禪定止觀 → 四正勤 → 四念處 → 淨信入海',
      gridClass: 'ag-dharma-tier__grid--mainland',
      regions: [
        {
          regionId: 'fjord',
          title: '淨信峽灣',
          sub: '四不壞淨・六念・出海港',
          landmarks: [
            { id: 'confidence_lagoon', short: '四不壞淨港' },
            { id: 'recollection_lighthouse', short: '六念燈塔' },
          ],
        },
        {
          regionId: 'sandsea',
          title: '正念沙海',
          sub: '四念處・破四顛倒',
          landmarks: [
            { id: 'mindfulness_pavilion', short: '四念處綠洲' },
            { id: 'inversion_grove', short: '四顛倒古鏡群' },
          ],
        },
        {
          regionId: 'effort',
          title: '精進平原',
          sub: '四正勤・十善業道',
          landmarks: [
            { id: 'effort_garden', short: '四正勤花田' },
            { id: 'wholesome_lake', short: '十善業道街' },
          ],
        },
        {
          regionId: 'bamboo',
          title: '禪定竹林',
          sub: '安那般那・四如意足・四禪',
          landmarks: [
            { id: 'breathing_grove', short: '安那般那竹徑' },
            { id: 'endeavor_boathouse', short: '四如意足船塢' },
            { id: 'jhana_water_garden', short: '四禪石窟' },
          ],
        },
        {
          regionId: 'wisdom',
          title: '智慧王都',
          sub: '四聖諦・五陰・六處・十二因緣・滅諦',
          landmarks: [
            { id: 'truth_wheel_ruin', short: '法輪遺跡（四諦）' },
            { id: 'aggregates_lake', short: '苦諦五陰湖' },
            { id: 'senses_lake', short: '苦諦六處瀑布' },
            { id: 'dependent_origination_court', short: '十二因緣輪庭' },
            { id: 'fruition_valley', short: '滅諦山花海' },
          ],
        },
      ],
    },
    {
      label: '南境半島・八正道（戒・定・慧貫通全島）',
      gridClass: 'ag-dharma-tier__grid--south',
      regions: [
        {
          regionId: 'peninsula',
          title: '八正道半島 & 道諦驛站',
          sub: '正見・正志・正語・正業・正命・正精進・正念・正定（對應第 5 本）',
          landmarks: [
            { id: 'path_station', short: '道諦八正道驛站' },
            { id: 'path_bridge_wisdom', short: '正見・正志橋' },
            { id: 'path_bridge_concentration', short: '正定橋' },
            { id: 'path_bridge_effort_ethics', short: '正精進・正語・正業・正命廣場' },
            { id: 'path_bridge_mindfulness', short: '正念橋' },
          ],
        },
      ],
    },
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
      overviewTitleEl.textContent = isDharma ? '三十七道品・修行地圖' : '繪本世界・實景全覽';
    }
    if (overviewHintEl) {
      overviewHintEl.textContent = isDharma
        ? '地理分區對應四聖諦與三十七道品七大科；點選已解鎖站點，小貓就會自動沿路前往。'
        : '點擊全覽中的地標或下方 14 本進度軸，即可查看並沿路前往。';
    }
    if (!isDharma) requestAnimationFrame(fitOverviewArt);
  }

  tabDharmaBtn?.addEventListener('click', () => {
    audioFx.playSoftUi();
    setOverviewTab('dharma');
  });
  tabPanoramaBtn?.addEventListener('click', () => {
    audioFx.playSoftUi();
    setOverviewTab('panorama');
  });

  function renderDharmaMap() {
    if (!dharmaMapHost) return;
    const hereRegion = terrain.locate?.(position)?.regionId || 'wisdom';
    dharmaMapHost.replaceChildren();

    for (const tier of DHARMA_PRACTICE_TIERS) {
      const section = document.createElement('section');
      section.className = 'ag-dharma-tier';
      const label = document.createElement('div');
      label.className = 'ag-dharma-tier__label';
      label.textContent = tier.label;
      section.append(label);

      const grid = document.createElement('div');
      grid.className = `ag-dharma-tier__grid ${tier.gridClass}`;

      for (const reg of tier.regions) {
        const card = document.createElement('article');
        const validItems = reg.landmarks.filter(item => entity(item.id));
        const anyDone = validItems.some(item => {
          const m = entity(item.id);
          return Boolean(m?.bookId && logicalAccess(item.id).canReview);
        });
        const anyCurrent = validItems.some(item => accessIdFor(item.id) === progress.currentLandmarkId);
        const isHere = reg.regionId === hereRegion;
        card.className =
          'ag-dharma-region' +
          (anyDone ? ' is-lit' : '') +
          (anyCurrent || isHere ? ' is-current-region' : '');

        const head = document.createElement('div');
        head.className = 'ag-dharma-region__head';
        head.innerHTML =
          `<div><h3 class="ag-dharma-region__title">${reg.title}</h3><p class="ag-dharma-region__sub">${reg.sub}</p></div>` +
          (isHere ? '<span class="ag-dharma-here">小貓在此</span>' : '');
        card.append(head);

        const nodesWrap = document.createElement('div');
        nodesWrap.className = 'ag-dharma-nodes';
        for (const item of validItems) {
          const m = entity(item.id);
          const a = logicalAccess(item.id);
          const isDone = Boolean(m.bookId && a.canReview);
          const isCurrent = accessIdFor(item.id) === progress.currentLandmarkId;
          const revealed = a.revealed || m.alwaysNamed === true;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className =
            'ag-dharma-node' +
            (item.id === mapSelected ? ' is-selected' : '') +
            (isDone ? ' is-done' : '') +
            (isCurrent ? ' is-current' : '') +
            (!a.canEnter ? ' is-locked' : '');
          btn.dataset.dharmaDestination = item.id;
          const icon = isDone ? '✓' : isCurrent ? '★' : a.canEnter ? '✦' : '🔒';
          btn.textContent = `${icon} ${revealed ? item.short : '尚未揭曉'}`;
          btn.addEventListener('click', () => {
            audioFx.playSoftUi();
            mapSelected = item.id;
            renderOverviewSelection();
            if (!a.canEnter) audioFx.playLandmarkLocked();
          });
          nodesWrap.append(btn);
        }
        card.append(nodesWrap);
        grid.append(card);
      }

      section.append(grid);
      dharmaMapHost.append(section);
    }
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
    if (entity(mapSelected)?.overviewHidden) {
      const alias = DISPLAY_LANDMARKS.find(m => !m.overviewHidden && m.sourceLandmarkId === mapSelected);
      if (alias) mapSelected = alias.id;
    }

    const marks = $('#map-marks');
    marks.replaceChildren();
    for (const m of entities().filter(item => !item.overviewHidden)) {
      const anchor = m.displayPixel || projection.project(pointFor(m.id));
      const p = {
        x: anchor.x + (m.overviewDisplayOffset?.x || 0),
        y: anchor.y + (m.overviewDisplayOffset?.y || 0),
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
        (!a.canEnter ? ' is-locked' : '') +
        (m.kind === 'service' ? ' is-service' : '');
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
    for (const node of overview.querySelectorAll('.ag-dharma-node')) {
      node.classList.toggle('is-selected', node.dataset.dharmaDestination === mapSelected);
    }
    const m = entity(mapSelected);
    const a = logicalAccess(mapSelected);
    const placeEl = $('#map-place');
    const copyEl = $('#map-copy');
    const goBtn = $('#map-go');
    const reviewBtn = $('#map-review');
    if (!m) return;

    if (placeEl) placeEl.textContent = a.revealed || m.alwaysNamed === true ? displayLabel(m) : '尚未揭曉的旅程';
    if (copyEl) {
      copyEl.textContent = a.canEnter
        ? m.kind === 'service'
          ? m.copy
          : a.canReview
            ? '此站繪本已讀完，可沿路重遊或直接複習。'
            : '點擊「沿路前往此站」，小貓會沿道路走往這一站。'
        : lockedMessage(mapSelected);
    }
    if (goBtn) {
      goBtn.disabled = !a.canEnter;
      goBtn.textContent = m.kind === 'service' ? '前往六門城池' : '沿路前往此站';
    }
    if (reviewBtn) {
      const canQuickReview = Boolean(m.bookId && a.canReview);
      reviewBtn.hidden = !canQuickReview;
      reviewBtn.textContent = canQuickReview ? `直接複習《${BOOKS_BY_ID.get(m.bookId)?.title || ''}》` : '';
    }
  }

  function renderTimeline() {
    const timeline = $('#ag-timeline-list');
    const summaryEl = $('#ag-timeline-summary');
    if (!timeline) return;
    const saved = store.get();
    const completedSet = new Set(saved.completed);
    const currentId = progress.currentBookId;
    const finalRevealed = isFinalGameBookRevealed(saved.completed);
    if (summaryEl) {
      summaryEl.textContent = `主線進度：已完成 ${saved.completed.length} / 14 本`;
    }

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
        `<span class="ag-timeline-node__title">${revealed ? book.title : '尚未揭曉'}</span>` +
        `<span class="ag-timeline-node__state" aria-hidden="true">${isDone ? '✓' : isCurrent ? '★' : '🔒'}</span>`;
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

  function openOverview() {
    if (!ready || disposed || navigating || isOverlayActive()) return;
    afterOverviewClose = null;
    stop();
    mapSelected = selected;
    setOverviewTab('dharma');
    renderOverview();
    if (!overview.open) overview.showModal();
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
    if (!m?.bookId || !logicalAccess(mapSelected).canReview) return;
    overview.close();
    savePosition();
    onEnterBook?.(m.bookId);
  });
  overview?.addEventListener('close', () => {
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

  function refreshProgress() {
    if (disposed || navigating) return;
    progress = getLiveWorldProgress();
    accessCache.clear();
    updatePortals();
    if (ready) {
      updateDecorations();
      updatePrimaryCta();
      updateView();
      if (overview?.open) renderOverview();
    }
  }

  for (const name of ['sutrazen:collection-progress', 'sutrazen:journey-state']) {
    window.addEventListener(name, refreshProgress);
  }

  const syncViewport = () => {
    lastUIAt = -Infinity;
    if (ready) updateView();
  };
  new ResizeObserver(syncViewport).observe(stage);
  window.visualViewport?.addEventListener('resize', syncViewport);

  // Immediately begin preloading the 2.5D continuous mountain-and-sea world in the background!
  async function preloadAndStart() {
    // Watch #wisdom-loading p mutations triggered by mountContinuousArtwork to report smooth progress.
    const loadingText = $('#wisdom-loading p');
    let progressObserver = null;
    if (loadingText) {
      progressObserver = new MutationObserver(() => {
        const match = loadingText.textContent.match(/(\d+)\s*\/\s*(\d+)/);
        if (match) onLoadProgress?.(Number(match[1]), Number(match[2]));
      });
      progressObserver.observe(loadingText, { childList: true, characterData: true, subtree: true });
    }

    artwork = await mountContinuousArtwork({
      worldHost: world,
      overviewHost: overviewArtHost,
      terrain,
    });
    progressObserver?.disconnect();
    if (disposed) return;

    // Mount local artwork bridge upgrades on both live world and overview copies (never touching game25D/):
    // 1) Narrower Six-Senses Waterfall wooden plank footbridge (Wisdom atlas origin 9397.5, 2251.25; native 190..1010, 155..295)
    // 2) Rail-free Bamboo stream wooden plank bridge (Bamboo atlas origin 7127.5, 2370; native 532..772, 370..515)
    const bridgePatches = [
      {
        cls: 'ag-narrow-waterfall-bridge',
        url: new URL('./assets/wisdom-narrow-bridge-patch.png', import.meta.url).href,
        left: '9635px',
        top: '2445px',
        width: '1025px',
        height: '175px',
      },
      {
        cls: 'ag-railless-bamboo-bridge',
        url: new URL('./assets/bamboo-railless-bridge-patch.png', import.meta.url).href,
        left: '7792.5px',
        top: '2832.5px',
        width: '300px',
        height: '181.25px',
      },
    ];
    for (const host of [world, overviewArtHost]) {
      const artRoot = host?.querySelector?.('.continuous-art');
      if (!artRoot) continue;
      for (const spec of bridgePatches) {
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
    }
    // Remove old Bamboo bridge front-handrail occluder cutouts so they never float over the new rail-free bridge
    for (const oldRail of world.querySelectorAll('[data-occluder^="bamboo:wood-bridge-near-rail-"]')) {
      oldRail.style.display = 'none';
    }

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

    traveller = createStorybookTraveller(
      THREE,
      {
        host: actorScaleWrap || actor,
        projection,
        heightAt: (x, z) => terrain.heightAt(x, z) ?? position.y,
        initialPosition: position,
        initialYaw,
        phone: innerWidth < 650,
        maxPixelRatio: 2,
      },
      { terrain, scene: C, modelStyle: loadPrefs().modelStyle },
    );

    window.addEventListener('sutrazen:ag-prefs', e => {
      if (e.detail?.modelStyle) {
        traveller?.setModelStyle?.(e.detail.modelStyle);
      }
    });

    traveller.element.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      if (!disposed) onError?.('小貓暫時無法顯示，請重新載入。');
    });

    // 1-Tap nearby dock landing pill (prevents accidental disembark when sailing through narrow 淨信峽灣 harbor channel)
    const dockBtn = $('#ag-dock-action');
    const dockBtnLabel = $('#ag-dock-action-label');
    let activeDockLink = null;

    function findNearbyLandingLink() {
      if (!terrain.isSailing(position) || !Array.isArray(terrain.transportLinks)) return null;
      let best = null;
      for (const link of terrain.transportLinks) {
        if (link.modeFrom !== 'boat' || link.modeTo !== 'walk') continue;
        const dFrom = Math.hypot(position.x - link.from.x, position.z - link.from.z);
        const dTo = Math.hypot(position.x - link.to.x, position.z - link.to.z);
        if (dFrom > 9.0 && dTo > 9.5) continue;
        if (!terrain.validTransportLink?.(link)) continue;
        const score = Math.min(dFrom, dTo);
        if (!best || score < best.score) best = { link, score };
      }
      return best?.link || null;
    }

    function updateDockActionPill() {
      if (!dockBtn) return;
      activeDockLink = !autoWalk && canControl() ? findNearbyLandingLink() : null;
      dockBtn.hidden = !activeDockLink;
      if (activeDockLink && dockBtnLabel) {
        const dockInfo = (terrain.boardingAreas || []).find(d => d.id === activeDockLink.dockId);
        dockBtnLabel.textContent = dockInfo?.label ? `靠岸下船（${dockInfo.label}）` : '靠岸下船';
      }
    }

    dockBtn?.addEventListener('click', () => {
      if (!canControl() || !activeDockLink) return;
      audioFx.unlock();
      audioFx.playSoftUi();
      cancelAuto();
      const target = activeDockLink.to;
      Object.assign(position, { x: target.x, z: target.z, y: terrain.heightAt(target.x, target.z) ?? target.y ?? 0 });
      traveller.update({ position, distance: 0, moving: false, dt: 0, now: performance.now(), displayScale: view.scale, teleport: true, yaw: activeDockLink.yaw });
      updateActorContrastMode();
      updateView();
      updatePrimaryCta();
      placeActor();
      updateDockActionPill();
      savePosition();
      toast('小貓已靠岸下船，可自由步行探索。');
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
        transport: terrain.isSailing(position) ? 'boat' : 'walk',
        modelStyle: traveller?.getModelStyle?.() || 'storybook',
        joystickVisible: !stickWrap?.hidden,
        overviewOpen: Boolean(overview?.open),
        dockActionVisible: Boolean(dockBtn && !dockBtn.hidden),
        ctaText: ctaButton?.textContent?.trim() || '',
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
      if (document.hidden) {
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
        if (candidateTransition && candidateTransition.modeFrom === 'boat' && candidateTransition.modeTo === 'walk') {
          const lx = candidateTransition.to.x - position.x;
          const lz = candidateTransition.to.z - position.z;
          const ldist = Math.hypot(lx, lz);
          const dlen = Math.hypot(delta.x, delta.z) || 1;
          const align = ldist > 1e-6 ? (delta.x * lx + delta.z * lz) / (dlen * ldist) : 0;
          if (align >= 0.86 && ldist <= 5.4) {
            transportTransition = candidateTransition;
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
            toast(lockedMessage(step.lockedLandmark), { tone: 'locked' });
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
      }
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

  preloadAndStart().catch(err => {
    console.error(err);
    onError?.('繪本世界暫時無法載入，請重新整理再試。');
  });

  return Object.freeze({
    setInteractive(next) {
      interactive = Boolean(next);
      if (!interactive) stop();
      if (ready) {
        updatePrimaryCta();
        updateView();
        refreshDockActionPill();
      }
    },
    refreshProgress,
    openOverview,
    walkToLandmark,
    savePosition,
    toast,
    get isReady() {
      return ready;
    },
    dispose() {
      disposed = true;
      stop();
      cancelAnimationFrame(frame);
      overviewResizeObserver.disconnect();
      artwork?.dispose?.();
      traveller?.dispose?.();
    },
  });
}
