#!/usr/bin/env node
// Configuration/asset contract for editing one painted-world module.
// Run: node game25D/world/validate-modules.mjs [--out /tmp/modules-report.json]
// X/Y may move within the atlas; identity and original reading policy may not.
import {readFile, open, writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {relative, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {WORLD25D_MANIFEST as manifest} from './manifest.js?v=painted-world-1';
import {createWorldTerrain} from './terrain.js?v=painted-world-1';
import {LANDMARKS, WORLD} from '../../play/worldmap-v4/data.js?v=joy-walk-game-1';
import {routeOrder} from '../../play/route/data.js?v=joy-walk-game-1';
import {getGameBookAccess} from '../../play/route/eligibility.js?v=singleton-store-20261220-2';

const repository = fileURLToPath(new URL('../../', import.meta.url));
const browserBase = new URL('https://sutrazen.invalid/game25D/world/');
const canonical = new Map(LANDMARKS.map(landmark => [landmark.id, landmark]));
const finite = value => typeof value === 'number' && Number.isFinite(value);
const digest = value => createHash('sha256').update(value).digest('hex');
const fileLabel = path => relative(repository, path).split(sep).join('/');

function options(args) {
  let output = null;
  for (let i = 0; i < args.length; i++) {
    const value = args[i];
    if (value === '--help' || value === '-h') return {help: true};
    if (value === '--out') {
      if (!args[++i] || args[i].startsWith('--')) throw Error('--out needs a report file path.');
      output = resolve(args[i]);
    } else if (value.startsWith('--out=')) {
      if (!value.slice(6)) throw Error('--out needs a report file path.');
      output = resolve(value.slice(6));
    } else throw Error('Unknown option: ' + value);
  }
  return {output};
}

// The browser resolves module JSON and art URLs against the world page, not
// against modules/<id>.json. Root-relative site assets work here as well.
function siteFile(value) {
  if (typeof value !== 'string' || !value.trim()) throw Error('A local site URL is required.');
  const url = new URL(value, browserBase);
  if (url.origin !== browserBase.origin) throw Error('Cannot verify a nonlocal asset: ' + value);
  const path = resolve(repository, '.' + decodeURIComponent(url.pathname));
  if (path !== resolve(repository) && !path.startsWith(resolve(repository) + sep)) {
    throw Error('Asset resolves outside the repository: ' + value);
  }
  return path;
}

async function validate() {
  const report = {
    generatedAt: new Date().toISOString(),
    scope: 'Local module/PNG/terrain contracts only; no browser, visual or device QA.',
    coordinates: {width: WORLD.width, height: WORLD.height, movable: true},
    readingFixture: {
      description: 'All original route IDs supplied to the unchanged eligibility API for geometry QA only. No store is imported or written.',
      completedIds: [...routeOrder],
    },
    modules: [], assets: [], failures: [],
  };
  const check = (condition, message, detail) => {
    if (!condition) report.failures.push({message, ...(detail === undefined ? {} : {detail})});
    return condition;
  };
  const guard = async (label, fn) => {
    try { return await fn(); }
    catch (error) { check(false, label, String(error)); return null; }
  };
  const images = new Map();
  async function png(value) {
    const path = siteFile(value);
    if (images.has(path)) return images.get(path);
    const file = await open(path, 'r');
    let header;
    try {
      const bytes = Buffer.alloc(33);
      const {bytesRead} = await file.read(bytes, 0, bytes.length, 0);
      header = bytes.subarray(0, bytesRead);
    } finally { await file.close(); }
    const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
    if (header.length < 33 || !header.subarray(0, 8).equals(signature) ||
        header.readUInt32BE(8) !== 13 || header.toString('ascii', 12, 16) !== 'IHDR') {
      throw Error(fileLabel(path) + ' has no valid PNG signature/IHDR header.');
    }
    const width = header.readUInt32BE(16), height = header.readUInt32BE(20);
    if (!width || !height) throw Error(fileLabel(path) + ' has empty native dimensions.');
    const image = {path: fileLabel(path), width, height};
    images.set(path, image);
    return image;
  }

  check(Array.isArray(manifest.modules) && manifest.modules.length === 32,
    'The manifest must contain all 32 original landmarks.', {actual: manifest.modules?.length});
  check(Array.isArray(manifest.atlases), 'The manifest needs an atlas list.');
  const atlasMap = new Map();
  for (const atlas of manifest.atlases || []) {
    if (!check(typeof atlas.id === 'string' && atlas.id.length > 0 && !atlasMap.has(atlas.id),
      'Atlas IDs must be nonempty and unique.', {id: atlas.id})) continue;
    const image = await guard('Atlas path/header is invalid: ' + atlas.id, () => png(atlas.url));
    atlasMap.set(atlas.id, image);
  }

  const records = [], seenIds = new Set(), seenURLs = new Set();
  for (const spec of manifest.modules || []) {
    const record = await guard('Cannot read module JSON: ' + spec.id, async () => {
      const path = siteFile(spec.url);
      check(!seenURLs.has(path), 'Each landmark must have its own module JSON file.', {id: spec.id, path: fileLabel(path)});
      seenURLs.add(path);
      const bytes = await readFile(path);
      const value = JSON.parse(bytes.toString('utf8'));
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('The module must be a JSON object.');
      return {value, path: fileLabel(path), sha256: digest(bytes)};
    });
    if (!record) continue;
    const m = record.value, original = canonical.get(m.id);
    const detail = {id: m.id, file: record.path, sha256: record.sha256,
      bookId: m.bookId, conceptId: m.conceptId, sourceAnchor: {x: m.x, y: m.y}};
    report.modules.push(detail);
    check(spec.id === m.id, 'Manifest and module IDs must agree.', {manifestId: spec.id, moduleId: m.id});
    check(Boolean(original) && !seenIds.has(m.id), 'Module IDs must be original and unique.', {id: m.id});
    seenIds.add(m.id);
    if (original) {
      check(m.bookId === original.bookId && m.conceptId === original.conceptId,
        'Book/concept identity must retain the canonical mapping.',
        {id: m.id, bookId: m.bookId, expectedBookId: original.bookId,
          conceptId: m.conceptId, expectedConceptId: original.conceptId});
    }
    const validPosition = check(finite(m.x) && finite(m.y) && m.x >= 0 && m.x <= WORLD.width && m.y >= 0 && m.y <= WORLD.height,
      'Module X/Y must be finite and inside the source atlas; moving them is allowed.', {id: m.id, x: m.x, y: m.y});
    const art = m.art;
    check(Boolean(art) && typeof art === 'object', 'Module art configuration is required.', {id: m.id});
    if (art && typeof art === 'object') {
      check(finite(art.width) && finite(art.height) && art.width > 0 && art.height > 0,
        'Art width/height must be finite and positive.', {id: m.id, width: art.width, height: art.height});
      check(finite(art.anchor?.x) && finite(art.anchor?.y) &&
        art.anchor.x >= 0 && art.anchor.x <= 1 && art.anchor.y >= 0 && art.anchor.y <= 1,
        'The normalized foot anchor must lie in 0..1 on both axes.', {id: m.id, anchor: art.anchor});
      check(atlasMap.has(art.asset), 'The module must reference a declared atlas.', {id: m.id, asset: art.asset});
      const native = art.override
        ? await guard('Override path/header is invalid: ' + m.id, () => png(art.override))
        : atlasMap.get(art.asset);
      const rect = art.sourceRect;
      const validRect = check(Array.isArray(rect) && rect.length === 4 && rect.every(finite) &&
        rect[0] >= 0 && rect[1] >= 0 && rect[2] > 0 && rect[3] > 0,
        'sourceRect must be [x,y,width,height] with a nonnegative origin and positive size.', {id: m.id, sourceRect: rect});
      if (native && validRect) {
        check(rect[0] + rect[2] <= native.width && rect[1] + rect[3] <= native.height,
          'sourceRect must fit the actual effective PNG, including an override when present.',
          {id: m.id, sourceRect: rect, native});
        detail.effectivePNG = native;
      }
    }
    const validObstacle = m.obstacle === undefined || check(Boolean(m.obstacle) && finite(m.obstacle.radius) && m.obstacle.radius >= 0,
      'An obstacle radius must be finite and nonnegative.', {id: m.id, obstacle: m.obstacle});
    if (original && validPosition && validObstacle) records.push(m);
  }
  check(seenIds.size === canonical.size && [...canonical.keys()].every(id => seenIds.has(id)),
    'Exactly the original 32 landmark IDs must be present.',
    {unique: seenIds.size, missing: [...canonical.keys()].filter(id => !seenIds.has(id))});

  const completed = new Set(routeOrder);
  const canEnter = id => {
    const landmark = canonical.get(id);
    return Boolean(landmark && (landmark.bookId === null ||
      getGameBookAccess(landmark.bookId, routeOrder, {}).canRead));
  };
  const terrain = createWorldTerrain({
    isRegionOpen: canEnter,
    isGateOpen: id => id === 'mindfulness-to-concentration' &&
      ['mindfulness', 'four-jhanas'].every(bookId => completed.has(bookId)),
  });
  await guard('Cannot apply module geometry.', () => {
    terrain.setModules(records);
    // Keep this placement algorithm identical to world.js: a module's base
    // circle sits half a world unit behind its painted foot point.
    const modules = records.map(m => {
      const foot = terrain.sourceToWorld(m);
      foot.y = terrain.heightAt(foot.x, foot.z) ?? 0;
      return {...m, foot};
    });
    terrain.setObstacles(modules.filter(m => m.obstacle?.radius > 0)
      .map(m => ({id: m.id, ...m.foot, z: m.foot.z - .5, radius: m.obstacle.radius})));
    const radius = terrain.inspect().footRadius;
    let supported = 0;
    for (const m of records) {
      const access = terrain.landmarkAccess(m.id);
      check(access?.id === m.id && access?.sourceAnchor?.x === m.x && access?.sourceAnchor?.y === m.y,
        'Terrain access must use the configured module source anchor.',
        {id: m.id, configured: {x: m.x, y: m.y}, actual: access?.sourceAnchor});
      check(access?.unlocked === canEnter(m.id), 'Terrain entry must retain original book qualification.', {id: m.id});
      const approach = access?.approach;
      if (!check(approach && finite(approach.x) && finite(approach.z),
        'The module needs an approach on supported ground.', {id: m.id, approach})) continue;
      const floor = terrain.sample(approach.x, approach.z, {radius});
      const good = finite(floor.height) && floor.walkable && access.accessible;
      check(good, 'The whole approach foot circle must be supported and walkable after module obstacles are applied.',
        {id: m.id, radius, approach, surface: floor});
      if (good) supported++;
      const detail = report.modules.find(item => item.id === m.id);
      if (detail) detail.approach = {x: approach.x, z: approach.z, height: floor.height,
        supported: good, radius, surfaceId: floor.surfaceId};
    }
    report.terrain = {managedModules: terrain.inspect().managedModuleCount,
      moduleObstacles: terrain.inspect().moduleObstacleCount, supportedApproaches: supported, footRadius: radius};
  });
  report.assets = [...images.values()];
  report.passed = report.failures.length === 0;
  return report;
}

try {
  const {help, output} = options(process.argv.slice(2));
  if (help) {
    console.log('Usage: node game25D/world/validate-modules.mjs [--out REPORT.json]');
  } else {
    const report = await validate();
    if (output) await writeFile(output, JSON.stringify(report, null, 2) + '\n');
    console.log(JSON.stringify({passed: report.passed, modules: report.modules.length,
      uniquePNGFiles: report.assets.length, supportedApproaches: report.terrain?.supportedApproaches ?? 0,
      failureCount: report.failures.length, ...(output ? {report: output} : {})}, null, 2));
    if (!report.passed) {
      console.error(JSON.stringify(report.failures.slice(0, 10), null, 2));
      process.exitCode = 1;
    }
  }
} catch (error) {
  console.error(String(error));
  process.exitCode = 1;
}
