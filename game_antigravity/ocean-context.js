import {OCEAN_CONTEXT_RECORDS, OCEAN_CONTEXT_VERSION} from './ocean-context-data.js?v=ocean-context-20261213-1';

const maskCache = new Map();
const points = polygon => polygon.map(point => point.join(',')).join(' ');
const shape = (polygon, fill) => '<polygon fill="' + fill + '" points="' + points(polygon) + '"/>';
const rectangle = (x, y, width, height) => '<rect fill="black" x="' + x + '" y="' + y + '" width="' + width + '" height="' + height + '"/>';
function ranges(polygon, axis, coordinate, limit) {
  const other = 1 - axis, cuts = [];
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const a = polygon[i], b = polygon[j];
    if ((a[axis] > coordinate) !== (b[axis] > coordinate)) cuts.push(a[other] + (b[other] - a[other]) * (coordinate - a[axis]) / (b[axis] - a[axis]));
  }
  cuts.sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i + 1 < cuts.length; i += 2) {
    const start = Math.max(0, cuts[i]), end = Math.min(limit, cuts[i + 1]);
    if (end > start) result.push([start, end]);
  }
  return result;
}
function inside(x, y, polygon) {
  let value = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const a = polygon[i], b = polygon[j];
    if ((a[1] > y) !== (b[1] > y) && x < a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1])) value = !value;
  }
  return value;
}
function seaField(polygon, width, height, padding) {
  // Extend only the part outside an image boundary. Moving a boundary vertex
  // would also move the sloped shore segment inside the image. Native anchors
  // therefore stay exact, while these exterior strips hide the filter cut.
  const epsilon = 1e-6, result = [shape(polygon, 'black')];
  for (const [start, end] of ranges(polygon, 0, epsilon, height)) result.push(rectangle(-padding, start, padding, end - start));
  for (const [start, end] of ranges(polygon, 0, width - epsilon, height)) result.push(rectangle(width, start, padding, end - start));
  for (const [start, end] of ranges(polygon, 1, epsilon, width)) result.push(rectangle(start, -padding, end - start, padding));
  for (const [start, end] of ranges(polygon, 1, height - epsilon, width)) result.push(rectangle(start, height, end - start, padding));
  for (const [x, y, left, top] of [
    [epsilon, epsilon, -padding, -padding], [width - epsilon, epsilon, width, -padding],
    [epsilon, height - epsilon, -padding, height], [width - epsilon, height - epsilon, width, height],
  ]) if (inside(x, y, polygon)) result.push(rectangle(left, top, padding, padding));
  return result.join('');
}

/** Retire the interior of reviewed, edge-connected sea gates. The source image
 * stays intact; this independent alpha mask reveals the common atlas ocean.
 * Erosion keeps a surf rim and Gaussian softening stays clipped inside the
 * safe sea. Every protected native land/dock pixel is explicitly opaque. */
export function oceanContextMaskSVG(record) {
  const [width, height] = record.nativeSize;
  const scaleX = record.width / width, scaleY = record.height / height;
  if (!(width > 0 && height > 0 && scaleX > 0 && scaleY > 0)) throw new Error('Invalid ocean-context native registration');
  const radius = record.blendLogical / Math.min(scaleX, scaleY);
  const padding = radius * 6;
  const safe = record.sourcePolygons.map(polygon => shape(polygon, 'white').replace('<polygon ', '<polygon shape-rendering="crispEdges" ')).join('');
  const sea = record.sourcePolygons.map(polygon => seaField(polygon, width, height, padding)).join('');
  const land = record.protectedLandPolygons.map(polygon => shape(polygon, 'white')).join('');
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '">' +
    '<defs><clipPath id="safe">' + safe + '</clipPath>' +
    '<filter id="soft" x="-' + padding + '" y="-' + padding + '" width="' + (width + padding * 2) + '" height="' + (height + padding * 2) + '" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
    '<feMorphology operator="erode" radius="' + radius + '"/><feGaussianBlur stdDeviation="' + (radius / 4) + '"/></filter>' +
    '<mask id="sea" x="0" y="0" width="' + width + '" height="' + height + '" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" style="mask-type:luminance">' +
    '<rect width="' + width + '" height="' + height + '" fill="white"/>' +
    '<g clip-path="url(#safe)"><g filter="url(#soft)">' + sea + '</g></g>' + land + '</mask></defs>' +
    '<rect width="' + width + '" height="' + height + '" fill="white" mask="url(#sea)"/></svg>';
}

export function oceanContextMaskURL(record) {
  if (!maskCache.has(record.id)) maskCache.set(record.id, 'url("data:image/svg+xml,' + encodeURIComponent(oceanContextMaskSVG(record)) + '")');
  return maskCache.get(record.id);
}

const properties = ['mask-image', '-webkit-mask-image', 'mask-size', '-webkit-mask-size', 'mask-repeat', '-webkit-mask-repeat', 'mask-position', '-webkit-mask-position'];

/** Mount after the shared artwork has decoded. Live and overview copies use
 * identical native masks; neither their transforms nor base-water UV changes. */
export function applyOceanContextMasks({worldHost, overviewHost} = {}) {
  const applied = [], skipped = [];
  for (const host of [worldHost, overviewHost].filter(Boolean)) {
    for (const record of OCEAN_CONTEXT_RECORDS) {
      const selector = 'img[data-painting-id="' + record.id + '"],img[data-scenery-id="' + record.id + '"],img[data-northern-coast="' + record.id + '"]';
      for (const node of host.querySelectorAll(selector)) {
        const actual = [node.naturalWidth, node.naturalHeight];
        const source = new URL(node.currentSrc || node.src, node.ownerDocument.baseURI).pathname.split('/').pop().replace(/\.(png|webp)$/, '');
        if (actual.some((value, i) => value !== record.nativeSize[i]) || source !== record.source.replace(/\.png$/, '')) {
          skipped.push({id: record.id, actual, expected: record.nativeSize}); continue;
        }
        const original = properties.map(property => [property, node.style.getPropertyValue(property), node.style.getPropertyPriority(property)]);
        const mask = oceanContextMaskURL(record);
        node.style.setProperty('mask-image', mask); node.style.setProperty('-webkit-mask-image', mask);
        node.style.setProperty('mask-size', '100% 100%'); node.style.setProperty('-webkit-mask-size', '100% 100%');
        node.style.setProperty('mask-repeat', 'no-repeat'); node.style.setProperty('-webkit-mask-repeat', 'no-repeat');
        node.style.setProperty('mask-position', '0 0'); node.style.setProperty('-webkit-mask-position', '0 0');
        applied.push({node, original, id: record.id, nativeSize: record.nativeSize, kind: record.kind});
      }
    }
  }
  let disposed = false;
  return {
    inspect: () => ({version: OCEAN_CONTEXT_VERSION, applied: applied.map(({id, nativeSize, kind}) => ({id, nativeSize, kind})), skipped: [...skipped], sourceImagesChanged: false, sourceRGBChanged: false, baseWaterUVChanged: false, disposed}),
    dispose() {
      if (disposed) return; disposed = true;
      for (const {node, original} of applied) for (const [property, value, priority] of original) {
        if (value) node.style.setProperty(property, value, priority); else node.style.removeProperty(property);
      }
    },
  };
}
