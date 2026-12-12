// Local walkability & collision refinements for game_antigravity.
// Wraps createContinuousTerrain without modifying game25D/.
// Fixes:
// 1. Wisdom Six-Senses Waterfall east bridgehead gap (smooth uphill passage).
// 2. Wisdom Eightfold Waystation east terrace flowerbed (prevent crossing flowers).
// 3. Peninsula Ethics Plaza (正精進/正語/正業/正命) wide unobstructed crossroad.
// 4. Fjord northwest quay widened promenade after removing the moored sailboat.
// 5. Effort south-road thatched pavilion roof (keep the adjacent wide road open).

function pointInPolygon(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function pointNearRect(x, y, r, pad = 0) {
  return x >= r.minX - pad && x <= r.maxX + pad && y >= r.minY - pad && y <= r.maxY + pad;
}

function buildPoly(id, regionId, points, extra = {}) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of points) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return Object.freeze({ id, regionId, points, bounds: { minX, minY, maxX, maxY }, ...extra });
}

// The local replacement painting has a narrower tread than the canonical
// waterfall floor. Trace its planks and dry bridgeheads, not the water behind
// them. Coordinates are native pixels of wisdom-narrow-bridge-patch.png,
// registered at atlas (9635,2445), scale 1.25, on the existing height .95.
export const WISDOM_BRIDGE_SUPPORT = buildPoly('wisdom-visible-waterfall-bridge', 'wisdom', [
  [0, 25], [38, 37], [74, 58], [685, 58], [713, 57], [745, 67],
  [780, 83], [820, 88], [820, 140], [770, 140], [736, 125],
  [711, 110], [694, 90], [48, 90], [28, 111], [0, 125],
].map(([x, y]) => [9635 + x * 1.25, 2445 + y * 1.25]));
const BRIDGE_FLOOR_IDS = new Set([
  'wisdom-continuous-waterfall-wood', 'wisdom-wood-west-mouth', 'wisdom-wood-east-mouth',
]);
function fitsVisibleBridge(ax, ay, radius) {
  const points = WISDOM_BRIDGE_SUPPORT.points;
  if (!pointInPolygon(ax, ay, points)) return false;
  // Transform the projected foot ellipse back to world X/Z. The minimum
  // distance to every edge gives exact full-circle clearance on this plane.
  const px = ax / 24, py = ay / (24 * Math.SQRT1_2);
  let clearance = Infinity;
  for (let i = 0; i < points.length; i++) {
    const a = points[i], b = points[(i + 1) % points.length];
    const x = a[0] / 24, y = a[1] / (24 * Math.SQRT1_2);
    const dx = (b[0] - a[0]) / 24, dy = (b[1] - a[1]) / (24 * Math.SQRT1_2);
    const t = Math.max(0, Math.min(1, ((px - x) * dx + (py - y) * dy) / (dx * dx + dy * dy)));
    clearance = Math.min(clearance, Math.hypot(px - x - dx * t, py - y - dy * t));
  }
  return clearance + 1e-8 >= Math.max(0, radius);
}

// The small thatched pavilion beside the south road is decoration, not a
// floor. Trace the current prepared Effort painting in its native pixels;
// the north edge leaves the yellow east/west road and its guides untouched.
const EFFORT_ROADSIDE_HUT = buildPoly('effort-roadside-thatched-hut', 'effort', [
  [1379, 447], [1404, 434], [1421, 422], [1468, 430], [1504, 451],
  [1493, 464], [1491, 487], [1442, 500], [1396, 486], [1392, 466], [1378, 457],
].map(([x, y]) => [4858.75 + x * 1.25, 2305 + y * 1.25]), { fullFoot: true });

function footTouchesPolygon(ax, ay, radius, points) {
  if (pointInPolygon(ax, ay, points)) return true;
  const px = ax / 24, py = ay / (24 * Math.SQRT1_2);
  for (let i = 0; i < points.length; i++) {
    const a = points[i], b = points[(i + 1) % points.length];
    const x = a[0] / 24, y = a[1] / (24 * Math.SQRT1_2);
    const dx = (b[0] - a[0]) / 24, dy = (b[1] - a[1]) / (24 * Math.SQRT1_2);
    const t = Math.max(0, Math.min(1, ((px - x) * dx + (py - y) * dy) / (dx * dx + dy * dy)));
    if (Math.hypot(px - x - dx * t, py - y - dy * t) <= radius + 1e-8) return true;
  }
  return false;
}

// Blocked polygons in atlas pixel coordinates (never walkable on foot)
const BLOCKED_POLYGONS = [
  // Wisdom: flowerbed mound east of 道諦八正道驛站 between the upper and lower stairs (clear of east-coast-link)
  buildPoly('wisdom-station-east-flowerbed', 'wisdom', [
    [11288, 2916], [11358, 2872], [11420, 2874],
    [11422, 2935], [11395, 2978], [11328, 2982], [11280, 2964],
  ]),
  // Wisdom: pink flowerbed south of 道諦八正道驛站 (clear of station-south-apron & station-peninsula-link)
  buildPoly('wisdom-station-south-flowerbed', 'wisdom', [
    [10838, 3148], [10975, 3120], [11120, 3114], [11220, 3132], [11220, 3260], [10815, 3260],
  ]),
  // Effort: two-story teahouse roof ridge north rim (clear of plains-main-road & clear-south-main along y~2807-2814)
  buildPoly('effort-teahouse-north-roof', 'effort', [
    [6195, 2872], [6232, 2844], [6304, 2826], [6358, 2826],
    [6420, 2834], [6498, 2875], [6498, 2975], [6142, 2975], [6142, 2935],
  ]),
  EFFORT_ROADSIDE_HUT,
  // Effort: wooden bridge west railing & glowing lantern post south-west of 十善業道街
  buildPoly('effort-bridge-west-railing', 'effort', [
    [5560, 3125], [5688, 3125], [5692, 3240], [5762, 3330], [5762, 3380], [5560, 3380],
  ]),
  // Effort: wooden bridge east railing & glowing lantern post south-east of 十善業道街
  buildPoly('effort-bridge-east-railing', 'effort', [
    [5905, 3145], [6155, 3145], [6155, 3385], [6062, 3385], [5905, 3278],
  ]),
  // Fjord: bright green pine canopy & rocks south-east of 四不壞淨港 (tightly hugs tree/rocks; leaves yellow dirt road open)
  buildPoly('fjord-port-south-pine', 'fjord', [
    [2035, 2520], [2120, 2484], [2195, 2486], [2255, 2525],
    [2325, 2565], [2362, 2605], [2340, 2645], [2390, 2660],
    [2440, 2760], [1810, 2760], [1835, 2655], [1925, 2595],
  ]),
  // Peninsula: red maple tree & grass mound inside the curve north-east of 正見・正志橋 (keep kitten on dirt road)
  buildPoly('peninsula-view-bridge-maple', 'peninsula', [
    [10625, 4315], [10775, 4305], [10838, 4332], [10854, 4368],
    [10834, 4408], [10786, 4436], [10720, 4445], [10625, 4435],
  ]),
  // Peninsula: southern pine tree canopy east of 正念橋
  buildPoly('peninsula-mindfulness-south-pine', 'peninsula', [
    [3760, 4588], [4180, 4588], [4180, 4695], [3760, 4695],
  ]),
  // Peninsula: southern tall golden grass tuft east of 正命
  buildPoly('peninsula-ethics-south-grass', 'peninsula', [
    [6000, 4590], [6480, 4590], [6480, 4680], [6000, 4680],
  ]),
];

// Extra walkable dry-earth support polygons in atlas pixel coordinates
const EXTRA_WALKABLE_POLYGONS = [
  // Wisdom: Six-Senses Waterfall east bridgehead connecting bridge (y~2551) cleanly to earth slope (y~2615)
  buildPoly('wisdom-waterfall-east-bridgehead', 'wisdom', [
    [10475, 2530], [10625, 2530], [10635, 2635], [10485, 2635],
  ], { fixedHeight: 0.95 }),

  // Peninsula: Ethics Plaza wide open earth & grassy flowerbeds (kitten walks naturally across all 4 beds)
  buildPoly('peninsula-ethics-plaza-clear', 'peninsula', [
    [5640, 4416], [6145, 4416], [6145, 4606], [5640, 4606],
  ]),

  // Fjord: widened northwest quay earth promenade after removing the docked sailboat
  buildPoly('fjord-nw-quay-widened', 'fjord', [
    [555, 2112], [670, 2080], [780, 2074], [895, 2086],
    [895, 2146], [780, 2138], [670, 2142], [555, 2168],
  ]),
];

export function createAntigravityTerrain(base) {
  function atlasPoint(x, z) {
    const y = base.heightAt(x, z) ?? 0;
    return base.project({ x, y, z });
  }

  function isInBlockedPatch(ax, ay, padPx, radius) {
    for (const poly of BLOCKED_POLYGONS) {
      if (poly.fullFoot) {
        if (pointNearRect(ax, ay, poly.bounds, radius * 24) && footTouchesPolygon(ax, ay, radius, poly.points)) return poly;
        continue;
      }
      if (!pointNearRect(ax, ay, poly.bounds, padPx)) continue;
      if (pointInPolygon(ax, ay, poly.points)) return poly;
      if (padPx > 0) {
        if (
          pointInPolygon(ax + padPx, ay, poly.points) ||
          pointInPolygon(ax - padPx, ay, poly.points) ||
          pointInPolygon(ax, ay + padPx, poly.points) ||
          pointInPolygon(ax, ay - padPx, poly.points)
        ) {
          return poly;
        }
      }
    }
    return null;
  }

  function findExtraWalkable(ax, ay, padPx) {
    for (const poly of EXTRA_WALKABLE_POLYGONS) {
      if (!pointNearRect(ax, ay, poly.bounds, 0)) continue;
      if (!pointInPolygon(ax, ay, poly.points)) continue;
      if (poly.exclude) {
        let excluded = false;
        for (const ex of poly.exclude) {
          if (!pointNearRect(ax, ay, ex.bounds, padPx)) continue;
          if (
            pointInPolygon(ax, ay, ex.points) ||
            (padPx > 0 && (
              pointInPolygon(ax + padPx, ay, ex.points) ||
              pointInPolygon(ax - padPx, ay, ex.points) ||
              pointInPolygon(ax, ay + padPx, ex.points) ||
              pointInPolygon(ax, ay - padPx, ex.points)
            ))
          ) {
            excluded = true;
            break;
          }
        }
        if (excluded) continue;
      }
      return poly;
    }
    return null;
  }

  function sample(x, z, opts = {}) {
    const raw = base.sample(x, z, opts);
    if (raw.transport === 'boat') return raw;
    const radius = Number.isFinite(opts.radius) ? opts.radius : 0.2;
    const padPx = Math.max(0, radius * 14);
    const px = raw.pixel || atlasPoint(x, z);

    if (BRIDGE_FLOOR_IDS.has(raw.surfaceId) && !fitsVisibleBridge(px.x, px.y, radius)) {
      return { ...raw, walkable: false, blockedReason: 'wisdom-bridge-water' };
    }

    const blocked = isInBlockedPatch(px.x, px.y, padPx, Math.max(0, radius));
    if (blocked) {
      return {
        ...raw,
        walkable: false,
        blockedReason: blocked.id,
      };
    }

    if (!raw.walkable && !raw.lockedLandmark) {
      const extra = findExtraWalkable(px.x, px.y, padPx);
      if (extra) {
        if (extra.id === 'wisdom-waterfall-east-bridgehead' && !fitsVisibleBridge(px.x, px.y, radius)) {
          return { ...raw, walkable: false, blockedReason: 'wisdom-bridge-water' };
        }
        const h = Number.isFinite(extra.fixedHeight)
          ? extra.fixedHeight
          : (Number.isFinite(raw.height) ? raw.height : (base.heightAt(x, z) ?? 0));
        return {
          ...raw,
          walkable: true,
          transport: 'walk',
          height: h,
          y: h,
          blockedReason: null,
          surfaceId: extra.id,
          regionId: raw.regionId || extra.regionId,
        };
      }
    }
    return raw;
  }

  function isWalkable(x, z, radius = 0.2, opts = {}) {
    return sample(x, z, { ...opts, radius }).walkable;
  }

  function solveMotion(start, delta, opts = {}) {
    if (base.isSailing(start)) {
      return base.solveMotion(start, delta, opts);
    }
    const radius = Number.isFinite(opts.radius) ? opts.radius : 0.2;
    const startSample = sample(start.x, start.z, { ...opts, radius });
    if (!startSample.walkable) {
      if (startSample.blockedReason === 'wisdom-bridge-water' || startSample.blockedReason === EFFORT_ROADSIDE_HUT.id) {
        return { ...startSample, x: start.x, z: start.z, blocked: true, slid: false, substeps: 0 };
      }
      return base.solveMotion(start, delta, opts);
    }

    const totalLen = Math.hypot(delta.x, delta.z);
    if (totalLen < 1e-8) {
      return { ...startSample, blocked: false, slid: false, substeps: 0 };
    }

    // Fast path: if neither start nor destination touches our patched boxes, delegate directly to canonical solveMotion
    const pStart = startSample.pixel || atlasPoint(start.x, start.z);
    const pEnd = atlasPoint(start.x + delta.x, start.z + delta.z);
    const bridgeBounds = WISDOM_BRIDGE_SUPPORT.bounds;
    const crossesBridge = Math.max(pStart.x, pEnd.x) >= bridgeBounds.minX - 40 &&
      Math.min(pStart.x, pEnd.x) <= bridgeBounds.maxX + 40 &&
      Math.max(pStart.y, pEnd.y) >= bridgeBounds.minY - 40 &&
      Math.min(pStart.y, pEnd.y) <= bridgeBounds.maxY + 40;
    const hutBounds = EFFORT_ROADSIDE_HUT.bounds;
    const crossesHut = Math.max(pStart.x, pEnd.x) >= hutBounds.minX - 40 &&
      Math.min(pStart.x, pEnd.x) <= hutBounds.maxX + 40 &&
      Math.max(pStart.y, pEnd.y) >= hutBounds.minY - 40 &&
      Math.min(pStart.y, pEnd.y) <= hutBounds.maxY + 40;
    const touchesPatch = crossesBridge || crossesHut || [...BLOCKED_POLYGONS, ...EXTRA_WALKABLE_POLYGONS].some(
      poly => pointNearRect(pStart.x, pStart.y, poly.bounds, 40) || pointNearRect(pEnd.x, pEnd.y, poly.bounds, 40),
    );
    if (!touchesPatch) {
      return base.solveMotion(start, delta, opts);
    }

    // Substepped motion with smooth tangential sliding around patched obstacles/corridors
    const steps = Math.max(1, Math.ceil(totalLen / 0.14));
    const dx = delta.x / steps;
    const dz = delta.z / steps;
    let cur = { x: start.x, z: start.z };
    let blocked = false;
    let slid = false;
    let reason = null;

    for (let i = 0; i < steps; i++) {
      const next = sample(cur.x + dx, cur.z + dz, { ...opts, radius });
      if (next.walkable && next.transport !== 'boat') {
        cur = { x: cur.x + dx, z: cur.z + dz };
        continue;
      }
      blocked = true;
      reason = next.blockedReason;
      // Try sliding along X or Z or small angular deflection
      let moved = false;
      const slideAttempts = [
        [dx, 0],
        [0, dz],
        [dx * 0.7 - dz * 0.5, dz * 0.7 + dx * 0.5],
        [dx * 0.7 + dz * 0.5, dz * 0.7 - dx * 0.5],
      ];
      for (const [sx, sz] of slideAttempts) {
        if (Math.hypot(sx, sz) < 1e-7) continue;
        const alt = sample(cur.x + sx, cur.z + sz, { ...opts, radius });
        if (alt.walkable && alt.transport !== 'boat') {
          cur = { x: cur.x + sx, z: cur.z + sz };
          slid = true;
          moved = true;
          break;
        }
      }
      if (!moved) break;
    }

    const fin = sample(cur.x, cur.z, { ...opts, radius });
    return {
      ...fin,
      x: cur.x,
      z: cur.z,
      blocked,
      slid,
      substeps: steps,
      blockedReason: blocked ? reason : null,
    };
  }

  function nearestWalkable(point, opts = {}) {
    const check = sample(point.x, point.z, opts);
    if (check.walkable) return { ...point, y: check.height ?? point.y ?? 0, ...check };
    const baseNear = base.nearestWalkable(point, opts);
    if (baseNear && sample(baseNear.x, baseNear.z, opts).walkable) return baseNear;
    // Small spiral search around point if baseNear landed in a newly blocked flowerbed
    const maxR = opts.maxRadius ?? 4.0;
    for (let r = 0.25; r <= maxR; r += 0.25) {
      for (let a = 0; a < 16; a++) {
        const ang = (a / 16) * Math.PI * 2;
        const tx = point.x + Math.cos(ang) * r;
        const tz = point.z + Math.sin(ang) * r;
        const s = sample(tx, tz, opts);
        if (s.walkable) return { x: tx, z: tz, y: s.height ?? 0, ...s };
      }
    }
    return baseNear;
  }

  function bridgePoint(point) {
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.z)) return point;
    const current = sample(point.x, point.z, { radius: .2 });
    if (current.blockedReason !== 'wisdom-bridge-water') return point;
    const pixel = current.pixel || atlasPoint(point.x, point.z);
    const center = base.pixelToWorld({ x: pixel.x, y: 2538 }, .95);
    return sample(center.x, center.z, { radius: .2 }).walkable ? { ...point, ...center } : nearestWalkable(point, { radius: .2 });
  }
  // Re-register only obsolete water-side guide points; all route IDs,
  // qualification and the original regional graph remain the same.
  const routes = base.routes.map(route => {
    const points = route.points.map(bridgePoint);
    return points.some((point, index) => point !== route.points[index]) ? { ...route, points } : route;
  });
  function landmarkAccess(id) {
    const access = base.landmarkAccess(id);
    if (!access || !['aggregates_lake', 'senses_lake'].includes(id)) return access;
    const fixed = { ...access };
    for (const key of ['point', 'anchor', 'interaction', 'approach']) if (access[key]) fixed[key] = bridgePoint(access[key]);
    return fixed;
  }
  const recover = method => (saved, opts = {}) => {
    const reason = saved && sample(saved.x, saved.z, opts).blockedReason;
    if (reason === 'wisdom-bridge-water') return bridgePoint(saved);
    if (reason === EFFORT_ROADSIDE_HUT.id && base.sample(saved.x, saved.z, opts).walkable) {
      const nearby = nearestWalkable(saved, { ...opts, radius: .2, maxRadius: opts.maxRadius ?? 6 });
      const legal = nearby && sample(nearby.x, nearby.z, { ...opts, radius: .2 });
      if (legal?.walkable && legal.transport !== 'boat') return { ...saved, ...nearby, recoveredFrom: EFFORT_ROADSIDE_HUT.id };
    }
    return base[method]?.(saved, opts) ?? null;
  };

  // Eightfold Path Peninsula Dharma Chariot speed (matches CONTINUOUS_SEA_SPEED = 16.8, 2x walk speed)
  const CHARIOT_SPEED = 16.8;
  const chariotCache = new Map();

  function isChariot(point) {
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.z)) return false;
    const k = spatialKey(point.x, point.z, 2);
    if (chariotCache.has(k)) return chariotCache.get(k);
    if (base.isSailing(point)) {
      if (chariotCache.size > 24000) chariotCache.clear();
      chariotCache.set(k, false);
      return false;
    }
    const px = atlasPoint(point.x, point.z);
    // Triggers on the entire Eightfold Path Peninsula plus all 3 peninsula approaches:
    // 1. Entire peninsula & lower approaches (y >= 3550)
    // 2. East approach south of 道諦八正道驛站 (x >= 10300, y >= 3220)
    // 3. Center approach south of 十善業道 bridge (x in [5600, 6250], y >= 3320)
    // 4. West causeway departing 三十七道品海陸港 (x <= 355, y >= 2180)
    const active =
      px.y >= 3550 ||
      (px.x >= 10300 && px.y >= 3220) ||
      (px.x >= 5600 && px.x <= 6250 && px.y >= 3320) ||
      (px.x <= 355 && px.y >= 2180);
    if (chariotCache.size > 24000) chariotCache.clear();
    chariotCache.set(k, active);
    return active;
  }

  // Pure deterministic spatial memoization for speedAt & heightAt (cuts multi-region pathfinding overhead).
  // Keep A* graph speedAt canonical so fjord->wisdom routing stays on mainland/fjord instead of detouring via peninsula.
  const speedCache = new Map();
  const heightCache = new Map();
  function spatialKey(x, z, scale = 4) {
    return `${Math.round(x * scale)},${Math.round(z * scale)}`;
  }
  function speedAt(point) {
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.z)) return base.speedAt(point);
    const k = spatialKey(point.x, point.z, 2);
    if (speedCache.has(k)) return speedCache.get(k);
    const v = base.speedAt(point);
    if (speedCache.size > 24000) speedCache.clear();
    speedCache.set(k, v);
    return v;
  }
  function moveSpeedAt(point) {
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.z)) return speedAt(point);
    return isChariot(point) ? CHARIOT_SPEED : speedAt(point);
  }
  function heightAt(x, z) {
    if (!Number.isFinite(x) || !Number.isFinite(z)) return base.heightAt(x, z);
    const k = spatialKey(x, z, 4);
    if (heightCache.has(k)) return heightCache.get(k);
    const v = base.heightAt(x, z);
    if (heightCache.size > 24000) heightCache.clear();
    heightCache.set(k, v);
    return v;
  }

  return Object.assign(Object.create(base), {
    routes,
    paths: routes,
    landmarkAccess,
    recoverPaintedPosition: recover('recoverPaintedPosition'),
    recoverRetiredBridgePosition: recover('recoverRetiredBridgePosition'),
    sample,
    isWalkable,
    solveMotion,
    nearestWalkable,
    isChariot,
    speedAt,
    moveSpeedAt,
    heightAt,
  });
}

