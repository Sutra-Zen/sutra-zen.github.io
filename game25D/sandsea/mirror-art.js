import {preparedEarthSource} from '../earth-roads/paint.js?v=single-painted-world-1';
import {MIRROR_LAYOUT, MIRROR_CLEAR_CONTOURS, mirrorGroupById} from './mirror-layout.js?v=half-mirrors-1';
import {SANDSEA_OCCLUDERS} from './occlusion.js?v=half-mirrors-1';

const ORIGINAL_URL = new URL('./assets/sand-sea-region.png', import.meta.url).href;
const CLEAR_URL = new URL('../earth-roads/assets/sandsea-earth-roads.png', import.meta.url).href;
const NATIVE = Object.freeze({width:1672, height:941});
const path = p => 'M' + p.map(v => v.join(' ')).join('L') + 'Z';
const svgURL = content => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941">' + content + '</svg>');
const cleanMask = svgURL('<defs><filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4"/></filter></defs>' +
  '<path fill="white" filter="url(#soft)" d="' + MIRROR_CLEAR_CONTOURS.map(path).join('') + '"/>');

function originalContours(record, sourceScale) {
  if (record.sourcePolygon) return [record.sourcePolygon, ...(record.sourceIslands || [])];
  return [record.polygon, ...(record.islands || [])].map(p => p.map(([x,y]) => [x / sourceScale, y / sourceScale]));
}
function maskForGroup(group, sourceScale) {
  const contours = SANDSEA_OCCLUDERS.filter(o => mirrorGroupById(o.id)?.id === group.id)
    .flatMap(o => originalContours(o, sourceScale));
  if (!contours.length) throw new Error('Sand Sea mirror silhouettes are missing for ' + group.id);
  // The original glass, frame and stone RGB is sampled directly, with the same
  // source contours used by the shared foreground. Nothing is regenerated here.
  return svgURL('<path fill="white" d="' + contours.map(path).join('') + '"/>');
}
const bounds = contours => {
  const points=contours.flat(), xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
  return {left:Math.min(...xs), top:Math.min(...ys), width:Math.max(...xs)-Math.min(...xs), height:Math.max(...ys)-Math.min(...ys)};
};

/** Patch a local Sand Sea painting in both the world and its overview. The
 * ordinary occluder pipeline draws the corresponding transformed foreground;
 * this module needs no RAF, actor callback, renderer or private depth system. */
export async function mountSandseaMirrors({worldHost, overviewHost, scene,clearGround=true} = {}) {
  if (!worldHost || !scene || !Number.isFinite(scene.sourceScale)) throw new TypeError('Sand Sea painting host and scene are required.');
  const doc = worldHost.ownerDocument, roots = [], copies = [], S = scene.sourceScale;
  const CLEAR_URL=(await preparedEarthSource(doc,'sandsea')).url;
  const images = await Promise.all([ORIGINAL_URL, CLEAR_URL].map(async src => {
    const image = new Image(); image.src = src; await image.decode();
    if (image.naturalWidth !== NATIVE.width || image.naturalHeight !== NATIVE.height) throw new Error('Sand Sea mirror artwork dimensions do not match the native painting.');
    return image;
  }));
  const masks = new Map(MIRROR_LAYOUT.map(g => [g.id, maskForGroup(g, S)]));
  function addCopy(host, overview) {
    if (!host) return;
    const root = doc.createElement('div'); root.className = 'sandsea-half-mirrors';
    Object.assign(root.style, {position:'absolute', left:'0', top:'0', width:scene.width+'px', height:scene.height+'px', pointerEvents:'none', zIndex:'0'});
    const clear = doc.createElement('div'); clear.className = 'sandsea-mirror-clean-ground';
    Object.assign(clear.style, {position:'absolute', inset:'0', backgroundImage:'url("'+CLEAR_URL+'")', backgroundSize:'100% 100%', backgroundRepeat:'no-repeat',
      maskImage:'url("'+cleanMask+'")', webkitMaskImage:'url("'+cleanMask+'")', maskSize:'100% 100%', webkitMaskSize:'100% 100%', maskRepeat:'no-repeat', webkitMaskRepeat:'no-repeat'});
    if(clearGround)root.append(clear);
    for (const g of MIRROR_LAYOUT) {
      const node = doc.createElement('div'), width = scene.width * g.scale, height = scene.height * g.scale;
      const x = S * (g.targetAnchor.x - g.sourceAnchor.x * g.scale), y = S * (g.targetAnchor.y - g.sourceAnchor.y * g.scale);
      node.className = 'sandsea-half-mirror'; node.dataset.mirrorGroup = g.id;
      Object.assign(node.style, {position:'absolute', left:x+'px', top:y+'px', width:width+'px', height:height+'px',
        backgroundImage:'url("'+ORIGINAL_URL+'")', backgroundSize:'100% 100%', backgroundRepeat:'no-repeat',
        maskImage:'url("'+masks.get(g.id)+'")', webkitMaskImage:'url("'+masks.get(g.id)+'")', maskSize:'100% 100%', webkitMaskSize:'100% 100%', maskRepeat:'no-repeat', webkitMaskRepeat:'no-repeat'});
      root.append(node); copies.push({node, g, overview});
    }
    host.append(root); roots.push(root);
  }
  addCopy(worldHost, false); if (overviewHost && overviewHost !== worldHost) addCopy(overviewHost, true);
  let disposed = false;
  return {
    inspect() { return {disposed, copies:roots.length, originalSource:ORIGINAL_URL, cleanGroundSource:CLEAR_URL, nativeSize:{...NATIVE},
      linearScale:.5, originalRGBPreserved:true, clearanceMode:'local-clean-plate-and-original-RGB-cutouts',
      groups:MIRROR_LAYOUT.map(g => {const sourceBounds=bounds(SANDSEA_OCCLUDERS.filter(o=>mirrorGroupById(o.id)?.id===g.id).flatMap(o=>originalContours(o,S)));
        return {id:g.id, scale:g.scale, sourceAnchor:{...g.sourceAnchor}, targetAnchor:{...g.targetAnchor}, sourceNativeBounds:sourceBounds,
        targetNativeBounds:{left:g.targetAnchor.x+(sourceBounds.left-g.sourceAnchor.x)*g.scale, top:g.targetAnchor.y+(sourceBounds.top-g.sourceAnchor.y)*g.scale, width:sourceBounds.width*g.scale, height:sourceBounds.height*g.scale},
        backgroundSize:{width:scene.width*g.scale, height:scene.height*g.scale},
        artOffset:{x:S*(g.targetAnchor.x-g.sourceAnchor.x*g.scale), y:S*(g.targetAnchor.y-g.sourceAnchor.y*g.scale)}};})}; },
    dispose() { if (disposed) return; disposed = true; for (const root of roots) root.remove(); images.length = 0; copies.length = 0; },
  };
}
