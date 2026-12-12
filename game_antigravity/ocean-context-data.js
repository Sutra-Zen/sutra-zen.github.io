// AG-only alpha ownership. Coordinates refer to each prepared image's cropped
// native canvas, not the preserved original source size. Source RGB is intact.
import {NORTHERN_PEAK_PAINTINGS} from '../game25D/earth-roads/peak-paintings.js?v=world-earth-roads-1';
import {PREPARED_ART} from '../game25D/earth-roads/prepared/manifest.js?v=title-north-books-1';
import {NORTHERN_COAST_WATER_GATES} from './northern-water-gates.js?v=harbor-water-continuity-20261213-1';

export const OCEAN_CONTEXT_VERSION = 'ocean-context-20261212-2';
const polygon = points => Object.freeze(points.map(point => Object.freeze([...point])));
const polygons = values => Object.freeze(values.map(polygon));
const topOf = (line, width) => [[0, -1], [width, -1], ...line.slice().reverse()];
const below = (line, width, height) => [...line, [width, height], [0, height]];

// Side registrations retain the published safe-sea boundaries plus20 native
// pixels of shore context. The conservative central guard keeps all rocks and
// the complete corrected dock (its authored envelope ends at native y447).
// The original prepared alpha still owns every mountain/tree silhouette.
export const MINDFULNESS_SHORE_GUARD = polygon([
  [0,386],[32,388],[55,396],[80,395],[110,396],[140,410],[180,412],[220,414],
  [300,420],[400,424],[500,428],[550,430],[568,467],[708,467],[730,444],
  [800,442],[860,442],[900,448],[930,433],[960,408],[980,383],[1000,361],
  [1014,358],[1040,366],[1080,368],[1120,376],[1160,388],[1200,395],
  [1240,398],[1280,408],[1320,408],[1360,403],[1400,400],[1440,403],
  [1480,398],[1536,393],
]);

function peakRecord(spec) {
  const prepared = PREPARED_ART.assets.scenery[spec.id];
  if (!prepared) throw new Error('Missing prepared ocean-context registration: ' + spec.id);
  const [width, height] = prepared.metadata.crop.slice(2);
  let sea = spec.ownerSeaEdgeJoin?.safeSeaPolygonsNative || [];
  let protectedLand = spec.ownerSeaEdgeJoin?.protectedLandPolygonsNative || [];
  let basis = 'published reviewed ownerSeaEdgeJoin sea and protected-land polygons';
  if (spec.id === 'northern-peak-mindfulness') {
    sea = [below(MINDFULNESS_SHORE_GUARD, width, height)];
    protectedLand = [...protectedLand, topOf(MINDFULNESS_SHORE_GUARD, width),
      ...(spec.corrections || []).map(correction => correction.ownedContourNative).filter(Boolean)];
    basis = 'native shore review with published side gates and full corrected-dock guard';
  } else if (spec.id === 'northern-peak-discrimination') {
    // The complete source's coastal rock silhouettes end by native y520.
    // Keeping the whole image through560 adds a conservative40px shore rim.
    sea = [[[0,560],[width,560],[width,height],[0,height]]];
    protectedLand = [[[0,-1],[width,-1],[width,560],[0,560]]];
    basis = 'native complete-land review; all original pixels through y560 protected';
  }
  if (!sea.length) throw new Error('Missing reviewed peak sea ownership: ' + spec.id);
  return Object.freeze({
    id: spec.id, kind: 'peak', nativeSize: Object.freeze([width, height]),
    crop: Object.freeze([...prepared.metadata.crop]),
    source: prepared.file, sourceSHA256: prepared.pngSHA256,
    left: spec.left, top: spec.top, width: spec.width, height: spec.height,
    connectedEdge: 'bottom', blendLogical: 36, basis,
    sourcePolygons: polygons(sea), protectedLandPolygons: polygons(protectedLand),
  });
}

function coastRecord(gate) {
  const prepared = PREPARED_ART.assets.scenery[gate.id];
  return Object.freeze({
    id: gate.id, kind: 'coast', nativeSize: Object.freeze([...gate.nativeSize]),
    crop: Object.freeze([...prepared.metadata.crop]),
    source: prepared.file, sourceSHA256: prepared.pngSHA256,
    left: gate.left, top: gate.top, width: gate.width, height: gate.height,
    connectedEdge: 'top', blendLogical: 44, basis: gate.basis,
    sourcePolygons: polygons(gate.sourcePolygons), protectedLandPolygons: Object.freeze([]),
  });
}

export const OCEAN_CONTEXT_RECORDS = Object.freeze([
  ...NORTHERN_PEAK_PAINTINGS.map(peakRecord),
  // The mouth painting's opaque sea also covers older cropped cliff and sky
  // fragments underneath. Its positive navigation-water gate does not make
  // that visual ownership redundant. Retain the complete original mouth alpha;
  // all other reviewed contexts may reveal the common base-water surface.
  ...NORTHERN_COAST_WATER_GATES.filter(gate => gate.id !== 'fjord-sea-mouth' && gate.sourcePolygons.length).map(coastRecord),
]);

// Positive sea gates are shared with full-hull navigation checks. Opacity of a
// painting is not land evidence: the original images retain large sea contexts.
export function oceanContextWorldSeaPolygons(record) {
  const [width, height] = record.nativeSize;
  return record.sourcePolygons.map(points => points.map(([x, y]) => [
    record.left + x / width * record.width,
    record.top + y / height * record.height,
  ]));
}
