import {createWisdomNavigation} from '../wisdom/navigation.js?v=wisdom-traversal-2';
// Route guides are checked by the same mixed terrain solver used by the stick.
// Actual elapsed cost distinguishes open water from the ordinary walking paths.
export function createNorthseaNavigation(terrain,options={}){
 const base=createWisdomNavigation(terrain,{maxJoinDistance:18,joinLimit:48,...options});
 function plan(start,target){
  const result=base.plan(start,target);if(!result)return result;
  let previous=start,seconds=0,seaDistance=0,landDistance=0;
  for(const point of result.waypoints){const distance=Math.hypot(point.x-previous.x,point.z-previous.z),middle={x:(point.x+previous.x)/2,z:(point.z+previous.z)/2},speed=terrain.speedAt(middle);seconds+=distance/speed;if(terrain.isSailing(middle))seaDistance+=distance;else landDistance+=distance;previous=point;}
  return{...result,seconds,seaDistance,landDistance};
 }
 return{...base,plan};
}
export const createNavigation=createNorthseaNavigation;
