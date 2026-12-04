// Root-relative X/Z envelope derived from all 694 vertices of the actual solid
// hull, gunwale trim and fixtures. 24 enclosing support planes add .06 world
// units for existing roll/pitch and numerical tolerance; no geometry is shrunk.
// The broad all-heading circle remains a fast rejection bound, not the shape
// of the 3.594-wide / 7.804-long boat when crossing a diagonal sea mouth.
export const NORTHSEA_HULL_OUTLINE=Object.freeze([
 [1.8569759802,-2.1691790812],[1.8569759802,.5297507165],
 [1.3959493473,2.250325534],[.4557663171,3.8787703108],
 [.1491753015,4.1853613264],[.1354935726,4.1932604762],
 [.1202335869,4.1973493771],[-.1202335869,4.1973493771],
 [-.1354935726,4.1932604762],[-.1491753015,4.1853613264],
 [-.4557663171,3.8787703108],[-1.3959493473,2.250325534],
 [-1.8569759802,.5297507165],[-1.8569759802,-2.1691790812],
 [-1.5934093452,-3.1528231544],[-1.4725319711,-3.3621889078],
 [-1.1625503403,-3.6721705386],[-1.075242459,-3.7225777674],
 [-1.0599824733,-3.7266666682],[1.0599824733,-3.7266666682],
 [1.075242459,-3.7225777674],[1.1625503403,-3.6721705386],
 [1.4725319711,-3.3621889078],[1.5934093452,-3.1528231544],
].map(point=>Object.freeze(point)));
export const NORTHSEA_HULL_MAX_RADIUS=4.4;
export const NORTHSEA_HULL_WATERLINE=.015;
export const NORTHSEA_HULL_TILT_TOLERANCE=.06;
export const NORTHSEA_HULL_SOURCE_SHA256='28b95240fa775ff48eb4e860d6a1120091006d33c4ca4cf4d84f9a558fbe2fbe';
export const headingConvention='Local bow +Z; yaw=atan2(deltaX,deltaZ). World X=localX*cos(yaw)+localZ*sin(yaw); world Z=-localX*sin(yaw)+localZ*cos(yaw). Root is the water-position anchor, with unit scale.';
