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

const dataUriCache = new Map();
export function oceanContextMaskDataURI(record) {
  if (!dataUriCache.has(record.id)) dataUriCache.set(record.id, 'data:image/svg+xml,' + encodeURIComponent(oceanContextMaskSVG(record)));
  return dataUriCache.get(record.id);
}

export function oceanContextMaskURL(record) {
  if (!maskCache.has(record.id)) maskCache.set(record.id, 'url("' + oceanContextMaskDataURI(record) + '")');
  return maskCache.get(record.id);
}

/** Fast Canvas 2D equivalent of oceanContextMaskSVG for viewportCanvas compositing.
 * Produces the same edge-connected sea erosion, Gaussian-like feather, safe clip,
 * and protected-land opacity in ~1ms per plate without WebKit SVG filter stalls. */
export function buildOceanContextMaskCanvas(doc, record, maxDim = 320) {
  const [width, height] = record.nativeSize;
  const scaleX = record.width / width, scaleY = record.height / height;
  if (!(width > 0 && height > 0 && scaleX > 0 && scaleY > 0)) return null;
  const scale = Math.min(1, maxDim / Math.max(width, height));
  const mw = Math.max(1, Math.round(width * scale));
  const mh = Math.max(1, Math.round(height * scale));
  const rx = mw / width, ry = mh / height;
  const radius = Math.max(1, Math.round((record.blendLogical / Math.min(scaleX, scaleY)) * scale));
  const blurR = Math.max(1, Math.round(radius * 0.45));
  const pad = radius + blurR * 2 + 2;
  const pw = mw + pad * 2, ph = mh + pad * 2;

  const work = doc.createElement('canvas');
  work.width = pw; work.height = ph;
  const wg = work.getContext('2d');
  if (!wg) return null;
  wg.fillStyle = '#ffffff';
  for (const poly of record.sourcePolygons) {
    if (!poly.length) continue;
    wg.beginPath();
    wg.moveTo(pad + poly[0][0] * rx, pad + poly[0][1] * ry);
    for (let i = 1; i < poly.length; i++) wg.lineTo(pad + poly[i][0] * rx, pad + poly[i][1] * ry);
    wg.closePath();
    wg.fill();
  }
  const srcData = wg.getImageData(0, 0, pw, ph).data;
  const safe = new Uint8Array(pw * ph);
  for (let i = 0; i < pw * ph; i++) safe[i] = srcData[i * 4 + 3];
  const sea = new Uint8Array(safe);
  // Extend exterior margins only where the image boundary itself belongs to safe sea (same as seaField).
  for (let y = pad; y < pad + mh; y++) {
    const row = y * pw;
    if (safe[row + pad] > 127) sea.fill(255, row, row + pad);
    if (safe[row + pad + mw - 1] > 127) sea.fill(255, row + pad + mw, row + pw);
  }
  for (let x = 0; x < pw; x++) {
    if (sea[pad * pw + x] > 127) {
      for (let y = 0; y < pad; y++) sea[y * pw + x] = 255;
    }
    if (sea[(pad + mh - 1) * pw + x] > 127) {
      for (let y = pad + mh; y < ph; y++) sea[y * pw + x] = 255;
    }
  }
  // Separable 1D erosion (min over [-radius, +radius])
  const tmp = new Uint8Array(pw * ph);
  for (let y = 0; y < ph; y++) {
    const row = y * pw;
    for (let x = 0; x < pw; x++) {
      let m = 255;
      const x0 = x - radius < 0 ? 0 : x - radius;
      const x1 = x + radius >= pw ? pw - 1 : x + radius;
      for (let k = x0; k <= x1; k++) {
        const v = sea[row + k];
        if (v < m) { m = v; if (m === 0) break; }
      }
      tmp[row + x] = m;
    }
  }
  const eroded = new Uint8Array(pw * ph);
  for (let y = 0; y < ph; y++) {
    const y0 = y - radius < 0 ? 0 : y - radius;
    const y1 = y + radius >= ph ? ph - 1 : y + radius;
    const row = y * pw;
    for (let x = 0; x < pw; x++) {
      let m = 255;
      for (let k = y0; k <= y1; k++) {
        const v = tmp[k * pw + x];
        if (v < m) { m = v; if (m === 0) break; }
      }
      eroded[row + x] = m;
    }
  }
  // Two-pass separable box blur (smooth Gaussian-like feather matching stdDeviation = radius / 4)
  let bufA = eroded, bufB = tmp;
  const win = blurR * 2 + 1;
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < ph; y++) {
      const row = y * pw;
      let sum = bufA[row] * (blurR + 1);
      for (let k = 1; k <= blurR; k++) sum += bufA[row + Math.min(pw - 1, k)];
      for (let x = 0; x < pw; x++) {
        bufB[row + x] = (sum / win + 0.5) | 0;
        const add = bufA[row + Math.min(pw - 1, x + blurR + 1)];
        const rem = bufA[row + Math.max(0, x - blurR)];
        sum += add - rem;
      }
    }
    for (let x = 0; x < pw; x++) {
      let sum = bufB[x] * (blurR + 1);
      for (let k = 1; k <= blurR; k++) sum += bufB[Math.min(ph - 1, k) * pw + x];
      for (let y = 0; y < ph; y++) {
        bufA[y * pw + x] = (sum / win + 0.5) | 0;
        const add = bufB[Math.min(ph - 1, y + blurR + 1) * pw + x];
        const rem = bufB[Math.max(0, y - blurR) * pw + x];
        sum += add - rem;
      }
    }
  }
  work.width = 1; work.height = 1;

  const out = doc.createElement('canvas');
  out.width = mw; out.height = mh;
  const og = out.getContext('2d');
  if (!og) return null;
  const imgData = og.createImageData(mw, mh);
  const dst = imgData.data;
  for (let y = 0; y < mh; y++) {
    const srcRow = (y + pad) * pw + pad;
    const dstRow = y * mw;
    for (let x = 0; x < mw; x++) {
      const s = safe[srcRow + x];
      const retire = s ? ((bufA[srcRow + x] * s) / 255 + 0.5) | 0 : 0;
      const off = (dstRow + x) * 4;
      dst[off] = 255; dst[off + 1] = 255; dst[off + 2] = 255;
      dst[off + 3] = 255 - retire;
    }
  }
  og.putImageData(imgData, 0, 0);
  if (record.protectedLandPolygons?.length) {
    og.fillStyle = '#ffffff';
    for (const poly of record.protectedLandPolygons) {
      if (!poly.length) continue;
      og.beginPath();
      og.moveTo(poly[0][0] * rx, poly[0][1] * ry);
      for (let i = 1; i < poly.length; i++) og.lineTo(poly[i][0] * rx, poly[i][1] * ry);
      og.closePath();
      og.fill();
    }
  }
  return out;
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
