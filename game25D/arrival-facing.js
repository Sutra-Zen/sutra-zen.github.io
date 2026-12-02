// Facing is a visual part of the regional walking position, never progress.
const DEFAULT_YAW=.22,TAU=Math.PI*2;
function normalizedYaw(value,fallback=DEFAULT_YAW){
 const yaw=typeof value==='number'&&Number.isFinite(value)?value:
   typeof fallback==='number'&&Number.isFinite(fallback)?fallback:DEFAULT_YAW;
 if(yaw>=-Math.PI&&yaw<Math.PI)return yaw;
 return ((yaw+Math.PI)%TAU+TAU)%TAU-Math.PI;
}

// Accept the optional field on existing version1 position records. A legacy
// record with no facing still uses the original default pose.
export function getSavedRegionYaw(saved,fallback=DEFAULT_YAW){
 return normalizedYaw(saved&&Object.hasOwn(saved,'version')&&saved.version===1&&Object.hasOwn(saved,'yaw')?saved.yaw:null,fallback);
}

// Both endpoints must be WORLD X/Z values from terrain.portalAccess(), not
// native image pixels. This uses the same +Z forward convention as the kitten
// and lets the terrain's projected height/pitch determine the visual tangent.
// The caller supplies only an arrival accepted by the regional route policy.
export function getArrivalRegionYaw(portal,arrival=portal?.arrival,fallback=DEFAULT_YAW){
 const from=portal?.point,to=arrival;
 if(!Number.isFinite(from?.x)||!Number.isFinite(from?.z)||!Number.isFinite(to?.x)||!Number.isFinite(to?.z))return normalizedYaw(null,fallback);
 const dx=to.x-from.x,dz=to.z-from.z;
 return Number.isFinite(dx)&&Number.isFinite(dz)&&Math.hypot(dx,dz)>1e-8?
   Math.atan2(dx,dz):normalizedYaw(null,fallback);
}
