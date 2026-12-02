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
 // All reading points and the Sand Sea exit are on the near bank. Never ask
 // the footpath planner to bridge the open water between these components.
 if(bank==='far'&&['landmark','portal'].includes(destination.type))return {type:'ferry',id:'harbor',afterDestination:{...destination}};
 return destination;
}
