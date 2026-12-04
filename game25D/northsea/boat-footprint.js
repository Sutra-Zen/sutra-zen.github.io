// Restored original small boat: all 694 actual solid hull, gunwale and fixture
// vertices enclosed by 24 support planes with .06 world-unit tilt margin.
// Water/land boundaries stay unchanged; only the real model's envelope shrinks.
export const NORTHSEA_HULL_OUTLINE=Object.freeze([
 [0.9225484705,0.2583879018],
 [0.6991294583,1.0921990068],
 [0.2437340458,1.8809669987],
 [0.0907613942,2.0339396503],
 [0.0770796653,2.0418388002],
 [0.0618196796,2.045927701],
 [-0.0618196796,2.045927701],
 [-0.0770796653,2.0418388002],
 [-0.0907613942,2.0339396503],
 [-0.2437340458,1.8809669987],
 [-0.6991294583,1.0921990068],
 [-0.9225484705,0.2583879018],
 [-0.9225484705,-1.0453135169],
 [-0.7939102572,-1.5253978646],
 [-0.7317815598,-1.6330079252],
 [-0.5771814128,-1.7876080722],
 [-0.5281591308,-1.8159110999],
 [-0.5128991451,-1.8200000007],
 [0.5128991451,-1.8200000007],
 [0.5281591308,-1.8159110999],
 [0.5771814128,-1.7876080722],
 [0.7317815598,-1.6330079252],
 [0.7939102572,-1.5253978646],
 [0.9225484705,-1.0453135169],
].map(point=>Object.freeze(point)));
export const NORTHSEA_HULL_MAX_RADIUS=2.2;
export const NORTHSEA_HULL_WATERLINE=.045;
export const NORTHSEA_HULL_TILT_TOLERANCE=.06;
export const NORTHSEA_HULL_SOURCE_SHA256='7152d00b841fbdcde30f80005f8c44b54d8243107074800ca75d8bba580da12a';
export const headingConvention='Local bow +Z; yaw=atan2(deltaX,deltaZ). World X=localX*cos(yaw)+localZ*sin(yaw); world Z=-localX*sin(yaw)+localZ*cos(yaw). Root is the water-position anchor, with unit scale.';
