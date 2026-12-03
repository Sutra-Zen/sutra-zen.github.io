/** One native painted bridgehead, registered to the existing authored link.
 * Keep the source PNG unchanged. This is a local decoration and never grants
 * walkability, changes a scene projection or creates an animation loop. */
export const EFFORT_SOUTH_LANDING = Object.freeze({
  version: 'effort-south-landing-1',
  source: new URL('./assets/effort-south-landing.png', import.meta.url).href,
  sourceWidth: 1024,
  sourceHeight: 1536,
  sourceCenterX: 512,
  scale: .4,
  approachOverlap: 85,
});

export function effortLandingPlacement(connection) {
  const points = connection?.pixels || connection?.points;
  if (connection?.id !== 'effort-peninsula' || !points || points.length < 2) return null;
  const a = points[0], b = points[1];
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  if (!Number.isFinite(length) || length <= 0) return null;
  const spec = EFFORT_SOUTH_LANDING;
  const ux = (b.x - a.x) / length, uy = (b.y - a.y) / length;
  const anchor = {x: a.x - ux * spec.approachOverlap, y: a.y - uy * spec.approachOverlap};
  return {
    anchor,
    width: spec.sourceWidth * spec.scale,
    height: spec.sourceHeight * spec.scale,
    center: spec.sourceCenterX * spec.scale,
    rotation: Math.atan2(b.y - a.y, b.x - a.x) - Math.PI / 2,
    connectionLength: length,
  };
}

/** Mount after the ordinary south-link strips in each world / overview copy. */
export async function mountEffortSouthLanding({host, connection} = {}) {
  const placement = effortLandingPlacement(connection);
  if (!host || !placement) return null;
  const doc = host.ownerDocument;
  const source = doc.createElement('img');
  source.src = EFFORT_SOUTH_LANDING.source;
  await source.decode();
  if (source.naturalWidth !== EFFORT_SOUTH_LANDING.sourceWidth || source.naturalHeight !== EFFORT_SOUTH_LANDING.sourceHeight) {
    throw new Error('精進平原橋頭原畫尺寸不符。');
  }
  const element = doc.createElement('div');
  element.className = 'continuous-effort-south-landing';
  element.dataset.connection = connection.id;
  element.dataset.artVersion = EFFORT_SOUTH_LANDING.version;
  element.setAttribute('aria-hidden', 'true');
  // Leave the old merchant street intact above the bridgehead. A long alpha
  // ramp superimposes its large planks with this painting's finer grain and
  // looks blurred; use one short handover before the old bridge begins.
  const mask = 'linear-gradient(to bottom,transparent 30px,#000 42px,#000 calc(100% - 48px),transparent),linear-gradient(to right,transparent,#000 42px,#000 calc(100% - 42px),transparent)';
  Object.assign(element.style, {
    position: 'absolute',
    pointerEvents: 'none',
    left: (placement.anchor.x - placement.center) + 'px',
    top: placement.anchor.y + 'px',
    width: placement.width + 'px',
    height: placement.height + 'px',
    backgroundImage: 'url("' + EFFORT_SOUTH_LANDING.source + '")',
    backgroundSize: '100% 100%',
    backgroundRepeat: 'no-repeat',
    transformOrigin: placement.center + 'px 0',
    transform: 'rotate(' + placement.rotation + 'rad)',
    maskImage: mask,
    webkitMaskImage: mask,
    maskComposite: 'intersect',
    webkitMaskComposite: 'source-in',
  });
  host.append(element);
  return {
    element,
    inspect: () => ({version: EFFORT_SOUTH_LANDING.version, connection: connection.id, nativeSize: [source.naturalWidth, source.naturalHeight], placement: {...placement, anchor: {...placement.anchor}}}),
    dispose() { element.remove(); },
  };
}
