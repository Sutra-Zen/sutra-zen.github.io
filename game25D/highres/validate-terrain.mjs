#!/usr/bin/env node
// CPU-only checks for this independent scene's configured ground geometry.
// This does not establish visual alignment, browser rendering or device FPS.
import {createHash} from 'node:crypto';
import {readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {SCENE, terrain, entry, interaction, routeWaypoints, sprites} from './scene.js';

const output = process.argv[2] || '/tmp/highres-ruin-terrain-validation.json';
const sourcePaths = ['scene.js', '../terrain-path.js'];
const hash = value => createHash('sha256').update(value).digest('hex');
const sources = await Promise.all(sourcePaths.map(async path => ({
  path: fileURLToPath(new URL(path, import.meta.url)),
  bytes: await readFile(new URL(path, import.meta.url)),
})));
const checks = [], failures = [];
const assert = (condition, message, detail) => {
  if (!condition) failures.push({message, ...(detail === undefined ? {} : {detail})});
};
const close = (a, b, epsilon = 1e-6) => Math.abs(a - b) <= epsilon;
const radius = SCENE.footRadius;
const point = pixel => {
  const value = terrain.unprojectGround(...pixel);
  assert(value.converged, 'A probe must unproject to the height field.', {pixel, value});
  return value;
};
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const motion = (a, b) => terrain.solveMotion(a, {x: b.x - a.x, z: b.z - a.z}, {radius});
const serialize = p => ({x: p.x, z: p.z, height: p.height ?? p.y,
  pixel: terrain.project(p), walkable: terrain.isWalkable(p.x, p.z, radius)});

// Use a separate winding-number oracle and dense circumference sampling.
// The polygons are read from the actual scene source, not imported from the
// geometry implementation, so this check does not share its point-in-polygon
// or union-boundary algorithm. Height slope is checked at the actor's centre.
const source = sources[0].bytes.toString('utf8');
const blockedStart = source.indexOf('blockedPolygons:');
const polygons = [...source.matchAll(/polygon\('([^']+)',(\[\[.*?\]\])\)/g)].map(match => ({
  id: match[1], blocked: match.index > blockedStart,
  vertices: JSON.parse(match[2]).map(pixel => {
    const p = point(pixel);
    return [p.x, p.z];
  }),
}));
assert(polygons.length === 5, 'The independent oracle must cover the three ground and two obstacle polygons.', polygons.map(p => p.id));
function windingContains(x, z, vertices) {
  let winding = 0;
  for (let i = 0; i < vertices.length; i++) {
    const a = vertices[i], b = vertices[(i + 1) % vertices.length];
    const cross = (b[0] - a[0]) * (z - a[1]) - (x - a[0]) * (b[1] - a[1]);
    if (a[1] <= z && b[1] > z && cross > 0) winding++;
    if (a[1] > z && b[1] <= z && cross < 0) winding--;
  }
  return winding !== 0;
}
function oracleGround(x, z) {
  return polygons.some(p => !p.blocked && windingContains(x, z, p.vertices)) &&
    !polygons.some(p => p.blocked && windingContains(x, z, p.vertices));
}
let footprints = 0, circumferenceSamples = 0;
function checkFootprint(p, label) {
  footprints++;
  assert(Number.isFinite(p.x) && Number.isFinite(p.z) && Number.isFinite(p.height ?? p.y), 'Motion must stay finite.', {label, p});
  assert(terrain.isWalkable(p.x, p.z, radius), 'Actor centre must remain walkable with its whole collision radius.', {label, p});
  assert(oracleGround(p.x, p.z), 'Actor centre must be inside the independent ground oracle.', {label, p});
  for (let i = 0; i < 128; i++) {
    const angle = 2 * Math.PI * i / 128;
    const x = p.x + Math.cos(angle) * radius, z = p.z + Math.sin(angle) * radius;
    circumferenceSamples++;
    if (!oracleGround(x, z)) {
      assert(false, 'A sampled foot-circle point crossed a ground edge or obstacle.', {label, centre: p, sample: {x, z}, index: i});
      break;
    }
  }
}

const waypointChecks = routeWaypoints.map(p => {
  const sample = terrain.sample(p.x, p.z, {radius});
  const screen = terrain.project(p);
  checkFootprint(sample, p.id);
  assert(close(screen.u, p.pixel.x) && close(screen.v, p.pixel.y), 'Waypoint projection must match its declared artwork pixel.', {p, screen});
  assert(close(p.y, sample.height), 'Waypoint elevation must match the sampled height field.', {p, sample});
  return {id: p.id, ...serialize(sample), slope: sample.slope};
});
checks.push({name: 'all-route-waypoints', count: waypointChecks.length, radius, waypoints: waypointChecks});

let actual = terrain.sample(entry.x, entry.z, {radius}), maxMiss = 0;
const segments = [];
for (const target of routeWaypoints.slice(1)) {
  const start = actual;
  actual = motion(start, target);
  const miss = distance(actual, target);
  maxMiss = Math.max(maxMiss, miss);
  assert(miss < 1e-6 && !actual.blocked && !actual.invalidStart, 'The authored continuous route must reach the next waypoint without obstruction.', {target: target.id, miss, result: actual});
  checkFootprint(actual, `route:${target.id}`);
  segments.push({to: target.id, distance: distance(start, target), miss,
    blocked: actual.blocked, slid: actual.slid, substeps: actual.substeps, height: actual.height});
}
assert(distance(actual, interaction) < 1e-6, 'The route must finish at the original wheel interaction point.');
checks.push({name: 'sequential-route-motion', count: segments.length, maxMiss, segments});

// Also traverse with controller-sized frames and check the entire travelled
// route, instead of checking only endpoints after a large displacement.
actual = terrain.sample(entry.x, entry.z, {radius});
const frameDistance = SCENE.speed / 60;
let frameCount = 0, minHeight = actual.height, maxHeight = actual.height, maxRisePerRun = 0, maxFrameRise = 0;
for (const target of routeWaypoints.slice(1)) {
  let guard = 0;
  while (distance(actual, target) > 1e-7 && guard++ < 3000) {
    const remaining = distance(actual, target), fraction = Math.min(1, frameDistance / remaining);
    const prior = actual;
    actual = terrain.solveMotion(prior, {x: (target.x - prior.x) * fraction, z: (target.z - prior.z) * fraction}, {radius});
    const run = distance(prior, actual), rise = Math.abs(actual.height - prior.height);
    const ratio = run > 1e-10 ? rise / run : 0;
    frameCount++;
    minHeight = Math.min(minHeight, actual.height); maxHeight = Math.max(maxHeight, actual.height);
    maxFrameRise = Math.max(maxFrameRise, rise); maxRisePerRun = Math.max(maxRisePerRun, ratio);
    assert(!actual.blocked && !actual.invalidStart && run > 1e-10, 'A normal controller frame must advance along the authored route.', {target: target.id, actual});
    assert(rise <= .35 + 1e-7 && ratio <= .42 + 1e-6, 'Stair traversal must respect step and slope limits.', {target: target.id, rise, ratio});
    checkFootprint(actual, `frame:${frameCount}`);
    if (actual.blocked || run < 1e-10) break;
  }
  assert(distance(actual, target) < 1e-6, 'Frame-sized traversal must reach every waypoint.', {target: target.id, actual});
}
assert(close(minHeight, 0) && close(maxHeight, .7), 'The real route must climb from H0 to H0.7.', {minHeight, maxHeight});
const middle = waypointChecks.find(p => p.id === 'stairs-middle');
assert(middle.height > 0 && middle.height < .7, 'The stairs must include intermediate elevation, not a flat screen translation.', middle);
checks.push({name: 'real-height-climb-with-controller-frames', frameCount, minHeight, maxHeight,
  intermediateHeight: middle.height, maxFrameRise, maxRisePerRun,
  raisedSurfacePixelOffset: .7 * SCENE.projection.pixelsPerUnit * Math.cos(Math.PI / 4)});

const pillar = sprites.find(s => s.id === 'pillar');
const front = routeWaypoints.find(p => p.id === 'pillar-front');
const behind = routeWaypoints.find(p => p.id === 'pillar-behind');
const depth = p => p.z * Math.cos(Math.PI / 4) + (p.y ?? p.height) * Math.sin(Math.PI / 4);
assert(depth(front) > depth(pillar.foot) && depth(behind) < depth(pillar.foot), 'The traversable route must place the actor on both sides of the pillar depth plane.');
checks.push({name: 'pillar-front-and-back', pillarDepth: depth(pillar.foot), frontDepth: depth(front), behindDepth: depth(behind),
  bothWaypointsTraversed: true, pillarFoot: serialize(pillar.foot)});

const collisionChecks = [];
function expectBlocked(name, start, target) {
  const solved = motion(start, target), miss = distance(solved, target);
  assert(solved.blocked && !solved.invalidStart && miss > radius, 'A forbidden direct motion must stop before its destination.', {name, miss, solved});
  checkFootprint(solved, `blocked:${name}`);
  collisionChecks.push({name, start: serialize(start), target: serialize(target), result: serialize(solved),
    miss, blocked: solved.blocked, slid: solved.slid, substeps: solved.substeps});
}
expectBlocked('pillar-front-to-back-no-tunnelling', front, behind);
expectBlocked('pillar-back-to-front-no-tunnelling', behind, front);
const wheelInside = point([1105, 370]);
assert(!terrain.isWalkable(wheelInside.x, wheelInside.z, 0), 'Wheel plinth interior must be blocked.');
expectBlocked('wheel-plinth', interaction, wheelInside);
const lake = point([300, 260]);
assert(!terrain.isWalkable(lake.x, lake.z, 0), 'The visible lake probe must be outside walkable ground.');
expectBlocked('lake-shore', routeWaypoints.find(p => p.id === 'pillar-left'), lake);
const cliffBottom = point([1000, 600]), cliffGap = point([1000, 500]), terraceTarget = point([1000, 420]);
assert(terrain.isWalkable(cliffBottom.x, cliffBottom.z, radius) && terrain.isWalkable(terraceTarget.x, terraceTarget.z, radius), 'Cliff probe endpoints must be valid on the lower ground and raised terrace.');
assert(!terrain.isWalkable(cliffGap.x, cliffGap.z, 0), 'The terrace front outside its stairs must have a nonwalkable gap.');
expectBlocked('cliff-shortcut-without-stairs', cliffBottom, terraceTarget);
expectBlocked('large-outside-world-delta', entry, {x: -50, z: 50, height: 0});
checks.push({name: 'obstacle-water-and-cliff-blocking', collisions: collisionChecks});

let seed = 0x51a72e19;
const random = () => {seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 2 ** 32;};
const randomMotions = 1800;
let blockedCount = 0, slidingCount = 0, maximumSubsteps = 0;
actual = terrain.sample(entry.x, entry.z, {radius});
for (let i = 0; i < randomMotions; i++) {
  // Restart some walks on authored points so upper and lower surfaces are
  // both covered, while most moves continue from the preceding solver output.
  if (i % 12 === 0) {
    const p = routeWaypoints[Math.floor(random() * routeWaypoints.length)];
    actual = terrain.sample(p.x, p.z, {radius});
  }
  const angle = random() * Math.PI * 2, length = .02 + random() * 9;
  const delta = {x: Math.cos(angle) * length, z: Math.sin(angle) * length};
  const prior = actual;
  actual = terrain.solveMotion(prior, delta, {radius});
  assert(!actual.invalidStart, 'A continuing seeded walk must never produce an invalid next start.', {i, actual});
  assert(distance(prior, actual) <= length + 1e-7, 'Sliding must not move farther than the requested displacement.', {i, length, actual});
  blockedCount += Number(actual.blocked); slidingCount += Number(actual.slid);
  maximumSubsteps = Math.max(maximumSubsteps, actual.substeps);
  checkFootprint(actual, `random:${i}`);
}
checks.push({name: 'seeded-random-foot-circle-boundaries', seed: '0x51a72e19', motions: randomMotions,
  radius, samplesPerCircle: 128, blockedCount, slidingCount, maximumSubsteps,
  oracle: 'Independent winding containment of actual scene polygons; dense radius circumference. Centre slope checked separately.'});

const sourceEvidence = [];
for (const item of sources) {
  const after = await readFile(item.path);
  const beforeHash = hash(item.bytes), afterHash = hash(after);
  assert(beforeHash === afterHash, 'Scene and geometry sources must remain unchanged during validation.', {path: item.path, beforeHash, afterHash});
  sourceEvidence.push({path: item.path, sha256Before: beforeHash, sha256After: afterHash});
}
const report = {
  generatedAt: new Date().toISOString(), passed: failures.length === 0,
  scope: 'CPU geometry of the independent high-resolution ruin scene; no browser or visual QA claim.',
  sources: sourceEvidence, terrain: terrain.inspect(), checks,
  totalCheckedFootprints: footprints, totalCircumferenceSamples: circumferenceSamples,
  failures,
};
await writeFile(output, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({passed: report.passed, output, checks: checks.length,
  routeWaypoints: routeWaypoints.length, routeSegments: segments.length,
  frameCount, minHeight, maxHeight, maxMiss, footprints, circumferenceSamples,
  randomMotions, failureCount: failures.length}, null, 2));
if (failures.length) { console.error(JSON.stringify(failures.slice(0, 10), null, 2)); process.exitCode = 1; }
