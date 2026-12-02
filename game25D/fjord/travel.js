// Geographic transport only. The existing journey still owns every book/event.
export function resolveFjordTravel(destination,{terrain,position}={}){
 if(!destination||!terrain||!position)return destination;
 const bank=terrain.bankForPoint(position);
 if(bank!=='near'&&bank!=='far')return destination;
 const ferry=terrain.ferryAccess?.(destination.id);
 if(ferry){
  if(ferry.fromBank===bank)return {...destination,type:'ferry'};
  return {type:'ferry',id:bank==='near'?'faith-ferry':'harbor'};
 }
 // Compare the actual destination bank; the peninsula exit is on the far
 // shore, while chapter entrances and the Sand Sea road stay on the near shore.
 const access=destination.type==='portal'?terrain.portalAccess?.(destination.id):destination.type==='landmark'?terrain.landmarkAccess?.(destination.id):null;
 const point=access?.interaction||access?.approach||access?.point;
 const targetBank=point?terrain.bankForPoint(point):null;
 if((targetBank==='near'||targetBank==='far')&&targetBank!==bank)return {type:'ferry',id:bank==='near'?'faith-ferry':'harbor',afterDestination:{...destination}};
 return destination;
}
